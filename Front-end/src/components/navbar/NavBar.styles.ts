import { StyleSheet } from "react-native";
import { colors } from "@/src/styles/theme";

export const styles = StyleSheet.create({
  navBar: {
    flexDirection: "row",
    borderTopWidth: 1,
    padding: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    position: 'absolute',
    bottom: 0,
    paddingBottom:40
  },
  navBarItem: {
    flex: 1,
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  navBarItemActive: {
  },
  navBarItemPressed: {
    backgroundColor: colors.accentLight,
  },
  navBarIndicator: {
    width: 30,
    height: 2,
    marginBottom: 6,
    borderRadius: 2,
    backgroundColor: "transparent",
  },
  navBarIndicatorActive: {
    backgroundColor: colors.accent,
  },
  navBarLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "500",
  },
  navBarLabelActive: {
    color: colors.primary,
    fontWeight: "700",
  },
});
