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
  GroupBuyCloseRequestReviewStatus
} from '../api.schemas';
import type {
  ApiResponseAdminCsTicketDetail,
  ApiResponseAdminCsTicketPage,
  ApiResponseAdminDashboardSummary,
  ApiResponseAdminDashboardUnconfirmedOrders,
  ApiResponseAdminDashboardUrgentRefunds,
  ApiResponseAdminGroupBuyRequestAction,
  ApiResponseAdminOrderDetail,
  ApiResponseAdminOrderPage,
  ApiResponseAdminOwnerGroupBuyCloseRequestAction,
  ApiResponseAdminOwnerGroupBuyRequestAction,
  ApiResponseAdminOwnerGroupBuyRequestDetail,
  ApiResponseAdminOwnerGroupBuyRequestPage,
  ApiResponseAdminRefundRequestDetail,
  ApiResponseAdminRefundRequestPage,
  ApiResponseAdminRequestDetail,
  ApiResponseAdminRequestPage,
  ApiResponseAdminSettlementDashboard,
  ApiResponseAdminSettlementDetail,
  ApiResponseAdminSettlementPage,
  ApiResponseGroupBuyRequestDetail,
  ApiResponseTransactionRestrictionPage,
  SuccessNoDataResponse
} from '../api.schemas';


