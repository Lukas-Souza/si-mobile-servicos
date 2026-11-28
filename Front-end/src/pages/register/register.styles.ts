import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  form: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingVertical: 16,
  },
  eyebrow: {
    marginBottom: 8,
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "700",
  },
  description: {
    marginTop: 6,
    marginBottom: 24,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 7,
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    color: colors.text,
    fontSize: 16,
    backgroundColor: colors.surface,
  },
  accessOptions: {
    flexDirection: "row",
    gap: 8,
  },
  accessOption: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  selectedAccessOption: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  accessOptionText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  selectedAccessOptionText: {
    color: colors.primary,
  },
  feedback: {
    marginBottom: 14,
    fontSize: 14,
    lineHeight: 20,
  },
  error: {
    color: colors.danger,
  },
  success: {
    color: colors.success,
  },
  primaryButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  pressedButton: {
    backgroundColor: colors.primaryPressed,
  },
  disabledButton: {
    opacity: 0.6,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
});
