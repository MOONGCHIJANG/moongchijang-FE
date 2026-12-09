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

import {
  TogetherBuyConfirmationStatus,
  TogetherBuyParticipantRole,
  TogetherBuyParticipationStatus
} from '../api.schemas';
import type {
  ApiResponseCancelParticipation,
  ApiResponseEmpty,
  ApiResponsePortOneWebhook,
  ApiResponseTogetherBuyParticipation,
  ApiResponseTogetherBuyReceipt
} from '../api.schemas';


export const getPostApiV1PaymentsPortoneWebhookResponseMock = (overrideResponse: Partial<Extract<ApiResponsePortOneWebhook, object>> = {}): ApiResponsePortOneWebhook => ({success: faker.datatype.boolean(), data: {received: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPostApiV1ParticipationsParticipationIdCancelResponseMock = (overrideResponse: Partial<Extract<ApiResponseCancelParticipation, object>> = {}): ApiResponseCancelParticipation => ({success: faker.datatype.boolean(), data: {participationId: faker.number.int(), status: faker.helpers.arrayElement(['REFUNDED'] as const), cancelledAt: faker.date.past().toISOString().slice(0, 19) + 'Z', refundedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getPutApiV1GroupBuysGroupBuyIdParticipationResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyParticipation, object>> = {}): ApiResponseTogetherBuyParticipation => ({success: faker.datatype.boolean(), data: {participationId: faker.number.int(), userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), role: faker.helpers.arrayElement(Object.values(TogetherBuyParticipantRole)), status: faker.helpers.arrayElement(Object.values(TogetherBuyParticipationStatus)), quantity: faker.number.int({min: 1}), productAmount: faker.number.int(), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), quantityAdjusted: faker.datatype.boolean(), minimumQuantityMet: faker.helpers.arrayElement([faker.datatype.boolean(), undefined])}, error: {}, ...overrideResponse})

export const getDeleteApiV1GroupBuysGroupBuyIdParticipationResponseMock = (overrideResponse: Partial<Extract<ApiResponseEmpty, object>> = {}): ApiResponseEmpty => ({success: faker.datatype.boolean(), data: {}, error: {}, ...overrideResponse})

export const getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyParticipation, object>> = {}): ApiResponseTogetherBuyParticipation => ({success: faker.datatype.boolean(), data: {participationId: faker.number.int(), userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), role: faker.helpers.arrayElement(Object.values(TogetherBuyParticipantRole)), status: faker.helpers.arrayElement(Object.values(TogetherBuyParticipationStatus)), quantity: faker.number.int({min: 1}), productAmount: faker.number.int(), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), quantityAdjusted: faker.datatype.boolean(), minimumQuantityMet: faker.helpers.arrayElement([faker.datatype.boolean(), undefined])}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdReceiptResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyReceipt, object>> = {}): ApiResponseTogetherBuyReceipt => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), participationId: faker.number.int(), receivedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})


export const getPostApiV1PaymentsPortoneWebhookMockHandler = (overrideResponse?: ApiResponsePortOneWebhook | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponsePortOneWebhook> | ApiResponsePortOneWebhook), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/payments/portone/webhook', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1PaymentsPortoneWebhookResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1ParticipationsParticipationIdCancelMockHandler = (overrideResponse?: ApiResponseCancelParticipation | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseCancelParticipation> | ApiResponseCancelParticipation), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/participations/:participationId/cancel', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1ParticipationsParticipationIdCancelResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPutApiV1GroupBuysGroupBuyIdParticipationMockHandler = (overrideResponse?: ApiResponseTogetherBuyParticipation | ((info: Parameters<Parameters<typeof http.put>[1]>[0]) => Promise<ApiResponseTogetherBuyParticipation> | ApiResponseTogetherBuyParticipation), options?: RequestHandlerOptions) => {
  return http.put('*/api/v1/group-buys/:groupBuyId/participation', async (info: Parameters<Parameters<typeof http.put>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPutApiV1GroupBuysGroupBuyIdParticipationResponseMock(),
      { status: 200
      })
  }, options)
}

export const getDeleteApiV1GroupBuysGroupBuyIdParticipationMockHandler = (overrideResponse?: ApiResponseEmpty | ((info: Parameters<Parameters<typeof http.delete>[1]>[0]) => Promise<ApiResponseEmpty> | ApiResponseEmpty), options?: RequestHandlerOptions) => {
  return http.delete('*/api/v1/group-buys/:groupBuyId/participation', async (info: Parameters<Parameters<typeof http.delete>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getDeleteApiV1GroupBuysGroupBuyIdParticipationResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationMockHandler = (overrideResponse?: ApiResponseTogetherBuyParticipation | ((info: Parameters<Parameters<typeof http.put>[1]>[0]) => Promise<ApiResponseTogetherBuyParticipation> | ApiResponseTogetherBuyParticipation), options?: RequestHandlerOptions) => {
  return http.put('*/api/v1/group-buys/:groupBuyId/participation/confirmation', async (info: Parameters<Parameters<typeof http.put>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdReceiptMockHandler = (overrideResponse?: ApiResponseTogetherBuyReceipt | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuyReceipt> | ApiResponseTogetherBuyReceipt), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/receipt', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdReceiptResponseMock(),
      { status: 200
      })
  }, options)
}
export const getParticipationMock = () => [
  getPostApiV1PaymentsPortoneWebhookMockHandler(),
  getPostApiV1ParticipationsParticipationIdCancelMockHandler(),
  getPutApiV1GroupBuysGroupBuyIdParticipationMockHandler(),
  getDeleteApiV1GroupBuysGroupBuyIdParticipationMockHandler(),
  getPutApiV1GroupBuysGroupBuyIdParticipationConfirmationMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdReceiptMockHandler()
]
