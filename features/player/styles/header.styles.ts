import { colors } from "@/core/ui/theme/palette";
import { StyleSheet } from "react-native";
export const playerHeaderStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
  },
});
