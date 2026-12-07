'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { Icon } from '@iconify/react';
import Header from '@/components/Header';
import { FeedCard } from '@/components/FeedCard';
import { EmptyState } from '@/app/(pages)/(gnb)/feed/_components/EmptyState';
import { FeedSkeleton, FeedSkeletonList } from '@/components/FeedSkeleton';
import Footer from '@/components/Footer';
import { ToastBlack } from '@/components/ToastBlack';
import { cn } from '@/lib/utils';
import { useWishlistList } from '../_hooks/useWishlistList';
import { useWishlistPlaceholder } from '../_hooks/useWishlistPlaceholder';
import {
  getGetApiV1WishlistsQueryKey,
  useDeleteApiV1GroupBuysGroupBuyIdWishlist,
} from '@moongchijang/api-client/hooks/wishlist/wishlist';
import {
  GetApiV1WishlistsFilter,
  GetApiV1WishlistsSort,
} from '@moongchijang/api-client/generated/api.schemas';
import { logEvent } from '@/lib/analytics';
import { useAuthStore } from '@moongchijang/api-client/authStore';

export function FavoriteClient() {
  const { isLoggedIn, isInitialized } = useAuthStore();
  const pathname = usePathname();

  if (!isInitialized) return null;

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col h-full min-h-[calc(100dvh-58px)]">
        <Header text="찜" showBackButton={false} />
        <div className="flex-1 flex flex-col items-center justify-center pb-[58px]">
          <div className="flex flex-col items-center gap-g4">
            <Image
              src="/icons/moongchinyang.svg"
              alt=""
              width={51}
              height={65}
              className="mb-g4 w-20 h-25"
            />
            <span className="heading-md-semibold text-text-basic">
              찜한 상품을 확인하려면&#160;
              <Link
                href={`/login?redirect=${encodeURIComponent(pathname)}`}
                className="text-brand-primary"
              >
                로그인
              </Link>
              이 필요해요🥐
            </span>
          </div>
        </div>
      </div>
    );
  }

  return <FavoriteListContent />;
}

const TOAST_DURATION_MS = 3_500;
const REMOVE_FAILED_MESSAGE = '찜 해제에 실패했어요. 다시 시도해 주세요.';

function FavoriteListContent() {
  const queryClient = useQueryClient();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  const showRemoveFailedToast = () => {
    clearTimeout(toastTimerRef.current);
    setToastVisible(true);
    toastTimerRef.current = setTimeout(
      () => setToastVisible(false),
      TOAST_DURATION_MS,
    );
  };

  const {
    items,
    isLoading,
    isError,
    totalElements,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useWishlistList(
    GetApiV1WishlistsFilter.ALL,
    GetApiV1WishlistsSort.LATEST,
  );
  const { wishlistCardExtra } = useWishlistPlaceholder();

  const scrollStateRef = useRef({ hasNextPage, isFetchingNextPage });
  useLayoutEffect(() => {
    scrollStateRef.current = { hasNextPage, isFetchingNextPage };
  });

  const hasFiredRef = useRef(false);
  useEffect(() => {
    if (!isLoading && !isError && !hasFiredRef.current) {
      logEvent('wishlist_view', { item_count: totalElements });
      hasFiredRef.current = true;
    }
  }, [isLoading, isError, totalElements]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const { hasNextPage, isFetchingNextPage } = scrollStateRef.current;
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage]);

  const {
    mutate: removeWishlist,
    variables: removingVars,
    isPending,
  } = useDeleteApiV1GroupBuysGroupBuyIdWishlist({
    mutation: {
      // 목록을 다시 받아올 때까지 pending을 유지해, 해제된 카드가 잠깐 다시 눌리지 않게 함
      onSuccess: (res) => {
        if (res.status !== 200) showRemoveFailedToast();
        return queryClient.invalidateQueries({
          queryKey: getGetApiV1WishlistsQueryKey(),
        });
      },
      onError: showRemoveFailedToast,
    },
  });

  return (
    <div className="flex flex-col h-full">
      <Header text="찜" showBackButton={false} />

      <div className="flex-1 overflow-y-auto flex flex-col">
        <div className="flex-1">
          {/* 목록 */}
          {isLoading ? (
            <div className="px-4 pt-10 pb-5">
              <FeedSkeletonList />
            </div>
          ) : isError && items.length === 0 ? (
            <div className="flex justify-center pt-30 pb-30">
              <span className="heading-md-semibold text-text-basic">
                찜 목록을 불러오지 못했어요
              </span>
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              title={'찜한 공구가 없어요'}
              description={'마음에 드는 공구를 찜해보세요!'}
            />
          ) : (
            <>
              <div className="px-4 py-2">
                <span className="caption-sm-medium text-text-tertiary">
                  전체 {totalElements}개
                </span>
              </div>
              <ul className="grid grid-cols-2 gap-x-3.5 gap-y-4 px-4 pt-1.5 pb-5">
                {items.map((item) => {
                  const isRemoving =
                    isPending && removingVars?.groupBuyId === item.groupBuyId;

                  return (
                    // 링크를 카드 위에 겹치고 하트만 그 위로 올려, 링크 안에 버튼이 들어가지 않게 함
                    <li
                      key={item.groupBuyId}
                      className={cn(
                        'relative isolate transition-opacity',
                        isRemoving && 'opacity-50',
                      )}
                    >
                      <Link
                        href={`/item/${item.groupBuyId}`}
                        aria-label={`${item.productName} 상세 보기`}
                        onClick={() =>
                          logEvent('wishlist_item_click', {
                            item_id: item.groupBuyId,
                            item_name: item.productName,
                          })
                        }
                        className="absolute inset-0 z-1 rounded-xlarge"
                      />
                      <FeedCard
                        storeName={item.storeName}
                        locationLabel={item.regionLabel}
                        productName={item.productName}
                        price={item.price}
                        thumbnailUrl={item.thumbnailUrl}
                        {...wishlistCardExtra}
                        action={
                          <button
                            type="button"
                            onClick={() =>
                              removeWishlist({ groupBuyId: item.groupBuyId })
                            }
                            disabled={isPending}
                            aria-label={`${item.productName} 찜 해제`}
                            className="relative z-2 -m-1 shrink-0 p-1"
                          >
                            <Icon
                              icon="solar:heart-bold"
                              aria-hidden
                              className="size-6 text-icon-primary"
                            />
                          </button>
                        }
                      />
                    </li>
                  );
                })}
                {isFetchingNextPage &&
                  Array.from({ length: 2 }, (_, i) => (
                    <li key={`skeleton-${i}`}>
                      <FeedSkeleton />
                    </li>
                  ))}
              </ul>
            </>
          )}
          <div ref={sentinelRef} className="h-1" />
        </div>
        <Footer hasBottomSticky={false} />
      </div>
      <div
        role="status"
        className="pointer-events-none fixed bottom-24 left-0 right-0 z-50 mx-auto flex max-w-110 justify-center px-4"
      >
        {toastVisible && (
          <ToastBlack
            message={REMOVE_FAILED_MESSAGE}
            isVisible
            icon="cuida:alert-outline"
          />
        )}
      </div>
    </div>
  );
}
