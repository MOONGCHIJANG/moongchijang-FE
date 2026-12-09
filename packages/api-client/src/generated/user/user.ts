/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import type {
  ApiResponseTransactionRestrictionPage,
  GetApiV1UsersMeTransactionRestrictionsParams
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';

/**
 * @summary 내 거래 제한 이력 조회
 */
export type getApiV1UsersMeTransactionRestrictionsResponse200 = {
  data: ApiResponseTransactionRestrictionPage
  status: 200
}

export type getApiV1UsersMeTransactionRestrictionsResponseSuccess = (getApiV1UsersMeTransactionRestrictionsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeTransactionRestrictionsResponse = (getApiV1UsersMeTransactionRestrictionsResponseSuccess)

export const getGetApiV1UsersMeTransactionRestrictionsUrl = (params?: GetApiV1UsersMeTransactionRestrictionsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/transaction-restrictions?${stringifiedParams}` : `/api/v1/users/me/transaction-restrictions`
}

export const getApiV1UsersMeTransactionRestrictions = async (params?: GetApiV1UsersMeTransactionRestrictionsParams, options?: RequestInit): Promise<getApiV1UsersMeTransactionRestrictionsResponse> => {

  return customFetch<getApiV1UsersMeTransactionRestrictionsResponse>(getGetApiV1UsersMeTransactionRestrictionsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


