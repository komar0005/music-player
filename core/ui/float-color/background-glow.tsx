import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { colors } from "../theme/palette";
import { FC } from "react";

const GLOW_SIZE = 290;

type BackgroundGlowProps = {
  style?: StyleProp<ViewStyle>;
};

const BackgroundGlow: FC<BackgroundGlowProps> = ({ style }) => {
  return <View pointerEvents="none" style={[styles.wrapper, style]}></View>;
};

export default BackgroundGlow;

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    top: -260,
    right: -260,
    width: GLOW_SIZE,
    height: GLOW_SIZE,
    borderRadius: GLOW_SIZE / 2,
    zIndex: 1,
    backgroundColor: colors.primary,
    boxShadow: `
     -50px 50px 150px 200px rgba(245,73,39,0.1)
    `,
  },
});
