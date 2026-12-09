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
  ApiResponseError,
  ApiResponseGroupBuyFeedPageResponse,
  ApiResponseGroupBuyProgressList,
  ApiResponseGroupBuyViewerCount,
  ApiResponseOrganizerPaymentCheckout,
  ApiResponseOrganizerPaymentConfirmed,
  ApiResponseOrganizerPaymentOrderCreated,
  ApiResponseRecentSearchList,
  ApiResponseSearchAnalysis,
  ApiResponseShareMeta,
  ApiResponseTogetherBuyConfirmation,
  ApiResponseTogetherBuyDashboard,
  ApiResponseTogetherBuyInvite,
  ApiResponseTogetherBuyInvitePreview,
  ApiResponseTogetherBuyParticipantRoster,
  ApiResponseTogetherBuyPickupScheduleChange,
  ApiResponseTogetherBuyProgress,
  ApiResponseTogetherBuyRoom,
  ApiResponseTogetherBuyRoomCreated,
  ApiResponseTogetherBuyRoomDissolution,
  ApiResponseTogetherBuyRoomEntry,
  ApiResponseTogetherBuyWaiting,
  BadRequestResponse,
  ConflictResponse,
  ForbiddenResponse,
  GetApiV1GroupBuysParams,
  GetApiV1GroupBuysProgressParams,
  NotFoundResponse,
  OrganizerPaymentConfirmationRequest,
  OrganizerPaymentOrderCreateRequest,
  PostApiV1SearchBody,
  SuccessNoDataResponse,
  TogetherBuyConfirmationRequest,
  TogetherBuyInviteCreateRequest,
  TogetherBuyPickupScheduleChangeRequest,
  TogetherBuyRoomCreateRequest,
  TogetherBuyRoomUpdateRequest,
  UnauthorizedResponse
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * 진행 중인 공구 목록(2열 카드 피드)을 페이지네이션으로 조회한다. 비로그인 허용.
- `filter=ALL`: 전체
- `filter=CLOSING_SOON`: 마감임박 (마감일 D-3 이하)
- `filter=ALMOST_ACHIEVED`: 달성임박 (달성률 80% 이상)
- 지역 필터는 `districts`로 복수 선택(최대 10개) 가능
- 클라이언트 표시는 한글 라벨, 요청 전송값은 영문 코드(enum) 사용
- 선택 규칙:
  - 같은 시/도 내 `*_ALL`과 하위 세부지역 동시 선택 불가
  - 전체 선택 개수(지역/세부지역 통합) 최대 10개

 * @summary 공구 피드 목록 조회
 */
export type getApiV1GroupBuysResponse200 = {
  data: ApiResponseGroupBuyFeedPageResponse
  status: 200
}

export type getApiV1GroupBuysResponse400 = {
  data: ApiResponseError
  status: 400
}

