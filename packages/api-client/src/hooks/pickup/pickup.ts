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
  ApiResponseNearestPickupQr,
  ApiResponsePickupInfo,
  ApiResponseQrCode,
  ApiResponseRoomPickupVerification,
  ApiResponseShakeQrSetting,
  ApiResponseTodayOrganizerPickups,
  ApiResponseTogetherBuyPickupGuide,
  ApiResponseTogetherBuyPickupQr,
  BadRequestResponse,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ShakeQrSettingUpdateRequest
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * v2에서는 총대가 방 단위로 픽업하므로 `GET /api/v1/group-buys/{groupBuyId}/pickup`을 사용한다.
 * @deprecated
 * @summary 참여자별 픽업 안내 조회 (v1 레거시)
 */
export type getApiV1ParticipationsParticipationIdPickupResponse200 = {
  data: ApiResponsePickupInfo
  status: 200
}

export type getApiV1ParticipationsParticipationIdPickupResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1ParticipationsParticipationIdPickupResponse409 = {
  data: ConflictResponse
  status: 409
}

export type getApiV1ParticipationsParticipationIdPickupResponseSuccess = (getApiV1ParticipationsParticipationIdPickupResponse200) & {
  headers: Headers;
};
export type getApiV1ParticipationsParticipationIdPickupResponseError = (getApiV1ParticipationsParticipationIdPickupResponse403 | getApiV1ParticipationsParticipationIdPickupResponse409) & {
  headers: Headers;
};

export type getApiV1ParticipationsParticipationIdPickupResponse = (getApiV1ParticipationsParticipationIdPickupResponseSuccess | getApiV1ParticipationsParticipationIdPickupResponseError)

export const getGetApiV1ParticipationsParticipationIdPickupUrl = (participationId: number,) => {




  return `/api/v1/participations/${participationId}/pickup`
}