export const getGetApiV1AdminSummaryResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminDashboardSummary, object>> = {}): ApiResponseAdminDashboardSummary => ({success: faker.datatype.boolean(), data: {pendingRefundAmount: faker.number.int(), pendingRefundAmountChangeRate: faker.number.float({fractionDigits: 2}), reviewPendingRefundCount: faker.number.int(), pendingApprovalCount: faker.number.int(), averageReviewMinutes: faker.number.int(), pendingApprovalChangeRate: faker.number.float({fractionDigits: 2}), unconfirmedOrderCount: faker.number.int(), unconfirmedOrderOver48hCount: faker.number.int(), todayCompletedRefundCount: faker.number.int(), todayCompletedApprovalCount: faker.number.int(), hasOrderOver48h: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminDashboardUnconfirmedOrdersResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminDashboardUnconfirmedOrders, object>> = {}): ApiResponseAdminDashboardUnconfirmedOrders => ({success: faker.datatype.boolean(), data: {totalUnconfirmedCount: faker.number.int(), overdueCount: faker.number.int(), hasOverdue: faker.datatype.boolean(), content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({orderId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), achievedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), finalQuantity: faker.number.int(), pendingRefundCount: faker.number.int(), pickupDate: faker.date.past().toISOString().slice(0, 10), elapsedHours: faker.number.int(), overdue: faker.datatype.boolean(), progressRate: faker.number.int(), ownerContacted: faker.datatype.boolean(), ownerContactedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminDashboardUrgentRefundsResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminDashboardUrgentRefunds, object>> = {}): ApiResponseAdminDashboardUrgentRefunds => ({success: faker.datatype.boolean(), data: {totalUrgentCount: faker.number.int(), hasUrgentRefunds: faker.datatype.boolean(), content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({requestId: faker.number.int(), caseFilter: faker.helpers.arrayElement(['ALL','PRE_ACHIEVEMENT_FREE_CANCEL','POST_ACHIEVEMENT_CANCEL','PICKUP_PERIOD_NO_SHOW','OWNER_FAULT_CANCEL','TARGET_NOT_MET','DISPUTE_OR_DROPOUT_REFUND'] as const), consumerName: faker.string.alpha({length: {min: 10, max: 20}}), groupBuyName: faker.string.alpha({length: {min: 10, max: 20}}), refundAmount: faker.number.int(), requestedAt: faker.date.past().toISOString().slice(0, 19) + 'Z', slaElapsedHours: faker.number.int()})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminOrdersResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOrderPage, object>> = {}): ApiResponseAdminOrderPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({orderId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), achievedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), finalQuantity: faker.number.int(), pendingRefundCount: faker.number.int(), pickupDate: faker.date.past().toISOString().slice(0, 10), elapsedHours: faker.number.int(), progressRate: faker.number.int(), orderStatus: faker.helpers.arrayElement(['PENDING','CONFIRMED','CANCELLED'] as const), ownerContactedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderConfirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean()})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminOrdersOrderIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOrderDetail, object>> = {}): ApiResponseAdminOrderDetail => ({success: faker.datatype.boolean(), data: {orderId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), productDescription: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.string.alpha({length: {min: 10, max: 20}}), storePhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), achievedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), finalQuantity: faker.number.int(), targetQuantity: faker.number.int(), pendingRefundCount: faker.number.int(), pendingRefundNoticeRequired: faker.datatype.boolean(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), pickupContact: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), elapsedHours: faker.number.int(), progressRate: faker.number.int(), orderStatus: faker.helpers.arrayElement(['PENDING','CONFIRMED','CANCELLED'] as const), ownerContactedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderConfirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderCancelledAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean(), notificationHistories: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({historyId: faker.number.int(), triggerType: faker.helpers.arrayElement(['OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE','OWNER_ORDER_CANCELLED_IMMEDIATE'] as const), scheduleKey: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.helpers.arrayElement(['PENDING','SUCCESS','FAILED'] as const), retryCount: faker.number.int(), processedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), lastError: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getPostApiV1AdminOrdersOrderIdOwnerContactResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOrderDetail, object>> = {}): ApiResponseAdminOrderDetail => ({success: faker.datatype.boolean(), data: {orderId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), productDescription: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.string.alpha({length: {min: 10, max: 20}}), storePhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), achievedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), finalQuantity: faker.number.int(), targetQuantity: faker.number.int(), pendingRefundCount: faker.number.int(), pendingRefundNoticeRequired: faker.datatype.boolean(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), pickupContact: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), elapsedHours: faker.number.int(), progressRate: faker.number.int(), orderStatus: faker.helpers.arrayElement(['PENDING','CONFIRMED','CANCELLED'] as const), ownerContactedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderConfirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderCancelledAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean(), notificationHistories: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({historyId: faker.number.int(), triggerType: faker.helpers.arrayElement(['OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE','OWNER_ORDER_CANCELLED_IMMEDIATE'] as const), scheduleKey: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.helpers.arrayElement(['PENDING','SUCCESS','FAILED'] as const), retryCount: faker.number.int(), processedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), lastError: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getPostApiV1AdminOrdersOrderIdConfirmResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOrderDetail, object>> = {}): ApiResponseAdminOrderDetail => ({success: faker.datatype.boolean(), data: {orderId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), productDescription: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.string.alpha({length: {min: 10, max: 20}}), storePhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), achievedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), finalQuantity: faker.number.int(), targetQuantity: faker.number.int(), pendingRefundCount: faker.number.int(), pendingRefundNoticeRequired: faker.datatype.boolean(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), pickupContact: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), elapsedHours: faker.number.int(), progressRate: faker.number.int(), orderStatus: faker.helpers.arrayElement(['PENDING','CONFIRMED','CANCELLED'] as const), ownerContactedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderConfirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderCancelledAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean(), notificationHistories: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({historyId: faker.number.int(), triggerType: faker.helpers.arrayElement(['OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE','OWNER_ORDER_CANCELLED_IMMEDIATE'] as const), scheduleKey: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.helpers.arrayElement(['PENDING','SUCCESS','FAILED'] as const), retryCount: faker.number.int(), processedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), lastError: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getPostApiV1AdminOrdersOrderIdCancelResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOrderDetail, object>> = {}): ApiResponseAdminOrderDetail => ({success: faker.datatype.boolean(), data: {orderId: faker.number.int(), groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), productDescription: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.string.alpha({length: {min: 10, max: 20}}), storePhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), achievedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), finalQuantity: faker.number.int(), targetQuantity: faker.number.int(), pendingRefundCount: faker.number.int(), pendingRefundNoticeRequired: faker.datatype.boolean(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), pickupContact: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), elapsedHours: faker.number.int(), progressRate: faker.number.int(), orderStatus: faker.helpers.arrayElement(['PENDING','CONFIRMED','CANCELLED'] as const), ownerContactedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderConfirmedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), orderCancelledAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean(), notificationHistories: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({historyId: faker.number.int(), triggerType: faker.helpers.arrayElement(['OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE','OWNER_ORDER_CANCELLED_IMMEDIATE'] as const), scheduleKey: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.helpers.arrayElement(['PENDING','SUCCESS','FAILED'] as const), retryCount: faker.number.int(), processedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), lastError: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getGetApiV1AdminCsTicketsResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminCsTicketPage, object>> = {}): ApiResponseAdminCsTicketPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({ticketId: faker.number.int(), type: faker.helpers.arrayElement(['REFUND','ORDER','PICKUP','ACCOUNT','ETC'] as const), title: faker.string.alpha({length: {min: 10, max: 20}}), consumerId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), consumerName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), groupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), groupBuyName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), priority: faker.helpers.arrayElement(['LOW','MEDIUM','HIGH','URGENT'] as const), assigneeName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), createdAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), slaHours: faker.number.int(), status: faker.helpers.arrayElement(['RECEIVED','IN_PROGRESS','COMPLETED'] as const), actionable: faker.datatype.boolean()})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminCsTicketsTicketIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminCsTicketDetail, object>> = {}): ApiResponseAdminCsTicketDetail => ({success: faker.datatype.boolean(), data: {ticketId: faker.number.int(), type: faker.helpers.arrayElement(['REFUND','ORDER','PICKUP','ACCOUNT','ETC'] as const), title: faker.string.alpha({length: {min: 10, max: 20}}), description: faker.string.alpha({length: {min: 10, max: 20}}), priority: faker.helpers.arrayElement(['LOW','MEDIUM','HIGH','URGENT'] as const), status: faker.helpers.arrayElement(['RECEIVED','IN_PROGRESS','COMPLETED'] as const), createdAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), updatedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), slaHours: faker.number.int(), consumer: faker.helpers.arrayElement([{...{userId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), nickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), email: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])},}, null]), owner: faker.helpers.arrayElement([{...{storeId: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storePhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])},}, null]), groupBuy: faker.helpers.arrayElement([{...{groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}})},}, null]), refundParticipationId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), assigneeName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), processingMemo: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), resolvedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPatchApiV1AdminCsTicketsTicketIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminCsTicketDetail, object>> = {}): ApiResponseAdminCsTicketDetail => ({success: faker.datatype.boolean(), data: {ticketId: faker.number.int(), type: faker.helpers.arrayElement(['REFUND','ORDER','PICKUP','ACCOUNT','ETC'] as const), title: faker.string.alpha({length: {min: 10, max: 20}}), description: faker.string.alpha({length: {min: 10, max: 20}}), priority: faker.helpers.arrayElement(['LOW','MEDIUM','HIGH','URGENT'] as const), status: faker.helpers.arrayElement(['RECEIVED','IN_PROGRESS','COMPLETED'] as const), createdAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), updatedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), slaHours: faker.number.int(), consumer: faker.helpers.arrayElement([{...{userId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), nickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), email: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])},}, null]), owner: faker.helpers.arrayElement([{...{storeId: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storePhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])},}, null]), groupBuy: faker.helpers.arrayElement([{...{groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}})},}, null]), refundParticipationId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), assigneeName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), processingMemo: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), resolvedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsApproveResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOwnerGroupBuyCloseRequestAction, object>> = {}): ApiResponseAdminOwnerGroupBuyCloseRequestAction => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), reviewStatus: faker.helpers.arrayElement(Object.values(GroupBuyCloseRequestReviewStatus)), groupBuyStatus: faker.helpers.arrayElement(['IN_PROGRESS','ACHIEVED','COMPLETED','FAILED','CLOSED'] as const)}, error: {}, ...overrideResponse})

