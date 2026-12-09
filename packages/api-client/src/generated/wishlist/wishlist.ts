/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import type {
  ApiResponseWishlistPage,
  GetApiV1WishlistsParams,
  NotFoundResponse,
  SuccessNoDataResponse,
  UnauthorizedResponse
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';

/**
 * @summary 상품 찜 추가
 */
export type postApiV1ProductsProductIdWishlistResponse201 = {
  data: SuccessNoDataResponse
  status: 201
}

export type postApiV1ProductsProductIdWishlistResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1ProductsProductIdWishlistResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type postApiV1ProductsProductIdWishlistResponseSuccess = (postApiV1ProductsProductIdWishlistResponse201) & {
  headers: Headers;
};
export type postApiV1ProductsProductIdWishlistResponseError = (postApiV1ProductsProductIdWishlistResponse401 | postApiV1ProductsProductIdWishlistResponse404) & {
  headers: Headers;
};

export type postApiV1ProductsProductIdWishlistResponse = (postApiV1ProductsProductIdWishlistResponseSuccess | postApiV1ProductsProductIdWishlistResponseError)

export const getPostApiV1ProductsProductIdWishlistUrl = (productId: number,) => {




  return `/api/v1/products/${productId}/wishlist`
}

export const postApiV1ProductsProductIdWishlist = async (productId: number, options?: RequestInit): Promise<postApiV1ProductsProductIdWishlistResponse> => {

  return customFetch<postApiV1ProductsProductIdWishlistResponse>(getPostApiV1ProductsProductIdWishlistUrl(productId),
  {
    ...options,
    method: 'POST'


  }
);}


/**
 * @summary 상품 찜 해제
 */
export type deleteApiV1ProductsProductIdWishlistResponse200 = {
  data: SuccessNoDataResponse
  status: 200
}

export type deleteApiV1ProductsProductIdWishlistResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type deleteApiV1ProductsProductIdWishlistResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type deleteApiV1ProductsProductIdWishlistResponseSuccess = (deleteApiV1ProductsProductIdWishlistResponse200) & {
  headers: Headers;
};
export type deleteApiV1ProductsProductIdWishlistResponseError = (deleteApiV1ProductsProductIdWishlistResponse401 | deleteApiV1ProductsProductIdWishlistResponse404) & {
  headers: Headers;
};

export type deleteApiV1ProductsProductIdWishlistResponse = (deleteApiV1ProductsProductIdWishlistResponseSuccess | deleteApiV1ProductsProductIdWishlistResponseError)

export const getDeleteApiV1ProductsProductIdWishlistUrl = (productId: number,) => {




  return `/api/v1/products/${productId}/wishlist`
}

export const deleteApiV1ProductsProductIdWishlist = async (productId: number, options?: RequestInit): Promise<deleteApiV1ProductsProductIdWishlistResponse> => {

  return customFetch<deleteApiV1ProductsProductIdWishlistResponse>(getDeleteApiV1ProductsProductIdWishlistUrl(productId),
  {
    ...options,
    method: 'DELETE'


  }
);}


/**
 * 상품 단위 찜 API(`/api/v1/products/{productId}/wishlist`)로 전환한다.
 * @deprecated
 * @summary 공구 찜 추가 (레거시)
 */
export type postApiV1GroupBuysGroupBuyIdWishlistResponse201 = {
  data: SuccessNoDataResponse
  status: 201
}

export type postApiV1GroupBuysGroupBuyIdWishlistResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1GroupBuysGroupBuyIdWishlistResponseSuccess = (postApiV1GroupBuysGroupBuyIdWishlistResponse201) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdWishlistResponseError = (postApiV1GroupBuysGroupBuyIdWishlistResponse401) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdWishlistResponse = (postApiV1GroupBuysGroupBuyIdWishlistResponseSuccess | postApiV1GroupBuysGroupBuyIdWishlistResponseError)

export const getPostApiV1GroupBuysGroupBuyIdWishlistUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/wishlist`
}

export const postApiV1GroupBuysGroupBuyIdWishlist = async (groupBuyId: number, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdWishlistResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdWishlistResponse>(getPostApiV1GroupBuysGroupBuyIdWishlistUrl(groupBuyId),
  {
    ...options,
    method: 'POST'


  }
);}


/**
 * 상품 단위 찜 API(`/api/v1/products/{productId}/wishlist`)로 전환한다.
 * @deprecated
 * @summary 공구 찜 해제 (레거시)
 */
export type deleteApiV1GroupBuysGroupBuyIdWishlistResponse200 = {
  data: SuccessNoDataResponse
  status: 200
}

export type deleteApiV1GroupBuysGroupBuyIdWishlistResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type deleteApiV1GroupBuysGroupBuyIdWishlistResponseSuccess = (deleteApiV1GroupBuysGroupBuyIdWishlistResponse200) & {
  headers: Headers;
};
export type deleteApiV1GroupBuysGroupBuyIdWishlistResponseError = (deleteApiV1GroupBuysGroupBuyIdWishlistResponse404) & {
  headers: Headers;
};

export type deleteApiV1GroupBuysGroupBuyIdWishlistResponse = (deleteApiV1GroupBuysGroupBuyIdWishlistResponseSuccess | deleteApiV1GroupBuysGroupBuyIdWishlistResponseError)

export const getDeleteApiV1GroupBuysGroupBuyIdWishlistUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/wishlist`
}

export const deleteApiV1GroupBuysGroupBuyIdWishlist = async (groupBuyId: number, options?: RequestInit): Promise<deleteApiV1GroupBuysGroupBuyIdWishlistResponse> => {

  return customFetch<deleteApiV1GroupBuysGroupBuyIdWishlistResponse>(getDeleteApiV1GroupBuysGroupBuyIdWishlistUrl(groupBuyId),
  {
    ...options,
    method: 'DELETE'


  }
);}


/**
 * 사용자가 찜한 상품을 최신순·인기순·가격순으로 조회한다.
찜 카드는 상품·매장 정보와 최소 수량, 상품 준비 기간 기준 픽업 시작일을 제공하며
공구 진행률·참여자 수·마감 임박 정보는 제공하지 않는다.
상품 연결이 없는 기존 공구 찜은 `targetType=LEGACY_GROUP_BUY`로 반환한다.

 * @summary 상품 찜 목록 조회
 */
export type getApiV1WishlistsResponse200 = {
  data: ApiResponseWishlistPage
  status: 200
}

export type getApiV1WishlistsResponseSuccess = (getApiV1WishlistsResponse200) & {
  headers: Headers;
};
;

export type getApiV1WishlistsResponse = (getApiV1WishlistsResponseSuccess)

export const getGetApiV1WishlistsUrl = (params?: GetApiV1WishlistsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/wishlists?${stringifiedParams}` : `/api/v1/wishlists`
}

export const getApiV1Wishlists = async (params?: GetApiV1WishlistsParams, options?: RequestInit): Promise<getApiV1WishlistsResponse> => {

  return customFetch<getApiV1WishlistsResponse>(getGetApiV1WishlistsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


