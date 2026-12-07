'use client';
import { Button } from '@moongchijang/ui';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { logEvent } from '@/lib/analytics';
import {
  GetApiV1NotificationsCategory,
  NotificationListResponse,
  NotificationSection,
} from '@moongchijang/api-client/generated/api.schemas';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import NoticeItem from './NoticeItem';
import NoticeSkeleton from './NoticeSkeleton';
import { useNotificationList } from '../_hooks/useNotificationList';
import {
  useNotificationPlaceholder,
  type NotificationItem,
  type NotificationV2Category,
} from '../_hooks/useNotificationPlaceholder';

type NoticeClientProps = {
  initialData: NotificationListResponse;
};

type FilterTab = {
  id: string;
  label: string;
  category: GetApiV1NotificationsCategory;
  v2Category?: NotificationV2Category;
};

const isDev = process.env.NODE_ENV !== 'production';

// 함께 사기·정산은 알림 API에 분류가 없어 운영에는 노출하지 않음
const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: '전체', category: GetApiV1NotificationsCategory.ALL },
  ...(isDev
    ? ([
        {
          id: 'together',
          label: '함께 사기',
          category: GetApiV1NotificationsCategory.ALL,
          v2Category: 'TOGETHER',
        },
        {
          id: 'settlement',
          label: '정산',
          category: GetApiV1NotificationsCategory.ALL,
          v2Category: 'SETTLEMENT',
        },
      ] satisfies FilterTab[])
    : []),
  {
    id: 'pickup',
    label: '픽업',
    category: GetApiV1NotificationsCategory.PICKUP,
  },
  { id: 'wish', label: '찜', category: GetApiV1NotificationsCategory.WISH },
];

function groupBySection(items: NotificationItem[]) {
  return {
    today: items.filter((i) => i.section === NotificationSection.TODAY),
    yesterday: items.filter((i) => i.section === NotificationSection.YESTERDAY),
    older: items.filter((i) => i.section === NotificationSection.OLDER),
  };
}

const NoticeClient = ({ initialData }: NoticeClientProps) => {
  const router = useRouter();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [activeTabId, setActiveTabId] = useState(FILTER_TABS[0].id);
  const activeTab =
    FILTER_TABS.find((tab) => tab.id === activeTabId) ?? FILTER_TABS[0];
  const filter = activeTab.category;
  // 임시 데이터만 보여 주는 탭은 목록 조회 상태(로딩·다음 페이지)를 따르지 않음
  const isPlaceholderTab = Boolean(activeTab.v2Category);

  useEffect(() => {
    const unreadCount = initialData.items.filter((item) => !item.isRead).length;
    logEvent('notification_view', { unread_count: unreadCount });
  }, []);

  const {
    items,
    isLoading,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useNotificationList(filter);
  const { v2Notifications } = useNotificationPlaceholder();

  const canFetchNextPage = hasNextPage && !isPlaceholderTab;
  const scrollStateRef = useRef({
    hasNextPage: canFetchNextPage,
    isFetchingNextPage,
  });
  useLayoutEffect(() => {
    scrollStateRef.current = {
      hasNextPage: canFetchNextPage,
      isFetchingNextPage,
    };
  });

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

  const fetchedItems =
    filter === GetApiV1NotificationsCategory.ALL && isLoading
      ? initialData.items
      : items;
  const displayItems: NotificationItem[] = activeTab.v2Category
    ? v2Notifications.filter((item) => item.v2Category === activeTab.v2Category)
    : activeTab.id === 'all'
      ? [...fetchedItems, ...v2Notifications]
      : fetchedItems;

  const { today, yesterday, older } = groupBySection(displayItems);
  const isEmpty = displayItems.length === 0 && (isPlaceholderTab || !isLoading);

  const showSkeleton =
    !isPlaceholderTab && (isLoading || (isFetching && !isFetchingNextPage));

  const SECTIONS = [
    { label: '오늘', items: today },
    { label: '어제', items: yesterday },
    { label: '이전', items: older },
  ] as const;

  return (
    <div className="flex flex-col gap-g4 bg-bg-white-muted">
      <Header text="알림" onBack={() => router.push('/feed')} />
      <div className="bg-surface-white">
        <div className="flex items-end gap-g5 overflow-x-auto scrollbar-hide px-g7 pt-g3">
          {FILTER_TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeTabId === id}
              onClick={() => setActiveTabId(id)}
              className={cn(
                'shrink-0 border-b px-p4 py-g3 body-md-semibold',
                activeTabId === id
                  ? 'border-text-basic text-text-basic'
                  : 'border-transparent text-text-subtle-inverse',
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {showSkeleton ? (
          <NoticeSkeleton />
        ) : isEmpty ? (
          <div className="px-7 flex flex-col gap-g9 items-center w-full pt-30">
            <div className="flex flex-col gap-3.25 items-center">
              <Image
                src="/images/group-buy-request-complete.svg"
                alt="알림 없음"
                width={110}
                height={72.5}
              />
              <div className="flex flex-col gap-g3 items-center">
                <p className="text-center heading-md-bold">
                  아직 알림이 없어요
                </p>
                <p className="whitespace-pre-line text-center body-md-semibold text-[#757575]">
                  {`공구를 찜하거나 신청하면\n픽업 일정을 알려드려요.`}
                </p>
              </div>
            </div>
            <Button fullWidth onClick={() => router.push('/feed')}>
              공구 둘러보기
            </Button>
          </div>
        ) : (
          <div className="flex flex-col bg-bg-white-muted gap-g5">
            {SECTIONS.filter(({ items }) => items.length > 0).map(
              ({ label, items }) => (
                <div
                  key={label}
                  className="flex flex-col gap-1.25 pt-p5 bg-surface-white"
                >
                  <p className="px-p6 caption-sm-regular text-text-subtle-inverse">
                    {label}
                  </p>
                  <div>
                    {items.map((item) => (
                      <NoticeItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ),
            )}
          </div>
        )}
        <div ref={sentinelRef} className="h-1" />
        {!isPlaceholderTab && isFetchingNextPage && (
          <NoticeSkeleton count={3} />
        )}
      </div>
    </div>
  );
};

export default NoticeClient;
