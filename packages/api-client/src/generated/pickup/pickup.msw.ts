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
  ApiResponseNearestPickupQr,
  ApiResponsePickupInfo,
  ApiResponseQrCode,
  ApiResponseRoomPickupVerification,
  ApiResponseShakeQrSetting,
  ApiResponseTodayOrganizerPickups,
  ApiResponseTogetherBuyPickupGuide,
  ApiResponseTogetherBuyPickupQr
} from '../api.schemas';


export const getGetApiV1ParticipationsParticipationIdPickupResponseMock = (overrideResponse: Partial<Extract<ApiResponsePickupInfo, object>> = {}): ApiResponsePickupInfo => ({success: faker.datatype.boolean(), data: {participationId: faker.number.int(), availabilityStatus: faker.helpers.arrayElement(['LOCKED','AVAILABLE','PICKED_UP'] as const), pickupStatus: faker.helpers.arrayElement(['NOT_READY','READY','PICKED_UP','NO_SHOW'] as const), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.string.alpha({length: {min: 10, max: 20}}), storePhone: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), transitInfo: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), null]), productName: faker.string.alpha({length: {min: 10, max: 20}}), quantity: faker.number.int(), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), remainingMinutes: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined]), pickedUpAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1ParticipationsParticipationIdQrResponseMock = (overrideResponse: Partial<Extract<ApiResponseQrCode, object>> = {}): ApiResponseQrCode => ({success: faker.datatype.boolean(), data: {participationId: faker.number.int(), reservationNumber: faker.string.alpha({length: {min: 10, max: 20}}), availabilityStatus: faker.helpers.arrayElement(['LOCKED','AVAILABLE','PICKED_UP'] as const), pickupStatus: faker.helpers.arrayElement(['NOT_READY','READY','PICKED_UP','NO_SHOW'] as const), userName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), productName: faker.string.alpha({length: {min: 10, max: 20}}), quantity: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), qrCode: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.uuid(), null]), undefined]), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), dDay: faker.number.int(), pickedUpAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1PickupsMeNearestQrResponseMock = (overrideResponse: Partial<Extract<ApiResponseNearestPickupQr, object>> = {}): ApiResponseNearestPickupQr => ({success: faker.datatype.boolean(), data: {hasCandidate: faker.datatype.boolean(), hasMultipleToday: faker.datatype.boolean(), reason: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.helpers.arrayElement(['NO_AVAILABLE_PICKUP','ONLY_FUTURE_PICKUP'] as const), null]), undefined]), item: faker.helpers.arrayElement([faker.helpers.arrayElement([{participationId: faker.number.int(), reservationNumber: faker.string.alpha({length: {min: 10, max: 20}}), availabilityStatus: faker.helpers.arrayElement(['LOCKED','AVAILABLE','PICKED_UP'] as const), pickupStatus: faker.helpers.arrayElement(['NOT_READY','READY','PICKED_UP','NO_SHOW'] as const), userName: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), productName: faker.string.alpha({length: {min: 10, max: 20}}), quantity: faker.number.int(), storeName: faker.string.alpha({length: {min: 10, max: 20}}), storeAddress: faker.string.alpha({length: {min: 10, max: 20}}), pickupLocation: faker.string.alpha({length: {min: 10, max: 20}}), qrCode: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.uuid(), null]), undefined]), pickupDate: faker.date.past().toISOString().slice(0, 10), pickupTimeStart: faker.string.alpha({length: {min: 10, max: 20}}), pickupTimeEnd: faker.string.alpha({length: {min: 10, max: 20}}), dDay: faker.number.int(), pickedUpAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])},null,]), null])}, error: {}, ...overrideResponse})

