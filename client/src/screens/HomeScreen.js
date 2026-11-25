import { Text, View, Alert, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BigButton from "../components/BigButton";
import { useAuth } from "../context/AuthContext";
import { colors, sizes } from "../theme";

export default function HomeScreen() {
  const { user, logout } = useAuth();

  function confirmLogout() {
    Alert.alert("Sign out?", "You will need to log in again.", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", onPress: logout },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={styles.title}>My Medications</Text>
        <Text style={styles.text}>Welcome, {user?.name}</Text>
        <Text style={styles.muted}>{user?.email}</Text>
        <Text style={styles.muted}>Your medication list will appear here.</Text>
      </View>
      <View style={styles.footer}>
        <BigButton title="Sign out" onPress={confirmLogout} secondary />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { flex: 1, padding: 16, paddingTop: 32 },
  title: { fontSize: 28, fontWeight: "bold", color: colors.text, marginBottom: 16 },
  text: { fontSize: 22, fontWeight: "bold", color: colors.text },
  muted: { fontSize: sizes.body, color: colors.muted, marginTop: 8 },
  footer: { padding: 16 },
});