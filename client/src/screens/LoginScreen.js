import { useState } from "react";
import { Text, View, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Field from "../components/Field";
import BigButton from "../components/BigButton";
import { useAuth } from "../context/AuthContext";
import { colors, sizes } from "../theme";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleLogin() {
    setError("");
    if (!email || !password) {
      setError("Please enter your email and password");
      return;
    }
    setBusy(true);
    try {
      await login(email.trim(), password);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>MedMaid</Text>
        <Text style={styles.subtitle}>Log in to manage your medications</Text>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>! {error}</Text>
          </View>
        ) : null}

        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="name@example.com"
          keyboardType="email-address"
        />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry
        />

        <BigButton title="Log in" onPress={handleLogin} loading={busy} />

        <Pressable onPress={() => navigation.navigate("Register")}>
          <Text style={styles.link}>No account? Register</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { padding: 16, paddingTop: 48 },
  title: { fontSize: sizes.title, fontWeight: "bold", color: colors.text },
  subtitle: { fontSize: sizes.body, color: colors.text, marginBottom: 28 },
  errorBox: {
    borderColor: colors.text,
    borderWidth: 3,
    borderRadius: 8,
    padding: 14,
    marginBottom: 20,
  },
  errorText: { fontSize: sizes.body, fontWeight: "bold", color: colors.text },
  link: {
    fontSize: sizes.body,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
    marginTop: 28,
    padding: 12,
  },
});