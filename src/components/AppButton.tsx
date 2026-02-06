import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";
import { COLORS } from "@/src/constants/colors";

export default function AppButton({
  title,
  onPress,
  loading,
  variant = "primary",
}: {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: "primary" | "ghost";
}) {
  return (
    <TouchableOpacity
      style={[styles.btn, variant === "ghost" && styles.ghost]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.85}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text style={[styles.text, variant === "ghost" && styles.ghostText]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  text: { color: COLORS.white, fontWeight: "800", fontSize: 16 },
  ghost: { backgroundColor: "transparent" },
  ghostText: { color: COLORS.primary, fontWeight: "800" },
});
