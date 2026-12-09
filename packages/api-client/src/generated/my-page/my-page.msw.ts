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
  TogetherBuyMyPageSegment,
  TogetherBuyReportStatus,
  TogetherBuyReportType,
  TogetherBuyRoomStatus
} from '../api.schemas';
import type {
  ApiResponseInProgressParticipationPage,
  ApiResponseMypageGroupBuyRequestList,
  ApiResponseMypageParticipationList,
  ApiResponseOrganizerRefundPage,
  ApiResponsePickupWaitingParticipationPage,
  ApiResponseRefundList,
  ApiResponseTabCounts,
  ApiResponseTogetherBuyMyPage,
  ApiResponseTogetherBuyMyPageSummary,
  ApiResponseTogetherBuyReportPage
} from '../api.schemas';


export const getGetApiV1UsersMeParticipationsResponseMock = (overrideResponse: Partial<Extract<ApiResponseMypageParticipationList, object>> = {}): ApiResponseMypageParticipationList => ({success: faker.datatype.boolean(), data: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({participationId: faker.number.int(), groupBuyId: faker.number.int(), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), productName: faker.string.alpha({length: {min: 10, max: 20}}), participationStatus: faker.helpers.arrayElement(['PENDING','PAID_WAITING_GOAL','CONFIRMED','CANCELLED','REFUND_PENDING','REFUNDED'] as const), achievementRate: faker.number.int({min: 0, max: 100}), achievementStatus: faker.helpers.arrayElement(['BEFORE_ACHIEVED','ACHIEVED'] as const), displayStatus: faker.helpers.arrayElement(['PICKED_UP','PAID_WAITING_GOAL','CONFIRMED','REFUND_PENDING','REFUNDED','PENDING','CANCELLED'] as const), storeName: faker.string.alpha({length: {min: 10, max: 20}}), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), paymentAmount: faker.number.int(), paidAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), null]), paymentMethod: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), quantity: faker.number.int(), pickupStatus: faker.helpers.arrayElement(['NOT_READY','READY','PICKED_UP','NO_SHOW'] as const), dDay: faker.number.int(), canCancel: faker.datatype.boolean(), canViewPickup: faker.datatype.boolean(), canViewQr: faker.datatype.boolean(), qrAvailability: faker.helpers.arrayElement(['UNAVAILABLE','LOCKED','AVAILABLE','PICKED_UP'] as const)})), error: {}, ...overrideResponse})

export const getGetApiV1UsersMeParticipationsInProgressResponseMock = (overrideResponse: Partial<Extract<ApiResponseInProgressParticipationPage, object>> = {}): ApiResponseInProgressParticipationPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({participationId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), pickupAt: faker.date.past().toISOString().slice(0, 19) + 'Z', paidAmount: faker.number.int(), quantity: faker.number.int(), achievementRate: faker.number.int(), dDay: faker.number.int(), participatedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'})), totalElements: faker.number.int(), totalPages: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1UsersMeParticipationsPickupWaitingResponseMock = (overrideResponse: Partial<Extract<ApiResponsePickupWaitingParticipationPage, object>> = {}): ApiResponsePickupWaitingParticipationPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({participationId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), pickupAt: faker.date.past().toISOString().slice(0, 19) + 'Z', paidAmount: faker.number.int(), quantity: faker.number.int(), isClosed: faker.datatype.boolean(), participatedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'})), totalElements: faker.number.int(), totalPages: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1UsersMeGroupBuyRequestsResponseMock = (overrideResponse: Partial<Extract<ApiResponseMypageGroupBuyRequestList, object>> = {}): ApiResponseMypageGroupBuyRequestList => ({success: faker.datatype.boolean(), data: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({productName: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.helpers.arrayElement(['REQUEST_RECEIVED','IN_REVIEW','STORE_CONFIRMING','COMPLETED','UNAVAILABLE'] as const), storeName: faker.string.alpha({length: {min: 10, max: 20}}), requestId: faker.number.int()})), error: {}, ...overrideResponse})