export const getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOwnerGroupBuyCloseRequestAction, object>> = {}): ApiResponseAdminOwnerGroupBuyCloseRequestAction => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), reviewStatus: faker.helpers.arrayElement(Object.values(GroupBuyCloseRequestReviewStatus)), groupBuyStatus: faker.helpers.arrayElement(['IN_PROGRESS','ACHIEVED','COMPLETED','FAILED','CLOSED'] as const)}, error: {}, ...overrideResponse})

export const getGetApiV1AdminGroupBuyRequestsResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminRequestPage, object>> = {}): ApiResponseAdminRequestPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({requestId: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), productName: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.helpers.arrayElement(['REQUEST_RECEIVED','IN_REVIEW','STORE_CONFIRMING','COMPLETED','UNAVAILABLE'] as const), requesterId: faker.number.int(), requesterName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), originalPrice: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), price: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), reviewElapsedMinutes: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), actionable: faker.datatype.boolean(), createdAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), null])})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminGroupBuyRequestsRequestIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminRequestDetail, object>> = {}): ApiResponseAdminRequestDetail => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), requester: {userId: faker.number.int(), nickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), email: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), provider: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['KAKAO','EMAIL'] as const), null]), undefined])}, storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), placeId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), roadAddress: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), lotAddress: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), productName: faker.string.alpha({length: {min: 10, max: 20}}), additionalNote: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), status: faker.helpers.arrayElement(['REQUEST_RECEIVED','IN_REVIEW','STORE_CONFIRMING','COMPLETED','UNAVAILABLE'] as const), rejectionReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), openedGroupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), statusHistory: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({status: faker.helpers.arrayElement(['REQUEST_RECEIVED','IN_REVIEW','STORE_CONFIRMING','COMPLETED','UNAVAILABLE'] as const), changedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'})), createdAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), null])}, error: {}, ...overrideResponse})

export const getPatchApiV1AdminGroupBuyRequestsRequestIdStatusResponseMock = (overrideResponse: Partial<Extract<ApiResponseGroupBuyRequestDetail, object>> = {}): ApiResponseGroupBuyRequestDetail => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), placeId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), roadAddress: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), lotAddress: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), productName: faker.string.alpha({length: {min: 10, max: 20}}), additionalNote: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), status: faker.helpers.arrayElement(['REQUEST_RECEIVED','IN_REVIEW','STORE_CONFIRMING','COMPLETED','UNAVAILABLE'] as const), rejectionReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), openedGroupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), null]), statusHistory: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({status: faker.helpers.arrayElement(['REQUEST_RECEIVED','IN_REVIEW','STORE_CONFIRMING','COMPLETED','UNAVAILABLE'] as const), changedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'})), createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getPostApiV1AdminGroupBuyRequestsRequestIdApproveResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminGroupBuyRequestAction, object>> = {}): ApiResponseAdminGroupBuyRequestAction => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), status: faker.helpers.arrayElement(['COMPLETED','UNAVAILABLE'] as const), groupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined])}, error: {}, ...overrideResponse})

export const getPostApiV1AdminGroupBuyRequestsRequestIdRejectResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminGroupBuyRequestAction, object>> = {}): ApiResponseAdminGroupBuyRequestAction => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), status: faker.helpers.arrayElement(['COMPLETED','UNAVAILABLE'] as const), groupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1AdminOwnerGroupBuyRequestsResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOwnerGroupBuyRequestPage, object>> = {}): ApiResponseAdminOwnerGroupBuyRequestPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({requestId: faker.number.int(), requestType: faker.helpers.arrayElement(['OWNER'] as const), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), ownerName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), originalPrice: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), null]), price: faker.number.int(), discountRate: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), targetQuantity: faker.number.int(), pickupDate: faker.date.past().toISOString().slice(0, 10), requestedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), reviewElapsedMinutes: faker.number.int(), status: faker.helpers.arrayElement(['PENDING','APPROVED','REJECTED'] as const), actionable: faker.datatype.boolean(), approvedGroupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined])})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminOwnerGroupBuyRequestsRequestIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOwnerGroupBuyRequestDetail, object>> = {}): ApiResponseAdminOwnerGroupBuyRequestDetail => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), requestType: faker.helpers.arrayElement(['OWNER'] as const), status: faker.helpers.arrayElement(['PENDING','APPROVED','REJECTED'] as const), owner: {ownerId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), nickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), email: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, store: {storeId: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, product: {productName: faker.string.alpha({length: {min: 10, max: 20}}), productDescription: faker.string.alpha({length: {min: 10, max: 20}}), originalPrice: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), price: faker.number.int(), discountRate: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), targetQuantity: faker.number.int(), maxQuantity: faker.number.int(), perUserLimit: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined])}, recruitment: {recruitmentStartAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), deadline: faker.date.past().toISOString().slice(0, 19) + 'Z', pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), pickupContact: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, images: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({imageUrl: faker.string.alpha({length: {min: 10, max: 20}}), sortOrder: faker.number.int()})), imageCount: faker.number.int(), rejectionReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 200}}), null]), undefined]), approvedGroupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), reviewedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), requestedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), actionable: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPostApiV1AdminOwnerGroupBuyRequestsRequestIdApproveResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOwnerGroupBuyRequestAction, object>> = {}): ApiResponseAdminOwnerGroupBuyRequestAction => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), status: faker.helpers.arrayElement(['APPROVED','REJECTED'] as const), groupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), approvalSummary: faker.helpers.arrayElement([{...{productName: faker.string.alpha({length: {min: 10, max: 20}}), price: faker.number.int(), targetQuantity: faker.number.int(), pickupDate: faker.date.past().toISOString().slice(0, 10), imageCount: faker.number.int()},}, null])}, error: {}, ...overrideResponse})

