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
  ApiResponseTogetherBuySettlement,
  ApiResponseTogetherBuySettlementTransfer,
  BadRequestResponse,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TogetherBuySettlementAccountUpsertRequest,
  TogetherBuyTransferReviewRequest,
  TogetherBuyTransferSubmissionRequest,
  TooManyRequestsResponse,
  UnauthorizedResponse
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * 총대가 방 결제 완료 후 참여자에게 공개할 정산 계좌를 등록한다.
제3자 제공 동의가 필수이며, 확약 완료 참여자에게만 예금주·은행·계좌번호를 공개한다.

 * @summary 총대 정산 계좌 등록 또는 변경
 */
export type putApiV1GroupBuysGroupBuyIdSettlementAccountResponse200 = {
  data: ApiResponseTogetherBuySettlement
  status: 200
}

export type putApiV1GroupBuysGroupBuyIdSettlementAccountResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type putApiV1GroupBuysGroupBuyIdSettlementAccountResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type putApiV1GroupBuysGroupBuyIdSettlementAccountResponse409 = {
  data: ConflictResponse
  status: 409
}

export type putApiV1GroupBuysGroupBuyIdSettlementAccountResponseSuccess = (putApiV1GroupBuysGroupBuyIdSettlementAccountResponse200) & {
  headers: Headers;
};
export type putApiV1GroupBuysGroupBuyIdSettlementAccountResponseError = (putApiV1GroupBuysGroupBuyIdSettlementAccountResponse400 | putApiV1GroupBuysGroupBuyIdSettlementAccountResponse403 | putApiV1GroupBuysGroupBuyIdSettlementAccountResponse409) & {
  headers: Headers;
};

export type putApiV1GroupBuysGroupBuyIdSettlementAccountResponse = (putApiV1GroupBuysGroupBuyIdSettlementAccountResponseSuccess | putApiV1GroupBuysGroupBuyIdSettlementAccountResponseError)

export const getPutApiV1GroupBuysGroupBuyIdSettlementAccountUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/settlement/account`
}

export const putApiV1GroupBuysGroupBuyIdSettlementAccount = async (groupBuyId: number,
    togetherBuySettlementAccountUpsertRequest: TogetherBuySettlementAccountUpsertRequest, options?: RequestInit): Promise<putApiV1GroupBuysGroupBuyIdSettlementAccountResponse> => {

  return customFetch<putApiV1GroupBuysGroupBuyIdSettlementAccountResponse>(getPutApiV1GroupBuysGroupBuyIdSettlementAccountUrl(groupBuyId),
  {
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuySettlementAccountUpsertRequest,)
  }
);}




export const getPutApiV1GroupBuysGroupBuyIdSettlementAccountMutationOptions = <TError = BadRequestResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementAccount>>, TError,{groupBuyId: number;data: TogetherBuySettlementAccountUpsertRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementAccount>>, TError,{groupBuyId: number;data: TogetherBuySettlementAccountUpsertRequest}, TContext> => {

const mutationKey = ['putApiV1GroupBuysGroupBuyIdSettlementAccount'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementAccount>>, {groupBuyId: number;data: TogetherBuySettlementAccountUpsertRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  putApiV1GroupBuysGroupBuyIdSettlementAccount(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PutApiV1GroupBuysGroupBuyIdSettlementAccountMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementAccount>>>
    export type PutApiV1GroupBuysGroupBuyIdSettlementAccountMutationBody = TogetherBuySettlementAccountUpsertRequest
    export type PutApiV1GroupBuysGroupBuyIdSettlementAccountMutationError = BadRequestResponse | ForbiddenResponse | ConflictResponse

    /**
 * @summary 총대 정산 계좌 등록 또는 변경
 */
export const usePutApiV1GroupBuysGroupBuyIdSettlementAccount = <TError = BadRequestResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementAccount>>, TError,{groupBuyId: number;data: TogetherBuySettlementAccountUpsertRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementAccount>>,
        TError,
        {groupBuyId: number;data: TogetherBuySettlementAccountUpsertRequest},
        TContext
      > => {
      return useMutation(getPutApiV1GroupBuysGroupBuyIdSettlementAccountMutationOptions(options), queryClient);
    }
    /**
 * 참여자는 자신의 송금 상태와 총대 계좌를, 총대는 확약 참여자 전체의 송금 상태·합계를 조회한다.
개인정보 보호를 위해 정산 기간에만 확약 완료 참여자의 계좌정보를 공개하며 종료 뒤에는 마스킹한다.

 * @summary 방 정산 현황 조회
 */
export type getApiV1GroupBuysGroupBuyIdSettlementResponse200 = {
  data: ApiResponseTogetherBuySettlement
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdSettlementResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1GroupBuysGroupBuyIdSettlementResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1GroupBuysGroupBuyIdSettlementResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdSettlementResponseSuccess = (getApiV1GroupBuysGroupBuyIdSettlementResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdSettlementResponseError = (getApiV1GroupBuysGroupBuyIdSettlementResponse401 | getApiV1GroupBuysGroupBuyIdSettlementResponse403 | getApiV1GroupBuysGroupBuyIdSettlementResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdSettlementResponse = (getApiV1GroupBuysGroupBuyIdSettlementResponseSuccess | getApiV1GroupBuysGroupBuyIdSettlementResponseError)

export const getGetApiV1GroupBuysGroupBuyIdSettlementUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/settlement`
}