export const getGetApiV1UsersMeTabsCountsResponseMock = (overrideResponse: Partial<Extract<ApiResponseTabCounts, object>> = {}): ApiResponseTabCounts => ({success: faker.datatype.boolean(), data: {inProgressCount: faker.number.int(), pickupWaitingCount: faker.number.int(), pickupCompletedCount: faker.number.int(), cancelledOrRefundedCount: faker.number.int(), requestCount: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1MypageSummaryResponseMock = (overrideResponse: Partial<Extract<ApiResponseTabCounts, object>> = {}): ApiResponseTabCounts => ({success: faker.datatype.boolean(), data: {inProgressCount: faker.number.int(), pickupWaitingCount: faker.number.int(), pickupCompletedCount: faker.number.int(), cancelledOrRefundedCount: faker.number.int(), requestCount: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1MypageRefundsResponseMock = (overrideResponse: Partial<Extract<ApiResponseRefundList, object>> = {}): ApiResponseRefundList => ({success: faker.datatype.boolean(), data: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({participationId: faker.number.int(), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), pickupDate: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 10), null]), null]), pickupTimeStart: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), pickupTimeEnd: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), paymentAmount: faker.number.int(), quantity: faker.number.int(), refundStatus: faker.helpers.arrayElement(['PENDING','COMPLETED'] as const), cancelReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['TIME_UNAVAILABLE','NO_LONGER_WANTED','PREFER_DIRECT_VISIT','BOUGHT_ELSEWHERE','OTHER'] as const), null]), null]), cancelReasonDetail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), paidAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), null]), paymentMethod: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), refundedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])})), error: {}, ...overrideResponse})

export const getGetApiV1UsersMeRefundsResponseMock = (overrideResponse: Partial<Extract<ApiResponseRefundList, object>> = {}): ApiResponseRefundList => ({success: faker.datatype.boolean(), data: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({participationId: faker.number.int(), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), pickupDate: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 10), null]), null]), pickupTimeStart: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), pickupTimeEnd: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), paymentAmount: faker.number.int(), quantity: faker.number.int(), refundStatus: faker.helpers.arrayElement(['PENDING','COMPLETED'] as const), cancelReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['TIME_UNAVAILABLE','NO_LONGER_WANTED','PREFER_DIRECT_VISIT','BOUGHT_ELSEWHERE','OTHER'] as const), null]), null]), cancelReasonDetail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), paidAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), null]), paymentMethod: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), refundedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])})), error: {}, ...overrideResponse})

export const getGetApiV1MypageGroupBuyRequestsResponseMock = (overrideResponse: Partial<Extract<ApiResponseMypageGroupBuyRequestList, object>> = {}): ApiResponseMypageGroupBuyRequestList => ({success: faker.datatype.boolean(), data: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({productName: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.helpers.arrayElement(['REQUEST_RECEIVED','IN_REVIEW','STORE_CONFIRMING','COMPLETED','UNAVAILABLE'] as const), storeName: faker.string.alpha({length: {min: 10, max: 20}}), requestId: faker.number.int()})), error: {}, ...overrideResponse})

export const getGetApiV1UsersMeTogetherBuysResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyMyPage, object>> = {}): ApiResponseTogetherBuyMyPage => ({success: faker.datatype.boolean(), data: {segment: faker.helpers.arrayElement(Object.values(TogetherBuyMyPageSegment)), content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), productImageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), storeName: faker.string.alpha({length: {min: 10, max: 20}}), pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, myQuantity: faker.number.int({min: 1}), myAmount: faker.number.int({min: 0}), roomStatus: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), nextAction: faker.helpers.arrayElement(['NONE','JOIN_ROOM','CONFIRM_PARTICIPATION','PAY_AS_ORGANIZER','REGISTER_SETTLEMENT_ACCOUNT','TRANSFER_TO_ORGANIZER','CHECK_TRANSFER','VIEW_PICKUP_GUIDE','SHOW_PICKUP_QR','MARK_RECEIVED'] as const), nextActionDueAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])})), page: faker.number.int({min: 0}), size: faker.number.int({min: 1}), totalPages: faker.number.int({min: 0}), totalElements: faker.number.int({min: 0}), hasNext: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getGetApiV1UsersMeTogetherBuysSummaryResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyMyPageSummary, object>> = {}): ApiResponseTogetherBuyMyPageSummary => ({success: faker.datatype.boolean(), data: {inProgressCount: faker.number.int({min: 0}), pickupCount: faker.number.int({min: 0}), completedOrCancelledCount: faker.number.int({min: 0})}, error: {}, ...overrideResponse})