export const getPostApiV1AdminOwnerGroupBuyRequestsRequestIdRejectResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminOwnerGroupBuyRequestAction, object>> = {}): ApiResponseAdminOwnerGroupBuyRequestAction => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), status: faker.helpers.arrayElement(['APPROVED','REJECTED'] as const), groupBuyId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), approvalSummary: faker.helpers.arrayElement([{...{productName: faker.string.alpha({length: {min: 10, max: 20}}), price: faker.number.int(), targetQuantity: faker.number.int(), pickupDate: faker.date.past().toISOString().slice(0, 10), imageCount: faker.number.int()},}, null])}, error: {}, ...overrideResponse})

export const getGetApiV1AdminRefundRequestsResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminRefundRequestPage, object>> = {}): ApiResponseAdminRefundRequestPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({requestId: faker.number.int(), caseFilter: faker.helpers.arrayElement(['ALL','PRE_ACHIEVEMENT_FREE_CANCEL','POST_ACHIEVEMENT_CANCEL','PICKUP_PERIOD_NO_SHOW','OWNER_FAULT_CANCEL','TARGET_NOT_MET','DISPUTE_OR_DROPOUT_REFUND'] as const), consumerName: faker.string.alpha({length: {min: 10, max: 20}}), groupBuyName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), paymentAmount: faker.number.int(), refundAmount: faker.number.int(), ownerOpinion: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), requestedAt: faker.date.past().toISOString().slice(0, 19) + 'Z', slaRemainingHours: faker.number.int(), slaWarning: faker.datatype.boolean(), status: faker.helpers.arrayElement(['REVIEW_PENDING','IN_PROGRESS','APPROVED','REJECTED'] as const), actionable: faker.datatype.boolean()})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int(), hasSlaWarning: faker.datatype.boolean(), slaWarningCount: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminRefundRequestsRequestIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminRefundRequestDetail, object>> = {}): ApiResponseAdminRefundRequestDetail => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), status: faker.helpers.arrayElement(['REVIEW_PENDING','IN_PROGRESS','APPROVED','REJECTED'] as const), slaRemainingHours: faker.number.int(), slaWarning: faker.datatype.boolean(), consumerNickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), consumerPhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), consumerEmail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), signupProvider: faker.helpers.arrayElement(['KAKAO','EMAIL'] as const), groupBuyName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), achieved: faker.datatype.boolean(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), paymentAmount: faker.number.int(), refundExpectedAmount: faker.number.int(), paymentMethod: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), approvalNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), paidAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), refundReason: faker.string.alpha({length: {min: 10, max: 20}}), refundReasonDetail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), requestedAt: faker.date.past().toISOString().slice(0, 19) + 'Z', ownerOpinionSubmittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), ownerOpinion: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), histories: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({type: faker.string.alpha({length: {min: 10, max: 20}}), occurredAt: faker.date.past().toISOString().slice(0, 19) + 'Z', memo: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getPatchApiV1AdminRefundRequestsRequestIdApproveResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminRefundRequestDetail, object>> = {}): ApiResponseAdminRefundRequestDetail => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), status: faker.helpers.arrayElement(['REVIEW_PENDING','IN_PROGRESS','APPROVED','REJECTED'] as const), slaRemainingHours: faker.number.int(), slaWarning: faker.datatype.boolean(), consumerNickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), consumerPhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), consumerEmail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), signupProvider: faker.helpers.arrayElement(['KAKAO','EMAIL'] as const), groupBuyName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), achieved: faker.datatype.boolean(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), paymentAmount: faker.number.int(), refundExpectedAmount: faker.number.int(), paymentMethod: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), approvalNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), paidAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), refundReason: faker.string.alpha({length: {min: 10, max: 20}}), refundReasonDetail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), requestedAt: faker.date.past().toISOString().slice(0, 19) + 'Z', ownerOpinionSubmittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), ownerOpinion: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), histories: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({type: faker.string.alpha({length: {min: 10, max: 20}}), occurredAt: faker.date.past().toISOString().slice(0, 19) + 'Z', memo: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getPatchApiV1AdminRefundRequestsRequestIdRejectResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminRefundRequestDetail, object>> = {}): ApiResponseAdminRefundRequestDetail => ({success: faker.datatype.boolean(), data: {requestId: faker.number.int(), status: faker.helpers.arrayElement(['REVIEW_PENDING','IN_PROGRESS','APPROVED','REJECTED'] as const), slaRemainingHours: faker.number.int(), slaWarning: faker.datatype.boolean(), consumerNickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), consumerPhoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), consumerEmail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), signupProvider: faker.helpers.arrayElement(['KAKAO','EMAIL'] as const), groupBuyName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), achieved: faker.datatype.boolean(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), paymentAmount: faker.number.int(), refundExpectedAmount: faker.number.int(), paymentMethod: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), approvalNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), paidAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), refundReason: faker.string.alpha({length: {min: 10, max: 20}}), refundReasonDetail: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), requestedAt: faker.date.past().toISOString().slice(0, 19) + 'Z', ownerOpinionSubmittedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), ownerOpinion: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), histories: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({type: faker.string.alpha({length: {min: 10, max: 20}}), occurredAt: faker.date.past().toISOString().slice(0, 19) + 'Z', memo: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}))}, error: {}, ...overrideResponse})

