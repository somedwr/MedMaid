import { View, Text, TextInput, StyleSheet } from "react-native";
import { colors, sizes } from "../theme";

export default function Field({ label, ...props }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#777777"
        autoCapitalize="none"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 20 },
  label: {
    fontSize: sizes.body,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    height: sizes.touch,
    backgroundColor: colors.field,
    borderColor: colors.border,
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: sizes.body,
    color: colors.text,
  },
});