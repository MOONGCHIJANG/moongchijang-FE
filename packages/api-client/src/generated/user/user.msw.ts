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
  ApiResponseTransactionRestrictionPage
} from '../api.schemas';


export const getGetApiV1UsersMeTransactionRestrictionsResponseMock = (overrideResponse: Partial<Extract<ApiResponseTransactionRestrictionPage, object>> = {}): ApiResponseTransactionRestrictionPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({id: faker.number.int(), userId: faker.number.int(), nickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), restrictionType: faker.helpers.arrayElement(['PARTICIPATION','ROOM_OPENING'] as const), reason: faker.helpers.arrayElement(['UNPAID_THRESHOLD','DUPLICATE_SETTLEMENT_ACCOUNT','RAPID_ROOM_CREATION'] as const), status: faker.helpers.arrayElement(['ACTIVE','RELEASED'] as const), triggeredAt: faker.date.past().toISOString().slice(0, 19) + 'Z', releasedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), releaseReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})


export const getGetApiV1UsersMeTransactionRestrictionsMockHandler = (overrideResponse?: ApiResponseTransactionRestrictionPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTransactionRestrictionPage> | ApiResponseTransactionRestrictionPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/transaction-restrictions', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeTransactionRestrictionsResponseMock(),
      { status: 200
      })
  }, options)
}
export const getUserMock = () => [
  getGetApiV1UsersMeTransactionRestrictionsMockHandler()
]