export const getApiV1GroupBuysGroupBuyIdSettlement = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdSettlementResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdSettlementResponse>(getGetApiV1GroupBuysGroupBuyIdSettlementUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdSettlementQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/settlement`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdSettlementQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError = UnauthorizedResponse | ForbiddenResponse | NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdSettlementQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdSettlement(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdSettlementQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>>
export type GetApiV1GroupBuysGroupBuyIdSettlementQueryError = UnauthorizedResponse | ForbiddenResponse | NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyIdSettlement<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError = UnauthorizedResponse | ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdSettlement<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError = UnauthorizedResponse | ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdSettlement<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError = UnauthorizedResponse | ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 방 정산 현황 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdSettlement<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError = UnauthorizedResponse | ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdSettlement>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdSettlementQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 참여자가 총대 계좌로 이체한 뒤 송금 완료를 표시한다. 플랫폼은 실제 입금을 검증하거나 중개하지 않는다.
입금자명은 닉네임과 금액 접미어를 권장하며, 총대는 별도 확인 후 상태를 확정한다.

 * @summary 내 송금 완료 표시
 */
export type putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse200 = {
  data: ApiResponseTogetherBuySettlementTransfer
  status: 200
}

export type putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse409 = {
  data: ConflictResponse
  status: 409
}

export type putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseSuccess = (putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse200) & {
  headers: Headers;
};
export type putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseError = (putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse400 | putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse409) & {
  headers: Headers;
};

export type putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse = (putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseSuccess | putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseError)

export const getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/settlement/transfers/me`
}

export const putApiV1GroupBuysGroupBuyIdSettlementTransfersMe = async (groupBuyId: number,
    togetherBuyTransferSubmissionRequest: TogetherBuyTransferSubmissionRequest, options?: RequestInit): Promise<putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse> => {

  return customFetch<putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse>(getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeUrl(groupBuyId),
  {
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyTransferSubmissionRequest,)
  }
);}




