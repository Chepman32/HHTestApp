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
            <Text variant="bodyStrong" numberOfLines={1} style={styles.authorName}>
              {post.author.displayName}
            </Text>
            {post.author.isVerified ? (
              <View style={styles.verifiedBadge}>
                <Text variant="caption" tone="inverse">
                  V
                </Text>
              </View>
            ) : null}
          </View>
          <Text variant="meta" tone="muted" numberOfLines={1}>
            @{post.author.username}
          </Text>
        </View>
      </View>

      <View style={styles.copyBlock}>
        <Text variant="cardTitle">{post.title}</Text>
        {locked ? (
          <View style={styles.lockedBlock}>
            <Text variant="caption" tone="accent" style={styles.lockedLabel}>
              paid
            </Text>
            <Text variant="bodyStrong">Контент доступен по подписке</Text>
            <Text variant="body" tone="muted">
              Оформите доступ к tier, чтобы прочитать публикацию целиком.
            </Text>
          </View>
        ) : (
          <Text variant="body" tone="muted">
            {post.preview}
          </Text>
        )}
      </View>

      <Image source={{ uri: post.coverUrl }} style={styles.cover} />

      <View style={styles.footer}>
        <StatChip label="likes" value={post.likesCount} isActive={post.isLiked} />
        <StatChip label="comments" value={post.commentsCount} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  headerCopy: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  authorName: {
    flexShrink: 1,
  },
  verifiedBadge: {
    marginLeft: spacing.xs,
    width: 18,
    height: 18,
    borderRadius: radii.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
  },
  copyBlock: {
    gap: spacing.sm,
  },
  lockedBlock: {
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: "dashed",
    borderRadius: radii.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  lockedLabel: {
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  cover: {
    width: "100%",
    aspectRatio: 1.48,
    borderRadius: radii.md,
    backgroundColor: colors.overlay,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