export const getGetApiV1AdminSettlementsDashboardResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminSettlementDashboard, object>> = {}): ApiResponseAdminSettlementDashboard => ({success: faker.datatype.boolean(), data: {year: faker.number.int(), month: faker.number.int(), completedSettlementAmount: faker.number.int(), scheduledSettlementAmount: faker.number.int(), platformFeeAmount: faker.number.int(), totalTransactionAmount: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminSettlementsResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminSettlementPage, object>> = {}): ApiResponseAdminSettlementPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({settlementId: faker.number.int(), groupBuyId: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), productName: faker.string.alpha({length: {min: 10, max: 20}}), pickupCompletedDate: faker.date.past().toISOString().slice(0, 10), participantCount: faker.number.int(), totalPaymentAmount: faker.number.int(), refundDeductionAmount: faker.number.int(), platformFeeAmount: faker.number.int(), settlementAmount: faker.number.int(), scheduledSettlementDate: faker.date.past().toISOString().slice(0, 10), status: faker.helpers.arrayElement(['SCHEDULED','COMPLETED'] as const), actionable: faker.datatype.boolean()})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1AdminSettlementsSettlementIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseAdminSettlementDetail, object>> = {}): ApiResponseAdminSettlementDetail => ({success: faker.datatype.boolean(), data: {...{settlementId: faker.number.int(), groupBuyId: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), productName: faker.string.alpha({length: {min: 10, max: 20}}), pickupCompletedDate: faker.date.past().toISOString().slice(0, 10), participantCount: faker.number.int(), totalPaymentAmount: faker.number.int(), refundDeductionAmount: faker.number.int(), platformFeeAmount: faker.number.int(), settlementAmount: faker.number.int(), scheduledSettlementDate: faker.date.past().toISOString().slice(0, 10), status: faker.helpers.arrayElement(['SCHEDULED','COMPLETED'] as const), actionable: faker.datatype.boolean()},}, error: {}, ...overrideResponse})

