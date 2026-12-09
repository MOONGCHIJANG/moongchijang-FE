/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import {
  useMutation,
  useQuery
} from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult
} from '@tanstack/react-query';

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


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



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





export const getGetApiV1StoresStoreIdPickupAvailabilityQueryKey = (storeId: number,
    params?: GetApiV1StoresStoreIdPickupAvailabilityParams,) => {
    return [
    `/api/v1/stores/${storeId}/pickup-availability`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1StoresStoreIdPickupAvailabilityQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError = NotFoundResponse>(storeId: number,
    params?: GetApiV1StoresStoreIdPickupAvailabilityParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1StoresStoreIdPickupAvailabilityQueryKey(storeId,params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>> = ({ signal }) => getApiV1StoresStoreIdPickupAvailability(storeId,params, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(storeId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1StoresStoreIdPickupAvailabilityQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>>
export type GetApiV1StoresStoreIdPickupAvailabilityQueryError = NotFoundResponse


export function useGetApiV1StoresStoreIdPickupAvailability<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError = NotFoundResponse>(
 storeId: number,
    params: undefined |  GetApiV1StoresStoreIdPickupAvailabilityParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>,
          TError,
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1StoresStoreIdPickupAvailability<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError = NotFoundResponse>(
 storeId: number,
    params?: GetApiV1StoresStoreIdPickupAvailabilityParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>,
          TError,
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1StoresStoreIdPickupAvailability<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError = NotFoundResponse>(
 storeId: number,
    params?: GetApiV1StoresStoreIdPickupAvailabilityParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 방 개설용 픽업 가능 날짜·시간대 조회
 */

export function useGetApiV1StoresStoreIdPickupAvailability<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError = NotFoundResponse>(
 storeId: number,
    params?: GetApiV1StoresStoreIdPickupAvailabilityParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupAvailability>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1StoresStoreIdPickupAvailabilityQueryOptions(storeId,params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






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





export const getGetApiV1StoresStoreIdPickupPolicyQueryKey = (storeId: number,) => {
    return [
    `/api/v1/stores/${storeId}/pickup-policy`
    ] as const;
    }


export const getGetApiV1StoresStoreIdPickupPolicyQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError = ForbiddenResponse | NotFoundResponse>(storeId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1StoresStoreIdPickupPolicyQueryKey(storeId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>> = ({ signal }) => getApiV1StoresStoreIdPickupPolicy(storeId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(storeId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1StoresStoreIdPickupPolicyQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>>
export type GetApiV1StoresStoreIdPickupPolicyQueryError = ForbiddenResponse | NotFoundResponse


export function useGetApiV1StoresStoreIdPickupPolicy<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError = ForbiddenResponse | NotFoundResponse>(
 storeId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>,
          TError,
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1StoresStoreIdPickupPolicy<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError = ForbiddenResponse | NotFoundResponse>(
 storeId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>,
          TError,
          Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1StoresStoreIdPickupPolicy<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError = ForbiddenResponse | NotFoundResponse>(
 storeId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 매장 픽업 정책 조회
 */

export function useGetApiV1StoresStoreIdPickupPolicy<TData = Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError = ForbiddenResponse | NotFoundResponse>(
 storeId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1StoresStoreIdPickupPolicy>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1StoresStoreIdPickupPolicyQueryOptions(storeId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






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




export const getPatchApiV1StoresStoreIdPickupPolicyMutationOptions = <TError = BadRequestResponse | ForbiddenResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1StoresStoreIdPickupPolicy>>, TError,{storeId: number;data: StorePickupPolicyUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof patchApiV1StoresStoreIdPickupPolicy>>, TError,{storeId: number;data: StorePickupPolicyUpdateRequest}, TContext> => {

const mutationKey = ['patchApiV1StoresStoreIdPickupPolicy'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof patchApiV1StoresStoreIdPickupPolicy>>, {storeId: number;data: StorePickupPolicyUpdateRequest}> = (props) => {
          const {storeId,data} = props ?? {};

          return  patchApiV1StoresStoreIdPickupPolicy(storeId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PatchApiV1StoresStoreIdPickupPolicyMutationResult = NonNullable<Awaited<ReturnType<typeof patchApiV1StoresStoreIdPickupPolicy>>>
    export type PatchApiV1StoresStoreIdPickupPolicyMutationBody = StorePickupPolicyUpdateRequest
    export type PatchApiV1StoresStoreIdPickupPolicyMutationError = BadRequestResponse | ForbiddenResponse

    /**
 * @summary 매장 픽업 정책 변경
 */
export const usePatchApiV1StoresStoreIdPickupPolicy = <TError = BadRequestResponse | ForbiddenResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1StoresStoreIdPickupPolicy>>, TError,{storeId: number;data: StorePickupPolicyUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof patchApiV1StoresStoreIdPickupPolicy>>,
        TError,
        {storeId: number;data: StorePickupPolicyUpdateRequest},
        TContext
      > => {
      return useMutation(getPatchApiV1StoresStoreIdPickupPolicyMutationOptions(options), queryClient);
    }
