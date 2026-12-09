/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * @summary 상품 찜 추가
 */
export const PostApiV1ProductsProductIdWishlistParams = zod.object({
  productId: zod.number(),
});

/**
 * @summary 상품 찜 해제
 */
export const DeleteApiV1ProductsProductIdWishlistParams = zod.object({
  productId: zod.number(),
});

export const DeleteApiV1ProductsProductIdWishlistResponse = zod.object({
  success: zod.boolean(),
  data: zod.unknown().nullable(),
  error: zod.unknown().nullable(),
});

/**
 * 상품 단위 찜 API(`/api/v1/products/{productId}/wishlist`)로 전환한다.
 * @deprecated
 * @summary 공구 찜 추가 (레거시)
 */
export const PostApiV1GroupBuysGroupBuyIdWishlistParams = zod.object({
  groupBuyId: zod.number(),
});

/**
 * 상품 단위 찜 API(`/api/v1/products/{productId}/wishlist`)로 전환한다.
 * @deprecated
 * @summary 공구 찜 해제 (레거시)
 */
export const DeleteApiV1GroupBuysGroupBuyIdWishlistParams = zod.object({
  groupBuyId: zod.number(),
});

export const DeleteApiV1GroupBuysGroupBuyIdWishlistResponse = zod.object({
  success: zod.boolean(),
  data: zod.unknown().nullable(),
  error: zod.unknown().nullable(),
});

/**
 * 사용자가 찜한 상품을 최신순·인기순·가격순으로 조회한다.
찜 카드는 상품·매장 정보와 최소 수량, 상품 준비 기간 기준 픽업 시작일을 제공하며
공구 진행률·참여자 수·마감 임박 정보는 제공하지 않는다.
상품 연결이 없는 기존 공구 찜은 `targetType=LEGACY_GROUP_BUY`로 반환한다.

 * @summary 상품 찜 목록 조회
 */
export const getApiV1WishlistsQuerySortDefault = `LATEST`;
export const getApiV1WishlistsQueryPageDefault = 1;

export const getApiV1WishlistsQuerySizeDefault = 20;
export const getApiV1WishlistsQuerySizeMax = 100;

export const GetApiV1WishlistsQueryParams = zod.object({
  sort: zod
    .enum(['LATEST', 'POPULAR', 'PRICE_ASC'])
    .default(getApiV1WishlistsQuerySortDefault)
    .describe(
      'LATEST=최근 찜한 순 \/ POPULAR=진행 중인 함께 사기 방이 많은 순 \/ PRICE_ASC=낮은 단가 순',
    ),
  page: zod
    .number()
    .min(1)
    .default(getApiV1WishlistsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1WishlistsQuerySizeMax)
    .default(getApiV1WishlistsQuerySizeDefault),
});

export const GetApiV1WishlistsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        targetType: zod
          .enum(['PRODUCT', 'LEGACY_GROUP_BUY'])
          .describe(
            'PRODUCT=상품 찜 \/ LEGACY_GROUP_BUY=상품 연결이 없는 기존 공구 찜',
          ),
        productId: zod
          .number()
          .nullable()
          .describe('상품 ID. LEGACY_GROUP_BUY이면 null'),
        groupBuyId: zod
          .number()
          .nullable()
          .describe('기존 공구 ID. PRODUCT이면 null'),
        thumbnailUrl: zod.string().nullable().describe('대표 썸네일 URL'),
        storeName: zod.string(),
        regionLabel: zod.string().describe('시\/도 한글 라벨'),
        productName: zod.string(),
        unitPrice: zod.number().describe('상품 단가'),
        minQuantity: zod.number().describe('최소 구매 수량'),
        pickupAvailableFrom: zod.iso
          .date()
          .describe('상품 준비 기간 기준 픽업 시작일'),
        activeTogetherRoomCount: zod
          .number()
          .describe('진행 중인 함께 사기 방 수. POPULAR 정렬 기준으로 사용'),
        isWishlisted: zod.boolean().describe('찜 여부'),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});
