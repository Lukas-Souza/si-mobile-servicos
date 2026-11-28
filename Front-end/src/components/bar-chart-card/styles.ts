import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  chartCard: {
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  chartTitle: {
    marginBottom: 16,
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
  chartRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  chartLabel: {
    width: 92,
    color: colors.muted,
    fontSize: 12,
  },
  chartTrack: {
    flex: 1,
    height: 10,
    overflow: "hidden",
    borderRadius: 5,
    backgroundColor: colors.divider,
  },
  chartBar: {
    height: "100%",
    borderRadius: 5,
  },
  chartValue: {
    width: 24,
    color: colors.text,
    fontSize: 12,
    fontWeight: "700",
    textAlign: "right",
  },
  chartEmpty: {
    color: colors.muted,
    fontSize: 13,
  },
  chartNote: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
});
