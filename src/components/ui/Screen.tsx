import { ReactNode } from "react";
import {
  Platform,
  StatusBar,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

import { colors, spacing } from "../../theme";

type ScreenProps = {
  children: ReactNode;
  style?: ViewStyle;
};

const statusBarInset =
  Platform.OS === "android" ? (StatusBar.currentHeight ?? spacing.lg) : spacing.xxl;

export function Screen({ children, style }: ScreenProps) {
  return <View style={[styles.screen, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: statusBarInset,
  },
});
