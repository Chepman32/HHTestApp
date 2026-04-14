import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useInfiniteQuery } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from "react-native";

import { ErrorState } from "../../components/ui/ErrorState";
import { PostCard } from "../../components/ui/PostCard";
import { Screen } from "../../components/ui/Screen";
import { Text } from "../../components/ui/Text";
import { useSessionStore } from "../../stores/session-store";
import { colors, spacing } from "../../theme";
import { Post } from "../../types/api";
import { fetchPosts } from "./api";

const PAGE_SIZE = 10;

function FeedScreenBase() {
  const sessionStore = useSessionStore();

  const feedQuery = useInfiniteQuery({
    queryKey: ["feed"],
    enabled: sessionStore.isHydrated && Boolean(sessionStore.userId),
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      fetchPosts({
        limit: PAGE_SIZE,
        cursor: pageParam,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.nextCursor ?? undefined : undefined,
  });

  const posts = feedQuery.data?.pages.flatMap((page) => page.posts) ?? [];
  const hasPosts = posts.length > 0;
  const isInitialLoading =
    !sessionStore.isHydrated || (feedQuery.isPending && !hasPosts);
  const showInitialError = feedQuery.isError && !hasPosts;

  const handleRefresh = () => {
    void feedQuery.refetch();
  };

  const handleEndReached = () => {
    if (!feedQuery.hasNextPage || feedQuery.isFetchingNextPage) {
      return;
    }

    void feedQuery.fetchNextPage();
  };

  if (isInitialLoading) {
    return (
      <Screen style={styles.centeredState}>
        <ActivityIndicator color={colors.accent} size="large" />
        <Text variant="bodyStrong" tone="muted">
          Загружаем публикации
        </Text>
      </Screen>
    );
  }

  if (showInitialError) {
    return (
      <Screen>
        <ErrorState
          message="Не удалось загрузить публикации"
          onRetry={() => {
            void feedQuery.refetch();
          }}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList<Post>
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onRefresh={handleRefresh}
        refreshing={feedQuery.isRefetching && !feedQuery.isFetchingNextPage}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.45}
        ListHeaderComponent={<FeedHeader />}
        ListEmptyComponent={<EmptyState />}
        ListFooterComponent={
          <FeedFooter
            hasPosts={hasPosts}
            hasNextPage={Boolean(feedQuery.hasNextPage)}
            isFetchingNextPage={feedQuery.isFetchingNextPage}
            isFetchNextPageError={feedQuery.isFetchNextPageError}
            onRetry={() => {
              void feedQuery.fetchNextPage();
            }}
          />
        }
      />
    </Screen>
  );
}

function FeedHeader() {
  return (
    <View style={styles.header}>
      <View style={styles.topBar} />
      <View style={styles.tabRow}>
        <View style={[styles.tab, styles.tabActive]}>
          <Text variant="caption" tone="inverse">
            Все
          </Text>
        </View>
        <View style={styles.tab}>
          <Text variant="caption" tone="muted">
            Бесплатно
          </Text>
        </View>
        <View style={styles.tab}>
          <Text variant="caption" tone="muted">
            Платные
          </Text>
        </View>
      </View>
    </View>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons
        color={colors.accent}
        name="image-search-outline"
        size={56}
      />
      <Text variant="title">Публикаций пока нет</Text>
      <Text variant="body" tone="muted" style={styles.emptyBody}>
        Как только у ваших авторов появится новый контент, он отобразится здесь.
      </Text>
    </View>
  );
}

type FeedFooterProps = {
  hasPosts: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  onRetry: () => void;
};

function FeedFooter({
  hasPosts,
  hasNextPage,
  isFetchingNextPage,
  isFetchNextPageError,
  onRetry,
}: FeedFooterProps) {
  if (!hasPosts) {
    return null;
  }

  if (isFetchingNextPage) {
    return (
      <View style={styles.footerState}>
        <ActivityIndicator color={colors.accent} />
        <Text variant="bodyStrong" tone="muted">
          Загружаем ещё
        </Text>
      </View>
    );
  }

  if (isFetchNextPageError) {
    return (
      <View style={styles.footerState}>
        <Text variant="bodyStrong" tone="danger">
          Не удалось загрузить ещё публикации
        </Text>
        <Pressable onPress={onRetry} style={styles.inlineButton}>
          <Text variant="bodyStrong" tone="inverse">
            Повторить
          </Text>
        </Pressable>
      </View>
    );
  }

  if (!hasNextPage) {
    return (
      <View style={styles.footerState}>
        <Text variant="body" tone="muted">
          Вы просмотрели все публикации.
        </Text>
      </View>
    );
  }

  return <View style={styles.footerSpacer} />;
}

export const FeedScreen = observer(FeedScreenBase);

const styles = StyleSheet.create({
  centeredState: {
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
  },
  content: {
    paddingHorizontal: 10,
    paddingBottom: spacing.xxl,
  },
  header: {
    paddingBottom: 12,
  },
  topBar: {
    height: 4,
    marginHorizontal: -10,
    marginBottom: 10,
    backgroundColor: colors.accent,
  },
  tabRow: {
    flexDirection: "row",
    gap: 8,
  },
  tab: {
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  emptyState: {
    paddingVertical: spacing.xxl,
    alignItems: "center",
    gap: spacing.md,
  },
  emptyBody: {
    textAlign: "center",
    maxWidth: 280,
  },
  footerState: {
    paddingVertical: spacing.lg,
    alignItems: "center",
    gap: spacing.sm,
  },
  footerSpacer: {
    height: spacing.lg,
  },
  inlineButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
});
