/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import type {
  ApiResponseStorePickupAvailability,
  ApiResponseStorePickupPolicy,
  BadRequestResponse,
  ForbiddenResponse,
  GetApiV1StoresStoreIdPickupAvailabilityParams,
  NotFoundResponse,
  StorePickupPolicyUpdateRequest
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';

/**
 * 함께 사기 방 생성 화면의 캘린더에 사용할 매장별 픽업 가능 날짜와 1시간 단위 시간대를 반환한다.
지난 날짜, 준비 기간 이내 날짜, 최대 리드타임 초과 날짜, 정기·임시 휴무일은 선택 불가로 반환한다.
`paymentDeadline`은 선택한 픽업일에서 매장 준비 기간을 뺀 날의 23:59이며, 당일 마감 여부도 함께 제공한다.

 * @summary 방 개설용 픽업 가능 날짜·시간대 조회
 */
export type getApiV1StoresStoreIdPickupAvailabilityResponse200 = {
  data: ApiResponseStorePickupAvailability
  status: 200
}

export type getApiV1StoresStoreIdPickupAvailabilityResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1StoresStoreIdPickupAvailabilityResponseSuccess = (getApiV1StoresStoreIdPickupAvailabilityResponse200) & {
  headers: Headers;
};
export type getApiV1StoresStoreIdPickupAvailabilityResponseError = (getApiV1StoresStoreIdPickupAvailabilityResponse404) & {
  headers: Headers;
};

export type getApiV1StoresStoreIdPickupAvailabilityResponse = (getApiV1StoresStoreIdPickupAvailabilityResponseSuccess | getApiV1StoresStoreIdPickupAvailabilityResponseError)

export const getGetApiV1StoresStoreIdPickupAvailabilityUrl = (storeId: number,
    params?: GetApiV1StoresStoreIdPickupAvailabilityParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/stores/${storeId}/pickup-availability?${stringifiedParams}` : `/api/v1/stores/${storeId}/pickup-availability`
}

export const getApiV1StoresStoreIdPickupAvailability = async (storeId: number,
    params?: GetApiV1StoresStoreIdPickupAvailabilityParams, options?: RequestInit): Promise<getApiV1StoresStoreIdPickupAvailabilityResponse> => {

  return customFetch<getApiV1StoresStoreIdPickupAvailabilityResponse>(getGetApiV1StoresStoreIdPickupAvailabilityUrl(storeId,params),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * 매장 소유자 또는 운영자가 준비 기간, 최대 리드타임, 정기 휴무, 임시 휴무, 픽업 시간대를 조회한다.
 * @summary 매장 픽업 정책 조회
 */
export type getApiV1StoresStoreIdPickupPolicyResponse200 = {
  data: ApiResponseStorePickupPolicy
  status: 200
}

export type getApiV1StoresStoreIdPickupPolicyResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1StoresStoreIdPickupPolicyResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1StoresStoreIdPickupPolicyResponseSuccess = (getApiV1StoresStoreIdPickupPolicyResponse200) & {
  headers: Headers;
};
export type getApiV1StoresStoreIdPickupPolicyResponseError = (getApiV1StoresStoreIdPickupPolicyResponse403 | getApiV1StoresStoreIdPickupPolicyResponse404) & {
  headers: Headers;
};

export type getApiV1StoresStoreIdPickupPolicyResponse = (getApiV1StoresStoreIdPickupPolicyResponseSuccess | getApiV1StoresStoreIdPickupPolicyResponseError)

export const getGetApiV1StoresStoreIdPickupPolicyUrl = (storeId: number,) => {




  return `/api/v1/stores/${storeId}/pickup-policy`
}

export const getApiV1StoresStoreIdPickupPolicy = async (storeId: number, options?: RequestInit): Promise<getApiV1StoresStoreIdPickupPolicyResponse> => {

  return customFetch<getApiV1StoresStoreIdPickupPolicyResponse>(getGetApiV1StoresStoreIdPickupPolicyUrl(storeId),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * 현재 역할이 해당 매장 SELLER 또는 ADMIN일 때만 수정할 수 있다. 시간대별 수량 제한은 미확정 정책이므로 `capacity`가 null이면 제한하지 않는다.
 * @summary 매장 픽업 정책 변경
 */
export type patchApiV1StoresStoreIdPickupPolicyResponse200 = {
  data: ApiResponseStorePickupPolicy
  status: 200
}

export type patchApiV1StoresStoreIdPickupPolicyResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type patchApiV1StoresStoreIdPickupPolicyResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type patchApiV1StoresStoreIdPickupPolicyResponseSuccess = (patchApiV1StoresStoreIdPickupPolicyResponse200) & {
  headers: Headers;
};
export type patchApiV1StoresStoreIdPickupPolicyResponseError = (patchApiV1StoresStoreIdPickupPolicyResponse400 | patchApiV1StoresStoreIdPickupPolicyResponse403) & {
  headers: Headers;
};

export type patchApiV1StoresStoreIdPickupPolicyResponse = (patchApiV1StoresStoreIdPickupPolicyResponseSuccess | patchApiV1StoresStoreIdPickupPolicyResponseError)

export const getPatchApiV1StoresStoreIdPickupPolicyUrl = (storeId: number,) => {




  return `/api/v1/stores/${storeId}/pickup-policy`
}

export const patchApiV1StoresStoreIdPickupPolicy = async (storeId: number,
    storePickupPolicyUpdateRequest: StorePickupPolicyUpdateRequest, options?: RequestInit): Promise<patchApiV1StoresStoreIdPickupPolicyResponse> => {

  return customFetch<patchApiV1StoresStoreIdPickupPolicyResponse>(getPatchApiV1StoresStoreIdPickupPolicyUrl(storeId),
  {
    ...options,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      storePickupPolicyUpdateRequest,)
  }
);}


