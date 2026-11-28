import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  card: {
    marginTop: 10,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  cardTitle: {
    marginBottom: 8,
    color: colors.text,
    fontSize: 18,
    fontWeight: "600",
  },
  tableScroll: {
    marginTop: 12,
  },
  searchInput: {
    borderColor: "#d1d5db",
    borderRadius: 8,
    borderWidth: 1,
    color: "#222",
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  filterLabel: {
    color: "#444",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    borderColor: "#d1d5db",
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  activeFilterChip: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  filterChipText: {
    color: "#444",
    fontSize: 12,
  },
  activeFilterChipText: {
    color: "#fff",
    fontWeight: "600",
  },
  row: {
    alignItems: "center",
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
    flexDirection: "row",
    minHeight: 54,
  },
  selectedRow: {
    backgroundColor: colors.primaryLight,
  },
  headerRow: {
    backgroundColor: "#f3f4f6",
  },
  cell: {
    color: "#333",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  headerCell: {
    color: "#222",
    fontSize: 12,
    fontWeight: "700",
    padding: 10,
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
    color: "#333",
    flex: 1,
    fontSize: 12,
  },
  statusActionRow: {
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  selectionHint: {
    flexGrow: 1,
    color: colors.muted,
    fontSize: 13,
  },
  statusActionButton: {
    width: "100%",
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  disabledStatusActionButton: {
    backgroundColor: colors.muted,
  },
  statusActionButtonText: {
    color: colors.white,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.overlay,
  },
  modalCard: {
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    padding: 20,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  modalTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },
  modalDescription: {
    marginTop: 8,
    marginBottom: 16,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  statusOption: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  selectedStatusOption: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  statusOptionText: {
    color: colors.text,
    fontSize: 15,
  },
  selectedStatusOptionText: {
    color: colors.primary,
    fontWeight: "600",
  },
  selectedStatusBadge: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "600",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 12,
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
  confirmButton: {
    backgroundColor: colors.primary,
  },
  disabledConfirmButton: {
    backgroundColor: colors.muted,
  },
  confirmButtonText: {
    color: colors.white,
    fontWeight: "600",
  },
  emptyText: {
    color: "#666",
    padding: 14,
    textAlign: "center",
  },
  pagination: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  resultCount: {
    color: "#666",
    flex: 1,
    fontSize: 11,
  },
  paginationControls: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  pageButton: {
    backgroundColor: "#2563eb",
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  disabledPageButton: {
    backgroundColor: "#9ca3af",
  },
  pageButtonText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  pageText: {
    color: "#444",
    fontSize: 12,
  },
});
