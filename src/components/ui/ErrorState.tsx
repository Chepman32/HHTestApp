import { Pressable, StyleSheet, View } from "react-native";

import { colors, radii, spacing } from "../../theme";
import { Text } from "./Text";

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
  compact?: boolean;
};

export function ErrorState({
  message,
  onRetry,
  compact = false,
}: ErrorStateProps) {
  return (
    <View style={[styles.container, compact ? styles.compactContainer : undefined]}>
      <Text variant={compact ? "bodyStrong" : "title"} style={styles.message}>
        {message}
      </Text>
      <Pressable onPress={onRetry} style={styles.button}>
        <Text variant="bodyStrong" tone="inverse">
          Повторить
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.md,
  },
  compactContainer: {
    flex: 0,
    alignItems: "stretch",
    justifyContent: "flex-start",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  message: {
    textAlign: "center",
    maxWidth: 280,
  },
  button: {
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.text,
  },
});