export type getApiV1GroupBuysResponseSuccess = (getApiV1GroupBuysResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysResponseError = (getApiV1GroupBuysResponse400) & {
  headers: Headers;
};

export type getApiV1GroupBuysResponse = (getApiV1GroupBuysResponseSuccess | getApiV1GroupBuysResponseError)

export const getGetApiV1GroupBuysUrl = (params?: GetApiV1GroupBuysParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    const explodeParameters = ["districts"];

    if (Array.isArray(value) && explodeParameters.includes(key)) {
      value.forEach((v) => {
        normalizedParams.append(key, v === null ? 'null' : v.toString());
      });
      return;
    }

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/group-buys?${stringifiedParams}` : `/api/v1/group-buys`
}

export const getApiV1GroupBuys = async (params?: GetApiV1GroupBuysParams, options?: RequestInit): Promise<getApiV1GroupBuysResponse> => {

  return customFetch<getApiV1GroupBuysResponse>(getGetApiV1GroupBuysUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysQueryKey = (params?: GetApiV1GroupBuysParams,) => {
    return [
    `/api/v1/group-buys`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1GroupBuysQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError = ApiResponseError>(params?: GetApiV1GroupBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuys>>> = ({ signal }) => getApiV1GroupBuys(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuys>>>
export type GetApiV1GroupBuysQueryError = ApiResponseError


export function useGetApiV1GroupBuys<TData = Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError = ApiResponseError>(
 params: undefined |  GetApiV1GroupBuysParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuys>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuys>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuys<TData = Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError = ApiResponseError>(
 params?: GetApiV1GroupBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuys>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuys>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuys<TData = Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError = ApiResponseError>(
 params?: GetApiV1GroupBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 공구 피드 목록 조회
 */

export function useGetApiV1GroupBuys<TData = Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError = ApiResponseError>(
 params?: GetApiV1GroupBuysParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuys>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 총대가 매장 상품, 픽업 날짜·시간대, 본인 수량을 선택해 v2 함께 사기 방을 생성한다.
단가·최소/최대 수량·픽업 가능 여부·결제 마감은 서버의 매장 상품 및 픽업 정책을 기준으로 검증·계산한다.
`isSoloRoom=true`이면 초대·참여자 모집 없이 총대만 결제 가능한 방으로 생성된다.
`Idempotency-Key`를 지정하면 같은 총대의 동일한 재시도는 기존 방을 반환하며, 첫 참여와 감사 이력을 중복 생성하지 않는다.

 * @summary 함께 사기 방 생성
 */
export type postApiV1GroupBuysResponse201 = {
  data: ApiResponseTogetherBuyRoomCreated
  status: 201
}

export type postApiV1GroupBuysResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1GroupBuysResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1GroupBuysResponse409 = {
  data: ApiResponseError
  status: 409
}

export type postApiV1GroupBuysResponseSuccess = (postApiV1GroupBuysResponse201) & {
  headers: Headers;
};
export type postApiV1GroupBuysResponseError = (postApiV1GroupBuysResponse400 | postApiV1GroupBuysResponse401 | postApiV1GroupBuysResponse409) & {
  headers: Headers;
};

export type postApiV1GroupBuysResponse = (postApiV1GroupBuysResponseSuccess | postApiV1GroupBuysResponseError)

export const getPostApiV1GroupBuysUrl = () => {




  return `/api/v1/group-buys`
}

export const postApiV1GroupBuys = async (togetherBuyRoomCreateRequest: TogetherBuyRoomCreateRequest, options?: RequestInit): Promise<postApiV1GroupBuysResponse> => {

  return customFetch<postApiV1GroupBuysResponse>(getPostApiV1GroupBuysUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyRoomCreateRequest,)
  }
);}




export const getPostApiV1GroupBuysMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse | ApiResponseError,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuys>>, TError,{data: TogetherBuyRoomCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuys>>, TError,{data: TogetherBuyRoomCreateRequest}, TContext> => {

const mutationKey = ['postApiV1GroupBuys'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuys>>, {data: TogetherBuyRoomCreateRequest}> = (props) => {
          const {data} = props ?? {};

          return  postApiV1GroupBuys(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuys>>>
    export type PostApiV1GroupBuysMutationBody = TogetherBuyRoomCreateRequest
    export type PostApiV1GroupBuysMutationError = BadRequestResponse | UnauthorizedResponse | ApiResponseError

    /**
 * @summary 함께 사기 방 생성
 */
export const usePostApiV1GroupBuys = <TError = BadRequestResponse | UnauthorizedResponse | ApiResponseError,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuys>>, TError,{data: TogetherBuyRoomCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuys>>,
        TError,
        {data: TogetherBuyRoomCreateRequest},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysMutationOptions(options), queryClient);
    }
    /**
 * 방의 상품·매장·모집 현황·픽업·확약·현재 사용자의 참여 상태를 조회한다. 비로그인도 방 정보와 모집 현황은 조회할 수 있지만 참여·정산·총대 기능은 인증 후에만 사용할 수 있다.
방이 가득 참, 잠김 또는 종료 상태이면 `status`와 `availableActions`로 안내 화면의 CTA를 결정한다.

 * @summary 함께 사기 방 상세 조회
 */
export type getApiV1GroupBuysGroupBuyIdResponse200 = {
  data: ApiResponseTogetherBuyRoom
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdResponseSuccess = (getApiV1GroupBuysGroupBuyIdResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdResponseError = (getApiV1GroupBuysGroupBuyIdResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdResponse = (getApiV1GroupBuysGroupBuyIdResponseSuccess | getApiV1GroupBuysGroupBuyIdResponseError)

export const getGetApiV1GroupBuysGroupBuyIdUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}`
}

export const getApiV1GroupBuysGroupBuyId = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdResponse>(getGetApiV1GroupBuysGroupBuyIdUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError = NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>> = ({ signal }) => getApiV1GroupBuysGroupBuyId(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>>
export type GetApiV1GroupBuysGroupBuyIdQueryError = NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyId<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError = NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyId<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyId<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 함께 사기 방 상세 조회
 */

export function useGetApiV1GroupBuysGroupBuyId<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyId>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 총대만 결제 전 `RECRUITING` 또는 `READY_TO_PAY` 상태에서 본인 수량과 픽업 일시를 변경할 수 있다.
픽업 일시가 바뀌면 결제 마감도 서버가 재계산하고, 참여자에게 변경 알림을 발송한다.

 * @summary 총대의 방 수량 또는 픽업 일시 변경
 */
export type patchApiV1GroupBuysGroupBuyIdResponse200 = {
  data: ApiResponseTogetherBuyRoom
  status: 200
}

export type patchApiV1GroupBuysGroupBuyIdResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type patchApiV1GroupBuysGroupBuyIdResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type patchApiV1GroupBuysGroupBuyIdResponse409 = {
  data: ConflictResponse
  status: 409
}

export type patchApiV1GroupBuysGroupBuyIdResponseSuccess = (patchApiV1GroupBuysGroupBuyIdResponse200) & {
  headers: Headers;
};
export type patchApiV1GroupBuysGroupBuyIdResponseError = (patchApiV1GroupBuysGroupBuyIdResponse400 | patchApiV1GroupBuysGroupBuyIdResponse403 | patchApiV1GroupBuysGroupBuyIdResponse409) & {
  headers: Headers;
};

export type patchApiV1GroupBuysGroupBuyIdResponse = (patchApiV1GroupBuysGroupBuyIdResponseSuccess | patchApiV1GroupBuysGroupBuyIdResponseError)

export const getPatchApiV1GroupBuysGroupBuyIdUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}`
}

export const patchApiV1GroupBuysGroupBuyId = async (groupBuyId: number,
    togetherBuyRoomUpdateRequest: TogetherBuyRoomUpdateRequest, options?: RequestInit): Promise<patchApiV1GroupBuysGroupBuyIdResponse> => {

  return customFetch<patchApiV1GroupBuysGroupBuyIdResponse>(getPatchApiV1GroupBuysGroupBuyIdUrl(groupBuyId),
  {
    ...options,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyRoomUpdateRequest,)
  }
);}




export const getPatchApiV1GroupBuysGroupBuyIdMutationOptions = <TError = BadRequestResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyId>>, TError,{groupBuyId: number;data: TogetherBuyRoomUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyId>>, TError,{groupBuyId: number;data: TogetherBuyRoomUpdateRequest}, TContext> => {

const mutationKey = ['patchApiV1GroupBuysGroupBuyId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyId>>, {groupBuyId: number;data: TogetherBuyRoomUpdateRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  patchApiV1GroupBuysGroupBuyId(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PatchApiV1GroupBuysGroupBuyIdMutationResult = NonNullable<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyId>>>
    export type PatchApiV1GroupBuysGroupBuyIdMutationBody = TogetherBuyRoomUpdateRequest
    export type PatchApiV1GroupBuysGroupBuyIdMutationError = BadRequestResponse | ForbiddenResponse | ConflictResponse

    /**
 * @summary 총대의 방 수량 또는 픽업 일시 변경
 */
export const usePatchApiV1GroupBuysGroupBuyId = <TError = BadRequestResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyId>>, TError,{groupBuyId: number;data: TogetherBuyRoomUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyId>>,
        TError,
        {groupBuyId: number;data: TogetherBuyRoomUpdateRequest},
        TContext
      > => {
      return useMutation(getPatchApiV1GroupBuysGroupBuyIdMutationOptions(options), queryClient);
    }
    /**
 * @summary 함께 사기 방 모집 현황 조회 (폴링용)
 */
export type getApiV1GroupBuysGroupBuyIdProgressResponse200 = {
  data: ApiResponseTogetherBuyProgress
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdProgressResponseSuccess = (getApiV1GroupBuysGroupBuyIdProgressResponse200) & {
  headers: Headers;
};
;

export type getApiV1GroupBuysGroupBuyIdProgressResponse = (getApiV1GroupBuysGroupBuyIdProgressResponseSuccess)

export const getGetApiV1GroupBuysGroupBuyIdProgressUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/progress`
}

export const getApiV1GroupBuysGroupBuyIdProgress = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdProgressResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdProgressResponse>(getGetApiV1GroupBuysGroupBuyIdProgressUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdProgressQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/progress`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdProgressQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError = unknown>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdProgressQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdProgress(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdProgressQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>>
export type GetApiV1GroupBuysGroupBuyIdProgressQueryError = unknown


export function useGetApiV1GroupBuysGroupBuyIdProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError = unknown>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError = unknown>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError = unknown>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 함께 사기 방 모집 현황 조회 (폴링용)
 */

export function useGetApiV1GroupBuysGroupBuyIdProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError = unknown>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdProgressQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 공구 상세 화면 진입 시 및 체류 중 일정 주기(예: 20~30초)로 호출한다.
서버는 세션 TTL을 연장하고 최신 활성 조회자 수를 반환한다.
비로그인 사용자는 viewerSessionId 쿠키가 없으면 서버에서 자동 발급한다.
로그인 사용자는 userId 기준으로 집계한다.

 * @summary 활성 조회자 heartbeat 조회/갱신
 */
export type postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse200 = {
  data: ApiResponseGroupBuyViewerCount
  status: 200
}

export type postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseSuccess = (postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse200) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseError = (postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse404) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse = (postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseSuccess | postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseError)

export const getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/viewers/heartbeat`
}

export const postApiV1GroupBuysGroupBuyIdViewersHeartbeat = async (groupBuyId: number, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse>(getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatUrl(groupBuyId),
  {
    ...options,
    method: 'POST'


  }
);}




export const getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatMutationOptions = <TError = NotFoundResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdViewersHeartbeat>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdViewersHeartbeat>>, TError,{groupBuyId: number}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdViewersHeartbeat'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdViewersHeartbeat>>, {groupBuyId: number}> = (props) => {
          const {groupBuyId} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdViewersHeartbeat(groupBuyId,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdViewersHeartbeatMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdViewersHeartbeat>>>

    export type PostApiV1GroupBuysGroupBuyIdViewersHeartbeatMutationError = NotFoundResponse

    /**
 * @summary 활성 조회자 heartbeat 조회/갱신
 */
export const usePostApiV1GroupBuysGroupBuyIdViewersHeartbeat = <TError = NotFoundResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdViewersHeartbeat>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdViewersHeartbeat>>,
        TError,
        {groupBuyId: number},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatMutationOptions(options), queryClient);
    }
    /**
 * @summary 다건 공구 달성률 조회 (피드 갱신용)
 */
