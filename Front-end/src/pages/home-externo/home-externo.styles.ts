import { colors } from "@/src/styles/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  pendingBadge: {
    backgroundColor: colors.warningLight,
  },
  pendingBadgeText: {
    color: colors.text,
  },
  inProgressBadge: {
    backgroundColor: colors.infoLight,
  },
  inProgressBadgeText: {
    color: colors.info,
  },
  deliveredBadge: {
    backgroundColor: colors.successLight,
  },
  deliveredBadgeText: {
    color: colors.success,
  },
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: "100%",
    padding: 24,
    backgroundColor: colors.background,
    height: 10000
  },
  heading: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
  },
  description: {
    marginTop: 6,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
  },
  card: {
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
  cardText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  searchInput: {
    minHeight: 48,
    marginTop: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    color: colors.text,
    fontSize: 16,
    backgroundColor: colors.surface,
  },
  searchButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  searchButtonPressed: {
    backgroundColor: colors.primaryPressed,
  },
  searchButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  resultCard: {
    marginTop: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  detailLabel: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "600",
  },
  detailValue: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    textAlign: "right",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 12,
  },
  notFoundText: {
    marginTop: 16,
    color: colors.danger,
    fontSize: 14,
  },
  apiNotice: {
    marginBottom: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    color: colors.muted,
    backgroundColor: colors.surface,
    fontSize: 13,
    lineHeight: 19,
  },
});
