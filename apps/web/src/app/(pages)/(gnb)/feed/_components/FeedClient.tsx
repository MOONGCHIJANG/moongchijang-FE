'use client';

import {
  useState,
  useCallback,
  useMemo,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { FeedTopBar } from './FeedTopBar';
import { SearchBar } from './SearchBar';
import { FilterBar, FilterId, FILTERS } from './FilterBar';
import { FeedCard } from '@/components/FeedCard';
import { FeedSkeletonList } from '@/components/FeedSkeleton';
import { LocationBottomSheet } from './LocationBottomSheet';
import { SearchOverlay } from './SearchOverlay';
import { EmptyState } from './EmptyState';
import { GroupBuyRequestCard } from './GroupBuyRequestCard';
import { PickupCard } from './PickupCard';
import { MyGroupBuySection } from './MyGroupBuySection';
import { GuestGuideCard } from './GuestGuideCard';
import { REGIONS_DATA, Region } from '@/constants/regions';
import {
  usePostApiV1Search,
  getGetApiV1SearchRecentQueryKey,
} from '@moongchijang/api-client/hooks/group-buy/group-buy';
import {
  type ApiResponseSearchAnalysisData,
  ApiResponseSearchAnalysisDataSearchCase,
  ApiResponseSearchAnalysisDataUiState,
} from '@moongchijang/api-client/generated/api.schemas';
import { useAuthStore } from '@moongchijang/api-client/authStore';
import { useFeedList } from '../_hooks/useFeedList';
import { useRecentSearches } from '../_hooks/useRecentSearches';
import { useFeedHomePlaceholder } from '../_hooks/useFeedHomePlaceholder';
import { logEvent } from '@/lib/analytics';
import Footer from '@/components/Footer';

const ALL_REGIONS = REGIONS_DATA.flatMap((city) => city.regions);
const VALID_FILTERS = FILTERS.map((f) => f.id);
const DEFAULT_REGION = REGIONS_DATA[0].regions[0];

function filterFromParam(param: string | null): FilterId {
  return VALID_FILTERS.includes(param as FilterId)
    ? (param as FilterId)
    : 'all';
}

function regionsFromParams(districtParams: string[]): Region[] {
  if (districtParams.length === 0) return [DEFAULT_REGION];
  const found = districtParams
    .map((d) => ALL_REGIONS.find((r) => r.districtType === d))
    .filter((r): r is Region => !!r);
  return found.length > 0 ? found : [DEFAULT_REGION];
}

export function FeedClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [activeFilter, setActiveFilter] = useState<FilterId>(() =>
    filterFromParam(searchParams.get('filter')),
  );
  const [isLocationSheetOpen, setIsLocationSheetOpen] = useState(false);
  const [selectedRegions, setSelectedRegions] = useState<Region[]>(() =>
    regionsFromParams(searchParams.getAll('districts')),
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(
    () => searchParams.get('search') ?? '',
  );
  const [searchKeyword, setSearchKeyword] = useState(
    () => searchParams.get('search') ?? '',
  );
  const [searchAnalysis, setSearchAnalysis] =
    useState<ApiResponseSearchAnalysisData | null>(null);

  const queryClient = useQueryClient();
  const { recentSearches, removeRecentSearch, clearRecentSearches } =
    useRecentSearches();
  const { mutate: executeSearch, isPending: isSearchPending } =
    usePostApiV1Search({
      mutation: {
        onSuccess: (data) => {
          queryClient.invalidateQueries({
            queryKey: getGetApiV1SearchRecentQueryKey(),
          });
          setSearchAnalysis(
            data.status === 200 ? (data.data?.data ?? null) : null,
          );
        },
      },
    });

  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const isInitialized = useAuthStore((s) => s.isInitialized);
  const { todayPickup, myGroupBuys, feedCardExtra } = useFeedHomePlaceholder();

  const sentinelRef = useRef<HTMLDivElement>(null);

  const updateUrl = useCallback(
    (updates: Record<string, string | string[] | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        params.delete(key);
        if (value !== null) {
          if (Array.isArray(value)) {
            value.forEach((v) => params.append(key, v));
          } else {
            params.set(key, value);
          }
        }
      });
      const qs = params.toString();
      router.replace(`${pathname}${qs ? `?${qs}` : ''}`, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const districts = useMemo(
    () =>
      selectedRegions
        .filter((r) => r.districtType !== 'NATIONWIDE')
        .map((r) => r.districtType),
    [selectedRegions],
  );

  const {
    feeds,
    hasSearchResult,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFeedList(activeFilter, districts, { enabled: !searchKeyword });

  const isSearchMode = !!searchKeyword;
  const displayItems = isSearchMode ? (searchAnalysis?.results ?? []) : feeds;
  const isDisplayLoading = isSearchMode
    ? isSearchPending && !searchAnalysis
    : isLoading;

  // ref로 최신 scroll 상태 유지 → observer는 fetchNextPage가 바뀔 때만 재생성
  const scrollStateRef = useRef({
    hasNextPage,
    isFetchingNextPage,
    hasSearchResult,
  });
  useLayoutEffect(() => {
    scrollStateRef.current = {
      hasNextPage,
      isFetchingNextPage,
      hasSearchResult,
    };
  });

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const { hasNextPage, isFetchingNextPage, hasSearchResult } =
          scrollStateRef.current;
        if (
          entries[0].isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage &&
          hasSearchResult
        ) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage]);

  const handleSearch = (keyword: string) => {
    setSearchKeyword(keyword);
    setSearchInput(keyword);
    setIsSearchOpen(false);
    updateUrl({ search: keyword || null, q: null });
    if (keyword) {
      executeSearch({ data: { keyword } });
    } else {
      setSearchAnalysis(null);
    }
  };

  const handleCloseSearch = () => {
    if (searchInput === '') {
      setSearchKeyword('');
      setSearchAnalysis(null);
      updateUrl({ search: null });
    } else {
      setSearchInput(searchKeyword);
    }
    setIsSearchOpen(false);
  };

  const handleFilterChange = (filter: FilterId) => {
    logEvent('search_chip_select', {
      chip_name: FILTERS.find((f) => f.id === filter)?.label ?? filter,
    });
    setActiveFilter(filter);
    updateUrl({ filter: filter === 'all' ? null : filter });
  };

  const handleApplyLocation = (newRegions: Region[]) => {
    const resolved = newRegions.length > 0 ? newRegions : [DEFAULT_REGION];
    const regionBefore = selectedRegions.map((r) => r.name).join(',');
    const regionAfter = resolved.map((r) => r.name).join(',');
    logEvent('region_change', {
      region_before: regionBefore,
      region_after: regionAfter,
    });
    logEvent('search_filter_apply', {
      filter_type: 'region',
      filter_value: regionAfter,
    });
    setSelectedRegions(resolved);
    setIsLocationSheetOpen(false);
    const districtValues = resolved.map((r) => r.districtType);
    updateUrl({
      districts:
        districtValues.length === 1 &&
        districtValues[0] === DEFAULT_REGION.districtType
          ? null
          : districtValues,
    });
  };

  const handleOpenRequestSheet = useCallback(() => {
    if (searchKeyword) {
      logEvent('group_request_cta_click', {
        search_term: searchKeyword,
        source: 'search_empty',
      });
    }
    const params = new URLSearchParams();
    if (searchAnalysis?.detectedProduct)
      params.set('bakery', searchAnalysis.detectedProduct);
    params.set('source', 'search_empty');

    const qs = params.toString();
    router.push(`/request/new${qs ? `?${qs}` : ''}`);
  }, [router, searchAnalysis, searchKeyword]);

  const locationDisplayText =
    selectedRegions.length === 1
      ? (selectedRegions[0]?.name ?? '지역 선택')
      : `${selectedRegions[0]?.name ?? '지역 선택'} 외 ${selectedRegions.length - 1}곳`;

  return (
    <>
      <header
        className="sticky top-0 z-10 flex flex-col gap-3 bg-bg-white-muted px-4 pb-2 pt-4"
        style={{ paddingTop: 'calc(16px + env(safe-area-inset-top, 0px))' }}
      >
        <FeedTopBar
          location={locationDisplayText}
          onLocationClick={() => setIsLocationSheetOpen(true)}
          onNotificationClick={() => router.push('/notifications')}
          showQr={isLoggedIn}
        />

        <div className="cursor-pointer" onClick={() => setIsSearchOpen(true)}>
          <SearchBar
            value={searchInput}
            onClear={() => {
              setSearchInput('');
              setIsSearchOpen(true);
            }}
          />
        </div>
      </header>

      <div className="flex flex-col gap-4 px-4">
        {!isSearchMode &&
          isInitialized &&
          (isLoggedIn ? (
            <>
              {todayPickup && <PickupCard {...todayPickup} />}
              {myGroupBuys.length > 0 && (
                <MyGroupBuySection items={myGroupBuys} />
              )}
            </>
          ) : (
            <GuestGuideCard />
          ))}

        {!isSearchMode && (
          // top의 124px는 헤더 높이. 패딩·음수 마진은 지나가는 카드를 배경으로 가리면서 위 16px, 아래 8px 간격을 유지
          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            className="sticky top-[calc(124px+env(safe-area-inset-top,0px))] z-5 -mx-4 -mb-4 -mt-2 bg-bg-white-muted px-4 py-2"
          />
        )}

        {isDisplayLoading ? (
          <FeedSkeletonList />
        ) : !isSearchMode && !hasSearchResult ? (
          <>
            <div className="flex flex-col items-center pt-6 pb-0">
              <div className="px-3 py-1 bg-surface-brand-lighter rounded-lg inline-flex justify-center items-center">
                <span className="text-center text-text-brand text-base font-bold font-pretendard leading-6">
                  해당 지역은 공구 준비중이에요
                </span>
              </div>
              <div className="mt-3 h-14 border-l-2 border-dashed border-surface-brand" />
              <div className="h-2 w-2 rounded-full bg-surface-brand" />
            </div>
            <div className="-mx-4 -mt-4 flex flex-col gap-4 rounded-t-3xl bg-bg-white px-4 pt-5 pb-5">
              <span className="heading-sm-bold text-text-basic font-pretendard">
                지금 인기 있는 공구 상품
              </span>
              <div className="grid grid-cols-2 gap-x-3.5 gap-y-4">
                {feeds.map((feed, index) => (
                  <Link
                    key={feed.id}
                    href={`/item/${feed.id}`}
                    onClick={() =>
                      logEvent('feed_item_click', {
                        item_id: feed.id,
                        item_name: feed.productName,
                        store_name: feed.storeName,
                        position: index,
                      })
                    }
                  >
                    <FeedCard
                      {...feed}
                      {...feedCardExtra}
                      locationLabel={feed.districtLabel}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {displayItems.length === 0 && (
              <EmptyState
                title={'원하시는 공구가\n아직 없어요'}
                description={'다른 검색어를 입력하거나\n입점을 요청해보세요.'}
              />
            )}
            {displayItems.length > 0 && (
              <div className="grid grid-cols-2 gap-x-3.5 gap-y-4">
                {displayItems.map((feed, index) => (
                  <Link
                    key={feed.id}
                    href={`/item/${feed.id}`}
                    onClick={() =>
                      logEvent('feed_item_click', {
                        item_id: feed.id,
                        item_name: feed.productName,
                        store_name: feed.storeName,
                        position: index,
                      })
                    }
                  >
                    <FeedCard
                      {...feed}
                      {...feedCardExtra}
                      locationLabel={feed.districtLabel}
                    />
                  </Link>
                ))}
              </div>
            )}
            {isSearchMode &&
            (searchAnalysis?.uiState ===
              ApiResponseSearchAnalysisDataUiState.RESULTS ||
              searchAnalysis?.uiState ===
                ApiResponseSearchAnalysisDataUiState.EMPTY_CAN_REQUEST) ? (
              <>
                {searchAnalysis.detectedProduct &&
                !searchAnalysis.detectedRegion ? (
                  <GroupBuyRequestCard
                    icon="/icons/search.svg"
                    title={`찾으시는 ${searchAnalysis.detectedProduct} 공구가\n없나요?`}
                    onRequest={handleOpenRequestSheet}
                  />
                ) : !searchAnalysis.detectedProduct &&
                  searchAnalysis.detectedRegion ? (
                  <GroupBuyRequestCard
                    icon="/icons/search.svg"
                    title={`찾으시는 ${searchAnalysis.detectedRegion} 공구가\n없나요?`}
                    onRequest={handleOpenRequestSheet}
                  />
                ) : searchAnalysis.detectedProduct &&
                  searchAnalysis.detectedRegion ? (
                  <GroupBuyRequestCard
                    icon="/icons/search.svg"
                    title={`찾으시는 ${searchAnalysis.detectedProduct} 공구가\n없나요?`}
                    onRequest={handleOpenRequestSheet}
                  />
                ) : (
                  <GroupBuyRequestCard onRequest={handleOpenRequestSheet} />
                )}
              </>
            ) : !isSearchMode ? (
              hasSearchResult &&
              feeds.length > 0 &&
              !hasNextPage && (
                <div className="flex flex-col gap-5 pt-1">
                  <p className="text-center text-[10px] font-medium leading-[18px] text-text-tertiary">
                    {locationDisplayText} 상품은 여기까지예요 ·{' '}
                    <button
                      type="button"
                      className="underline"
                      onClick={() => setIsLocationSheetOpen(true)}
                    >
                      다른 지역 보기
                    </button>
                  </p>
                  <GroupBuyRequestCard
                    onRequest={() => router.push('/request/new')}
                  />
                </div>
              )
            ) : (
              <GroupBuyRequestCard onRequest={handleOpenRequestSheet} />
            )}
          </>
        )}

        <div ref={sentinelRef} className="h-1" />
        {isFetchingNextPage && <FeedSkeletonList />}
      </div>

      <Footer hasBottomSticky={false} />

      <LocationBottomSheet
        isOpen={isLocationSheetOpen}
        onClose={() => setIsLocationSheetOpen(false)}
        selectedRegions={selectedRegions}
        onApply={handleApplyLocation}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={handleCloseSearch}
        onSearch={handleSearch}
        inputValue={searchInput}
        onInputChange={setSearchInput}
        recentSearches={recentSearches}
        onRemoveRecent={removeRecentSearch}
        onClearRecent={clearRecentSearches}
      />
    </>
  );
}
