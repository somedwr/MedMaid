import { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import api from "../api/client";

const AuthContext = createContext(null);
const TOKEN_KEY = "token";
const USER_KEY = "user";

function errorMessage(err) {
  if (err.response?.data?.message) return err.response.data.message;
  return "Cannot reach the server. Check your connection and try again.";
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app start: restore the saved session (works offline).
  useEffect(() => {
    (async () => {
      try {
        const token = await SecureStore.getItemAsync(TOKEN_KEY);
        const saved = await SecureStore.getItemAsync(USER_KEY);
        if (token && saved) {
          api.defaults.headers.common.Authorization = `Bearer ${token}`;
          setUser(JSON.parse(saved));
        }
      } catch (e) {
        console.log("Could not restore session", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function saveSession(token, userData) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(userData));
    setUser(userData);
  }

  async function login(email, password) {
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      await saveSession(data.token, data.user);
    } catch (err) {
      throw new Error(errorMessage(err));
    }
  }

  async function register(name, email, password) {
    try {
      const { data } = await api.post("/api/auth/register", {
        name,
        email,
        password,
      });
      await saveSession(data.token, data.user);
    } catch (err) {
      throw new Error(errorMessage(err));
    }
  }

  async function logout() {
    delete api.defaults.headers.common.Authorization;
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await SecureStore.deleteItemAsync(USER_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);