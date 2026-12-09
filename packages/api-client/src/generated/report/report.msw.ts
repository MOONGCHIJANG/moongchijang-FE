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
  TogetherBuyReportStatus,
  TogetherBuyReportType
} from '../api.schemas';
import type {
  ApiResponseTogetherBuyReportGuidance,
  ApiResponseTogetherBuyReportReceipt
} from '../api.schemas';


export const getPostApiV1CsTicketsReportsResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyReportReceipt, object>> = {}): ApiResponseTogetherBuyReportReceipt => ({success: faker.datatype.boolean(), data: {ticketId: faker.number.int(), ticketNumber: faker.string.alpha({length: {min: 10, max: 20}}), type: faker.helpers.arrayElement(Object.values(TogetherBuyReportType)), status: faker.helpers.arrayElement(Object.values(TogetherBuyReportStatus)), createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getGetApiV1CsTicketsReportGuidanceResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyReportGuidance, object>> = {}): ApiResponseTogetherBuyReportGuidance => ({success: faker.datatype.boolean(), data: {platformPolicy: faker.string.alpha({length: {min: 10, max: 20}}), cyberCrimeReportUrl: faker.internet.url()}, error: {}, ...overrideResponse})


export const getPostApiV1CsTicketsReportsMockHandler = (overrideResponse?: ApiResponseTogetherBuyReportReceipt | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuyReportReceipt> | ApiResponseTogetherBuyReportReceipt), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/cs-tickets/reports', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1CsTicketsReportsResponseMock(),
      { status: 201
      })
  }, options)
}

export const getGetApiV1CsTicketsReportGuidanceMockHandler = (overrideResponse?: ApiResponseTogetherBuyReportGuidance | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyReportGuidance> | ApiResponseTogetherBuyReportGuidance), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/cs-tickets/report-guidance', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1CsTicketsReportGuidanceResponseMock(),
      { status: 200
      })
  }, options)
}
export const getReportMock = () => [
  getPostApiV1CsTicketsReportsMockHandler(),
  getGetApiV1CsTicketsReportGuidanceMockHandler()
]