export const getGetApiV1AdminTransactionRestrictionsResponseMock = (overrideResponse: Partial<Extract<ApiResponseTransactionRestrictionPage, object>> = {}): ApiResponseTransactionRestrictionPage => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({id: faker.number.int(), userId: faker.number.int(), nickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), restrictionType: faker.helpers.arrayElement(['PARTICIPATION','ROOM_OPENING'] as const), reason: faker.helpers.arrayElement(['UNPAID_THRESHOLD','DUPLICATE_SETTLEMENT_ACCOUNT','RAPID_ROOM_CREATION'] as const), status: faker.helpers.arrayElement(['ACTIVE','RELEASED'] as const), triggeredAt: faker.date.past().toISOString().slice(0, 19) + 'Z', releasedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), releaseReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])})), totalElements: faker.number.int(), totalPages: faker.number.int(), number: faker.number.int(), size: faker.number.int()}, error: {}, ...overrideResponse})

export const getPatchApiV1AdminSettlementTransfersSettlementTransferIdUnpaidResponseMock = (overrideResponse: Partial<Extract<SuccessNoDataResponse, object>> = {}): SuccessNoDataResponse => ({success: faker.datatype.boolean(), data: {}, error: {}, ...overrideResponse})

export const getPatchApiV1AdminTransactionRestrictionsRestrictionIdReleaseResponseMock = (overrideResponse: Partial<Extract<SuccessNoDataResponse, object>> = {}): SuccessNoDataResponse => ({success: faker.datatype.boolean(), data: {}, error: {}, ...overrideResponse})