export type getApiV1GroupBuysProgressResponse200 = {
  data: ApiResponseGroupBuyProgressList
  status: 200
}

export type getApiV1GroupBuysProgressResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type getApiV1GroupBuysProgressResponseSuccess = (getApiV1GroupBuysProgressResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysProgressResponseError = (getApiV1GroupBuysProgressResponse400) & {
  headers: Headers;
};

export type getApiV1GroupBuysProgressResponse = (getApiV1GroupBuysProgressResponseSuccess | getApiV1GroupBuysProgressResponseError)

export const getGetApiV1GroupBuysProgressUrl = (params: GetApiV1GroupBuysProgressParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/group-buys/progress?${stringifiedParams}` : `/api/v1/group-buys/progress`
}

export const getApiV1GroupBuysProgress = async (params: GetApiV1GroupBuysProgressParams, options?: RequestInit): Promise<getApiV1GroupBuysProgressResponse> => {

  return customFetch<getApiV1GroupBuysProgressResponse>(getGetApiV1GroupBuysProgressUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysProgressQueryKey = (params?: GetApiV1GroupBuysProgressParams,) => {
    return [
    `/api/v1/group-buys/progress`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1GroupBuysProgressQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError = BadRequestResponse>(params: GetApiV1GroupBuysProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysProgressQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>> = ({ signal }) => getApiV1GroupBuysProgress(params, { signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysProgressQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>>
export type GetApiV1GroupBuysProgressQueryError = BadRequestResponse


export function useGetApiV1GroupBuysProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError = BadRequestResponse>(
 params: GetApiV1GroupBuysProgressParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError = BadRequestResponse>(
 params: GetApiV1GroupBuysProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError = BadRequestResponse>(
 params: GetApiV1GroupBuysProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 다건 공구 달성률 조회 (피드 갱신용)
 */

export function useGetApiV1GroupBuysProgress<TData = Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError = BadRequestResponse>(
 params: GetApiV1GroupBuysProgressParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysProgress>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysProgressQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * SNS 공유용 딥링크 URL 및 카드 메타데이터를 반환한다.
 * @summary 공유 메타데이터 조회
 */
export type getApiV1GroupBuysGroupBuyIdShareResponse200 = {
  data: ApiResponseShareMeta
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdShareResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdShareResponseSuccess = (getApiV1GroupBuysGroupBuyIdShareResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdShareResponseError = (getApiV1GroupBuysGroupBuyIdShareResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdShareResponse = (getApiV1GroupBuysGroupBuyIdShareResponseSuccess | getApiV1GroupBuysGroupBuyIdShareResponseError)

export const getGetApiV1GroupBuysGroupBuyIdShareUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/share`
}

export const getApiV1GroupBuysGroupBuyIdShare = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdShareResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdShareResponse>(getGetApiV1GroupBuysGroupBuyIdShareUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdShareQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/share`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdShareQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError = NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdShareQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdShare(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdShareQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>>
export type GetApiV1GroupBuysGroupBuyIdShareQueryError = NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyIdShare<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError = NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdShare<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdShare<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 공유 메타데이터 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdShare<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdShare>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdShareQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 검색어를 ngram FULLTEXT 인덱스 두 축(상품명 / 매장·주소)에 각각 매칭해 동네/상품 키워드 검출 여부를 판정하고
최근 검색어로 저장한다. 두 인덱스 매칭 결과 조합에 따라 4가지 케이스로 분기한다.
자체 검색 결과가 없을 때 제공되는 recommendedStores는 Naver Local Search 결과 중
베이커리/디저트 도메인으로 분류된 매장만 반환한다.
- PRODUCT_ONLY: 상품명 인덱스만 매치
- NEIGHBORHOOD_ONLY: 매장/주소 인덱스만 매치
- BOTH_DETECTED: 두 인덱스 모두 매치
- NONE_DETECTED: 두 인덱스 모두 미매치

 * @summary 검색 실행 및 FULLTEXT 기반 분류 (1.1.4-1)
 */
export type postApiV1SearchResponse200 = {
  data: ApiResponseSearchAnalysis
  status: 200
}

export type postApiV1SearchResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1SearchResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1SearchResponseSuccess = (postApiV1SearchResponse200) & {
  headers: Headers;
};
export type postApiV1SearchResponseError = (postApiV1SearchResponse400 | postApiV1SearchResponse401) & {
  headers: Headers;
};

export type postApiV1SearchResponse = (postApiV1SearchResponseSuccess | postApiV1SearchResponseError)

export const getPostApiV1SearchUrl = () => {




  return `/api/v1/search`
}

export const postApiV1Search = async (postApiV1SearchBody: PostApiV1SearchBody, options?: RequestInit): Promise<postApiV1SearchResponse> => {

  return customFetch<postApiV1SearchResponse>(getPostApiV1SearchUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      postApiV1SearchBody,)
  }
);}




export const getPostApiV1SearchMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1Search>>, TError,{data: PostApiV1SearchBody}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1Search>>, TError,{data: PostApiV1SearchBody}, TContext> => {

const mutationKey = ['postApiV1Search'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1Search>>, {data: PostApiV1SearchBody}> = (props) => {
          const {data} = props ?? {};

          return  postApiV1Search(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1SearchMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1Search>>>
    export type PostApiV1SearchMutationBody = PostApiV1SearchBody
    export type PostApiV1SearchMutationError = BadRequestResponse | UnauthorizedResponse

    /**
 * @summary 검색 실행 및 FULLTEXT 기반 분류 (1.1.4-1)
 */
export const usePostApiV1Search = <TError = BadRequestResponse | UnauthorizedResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1Search>>, TError,{data: PostApiV1SearchBody}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1Search>>,
        TError,
        {data: PostApiV1SearchBody},
        TContext
      > => {
      return useMutation(getPostApiV1SearchMutationOptions(options), queryClient);
    }
    /**
 * 검색창 탭 시 표시할 사용자의 최근 검색어를 최신순으로 반환한다. (1.1.4-10)
동일 검색어는 중복 저장하지 않고 가장 최근 검색 위치로 이동한다.
최근 검색어는 최대 10개까지 반환하며, 검색 이력이 없으면 빈 배열을 반환한다.

 * @summary 최근 검색어 목록 조회
 */
export type getApiV1SearchRecentResponse200 = {
  data: ApiResponseRecentSearchList
  status: 200
}

export type getApiV1SearchRecentResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1SearchRecentResponseSuccess = (getApiV1SearchRecentResponse200) & {
  headers: Headers;
};
export type getApiV1SearchRecentResponseError = (getApiV1SearchRecentResponse401) & {
  headers: Headers;
};

export type getApiV1SearchRecentResponse = (getApiV1SearchRecentResponseSuccess | getApiV1SearchRecentResponseError)

export const getGetApiV1SearchRecentUrl = () => {




  return `/api/v1/search/recent`
}

export const getApiV1SearchRecent = async ( options?: RequestInit): Promise<getApiV1SearchRecentResponse> => {

  return customFetch<getApiV1SearchRecentResponse>(getGetApiV1SearchRecentUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1SearchRecentQueryKey = () => {
    return [
    `/api/v1/search/recent`
    ] as const;
    }


export const getGetApiV1SearchRecentQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError = UnauthorizedResponse>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1SearchRecentQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1SearchRecent>>> = ({ signal }) => getApiV1SearchRecent({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1SearchRecentQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1SearchRecent>>>
export type GetApiV1SearchRecentQueryError = UnauthorizedResponse


export function useGetApiV1SearchRecent<TData = Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError = UnauthorizedResponse>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1SearchRecent>>,
          TError,
          Awaited<ReturnType<typeof getApiV1SearchRecent>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1SearchRecent<TData = Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1SearchRecent>>,
          TError,
          Awaited<ReturnType<typeof getApiV1SearchRecent>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1SearchRecent<TData = Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 최근 검색어 목록 조회
 */

export function useGetApiV1SearchRecent<TData = Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SearchRecent>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1SearchRecentQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * @summary 최근 검색어 전체 삭제
 */
export type deleteApiV1SearchRecentResponse200 = {
  data: SuccessNoDataResponse
  status: 200
}

export type deleteApiV1SearchRecentResponseSuccess = (deleteApiV1SearchRecentResponse200) & {
  headers: Headers;
};
;

export type deleteApiV1SearchRecentResponse = (deleteApiV1SearchRecentResponseSuccess)

export const getDeleteApiV1SearchRecentUrl = () => {




  return `/api/v1/search/recent`
}

export const deleteApiV1SearchRecent = async ( options?: RequestInit): Promise<deleteApiV1SearchRecentResponse> => {

  return customFetch<deleteApiV1SearchRecentResponse>(getDeleteApiV1SearchRecentUrl(),
  {
    ...options,
    method: 'DELETE'


  }
);}




export const getDeleteApiV1SearchRecentMutationOptions = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1SearchRecent>>, TError,void, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1SearchRecent>>, TError,void, TContext> => {

const mutationKey = ['deleteApiV1SearchRecent'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteApiV1SearchRecent>>, void> = () => {


          return  deleteApiV1SearchRecent(requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type DeleteApiV1SearchRecentMutationResult = NonNullable<Awaited<ReturnType<typeof deleteApiV1SearchRecent>>>

    export type DeleteApiV1SearchRecentMutationError = unknown

    /**
 * @summary 최근 검색어 전체 삭제
 */
export const useDeleteApiV1SearchRecent = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1SearchRecent>>, TError,void, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof deleteApiV1SearchRecent>>,
        TError,
        void,
        TContext
      > => {
      return useMutation(getDeleteApiV1SearchRecentMutationOptions(options), queryClient);
    }
    /**
 * @summary 최근 검색어 단건 삭제
 */
export type deleteApiV1SearchRecentKeywordResponse200 = {
  data: SuccessNoDataResponse
  status: 200
}

export type deleteApiV1SearchRecentKeywordResponseSuccess = (deleteApiV1SearchRecentKeywordResponse200) & {
  headers: Headers;
};
;

export type deleteApiV1SearchRecentKeywordResponse = (deleteApiV1SearchRecentKeywordResponseSuccess)

export const getDeleteApiV1SearchRecentKeywordUrl = (keyword: string,) => {




  return `/api/v1/search/recent/${keyword}`
}

export const deleteApiV1SearchRecentKeyword = async (keyword: string, options?: RequestInit): Promise<deleteApiV1SearchRecentKeywordResponse> => {

  return customFetch<deleteApiV1SearchRecentKeywordResponse>(getDeleteApiV1SearchRecentKeywordUrl(keyword),
  {
    ...options,
    method: 'DELETE'


  }
);}




export const getDeleteApiV1SearchRecentKeywordMutationOptions = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1SearchRecentKeyword>>, TError,{keyword: string}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1SearchRecentKeyword>>, TError,{keyword: string}, TContext> => {

const mutationKey = ['deleteApiV1SearchRecentKeyword'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteApiV1SearchRecentKeyword>>, {keyword: string}> = (props) => {
          const {keyword} = props ?? {};

          return  deleteApiV1SearchRecentKeyword(keyword,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type DeleteApiV1SearchRecentKeywordMutationResult = NonNullable<Awaited<ReturnType<typeof deleteApiV1SearchRecentKeyword>>>

    export type DeleteApiV1SearchRecentKeywordMutationError = unknown

    /**
 * @summary 최근 검색어 단건 삭제
 */
export const useDeleteApiV1SearchRecentKeyword = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1SearchRecentKeyword>>, TError,{keyword: string}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof deleteApiV1SearchRecentKeyword>>,
        TError,
        {keyword: string},
        TContext
      > => {
      return useMutation(getDeleteApiV1SearchRecentKeywordMutationOptions(options), queryClient);
    }
    /**
 * 총대 전용 결제 화면에 필요한 확약 참여자별 분담 내역, 총 결제 금액, 매장 판매자 정보, 필수 동의 항목을 반환한다.
참여자별 PG 결제가 아닌 방 합계 1회 결제이며, `canCreatePaymentOrder=false`면 `blockingReason`을 안내한다.

 * @summary 총대 결제 화면 정보 조회
 */
export type getApiV1GroupBuysGroupBuyIdCheckoutResponse200 = {
  data: ApiResponseOrganizerPaymentCheckout
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdCheckoutResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type getApiV1GroupBuysGroupBuyIdCheckoutResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1GroupBuysGroupBuyIdCheckoutResponse409 = {
  data: ConflictResponse
  status: 409
}

export type getApiV1GroupBuysGroupBuyIdCheckoutResponseSuccess = (getApiV1GroupBuysGroupBuyIdCheckoutResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdCheckoutResponseError = (getApiV1GroupBuysGroupBuyIdCheckoutResponse400 | getApiV1GroupBuysGroupBuyIdCheckoutResponse403 | getApiV1GroupBuysGroupBuyIdCheckoutResponse409) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdCheckoutResponse = (getApiV1GroupBuysGroupBuyIdCheckoutResponseSuccess | getApiV1GroupBuysGroupBuyIdCheckoutResponseError)

export const getGetApiV1GroupBuysGroupBuyIdCheckoutUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/checkout`
}

export const getApiV1GroupBuysGroupBuyIdCheckout = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdCheckoutResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdCheckoutResponse>(getGetApiV1GroupBuysGroupBuyIdCheckoutUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdCheckoutQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/checkout`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdCheckoutQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError = BadRequestResponse | ForbiddenResponse | ConflictResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdCheckoutQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdCheckout(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdCheckoutQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>>
export type GetApiV1GroupBuysGroupBuyIdCheckoutQueryError = BadRequestResponse | ForbiddenResponse | ConflictResponse


export function useGetApiV1GroupBuysGroupBuyIdCheckout<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError = BadRequestResponse | ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdCheckout<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError = BadRequestResponse | ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdCheckout<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError = BadRequestResponse | ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 총대 결제 화면 정보 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdCheckout<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError = BadRequestResponse | ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdCheckout>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdCheckoutQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 총대가 v2 필수 동의 5개를 모두 제출한 뒤 방 합계 금액의 PG 결제 주문을 생성한다.
방이 잠김 상태이고 확약 마감이 완료된 경우에만 생성할 수 있으며, 중복 결제 주문 생성을 방지한다.

 * @summary 총대 단일 PG 결제 주문 생성
 */
export type postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse200 = {
  data: ApiResponseOrganizerPaymentOrderCreated
  status: 200
}

export type postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1GroupBuysGroupBuyIdPaymentOrdersResponseSuccess = (postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse200) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdPaymentOrdersResponseError = (postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse400 | postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse401 | postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse409) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse = (postApiV1GroupBuysGroupBuyIdPaymentOrdersResponseSuccess | postApiV1GroupBuysGroupBuyIdPaymentOrdersResponseError)

export const getPostApiV1GroupBuysGroupBuyIdPaymentOrdersUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/payment-orders`
}

export const postApiV1GroupBuysGroupBuyIdPaymentOrders = async (groupBuyId: number,
    organizerPaymentOrderCreateRequest: OrganizerPaymentOrderCreateRequest, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdPaymentOrdersResponse>(getPostApiV1GroupBuysGroupBuyIdPaymentOrdersUrl(groupBuyId),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      organizerPaymentOrderCreateRequest,)
  }
);}




