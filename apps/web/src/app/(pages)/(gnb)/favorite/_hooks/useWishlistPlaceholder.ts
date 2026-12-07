// 찜 v2 화면용 임시 데이터. 서버 API가 나오면 Orval 훅으로 교체하고 이 파일을 삭제합니다.
// 운영 빌드에서 가짜 데이터가 노출되지 않도록 개발 환경에서만 값을 채웁니다.

import type { FeedCardExtra } from '@/components/FeedCard';

const isDev = process.env.NODE_ENV !== 'production';

const WISHLIST_CARD_EXTRA: FeedCardExtra = {
  minQuantity: 15,
};

export function useWishlistPlaceholder() {
  return {
    wishlistCardExtra: isDev ? WISHLIST_CARD_EXTRA : {},
  };
}