export const getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeMutationOptions = <TError = BadRequestResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementTransfersMe>>, TError,{groupBuyId: number;data: TogetherBuyTransferSubmissionRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementTransfersMe>>, TError,{groupBuyId: number;data: TogetherBuyTransferSubmissionRequest}, TContext> => {

const mutationKey = ['putApiV1GroupBuysGroupBuyIdSettlementTransfersMe'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementTransfersMe>>, {groupBuyId: number;data: TogetherBuyTransferSubmissionRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  putApiV1GroupBuysGroupBuyIdSettlementTransfersMe(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PutApiV1GroupBuysGroupBuyIdSettlementTransfersMeMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementTransfersMe>>>
    export type PutApiV1GroupBuysGroupBuyIdSettlementTransfersMeMutationBody = TogetherBuyTransferSubmissionRequest
    export type PutApiV1GroupBuysGroupBuyIdSettlementTransfersMeMutationError = BadRequestResponse | ConflictResponse

    /**
 * @summary 내 송금 완료 표시
 */
export const usePutApiV1GroupBuysGroupBuyIdSettlementTransfersMe = <TError = BadRequestResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementTransfersMe>>, TError,{groupBuyId: number;data: TogetherBuyTransferSubmissionRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdSettlementTransfersMe>>,
        TError,
        {groupBuyId: number;data: TogetherBuyTransferSubmissionRequest},
        TContext
      > => {
      return useMutation(getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeMutationOptions(options), queryClient);
    }
    /**
 * 총대가 픽업 전까지 참여자의 송금 완료를 확인하거나 다시 미확인 상태로 되돌린다. 정산 거절 상태는 사용하지 않는다.
 * @summary 총대의 송금 확인 또는 되돌리기
 */
export type patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse200 = {
  data: ApiResponseTogetherBuySettlementTransfer
  status: 200
}

export type patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse409 = {
  data: ConflictResponse
  status: 409
}

export type patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseSuccess = (patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse200) & {
  headers: Headers;
};
export type patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseError = (patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse403 | patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse409) & {
  headers: Headers;
};

export type patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse = (patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseSuccess | patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseError)

export const getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdUrl = (groupBuyId: number,
    transferId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/settlement/transfers/${transferId}`
}

export const patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId = async (groupBuyId: number,
    transferId: number,
    togetherBuyTransferReviewRequest: TogetherBuyTransferReviewRequest, options?: RequestInit): Promise<patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse> => {

  return customFetch<patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse>(getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdUrl(groupBuyId,transferId),
  {
    ...options,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyTransferReviewRequest,)
  }
);}




export const getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdMutationOptions = <TError = ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId>>, TError,{groupBuyId: number;transferId: number;data: TogetherBuyTransferReviewRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId>>, TError,{groupBuyId: number;transferId: number;data: TogetherBuyTransferReviewRequest}, TContext> => {

const mutationKey = ['patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId>>, {groupBuyId: number;transferId: number;data: TogetherBuyTransferReviewRequest}> = (props) => {
          const {groupBuyId,transferId,data} = props ?? {};

          return  patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId(groupBuyId,transferId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdMutationResult = NonNullable<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId>>>
    export type PatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdMutationBody = TogetherBuyTransferReviewRequest
    export type PatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdMutationError = ForbiddenResponse | ConflictResponse

    /**
 * @summary 총대의 송금 확인 또는 되돌리기
 */
export const usePatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId = <TError = ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId>>, TError,{groupBuyId: number;transferId: number;data: TogetherBuyTransferReviewRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferId>>,
        TError,
        {groupBuyId: number;transferId: number;data: TogetherBuyTransferReviewRequest},
        TContext
      > => {
      return useMutation(getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdMutationOptions(options), queryClient);
    }
    /**
 * 총대만 호출할 수 있다. 참여자당 하루 1회, 전체 최대 3회까지만 재발송할 수 있다.
 * @summary 미송금 참여자에게 정산 알림 재발송
 */
export type postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse200 = {
  data: ApiResponseTogetherBuySettlementTransfer
  status: 200
}

export type postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse429 = {
  data: TooManyRequestsResponse
  status: 429
}

export type postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseSuccess = (postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse200) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseError = (postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse403 | postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse409 | postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse429) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse = (postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseSuccess | postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseError)

export const getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersUrl = (groupBuyId: number,
    transferId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/settlement/transfers/${transferId}/reminders`
}

export const postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders = async (groupBuyId: number,
    transferId: number, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse>(getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersUrl(groupBuyId,transferId),
  {
    ...options,
    method: 'POST'


  }
);}




export const getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersMutationOptions = <TError = ForbiddenResponse | ConflictResponse | TooManyRequestsResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders>>, TError,{groupBuyId: number;transferId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders>>, TError,{groupBuyId: number;transferId: number}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders>>, {groupBuyId: number;transferId: number}> = (props) => {
          const {groupBuyId,transferId} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders(groupBuyId,transferId,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders>>>

    export type PostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersMutationError = ForbiddenResponse | ConflictResponse | TooManyRequestsResponse

    /**
 * @summary 미송금 참여자에게 정산 알림 재발송
 */
export const usePostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders = <TError = ForbiddenResponse | ConflictResponse | TooManyRequestsResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders>>, TError,{groupBuyId: number;transferId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdReminders>>,
        TError,
        {groupBuyId: number;transferId: number},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersMutationOptions(options), queryClient);
    }
