/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * v2에서는 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 내 참여 내역 상태별 조회 (v1 레거시)
 */
export const GetApiV1UsersMeParticipationsQueryParams = zod.object({
  status: zod
    .enum([
      'IN_PROGRESS',
      'PICKUP_WAITING',
      'PICKUP_COMPLETED',
      'CANCELLED_OR_REFUNDED',
    ])
    .describe(
      'IN_PROGRESS=진행 중 \/ PICKUP_WAITING=픽업 대기 \/ PICKUP_COMPLETED=픽업 완료 \/ CANCELLED_OR_REFUNDED=환불·취소',
    ),
});

export const getApiV1UsersMeParticipationsResponseDataItemAchievementRateMin = 0;
export const getApiV1UsersMeParticipationsResponseDataItemAchievementRateMax = 100;

export const GetApiV1UsersMeParticipationsResponse = zod.object({
  success: zod.boolean(),
  data: zod.array(
    zod.object({
      participationId: zod.number(),
      groupBuyId: zod.number(),
      thumbnailUrl: zod.string().nullable().describe('카드 상품 이미지 URL'),
      productName: zod.string(),
      participationStatus: zod.enum([
        'PENDING',
        'PAID_WAITING_GOAL',
        'CONFIRMED',
        'CANCELLED',
        'REFUND_PENDING',
        'REFUNDED',
      ]),
      achievementRate: zod
        .number()
        .min(getApiV1UsersMeParticipationsResponseDataItemAchievementRateMin)
        .max(getApiV1UsersMeParticipationsResponseDataItemAchievementRateMax)
        .describe('현재 수량 기준 달성률'),
      achievementStatus: zod.enum(['BEFORE_ACHIEVED', 'ACHIEVED']),
      displayStatus: zod
        .enum([
          'PICKED_UP',
          'PAID_WAITING_GOAL',
          'CONFIRMED',
          'REFUND_PENDING',
          'REFUNDED',
          'PENDING',
          'CANCELLED',
        ])
        .describe('픽업\/참여 상태 조합 기반 화면 표시 상태'),
      storeName: zod.string(),
      pickupDate: zod.iso.date(),
      pickupTimeStart: zod.iso.time({}),
      pickupTimeEnd: zod.iso.time({}),
      pickupLocation: zod.string(),
      paymentAmount: zod.number(),
      paidAt: zod.iso
        .datetime({ offset: true })
        .nullable()
        .describe('주문 상세 결제 날짜'),
      paymentMethod: zod.string().nullable().describe('결제 내역 결제 수단'),
      quantity: zod.number(),
      pickupStatus: zod.enum(['NOT_READY', 'READY', 'PICKED_UP', 'NO_SHOW']),
      dDay: zod.number().describe('공구 마감일까지 남은 일수'),
      canCancel: zod
        .boolean()
        .describe(
          'PAID_WAITING_GOAL 참여이고 APPROVED 결제 주문이 있으면 true',
        ),
      canViewPickup: zod
        .boolean()
        .describe(
          '참여 확정 후 픽업 미완료이면 \/api\/v1\/participations\/{participationId}\/pickup 호출 가능',
        ),
      canViewQr: zod
        .boolean()
        .describe(
          '참여 확정 후 픽업 미완료이면 \/api\/v1\/participations\/{participationId}\/qr 호출 가능. 픽업일 전에는 QR API가 LOCKED를 반환',
        ),
      qrAvailability: zod.enum([
        'UNAVAILABLE',
        'LOCKED',
        'AVAILABLE',
        'PICKED_UP',
      ]),
    }),
  ),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 모집·결제·정산을 하나의 `IN_PROGRESS` 구간으로 보는 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 진행 중 탭 참여 공구 목록 조회 (v1 레거시)
 */
export const getApiV1UsersMeParticipationsInProgressQueryPageDefault = 1;

export const getApiV1UsersMeParticipationsInProgressQuerySizeDefault = 20;
export const getApiV1UsersMeParticipationsInProgressQuerySizeMax = 100;

export const GetApiV1UsersMeParticipationsInProgressQueryParams = zod.object({
  page: zod
    .number()
    .min(1)
    .default(getApiV1UsersMeParticipationsInProgressQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1UsersMeParticipationsInProgressQuerySizeMax)
    .default(getApiV1UsersMeParticipationsInProgressQuerySizeDefault),
});

export const GetApiV1UsersMeParticipationsInProgressResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        participationId: zod.number(),
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
        pickupAt: zod.iso.datetime({ offset: true }),
        paidAmount: zod.number(),
        quantity: zod.number(),
        achievementRate: zod.number().describe('0~100 정수 퍼센트'),
        dDay: zod.number().describe('마감일까지 남은 일수'),
        participatedAt: zod.iso.datetime({ offset: true }),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 `PICKUP` 구간의 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 픽업 대기 탭 참여 완료 공구 이력 조회 (v1 레거시)
 */
export const getApiV1UsersMeParticipationsPickupWaitingQueryPageDefault = 1;

export const getApiV1UsersMeParticipationsPickupWaitingQuerySizeDefault = 20;
export const getApiV1UsersMeParticipationsPickupWaitingQuerySizeMax = 100;

export const GetApiV1UsersMeParticipationsPickupWaitingQueryParams = zod.object(
  {
    page: zod
      .number()
      .min(1)
      .default(getApiV1UsersMeParticipationsPickupWaitingQueryPageDefault)
      .describe('페이지 번호 (1부터 시작)'),
    size: zod
      .number()
      .max(getApiV1UsersMeParticipationsPickupWaitingQuerySizeMax)
      .default(getApiV1UsersMeParticipationsPickupWaitingQuerySizeDefault),
  },
);

export const GetApiV1UsersMeParticipationsPickupWaitingResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        participationId: zod.number(),
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
        pickupAt: zod.iso.datetime({ offset: true }),
        paidAmount: zod.number(),
        quantity: zod.number(),
        isClosed: zod.boolean().describe('마감 공구 여부'),
        participatedAt: zod.iso.datetime({ offset: true }),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 내 공구 개설 요청 내역 조회
 */
export const GetApiV1UsersMeGroupBuyRequestsResponse = zod.object({
  success: zod.boolean(),
  data: zod.array(
    zod.object({
      productName: zod.string(),
      status: zod.enum([
        'REQUEST_RECEIVED',
        'IN_REVIEW',
        'STORE_CONFIRMING',
        'COMPLETED',
        'UNAVAILABLE',
      ]),
      storeName: zod.string(),
      requestId: zod.number(),
    }),
  ),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 `GET /api/v1/users/me/together-buys/summary`를 사용한다.
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */
export const GetApiV1UsersMeTabsCountsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    inProgressCount: zod.number().describe('진행 중'),
    pickupWaitingCount: zod.number().describe('픽업 대기'),
    pickupCompletedCount: zod.number().describe('픽업 완료'),
    cancelledOrRefundedCount: zod.number().describe('환불\/취소'),
    requestCount: zod.number().describe('개설 요청 내역'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 `GET /api/v1/users/me/together-buys/summary`를 사용한다.
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */
export const GetApiV1MypageSummaryResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    inProgressCount: zod.number().describe('진행 중'),
    pickupWaitingCount: zod.number().describe('픽업 대기'),
    pickupCompletedCount: zod.number().describe('픽업 완료'),
    cancelledOrRefundedCount: zod.number().describe('환불\/취소'),
    requestCount: zod.number().describe('개설 요청 내역'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 총대 예외 환불만 `GET /api/v1/users/me/organizer-refunds`로 제공한다.
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시)
 */
export const GetApiV1MypageRefundsResponse = zod.object({
  success: zod.boolean(),
  data: zod.array(
    zod.object({
      participationId: zod.number(),
      thumbnailUrl: zod.string().nullable().describe('카드 상품 이미지 URL'),
      productName: zod.string(),
      storeName: zod.string(),
      pickupDate: zod.iso.date().nullable(),
      pickupTimeStart: zod.iso.time({}).nullable(),
      pickupTimeEnd: zod.iso.time({}).nullable(),
      paymentAmount: zod.number(),
      quantity: zod.number(),
      refundStatus: zod
        .enum(['PENDING', 'COMPLETED'])
        .describe('PENDING=환불대기 \/ COMPLETED=환불완료'),
      cancelReason: zod
        .enum([
          'TIME_UNAVAILABLE',
          'NO_LONGER_WANTED',
          'PREFER_DIRECT_VISIT',
          'BOUGHT_ELSEWHERE',
          'OTHER',
        ])
        .nullable()
        .describe('취소 사유'),
      cancelReasonDetail: zod.string().nullish().describe('취소 상세 사유'),
      paidAt: zod.iso
        .datetime({ offset: true })
        .nullable()
        .describe("UTC 기준 결제 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
      paymentMethod: zod.string().nullable().describe('결제 수단'),
      refundedAt: zod.iso
        .datetime({ offset: true })
        .nullish()
        .describe(
          "UTC 기준 환불 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`",
        ),
    }),
  ),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 총대 예외 환불만 `GET /api/v1/users/me/organizer-refunds`로 제공한다.
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시 alias)
 */
export const GetApiV1UsersMeRefundsResponse = zod.object({
  success: zod.boolean(),
  data: zod.array(
    zod.object({
      participationId: zod.number(),
      thumbnailUrl: zod.string().nullable().describe('카드 상품 이미지 URL'),
      productName: zod.string(),
      storeName: zod.string(),
      pickupDate: zod.iso.date().nullable(),
      pickupTimeStart: zod.iso.time({}).nullable(),
      pickupTimeEnd: zod.iso.time({}).nullable(),
      paymentAmount: zod.number(),
      quantity: zod.number(),
      refundStatus: zod
        .enum(['PENDING', 'COMPLETED'])
        .describe('PENDING=환불대기 \/ COMPLETED=환불완료'),
      cancelReason: zod
        .enum([
          'TIME_UNAVAILABLE',
          'NO_LONGER_WANTED',
          'PREFER_DIRECT_VISIT',
          'BOUGHT_ELSEWHERE',
          'OTHER',
        ])
        .nullable()
        .describe('취소 사유'),
      cancelReasonDetail: zod.string().nullish().describe('취소 상세 사유'),
      paidAt: zod.iso
        .datetime({ offset: true })
        .nullable()
        .describe("UTC 기준 결제 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
      paymentMethod: zod.string().nullable().describe('결제 수단'),
      refundedAt: zod.iso
        .datetime({ offset: true })
        .nullish()
        .describe(
          "UTC 기준 환불 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`",
        ),
    }),
  ),
  error: zod.unknown().nullable(),
});

/**
 * @summary 내 공구 개설 요청 내역 조회
 */
export const GetApiV1MypageGroupBuyRequestsResponse = zod.object({
  success: zod.boolean(),
  data: zod.array(
    zod.object({
      productName: zod.string(),
      status: zod.enum([
        'REQUEST_RECEIVED',
        'IN_REVIEW',
        'STORE_CONFIRMING',
        'COMPLETED',
        'UNAVAILABLE',
      ]),
      storeName: zod.string(),
      requestId: zod.number(),
    }),
  ),
  error: zod.unknown().nullable(),
});

/**
 * v2 마이페이지의 함께 사기 탭을 위한 목록이다. 구간은 `IN_PROGRESS`(모집·결제·정산), `PICKUP`, `COMPLETED_OR_CANCELLED` 세 가지다.
카드에는 상품·매장·픽업일시·내 수량·내 금액·방 상태·확약 상태·다음 행동을 포함한다.

 * @summary 내 함께 사기 방 목록 조회
 */
export const getApiV1UsersMeTogetherBuysQueryPageDefault = 1;

export const getApiV1UsersMeTogetherBuysQuerySizeDefault = 20;
export const getApiV1UsersMeTogetherBuysQuerySizeMax = 100;

export const GetApiV1UsersMeTogetherBuysQueryParams = zod.object({
  segment: zod.enum(['IN_PROGRESS', 'PICKUP', 'COMPLETED_OR_CANCELLED']),
  page: zod
    .number()
    .min(1)
    .default(getApiV1UsersMeTogetherBuysQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1UsersMeTogetherBuysQuerySizeMax)
    .default(getApiV1UsersMeTogetherBuysQuerySizeDefault),
});

export const getApiV1UsersMeTogetherBuysResponseDataContentItemMyAmountMin = 0;

export const getApiV1UsersMeTogetherBuysResponseDataPageMin = 0;

export const getApiV1UsersMeTogetherBuysResponseDataTotalPagesMin = 0;

export const getApiV1UsersMeTogetherBuysResponseDataTotalElementsMin = 0;

export const GetApiV1UsersMeTogetherBuysResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    segment: zod
      .enum(['IN_PROGRESS', 'PICKUP', 'COMPLETED_OR_CANCELLED'])
      .describe('v2 함께 사기 탭 구간'),
    content: zod.array(
      zod.object({
        groupBuyId: zod.number(),
        productName: zod.string(),
        productImageUrl: zod.string().nullish(),
        storeName: zod.string(),
        pickup: zod.object({
          date: zod.iso.date(),
          slotStart: zod.iso.time({}),
          slotEnd: zod.iso.time({}),
          address: zod.string(),
          mapUrl: zod.string().nullish(),
          phoneNumber: zod.string().nullish(),
        }),
        myQuantity: zod.number().min(1),
        myAmount: zod
          .number()
          .min(getApiV1UsersMeTogetherBuysResponseDataContentItemMyAmountMin),
        roomStatus: zod
          .enum([
            'RECRUITING',
            'READY_TO_PAY',
            'LOCKED',
            'PAID',
            'SETTLING',
            'PICKUP_READY',
            'COMPLETED',
            'CLOSED_FAILED',
            'CLOSED_BY_ORGANIZER',
            'CLOSED_BY_STORE',
          ])
          .describe('함께 사기 방 상태'),
        confirmationStatus: zod.enum([
          'NOT_REQUESTED',
          'PENDING',
          'CONFIRMED',
          'DECLINED',
          'EXCLUDED',
        ]),
        nextAction: zod.enum([
          'NONE',
          'JOIN_ROOM',
          'CONFIRM_PARTICIPATION',
          'PAY_AS_ORGANIZER',
          'REGISTER_SETTLEMENT_ACCOUNT',
          'TRANSFER_TO_ORGANIZER',
          'CHECK_TRANSFER',
          'VIEW_PICKUP_GUIDE',
          'SHOW_PICKUP_QR',
          'MARK_RECEIVED',
        ]),
        nextActionDueAt: zod.iso.datetime({ offset: true }).nullish(),
      }),
    ),
    page: zod.number().min(getApiV1UsersMeTogetherBuysResponseDataPageMin),
    size: zod.number().min(1),
    totalPages: zod
      .number()
      .min(getApiV1UsersMeTogetherBuysResponseDataTotalPagesMin),
    totalElements: zod
      .number()
      .min(getApiV1UsersMeTogetherBuysResponseDataTotalElementsMin),
    hasNext: zod.boolean(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 내 함께 사기 탭별 건수 조회
 */
export const getApiV1UsersMeTogetherBuysSummaryResponseDataInProgressCountMin = 0;

export const getApiV1UsersMeTogetherBuysSummaryResponseDataPickupCountMin = 0;

export const getApiV1UsersMeTogetherBuysSummaryResponseDataCompletedOrCancelledCountMin = 0;

export const GetApiV1UsersMeTogetherBuysSummaryResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    inProgressCount: zod
      .number()
      .min(getApiV1UsersMeTogetherBuysSummaryResponseDataInProgressCountMin),
    pickupCount: zod
      .number()
      .min(getApiV1UsersMeTogetherBuysSummaryResponseDataPickupCountMin),
    completedOrCancelledCount: zod
      .number()
      .min(
        getApiV1UsersMeTogetherBuysSummaryResponseDataCompletedOrCancelledCountMin,
      ),
  }),
  error: zod.unknown().nullable(),
});

/**
 * CS 티켓 중 함께 사기 신고 유형만 반환한다. 신고 횟수는 본인에게만 노출한다.
 * @summary 내 함께 사기 신고 내역 조회
 */
export const getApiV1UsersMeReportsQueryPageDefault = 1;

export const getApiV1UsersMeReportsQuerySizeDefault = 20;
export const getApiV1UsersMeReportsQuerySizeMax = 100;

export const GetApiV1UsersMeReportsQueryParams = zod.object({
  page: zod
    .number()
    .min(1)
    .default(getApiV1UsersMeReportsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1UsersMeReportsQuerySizeMax)
    .default(getApiV1UsersMeReportsQuerySizeDefault),
});

export const GetApiV1UsersMeReportsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        ticketId: zod.number(),
        ticketNumber: zod.string(),
        groupBuyId: zod.number(),
        type: zod.enum([
          'FRAUD_SUSPICION',
          'UNPAID_SETTLEMENT',
          'INAPPROPRIATE_BEHAVIOR',
        ]),
        status: zod.enum(['RECEIVED', 'IN_REVIEW', 'RESOLVED', 'CLOSED']),
        createdAt: zod.iso.datetime({ offset: true }),
      }),
    ),
    page: zod.number(),
    size: zod.number(),
    totalPages: zod.number(),
    totalElements: zod.number(),
    hasNext: zod.boolean(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 매장 귀책으로 발생한 총대 결제 건의 예외 환불 내역만 반환한다. 참여자 개인 환불 내역은 v2에서 제공하지 않는다.
 * @summary 총대 예외 환불 내역 조회
 */
export const getApiV1UsersMeOrganizerRefundsQueryPageDefault = 1;

export const getApiV1UsersMeOrganizerRefundsQuerySizeDefault = 20;
export const getApiV1UsersMeOrganizerRefundsQuerySizeMax = 100;

export const GetApiV1UsersMeOrganizerRefundsQueryParams = zod.object({
  page: zod
    .number()
    .min(1)
    .default(getApiV1UsersMeOrganizerRefundsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1UsersMeOrganizerRefundsQuerySizeMax)
    .default(getApiV1UsersMeOrganizerRefundsQuerySizeDefault),
});

export const getApiV1UsersMeOrganizerRefundsResponseDataContentItemAmountMin = 0;

export const GetApiV1UsersMeOrganizerRefundsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        refundId: zod.number(),
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
        amount: zod
          .number()
          .min(getApiV1UsersMeOrganizerRefundsResponseDataContentItemAmountMin),
        status: zod.enum(['REQUESTED', 'APPROVED', 'COMPLETED', 'REJECTED']),
        requestedAt: zod.iso.datetime({ offset: true }),
        completedAt: zod.iso.datetime({ offset: true }).nullish(),
      }),
    ),
    page: zod.number(),
    size: zod.number(),
    totalPages: zod.number(),
    totalElements: zod.number(),
    hasNext: zod.boolean(),
  }),
  error: zod.unknown().nullable(),
});