export const getPostApiV1GroupBuysGroupBuyIdPaymentOrdersMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdPaymentOrders>>, TError,{groupBuyId: number;data: OrganizerPaymentOrderCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdPaymentOrders>>, TError,{groupBuyId: number;data: OrganizerPaymentOrderCreateRequest}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdPaymentOrders'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdPaymentOrders>>, {groupBuyId: number;data: OrganizerPaymentOrderCreateRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdPaymentOrders(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdPaymentOrdersMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdPaymentOrders>>>
    export type PostApiV1GroupBuysGroupBuyIdPaymentOrdersMutationBody = OrganizerPaymentOrderCreateRequest
    export type PostApiV1GroupBuysGroupBuyIdPaymentOrdersMutationError = BadRequestResponse | UnauthorizedResponse | ConflictResponse

    /**
 * @summary 총대 단일 PG 결제 주문 생성
 */
export const usePostApiV1GroupBuysGroupBuyIdPaymentOrders = <TError = BadRequestResponse | UnauthorizedResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdPaymentOrders>>, TError,{groupBuyId: number;data: OrganizerPaymentOrderCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdPaymentOrders>>,
        TError,
        {groupBuyId: number;data: OrganizerPaymentOrderCreateRequest},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdPaymentOrdersMutationOptions(options), queryClient);
    }
    /**
 * PG 결제를 서버에서 검증해 방을 `PAID`로 전이하고, 확약 참여자에게 정산 요청을 시작한다. 검증 실패 시 방 잠금을 해제해 총대가 다시 결제할 수 있게 한다.
 * @summary 총대 단일 PG 결제 완료 서버 검증
 */
