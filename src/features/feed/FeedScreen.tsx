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

function FeedScreenBase() {
  const sessionStore = useSessionStore();

  const feedQuery = useInfiniteQuery({
    queryKey: ["feed"],
    enabled: sessionStore.isHydrated && Boolean(sessionStore.userId),
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      fetchPosts({
        limit: 10,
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
      <Text variant="display">Лента</Text>
      <Text variant="body" tone="muted" style={styles.headerBody}>
        Свежие публикации авторов, на которых вы подписаны.
      </Text>
    </View>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyState}>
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
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  header: {
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  headerBody: {
    maxWidth: 320,
  },
  emptyState: {
    paddingVertical: spacing.xxl,
    alignItems: "center",
    gap: spacing.sm,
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
    backgroundColor: colors.text,
  },
});