export const getPostApiV1PickupsQrCodeVerifyResponseMock = (overrideResponse: Partial<Extract<ApiResponseRoomPickupVerification, object>> = {}): ApiResponseRoomPickupVerification => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), roomPickupStatus: faker.helpers.arrayElement(['USED'] as const), pickedUpAt: faker.date.past().toISOString().slice(0, 19) + 'Z', pickupProcessedByUserId: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.int(), null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdPickupResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyPickupGuide, object>> = {}): ApiResponseTogetherBuyPickupGuide => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), organizer: {userId: faker.number.int(), nickname: faker.string.alpha({length: {min: 10, max: 20}}), completedRoomCount: faker.number.int({min: 0})}, store: {storeId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), latitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), longitude: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.number.float({fractionDigits: 2}), null]), undefined]), thumbnailUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, product: {storeProductId: faker.number.int(), name: faker.string.alpha({length: {min: 10, max: 20}}), imageUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), unitPrice: faker.number.int({min: 0}), minQuantity: faker.number.int({min: 1}), maxQuantity: faker.number.int({min: 1})}, pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, totalQuantity: faker.number.int({min: 1}), organizerContact: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), qrAvailableAt: faker.date.past().toISOString().slice(0, 19) + 'Z', roomPickupStatus: faker.helpers.arrayElement(['SCHEDULED','AVAILABLE','USED','EXPIRED'] as const)}, error: {}, ...overrideResponse})

export const getGetApiV1GroupBuysGroupBuyIdPickupQrResponseMock = (overrideResponse: Partial<Extract<ApiResponseTogetherBuyPickupQr, object>> = {}): ApiResponseTogetherBuyPickupQr => ({success: faker.datatype.boolean(), data: {groupBuyId: faker.number.int(), qrCode: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.uuid(), null]), undefined]), availableAt: faker.date.past().toISOString().slice(0, 19) + 'Z', active: faker.datatype.boolean(), used: faker.datatype.boolean(), usedAt: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.date.past().toISOString().slice(0, 19) + 'Z', null]), undefined])}, error: {}, ...overrideResponse})

export const getGetApiV1PickupsMeTodayResponseMock = (overrideResponse: Partial<Extract<ApiResponseTodayOrganizerPickups, object>> = {}): ApiResponseTodayOrganizerPickups => ({success: faker.datatype.boolean(), data: {pickups: Array.from({ length: faker.number.int({min: 1, max: 10}) }, (_, i) => i + 1).map(() => ({groupBuyId: faker.number.int(), productName: faker.string.alpha({length: {min: 10, max: 20}}), storeName: faker.string.alpha({length: {min: 10, max: 20}}), pickup: {date: faker.date.past().toISOString().slice(0, 10), slotStart: faker.string.alpha({length: {min: 10, max: 20}}), slotEnd: faker.string.alpha({length: {min: 10, max: 20}}), address: faker.string.alpha({length: {min: 10, max: 20}}), mapUrl: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined]), phoneNumber: faker.helpers.arrayElement([faker.helpers.arrayElement([faker.string.alpha({length: {min: 10, max: 20}}), null]), undefined])}, qrActive: faker.datatype.boolean()}))}, error: {}, ...overrideResponse})

export const getGetApiV1UsersMeShakeQrSettingResponseMock = (overrideResponse: Partial<Extract<ApiResponseShakeQrSetting, object>> = {}): ApiResponseShakeQrSetting => ({success: faker.datatype.boolean(), data: {enabled: faker.datatype.boolean(), canOpenTodayPickupQr: faker.datatype.boolean()}, error: {}, ...overrideResponse})

export const getPatchApiV1UsersMeShakeQrSettingResponseMock = (overrideResponse: Partial<Extract<ApiResponseShakeQrSetting, object>> = {}): ApiResponseShakeQrSetting => ({success: faker.datatype.boolean(), data: {enabled: faker.datatype.boolean(), canOpenTodayPickupQr: faker.datatype.boolean()}, error: {}, ...overrideResponse})


