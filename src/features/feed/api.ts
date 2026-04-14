import { apiGet } from "../../lib/api/client";
import { PostsPage, PostsResponse } from "../../types/api";

export type FetchPostsParams = {
  limit?: number;
  cursor?: string;
  simulateError?: boolean;
};

export async function fetchPosts(
  params: FetchPostsParams = {},
): Promise<PostsPage> {
  const response = await apiGet<PostsResponse>("/posts", {
    limit: params.limit ?? 10,
    cursor: params.cursor,
    simulate_error: params.simulateError,
  });

  return response.data;
}
