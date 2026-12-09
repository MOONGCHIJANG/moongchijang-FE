/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import {
  faker
} from '@faker-js/faker';

import {
  HttpResponse,
  http
} from 'msw';
import type {
  RequestHandlerOptions
} from 'msw';

import type {
  ApiResponseOrganizerAccountHolderVerification,
  ApiResponseOrganizerIdentityVerification,
  ApiResponseOrganizerRegistrationStatus,
  ApiResponseOrganizerRoomOpeningPolicy,
  ApiResponseOrganizerTransactionHistoryPage
} from '../api.schemas';


export const getGetApiV1UsersMeOrganizerRegistrationResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerRegistrationStatus, object>> = {}): ApiResponseOrganizerRegistrationStatus => ({success: faker.datatype.boolean(), data: {identityVerified: faker.datatype.boolean(), accountHolderVerified: faker.datatype.boolean(), personalUseAgreed: faker.datatype.boolean(), noAdditionalFeeAgreed: faker.datatype.boolean(), settlementAccountDisclosureAgreed: faker.datatype.boolean(), canOpenTogetherRoom: faker.datatype.boolean(), settlementAccount: faker.helpers.arrayElement([faker.helpers.arrayElement([{bankCode: faker.string.alpha({length: {min: 10, max: 20}}), maskedAccountNumber: faker.string.alpha({length: {min: 10, max: 20}}), maskedAccountHolderName: faker.string.alpha({length: {min: 10, max: 20}}), verifiedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'},null,]), undefined])}, error: {}, ...overrideResponse})

export const getPostApiV1UsersMeOrganizerIdentityVerificationsResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerIdentityVerification, object>> = {}): ApiResponseOrganizerIdentityVerification => ({success: faker.datatype.boolean(), data: {verified: faker.datatype.boolean(), verifiedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getPostApiV1UsersMeOrganizerAccountHolderVerificationResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerAccountHolderVerification, object>> = {}): ApiResponseOrganizerAccountHolderVerification => ({success: faker.datatype.boolean(), data: {matched: faker.datatype.boolean(), settlementAccount: faker.helpers.arrayElement([faker.helpers.arrayElement([{bankCode: faker.string.alpha({length: {min: 10, max: 20}}), maskedAccountNumber: faker.string.alpha({length: {min: 10, max: 20}}), maskedAccountHolderName: faker.string.alpha({length: {min: 10, max: 20}}), verifiedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'},null,]), undefined])}, error: {}, ...overrideResponse})

export const getPutApiV1UsersMeOrganizerAgreementsResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerRegistrationStatus, object>> = {}): ApiResponseOrganizerRegistrationStatus => ({success: faker.datatype.boolean(), data: {identityVerified: faker.datatype.boolean(), accountHolderVerified: faker.datatype.boolean(), personalUseAgreed: faker.datatype.boolean(), noAdditionalFeeAgreed: faker.datatype.boolean(), settlementAccountDisclosureAgreed: faker.datatype.boolean(), canOpenTogetherRoom: faker.datatype.boolean(), settlementAccount: faker.helpers.arrayElement([faker.helpers.arrayElement([{bankCode: faker.string.alpha({length: {min: 10, max: 20}}), maskedAccountNumber: faker.string.alpha({length: {min: 10, max: 20}}), maskedAccountHolderName: faker.string.alpha({length: {min: 10, max: 20}}), verifiedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'},null,]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1UsersMeOrganizerRoomOpeningPolicyResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerRoomOpeningPolicy, object>> = {}): ApiResponseOrganizerRoomOpeningPolicy => ({success: faker.datatype.boolean(), data: {activeRoomCount: faker.number.int(), maxConcurrentRooms: faker.number.int(), availableRoomSlots: faker.number.int(), maxRoomAmount: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), maxParticipants: faker.number.int(), completedRoomCount: faker.number.int(), isNewOrganizer: faker.datatype.boolean(), roomOpeningAllowed: faker.datatype.boolean(), blockedReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['REGISTRATION_INCOMPLETE','ACTIVE_ROOM_LIMIT_EXCEEDED'] as const), null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1OrganizersOrganizerIdTransactionHistoryResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerTransactionHistoryPage, object>> = {}): ApiResponseOrganizerTransactionHistoryPage => ({success: faker.datatype.boolean(), data: {summary: {organizerUserId: faker.number.int(), completedCount: faker.number.int(), unfulfilledCount: faker.number.int()}, content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), outcome: faker.helpers.arrayElement(['COMPLETED','UNFULFILLED'] as const), occurredAt: faker.date.past().toISOString().slice(0, 19) + 'Z'})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})


export const getGetApiV1UsersMeOrganizerRegistrationMockHandler = (overrideResponse?: ApiResponseOrganizerRegistrationStatus | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseOrganizerRegistrationStatus> | ApiResponseOrganizerRegistrationStatus), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/organizer/registration', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeOrganizerRegistrationResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1UsersMeOrganizerIdentityVerificationsMockHandler = (overrideResponse?: ApiResponseOrganizerIdentityVerification | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseOrganizerIdentityVerification> | ApiResponseOrganizerIdentityVerification), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/users/me/organizer/identity-verifications', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1UsersMeOrganizerIdentityVerificationsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1UsersMeOrganizerAccountHolderVerificationMockHandler = (overrideResponse?: ApiResponseOrganizerAccountHolderVerification | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseOrganizerAccountHolderVerification> | ApiResponseOrganizerAccountHolderVerification), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/users/me/organizer/account-holder-verification', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1UsersMeOrganizerAccountHolderVerificationResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPutApiV1UsersMeOrganizerAgreementsMockHandler = (overrideResponse?: ApiResponseOrganizerRegistrationStatus | ((info: Parameters<Parameters<typeof http.put>[1]>[0]) => Promise<ApiResponseOrganizerRegistrationStatus> | ApiResponseOrganizerRegistrationStatus), options?: RequestHandlerOptions) => {
  return http.put('*/api/v1/users/me/organizer/agreements', async (info: Parameters<Parameters<typeof http.put>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPutApiV1UsersMeOrganizerAgreementsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeOrganizerRoomOpeningPolicyMockHandler = (overrideResponse?: ApiResponseOrganizerRoomOpeningPolicy | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseOrganizerRoomOpeningPolicy> | ApiResponseOrganizerRoomOpeningPolicy), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/organizer/room-opening-policy', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeOrganizerRoomOpeningPolicyResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1OrganizersOrganizerIdTransactionHistoryMockHandler = (overrideResponse?: ApiResponseOrganizerTransactionHistoryPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseOrganizerTransactionHistoryPage> | ApiResponseOrganizerTransactionHistoryPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/organizers/:organizerId/transaction-history', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1OrganizersOrganizerIdTransactionHistoryResponseMock(),
      { status: 200
      })
  }, options)
}
export const getOrganizerMock = () => [
  getGetApiV1UsersMeOrganizerRegistrationMockHandler(),
  getPostApiV1UsersMeOrganizerIdentityVerificationsMockHandler(),
  getPostApiV1UsersMeOrganizerAccountHolderVerificationMockHandler(),
  getPutApiV1UsersMeOrganizerAgreementsMockHandler(),
  getGetApiV1UsersMeOrganizerRoomOpeningPolicyMockHandler(),
  getGetApiV1OrganizersOrganizerIdTransactionHistoryMockHandler()
]