export const getGetApiV1AdminSummaryMockHandler = (overrideResponse?: ApiResponseAdminDashboardSummary | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminDashboardSummary> | ApiResponseAdminDashboardSummary), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/summary', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminSummaryResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminDashboardUnconfirmedOrdersMockHandler = (overrideResponse?: ApiResponseAdminDashboardUnconfirmedOrders | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminDashboardUnconfirmedOrders> | ApiResponseAdminDashboardUnconfirmedOrders), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/dashboard/unconfirmed-orders', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminDashboardUnconfirmedOrdersResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminDashboardUrgentRefundsMockHandler = (overrideResponse?: ApiResponseAdminDashboardUrgentRefunds | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminDashboardUrgentRefunds> | ApiResponseAdminDashboardUrgentRefunds), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/dashboard/urgent-refunds', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminDashboardUrgentRefundsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminOrdersMockHandler = (overrideResponse?: ApiResponseAdminOrderPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminOrderPage> | ApiResponseAdminOrderPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/orders', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminOrdersResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminOrdersOrderIdMockHandler = (overrideResponse?: ApiResponseAdminOrderDetail | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminOrderDetail> | ApiResponseAdminOrderDetail), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/orders/:orderId', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminOrdersOrderIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1AdminOrdersOrderIdOwnerContactMockHandler = (overrideResponse?: ApiResponseAdminOrderDetail | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminOrderDetail> | ApiResponseAdminOrderDetail), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/orders/:orderId/owner-contact', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminOrdersOrderIdOwnerContactResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1AdminOrdersOrderIdConfirmMockHandler = (overrideResponse?: ApiResponseAdminOrderDetail | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminOrderDetail> | ApiResponseAdminOrderDetail), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/orders/:orderId/confirm', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminOrdersOrderIdConfirmResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1AdminOrdersOrderIdCancelMockHandler = (overrideResponse?: ApiResponseAdminOrderDetail | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminOrderDetail> | ApiResponseAdminOrderDetail), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/orders/:orderId/cancel', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminOrdersOrderIdCancelResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminCsTicketsMockHandler = (overrideResponse?: ApiResponseAdminCsTicketPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminCsTicketPage> | ApiResponseAdminCsTicketPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/cs-tickets', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminCsTicketsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminCsTicketsTicketIdMockHandler = (overrideResponse?: ApiResponseAdminCsTicketDetail | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminCsTicketDetail> | ApiResponseAdminCsTicketDetail), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/cs-tickets/:ticketId', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminCsTicketsTicketIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1AdminCsTicketsTicketIdMockHandler = (overrideResponse?: ApiResponseAdminCsTicketDetail | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseAdminCsTicketDetail> | ApiResponseAdminCsTicketDetail), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/admin/cs-tickets/:ticketId', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1AdminCsTicketsTicketIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsApproveMockHandler = (overrideResponse?: ApiResponseAdminOwnerGroupBuyCloseRequestAction | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminOwnerGroupBuyCloseRequestAction> | ApiResponseAdminOwnerGroupBuyCloseRequestAction), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/owner-group-buys/:groupBuyId/close-requests/approve', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsApproveResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectMockHandler = (overrideResponse?: ApiResponseAdminOwnerGroupBuyCloseRequestAction | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminOwnerGroupBuyCloseRequestAction> | ApiResponseAdminOwnerGroupBuyCloseRequestAction), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/owner-group-buys/:groupBuyId/close-requests/reject', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminGroupBuyRequestsMockHandler = (overrideResponse?: ApiResponseAdminRequestPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminRequestPage> | ApiResponseAdminRequestPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/group-buy-requests', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminGroupBuyRequestsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminGroupBuyRequestsRequestIdMockHandler = (overrideResponse?: ApiResponseAdminRequestDetail | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminRequestDetail> | ApiResponseAdminRequestDetail), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/group-buy-requests/:requestId', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminGroupBuyRequestsRequestIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1AdminGroupBuyRequestsRequestIdStatusMockHandler = (overrideResponse?: ApiResponseGroupBuyRequestDetail | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseGroupBuyRequestDetail> | ApiResponseGroupBuyRequestDetail), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/admin/group-buy-requests/:requestId/status', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1AdminGroupBuyRequestsRequestIdStatusResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1AdminGroupBuyRequestsRequestIdApproveMockHandler = (overrideResponse?: ApiResponseAdminGroupBuyRequestAction | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminGroupBuyRequestAction> | ApiResponseAdminGroupBuyRequestAction), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/group-buy-requests/:requestId/approve', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminGroupBuyRequestsRequestIdApproveResponseMock(),
      { status: 201
      })
  }, options)
}

export const getPostApiV1AdminGroupBuyRequestsRequestIdRejectMockHandler = (overrideResponse?: ApiResponseAdminGroupBuyRequestAction | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminGroupBuyRequestAction> | ApiResponseAdminGroupBuyRequestAction), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/group-buy-requests/:requestId/reject', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminGroupBuyRequestsRequestIdRejectResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminOwnerGroupBuyRequestsMockHandler = (overrideResponse?: ApiResponseAdminOwnerGroupBuyRequestPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminOwnerGroupBuyRequestPage> | ApiResponseAdminOwnerGroupBuyRequestPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/owner-group-buy-requests', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminOwnerGroupBuyRequestsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminOwnerGroupBuyRequestsRequestIdMockHandler = (overrideResponse?: ApiResponseAdminOwnerGroupBuyRequestDetail | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminOwnerGroupBuyRequestDetail> | ApiResponseAdminOwnerGroupBuyRequestDetail), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/owner-group-buy-requests/:requestId', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminOwnerGroupBuyRequestsRequestIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1AdminOwnerGroupBuyRequestsRequestIdApproveMockHandler = (overrideResponse?: ApiResponseAdminOwnerGroupBuyRequestAction | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminOwnerGroupBuyRequestAction> | ApiResponseAdminOwnerGroupBuyRequestAction), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/owner-group-buy-requests/:requestId/approve', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminOwnerGroupBuyRequestsRequestIdApproveResponseMock(),
      { status: 201
      })
  }, options)
}

