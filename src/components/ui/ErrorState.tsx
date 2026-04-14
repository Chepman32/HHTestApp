import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import { colors, radii, spacing } from "../../theme";
import { Text } from "./Text";

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons
          color={colors.accent}
          name="star-four-points-circle-outline"
          size={54}
        />
      </View>
      <Text variant="title" style={styles.message}>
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
  iconWrap: {
    marginBottom: spacing.xs,
  },
  message: {
    textAlign: "center",
    maxWidth: 280,
  },
  button: {
    alignSelf: "center",
    minWidth: 108,
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: 9,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
  },
});
