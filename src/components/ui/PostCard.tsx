import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, StyleSheet, View } from "react-native";

import { Post } from "../../types/api";
import { colors, radii, shadows, spacing } from "../../theme";
import { Avatar } from "./Avatar";
import { StatChip } from "./StatChip";
import { Text } from "./Text";

type PostCardProps = {
  post: Post;
};

function isLockedPost(post: Post) {
  return post.tier === "paid" || post.body.trim().length === 0;
}

export function PostCard({ post }: PostCardProps) {
  const locked = isLockedPost(post);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar name={post.author.displayName} uri={post.author.avatarUrl} />

        <View style={styles.headerCopy}>
          <View style={styles.authorRow}>
            <Text variant="meta" numberOfLines={1} style={styles.authorName}>
              {post.author.displayName}
            </Text>
            {post.author.isVerified ? (
              <MaterialCommunityIcons
                color={colors.accent}
                name="check-decagram"
                size={14}
                style={styles.verifiedBadge}
              />
            ) : null}
          </View>
        </View>
      </View>

      <Image source={{ uri: post.coverUrl }} style={styles.cover} />

      <View style={styles.copyBlock}>
        <Text variant="bodyStrong" style={styles.title}>
          {post.title}
        </Text>
        {locked ? (
          <View style={styles.lockedBlock}>
            <Text variant="caption" tone="accent" style={styles.lockedLabel}>
              paid
            </Text>
            <Text variant="meta" style={styles.lockedTitle}>
              Контент доступен по подписке
            </Text>
            <Text variant="meta" tone="muted">
              Доступ откроется после оплаты.
            </Text>
          </View>
        ) : (
          <Text variant="meta" tone="muted" numberOfLines={3}>
            {post.preview}
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <StatChip kind="likes" value={post.likesCount} isActive={post.isLiked} />
        <StatChip kind="comments" value={post.commentsCount} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    marginBottom: 10,
    ...shadows.card,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  headerCopy: {
    flex: 1,
    marginLeft: 8,
  },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  authorName: {
    flexShrink: 1,
  },
  verifiedBadge: {
    marginLeft: 4,
  },
  copyBlock: {
    gap: 4,
    paddingHorizontal: 10,
    paddingTop: 7,
    paddingBottom: 10,
  },
  title: {
    lineHeight: 19,
  },
  lockedBlock: {
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    padding: 10,
    gap: 2,
  },
  lockedLabel: {
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  lockedTitle: {
    marginTop: 2,
  },
  cover: {
    width: "100%",
    aspectRatio: 1.62,
    backgroundColor: colors.overlay,
  },
  footer: {
    flexDirection: "row",
    gap: 6,
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
});