export type postApiV1PaymentsPortoneCompleteResponse200 = {
  data: ApiResponseOrganizerPaymentConfirmed
  status: 200
}

export type postApiV1PaymentsPortoneCompleteResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1PaymentsPortoneCompleteResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1PaymentsPortoneCompleteResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1PaymentsPortoneCompleteResponseSuccess = (postApiV1PaymentsPortoneCompleteResponse200) & {
  headers: Headers;
};
export type postApiV1PaymentsPortoneCompleteResponseError = (postApiV1PaymentsPortoneCompleteResponse400 | postApiV1PaymentsPortoneCompleteResponse401 | postApiV1PaymentsPortoneCompleteResponse409) & {
  headers: Headers;
};

export type postApiV1PaymentsPortoneCompleteResponse = (postApiV1PaymentsPortoneCompleteResponseSuccess | postApiV1PaymentsPortoneCompleteResponseError)

export const getPostApiV1PaymentsPortoneCompleteUrl = () => {




  return `/api/v1/payments/portone/complete`
}

export const postApiV1PaymentsPortoneComplete = async (organizerPaymentConfirmationRequest: OrganizerPaymentConfirmationRequest, options?: RequestInit): Promise<postApiV1PaymentsPortoneCompleteResponse> => {

  return customFetch<postApiV1PaymentsPortoneCompleteResponse>(getPostApiV1PaymentsPortoneCompleteUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      organizerPaymentConfirmationRequest,)
  }
);}




