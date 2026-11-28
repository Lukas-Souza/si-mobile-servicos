import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    flexBasis: 140,
    minWidth: 140,
    padding: 16,
    borderWidth: 1,
    borderLeftWidth: 4,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  cardPressed: {
    opacity: 0.8,
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  value: {
    marginTop: 8,
    color: colors.text,
    fontSize: 28,
    fontWeight: "700",
  },
  caption: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 12,
  },
});
