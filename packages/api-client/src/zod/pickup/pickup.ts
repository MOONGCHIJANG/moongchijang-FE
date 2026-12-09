/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * v2에서는 총대가 방 단위로 픽업하므로 `GET /api/v1/group-buys/{groupBuyId}/pickup`을 사용한다.
 * @deprecated
 * @summary 참여자별 픽업 안내 조회 (v1 레거시)
 */
export const GetApiV1ParticipationsParticipationIdPickupParams = zod.object({
  participationId: zod.number(),
});

export const GetApiV1ParticipationsParticipationIdPickupResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    participationId: zod.number(),
    availabilityStatus: zod.enum(['LOCKED', 'AVAILABLE', 'PICKED_UP']),
    pickupStatus: zod.enum(['NOT_READY', 'READY', 'PICKED_UP', 'NO_SHOW']),
    storeName: zod.string(),
    storeAddress: zod.string(),
    storePhone: zod.string().nullish(),
    latitude: zod.number().nullish(),
    longitude: zod.number().nullish(),
    transitInfo: zod
      .string()
      .nullish()
      .describe('대중교통 안내. 현재 저장 원천이 없으면 null'),
    thumbnailUrl: zod
      .string()
      .nullable()
      .describe('픽업 안내 상단 카드 이미지 URL'),
    productName: zod.string(),
    quantity: zod.number(),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}),
    pickupTimeEnd: zod.iso.time({}),
    pickupLocation: zod.string(),
    remainingMinutes: zod
      .number()
      .nullish()
      .describe('당일 픽업 종료까지 남은 분. 당일이 아니면 null'),
    pickedUpAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe("UTC 기준 픽업 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
  }),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 참여자 QR을 발급하지 않는다. 총대만 `GET /api/v1/group-buys/{groupBuyId}/pickup/qr`을 호출할 수 있다.
 * @deprecated
 * @summary 참여자별 QR 코드 조회 (v1 레거시)
 */
export const GetApiV1ParticipationsParticipationIdQrParams = zod.object({
  participationId: zod.number(),
});

export const GetApiV1ParticipationsParticipationIdQrResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    participationId: zod.number(),
    reservationNumber: zod
      .string()
      .describe('예약 번호. 참여 id 기반 표시값. 예) MCJ-P000123'),
    availabilityStatus: zod.enum(['LOCKED', 'AVAILABLE', 'PICKED_UP']),
    pickupStatus: zod.enum(['NOT_READY', 'READY', 'PICKED_UP', 'NO_SHOW']),
    userName: zod.string().nullish().describe('참여자 닉네임'),
    productName: zod.string(),
    quantity: zod.number(),
    storeName: zod.string(),
    storeAddress: zod.string(),
    pickupLocation: zod.string(),
    qrCode: zod.uuid().nullish(),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}).describe('픽업 시작 시각. 예) 13:00'),
    pickupTimeEnd: zod.iso.time({}).describe('픽업 종료 시각. 예) 17:00'),
    dDay: zod
      .number()
      .describe(
        'KST 기준 픽업일까지 남은 날짜. 당일이면 0, 지난 픽업일이면 음수',
      ),
    pickedUpAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe("UTC 기준 픽업 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 피드 진입 시 사용자의 가장 가까운 픽업 QR 후보를 조회한다.
당일 픽업 예정 건이 있으면 픽업 시작 시간이 가장 빠른 건을 반환하고,
당일 건이 여러 개면 hasMultipleToday=true로 내려준다.
당일 픽업 건이 없고 향후 픽업 예정 건만 있으면 LOCKED 상태와 qrCode=null로 반환한다.

 * @deprecated
 * @summary 참여자별 가장 가까운 픽업 QR 조회 (v1 레거시)
 */
export const GetApiV1PickupsMeNearestQrResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    hasCandidate: zod.boolean().describe('표시 가능한 픽업 후보가 있으면 true'),
    hasMultipleToday: zod
      .boolean()
      .describe('당일 픽업 예정 건이 2개 이상이면 true'),
    reason: zod
      .enum(['NO_AVAILABLE_PICKUP', 'ONLY_FUTURE_PICKUP'])
      .nullish()
      .describe('후보가 없거나 QR이 잠긴 사유'),
    item: zod
      .object({
        participationId: zod.number(),
        reservationNumber: zod
          .string()
          .describe('예약 번호. 참여 id 기반 표시값. 예) MCJ-P000123'),
        availabilityStatus: zod
          .enum(['LOCKED', 'AVAILABLE', 'PICKED_UP'])
          .describe('당일 00시 이후 QR 사용 가능 시 AVAILABLE'),
        pickupStatus: zod.enum(['NOT_READY', 'READY', 'PICKED_UP', 'NO_SHOW']),
        userName: zod.string().nullish().describe('참여자 닉네임'),
        productName: zod.string(),
        quantity: zod.number(),
        storeName: zod.string(),
        storeAddress: zod.string(),
        pickupLocation: zod.string(),
        qrCode: zod.uuid().nullish().describe('LOCKED 상태에서는 null'),
        pickupDate: zod.iso.date(),
        pickupTimeStart: zod.iso.time({}).describe('픽업 시작 시각. 예) 13:00'),
        pickupTimeEnd: zod.iso.time({}).describe('픽업 종료 시각. 예) 17:00'),
        dDay: zod
          .number()
          .describe(
            'KST 기준 픽업일까지 남은 날짜. 당일이면 0, 지난 픽업일이면 음수',
          ),
        pickedUpAt: zod.iso.datetime({ offset: true }).nullish(),
      })
      .nullable(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 현재 활성 역할이 SELLER 또는 ADMIN일 때만 호출할 수 있다.
v2 QR은 방(주문) 단위 1개이며 픽업일 00시부터 총대에게만 노출된다. 1회 사용 후 무효화된다.
SELLER는 본인 매장 방만 처리할 수 있고, ADMIN은 운영 대리 처리할 수 있다.

 * @summary 방 단위 QR 스캔 검증 및 총대 픽업 처리
 */
export const PostApiV1PickupsQrCodeVerifyParams = zod.object({
  qrCode: zod.uuid(),
});

export const PostApiV1PickupsQrCodeVerifyResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    roomPickupStatus: zod.enum(['USED']),
    pickedUpAt: zod.iso.datetime({ offset: true }),
    pickupProcessedByUserId: zod.number().nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 참여자는 수령 예정 정보와 총대 연락 수단을, 총대는 픽업에 필요한 매장·수량·QR 활성 시각을 조회한다. 참여자 QR은 제공하지 않는다.
 * @summary 방 단위 픽업 안내 조회
 */
export const GetApiV1GroupBuysGroupBuyIdPickupParams = zod.object({
  groupBuyId: zod.number(),
});

export const getApiV1GroupBuysGroupBuyIdPickupResponseDataOrganizerCompletedRoomCountMin = 0;

export const getApiV1GroupBuysGroupBuyIdPickupResponseDataProductUnitPriceMin = 0;

export const GetApiV1GroupBuysGroupBuyIdPickupResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    organizer: zod.object({
      userId: zod.number(),
      nickname: zod.string(),
      completedRoomCount: zod
        .number()
        .min(
          getApiV1GroupBuysGroupBuyIdPickupResponseDataOrganizerCompletedRoomCountMin,
        )
        .describe('총대 완료 방 수. 신고 누적은 본인 외에 공개하지 않는다.'),
    }),
    store: zod.object({
      storeId: zod.number(),
      name: zod.string(),
      address: zod.string(),
      phoneNumber: zod.string().nullish(),
      latitude: zod.number().nullish(),
      longitude: zod.number().nullish(),
      thumbnailUrl: zod.string().nullish(),
    }),
    product: zod.object({
      storeProductId: zod.number(),
      name: zod.string(),
      imageUrl: zod.string().nullish(),
      unitPrice: zod
        .number()
        .min(getApiV1GroupBuysGroupBuyIdPickupResponseDataProductUnitPriceMin),
      minQuantity: zod.number().min(1),
      maxQuantity: zod.number().min(1),
    }),
    pickup: zod.object({
      date: zod.iso.date(),
      slotStart: zod.iso.time({}),
      slotEnd: zod.iso.time({}),
      address: zod.string(),
      mapUrl: zod.string().nullish(),
      phoneNumber: zod.string().nullish(),
    }),
    totalQuantity: zod.number().min(1),
    organizerContact: zod
      .string()
      .nullish()
      .describe('참여자에게만 노출할 총대 연락 수단'),
    qrAvailableAt: zod.iso.datetime({ offset: true }),
    roomPickupStatus: zod.enum(['SCHEDULED', 'AVAILABLE', 'USED', 'EXPIRED']),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대만 호출할 수 있다. QR은 픽업일 00:00부터 활성화되며 방당 1개만 존재하고 매장 스캔 후 1회 사용으로 무효화된다.
응답의 `availableAt` 이전에는 `qrCode`가 null이며, 프론트는 활성 안내를 표시해야 한다.

 * @summary 총대 전용 방 픽업 QR 조회
 */
export const GetApiV1GroupBuysGroupBuyIdPickupQrParams = zod.object({
  groupBuyId: zod.number(),
});

export const GetApiV1GroupBuysGroupBuyIdPickupQrResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    qrCode: zod
      .uuid()
      .nullish()
      .describe('활성 시에만 제공하는 방 단위 1회용 QR 토큰'),
    availableAt: zod.iso.datetime({ offset: true }),
    active: zod.boolean(),
    used: zod.boolean(),
    usedAt: zod.iso.datetime({ offset: true }).nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 오늘 픽업일인 총대의 방 목록을 반환한다. 흔들기 QR 기능은 이 목록이 비어 있지 않고 설정이 켜진 경우에만 노출한다.
 * @summary 오늘 총대 픽업 대상 조회
 */
export const GetApiV1PickupsMeTodayResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    pickups: zod.array(
      zod.object({
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
        pickup: zod.object({
          date: zod.iso.date(),
          slotStart: zod.iso.time({}),
          slotEnd: zod.iso.time({}),
          address: zod.string(),
          mapUrl: zod.string().nullish(),
          phoneNumber: zod.string().nullish(),
        }),
        qrActive: zod.boolean(),
      }),
    ),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 흔들기 QR 설정 조회
 */
export const GetApiV1UsersMeShakeQrSettingResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    enabled: zod.boolean(),
    canOpenTodayPickupQr: zod
      .boolean()
      .describe(
        '오늘 총대 픽업 대상이 있어 QR 열기 동작을 수행할 수 있는지 여부',
      ),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 설정이 켜져 있어도 오늘 총대 픽업 대상이 없으면 QR을 자동으로 열지 않는다.
 * @summary 흔들기 QR 설정 변경
 */
export const PatchApiV1UsersMeShakeQrSettingBody = zod.object({
  enabled: zod.boolean(),
});

export const PatchApiV1UsersMeShakeQrSettingResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    enabled: zod.boolean(),
    canOpenTodayPickupQr: zod
      .boolean()
      .describe(
        '오늘 총대 픽업 대상이 있어 QR 열기 동작을 수행할 수 있는지 여부',
      ),
  }),
  error: zod.unknown().nullable(),
});