export const getPostApiV1PaymentsPortoneCompleteMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1PaymentsPortoneComplete>>, TError,{data: OrganizerPaymentConfirmationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1PaymentsPortoneComplete>>, TError,{data: OrganizerPaymentConfirmationRequest}, TContext> => {

const mutationKey = ['postApiV1PaymentsPortoneComplete'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1PaymentsPortoneComplete>>, {data: OrganizerPaymentConfirmationRequest}> = (props) => {
          const {data} = props ?? {};

          return  postApiV1PaymentsPortoneComplete(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1PaymentsPortoneCompleteMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1PaymentsPortoneComplete>>>
    export type PostApiV1PaymentsPortoneCompleteMutationBody = OrganizerPaymentConfirmationRequest
    export type PostApiV1PaymentsPortoneCompleteMutationError = BadRequestResponse | UnauthorizedResponse | ConflictResponse

    /**
 * @summary 총대 단일 PG 결제 완료 서버 검증
 */
export const usePostApiV1PaymentsPortoneComplete = <TError = BadRequestResponse | UnauthorizedResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1PaymentsPortoneComplete>>, TError,{data: OrganizerPaymentConfirmationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1PaymentsPortoneComplete>>,
        TError,
        {data: OrganizerPaymentConfirmationRequest},
        TContext
      > => {
      return useMutation(getPostApiV1PaymentsPortoneCompleteMutationOptions(options), queryClient);
    }
    /**
 * 총대가 결제 전 `RECRUITING` 또는 `READY_TO_PAY` 상태의 방을 해산한다. 참여자에게 종료 알림을 보내며 결제 전이므로 환불은 발생하지 않는다.
 * @summary 총대의 방 해산
 */
export type postApiV1GroupBuysGroupBuyIdDissolveResponse200 = {
  data: ApiResponseTogetherBuyRoom
  status: 200
}

export type postApiV1GroupBuysGroupBuyIdDissolveResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1GroupBuysGroupBuyIdDissolveResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1GroupBuysGroupBuyIdDissolveResponseSuccess = (postApiV1GroupBuysGroupBuyIdDissolveResponse200) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdDissolveResponseError = (postApiV1GroupBuysGroupBuyIdDissolveResponse403 | postApiV1GroupBuysGroupBuyIdDissolveResponse409) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdDissolveResponse = (postApiV1GroupBuysGroupBuyIdDissolveResponseSuccess | postApiV1GroupBuysGroupBuyIdDissolveResponseError)

export const getPostApiV1GroupBuysGroupBuyIdDissolveUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/dissolve`
}

export const postApiV1GroupBuysGroupBuyIdDissolve = async (groupBuyId: number, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdDissolveResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdDissolveResponse>(getPostApiV1GroupBuysGroupBuyIdDissolveUrl(groupBuyId),
  {
    ...options,
    method: 'POST'


  }
);}




export const getPostApiV1GroupBuysGroupBuyIdDissolveMutationOptions = <TError = ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolve>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolve>>, TError,{groupBuyId: number}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdDissolve'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolve>>, {groupBuyId: number}> = (props) => {
          const {groupBuyId} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdDissolve(groupBuyId,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdDissolveMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolve>>>

    export type PostApiV1GroupBuysGroupBuyIdDissolveMutationError = ForbiddenResponse | ConflictResponse

    /**
 * @summary 총대의 방 해산
 */
export const usePostApiV1GroupBuysGroupBuyIdDissolve = <TError = ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolve>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolve>>,
        TError,
        {groupBuyId: number},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdDissolveMutationOptions(options), queryClient);
    }
    /**
 * 총대 또는 이미 참여한 사용자가 카카오 공유·링크 복사·QR 공유용 초대 링크를 생성한다. 응답에는 공유 카드에 필요한 최신 방 요약을 포함한다.
 * @summary 함께 사기 초대 링크 생성
 */
export type postApiV1GroupBuysGroupBuyIdInvitesResponse201 = {
  data: ApiResponseTogetherBuyInvite
  status: 201
}

export type postApiV1GroupBuysGroupBuyIdInvitesResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1GroupBuysGroupBuyIdInvitesResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1GroupBuysGroupBuyIdInvitesResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1GroupBuysGroupBuyIdInvitesResponseSuccess = (postApiV1GroupBuysGroupBuyIdInvitesResponse201) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdInvitesResponseError = (postApiV1GroupBuysGroupBuyIdInvitesResponse401 | postApiV1GroupBuysGroupBuyIdInvitesResponse403 | postApiV1GroupBuysGroupBuyIdInvitesResponse409) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdInvitesResponse = (postApiV1GroupBuysGroupBuyIdInvitesResponseSuccess | postApiV1GroupBuysGroupBuyIdInvitesResponseError)

export const getPostApiV1GroupBuysGroupBuyIdInvitesUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/invites`
}

export const postApiV1GroupBuysGroupBuyIdInvites = async (groupBuyId: number,
    togetherBuyInviteCreateRequest: TogetherBuyInviteCreateRequest, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdInvitesResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdInvitesResponse>(getPostApiV1GroupBuysGroupBuyIdInvitesUrl(groupBuyId),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyInviteCreateRequest,)
  }
);}




export const getPostApiV1GroupBuysGroupBuyIdInvitesMutationOptions = <TError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdInvites>>, TError,{groupBuyId: number;data: TogetherBuyInviteCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdInvites>>, TError,{groupBuyId: number;data: TogetherBuyInviteCreateRequest}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdInvites'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdInvites>>, {groupBuyId: number;data: TogetherBuyInviteCreateRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdInvites(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdInvitesMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdInvites>>>
    export type PostApiV1GroupBuysGroupBuyIdInvitesMutationBody = TogetherBuyInviteCreateRequest
    export type PostApiV1GroupBuysGroupBuyIdInvitesMutationError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse

    /**
 * @summary 함께 사기 초대 링크 생성
 */
export const usePostApiV1GroupBuysGroupBuyIdInvites = <TError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdInvites>>, TError,{groupBuyId: number;data: TogetherBuyInviteCreateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdInvites>>,
        TError,
        {groupBuyId: number;data: TogetherBuyInviteCreateRequest},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdInvitesMutationOptions(options), queryClient);
    }
    /**
 * 로그인 전에도 초대받은 방의 상품·매장·모집 현황을 조회한다. 초대 링크 방문은 집계할 수 있다.
로그인 또는 가입 완료 뒤에는 동일 토큰을 포함한 딥링크로 방 상세 화면에 복귀한다.

 * @summary 초대 링크로 방 미리보기 조회
 */
export type getApiV1InvitesInviteTokenResponse200 = {
  data: ApiResponseTogetherBuyInvitePreview
  status: 200
}

export type getApiV1InvitesInviteTokenResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1InvitesInviteTokenResponse410 = {
  data: ApiResponseError
  status: 410
}

export type getApiV1InvitesInviteTokenResponseSuccess = (getApiV1InvitesInviteTokenResponse200) & {
  headers: Headers;
};
export type getApiV1InvitesInviteTokenResponseError = (getApiV1InvitesInviteTokenResponse404 | getApiV1InvitesInviteTokenResponse410) & {
  headers: Headers;
};

export type getApiV1InvitesInviteTokenResponse = (getApiV1InvitesInviteTokenResponseSuccess | getApiV1InvitesInviteTokenResponseError)

export const getGetApiV1InvitesInviteTokenUrl = (inviteToken: string,) => {




  return `/api/v1/invites/${inviteToken}`
}

export const getApiV1InvitesInviteToken = async (inviteToken: string, options?: RequestInit): Promise<getApiV1InvitesInviteTokenResponse> => {

  return customFetch<getApiV1InvitesInviteTokenResponse>(getGetApiV1InvitesInviteTokenUrl(inviteToken),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1InvitesInviteTokenQueryKey = (inviteToken: string,) => {
    return [
    `/api/v1/invites/${inviteToken}`
    ] as const;
    }


export const getGetApiV1InvitesInviteTokenQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError = NotFoundResponse | ApiResponseError>(inviteToken: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1InvitesInviteTokenQueryKey(inviteToken);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>> = ({ signal }) => getApiV1InvitesInviteToken(inviteToken, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(inviteToken), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1InvitesInviteTokenQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>>
export type GetApiV1InvitesInviteTokenQueryError = NotFoundResponse | ApiResponseError


export function useGetApiV1InvitesInviteToken<TData = Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError = NotFoundResponse | ApiResponseError>(
 inviteToken: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>,
          TError,
          Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1InvitesInviteToken<TData = Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError = NotFoundResponse | ApiResponseError>(
 inviteToken: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>,
          TError,
          Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1InvitesInviteToken<TData = Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError = NotFoundResponse | ApiResponseError>(
 inviteToken: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 초대 링크로 방 미리보기 조회
 */

export function useGetApiV1InvitesInviteToken<TData = Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError = NotFoundResponse | ApiResponseError>(
 inviteToken: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1InvitesInviteToken>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1InvitesInviteTokenQueryOptions(inviteToken,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 총대 또는 해당 방의 참여자만 조회할 수 있다. 총대는 본인이 최상단에 오며, 참여자별 닉네임·수량·금액·확약 상태를 확인할 수 있다.
 * @summary 방 참여자 목록 조회
 */
export type getApiV1GroupBuysGroupBuyIdParticipantsResponse200 = {
  data: ApiResponseTogetherBuyParticipantRoster
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdParticipantsResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1GroupBuysGroupBuyIdParticipantsResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdParticipantsResponseSuccess = (getApiV1GroupBuysGroupBuyIdParticipantsResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdParticipantsResponseError = (getApiV1GroupBuysGroupBuyIdParticipantsResponse403 | getApiV1GroupBuysGroupBuyIdParticipantsResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdParticipantsResponse = (getApiV1GroupBuysGroupBuyIdParticipantsResponseSuccess | getApiV1GroupBuysGroupBuyIdParticipantsResponseError)

export const getGetApiV1GroupBuysGroupBuyIdParticipantsUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/participants`
}

export const getApiV1GroupBuysGroupBuyIdParticipants = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdParticipantsResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdParticipantsResponse>(getGetApiV1GroupBuysGroupBuyIdParticipantsUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdParticipantsQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/participants`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdParticipantsQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError = ForbiddenResponse | NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdParticipantsQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdParticipants(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdParticipantsQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>>
export type GetApiV1GroupBuysGroupBuyIdParticipantsQueryError = ForbiddenResponse | NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyIdParticipants<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdParticipants<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdParticipants<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 방 참여자 목록 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdParticipants<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdParticipants>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdParticipantsQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 총대 또는 활성 참여자가 현재·최소·최대·남은 수량과 확약 진행 상태를 조회한다.
 * @summary 함께 사기 방 모집 현황 대시보드 조회
 */
export type getApiV1GroupBuysGroupBuyIdDashboardResponse200 = {
  data: ApiResponseTogetherBuyDashboard
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdDashboardResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1GroupBuysGroupBuyIdDashboardResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdDashboardResponseSuccess = (getApiV1GroupBuysGroupBuyIdDashboardResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdDashboardResponseError = (getApiV1GroupBuysGroupBuyIdDashboardResponse403 | getApiV1GroupBuysGroupBuyIdDashboardResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdDashboardResponse = (getApiV1GroupBuysGroupBuyIdDashboardResponseSuccess | getApiV1GroupBuysGroupBuyIdDashboardResponseError)

export const getGetApiV1GroupBuysGroupBuyIdDashboardUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/dashboard`
}

export const getApiV1GroupBuysGroupBuyIdDashboard = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdDashboardResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdDashboardResponse>(getGetApiV1GroupBuysGroupBuyIdDashboardUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdDashboardQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/dashboard`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdDashboardQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError = ForbiddenResponse | NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdDashboardQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdDashboard(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdDashboardQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>>
export type GetApiV1GroupBuysGroupBuyIdDashboardQueryError = ForbiddenResponse | NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyIdDashboard<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdDashboard<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdDashboard<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 함께 사기 방 모집 현황 대시보드 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdDashboard<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdDashboard>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdDashboardQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 결제와 최종 확약 요청 전까지 총대가 매장 정책상 선택 가능한 픽업 일시로 변경한다. 결제 마감도 새 픽업일 기준으로 다시 계산한다.
 * @summary 함께 사기 방 픽업 일시 변경
 */
export type putApiV1GroupBuysGroupBuyIdPickupResponse200 = {
  data: ApiResponseTogetherBuyPickupScheduleChange
  status: 200
}

export type putApiV1GroupBuysGroupBuyIdPickupResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type putApiV1GroupBuysGroupBuyIdPickupResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type putApiV1GroupBuysGroupBuyIdPickupResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type putApiV1GroupBuysGroupBuyIdPickupResponse409 = {
  data: ConflictResponse
  status: 409
}

export type putApiV1GroupBuysGroupBuyIdPickupResponseSuccess = (putApiV1GroupBuysGroupBuyIdPickupResponse200) & {
  headers: Headers;
};
export type putApiV1GroupBuysGroupBuyIdPickupResponseError = (putApiV1GroupBuysGroupBuyIdPickupResponse400 | putApiV1GroupBuysGroupBuyIdPickupResponse403 | putApiV1GroupBuysGroupBuyIdPickupResponse404 | putApiV1GroupBuysGroupBuyIdPickupResponse409) & {
  headers: Headers;
};

export type putApiV1GroupBuysGroupBuyIdPickupResponse = (putApiV1GroupBuysGroupBuyIdPickupResponseSuccess | putApiV1GroupBuysGroupBuyIdPickupResponseError)

export const getPutApiV1GroupBuysGroupBuyIdPickupUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/pickup`
}

export const putApiV1GroupBuysGroupBuyIdPickup = async (groupBuyId: number,
    togetherBuyPickupScheduleChangeRequest: TogetherBuyPickupScheduleChangeRequest, options?: RequestInit): Promise<putApiV1GroupBuysGroupBuyIdPickupResponse> => {

  return customFetch<putApiV1GroupBuysGroupBuyIdPickupResponse>(getPutApiV1GroupBuysGroupBuyIdPickupUrl(groupBuyId),
  {
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyPickupScheduleChangeRequest,)
  }
);}




export const getPutApiV1GroupBuysGroupBuyIdPickupMutationOptions = <TError = BadRequestResponse | ForbiddenResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdPickup>>, TError,{groupBuyId: number;data: TogetherBuyPickupScheduleChangeRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdPickup>>, TError,{groupBuyId: number;data: TogetherBuyPickupScheduleChangeRequest}, TContext> => {

const mutationKey = ['putApiV1GroupBuysGroupBuyIdPickup'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdPickup>>, {groupBuyId: number;data: TogetherBuyPickupScheduleChangeRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  putApiV1GroupBuysGroupBuyIdPickup(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PutApiV1GroupBuysGroupBuyIdPickupMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdPickup>>>
    export type PutApiV1GroupBuysGroupBuyIdPickupMutationBody = TogetherBuyPickupScheduleChangeRequest
    export type PutApiV1GroupBuysGroupBuyIdPickupMutationError = BadRequestResponse | ForbiddenResponse | NotFoundResponse | ConflictResponse

    /**
 * @summary 함께 사기 방 픽업 일시 변경
 */
export const usePutApiV1GroupBuysGroupBuyIdPickup = <TError = BadRequestResponse | ForbiddenResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdPickup>>, TError,{groupBuyId: number;data: TogetherBuyPickupScheduleChangeRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdPickup>>,
        TError,
        {groupBuyId: number;data: TogetherBuyPickupScheduleChangeRequest},
        TContext
      > => {
      return useMutation(getPutApiV1GroupBuysGroupBuyIdPickupMutationOptions(options), queryClient);
    }
    /**
 * 결제와 최종 확약 요청 전까지 총대가 방을 해산한다. 해산된 방은 종료 상태가 된다.
 * @summary 함께 사기 방 해산
 */
export type postApiV1GroupBuysGroupBuyIdDissolutionResponse200 = {
  data: ApiResponseTogetherBuyRoomDissolution
  status: 200
}

export type postApiV1GroupBuysGroupBuyIdDissolutionResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1GroupBuysGroupBuyIdDissolutionResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type postApiV1GroupBuysGroupBuyIdDissolutionResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1GroupBuysGroupBuyIdDissolutionResponseSuccess = (postApiV1GroupBuysGroupBuyIdDissolutionResponse200) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdDissolutionResponseError = (postApiV1GroupBuysGroupBuyIdDissolutionResponse403 | postApiV1GroupBuysGroupBuyIdDissolutionResponse404 | postApiV1GroupBuysGroupBuyIdDissolutionResponse409) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdDissolutionResponse = (postApiV1GroupBuysGroupBuyIdDissolutionResponseSuccess | postApiV1GroupBuysGroupBuyIdDissolutionResponseError)

export const getPostApiV1GroupBuysGroupBuyIdDissolutionUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/dissolution`
}

export const postApiV1GroupBuysGroupBuyIdDissolution = async (groupBuyId: number, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdDissolutionResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdDissolutionResponse>(getPostApiV1GroupBuysGroupBuyIdDissolutionUrl(groupBuyId),
  {
    ...options,
    method: 'POST'


  }
);}




export const getPostApiV1GroupBuysGroupBuyIdDissolutionMutationOptions = <TError = ForbiddenResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolution>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolution>>, TError,{groupBuyId: number}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdDissolution'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolution>>, {groupBuyId: number}> = (props) => {
          const {groupBuyId} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdDissolution(groupBuyId,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdDissolutionMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolution>>>

    export type PostApiV1GroupBuysGroupBuyIdDissolutionMutationError = ForbiddenResponse | NotFoundResponse | ConflictResponse

    /**
 * @summary 함께 사기 방 해산
 */
export const usePostApiV1GroupBuysGroupBuyIdDissolution = <TError = ForbiddenResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolution>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdDissolution>>,
        TError,
        {groupBuyId: number},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdDissolutionMutationOptions(options), queryClient);
    }
    /**
 * @summary 함께 사기 참여 완료 대기 화면 조회
 */
export type getApiV1GroupBuysGroupBuyIdWaitingResponse200 = {
  data: ApiResponseTogetherBuyWaiting
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdWaitingResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1GroupBuysGroupBuyIdWaitingResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdWaitingResponseSuccess = (getApiV1GroupBuysGroupBuyIdWaitingResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdWaitingResponseError = (getApiV1GroupBuysGroupBuyIdWaitingResponse403 | getApiV1GroupBuysGroupBuyIdWaitingResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdWaitingResponse = (getApiV1GroupBuysGroupBuyIdWaitingResponseSuccess | getApiV1GroupBuysGroupBuyIdWaitingResponseError)

export const getGetApiV1GroupBuysGroupBuyIdWaitingUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/waiting`
}

export const getApiV1GroupBuysGroupBuyIdWaiting = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdWaitingResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdWaitingResponse>(getGetApiV1GroupBuysGroupBuyIdWaitingUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdWaitingQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/waiting`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdWaitingQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError = ForbiddenResponse | NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdWaitingQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdWaiting(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdWaitingQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>>
export type GetApiV1GroupBuysGroupBuyIdWaitingQueryError = ForbiddenResponse | NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyIdWaiting<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdWaiting<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdWaiting<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 함께 사기 참여 완료 대기 화면 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdWaiting<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdWaiting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdWaitingQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 최대 수량 도달, 결제 잠금, 결제 마감 경과 또는 종료된 방에 진입했을 때 상태와 대체 행동 CTA를 반환한다. 로그인 없이 조회할 수 있다.
 * @summary 함께 사기 링크 진입 상태 조회
 */
export type getApiV1GroupBuysGroupBuyIdEntryStatusResponse200 = {
  data: ApiResponseTogetherBuyRoomEntry
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdEntryStatusResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdEntryStatusResponseSuccess = (getApiV1GroupBuysGroupBuyIdEntryStatusResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdEntryStatusResponseError = (getApiV1GroupBuysGroupBuyIdEntryStatusResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdEntryStatusResponse = (getApiV1GroupBuysGroupBuyIdEntryStatusResponseSuccess | getApiV1GroupBuysGroupBuyIdEntryStatusResponseError)

export const getGetApiV1GroupBuysGroupBuyIdEntryStatusUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/entry-status`
}

export const getApiV1GroupBuysGroupBuyIdEntryStatus = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdEntryStatusResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdEntryStatusResponse>(getGetApiV1GroupBuysGroupBuyIdEntryStatusUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdEntryStatusQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/entry-status`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdEntryStatusQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError = NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdEntryStatusQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdEntryStatus(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdEntryStatusQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>>
export type GetApiV1GroupBuysGroupBuyIdEntryStatusQueryError = NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyIdEntryStatus<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError = NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdEntryStatus<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdEntryStatus<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 함께 사기 링크 진입 상태 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdEntryStatus<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError = NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdEntryStatus>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdEntryStatusQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 최소 수량을 충족한 총대가 방을 잠그고 참여자 전원에게 최종 확약을 요청한다.
확약 요청 중에는 참여 수량을 변경하거나 참여를 취소할 수 없다.
개별 확약 응답과 미응답 자동 제외·수량 재계산은 후속 확약 처리 단계에서 제공한다.

 * @summary 참여자 최종 확약 요청
 */
export type postApiV1GroupBuysGroupBuyIdConfirmationsResponse201 = {
  data: ApiResponseTogetherBuyConfirmation
  status: 201
}

export type postApiV1GroupBuysGroupBuyIdConfirmationsResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1GroupBuysGroupBuyIdConfirmationsResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1GroupBuysGroupBuyIdConfirmationsResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type postApiV1GroupBuysGroupBuyIdConfirmationsResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1GroupBuysGroupBuyIdConfirmationsResponseSuccess = (postApiV1GroupBuysGroupBuyIdConfirmationsResponse201) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdConfirmationsResponseError = (postApiV1GroupBuysGroupBuyIdConfirmationsResponse400 | postApiV1GroupBuysGroupBuyIdConfirmationsResponse403 | postApiV1GroupBuysGroupBuyIdConfirmationsResponse404 | postApiV1GroupBuysGroupBuyIdConfirmationsResponse409) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdConfirmationsResponse = (postApiV1GroupBuysGroupBuyIdConfirmationsResponseSuccess | postApiV1GroupBuysGroupBuyIdConfirmationsResponseError)

export const getPostApiV1GroupBuysGroupBuyIdConfirmationsUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/confirmations`
}

export const postApiV1GroupBuysGroupBuyIdConfirmations = async (groupBuyId: number,
    togetherBuyConfirmationRequest?: TogetherBuyConfirmationRequest, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdConfirmationsResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdConfirmationsResponse>(getPostApiV1GroupBuysGroupBuyIdConfirmationsUrl(groupBuyId),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyConfirmationRequest,)
  }
);}




export const getPostApiV1GroupBuysGroupBuyIdConfirmationsMutationOptions = <TError = BadRequestResponse | ForbiddenResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdConfirmations>>, TError,{groupBuyId: number;data?: TogetherBuyConfirmationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdConfirmations>>, TError,{groupBuyId: number;data?: TogetherBuyConfirmationRequest}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdConfirmations'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdConfirmations>>, {groupBuyId: number;data?: TogetherBuyConfirmationRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdConfirmations(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdConfirmationsMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdConfirmations>>>
    export type PostApiV1GroupBuysGroupBuyIdConfirmationsMutationBody = TogetherBuyConfirmationRequest | undefined
    export type PostApiV1GroupBuysGroupBuyIdConfirmationsMutationError = BadRequestResponse | ForbiddenResponse | NotFoundResponse | ConflictResponse

    /**
 * @summary 참여자 최종 확약 요청
 */
export const usePostApiV1GroupBuysGroupBuyIdConfirmations = <TError = BadRequestResponse | ForbiddenResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdConfirmations>>, TError,{groupBuyId: number;data?: TogetherBuyConfirmationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdConfirmations>>,
        TError,
        {groupBuyId: number;data?: TogetherBuyConfirmationRequest},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdConfirmationsMutationOptions(options), queryClient);
    }
