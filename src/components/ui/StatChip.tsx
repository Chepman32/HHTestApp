import { StyleSheet, View } from "react-native";

import { colors, radii, spacing } from "../../theme";
import { Text } from "./Text";

type StatChipProps = {
  label: string;
  value: number;
  isActive?: boolean;
};

export function StatChip({ label, value, isActive = false }: StatChipProps) {
  return (
    <View style={[styles.chip, isActive ? styles.chipActive : undefined]}>
      <Text
        variant="caption"
        tone={isActive ? "accent" : "muted"}
        style={styles.label}
      >
        {label}
      </Text>
      <Text variant="bodyStrong">{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: colors.chip,
  },
  chipActive: {
    backgroundColor: colors.accentSoft,
  },
  label: {
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
