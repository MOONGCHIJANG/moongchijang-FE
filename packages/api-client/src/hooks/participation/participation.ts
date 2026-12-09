/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import {
  useMutation
} from '@tanstack/react-query';
import type {
  MutationFunction,
  QueryClient,
  UseMutationOptions,
  UseMutationResult
} from '@tanstack/react-query';

import type {
  ApiResponseCancelParticipation,
  ApiResponseEmpty,
  ApiResponsePortOneWebhook,
  ApiResponseTogetherBuyParticipation,
  ApiResponseTogetherBuyReceipt,
  BadRequestResponse,
  CancelParticipationRequest,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  PortOneWebhook,
  TogetherBuyConfirmationDecisionRequest,
  TogetherBuyParticipationUpsertRequest,
  UnauthorizedResponse
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * 웹훅 signature를 검증한 뒤, 본문만 신뢰하지 않고 서버에서 PortOne 결제 단건 조회 후 상태를 동기화한다. signature 검증이 활성화된 환경에서는 PORTONE_WEBHOOK_SECRET과 웹훅 헤더가 필요하다.
 * @summary PortOne 결제 웹훅 수신
 */
export type postApiV1PaymentsPortoneWebhookResponse200 = {
  data: ApiResponsePortOneWebhook
  status: 200
}

export type postApiV1PaymentsPortoneWebhookResponseSuccess = (postApiV1PaymentsPortoneWebhookResponse200) & {
  headers: Headers;
};
;

export type postApiV1PaymentsPortoneWebhookResponse = (postApiV1PaymentsPortoneWebhookResponseSuccess)

export const getPostApiV1PaymentsPortoneWebhookUrl = () => {




  return `/api/v1/payments/portone/webhook`
}

export const postApiV1PaymentsPortoneWebhook = async (portOneWebhook: PortOneWebhook, options?: RequestInit): Promise<postApiV1PaymentsPortoneWebhookResponse> => {

  return customFetch<postApiV1PaymentsPortoneWebhookResponse>(getPostApiV1PaymentsPortoneWebhookUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      portOneWebhook,)
  }
);}




