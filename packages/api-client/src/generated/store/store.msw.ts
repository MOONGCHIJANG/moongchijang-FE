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
  ApiResponseStorePickupAvailability,
  ApiResponseStorePickupPolicy
} from '../api.schemas';


export const getGetApiV1StoresStoreIdPickupAvailabilityResponseMock = (overrideResponse: Partial<Extract<ApiResponseStorePickupAvailability, object>> = {}): ApiResponseStorePickupAvailability => ({success: faker.datatype.boolean(), data: {storeId: faker.number.int(), preparationDays: faker.number.int({min: 0}), maxAdvanceDays: faker.number.int({min: 1}), dates: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({date: faker.date.past().toISOString().slice(0, 10), selectable: faker.datatype.boolean(), unavailableReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['PAST_DATE','PREPARATION_PERIOD','MAX_LEAD_DAYS','REGULAR_HOLIDAY','TEMPORARY_HOLIDAY','NO_ACTIVE_SLOT','FULL'] as const), null]), undefined]), paymentDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), null]), sameDayPaymentWarning: faker.datatype.boolean(), slots: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({startTime: faker.string.alpha({length: {min: 10, max: 20}}), endTime: faker.string.alpha({length: {min: 10, max: 20}}), selectable: faker.datatype.boolean(), unavailableReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['STORE_CLOSED','FULL','INACTIVE'] as const), null]), undefined]), remainingQuantity: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int({min: 0}), null]), undefined])}))}))}, error: {}, ...overrideResponse})

export const getGetApiV1StoresStoreIdPickupPolicyResponseMock = (overrideResponse: Partial<Extract<ApiResponseStorePickupPolicy, object>> = {}): ApiResponseStorePickupPolicy => ({success: faker.datatype.boolean(), data: {storeId: faker.number.int(), preparationDays: faker.number.int({min: 0}), maxAdvanceDays: faker.number.int({min: 1}), businessHours: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({dayOfWeek: faker.number.int({min: 1, max: 7}), isClosed: faker.datatype.boolean(), openTime: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), closeTime: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])})), holidays: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({date: faker.date.past().toISOString().slice(0, 10), reason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 100}}), null]), undefined]), source: faker.helpers.arrayElement(['NAVER','ADMIN','OWNER'] as const)})), timeSlots: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({dayOfWeek: faker.number.int({min: 1, max: 7}), startTime: faker.string.alpha({length: {min: 10, max: 20}}), endTime: faker.string.alpha({length: {min: 10, max: 20}}), active: faker.datatype.boolean(), slotCapacity: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int({min: 1}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getPatchApiV1StoresStoreIdPickupPolicyResponseMock = (overrideResponse: Partial<Extract<ApiResponseStorePickupPolicy, object>> = {}): ApiResponseStorePickupPolicy => ({success: faker.datatype.boolean(), data: {storeId: faker.number.int(), preparationDays: faker.number.int({min: 0}), maxAdvanceDays: faker.number.int({min: 1}), businessHours: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({dayOfWeek: faker.number.int({min: 1, max: 7}), isClosed: faker.datatype.boolean(), openTime: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), closeTime: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])})), holidays: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({date: faker.date.past().toISOString().slice(0, 10), reason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 100}}), null]), undefined]), source: faker.helpers.arrayElement(['NAVER','ADMIN','OWNER'] as const)})), timeSlots: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({dayOfWeek: faker.number.int({min: 1, max: 7}), startTime: faker.string.alpha({length: {min: 10, max: 20}}), endTime: faker.string.alpha({length: {min: 10, max: 20}}), active: faker.datatype.boolean(), slotCapacity: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int({min: 1}), null]), undefined])}))}, error: {}, ...overrideResponse})


export const getGetApiV1StoresStoreIdPickupAvailabilityMockHandler = (overrideResponse?: ApiResponseStorePickupAvailability | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseStorePickupAvailability> | ApiResponseStorePickupAvailability), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/stores/:storeId/pickup-availability', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1StoresStoreIdPickupAvailabilityResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1StoresStoreIdPickupPolicyMockHandler = (overrideResponse?: ApiResponseStorePickupPolicy | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseStorePickupPolicy> | ApiResponseStorePickupPolicy), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/stores/:storeId/pickup-policy', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1StoresStoreIdPickupPolicyResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1StoresStoreIdPickupPolicyMockHandler = (overrideResponse?: ApiResponseStorePickupPolicy | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseStorePickupPolicy> | ApiResponseStorePickupPolicy), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/stores/:storeId/pickup-policy', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1StoresStoreIdPickupPolicyResponseMock(),
      { status: 200
      })
  }, options)
}
export const getStoreMock = () => [
  getGetApiV1StoresStoreIdPickupAvailabilityMockHandler(),
  getGetApiV1StoresStoreIdPickupPolicyMockHandler(),
  getPatchApiV1StoresStoreIdPickupPolicyMockHandler()
]
