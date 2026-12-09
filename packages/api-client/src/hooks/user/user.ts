/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import {
  useQuery
} from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseQueryOptions,
  UseQueryResult
} from '@tanstack/react-query';

import type {
  ApiResponseTransactionRestrictionPage,
  GetApiV1UsersMeTransactionRestrictionsParams
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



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





export const getGetApiV1UsersMeTransactionRestrictionsQueryKey = (params?: GetApiV1UsersMeTransactionRestrictionsParams,) => {
    return [
    `/api/v1/users/me/transaction-restrictions`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1UsersMeTransactionRestrictionsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError = unknown>(params?: GetApiV1UsersMeTransactionRestrictionsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeTransactionRestrictionsQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>> = ({ signal }) => getApiV1UsersMeTransactionRestrictions(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeTransactionRestrictionsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>>
export type GetApiV1UsersMeTransactionRestrictionsQueryError = unknown


export function useGetApiV1UsersMeTransactionRestrictions<TData = Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError = unknown>(
 params: undefined |  GetApiV1UsersMeTransactionRestrictionsParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTransactionRestrictions<TData = Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError = unknown>(
 params?: GetApiV1UsersMeTransactionRestrictionsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTransactionRestrictions<TData = Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError = unknown>(
 params?: GetApiV1UsersMeTransactionRestrictionsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 내 거래 제한 이력 조회
 */

export function useGetApiV1UsersMeTransactionRestrictions<TData = Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError = unknown>(
 params?: GetApiV1UsersMeTransactionRestrictionsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTransactionRestrictions>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeTransactionRestrictionsQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






