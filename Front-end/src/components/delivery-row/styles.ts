import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    borderBottomColor: colors.divider,
    borderBottomWidth: 1,
    flexDirection: "row",
    minHeight: 54,
  },
  selectedRow: {
    backgroundColor: colors.primaryLight,
  },
  cell: {
    color: colors.text,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  idCell: {
    width: 90,
  },
  destinationCell: {
    width: 130,
  },
  dateCell: {
    width: 90,
  },
  statusCell: {
    width: 160,
  },
  statusText: {
    flex: 1,
    fontSize: 12,
  },
});
