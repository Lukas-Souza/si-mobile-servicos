import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  createButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  createButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "600",
  },
  filtersCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  sectionTitle: {
    marginBottom: 12,
    color: colors.text,
    fontSize: 17,
    fontWeight: "600",
  },
  input: {
    minHeight: 44,
    marginBottom: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 14,
  },
  inputLabel: {
    marginBottom: 6,
    color: colors.text,
    fontSize: 13,
    fontWeight: "600",
  },
  filterLabel: {
    marginBottom: 6,
    color: colors.muted,
    fontSize: 12,
    fontWeight: "600",
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 12,
  },
  filterChip: {
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  activeFilterChip: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  filterChipText: {
    color: colors.text,
    fontSize: 12,
  },
  activeFilterChipText: {
    color: colors.white,
    fontWeight: "600",
  },
  resultsCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  tableScroll: {
    marginTop: 8,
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
  pagination: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 12,
  },
  resultCount: {
    color: colors.muted,
    fontSize: 12,
  },
  paginationControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  pageButton: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  pageButtonDisabled: {
    backgroundColor: colors.muted,
  },
  pageButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "600",
  },
  pageText: {
    color: colors.text,
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: colors.overlay,
  },
  modalScroll: {
    width: "100%",
    maxHeight: "90%",
  },
  modalScrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 12,
  },
  modalCard: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    padding: 20,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  modalTitle: {
    marginBottom: 8,
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },
  modalDescription: {
    marginBottom: 18,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  modalFootnote: {
    marginTop: -4,
    marginBottom: 8,
    color: colors.muted,
    fontSize: 12,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 8,
  },
  modalButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  cancelButtonText: {
    color: colors.text,
    fontWeight: "600",
  },
  submitButton: {
    backgroundColor: colors.primary,
  },
  submitButtonDisabled: {
    backgroundColor: colors.muted,
  },
  submitButtonText: {
    color: colors.white,
    fontWeight: "600",
  },
});
