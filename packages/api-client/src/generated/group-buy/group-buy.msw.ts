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
  DistrictType,
  RegionType,
  TogetherBuyConfirmationStatus,
  TogetherBuyParticipantRole,
  TogetherBuyParticipationStatus,
  TogetherBuyRoomStatus
} from '../api.schemas';
import type {
  ApiResponseGroupBuyFeedPageResponse,
  ApiResponseGroupBuyProgressList,
  ApiResponseGroupBuyViewerCount,
  ApiResponseOrganizerPaymentCheckout,
  ApiResponseOrganizerPaymentConfirmed,
  ApiResponseOrganizerPaymentOrderCreated,
  ApiResponseRecentSearchList,
  ApiResponseSearchAnalysis,
  ApiResponseShareMeta,
  ApiResponseTogetherBuyConfirmation,
  ApiResponseTogetherBuyDashboard,
  ApiResponseTogetherBuyInvite,
  ApiResponseTogetherBuyInvitePreview,
  ApiResponseTogetherBuyParticipantRoster,
  ApiResponseTogetherBuyPickupScheduleChange,
  ApiResponseTogetherBuyProgress,
  ApiResponseTogetherBuyRoom,
  ApiResponseTogetherBuyRoomCreated,
  ApiResponseTogetherBuyRoomDissolution,
  ApiResponseTogetherBuyRoomEntry,
  ApiResponseTogetherBuyWaiting,
  SuccessNoDataResponse
} from '../api.schemas';


