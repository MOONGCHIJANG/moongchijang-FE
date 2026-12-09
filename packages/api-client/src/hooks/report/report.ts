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
  ApiResponseTogetherBuyReportGuidance,
  ApiResponseTogetherBuyReportReceipt,
  BadRequestResponse,
  ConflictResponse,
  TogetherBuyReportCreateRequest
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * 사기 의심, 미정산, 부적절 행위를 기존 CS 티켓으로 접수한다. 플랫폼은 참여자 간 송금을 중개하거나 환불하지 않는다.
 * @summary 함께 사기 신고 접수
 */
export type postApiV1CsTicketsReportsResponse201 = {
  data: ApiResponseTogetherBuyReportReceipt
  status: 201
}

export type postApiV1CsTicketsReportsResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1CsTicketsReportsResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1CsTicketsReportsResponseSuccess = (postApiV1CsTicketsReportsResponse201) & {
  headers: Headers;
};
export type postApiV1CsTicketsReportsResponseError = (postApiV1CsTicketsReportsResponse400 | postApiV1CsTicketsReportsResponse409) & {
  headers: Headers;
};

export type postApiV1CsTicketsReportsResponse = (postApiV1CsTicketsReportsResponseSuccess | postApiV1CsTicketsReportsResponseError)

export const getPostApiV1CsTicketsReportsUrl = () => {




  return `/api/v1/cs-tickets/reports`
}

export const postApiV1CsTicketsReports = async (togetherBuyReportCreateRequest: TogetherBuyReportCreateRequest, options?: RequestInit): Promise<postApiV1CsTicketsReportsResponse> => {

  return customFetch<postApiV1CsTicketsReportsResponse>(getPostApiV1CsTicketsReportsUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyReportCreateRequest,)
  }
);}




export const getPostApiV1CsTicketsReportsMutationOptions = <TError = BadRequestResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1CsTicketsReports>>, TError,{data: TogetherBuyReportCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1CsTicketsReports>>, TError,{data: TogetherBuyReportCreateRequest}, TContext> => {

const mutationKey = ['postApiV1CsTicketsReports'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1CsTicketsReports>>, {data: TogetherBuyReportCreateRequest}> = (props) => {
          const {data} = props ?? {};

          return  postApiV1CsTicketsReports(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1CsTicketsReportsMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1CsTicketsReports>>>
    export type PostApiV1CsTicketsReportsMutationBody = TogetherBuyReportCreateRequest
    export type PostApiV1CsTicketsReportsMutationError = BadRequestResponse | ConflictResponse

    /**
 * @summary 함께 사기 신고 접수
 */
export const usePostApiV1CsTicketsReports = <TError = BadRequestResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1CsTicketsReports>>, TError,{data: TogetherBuyReportCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1CsTicketsReports>>,
        TError,
        {data: TogetherBuyReportCreateRequest},
        TContext
      > => {
      return useMutation(getPostApiV1CsTicketsReportsMutationOptions(options), queryClient);
    }
    /**
 * 송금 분쟁 시 플랫폼의 비중개 원칙, 신고 범위, 경찰청 사이버범죄 신고 경로를 반환한다.
 * @summary 신고 및 분쟁 안내 조회
 */
export type getApiV1CsTicketsReportGuidanceResponse200 = {
  data: ApiResponseTogetherBuyReportGuidance
  status: 200
}

export type getApiV1CsTicketsReportGuidanceResponseSuccess = (getApiV1CsTicketsReportGuidanceResponse200) & {
  headers: Headers;
};
;

export type getApiV1CsTicketsReportGuidanceResponse = (getApiV1CsTicketsReportGuidanceResponseSuccess)

export const getGetApiV1CsTicketsReportGuidanceUrl = () => {




  return `/api/v1/cs-tickets/report-guidance`
}

export const getApiV1CsTicketsReportGuidance = async ( options?: RequestInit): Promise<getApiV1CsTicketsReportGuidanceResponse> => {

  return customFetch<getApiV1CsTicketsReportGuidanceResponse>(getGetApiV1CsTicketsReportGuidanceUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1CsTicketsReportGuidanceQueryKey = () => {
    return [
    `/api/v1/cs-tickets/report-guidance`
    ] as const;
    }


export const getGetApiV1CsTicketsReportGuidanceQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1CsTicketsReportGuidanceQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>> = ({ signal }) => getApiV1CsTicketsReportGuidance({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1CsTicketsReportGuidanceQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>>
export type GetApiV1CsTicketsReportGuidanceQueryError = unknown


export function useGetApiV1CsTicketsReportGuidance<TData = Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>,
          TError,
          Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1CsTicketsReportGuidance<TData = Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>,
          TError,
          Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1CsTicketsReportGuidance<TData = Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 신고 및 분쟁 안내 조회
 */

export function useGetApiV1CsTicketsReportGuidance<TData = Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1CsTicketsReportGuidance>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1CsTicketsReportGuidanceQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