export const getGetApiV1UsersMeReportsResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyReportPage, object>> = {}): ApiResponseTogetherBuyReportPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({ticketId: faker.number.int(), ticketNumber: faker.string.alpha({length: {min: 10, max: 20}}), groupBuyId: faker.number.int(), type: faker.helpers.arrayElement(Object.values(TogetherBuyReportType)), status: faker.helpers.arrayElement(Object.values(TogetherBuyReportStatus)), createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'})), page: faker.number.int(), size: faker.number.int(), totalPages: faker.number.int(), totalElements: faker.number.int(), hasNext: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getGetApiV1UsersMeOrganizerRefundsResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerRefundPage, object>> = {}): ApiResponseOrganizerRefundPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({refundId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), amount: faker.number.int({min: 0}), status: faker.helpers.arrayElement(['REQUESTED','APPROVED','COMPLETED','REJECTED'] as const), requestedAt: faker.date.past().toISOString().slice(0, 19) + 'Z', completedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])})), page: faker.number.int(), size: faker.number.int(), totalPages: faker.number.int(), totalElements: faker.number.int(), hasNext: faker.datatype.boolean()}, error: {}, ...overrideResponse})


export const getGetApiV1UsersMeParticipationsMockHandler = (overrideResponse?: ApiResponseMypageParticipationList | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseMypageParticipationList> | ApiResponseMypageParticipationList), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/participations', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeParticipationsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeParticipationsInProgressMockHandler = (overrideResponse?: ApiResponseInProgressParticipationPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseInProgressParticipationPage> | ApiResponseInProgressParticipationPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/participations/in-progress', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeParticipationsInProgressResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeParticipationsPickupWaitingMockHandler = (overrideResponse?: ApiResponsePickupWaitingParticipationPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponsePickupWaitingParticipationPage> | ApiResponsePickupWaitingParticipationPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/participations/pickup-waiting', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeParticipationsPickupWaitingResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeGroupBuyRequestsMockHandler = (overrideResponse?: ApiResponseMypageGroupBuyRequestList | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseMypageGroupBuyRequestList> | ApiResponseMypageGroupBuyRequestList), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/group-buy-requests', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeGroupBuyRequestsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeTabsCountsMockHandler = (overrideResponse?: ApiResponseTabCounts | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTabCounts> | ApiResponseTabCounts), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/tabs/counts', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeTabsCountsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1MypageSummaryMockHandler = (overrideResponse?: ApiResponseTabCounts | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTabCounts> | ApiResponseTabCounts), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/mypage/summary', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1MypageSummaryResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1MypageRefundsMockHandler = (overrideResponse?: ApiResponseRefundList | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseRefundList> | ApiResponseRefundList), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/mypage/refunds', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1MypageRefundsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeRefundsMockHandler = (overrideResponse?: ApiResponseRefundList | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseRefundList> | ApiResponseRefundList), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/refunds', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeRefundsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1MypageGroupBuyRequestsMockHandler = (overrideResponse?: ApiResponseMypageGroupBuyRequestList | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseMypageGroupBuyRequestList> | ApiResponseMypageGroupBuyRequestList), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/mypage/group-buy-requests', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1MypageGroupBuyRequestsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeTogetherBuysMockHandler = (overrideResponse?: ApiResponseTogetherBuyMyPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyMyPage> | ApiResponseTogetherBuyMyPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/together-buys', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeTogetherBuysResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeTogetherBuysSummaryMockHandler = (overrideResponse?: ApiResponseTogetherBuyMyPageSummary | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyMyPageSummary> | ApiResponseTogetherBuyMyPageSummary), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/together-buys/summary', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeTogetherBuysSummaryResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeReportsMockHandler = (overrideResponse?: ApiResponseTogetherBuyReportPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyReportPage> | ApiResponseTogetherBuyReportPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/reports', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeReportsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeOrganizerRefundsMockHandler = (overrideResponse?: ApiResponseOrganizerRefundPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseOrganizerRefundPage> | ApiResponseOrganizerRefundPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/organizer-refunds', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeOrganizerRefundsResponseMock(),
      { status: 200
      })
  }, options)
}
export const getMyPageMock = () => [
  getGetApiV1UsersMeParticipationsMockHandler(),
  getGetApiV1UsersMeParticipationsInProgressMockHandler(),
  getGetApiV1UsersMeParticipationsPickupWaitingMockHandler(),
  getGetApiV1UsersMeGroupBuyRequestsMockHandler(),
  getGetApiV1UsersMeTabsCountsMockHandler(),
  getGetApiV1MypageSummaryMockHandler(),
  getGetApiV1MypageRefundsMockHandler(),
  getGetApiV1UsersMeRefundsMockHandler(),
  getGetApiV1MypageGroupBuyRequestsMockHandler(),
  getGetApiV1UsersMeTogetherBuysMockHandler(),
  getGetApiV1UsersMeTogetherBuysSummaryMockHandler(),
  getGetApiV1UsersMeReportsMockHandler(),
  getGetApiV1UsersMeOrganizerRefundsMockHandler()
]