export const getGetApiV1GroupBuysResponseMock = (overrideResponse: Partial<Extract<ApiResponseGroupBuyFeedPageResponse, object>> = {}): ApiResponseGroupBuyFeedPageResponse => ({success: faker.datatype.boolean(), data: {content: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({id: faker.number.int(), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), dDay: faker.number.int(), dDayLabel: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), regionType: faker.helpers.arrayElement(Object.values(RegionType)), regionLabel: faker.string.alpha({length: {min: 10, max: 20}}), districtType: faker.helpers.arrayElement(Object.values(DistrictType)), districtLabel: faker.string.alpha({length: {min: 10, max: 20}}), productName: faker.string.alpha({length: {min: 10, max: 20}}), price: faker.number.int(), achievementRate: faker.number.int(), currentQuantity: faker.number.int(), targetQuantity: faker.number.int(), pickupDateLabel: faker.string.alpha({length: {min: 10, max: 20}}), deadline: faker.date.past().toISOString().slice(0, 19) + 'Z'})), page: faker.number.int(), size: faker.number.int(), totalPages: faker.number.int(), totalElements: faker.number.int(), hasNext: faker.datatype.boolean(), hasRegionalResult: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyRoomCreated, object>> = {}): ApiResponseTogetherBuyRoomCreated => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(['RECRUITING'] as const), organizer: {userId: faker.number.int(), nickname: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null])}, store: {storeId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, product: {storeProductId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), unitPrice: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1})}, pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}})}, progress: {totalQuantity: faker.number.int({min: 1}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1}), remainingQuantity: faker.number.int({min: 0})}, paymentDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', isSoloRoom: faker.datatype.boolean(), resaleProhibitionAgreed: faker.datatype.boolean(), createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyRoom, object>> = {}): ApiResponseTogetherBuyRoom => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), organizer: {userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), completedRoomCount: faker.number.int({min: 0})}, store: {storeId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, product: {storeProductId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), imageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), unitPrice: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1})}, pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, progress: {status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), totalQuantity: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1}), remainingQuantity: faker.number.int({min: 0}), participantCount: faker.number.int({min: 0}), canRequestConfirmation: faker.datatype.boolean()}, paymentDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', confirmationDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), isSoloRoom: faker.datatype.boolean(), resaleProhibitionAgreed: faker.datatype.boolean(), myParticipation: faker.helpers.arrayElement([{...{participationId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), role: faker.helpers.arrayElement(Object.values(TogetherBuyParticipantRole)), status: faker.helpers.arrayElement(Object.values(TogetherBuyParticipationStatus)), quantity: faker.number.int({min: 1}), productAmount: faker.number.int(), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), receivedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])},}, null]), availableActions: {canJoin: faker.datatype.boolean(), canUpdateParticipation: faker.datatype.boolean(), canCancelParticipation: faker.datatype.boolean(), canRequestConfirmation: faker.datatype.boolean(), canPay: faker.datatype.boolean(), canSettle: faker.datatype.boolean(), canViewPickupQr: faker.datatype.boolean()}, createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getPatchApiV1GroupBuysGroupBuyIdResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyRoom, object>> = {}): ApiResponseTogetherBuyRoom => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), organizer: {userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), completedRoomCount: faker.number.int({min: 0})}, store: {storeId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, product: {storeProductId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), imageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), unitPrice: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1})}, pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, progress: {status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), totalQuantity: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1}), remainingQuantity: faker.number.int({min: 0}), participantCount: faker.number.int({min: 0}), canRequestConfirmation: faker.datatype.boolean()}, paymentDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', confirmationDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), isSoloRoom: faker.datatype.boolean(), resaleProhibitionAgreed: faker.datatype.boolean(), myParticipation: faker.helpers.arrayElement([{...{participationId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), role: faker.helpers.arrayElement(Object.values(TogetherBuyParticipantRole)), status: faker.helpers.arrayElement(Object.values(TogetherBuyParticipationStatus)), quantity: faker.number.int({min: 1}), productAmount: faker.number.int(), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), receivedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])},}, null]), availableActions: {canJoin: faker.datatype.boolean(), canUpdateParticipation: faker.datatype.boolean(), canCancelParticipation: faker.datatype.boolean(), canRequestConfirmation: faker.datatype.boolean(), canPay: faker.datatype.boolean(), canSettle: faker.datatype.boolean(), canViewPickupQr: faker.datatype.boolean()}, createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdProgressResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyProgress, object>> = {}): ApiResponseTogetherBuyProgress => ({success: faker.datatype.boolean(), data: {status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), totalQuantity: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1}), remainingQuantity: faker.number.int({min: 0}), participantCount: faker.number.int({min: 0}), canRequestConfirmation: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseMock = (overrideResponse: Partial<Extract<ApiResponseGroupBuyViewerCount, object>> = {}): ApiResponseGroupBuyViewerCount => ({success: faker.datatype.boolean(), data: {activeViewerCount: faker.number.int({min: 0}), showFomoBadge: faker.datatype.boolean(), threshold: faker.number.int()}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysProgressResponseMock = (overrideResponse: Partial<Extract<ApiResponseGroupBuyProgressList, object>> = {}): ApiResponseGroupBuyProgressList => ({success: faker.datatype.boolean(), data: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({groupBuyId: faker.number.int(), achievementRate: faker.number.int(), currentQuantity: faker.number.int(), targetQuantity: faker.number.int(), isClosed: faker.datatype.boolean()})), error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdShareResponseMock = (overrideResponse: Partial<Extract<ApiResponseShareMeta, object>> = {}): ApiResponseShareMeta => ({success: faker.datatype.boolean(), data: {shareUrl: faker.string.alpha({length: {min: 10, max: 20}}), title: faker.string.alpha({length: {min: 10, max: 20}}), description: faker.string.alpha({length: {min: 10, max: 20}}), imageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), storeName: faker.string.alpha({length: {min: 10, max: 20}}), deadline: faker.date.past().toISOString().slice(0, 19) + 'Z', pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), pickupTimeEnd: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null])}, error: {}, ...overrideResponse})

export const getPostApiV1SearchResponseMock = (overrideResponse: Partial<Extract<ApiResponseSearchAnalysis, object>> = {}): ApiResponseSearchAnalysis => ({success: faker.helpers.arrayElement([faker.datatype.boolean(), undefined]), data: faker.helpers.arrayElement([{searchCase: faker.helpers.arrayElement(['BOTH_DETECTED','PRODUCT_ONLY','NEIGHBORHOOD_ONLY','NONE_DETECTED'] as const), detectedRegion: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), detectedProduct: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), confidence: faker.number.float({fractionDigits: 2}), uiState: faker.helpers.arrayElement(['RESULTS','EMPTY_CAN_REQUEST','NEED_REGION','NEED_PRODUCT','NEED_BOTH','AMBIGUOUS_CONFIRMATION'] as const), totalCount: faker.number.int(), results: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({id: faker.number.int(), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), dDay: faker.number.int(), dDayLabel: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), regionType: faker.helpers.arrayElement(Object.values(RegionType)), regionLabel: faker.string.alpha({length: {min: 10, max: 20}}), districtType: faker.helpers.arrayElement(Object.values(DistrictType)), districtLabel: faker.string.alpha({length: {min: 10, max: 20}}), productName: faker.string.alpha({length: {min: 10, max: 20}}), price: faker.number.int(), achievementRate: faker.number.int(), currentQuantity: faker.number.int(), targetQuantity: faker.number.int(), pickupDateLabel: faker.string.alpha({length: {min: 10, max: 20}}), deadline: faker.date.past().toISOString().slice(0, 19) + 'Z'})), recommendedStores: faker.helpers.arrayElement([Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({placeId: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), roadAddress: faker.string.alpha({length: {min: 10, max: 20}}), lotAddress: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.number.float({fractionDigits: 2}), longitude: faker.number.float({fractionDigits: 2}), imageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])})), undefined])}, undefined]), error: faker.helpers.arrayElement([{}, null]), ...overrideResponse})

