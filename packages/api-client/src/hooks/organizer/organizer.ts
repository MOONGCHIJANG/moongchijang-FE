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
  ApiResponseOrganizerAccountHolderVerification,
  ApiResponseOrganizerIdentityVerification,
  ApiResponseOrganizerRegistrationStatus,
  ApiResponseOrganizerRoomOpeningPolicy,
  ApiResponseOrganizerTransactionHistoryPage,
  BadRequestResponse,
  GetApiV1OrganizersOrganizerIdTransactionHistoryParams,
  OrganizerAccountHolderVerificationRequest,
  OrganizerAgreementsUpdateRequest,
  OrganizerIdentityVerificationRequest,
  UnauthorizedResponse
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * 방 개설 전 필요한 본인 확인, 계좌 예금주 확인, 필수 동의 3종의 완료 상태를 조회한다.
실명은 서버가 본인인증 사업자 결과에서 보관한 값만 사용하며 응답으로 제공하지 않는다.

 * @summary 총대 등록 상태 조회
 */
export type getApiV1UsersMeOrganizerRegistrationResponse200 = {
  data: ApiResponseOrganizerRegistrationStatus
  status: 200
}

export type getApiV1UsersMeOrganizerRegistrationResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1UsersMeOrganizerRegistrationResponseSuccess = (getApiV1UsersMeOrganizerRegistrationResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeOrganizerRegistrationResponseError = (getApiV1UsersMeOrganizerRegistrationResponse401) & {
  headers: Headers;
};

export type getApiV1UsersMeOrganizerRegistrationResponse = (getApiV1UsersMeOrganizerRegistrationResponseSuccess | getApiV1UsersMeOrganizerRegistrationResponseError)

export const getGetApiV1UsersMeOrganizerRegistrationUrl = () => {




  return `/api/v1/users/me/organizer/registration`
}

export const getApiV1UsersMeOrganizerRegistration = async ( options?: RequestInit): Promise<getApiV1UsersMeOrganizerRegistrationResponse> => {

  return customFetch<getApiV1UsersMeOrganizerRegistrationResponse>(getGetApiV1UsersMeOrganizerRegistrationUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeOrganizerRegistrationQueryKey = () => {
    return [
    `/api/v1/users/me/organizer/registration`
    ] as const;
    }


export const getGetApiV1UsersMeOrganizerRegistrationQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError = UnauthorizedResponse>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeOrganizerRegistrationQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>> = ({ signal }) => getApiV1UsersMeOrganizerRegistration({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeOrganizerRegistrationQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>>
export type GetApiV1UsersMeOrganizerRegistrationQueryError = UnauthorizedResponse


export function useGetApiV1UsersMeOrganizerRegistration<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError = UnauthorizedResponse>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeOrganizerRegistration<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeOrganizerRegistration<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 총대 등록 상태 조회
 */

export function useGetApiV1UsersMeOrganizerRegistration<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRegistration>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeOrganizerRegistrationQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * 본인인증 사업자가 발급한 인증 식별자로 총대 본인인증 결과를 등록한다.
개발 환경에서는 문서에 정의된 테스트 식별자만 사용할 수 있으며, 운영 환경은 외부 연동 전까지 완료 처리되지 않는다.

 * @summary 총대 본인인증 결과 등록
 */
export type postApiV1UsersMeOrganizerIdentityVerificationsResponse200 = {
  data: ApiResponseOrganizerIdentityVerification
  status: 200
}

export type postApiV1UsersMeOrganizerIdentityVerificationsResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1UsersMeOrganizerIdentityVerificationsResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1UsersMeOrganizerIdentityVerificationsResponse503 = {
  data: void
  status: 503
}

export type postApiV1UsersMeOrganizerIdentityVerificationsResponseSuccess = (postApiV1UsersMeOrganizerIdentityVerificationsResponse200) & {
  headers: Headers;
};
export type postApiV1UsersMeOrganizerIdentityVerificationsResponseError = (postApiV1UsersMeOrganizerIdentityVerificationsResponse400 | postApiV1UsersMeOrganizerIdentityVerificationsResponse401 | postApiV1UsersMeOrganizerIdentityVerificationsResponse503) & {
  headers: Headers;
};

export type postApiV1UsersMeOrganizerIdentityVerificationsResponse = (postApiV1UsersMeOrganizerIdentityVerificationsResponseSuccess | postApiV1UsersMeOrganizerIdentityVerificationsResponseError)

export const getPostApiV1UsersMeOrganizerIdentityVerificationsUrl = () => {




  return `/api/v1/users/me/organizer/identity-verifications`
}

export const postApiV1UsersMeOrganizerIdentityVerifications = async (organizerIdentityVerificationRequest: OrganizerIdentityVerificationRequest, options?: RequestInit): Promise<postApiV1UsersMeOrganizerIdentityVerificationsResponse> => {

  return customFetch<postApiV1UsersMeOrganizerIdentityVerificationsResponse>(getPostApiV1UsersMeOrganizerIdentityVerificationsUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      organizerIdentityVerificationRequest,)
  }
);}




export const getPostApiV1UsersMeOrganizerIdentityVerificationsMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse | void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerIdentityVerifications>>, TError,{data: OrganizerIdentityVerificationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerIdentityVerifications>>, TError,{data: OrganizerIdentityVerificationRequest}, TContext> => {

const mutationKey = ['postApiV1UsersMeOrganizerIdentityVerifications'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerIdentityVerifications>>, {data: OrganizerIdentityVerificationRequest}> = (props) => {
          const {data} = props ?? {};

          return  postApiV1UsersMeOrganizerIdentityVerifications(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1UsersMeOrganizerIdentityVerificationsMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerIdentityVerifications>>>
    export type PostApiV1UsersMeOrganizerIdentityVerificationsMutationBody = OrganizerIdentityVerificationRequest
    export type PostApiV1UsersMeOrganizerIdentityVerificationsMutationError = BadRequestResponse | UnauthorizedResponse | void

    /**
 * @summary 총대 본인인증 결과 등록
 */
export const usePostApiV1UsersMeOrganizerIdentityVerifications = <TError = BadRequestResponse | UnauthorizedResponse | void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerIdentityVerifications>>, TError,{data: OrganizerIdentityVerificationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1UsersMeOrganizerIdentityVerifications>>,
        TError,
        {data: OrganizerIdentityVerificationRequest},
        TContext
      > => {
      return useMutation(getPostApiV1UsersMeOrganizerIdentityVerificationsMutationOptions(options), queryClient);
    }
    /**
 * 서버에 등록된 본인인증 실명과 은행·계좌번호로 조회한 예금주명을 비교한다.
본인 실명이나 예금주명은 요청으로 받지 않으며, 일치할 때만 암호화하여 저장한다.
1원 송금 인증은 사용하지 않는다.

 * @summary 총대 정산 계좌 예금주 확인
 */
export type postApiV1UsersMeOrganizerAccountHolderVerificationResponse200 = {
  data: ApiResponseOrganizerAccountHolderVerification
  status: 200
}

export type postApiV1UsersMeOrganizerAccountHolderVerificationResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1UsersMeOrganizerAccountHolderVerificationResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type postApiV1UsersMeOrganizerAccountHolderVerificationResponse409 = {
  data: void
  status: 409
}

export type postApiV1UsersMeOrganizerAccountHolderVerificationResponse503 = {
  data: void
  status: 503
}

export type postApiV1UsersMeOrganizerAccountHolderVerificationResponseSuccess = (postApiV1UsersMeOrganizerAccountHolderVerificationResponse200) & {
  headers: Headers;
};
export type postApiV1UsersMeOrganizerAccountHolderVerificationResponseError = (postApiV1UsersMeOrganizerAccountHolderVerificationResponse400 | postApiV1UsersMeOrganizerAccountHolderVerificationResponse401 | postApiV1UsersMeOrganizerAccountHolderVerificationResponse409 | postApiV1UsersMeOrganizerAccountHolderVerificationResponse503) & {
  headers: Headers;
};

export type postApiV1UsersMeOrganizerAccountHolderVerificationResponse = (postApiV1UsersMeOrganizerAccountHolderVerificationResponseSuccess | postApiV1UsersMeOrganizerAccountHolderVerificationResponseError)

export const getPostApiV1UsersMeOrganizerAccountHolderVerificationUrl = () => {




  return `/api/v1/users/me/organizer/account-holder-verification`
}

export const postApiV1UsersMeOrganizerAccountHolderVerification = async (organizerAccountHolderVerificationRequest: OrganizerAccountHolderVerificationRequest, options?: RequestInit): Promise<postApiV1UsersMeOrganizerAccountHolderVerificationResponse> => {

  return customFetch<postApiV1UsersMeOrganizerAccountHolderVerificationResponse>(getPostApiV1UsersMeOrganizerAccountHolderVerificationUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      organizerAccountHolderVerificationRequest,)
  }
);}




export const getPostApiV1UsersMeOrganizerAccountHolderVerificationMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse | void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerAccountHolderVerification>>, TError,{data: OrganizerAccountHolderVerificationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerAccountHolderVerification>>, TError,{data: OrganizerAccountHolderVerificationRequest}, TContext> => {

const mutationKey = ['postApiV1UsersMeOrganizerAccountHolderVerification'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerAccountHolderVerification>>, {data: OrganizerAccountHolderVerificationRequest}> = (props) => {
          const {data} = props ?? {};

          return  postApiV1UsersMeOrganizerAccountHolderVerification(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PostApiV1UsersMeOrganizerAccountHolderVerificationMutationResult = NonNullable<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerAccountHolderVerification>>>
    export type PostApiV1UsersMeOrganizerAccountHolderVerificationMutationBody = OrganizerAccountHolderVerificationRequest
    export type PostApiV1UsersMeOrganizerAccountHolderVerificationMutationError = BadRequestResponse | UnauthorizedResponse | void

    /**
 * @summary 총대 정산 계좌 예금주 확인
 */
export const usePostApiV1UsersMeOrganizerAccountHolderVerification = <TError = BadRequestResponse | UnauthorizedResponse | void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof postApiV1UsersMeOrganizerAccountHolderVerification>>, TError,{data: OrganizerAccountHolderVerificationRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof postApiV1UsersMeOrganizerAccountHolderVerification>>,
        TError,
        {data: OrganizerAccountHolderVerificationRequest},
        TContext
      > => {
      return useMutation(getPostApiV1UsersMeOrganizerAccountHolderVerificationMutationOptions(options), queryClient);
    }
    /**
 * 총대 등록에 필요한 동의 3종을 각각 저장한다.
세 항목 모두 동의해야 총대 등록을 완료할 수 있다.

 * @summary 총대 필수 동의 저장
 */
export type putApiV1UsersMeOrganizerAgreementsResponse200 = {
  data: ApiResponseOrganizerRegistrationStatus
  status: 200
}

export type putApiV1UsersMeOrganizerAgreementsResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type putApiV1UsersMeOrganizerAgreementsResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type putApiV1UsersMeOrganizerAgreementsResponseSuccess = (putApiV1UsersMeOrganizerAgreementsResponse200) & {
  headers: Headers;
};
export type putApiV1UsersMeOrganizerAgreementsResponseError = (putApiV1UsersMeOrganizerAgreementsResponse400 | putApiV1UsersMeOrganizerAgreementsResponse401) & {
  headers: Headers;
};

export type putApiV1UsersMeOrganizerAgreementsResponse = (putApiV1UsersMeOrganizerAgreementsResponseSuccess | putApiV1UsersMeOrganizerAgreementsResponseError)

export const getPutApiV1UsersMeOrganizerAgreementsUrl = () => {




  return `/api/v1/users/me/organizer/agreements`
}

export const putApiV1UsersMeOrganizerAgreements = async (organizerAgreementsUpdateRequest: OrganizerAgreementsUpdateRequest, options?: RequestInit): Promise<putApiV1UsersMeOrganizerAgreementsResponse> => {

  return customFetch<putApiV1UsersMeOrganizerAgreementsResponse>(getPutApiV1UsersMeOrganizerAgreementsUrl(),
  {
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      organizerAgreementsUpdateRequest,)
  }
);}




export const getPutApiV1UsersMeOrganizerAgreementsMutationOptions = <TError = BadRequestResponse | UnauthorizedResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1UsersMeOrganizerAgreements>>, TError,{data: OrganizerAgreementsUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof putApiV1UsersMeOrganizerAgreements>>, TError,{data: OrganizerAgreementsUpdateRequest}, TContext> => {

const mutationKey = ['putApiV1UsersMeOrganizerAgreements'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof putApiV1UsersMeOrganizerAgreements>>, {data: OrganizerAgreementsUpdateRequest}> = (props) => {
          const {data} = props ?? {};

          return  putApiV1UsersMeOrganizerAgreements(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PutApiV1UsersMeOrganizerAgreementsMutationResult = NonNullable<Awaited<ReturnType<typeof putApiV1UsersMeOrganizerAgreements>>>
    export type PutApiV1UsersMeOrganizerAgreementsMutationBody = OrganizerAgreementsUpdateRequest
    export type PutApiV1UsersMeOrganizerAgreementsMutationError = BadRequestResponse | UnauthorizedResponse

    /**
 * @summary 총대 필수 동의 저장
 */
export const usePutApiV1UsersMeOrganizerAgreements = <TError = BadRequestResponse | UnauthorizedResponse,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof putApiV1UsersMeOrganizerAgreements>>, TError,{data: OrganizerAgreementsUpdateRequest}, TContext>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof putApiV1UsersMeOrganizerAgreements>>,
        TError,
        {data: OrganizerAgreementsUpdateRequest},
        TContext
      > => {
      return useMutation(getPutApiV1UsersMeOrganizerAgreementsMutationOptions(options), queryClient);
    }
    /**
 * 총대 등록 완료 여부, 현재 진행 방 수와 적용 중인 한도를 조회한다.
방당 최대 참여 인원에는 총대 본인이 포함된다.
실제 방 개설 시에는 서버가 등록 상태와 한도를 다시 검증한다.

 * @summary 총대 방 개설 한도 및 이력 조회
 */
export type getApiV1UsersMeOrganizerRoomOpeningPolicyResponse200 = {
  data: ApiResponseOrganizerRoomOpeningPolicy
  status: 200
}

export type getApiV1UsersMeOrganizerRoomOpeningPolicyResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1UsersMeOrganizerRoomOpeningPolicyResponseSuccess = (getApiV1UsersMeOrganizerRoomOpeningPolicyResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeOrganizerRoomOpeningPolicyResponseError = (getApiV1UsersMeOrganizerRoomOpeningPolicyResponse401) & {
  headers: Headers;
};

export type getApiV1UsersMeOrganizerRoomOpeningPolicyResponse = (getApiV1UsersMeOrganizerRoomOpeningPolicyResponseSuccess | getApiV1UsersMeOrganizerRoomOpeningPolicyResponseError)

export const getGetApiV1UsersMeOrganizerRoomOpeningPolicyUrl = () => {




  return `/api/v1/users/me/organizer/room-opening-policy`
}

export const getApiV1UsersMeOrganizerRoomOpeningPolicy = async ( options?: RequestInit): Promise<getApiV1UsersMeOrganizerRoomOpeningPolicyResponse> => {

  return customFetch<getApiV1UsersMeOrganizerRoomOpeningPolicyResponse>(getGetApiV1UsersMeOrganizerRoomOpeningPolicyUrl(),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1UsersMeOrganizerRoomOpeningPolicyQueryKey = () => {
    return [
    `/api/v1/users/me/organizer/room-opening-policy`
    ] as const;
    }


export const getGetApiV1UsersMeOrganizerRoomOpeningPolicyQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError = UnauthorizedResponse>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1UsersMeOrganizerRoomOpeningPolicyQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>> = ({ signal }) => getApiV1UsersMeOrganizerRoomOpeningPolicy({ signal, ...requestOptions });





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1UsersMeOrganizerRoomOpeningPolicyQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>>
export type GetApiV1UsersMeOrganizerRoomOpeningPolicyQueryError = UnauthorizedResponse


export function useGetApiV1UsersMeOrganizerRoomOpeningPolicy<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError = UnauthorizedResponse>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeOrganizerRoomOpeningPolicy<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>,
          TError,
          Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1UsersMeOrganizerRoomOpeningPolicy<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 총대 방 개설 한도 및 이력 조회
 */

export function useGetApiV1UsersMeOrganizerRoomOpeningPolicy<TData = Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError = UnauthorizedResponse>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1UsersMeOrganizerRoomOpeningPolicy>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1UsersMeOrganizerRoomOpeningPolicyQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






/**
 * @summary 총대 거래 이력 조회
 */
export type getApiV1OrganizersOrganizerIdTransactionHistoryResponse200 = {
  data: ApiResponseOrganizerTransactionHistoryPage
  status: 200
}

export type getApiV1OrganizersOrganizerIdTransactionHistoryResponseSuccess = (getApiV1OrganizersOrganizerIdTransactionHistoryResponse200) & {
  headers: Headers;
};
;

export type getApiV1OrganizersOrganizerIdTransactionHistoryResponse = (getApiV1OrganizersOrganizerIdTransactionHistoryResponseSuccess)

export const getGetApiV1OrganizersOrganizerIdTransactionHistoryUrl = (organizerId: number,
    params?: GetApiV1OrganizersOrganizerIdTransactionHistoryParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/organizers/${organizerId}/transaction-history?${stringifiedParams}` : `/api/v1/organizers/${organizerId}/transaction-history`
}

export const getApiV1OrganizersOrganizerIdTransactionHistory = async (organizerId: number,
    params?: GetApiV1OrganizersOrganizerIdTransactionHistoryParams, options?: RequestInit): Promise<getApiV1OrganizersOrganizerIdTransactionHistoryResponse> => {

  return customFetch<getApiV1OrganizersOrganizerIdTransactionHistoryResponse>(getGetApiV1OrganizersOrganizerIdTransactionHistoryUrl(organizerId,params),
  {
    ...options,
    method: 'GET'


  }
);}





export const getGetApiV1OrganizersOrganizerIdTransactionHistoryQueryKey = (organizerId: number,
    params?: GetApiV1OrganizersOrganizerIdTransactionHistoryParams,) => {
    return [
    `/api/v1/organizers/${organizerId}/transaction-history`, ...(params ? [params] : [])
    ] as const;
    }


export const getGetApiV1OrganizersOrganizerIdTransactionHistoryQueryOptions = <TData = Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError = unknown>(organizerId: number,
    params?: GetApiV1OrganizersOrganizerIdTransactionHistoryParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getGetApiV1OrganizersOrganizerIdTransactionHistoryQueryKey(organizerId,params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>> = ({ signal }) => getApiV1OrganizersOrganizerIdTransactionHistory(organizerId,params, { signal, ...requestOptions });





   return  { queryKey, queryFn, enabled: !!(organizerId), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type GetApiV1OrganizersOrganizerIdTransactionHistoryQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>>
export type GetApiV1OrganizersOrganizerIdTransactionHistoryQueryError = unknown


export function useGetApiV1OrganizersOrganizerIdTransactionHistory<TData = Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError = unknown>(
 organizerId: number,
    params: undefined |  GetApiV1OrganizersOrganizerIdTransactionHistoryParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>,
          TError,
          Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1OrganizersOrganizerIdTransactionHistory<TData = Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError = unknown>(
 organizerId: number,
    params?: GetApiV1OrganizersOrganizerIdTransactionHistoryParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>,
          TError,
          Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>
        > , 'initialData'
      >, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useGetApiV1OrganizersOrganizerIdTransactionHistory<TData = Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError = unknown>(
 organizerId: number,
    params?: GetApiV1OrganizersOrganizerIdTransactionHistoryParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
/**
 * @summary 총대 거래 이력 조회
 */

export function useGetApiV1OrganizersOrganizerIdTransactionHistory<TData = Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError = unknown>(
 organizerId: number,
    params?: GetApiV1OrganizersOrganizerIdTransactionHistoryParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1OrganizersOrganizerIdTransactionHistory>>, TError, TData>>, request?: SecondParameter<typeof customFetch>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getGetApiV1OrganizersOrganizerIdTransactionHistoryQueryOptions(organizerId,params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return { ...query, queryKey: queryOptions.queryKey };
}






