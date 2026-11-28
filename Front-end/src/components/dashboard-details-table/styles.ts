import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  title: {
    marginBottom: 12,
    color: colors.text,
    fontSize: 17,
    fontWeight: "600",
  },
  row: {
    minHeight: 52,
    alignItems: "center",
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerRow: {
    backgroundColor: colors.primaryLight,
  },
  cell: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: colors.text,
    fontSize: 13,
  },
  headerCell: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  idCell: {
    width: 100,
  },
  destinationCell: {
    width: 140,
  },
  dateCell: {
    width: 100,
  },
  personCell: {
    width: 150,
  },
  statusCell: {
    width: 130,
  },
  emptyText: {
    padding: 16,
    color: colors.muted,
    textAlign: "center",
  },
  resultCount: {
    marginTop: 12,
    color: colors.muted,
    fontSize: 12,
  },
});
