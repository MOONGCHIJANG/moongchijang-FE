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
  ApiResponseInProgressParticipationPage,
  ApiResponseMypageGroupBuyRequestList,
  ApiResponseMypageParticipationList,
  ApiResponseOrganizerRefundPage,
  ApiResponsePickupWaitingParticipationPage,
  ApiResponseRefundList,
  ApiResponseTabCounts,
  ApiResponseTogetherBuyMyPage,
  ApiResponseTogetherBuyMyPageSummary,
  ApiResponseTogetherBuyReportPage,
  BadRequestResponse,
  GetApiV1UsersMeOrganizerRefundsParams,
  GetApiV1UsersMeParticipationsInProgressParams,
  GetApiV1UsersMeParticipationsParams,
  GetApiV1UsersMeParticipationsPickupWaitingParams,
  GetApiV1UsersMeReportsParams,
  GetApiV1UsersMeTogetherBuysParams,
  UnauthorizedResponse
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * v2에서는 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 내 참여 내역 상태별 조회 (v1 레거시)
 */
export type getApiV1UsersMeParticipationsResponse200 = {
  data: ApiResponseMypageParticipationList
  status: 200
}

export type getApiV1UsersMeParticipationsResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type getApiV1UsersMeParticipationsResponseSuccess = (getApiV1UsersMeParticipationsResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeParticipationsResponseError = (getApiV1UsersMeParticipationsResponse400) & {
  headers: Headers;
};

export type getApiV1UsersMeParticipationsResponse = (getApiV1UsersMeParticipationsResponseSuccess | getApiV1UsersMeParticipationsResponseError)

export const getGetApiV1UsersMeParticipationsUrl = (params: GetApiV1UsersMeParticipationsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/participations?${stringifiedParams}` : `/api/v1/users/me/participations`
}

export const getApiV1UsersMeParticipations = async (params: GetApiV1UsersMeParticipationsParams, options?: RequestInit): Promise<getApiV1UsersMeParticipationsResponse> => {

  return customFetch<getApiV1UsersMeParticipationsResponse>(getGetApiV1UsersMeParticipationsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeParticipationsQueryKey = (params?: GetApiV1UsersMeParticipationsParams,) => {
    return [
    `/api/v1/users/me/participations`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1UsersMeParticipationsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError = BadRequestResponse>(params: GetApiV1UsersMeParticipationsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeParticipationsQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>> = ({ signal }) => getApiV1UsersMeParticipations(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeParticipationsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>>
export type GetApiV1UsersMeParticipationsQueryError = BadRequestResponse


export function useGetApiV1UsersMeParticipations<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeParticipationsParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeParticipations<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeParticipationsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeParticipations<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeParticipationsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 내 참여 내역 상태별 조회 (v1 레거시)
 */

export function useGetApiV1UsersMeParticipations<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeParticipationsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipations>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeParticipationsQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2에서는 모집·결제·정산을 하나의 `IN_PROGRESS` 구간으로 보는 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 진행 중 탭 참여 공구 목록 조회 (v1 레거시)
 */
export type getApiV1UsersMeParticipationsInProgressResponse200 = {
  data: ApiResponseInProgressParticipationPage
  status: 200
}

export type getApiV1UsersMeParticipationsInProgressResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1UsersMeParticipationsInProgressResponseSuccess = (getApiV1UsersMeParticipationsInProgressResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeParticipationsInProgressResponseError = (getApiV1UsersMeParticipationsInProgressResponse401) & {
  headers: Headers;
};

export type getApiV1UsersMeParticipationsInProgressResponse = (getApiV1UsersMeParticipationsInProgressResponseSuccess | getApiV1UsersMeParticipationsInProgressResponseError)

export const getGetApiV1UsersMeParticipationsInProgressUrl = (params?: GetApiV1UsersMeParticipationsInProgressParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/participations/in-progress?${stringifiedParams}` : `/api/v1/users/me/participations/in-progress`
}

export const getApiV1UsersMeParticipationsInProgress = async (params?: GetApiV1UsersMeParticipationsInProgressParams, options?: RequestInit): Promise<getApiV1UsersMeParticipationsInProgressResponse> => {

  return customFetch<getApiV1UsersMeParticipationsInProgressResponse>(getGetApiV1UsersMeParticipationsInProgressUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeParticipationsInProgressQueryKey = (params?: GetApiV1UsersMeParticipationsInProgressParams,) => {
    return [
    `/api/v1/users/me/participations/in-progress`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1UsersMeParticipationsInProgressQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError = UnauthorizedResponse>(params?: GetApiV1UsersMeParticipationsInProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeParticipationsInProgressQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>> = ({ signal }) => getApiV1UsersMeParticipationsInProgress(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeParticipationsInProgressQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>>
export type GetApiV1UsersMeParticipationsInProgressQueryError = UnauthorizedResponse


export function useGetApiV1UsersMeParticipationsInProgress<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError = UnauthorizedResponse>(
 params: undefined |  GetApiV1UsersMeParticipationsInProgressParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeParticipationsInProgress<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError = UnauthorizedResponse>(
 params?: GetApiV1UsersMeParticipationsInProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeParticipationsInProgress<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError = UnauthorizedResponse>(
 params?: GetApiV1UsersMeParticipationsInProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 진행 중 탭 참여 공구 목록 조회 (v1 레거시)
 */

export function useGetApiV1UsersMeParticipationsInProgress<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError = UnauthorizedResponse>(
 params?: GetApiV1UsersMeParticipationsInProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsInProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeParticipationsInProgressQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2에서는 `PICKUP` 구간의 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 픽업 대기 탭 참여 완료 공구 이력 조회 (v1 레거시)
 */
export type getApiV1UsersMeParticipationsPickupWaitingResponse200 = {
  data: ApiResponsePickupWaitingParticipationPage
  status: 200
}

export type getApiV1UsersMeParticipationsPickupWaitingResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1UsersMeParticipationsPickupWaitingResponseSuccess = (getApiV1UsersMeParticipationsPickupWaitingResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeParticipationsPickupWaitingResponseError = (getApiV1UsersMeParticipationsPickupWaitingResponse401) & {
  headers: Headers;
};

export type getApiV1UsersMeParticipationsPickupWaitingResponse = (getApiV1UsersMeParticipationsPickupWaitingResponseSuccess | getApiV1UsersMeParticipationsPickupWaitingResponseError)

export const getGetApiV1UsersMeParticipationsPickupWaitingUrl = (params?: GetApiV1UsersMeParticipationsPickupWaitingParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/participations/pickup-waiting?${stringifiedParams}` : `/api/v1/users/me/participations/pickup-waiting`
}

export const getApiV1UsersMeParticipationsPickupWaiting = async (params?: GetApiV1UsersMeParticipationsPickupWaitingParams, options?: RequestInit): Promise<getApiV1UsersMeParticipationsPickupWaitingResponse> => {

  return customFetch<getApiV1UsersMeParticipationsPickupWaitingResponse>(getGetApiV1UsersMeParticipationsPickupWaitingUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeParticipationsPickupWaitingQueryKey = (params?: GetApiV1UsersMeParticipationsPickupWaitingParams,) => {
    return [
    `/api/v1/users/me/participations/pickup-waiting`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1UsersMeParticipationsPickupWaitingQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError = UnauthorizedResponse>(params?: GetApiV1UsersMeParticipationsPickupWaitingParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeParticipationsPickupWaitingQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>> = ({ signal }) => getApiV1UsersMeParticipationsPickupWaiting(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeParticipationsPickupWaitingQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>>
export type GetApiV1UsersMeParticipationsPickupWaitingQueryError = UnauthorizedResponse


export function useGetApiV1UsersMeParticipationsPickupWaiting<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError = UnauthorizedResponse>(
 params: undefined |  GetApiV1UsersMeParticipationsPickupWaitingParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeParticipationsPickupWaiting<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError = UnauthorizedResponse>(
 params?: GetApiV1UsersMeParticipationsPickupWaitingParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeParticipationsPickupWaiting<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError = UnauthorizedResponse>(
 params?: GetApiV1UsersMeParticipationsPickupWaitingParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 픽업 대기 탭 참여 완료 공구 이력 조회 (v1 레거시)
 */

export function useGetApiV1UsersMeParticipationsPickupWaiting<TData = Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError = UnauthorizedResponse>(
 params?: GetApiV1UsersMeParticipationsPickupWaitingParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeParticipationsPickupWaiting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeParticipationsPickupWaitingQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * @summary 내 공구 개설 요청 내역 조회
 */
export type getApiV1UsersMeGroupBuyRequestsResponse200 = {
  data: ApiResponseMypageGroupBuyRequestList
  status: 200
}

export type getApiV1UsersMeGroupBuyRequestsResponseSuccess = (getApiV1UsersMeGroupBuyRequestsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeGroupBuyRequestsResponse = (getApiV1UsersMeGroupBuyRequestsResponseSuccess)

export const getGetApiV1UsersMeGroupBuyRequestsUrl = () => {




  return `/api/v1/users/me/group-buy-requests`
}

export const getApiV1UsersMeGroupBuyRequests = async ( options?: RequestInit): Promise<getApiV1UsersMeGroupBuyRequestsResponse> => {

  return customFetch<getApiV1UsersMeGroupBuyRequestsResponse>(getGetApiV1UsersMeGroupBuyRequestsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeGroupBuyRequestsQueryKey = () => {
    return [
    `/api/v1/users/me/group-buy-requests`
    ] as const;
    }


export const getGetApiV1UsersMeGroupBuyRequestsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeGroupBuyRequestsQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>> = ({ signal }) => getApiV1UsersMeGroupBuyRequests({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeGroupBuyRequestsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>>
export type GetApiV1UsersMeGroupBuyRequestsQueryError = unknown


export function useGetApiV1UsersMeGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 내 공구 개설 요청 내역 조회
 */

export function useGetApiV1UsersMeGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeGroupBuyRequests>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeGroupBuyRequestsQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2에서는 `GET /api/v1/users/me/together-buys/summary`를 사용한다.
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */
export type getApiV1UsersMeTabsCountsResponse200 = {
  data: ApiResponseTabCounts
  status: 200
}

export type getApiV1UsersMeTabsCountsResponseSuccess = (getApiV1UsersMeTabsCountsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeTabsCountsResponse = (getApiV1UsersMeTabsCountsResponseSuccess)

export const getGetApiV1UsersMeTabsCountsUrl = () => {




  return `/api/v1/users/me/tabs/counts`
}

export const getApiV1UsersMeTabsCounts = async ( options?: RequestInit): Promise<getApiV1UsersMeTabsCountsResponse> => {

  return customFetch<getApiV1UsersMeTabsCountsResponse>(getGetApiV1UsersMeTabsCountsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeTabsCountsQueryKey = () => {
    return [
    `/api/v1/users/me/tabs/counts`
    ] as const;
    }


export const getGetApiV1UsersMeTabsCountsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeTabsCountsQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>> = ({ signal }) => getApiV1UsersMeTabsCounts({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeTabsCountsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>>
export type GetApiV1UsersMeTabsCountsQueryError = unknown


export function useGetApiV1UsersMeTabsCounts<TData = Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTabsCounts<TData = Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTabsCounts<TData = Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */

export function useGetApiV1UsersMeTabsCounts<TData = Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTabsCounts>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeTabsCountsQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2에서는 `GET /api/v1/users/me/together-buys/summary`를 사용한다.
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */
export type getApiV1MypageSummaryResponse200 = {
  data: ApiResponseTabCounts
  status: 200
}

export type getApiV1MypageSummaryResponseSuccess = (getApiV1MypageSummaryResponse200) & {
  headers: Headers;
};
;

export type getApiV1MypageSummaryResponse = (getApiV1MypageSummaryResponseSuccess)

export const getGetApiV1MypageSummaryUrl = () => {




  return `/api/v1/mypage/summary`
}

export const getApiV1MypageSummary = async ( options?: RequestInit): Promise<getApiV1MypageSummaryResponse> => {

  return customFetch<getApiV1MypageSummaryResponse>(getGetApiV1MypageSummaryUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1MypageSummaryQueryKey = () => {
    return [
    `/api/v1/mypage/summary`
    ] as const;
    }


export const getGetApiV1MypageSummaryQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1MypageSummaryQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1MypageSummary>>> = ({ signal }) => getApiV1MypageSummary({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1MypageSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1MypageSummary>>>
export type GetApiV1MypageSummaryQueryError = unknown


export function useGetApiV1MypageSummary<TData = Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1MypageSummary>>,
          TError,
          Awaited<ReturnType<typeof getApiV1MypageSummary>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1MypageSummary<TData = Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1MypageSummary>>,
          TError,
          Awaited<ReturnType<typeof getApiV1MypageSummary>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1MypageSummary<TData = Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */

export function useGetApiV1MypageSummary<TData = Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageSummary>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1MypageSummaryQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2에서는 총대 예외 환불만 `GET /api/v1/users/me/organizer-refunds`로 제공한다.
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시)
 */
export type getApiV1MypageRefundsResponse200 = {
  data: ApiResponseRefundList
  status: 200
}

export type getApiV1MypageRefundsResponseSuccess = (getApiV1MypageRefundsResponse200) & {
  headers: Headers;
};
;

export type getApiV1MypageRefundsResponse = (getApiV1MypageRefundsResponseSuccess)

export const getGetApiV1MypageRefundsUrl = () => {




  return `/api/v1/mypage/refunds`
}

export const getApiV1MypageRefunds = async ( options?: RequestInit): Promise<getApiV1MypageRefundsResponse> => {

  return customFetch<getApiV1MypageRefundsResponse>(getGetApiV1MypageRefundsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1MypageRefundsQueryKey = () => {
    return [
    `/api/v1/mypage/refunds`
    ] as const;
    }


export const getGetApiV1MypageRefundsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1MypageRefundsQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1MypageRefunds>>> = ({ signal }) => getApiV1MypageRefunds({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1MypageRefundsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1MypageRefunds>>>
export type GetApiV1MypageRefundsQueryError = unknown


export function useGetApiV1MypageRefunds<TData = Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1MypageRefunds>>,
          TError,
          Awaited<ReturnType<typeof getApiV1MypageRefunds>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1MypageRefunds<TData = Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1MypageRefunds>>,
          TError,
          Awaited<ReturnType<typeof getApiV1MypageRefunds>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1MypageRefunds<TData = Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시)
 */

export function useGetApiV1MypageRefunds<TData = Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1MypageRefundsQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2에서는 총대 예외 환불만 `GET /api/v1/users/me/organizer-refunds`로 제공한다.
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시 alias)
 */
export type getApiV1UsersMeRefundsResponse200 = {
  data: ApiResponseRefundList
  status: 200
}

export type getApiV1UsersMeRefundsResponseSuccess = (getApiV1UsersMeRefundsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeRefundsResponse = (getApiV1UsersMeRefundsResponseSuccess)

export const getGetApiV1UsersMeRefundsUrl = () => {




  return `/api/v1/users/me/refunds`
}

export const getApiV1UsersMeRefunds = async ( options?: RequestInit): Promise<getApiV1UsersMeRefundsResponse> => {

  return customFetch<getApiV1UsersMeRefundsResponse>(getGetApiV1UsersMeRefundsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeRefundsQueryKey = () => {
    return [
    `/api/v1/users/me/refunds`
    ] as const;
    }


export const getGetApiV1UsersMeRefundsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeRefundsQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>> = ({ signal }) => getApiV1UsersMeRefunds({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeRefundsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>>
export type GetApiV1UsersMeRefundsQueryError = unknown


export function useGetApiV1UsersMeRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시 alias)
 */

export function useGetApiV1UsersMeRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeRefundsQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * @summary 내 공구 개설 요청 내역 조회
 */
export type getApiV1MypageGroupBuyRequestsResponse200 = {
  data: ApiResponseMypageGroupBuyRequestList
  status: 200
}

export type getApiV1MypageGroupBuyRequestsResponseSuccess = (getApiV1MypageGroupBuyRequestsResponse200) & {
  headers: Headers;
};
;

export type getApiV1MypageGroupBuyRequestsResponse = (getApiV1MypageGroupBuyRequestsResponseSuccess)

export const getGetApiV1MypageGroupBuyRequestsUrl = () => {




  return `/api/v1/mypage/group-buy-requests`
}

export const getApiV1MypageGroupBuyRequests = async ( options?: RequestInit): Promise<getApiV1MypageGroupBuyRequestsResponse> => {

  return customFetch<getApiV1MypageGroupBuyRequestsResponse>(getGetApiV1MypageGroupBuyRequestsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1MypageGroupBuyRequestsQueryKey = () => {
    return [
    `/api/v1/mypage/group-buy-requests`
    ] as const;
    }


export const getGetApiV1MypageGroupBuyRequestsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1MypageGroupBuyRequestsQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>> = ({ signal }) => getApiV1MypageGroupBuyRequests({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1MypageGroupBuyRequestsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>>
export type GetApiV1MypageGroupBuyRequestsQueryError = unknown


export function useGetApiV1MypageGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>,
          TError,
          Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1MypageGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>,
          TError,
          Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1MypageGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 내 공구 개설 요청 내역 조회
 */

export function useGetApiV1MypageGroupBuyRequests<TData = Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1MypageGroupBuyRequests>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1MypageGroupBuyRequestsQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2 마이페이지의 함께 사기 탭을 위한 목록이다. 구간은 `IN_PROGRESS`(모집·결제·정산), `PICKUP`, `COMPLETED_OR_CANCELLED` 세 가지다.
카드에는 상품·매장·픽업일시·내 수량·내 금액·방 상태·확약 상태·다음 행동을 포함한다.

 * @summary 내 함께 사기 방 목록 조회
 */
export type getApiV1UsersMeTogetherBuysResponse200 = {
  data: ApiResponseTogetherBuyMyPage
  status: 200
}

export type getApiV1UsersMeTogetherBuysResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type getApiV1UsersMeTogetherBuysResponseSuccess = (getApiV1UsersMeTogetherBuysResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeTogetherBuysResponseError = (getApiV1UsersMeTogetherBuysResponse400) & {
  headers: Headers;
};

export type getApiV1UsersMeTogetherBuysResponse = (getApiV1UsersMeTogetherBuysResponseSuccess | getApiV1UsersMeTogetherBuysResponseError)

export const getGetApiV1UsersMeTogetherBuysUrl = (params: GetApiV1UsersMeTogetherBuysParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/together-buys?${stringifiedParams}` : `/api/v1/users/me/together-buys`
}

export const getApiV1UsersMeTogetherBuys = async (params: GetApiV1UsersMeTogetherBuysParams, options?: RequestInit): Promise<getApiV1UsersMeTogetherBuysResponse> => {

  return customFetch<getApiV1UsersMeTogetherBuysResponse>(getGetApiV1UsersMeTogetherBuysUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeTogetherBuysQueryKey = (params?: GetApiV1UsersMeTogetherBuysParams,) => {
    return [
    `/api/v1/users/me/together-buys`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1UsersMeTogetherBuysQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError = BadRequestResponse>(params: GetApiV1UsersMeTogetherBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeTogetherBuysQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>> = ({ signal }) => getApiV1UsersMeTogetherBuys(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeTogetherBuysQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>>
export type GetApiV1UsersMeTogetherBuysQueryError = BadRequestResponse


export function useGetApiV1UsersMeTogetherBuys<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeTogetherBuysParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTogetherBuys<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeTogetherBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTogetherBuys<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeTogetherBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 내 함께 사기 방 목록 조회
 */

export function useGetApiV1UsersMeTogetherBuys<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError = BadRequestResponse>(
 params: GetApiV1UsersMeTogetherBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuys>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeTogetherBuysQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * @summary 내 함께 사기 탭별 건수 조회
 */
export type getApiV1UsersMeTogetherBuysSummaryResponse200 = {
  data: ApiResponseTogetherBuyMyPageSummary
  status: 200
}

export type getApiV1UsersMeTogetherBuysSummaryResponseSuccess = (getApiV1UsersMeTogetherBuysSummaryResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeTogetherBuysSummaryResponse = (getApiV1UsersMeTogetherBuysSummaryResponseSuccess)

export const getGetApiV1UsersMeTogetherBuysSummaryUrl = () => {




  return `/api/v1/users/me/together-buys/summary`
}

export const getApiV1UsersMeTogetherBuysSummary = async ( options?: RequestInit): Promise<getApiV1UsersMeTogetherBuysSummaryResponse> => {

  return customFetch<getApiV1UsersMeTogetherBuysSummaryResponse>(getGetApiV1UsersMeTogetherBuysSummaryUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeTogetherBuysSummaryQueryKey = () => {
    return [
    `/api/v1/users/me/together-buys/summary`
    ] as const;
    }


export const getGetApiV1UsersMeTogetherBuysSummaryQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeTogetherBuysSummaryQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>> = ({ signal }) => getApiV1UsersMeTogetherBuysSummary({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeTogetherBuysSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>>
export type GetApiV1UsersMeTogetherBuysSummaryQueryError = unknown


export function useGetApiV1UsersMeTogetherBuysSummary<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTogetherBuysSummary<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeTogetherBuysSummary<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 내 함께 사기 탭별 건수 조회
 */

export function useGetApiV1UsersMeTogetherBuysSummary<TData = Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeTogetherBuysSummary>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeTogetherBuysSummaryQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * CS 티켓 중 함께 사기 신고 유형만 반환한다. 신고 횟수는 본인에게만 노출한다.
 * @summary 내 함께 사기 신고 내역 조회
 */
export type getApiV1UsersMeReportsResponse200 = {
  data: ApiResponseTogetherBuyReportPage
  status: 200
}

export type getApiV1UsersMeReportsResponseSuccess = (getApiV1UsersMeReportsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeReportsResponse = (getApiV1UsersMeReportsResponseSuccess)

export const getGetApiV1UsersMeReportsUrl = (params?: GetApiV1UsersMeReportsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/reports?${stringifiedParams}` : `/api/v1/users/me/reports`
}

export const getApiV1UsersMeReports = async (params?: GetApiV1UsersMeReportsParams, options?: RequestInit): Promise<getApiV1UsersMeReportsResponse> => {

  return customFetch<getApiV1UsersMeReportsResponse>(getGetApiV1UsersMeReportsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeReportsQueryKey = (params?: GetApiV1UsersMeReportsParams,) => {
    return [
    `/api/v1/users/me/reports`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1UsersMeReportsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError = unknown>(params?: GetApiV1UsersMeReportsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeReportsQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeReports>>> = ({ signal }) => getApiV1UsersMeReports(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeReportsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeReports>>>
export type GetApiV1UsersMeReportsQueryError = unknown


export function useGetApiV1UsersMeReports<TData = Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError = unknown>(
 params: undefined |  GetApiV1UsersMeReportsParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeReports>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeReports>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeReports<TData = Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError = unknown>(
 params?: GetApiV1UsersMeReportsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeReports>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeReports>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeReports<TData = Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError = unknown>(
 params?: GetApiV1UsersMeReportsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 내 함께 사기 신고 내역 조회
 */

export function useGetApiV1UsersMeReports<TData = Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError = unknown>(
 params?: GetApiV1UsersMeReportsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeReports>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeReportsQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 매장 귀책으로 발생한 총대 결제 건의 예외 환불 내역만 반환한다. 참여자 개인 환불 내역은 v2에서 제공하지 않는다.
 * @summary 총대 예외 환불 내역 조회
 */
export type getApiV1UsersMeOrganizerRefundsResponse200 = {
  data: ApiResponseOrganizerRefundPage
  status: 200
}

export type getApiV1UsersMeOrganizerRefundsResponseSuccess = (getApiV1UsersMeOrganizerRefundsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeOrganizerRefundsResponse = (getApiV1UsersMeOrganizerRefundsResponseSuccess)

export const getGetApiV1UsersMeOrganizerRefundsUrl = (params?: GetApiV1UsersMeOrganizerRefundsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/organizer-refunds?${stringifiedParams}` : `/api/v1/users/me/organizer-refunds`
}

export const getApiV1UsersMeOrganizerRefunds = async (params?: GetApiV1UsersMeOrganizerRefundsParams, options?: RequestInit): Promise<getApiV1UsersMeOrganizerRefundsResponse> => {

  return customFetch<getApiV1UsersMeOrganizerRefundsResponse>(getGetApiV1UsersMeOrganizerRefundsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeOrganizerRefundsQueryKey = (params?: GetApiV1UsersMeOrganizerRefundsParams,) => {
    return [
    `/api/v1/users/me/organizer-refunds`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1UsersMeOrganizerRefundsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError = unknown>(params?: GetApiV1UsersMeOrganizerRefundsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeOrganizerRefundsQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>> = ({ signal }) => getApiV1UsersMeOrganizerRefunds(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeOrganizerRefundsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>>
export type GetApiV1UsersMeOrganizerRefundsQueryError = unknown


export function useGetApiV1UsersMeOrganizerRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError = unknown>(
 params: undefined |  GetApiV1UsersMeOrganizerRefundsParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeOrganizerRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError = unknown>(
 params?: GetApiV1UsersMeOrganizerRefundsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeOrganizerRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError = unknown>(
 params?: GetApiV1UsersMeOrganizerRefundsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 총대 예외 환불 내역 조회
 */

export function useGetApiV1UsersMeOrganizerRefunds<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError = unknown>(
 params?: GetApiV1UsersMeOrganizerRefundsParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRefunds>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeOrganizerRefundsQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