export const getPostApiV1AdminOwnerGroupBuyRequestsRequestIdRejectMockHandler = (overrideResponse?: ApiResponseAdminOwnerGroupBuyRequestAction | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseAdminOwnerGroupBuyRequestAction> | ApiResponseAdminOwnerGroupBuyRequestAction), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/admin/owner-group-buy-requests/:requestId/reject', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1AdminOwnerGroupBuyRequestsRequestIdRejectResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminRefundRequestsMockHandler = (overrideResponse?: ApiResponseAdminRefundRequestPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminRefundRequestPage> | ApiResponseAdminRefundRequestPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/refund-requests', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminRefundRequestsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminRefundRequestsRequestIdMockHandler = (overrideResponse?: ApiResponseAdminRefundRequestDetail | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminRefundRequestDetail> | ApiResponseAdminRefundRequestDetail), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/refund-requests/:requestId', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminRefundRequestsRequestIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1AdminRefundRequestsRequestIdApproveMockHandler = (overrideResponse?: ApiResponseAdminRefundRequestDetail | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseAdminRefundRequestDetail> | ApiResponseAdminRefundRequestDetail), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/admin/refund-requests/:requestId/approve', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1AdminRefundRequestsRequestIdApproveResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1AdminRefundRequestsRequestIdRejectMockHandler = (overrideResponse?: ApiResponseAdminRefundRequestDetail | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseAdminRefundRequestDetail> | ApiResponseAdminRefundRequestDetail), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/admin/refund-requests/:requestId/reject', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1AdminRefundRequestsRequestIdRejectResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminSettlementsDashboardMockHandler = (overrideResponse?: ApiResponseAdminSettlementDashboard | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminSettlementDashboard> | ApiResponseAdminSettlementDashboard), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/settlements/dashboard', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminSettlementsDashboardResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminSettlementsMockHandler = (overrideResponse?: ApiResponseAdminSettlementPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminSettlementPage> | ApiResponseAdminSettlementPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/settlements', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminSettlementsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminSettlementsSettlementIdMockHandler = (overrideResponse?: ApiResponseAdminSettlementDetail | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseAdminSettlementDetail> | ApiResponseAdminSettlementDetail), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/settlements/:settlementId', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminSettlementsSettlementIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1AdminTransactionRestrictionsMockHandler = (overrideResponse?: ApiResponseTransactionRestrictionPage | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTransactionRestrictionPage> | ApiResponseTransactionRestrictionPage), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/admin/transaction-restrictions', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1AdminTransactionRestrictionsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1AdminSettlementTransfersSettlementTransferIdUnpaidMockHandler = (overrideResponse?: SuccessNoDataResponse | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<SuccessNoDataResponse> | SuccessNoDataResponse), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/admin/settlement-transfers/:settlementTransferId/unpaid', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1AdminSettlementTransfersSettlementTransferIdUnpaidResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1AdminTransactionRestrictionsRestrictionIdReleaseMockHandler = (overrideResponse?: SuccessNoDataResponse | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<SuccessNoDataResponse> | SuccessNoDataResponse), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/admin/transaction-restrictions/:restrictionId/release', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1AdminTransactionRestrictionsRestrictionIdReleaseResponseMock(),
      { status: 200
      })
  }, options)
}
export const getAdminMock = () => [
  getGetApiV1AdminSummaryMockHandler(),
  getGetApiV1AdminDashboardUnconfirmedOrdersMockHandler(),
  getGetApiV1AdminDashboardUrgentRefundsMockHandler(),
  getGetApiV1AdminOrdersMockHandler(),
  getGetApiV1AdminOrdersOrderIdMockHandler(),
  getPostApiV1AdminOrdersOrderIdOwnerContactMockHandler(),
  getPostApiV1AdminOrdersOrderIdConfirmMockHandler(),
  getPostApiV1AdminOrdersOrderIdCancelMockHandler(),
  getGetApiV1AdminCsTicketsMockHandler(),
  getGetApiV1AdminCsTicketsTicketIdMockHandler(),
  getPatchApiV1AdminCsTicketsTicketIdMockHandler(),
  getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsApproveMockHandler(),
  getPostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectMockHandler(),
  getGetApiV1AdminGroupBuyRequestsMockHandler(),
  getGetApiV1AdminGroupBuyRequestsRequestIdMockHandler(),
  getPatchApiV1AdminGroupBuyRequestsRequestIdStatusMockHandler(),
  getPostApiV1AdminGroupBuyRequestsRequestIdApproveMockHandler(),
  getPostApiV1AdminGroupBuyRequestsRequestIdRejectMockHandler(),
  getGetApiV1AdminOwnerGroupBuyRequestsMockHandler(),
  getGetApiV1AdminOwnerGroupBuyRequestsRequestIdMockHandler(),
  getPostApiV1AdminOwnerGroupBuyRequestsRequestIdApproveMockHandler(),
  getPostApiV1AdminOwnerGroupBuyRequestsRequestIdRejectMockHandler(),
  getGetApiV1AdminRefundRequestsMockHandler(),
  getGetApiV1AdminRefundRequestsRequestIdMockHandler(),
  getPatchApiV1AdminRefundRequestsRequestIdApproveMockHandler(),
  getPatchApiV1AdminRefundRequestsRequestIdRejectMockHandler(),
  getGetApiV1AdminSettlementsDashboardMockHandler(),
  getGetApiV1AdminSettlementsMockHandler(),
  getGetApiV1AdminSettlementsSettlementIdMockHandler(),
  getGetApiV1AdminTransactionRestrictionsMockHandler(),
  getPatchApiV1AdminSettlementTransfersSettlementTransferIdUnpaidMockHandler(),
  getPatchApiV1AdminTransactionRestrictionsRestrictionIdReleaseMockHandler()
]
