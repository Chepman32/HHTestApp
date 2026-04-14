import { ReactNode } from "react";
import {
  StyleProp,
  StyleSheet,
  Text as RNText,
  TextStyle,
} from "react-native";

import { colors, typography } from "../../theme";

type TextVariant =
  | "display"
  | "title"
  | "cardTitle"
  | "body"
  | "bodyStrong"
  | "meta"
  | "caption";

type TextTone = "default" | "muted" | "accent" | "danger" | "inverse";

type TextProps = {
  children: ReactNode;
  variant?: TextVariant;
  tone?: TextTone;
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
};

export function Text({
  children,
  variant = "body",
  tone = "default",
  numberOfLines,
  style,
}: TextProps) {
  return (
    <RNText
      numberOfLines={numberOfLines}
      style={[styles.base, styles[variant], toneStyles[tone], style]}
    >
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  base: {
    color: colors.text,
  },
  display: typography.display,
  title: typography.title,
  cardTitle: typography.cardTitle,
  body: typography.body,
  bodyStrong: typography.bodyStrong,
  meta: typography.meta,
  caption: typography.caption,
});

const toneStyles = StyleSheet.create({
  default: {
    color: colors.text,
  },
  muted: {
    color: colors.textMuted,
  },
  accent: {
    color: colors.accent,
  },
  danger: {
    color: colors.danger,
  },
  inverse: {
    color: colors.surface,
  },
});