export const getGetApiV1SearchRecentResponseMock = (overrideResponse: Partial<Extract<ApiResponseRecentSearchList, object>> = {}): ApiResponseRecentSearchList => ({success: faker.datatype.boolean(), data: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => (faker.string.alpha({length: {min: 10, max: 20}}))), error: {}, ...overrideResponse})

export const getDeleteApiV1SearchRecentResponseMock = (overrideResponse: Partial<Extract<SuccessNoDataResponse, object>> = {}): SuccessNoDataResponse => ({success: faker.datatype.boolean(), data: {}, error: {}, ...overrideResponse})

export const getDeleteApiV1SearchRecentKeywordResponseMock = (overrideResponse: Partial<Extract<SuccessNoDataResponse, object>> = {}): SuccessNoDataResponse => ({success: faker.datatype.boolean(), data: {}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdCheckoutResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerPaymentCheckout, object>> = {}): ApiResponseOrganizerPaymentCheckout => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), canCreatePaymentOrder: faker.datatype.boolean(), blockingReason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['MIN_QUANTITY_NOT_MET','CONFIRMATION_IN_PROGRESS','CONFIRMATION_NOT_COMPLETE','PAYMENT_DEADLINE_PASSED','ALREADY_PAID'] as const), null]), undefined]), totalQuantity: faker.number.int({min: 1}), totalAmount: faker.number.int({min: 0}), seller: {businessName: faker.string.alpha({length: {min: 10, max: 20}}), representativeName: faker.string.alpha({length: {min: 10, max: 20}}), businessRegistrationNumber: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.string.alpha({length: {min: 10, max: 20}})}, allocations: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({participationId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), quantity: faker.number.int({min: 1}), amount: faker.number.int({min: 0})})), agreements: {orderAndPaymentAgreed: faker.datatype.boolean(), productionNoCancellationAgreed: faker.datatype.boolean(), noShowPickupPolicyAgreed: faker.datatype.boolean(), privacyCollectionAgreed: faker.datatype.boolean(), intermediaryNonInvolvementAgreed: faker.datatype.boolean()}}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdPaymentOrdersResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerPaymentOrderCreated, object>> = {}): ApiResponseOrganizerPaymentOrderCreated => ({success: faker.datatype.boolean(), data: {paymentOrderId: faker.number.int(), merchantUid: faker.string.alpha({length: {min: 10, max: 20}}), orderName: faker.string.alpha({length: {min: 10, max: 20}}), amount: faker.number.int({min: 0}), currency: faker.helpers.arrayElement(['KRW'] as const), storeSubmallMerchantId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, error: {}, ...overrideResponse})

export const getPostApiV1PaymentsPortoneCompleteResponseMock = (overrideResponse: Partial<Extract<ApiResponseOrganizerPaymentConfirmed, object>> = {}): ApiResponseOrganizerPaymentConfirmed => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), paidAt: faker.date.past().toISOString().slice(0, 19) + 'Z', receiptUrl: faker.internet.url(), settlementStarted: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdDissolveResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyRoom, object>> = {}): ApiResponseTogetherBuyRoom => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), organizer: {userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), completedRoomCount: faker.number.int({min: 0})}, store: {storeId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, product: {storeProductId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), imageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), unitPrice: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1})}, pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, progress: {status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), totalQuantity: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1}), remainingQuantity: faker.number.int({min: 0}), participantCount: faker.number.int({min: 0}), canRequestConfirmation: faker.datatype.boolean()}, paymentDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', confirmationDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), isSoloRoom: faker.datatype.boolean(), resaleProhibitionAgreed: faker.datatype.boolean(), myParticipation: faker.helpers.arrayElement([{...{participationId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), role: faker.helpers.arrayElement(Object.values(TogetherBuyParticipantRole)), status: faker.helpers.arrayElement(Object.values(TogetherBuyParticipationStatus)), quantity: faker.number.int({min: 1}), productAmount: faker.number.int(), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), receivedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])},}, null]), availableActions: {canJoin: faker.datatype.boolean(), canUpdateParticipation: faker.datatype.boolean(), canCancelParticipation: faker.datatype.boolean(), canRequestConfirmation: faker.datatype.boolean(), canPay: faker.datatype.boolean(), canSettle: faker.datatype.boolean(), canViewPickupQr: faker.datatype.boolean()}, createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdInvitesResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyInvite, object>> = {}): ApiResponseTogetherBuyInvite => ({success: faker.datatype.boolean(), data: {inviteToken: faker.string.alpha({length: {min: 10, max: 20}}), shareUrl: faker.internet.url(), expiresAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getGetApiV1InvitesInviteTokenResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyInvitePreview, object>> = {}): ApiResponseTogetherBuyInvitePreview => ({success: faker.datatype.boolean(), data: {room: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), organizer: {userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), completedRoomCount: faker.number.int({min: 0})}, store: {storeId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, product: {storeProductId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), imageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), unitPrice: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1})}, pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, progress: {status: faker.helpers.arrayElement(Object.values(TogetherBuyRoomStatus)), totalQuantity: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1}), remainingQuantity: faker.number.int({min: 0}), participantCount: faker.number.int({min: 0}), canRequestConfirmation: faker.datatype.boolean()}, paymentDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', confirmationDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), isSoloRoom: faker.datatype.boolean(), resaleProhibitionAgreed: faker.datatype.boolean(), myParticipation: faker.helpers.arrayElement([{...{participationId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), role: faker.helpers.arrayElement(Object.values(TogetherBuyParticipantRole)), status: faker.helpers.arrayElement(Object.values(TogetherBuyParticipationStatus)), quantity: faker.number.int({min: 1}), productAmount: faker.number.int(), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), receivedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])},}, null]), availableActions: {canJoin: faker.datatype.boolean(), canUpdateParticipation: faker.datatype.boolean(), canCancelParticipation: faker.datatype.boolean(), canRequestConfirmation: faker.datatype.boolean(), canPay: faker.datatype.boolean(), canSettle: faker.datatype.boolean(), canViewPickupQr: faker.datatype.boolean()}, createdAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, ogTitle: faker.string.alpha({length: {min: 10, max: 20}}), ogDescription: faker.string.alpha({length: {min: 10, max: 20}}), ogImageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdParticipantsResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyParticipantRoster, object>> = {}): ApiResponseTogetherBuyParticipantRoster => ({success: faker.datatype.boolean(), data: {organizerParticipationId: faker.number.int(), participants: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({participationId: faker.number.int(), userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), role: faker.helpers.arrayElement(Object.values(TogetherBuyParticipantRole)), status: faker.helpers.arrayElement(Object.values(TogetherBuyParticipationStatus)), quantity: faker.number.int({min: 1}), productAmount: faker.number.int(), confirmationStatus: faker.helpers.arrayElement(Object.values(TogetherBuyConfirmationStatus)), quantityAdjusted: faker.datatype.boolean(), minimumQuantityMet: faker.helpers.arrayElement([faker.datatype.boolean(), undefined])}))}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdDashboardResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyDashboard, object>> = {}): ApiResponseTogetherBuyDashboard => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), organizerUserId: faker.number.int(), totalQuantity: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1}), remainingQuantity: faker.number.int({min: 0}), minimumQuantityMet: faker.datatype.boolean(), confirmationRequested: faker.datatype.boolean(), pickupScheduleChangeRequired: faker.datatype.boolean(), confirmationDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined]), paymentDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})