export const getApiV1ParticipationsParticipationIdPickup = async (participationId: number, options?: RequestInit): Promise<getApiV1ParticipationsParticipationIdPickupResponse> => {

  return customFetch<getApiV1ParticipationsParticipationIdPickupResponse>(getGetApiV1ParticipationsParticipationIdPickupUrl(participationId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1ParticipationsParticipationIdPickupQueryKey = (participationId: number,) => {
    return [
    `/api/v1/participations/${participationId}/pickup`
    ] as const;
    }


export const getGetApiV1ParticipationsParticipationIdPickupQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError = ForbiddenResponse | ConflictResponse>(participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1ParticipationsParticipationIdPickupQueryKey(participationId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>> = ({ signal }) => getApiV1ParticipationsParticipationIdPickup(participationId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(participationId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1ParticipationsParticipationIdPickupQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>>
export type GetApiV1ParticipationsParticipationIdPickupQueryError = ForbiddenResponse | ConflictResponse


export function useGetApiV1ParticipationsParticipationIdPickup<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError = ForbiddenResponse | ConflictResponse>(
 participationId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>,
          TError,
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1ParticipationsParticipationIdPickup<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError = ForbiddenResponse | ConflictResponse>(
 participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>,
          TError,
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1ParticipationsParticipationIdPickup<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError = ForbiddenResponse | ConflictResponse>(
 participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 참여자별 픽업 안내 조회 (v1 레거시)
 */

export function useGetApiV1ParticipationsParticipationIdPickup<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError = ForbiddenResponse | ConflictResponse>(
 participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdPickup>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1ParticipationsParticipationIdPickupQueryOptions(participationId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * v2에서는 참여자 QR을 발급하지 않는다. 총대만 `GET /api/v1/group-buys/{groupBuyId}/pickup/qr`을 호출할 수 있다.
 * @deprecated
 * @summary 참여자별 QR 코드 조회 (v1 레거시)
 */
export type getApiV1ParticipationsParticipationIdQrResponse200 = {
  data: ApiResponseQrCode
  status: 200
}

export type getApiV1ParticipationsParticipationIdQrResponseSuccess = (getApiV1ParticipationsParticipationIdQrResponse200) & {
  headers: Headers;
};
;

export type getApiV1ParticipationsParticipationIdQrResponse = (getApiV1ParticipationsParticipationIdQrResponseSuccess)

export const getGetApiV1ParticipationsParticipationIdQrUrl = (participationId: number,) => {




  return `/api/v1/participations/${participationId}/qr`
}

export const getApiV1ParticipationsParticipationIdQr = async (participationId: number, options?: RequestInit): Promise<getApiV1ParticipationsParticipationIdQrResponse> => {

  return customFetch<getApiV1ParticipationsParticipationIdQrResponse>(getGetApiV1ParticipationsParticipationIdQrUrl(participationId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1ParticipationsParticipationIdQrQueryKey = (participationId: number,) => {
    return [
    `/api/v1/participations/${participationId}/qr`
    ] as const;
    }


export const getGetApiV1ParticipationsParticipationIdQrQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError = unknown>(participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1ParticipationsParticipationIdQrQueryKey(participationId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>> = ({ signal }) => getApiV1ParticipationsParticipationIdQr(participationId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(participationId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1ParticipationsParticipationIdQrQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>>
export type GetApiV1ParticipationsParticipationIdQrQueryError = unknown


export function useGetApiV1ParticipationsParticipationIdQr<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError = unknown>(
 participationId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>,
          TError,
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1ParticipationsParticipationIdQr<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError = unknown>(
 participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>,
          TError,
          Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1ParticipationsParticipationIdQr<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError = unknown>(
 participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 참여자별 QR 코드 조회 (v1 레거시)
 */

export function useGetApiV1ParticipationsParticipationIdQr<TData = Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError = unknown>(
 participationId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1ParticipationsParticipationIdQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1ParticipationsParticipationIdQrQueryOptions(participationId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 피드 진입 시 사용자의 가장 가까운 픽업 QR 후보를 조회한다.
당일 픽업 예정 건이 있으면 픽업 시작 시간이 가장 빠른 건을 반환하고,
당일 건이 여러 개면 hasMultipleToday=true로 내려준다.
당일 픽업 건이 없고 향후 픽업 예정 건만 있으면 LOCKED 상태와 qrCode=null로 반환한다.

 * @deprecated
 * @summary 참여자별 가장 가까운 픽업 QR 조회 (v1 레거시)
 */
export type getApiV1PickupsMeNearestQrResponse200 = {
  data: ApiResponseNearestPickupQr
  status: 200
}

export type getApiV1PickupsMeNearestQrResponseSuccess = (getApiV1PickupsMeNearestQrResponse200) & {
  headers: Headers;
};
;

export type getApiV1PickupsMeNearestQrResponse = (getApiV1PickupsMeNearestQrResponseSuccess)

export const getGetApiV1PickupsMeNearestQrUrl = () => {




  return `/api/v1/pickups/me/nearest-qr`
}

export const getApiV1PickupsMeNearestQr = async ( options?: RequestInit): Promise<getApiV1PickupsMeNearestQrResponse> => {

  return customFetch<getApiV1PickupsMeNearestQrResponse>(getGetApiV1PickupsMeNearestQrUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1PickupsMeNearestQrQueryKey = () => {
    return [
    `/api/v1/pickups/me/nearest-qr`
    ] as const;
    }


export const getGetApiV1PickupsMeNearestQrQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1PickupsMeNearestQrQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>> = ({ signal }) => getApiV1PickupsMeNearestQr({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1PickupsMeNearestQrQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>>
export type GetApiV1PickupsMeNearestQrQueryError = unknown


export function useGetApiV1PickupsMeNearestQr<TData = Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>,
          TError,
          Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1PickupsMeNearestQr<TData = Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>,
          TError,
          Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1PickupsMeNearestQr<TData = Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @deprecated
 * @summary 참여자별 가장 가까운 픽업 QR 조회 (v1 레거시)
 */

export function useGetApiV1PickupsMeNearestQr<TData = Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeNearestQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1PickupsMeNearestQrQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 현재 활성 역할이 SELLER 또는 ADMIN일 때만 호출할 수 있다.
v2 QR은 방(주문) 단위 1개이며 픽업일 00시부터 총대에게만 노출된다. 1회 사용 후 무효화된다.
SELLER는 본인 매장 방만 처리할 수 있고, ADMIN은 운영 대리 처리할 수 있다.

 * @summary 방 단위 QR 스캔 검증 및 총대 픽업 처리
 */
export type postApiV1PickupsQrCodeVerifyResponse200 = {
  data: ApiResponseRoomPickupVerification
  status: 200
}

export type postApiV1PickupsQrCodeVerifyResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1PickupsQrCodeVerifyResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type postApiV1PickupsQrCodeVerifyResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1PickupsQrCodeVerifyResponseSuccess = (postApiV1PickupsQrCodeVerifyResponse200) & {
  headers: Headers;
};
export type postApiV1PickupsQrCodeVerifyResponseError = (postApiV1PickupsQrCodeVerifyResponse400 | postApiV1PickupsQrCodeVerifyResponse403 | postApiV1PickupsQrCodeVerifyResponse409) & {
  headers: Headers;
};

export type postApiV1PickupsQrCodeVerifyResponse = (postApiV1PickupsQrCodeVerifyResponseSuccess | postApiV1PickupsQrCodeVerifyResponseError)

export const getPostApiV1PickupsQrCodeVerifyUrl = (qrCode: string,) => {




  return `/api/v1/pickups/${qrCode}/verify`
}

export const postApiV1PickupsQrCodeVerify = async (qrCode: string, options?: RequestInit): Promise<postApiV1PickupsQrCodeVerifyResponse> => {

  return customFetch<postApiV1PickupsQrCodeVerifyResponse>(getPostApiV1PickupsQrCodeVerifyUrl(qrCode),
  {
    ...options,
    method: 'POST'


  }
);}




export const getPostApiV1PickupsQrCodeVerifyMutationOptions = <TError = BadRequestResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1PickupsQrCodeVerify>>, TError,{qrCode: string}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1PickupsQrCodeVerify>>, TError,{qrCode: string}, TContext> => {

const mutationKey = ['postApiV1PickupsQrCodeVerify'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1PickupsQrCodeVerify>>, {qrCode: string}> = (props) => {
          const {qrCode} = props ?? {};

          return  postApiV1PickupsQrCodeVerify(qrCode,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1PickupsQrCodeVerifyMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1PickupsQrCodeVerify>>>

    export type PostApiV1PickupsQrCodeVerifyMutationError = BadRequestResponse | ForbiddenResponse | ConflictResponse

    /**
 * @summary 방 단위 QR 스캔 검증 및 총대 픽업 처리
 */
export const usePostApiV1PickupsQrCodeVerify = <TError = BadRequestResponse | ForbiddenResponse | ConflictResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1PickupsQrCodeVerify>>, TError,{qrCode: string}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1PickupsQrCodeVerify>>,
        TError,
        {qrCode: string},
        TContext
      > => {
      return useMutation(getPostApiV1PickupsQrCodeVerifyMutationOptions(options), queryClient);
    }
    /**
 * 참여자는 수령 예정 정보와 총대 연락 수단을, 총대는 픽업에 필요한 매장·수량·QR 활성 시각을 조회한다. 참여자 QR은 제공하지 않는다.
 * @summary 방 단위 픽업 안내 조회
 */
export type getApiV1GroupBuysGroupBuyIdPickupResponse200 = {
  data: ApiResponseTogetherBuyPickupGuide
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdPickupResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1GroupBuysGroupBuyIdPickupResponse404 = {
  data: NotFoundResponse
  status: 404
}

export type getApiV1GroupBuysGroupBuyIdPickupResponseSuccess = (getApiV1GroupBuysGroupBuyIdPickupResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdPickupResponseError = (getApiV1GroupBuysGroupBuyIdPickupResponse403 | getApiV1GroupBuysGroupBuyIdPickupResponse404) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdPickupResponse = (getApiV1GroupBuysGroupBuyIdPickupResponseSuccess | getApiV1GroupBuysGroupBuyIdPickupResponseError)

export const getGetApiV1GroupBuysGroupBuyIdPickupUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/pickup`
}

export const getApiV1GroupBuysGroupBuyIdPickup = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdPickupResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdPickupResponse>(getGetApiV1GroupBuysGroupBuyIdPickupUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdPickupQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/pickup`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdPickupQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError = ForbiddenResponse | NotFoundResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdPickupQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdPickup(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdPickupQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>>
export type GetApiV1GroupBuysGroupBuyIdPickupQueryError = ForbiddenResponse | NotFoundResponse


export function useGetApiV1GroupBuysGroupBuyIdPickup<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdPickup<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdPickup<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 방 단위 픽업 안내 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdPickup<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError = ForbiddenResponse | NotFoundResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickup>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdPickupQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 총대만 호출할 수 있다. QR은 픽업일 00:00부터 활성화되며 방당 1개만 존재하고 매장 스캔 후 1회 사용으로 무효화된다.
응답의 `availableAt` 이전에는 `qrCode`가 null이며, 프론트는 활성 안내를 표시해야 한다.

 * @summary 총대 전용 방 픽업 QR 조회
 */
export type getApiV1GroupBuysGroupBuyIdPickupQrResponse200 = {
  data: ApiResponseTogetherBuyPickupQr
  status: 200
}

export type getApiV1GroupBuysGroupBuyIdPickupQrResponse403 = {
  data: ForbiddenResponse
  status: 403
}

export type getApiV1GroupBuysGroupBuyIdPickupQrResponse409 = {
  data: ConflictResponse
  status: 409
}

export type getApiV1GroupBuysGroupBuyIdPickupQrResponseSuccess = (getApiV1GroupBuysGroupBuyIdPickupQrResponse200) & {
  headers: Headers;
};
export type getApiV1GroupBuysGroupBuyIdPickupQrResponseError = (getApiV1GroupBuysGroupBuyIdPickupQrResponse403 | getApiV1GroupBuysGroupBuyIdPickupQrResponse409) & {
  headers: Headers;
};

export type getApiV1GroupBuysGroupBuyIdPickupQrResponse = (getApiV1GroupBuysGroupBuyIdPickupQrResponseSuccess | getApiV1GroupBuysGroupBuyIdPickupQrResponseError)

export const getGetApiV1GroupBuysGroupBuyIdPickupQrUrl = (groupBuyId: number,) => {




  return `/api/v1/group-buys/${groupBuyId}/pickup/qr`
}

export const getApiV1GroupBuysGroupBuyIdPickupQr = async (groupBuyId: number, options?: RequestInit): Promise<getApiV1GroupBuysGroupBuyIdPickupQrResponse> => {

  return customFetch<getApiV1GroupBuysGroupBuyIdPickupQrResponse>(getGetApiV1GroupBuysGroupBuyIdPickupQrUrl(groupBuyId),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1GroupBuysGroupBuyIdPickupQrQueryKey = (groupBuyId: number,) => {
    return [
    `/api/v1/group-buys/${groupBuyId}/pickup/qr`
    ] as const;
    }


export const getGetApiV1GroupBuysGroupBuyIdPickupQrQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError = ForbiddenResponse | ConflictResponse>(groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1GroupBuysGroupBuyIdPickupQrQueryKey(groupBuyId);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>> = ({ signal }) => getApiV1GroupBuysGroupBuyIdPickupQr(groupBuyId, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(groupBuyId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1GroupBuysGroupBuyIdPickupQrQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>>
export type GetApiV1GroupBuysGroupBuyIdPickupQrQueryError = ForbiddenResponse | ConflictResponse


export function useGetApiV1GroupBuysGroupBuyIdPickupQr<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError = ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdPickupQr<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError = ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>,
          TError,
          Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1GroupBuysGroupBuyIdPickupQr<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError = ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 총대 전용 방 픽업 QR 조회
 */

export function useGetApiV1GroupBuysGroupBuyIdPickupQr<TData = Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError = ForbiddenResponse | ConflictResponse>(
 groupBuyId: number, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1GroupBuysGroupBuyIdPickupQr>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1GroupBuysGroupBuyIdPickupQrQueryOptions(groupBuyId,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 오늘 픽업일인 총대의 방 목록을 반환한다. 흔들기 QR 기능은 이 목록이 비어 있지 않고 설정이 켜진 경우에만 노출한다.
 * @summary 오늘 총대 픽업 대상 조회
 */
export type getApiV1PickupsMeTodayResponse200 = {
  data: ApiResponseTodayOrganizerPickups
  status: 200
}

export type getApiV1PickupsMeTodayResponseSuccess = (getApiV1PickupsMeTodayResponse200) & {
  headers: Headers;
};
;

export type getApiV1PickupsMeTodayResponse = (getApiV1PickupsMeTodayResponseSuccess)

export const getGetApiV1PickupsMeTodayUrl = () => {




  return `/api/v1/pickups/me/today`
}

export const getApiV1PickupsMeToday = async ( options?: RequestInit): Promise<getApiV1PickupsMeTodayResponse> => {

  return customFetch<getApiV1PickupsMeTodayResponse>(getGetApiV1PickupsMeTodayUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1PickupsMeTodayQueryKey = () => {
    return [
    `/api/v1/pickups/me/today`
    ] as const;
    }


export const getGetApiV1PickupsMeTodayQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1PickupsMeTodayQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>> = ({ signal }) => getApiV1PickupsMeToday({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1PickupsMeTodayQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>>
export type GetApiV1PickupsMeTodayQueryError = unknown


export function useGetApiV1PickupsMeToday<TData = Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1PickupsMeToday>>,
          TError,
          Awaited<ReturnType<typeof getApiV1PickupsMeToday>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1PickupsMeToday<TData = Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1PickupsMeToday>>,
          TError,
          Awaited<ReturnType<typeof getApiV1PickupsMeToday>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1PickupsMeToday<TData = Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 오늘 총대 픽업 대상 조회
 */

export function useGetApiV1PickupsMeToday<TData = Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1PickupsMeToday>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1PickupsMeTodayQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * @summary 흔들기 QR 설정 조회
 */
export type getApiV1UsersMeShakeQrSettingResponse200 = {
  data: ApiResponseShakeQrSetting
  status: 200
}

export type getApiV1UsersMeShakeQrSettingResponseSuccess = (getApiV1UsersMeShakeQrSettingResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeShakeQrSettingResponse = (getApiV1UsersMeShakeQrSettingResponseSuccess)

export const getGetApiV1UsersMeShakeQrSettingUrl = () => {




  return `/api/v1/users/me/shake-qr-setting`
}

export const getApiV1UsersMeShakeQrSetting = async ( options?: RequestInit): Promise<getApiV1UsersMeShakeQrSettingResponse> => {

  return customFetch<getApiV1UsersMeShakeQrSettingResponse>(getGetApiV1UsersMeShakeQrSettingUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeShakeQrSettingQueryKey = () => {
    return [
    `/api/v1/users/me/shake-qr-setting`
    ] as const;
    }


export const getGetApiV1UsersMeShakeQrSettingQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError = unknown>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeShakeQrSettingQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>> = ({ signal }) => getApiV1UsersMeShakeQrSetting({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeShakeQrSettingQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>>
export type GetApiV1UsersMeShakeQrSettingQueryError = unknown


export function useGetApiV1UsersMeShakeQrSetting<TData = Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError = unknown>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeShakeQrSetting<TData = Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeShakeQrSetting<TData = Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 흔들기 QR 설정 조회
 */

export function useGetApiV1UsersMeShakeQrSetting<TData = Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError = unknown>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeShakeQrSetting>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeShakeQrSettingQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 설정이 켜져 있어도 오늘 총대 픽업 대상이 없으면 QR을 자동으로 열지 않는다.
 * @summary 흔들기 QR 설정 변경
 */
export type patchApiV1UsersMeShakeQrSettingResponse200 = {
  data: ApiResponseShakeQrSetting
  status: 200
}

export type patchApiV1UsersMeShakeQrSettingResponseSuccess = (patchApiV1UsersMeShakeQrSettingResponse200) & {
  headers: Headers;
};
;

export type patchApiV1UsersMeShakeQrSettingResponse = (patchApiV1UsersMeShakeQrSettingResponseSuccess)

export const getPatchApiV1UsersMeShakeQrSettingUrl = () => {




  return `/api/v1/users/me/shake-qr-setting`
}

export const patchApiV1UsersMeShakeQrSetting = async (shakeQrSettingUpdateRequest: ShakeQrSettingUpdateRequest, options?: RequestInit): Promise<patchApiV1UsersMeShakeQrSettingResponse> => {

  return customFetch<patchApiV1UsersMeShakeQrSettingResponse>(getPatchApiV1UsersMeShakeQrSettingUrl(),
  {
    ...options,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      shakeQrSettingUpdateRequest,)
  }
);}




export const getPatchApiV1UsersMeShakeQrSettingMutationOptions = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1UsersMeShakeQrSetting>>, TError,{data: ShakeQrSettingUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof patchApiV1UsersMeShakeQrSetting>>, TError,{data: ShakeQrSettingUpdateRequest}, TContext> => {

const mutationKey = ['patchApiV1UsersMeShakeQrSetting'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof patchApiV1UsersMeShakeQrSetting>>, {data: ShakeQrSettingUpdateRequest}> = (props) => {
          const {data} = props ?? {};

          return  patchApiV1UsersMeShakeQrSetting(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PatchApiV1UsersMeShakeQrSettingMutationResult = NonNullable<Awaited<ReturnType<typeof patchApiV1UsersMeShakeQrSetting>>>
    export type PatchApiV1UsersMeShakeQrSettingMutationBody = ShakeQrSettingUpdateRequest
    export type PatchApiV1UsersMeShakeQrSettingMutationError = unknown

    /**
 * @summary 흔들기 QR 설정 변경
 */
export const usePatchApiV1UsersMeShakeQrSetting = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof patchApiV1UsersMeShakeQrSetting>>, TError,{data: ShakeQrSettingUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof patchApiV1UsersMeShakeQrSetting>>,
        TError,
        {data: ShakeQrSettingUpdateRequest},
        TContext
      > => {
      return useMutation(getPatchApiV1UsersMeShakeQrSettingMutationOptions(options), queryClient);
    }
