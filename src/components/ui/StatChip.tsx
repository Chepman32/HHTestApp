import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

import { colors, radii } from "../../theme";
import { Text } from "./Text";

type StatChipProps = {
  kind: "likes" | "comments";
  value: number;
  isActive?: boolean;
};

export function StatChip({ kind, value, isActive = false }: StatChipProps) {
  const iconName =
    kind === "likes"
      ? isActive
        ? "heart"
        : "heart-outline"
      : "comment-outline";
  const iconColor = kind === "likes" && isActive ? colors.danger : colors.textMuted;

  return (
    <View style={[styles.chip, isActive ? styles.chipActive : undefined]}>
      <MaterialCommunityIcons color={iconColor} name={iconName} size={13} />
      <Text variant="meta">{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    minHeight: 22,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.dangerSoft,
    borderColor: "#ffc3d6",
  },
});