export const getPutApiV1GroupBuysGroupBuyIdPickupResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyPickupScheduleChange, object>> = {}): ApiResponseTogetherBuyPickupScheduleChange => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, paymentDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdDissolutionResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyRoomDissolution, object>> = {}): ApiResponseTogetherBuyRoomDissolution => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(['CLOSED'] as const), dissolvedAt: faker.date.past().toISOString().slice(0, 19) + 'Z'}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdWaitingResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyWaiting, object>> = {}): ApiResponseTogetherBuyWaiting => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), quantity: faker.number.int(), amount: faker.number.int(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), status: faker.string.alpha({length: {min: 10, max: 20}}), totalQuantity: faker.number.int(), minQuantity: faker.number.int(), maxQuantity: faker.number.int(), pickupScheduleChangeRequired: faker.datatype.boolean(), paymentDeadline: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdEntryStatusResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyRoomEntry, object>> = {}): ApiResponseTogetherBuyRoomEntry => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), entryStatus: faker.helpers.arrayElement(['OPEN','FULL','PAYMENT_LOCKED','EXPIRED','CLOSED'] as const), alternativeActions: faker.helpers.arrayElements(['CREATE_TOGETHER_BUY','BUY_ALONE'] as const)}, error: {}, pickupSlotStart: faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), undefined]), pickupSlotEnd: faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), undefined]), ...overrideResponse})