export const getPostApiV1PaymentsPortoneWebhookMutationOptions = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1PaymentsPortoneWebhook>>, TError,{data: PortOneWebhook}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1PaymentsPortoneWebhook>>, TError,{data: PortOneWebhook}, TContext> => {

const mutationKey = ['postApiV1PaymentsPortoneWebhook'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1PaymentsPortoneWebhook>>, {data: PortOneWebhook}> = (props) => {
          const {data} = props ?? {};

          return  postApiV1PaymentsPortoneWebhook(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1PaymentsPortoneWebhookMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1PaymentsPortoneWebhook>>>
    export type PostApiV1PaymentsPortoneWebhookMutationBody = PortOneWebhook
    export type PostApiV1PaymentsPortoneWebhookMutationError = unknown

    /**
 * @summary PortOne 결제 웹훅 수신
 */
export const usePostApiV1PaymentsPortoneWebhook = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1PaymentsPortoneWebhook>>, TError,{data: PortOneWebhook}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1PaymentsPortoneWebhook>>,
        TError,
        {data: PortOneWebhook},
        TContext
      > => {
      return useMutation(getPostApiV1PaymentsPortoneWebhookMutationOptions(options), queryClient);
    }
    /**
 * v2에서는 참여자별 결제·자동 환불이 없어졌으므로 `DELETE /api/v1/group-buys/{groupBuyId}/participation`을 사용한다.
 * @deprecated
 * @summary 참여 취소 (v1 레거시)
 */
export type postApiV1ParticipationsParticipationIdCancelResponse200 = {
  data: ApiResponseCancelParticipation
  status: 200
}

export type postApiV1ParticipationsParticipationIdCancelResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1ParticipationsParticipationIdCancelResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1ParticipationsParticipationIdCancelResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1ParticipationsParticipationIdCancelResponseSuccess = (postApiV1ParticipationsParticipationIdCancelResponse200) & {
  headers: Headers;
};
export type postApiV1ParticipationsParticipationIdCancelResponseError = (postApiV1ParticipationsParticipationIdCancelResponse401 | postApiV1ParticipationsParticipationIdCancelResponse403 | postApiV1ParticipationsParticipationIdCancelResponse409) & {
  headers: Headers;
};

export type postApiV1ParticipationsParticipationIdCancelResponse = (postApiV1ParticipationsParticipationIdCancelResponseSuccess | postApiV1ParticipationsParticipationIdCancelResponseError)

export const getPostApiV1ParticipationsParticipationIdCancelUrl = (participationId: number,) => {




  return `/api/v1/participations/${participationId}/cancel`
}

export const postApiV1ParticipationsParticipationIdCancel = async (participationId: number,
    cancelParticipationRequest: CancelParticipationRequest, options?: RequestInit): Promise<postApiV1ParticipationsParticipationIdCancelResponse> => {

  return customFetch<postApiV1ParticipationsParticipationIdCancelResponse>(getPostApiV1ParticipationsParticipationIdCancelUrl(participationId),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      cancelParticipationRequest,)
  }
);}




export const getPostApiV1ParticipationsParticipationIdCancelMutationOptions = <TError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1ParticipationsParticipationIdCancel>>, TError,{participationId: number;data: CancelParticipationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1ParticipationsParticipationIdCancel>>, TError,{participationId: number;data: CancelParticipationRequest}, TContext> => {

const mutationKey = ['postApiV1ParticipationsParticipationIdCancel'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1ParticipationsParticipationIdCancel>>, {participationId: number;data: CancelParticipationRequest}> = (props) => {
          const {participationId,data} = props ?? {};

          return  postApiV1ParticipationsParticipationIdCancel(participationId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1ParticipationsParticipationIdCancelMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1ParticipationsParticipationIdCancel>>>
    export type PostApiV1ParticipationsParticipationIdCancelMutationBody = CancelParticipationRequest
    export type PostApiV1ParticipationsParticipationIdCancelMutationError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse

    /**
 * @deprecated
 * @summary 참여 취소 (v1 레거시)
 */
export const usePostApiV1ParticipationsParticipationIdCancel = <TError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1ParticipationsParticipationIdCancel>>, TError,{participationId: number;data: CancelParticipationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1ParticipationsParticipationIdCancel>>,
        TError,
        {participationId: number;data: CancelParticipationRequest},
        TContext
      > => {
      return useMutation(getPostApiV1ParticipationsParticipationIdCancelMutationOptions(options), queryClient);
    }
    /**
 * 로그인한 사용자의 방 참여 수량을 생성·변경한다. 서버는 동시성 상황에서 잔여 수량을 다시 검증한다.
요청 수량이 잔여 수량보다 크면 가능한 최대 수량으로 조정해 200을 반환하고 `quantityAdjusted=true`를 제공한다.
총대 결제 요청으로 방이 잠긴 뒤 또는 결제가 시작된 뒤에는 변경할 수 없다.

 * @summary 내 참여 수량 담기 또는 변경
 */
export type putApiV1GroupBuysGroupBuyIdParticipationResponse200 = {
  data: ApiResponseTogetherBuyParticipation
  status: 200
}

export type putApiV1GroupBuysGroupBuyIdParticipationResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type putApiV1GroupBuysGroupBuyIdParticipationResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type putApiV1GroupBuysGroupBuyIdParticipationResponse409 = {
  data: ConflictResponse
  status: 409
}

export type putApiV1GroupBuysGroupBuyIdParticipationResponseSuccess = (putApiV1GroupBuysGroupBuyIdParticipationResponse200) & {
  headers: Headers;
};
export type putApiV1GroupBuysGroupBuyIdParticipationResponseError = (putApiV1GroupBuysGroupBuyIdParticipationResponse400 | putApiV1GroupBuysGroupBuyIdParticipationResponse401 | putApiV1GroupBuysGroupBuyIdParticipationResponse409) & {
  headers: Headers;
};

export type putApiV1GroupBuysGroupBuyIdParticipationResponse = (putApiV1GroupBuysGroupBuyIdParticipationResponseSuccess | putApiV1GroupBuysGroupBuyIdParticipationResponseError)

export const getPutApiV1GroupBuysGroupBuyIdParticipationUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/participation`
}

export const putApiV1GroupBuysGroupBuyIdParticipation = async (groupBuyId: number,
    togetherBuyParticipationUpsertRequest: TogetherBuyParticipationUpsertRequest, options?: RequestInit): Promise<putApiV1GroupBuysGroupBuyIdParticipationResponse> => {

  return customFetch<putApiV1GroupBuysGroupBuyIdParticipationResponse>(getPutApiV1GroupBuysGroupBuyIdParticipationUrl(groupBuyId),
  {
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyParticipationUpsertRequest,)
  }
);}




export const getPutApiV1GroupBuysGroupBuyIdParticipationMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipation>>, TError,{groupBuyId: number;data: TogetherBuyParticipationUpsertRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipation>>, TError,{groupBuyId: number;data: TogetherBuyParticipationUpsertRequest}, TContext> => {

const mutationKey = ['putApiV1GroupBuysGroupBuyIdParticipation'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipation>>, {groupBuyId: number;data: TogetherBuyParticipationUpsertRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  putApiV1GroupBuysGroupBuyIdParticipation(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PutApiV1GroupBuysGroupBuyIdParticipationMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipation>>>
    export type PutApiV1GroupBuysGroupBuyIdParticipationMutationBody = TogetherBuyParticipationUpsertRequest
    export type PutApiV1GroupBuysGroupBuyIdParticipationMutationError = BadRequestResponse | UnauthorizedResponse | ConflictResponse

    /**
 * @summary 내 참여 수량 담기 또는 변경
 */
export const usePutApiV1GroupBuysGroupBuyIdParticipation = <TError = BadRequestResponse | UnauthorizedResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipation>>, TError,{groupBuyId: number;data: TogetherBuyParticipationUpsertRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipation>>,
        TError,
        {groupBuyId: number;data: TogetherBuyParticipationUpsertRequest},
        TContext
      > => {
      return useMutation(getPutApiV1GroupBuysGroupBuyIdParticipationMutationOptions(options), queryClient);
    }
    /**
 * 결제 요청 전까지만 참여 수량을 모두 취소할 수 있다. 취소 뒤 합계가 최소 수량 미만이면 방은 다시 결제 불가 상태가 된다.
 * @summary 내 참여 취소
 */
export type deleteApiV1GroupBuysGroupBuyIdParticipationResponse200 = {
  data: ApiResponseEmpty
  status: 200
}

export type deleteApiV1GroupBuysGroupBuyIdParticipationResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type deleteApiV1GroupBuysGroupBuyIdParticipationResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type deleteApiV1GroupBuysGroupBuyIdParticipationResponse409 = {
  data: ConflictResponse
  status: 409
}

export type deleteApiV1GroupBuysGroupBuyIdParticipationResponseSuccess = (deleteApiV1GroupBuysGroupBuyIdParticipationResponse200) & {
  headers: Headers;
};
export type deleteApiV1GroupBuysGroupBuyIdParticipationResponseError = (deleteApiV1GroupBuysGroupBuyIdParticipationResponse401 | deleteApiV1GroupBuysGroupBuyIdParticipationResponse403 | deleteApiV1GroupBuysGroupBuyIdParticipationResponse409) & {
  headers: Headers;
};

export type deleteApiV1GroupBuysGroupBuyIdParticipationResponse = (deleteApiV1GroupBuysGroupBuyIdParticipationResponseSuccess | deleteApiV1GroupBuysGroupBuyIdParticipationResponseError)

export const getDeleteApiV1GroupBuysGroupBuyIdParticipationUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/participation`
}

export const deleteApiV1GroupBuysGroupBuyIdParticipation = async (groupBuyId: number, options?: RequestInit): Promise<deleteApiV1GroupBuysGroupBuyIdParticipationResponse> => {

  return customFetch<deleteApiV1GroupBuysGroupBuyIdParticipationResponse>(getDeleteApiV1GroupBuysGroupBuyIdParticipationUrl(groupBuyId),
  {
    ...options,
    method: 'DELETE'


  }
);}




export const getDeleteApiV1GroupBuysGroupBuyIdParticipationMutationOptions = <TError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1GroupBuysGroupBuyIdParticipation>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1GroupBuysGroupBuyIdParticipation>>, TError,{groupBuyId: number}, TContext> => {

const mutationKey = ['deleteApiV1GroupBuysGroupBuyIdParticipation'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteApiV1GroupBuysGroupBuyIdParticipation>>, {groupBuyId: number}> = (props) => {
          const {groupBuyId} = props ?? {};

          return  deleteApiV1GroupBuysGroupBuyIdParticipation(groupBuyId,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type DeleteApiV1GroupBuysGroupBuyIdParticipationMutationResult = NonNullable<Awaited<ReturnType<typeof deleteApiV1GroupBuysGroupBuyIdParticipation>>>

    export type DeleteApiV1GroupBuysGroupBuyIdParticipationMutationError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse

    /**
 * @summary 내 참여 취소
 */
export const useDeleteApiV1GroupBuysGroupBuyIdParticipation = <TError = UnauthorizedResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof deleteApiV1GroupBuysGroupBuyIdParticipation>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof deleteApiV1GroupBuysGroupBuyIdParticipation>>,
        TError,
        {groupBuyId: number},
        TContext
      > => {
      return useMutation(getDeleteApiV1GroupBuysGroupBuyIdParticipationMutationOptions(options), queryClient);
    }
    /**
 * 최종 확약 요청을 받은 참여자가 확약하거나 방에서 빠진다.
`confirmed=false`는 즉시 참여 취소와 방 수량 재계산으로 처리하며,
마감까지 응답하지 않은 참여자는 서버 배치가 자동 제외한다.

 * @summary 내 참여 최종 확약 또는 빠지기
 */
export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse200 = {
  data: ApiResponseTogetherBuyParticipation
  status: 200
}

export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse409 = {
  data: ConflictResponse
  status: 409
}

export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponseSuccess = (putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse200) & {
  headers: Headers;
};
export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponseError = (putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse400 | putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse401 | putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse404 | putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse409) & {
  headers: Headers;
};

export type putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse = (putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponseSuccess | putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponseError)

export const getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/participation/confirmation`
}

export const putApiV1GroupBuysGroupBuyIdParticipationConfirmation = async (groupBuyId: number,
    togetherBuyConfirmationDecisionRequest: TogetherBuyConfirmationDecisionRequest, options?: RequestInit): Promise<putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse> => {

  return customFetch<putApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse>(getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationUrl(groupBuyId),
  {
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyConfirmationDecisionRequest,)
  }
);}




export const getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipationConfirmation>>, TError,{groupBuyId: number;data: TogetherBuyConfirmationDecisionRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipationConfirmation>>, TError,{groupBuyId: number;data: TogetherBuyConfirmationDecisionRequest}, TContext> => {

const mutationKey = ['putApiV1GroupBuysGroupBuyIdParticipationConfirmation'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipationConfirmation>>, {groupBuyId: number;data: TogetherBuyConfirmationDecisionRequest}> = (props) => {
          const {groupBuyId,data} = props ?? {};

          return  putApiV1GroupBuysGroupBuyIdParticipationConfirmation(groupBuyId,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PutApiV1GroupBuysGroupBuyIdParticipationConfirmationMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipationConfirmation>>>
    export type PutApiV1GroupBuysGroupBuyIdParticipationConfirmationMutationBody = TogetherBuyConfirmationDecisionRequest
    export type PutApiV1GroupBuysGroupBuyIdParticipationConfirmationMutationError = BadRequestResponse | UnauthorizedResponse | NotFoundResponse | ConflictResponse

    /**
 * @summary 내 참여 최종 확약 또는 빠지기
 */
export const usePutApiV1GroupBuysGroupBuyIdParticipationConfirmation = <TError = BadRequestResponse | UnauthorizedResponse | NotFoundResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipationConfirmation>>, TError,{groupBuyId: number;data: TogetherBuyConfirmationDecisionRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV1GroupBuysGroupBuyIdParticipationConfirmation>>,
        TError,
        {groupBuyId: number;data: TogetherBuyConfirmationDecisionRequest},
        TContext
      > => {
      return useMutation(getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationMutationOptions(options), queryClient);
    }
    /**
 * 참여자가 총대에게 물품을 받은 뒤 수령 완료를 표시한다. 판매자 픽업 처리는 총대의 방 QR 스캔으로만 완료된다.
 * @summary 내 수령 완료 표시
 */
export type postApiV1GroupBuysGroupBuyIdReceiptResponse200 = {
  data: ApiResponseTogetherBuyReceipt
  status: 200
}

export type postApiV1GroupBuysGroupBuyIdReceiptResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1GroupBuysGroupBuyIdReceiptResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1GroupBuysGroupBuyIdReceiptResponseSuccess = (postApiV1GroupBuysGroupBuyIdReceiptResponse200) & {
  headers: Headers;
};
export type postApiV1GroupBuysGroupBuyIdReceiptResponseError = (postApiV1GroupBuysGroupBuyIdReceiptResponse403 | postApiV1GroupBuysGroupBuyIdReceiptResponse409) & {
  headers: Headers;
};

export type postApiV1GroupBuysGroupBuyIdReceiptResponse = (postApiV1GroupBuysGroupBuyIdReceiptResponseSuccess | postApiV1GroupBuysGroupBuyIdReceiptResponseError)

export const getPostApiV1GroupBuysGroupBuyIdReceiptUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/receipt`
}

export const postApiV1GroupBuysGroupBuyIdReceipt = async (groupBuyId: number, options?: RequestInit): Promise<postApiV1GroupBuysGroupBuyIdReceiptResponse> => {

  return customFetch<postApiV1GroupBuysGroupBuyIdReceiptResponse>(getPostApiV1GroupBuysGroupBuyIdReceiptUrl(groupBuyId),
  {
    ...options,
    method: 'POST'


  }
);}




export const getPostApiV1GroupBuysGroupBuyIdReceiptMutationOptions = <TError = ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdReceipt>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdReceipt>>, TError,{groupBuyId: number}, TContext> => {

const mutationKey = ['postApiV1GroupBuysGroupBuyIdReceipt'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdReceipt>>, {groupBuyId: number}> = (props) => {
          const {groupBuyId} = props ?? {};

          return  postApiV1GroupBuysGroupBuyIdReceipt(groupBuyId,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1GroupBuysGroupBuyIdReceiptMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdReceipt>>>

    export type PostApiV1GroupBuysGroupBuyIdReceiptMutationError = ForbiddenResponse | ConflictResponse

    /**
 * @summary 내 수령 완료 표시
 */
export const usePostApiV1GroupBuysGroupBuyIdReceipt = <TError = ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdReceipt>>, TError,{groupBuyId: number}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1GroupBuysGroupBuyIdReceipt>>,
        TError,
        {groupBuyId: number},
        TContext
      > => {
      return useMutation(getPostApiV1GroupBuysGroupBuyIdReceiptMutationOptions(options), queryClient);
    }