export const getGetApiV1ParticipationsParticipationIdPickupMockHandler = (overrideResponse?: ApiResponsePickupInfo | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponsePickupInfo> | ApiResponsePickupInfo), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/participations/:participationId/pickup', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1ParticipationsParticipationIdPickupResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1ParticipationsParticipationIdQrMockHandler = (overrideResponse?: ApiResponseQrCode | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseQrCode> | ApiResponseQrCode), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/participations/:participationId/qr', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1ParticipationsParticipationIdQrResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1PickupsMeNearestQrMockHandler = (overrideResponse?: ApiResponseNearestPickupQr | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseNearestPickupQr> | ApiResponseNearestPickupQr), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/pickups/me/nearest-qr', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1PickupsMeNearestQrResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPostApiV1PickupsQrCodeVerifyMockHandler = (overrideResponse?: ApiResponseRoomPickupVerification | ((info: Parameters<Parameters<typeof http.post>[1]>[0]) => Promise<ApiResponseRoomPickupVerification> | ApiResponseRoomPickupVerification), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/pickups/:qrCode/verify', async (info: Parameters<Parameters<typeof http.post>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPostApiV1PickupsQrCodeVerifyResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdPickupMockHandler = (overrideResponse?: ApiResponseTogetherBuyPickupGuide | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyPickupGuide> | ApiResponseTogetherBuyPickupGuide), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/pickup', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdPickupResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1GroupBuysGroupBuyIdPickupQrMockHandler = (overrideResponse?: ApiResponseTogetherBuyPickupQr | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTogetherBuyPickupQr> | ApiResponseTogetherBuyPickupQr), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/group-buys/:groupBuyId/pickup/qr', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1GroupBuysGroupBuyIdPickupQrResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1PickupsMeTodayMockHandler = (overrideResponse?: ApiResponseTodayOrganizerPickups | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseTodayOrganizerPickups> | ApiResponseTodayOrganizerPickups), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/pickups/me/today', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1PickupsMeTodayResponseMock(),
      { status: 200
      })
  }, options)
}

export const getGetApiV1UsersMeShakeQrSettingMockHandler = (overrideResponse?: ApiResponseShakeQrSetting | ((info: Parameters<Parameters<typeof http.get>[1]>[0]) => Promise<ApiResponseShakeQrSetting> | ApiResponseShakeQrSetting), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/users/me/shake-qr-setting', async (info: Parameters<Parameters<typeof http.get>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getGetApiV1UsersMeShakeQrSettingResponseMock(),
      { status: 200
      })
  }, options)
}

export const getPatchApiV1UsersMeShakeQrSettingMockHandler = (overrideResponse?: ApiResponseShakeQrSetting | ((info: Parameters<Parameters<typeof http.patch>[1]>[0]) => Promise<ApiResponseShakeQrSetting> | ApiResponseShakeQrSetting), options?: RequestHandlerOptions) => {
  return http.patch('*/api/v1/users/me/shake-qr-setting', async (info: Parameters<Parameters<typeof http.patch>[1]>[0]) => {


    return HttpResponse.json(overrideResponse !== undefined
    ? (typeof overrideResponse === "function" ? await overrideResponse(info) : overrideResponse)
    : getPatchApiV1UsersMeShakeQrSettingResponseMock(),
      { status: 200
      })
  }, options)
}
export const getPickupMock = () => [
  getGetApiV1ParticipationsParticipationIdPickupMockHandler(),
  getGetApiV1ParticipationsParticipationIdQrMockHandler(),
  getGetApiV1PickupsMeNearestQrMockHandler(),
  getPostApiV1PickupsQrCodeVerifyMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdPickupMockHandler(),
  getGetApiV1GroupBuysGroupBuyIdPickupQrMockHandler(),
  getGetApiV1PickupsMeTodayMockHandler(),
  getGetApiV1UsersMeShakeQrSettingMockHandler(),
  getPatchApiV1UsersMeShakeQrSettingMockHandler()
]