export const getPostApiV1GroupBuysGroupBuyIdConfirmationsResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyConfirmation, object>> = {}): ApiResponseTogetherBuyConfirmation => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), status: faker.helpers.arrayElement(['REQUESTED'] as const), confirmationDeadline: faker.date.past().toISOString().slice(0, 19) + 'Z', confirmedParticipantCount: faker.number.int({min: 0}), pendingParticipantCount: faker.number.int({min: 0})}, error: {}, ...overrideResponse})


export const getGetApiV1GroupBuysMockHandler = (overrideResponse?: ApiResponseGroupBuyFeedPageResponse | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseGroupBuyFeedPageResponse> | ApiResponseGroupBuyFeedPageResponse), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysMockHandler = (overrideResponse?: ApiResponseTogetherBuyRoomCreated | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuyRoomCreated> | ApiResponseTogetherBuyRoomCreated), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysResponseMock(),
      { status: 201
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdMockHandler = (overrideResponse?: ApiResponseTogetherBuyRoom | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyRoom> | ApiResponseTogetherBuyRoom), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1GroupBuysGroupBuyIdMockHandler = (overrideResponse?: ApiResponseTogetherBuyRoom | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseTogetherBuyRoom> | ApiResponseTogetherBuyRoom), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/group-buys/:groupBuyId', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1GroupBuysGroupBuyIdResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdProgressMockHandler = (overrideResponse?: ApiResponseTogetherBuyProgress | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyProgress> | ApiResponseTogetherBuyProgress), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/progress', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdProgressResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatMockHandler = (overrideResponse?: ApiResponseGroupBuyViewerCount | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseGroupBuyViewerCount> | ApiResponseGroupBuyViewerCount), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/viewers/heartbeat', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysProgressMockHandler = (overrideResponse?: ApiResponseGroupBuyProgressList | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseGroupBuyProgressList> | ApiResponseGroupBuyProgressList), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/progress', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysProgressResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdShareMockHandler = (overrideResponse?: ApiResponseShareMeta | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseShareMeta> | ApiResponseShareMeta), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/share', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdShareResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1SearchMockHandler = (overrideResponse?: ApiResponseSearchAnalysis | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseSearchAnalysis> | ApiResponseSearchAnalysis), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/search', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1SearchResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1SearchRecentMockHandler = (overrideResponse?: ApiResponseRecentSearchList | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseRecentSearchList> | ApiResponseRecentSearchList), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/search/recent', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1SearchRecentResponseMock(),
      { status: 200
      })
  }, options)
}

export const getDeleteApiV1SearchRecentMockHandler = (overrideResponse?: SuccessNoDataResponse | ((info: Parameters<Parameters<typeof http.delete>[1]>[0]) => Promise<SuccessNoDataResponse> | SuccessNoDataResponse), options?: RequestHandlerOptions) => {
  return http.delete('*/api/v1/search/recent', async (info: Parameters<Parameters<typeof http.delete>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getDeleteApiV1SearchRecentResponseMock(),
      { status: 200
      })
  }, options)
}

