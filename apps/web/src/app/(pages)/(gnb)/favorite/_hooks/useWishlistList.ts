'use client';

import { useMemo } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import {
  getApiV1Wishlists,
  getGetApiV1WishlistsQueryKey,
} from '@moongchijang/api-client/hooks/wishlist/wishlist';
import {
  GetApiV1WishlistsFilter,
  GetApiV1WishlistsSort,
  type WishlistItemResponse,
} from '@moongchijang/api-client/generated/api.schemas';

const PAGE_SIZE = 20;

export function useWishlistList(
  filter: GetApiV1WishlistsFilter,
  sort: GetApiV1WishlistsSort,
  excludeClosed?: boolean,
  options?: { enabled?: boolean },
) {
  const baseParams = useMemo(
    () => ({
      filter,
      sort,
      size: PAGE_SIZE,
      ...(excludeClosed ? { excludeClosed: true } : {}),
    }),
    [filter, sort, excludeClosed],
  );

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: getGetApiV1WishlistsQueryKey(baseParams),
    // customFetch는 오류 응답에서 throw하지 않으므로, 실패가 빈 목록으로 보이지 않게 직접 throw
    queryFn: async ({ pageParam, signal }) => {
      const res = await getApiV1Wishlists(
        { ...baseParams, page: pageParam as number },
        { signal },
      );
      if (res.status !== 200) {
        throw new Error(`찜 목록 조회 실패 (status ${res.status})`);
      }
      return res;
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const d = lastPage?.data?.data;
      if (!d) return undefined;
      return d.number + 1 < d.totalPages ? d.number + 1 : undefined;
    },
    ...options,
  });

  const items = useMemo<WishlistItemResponse[]>(
    () => data?.pages.flatMap((page) => page?.data?.data?.content ?? []) ?? [],
    [data],
  );

  const firstPageData = data?.pages[0]?.data?.data;

  return {
    items,
    isLoading,
    isError,
    totalElements: firstPageData?.totalElements ?? 0,
    urgentCount: firstPageData?.urgentCount ?? 0,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
}
