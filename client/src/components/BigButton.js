import { Pressable, Text, ActivityIndicator, StyleSheet } from "react-native";
import { colors, sizes } from "../theme";

export default function BigButton({ title, onPress, loading, secondary }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={[styles.button, secondary && styles.secondary]}
    >
      {loading ? (
        <ActivityIndicator color={secondary ? colors.text : colors.white} />
      ) : (
        <Text style={[styles.text, secondary && styles.secondaryText]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: sizes.touch,
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderWidth: 2,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  secondary: { backgroundColor: colors.white },
  text: { fontSize: sizes.button, fontWeight: "bold", color: colors.white },
  secondaryText: { color: colors.text },
});