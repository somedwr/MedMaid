import { useState } from "react";
import { Text, View, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Field from "../components/Field";
import BigButton from "../components/BigButton";
import { useAuth } from "../context/AuthContext";
import { colors, sizes } from "../theme";

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleRegister() {
    setError("");
    if (!name || !email || !password || !confirm) {
      setError("Please fill in every field");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    try {
      await register(name.trim(), email.trim(), password);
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
        <Text style={styles.title}>Create account</Text>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>! {error}</Text>
          </View>
        ) : null}

        <Field label="Name" value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" />
        <Field label="Email" value={email} onChangeText={setEmail} placeholder="name@example.com" keyboardType="email-address" />
        <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry />
        <Field label="Confirm password" value={confirm} onChangeText={setConfirm} placeholder="Repeat password" secureTextEntry />

        <BigButton title="Create account" onPress={handleRegister} loading={busy} />

        <Pressable onPress={() => navigation.navigate("Login")}>
          <Text style={styles.link}>Already have an account? Log in</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { padding: 16, paddingTop: 32 },
  title: { fontSize: sizes.title, fontWeight: "bold", color: colors.text, marginBottom: 24 },
  errorBox: { borderColor: colors.text, borderWidth: 3, borderRadius: 8, padding: 14, marginBottom: 20 },
  errorText: { fontSize: sizes.body, fontWeight: "bold", color: colors.text },
  link: { fontSize: sizes.body, fontWeight: "bold", color: colors.text, textAlign: "center", marginTop: 28, padding: 12 },
});