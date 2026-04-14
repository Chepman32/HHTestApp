import { useMemo, useState } from "react";
import { Image, StyleSheet, View } from "react-native";

import { colors, radii } from "../../theme";
import { Text } from "./Text";

type AvatarProps = {
  uri: string;
  name: string;
  size?: number;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Avatar({ uri, name, size = 28 }: AvatarProps) {
  const [hasError, setHasError] = useState(false);
  const initials = useMemo(() => getInitials(name), [name]);

  if (hasError || !uri) {
    return (
      <View
        style={[
          styles.fallback,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
      >
        <Text variant="caption" tone="accent">
          {initials}
        </Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      onError={() => setHasError(true)}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
      }}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
