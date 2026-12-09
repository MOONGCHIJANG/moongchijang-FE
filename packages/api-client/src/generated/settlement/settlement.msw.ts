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
  TogetherBuySettlementStatus,
  TogetherBuyTransferStatus
} from '../api.schemas';
import type {
  ApiResponseTogetherBuySettlement,
  ApiResponseTogetherBuySettlementTransfer
} from '../api.schemas';


export const getPutApiV1GroupBuysGroupBuyIdSettlementAccountResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuySettlement, object>> = {}): ApiResponseTogetherBuySettlement => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(Object.values(TogetherBuySettlementStatus)), settlementDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', accountVisible: faker.datatype.boolean(), account: faker.helpers.arrayElement([{...{bankCode: faker.string.alpha({length: {min: 10, max: 20}}), bankName: faker.string.alpha({length: {min: 10, max: 20}}), accountHolder: faker.string.alpha({length: {min: 10, max: 20}}), accountNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), accountNumberMasked: faker.string.alpha({length: {min: 10, max: 20}}), visibleToCurrentUser: faker.datatype.boolean()},}, null]), totalExpectedAmount: faker.number.int({min: 0}), totalSubmittedAmount: faker.number.int({min: 0}), totalConfirmedAmount: faker.number.int({min: 0}), myTransfer: faker.helpers.arrayElement([{...{transferId: faker.number.int(), participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), expectedAmount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(Object.values(TogetherBuyTransferStatus)), depositorName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), submittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), confirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reminderCount: faker.number.int({min: 0, max: 3}), nextReminderAvailableAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])},}, null]), transfers: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({transferId: faker.number.int(), participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), expectedAmount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(Object.values(TogetherBuyTransferStatus)), depositorName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), submittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), confirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reminderCount: faker.number.int({min: 0, max: 3}), nextReminderAvailableAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}))}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdSettlementResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuySettlement, object>> = {}): ApiResponseTogetherBuySettlement => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(Object.values(TogetherBuySettlementStatus)), settlementDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', accountVisible: faker.datatype.boolean(), account: faker.helpers.arrayElement([{...{bankCode: faker.string.alpha({length: {min: 10, max: 20}}), bankName: faker.string.alpha({length: {min: 10, max: 20}}), accountHolder: faker.string.alpha({length: {min: 10, max: 20}}), accountNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), accountNumberMasked: faker.string.alpha({length: {min: 10, max: 20}}), visibleToCurrentUser: faker.datatype.boolean()},}, null]), totalExpectedAmount: faker.number.int({min: 0}), totalSubmittedAmount: faker.number.int({min: 0}), totalConfirmedAmount: faker.number.int({min: 0}), myTransfer: faker.helpers.arrayElement([{...{transferId: faker.number.int(), participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), expectedAmount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(Object.values(TogetherBuyTransferStatus)), depositorName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), submittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), confirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reminderCount: faker.number.int({min: 0, max: 3}), nextReminderAvailableAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])},}, null]), transfers: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({transferId: faker.number.int(), participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), expectedAmount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(Object.values(TogetherBuyTransferStatus)), depositorName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), submittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), confirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reminderCount: faker.number.int({min: 0, max: 3}), nextReminderAvailableAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}))}, error: {}, ...overrideResponse})

export const getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuySettlementTransfer, object>> = {}): ApiResponseTogetherBuySettlementTransfer => ({success: faker.datatype.boolean(), data: {transferId: faker.number.int(), participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), expectedAmount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(Object.values(TogetherBuyTransferStatus)), depositorName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), submittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), confirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reminderCount: faker.number.int({min: 0, max: 3}), nextReminderAvailableAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})

export const getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuySettlementTransfer, object>> = {}): ApiResponseTogetherBuySettlementTransfer => ({success: faker.datatype.boolean(), data: {transferId: faker.number.int(), participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), expectedAmount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(Object.values(TogetherBuyTransferStatus)), depositorName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), submittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), confirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reminderCount: faker.number.int({min: 0, max: 3}), nextReminderAvailableAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuySettlementTransfer, object>> = {}): ApiResponseTogetherBuySettlementTransfer => ({success: faker.datatype.boolean(), data: {transferId: faker.number.int(), participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), expectedAmount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(Object.values(TogetherBuyTransferStatus)), depositorName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), submittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), confirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reminderCount: faker.number.int({min: 0, max: 3}), nextReminderAvailableAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})


export const getPutApiV1GroupBuysGroupBuyIdSettlementAccountMockHandler = (overrideResponse?: ApiResponseTogetherBuySettlement | ((info: Parameters<Parameters<typeof http.put>[1]>[0]) => Promise<ApiResponseTogetherBuySettlement> | ApiResponseTogetherBuySettlement), options?: RequestHandlerOptions) => {
  return http.put('*/api/v1/group-buys/:groupBuyId/settlement/account', async (info: Parameters<Parameters<typeof http.put>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPutApiV1GroupBuysGroupBuyIdSettlementAccountResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdSettlementMockHandler = (overrideResponse?: ApiResponseTogetherBuySettlement | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuySettlement> | ApiResponseTogetherBuySettlement), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/settlement', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdSettlementResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeMockHandler = (overrideResponse?: ApiResponseTogetherBuySettlementTransfer | ((info: Parameters<Parameters<typeof http.put>[1]>[0]) => Promise<ApiResponseTogetherBuySettlementTransfer> | ApiResponseTogetherBuySettlementTransfer), options?: RequestHandlerOptions) => {
  return http.put('*/api/v1/group-buys/:groupBuyId/settlement/transfers/me', async (info: Parameters<Parameters<typeof http.put>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdMockHandler = (overrideResponse?: ApiResponseTogetherBuySettlementTransfer | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseTogetherBuySettlementTransfer> | ApiResponseTogetherBuySettlementTransfer), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/group-buys/:groupBuyId/settlement/transfers/:transferId', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersMockHandler = (overrideResponse?: ApiResponseTogetherBuySettlementTransfer | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuySettlementTransfer> | ApiResponseTogetherBuySettlementTransfer), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/settlement/transfers/:transferId/reminders', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseMock(),
      { status: 200
      })
  }, options)
}
export const getSettlementMock = () => [
  getPutApiV1GroupBuysGroupBuyIdSettlementAccountMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdSettlementMockHandler(),
  getPutApiV1GroupBuysGroupBuyIdSettlementTransfersMeMockHandler(),
  getPatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersMockHandler()
]