export const getDeleteApiV1SearchRecentKeywordMockHandler = (overrideResponse?: SuccessNoDataResponse | ((info: Parameters<Parameters<typeof http.delete>[1]>[0]) => Promise<SuccessNoDataResponse> | SuccessNoDataResponse), options?: RequestHandlerOptions) => {
  return http.delete('*/api/v1/search/recent/:keyword', async (info: Parameters<Parameters<typeof http.delete>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getDeleteApiV1SearchRecentKeywordResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdCheckoutMockHandler = (overrideResponse?: ApiResponseOrganizerPaymentCheckout | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseOrganizerPaymentCheckout> | ApiResponseOrganizerPaymentCheckout), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/checkout', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdCheckoutResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdPaymentOrdersMockHandler = (overrideResponse?: ApiResponseOrganizerPaymentOrderCreated | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseOrganizerPaymentOrderCreated> | ApiResponseOrganizerPaymentOrderCreated), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/payment-orders', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdPaymentOrdersResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1PaymentsPortoneCompleteMockHandler = (overrideResponse?: ApiResponseOrganizerPaymentConfirmed | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseOrganizerPaymentConfirmed> | ApiResponseOrganizerPaymentConfirmed), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/payments/portone/complete', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1PaymentsPortoneCompleteResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdDissolveMockHandler = (overrideResponse?: ApiResponseTogetherBuyRoom | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuyRoom> | ApiResponseTogetherBuyRoom), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/dissolve', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdDissolveResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdInvitesMockHandler = (overrideResponse?: ApiResponseTogetherBuyInvite | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuyInvite> | ApiResponseTogetherBuyInvite), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/invites', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdInvitesResponseMock(),
      { status: 201
      })
  }, options)
}

export const getGetApiV1InvitesInviteTokenMockHandler = (overrideResponse?: ApiResponseTogetherBuyInvitePreview | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyInvitePreview> | ApiResponseTogetherBuyInvitePreview), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/invites/:inviteToken', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1InvitesInviteTokenResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdParticipantsMockHandler = (overrideResponse?: ApiResponseTogetherBuyParticipantRoster | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyParticipantRoster> | ApiResponseTogetherBuyParticipantRoster), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/participants', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdParticipantsResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdDashboardMockHandler = (overrideResponse?: ApiResponseTogetherBuyDashboard | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyDashboard> | ApiResponseTogetherBuyDashboard), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/dashboard', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdDashboardResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPutApiV1GroupBuysGroupBuyIdPickupMockHandler = (overrideResponse?: ApiResponseTogetherBuyPickupScheduleChange | ((info: Parameters<Parameters<typeof http.put>[1]>[0]) => Promise<ApiResponseTogetherBuyPickupScheduleChange> | ApiResponseTogetherBuyPickupScheduleChange), options?: RequestHandlerOptions) => {
  return http.put('*/api/v1/group-buys/:groupBuyId/pickup', async (info: Parameters<Parameters<typeof http.put>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPutApiV1GroupBuysGroupBuyIdPickupResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdDissolutionMockHandler = (overrideResponse?: ApiResponseTogetherBuyRoomDissolution | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuyRoomDissolution> | ApiResponseTogetherBuyRoomDissolution), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/dissolution', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdDissolutionResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdWaitingMockHandler = (overrideResponse?: ApiResponseTogetherBuyWaiting | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyWaiting> | ApiResponseTogetherBuyWaiting), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/waiting', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdWaitingResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdEntryStatusMockHandler = (overrideResponse?: ApiResponseTogetherBuyRoomEntry | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyRoomEntry> | ApiResponseTogetherBuyRoomEntry), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/entry-status', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdEntryStatusResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1GroupBuysGroupBuyIdConfirmationsMockHandler = (overrideResponse?: ApiResponseTogetherBuyConfirmation | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseTogetherBuyConfirmation> | ApiResponseTogetherBuyConfirmation), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/group-buys/:groupBuyId/confirmations', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1GroupBuysGroupBuyIdConfirmationsResponseMock(),
      { status: 201
      })
  }, options)
}
export const getGroupBuyMock = () => [
  getGetApiV1GroupBuysMockHandler(),
  getPostApiV1GroupBuysMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdMockHandler(),
  getPatchApiV1GroupBuysGroupBuyIdMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdProgressMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdViewersHeartbeatMockHandler(),
  getGetApiV1GroupBuysProgressMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdShareMockHandler(),
  getPostApiV1SearchMockHandler(),
  getGetApiV1SearchRecentMockHandler(),
  getDeleteApiV1SearchRecentMockHandler(),
  getDeleteApiV1SearchRecentKeywordMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdCheckoutMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdPaymentOrdersMockHandler(),
  getPostApiV1PaymentsPortoneCompleteMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdDissolveMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdInvitesMockHandler(),
  getGetApiV1InvitesInviteTokenMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdParticipantsMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdDashboardMockHandler(),
  getPutApiV1GroupBuysGroupBuyIdPickupMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdDissolutionMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdWaitingMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdEntryStatusMockHandler(),
  getPostApiV1GroupBuysGroupBuyIdConfirmationsMockHandler()
]
