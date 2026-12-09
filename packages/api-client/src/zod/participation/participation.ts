/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 웹훅 signature를 검증한 뒤, 본문만 신뢰하지 않고 서버에서 PortOne 결제 단건 조회 후 상태를 동기화한다. signature 검증이 활성화된 환경에서는 PORTONE_WEBHOOK_SECRET과 웹훅 헤더가 필요하다.
 * @summary PortOne 결제 웹훅 수신
 */
export const PostApiV1PaymentsPortoneWebhookHeader = zod.object({
  'webhook-id': zod
    .string()
    .optional()
    .describe(
      'PortOne 웹훅 메시지 ID. signature 검증이 활성화된 환경에서 필요하다.',
    ),
  'webhook-timestamp': zod
    .string()
    .optional()
    .describe(
      'PortOne 웹훅 signature 생성 기준 시각. signature 검증이 활성화된 환경에서 필요하다.',
    ),
  'webhook-signature': zod
    .string()
    .optional()
    .describe(
      'PortOne 웹훅 signature. signature 검증이 활성화된 환경에서 필요하다.',
    ),
});

export const PostApiV1PaymentsPortoneWebhookBody = zod.object({
  type: zod.string().nullish(),
  storeId: zod.string().nullish(),
  paymentId: zod.string().nullish(),
});

export const PostApiV1PaymentsPortoneWebhookResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    received: zod.boolean(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * v2에서는 참여자별 결제·자동 환불이 없어졌으므로 `DELETE /api/v1/group-buys/{groupBuyId}/participation`을 사용한다.
 * @deprecated
 * @summary 참여 취소 (v1 레거시)
 */
export const PostApiV1ParticipationsParticipationIdCancelParams = zod.object({
  participationId: zod.number(),
});

export const postApiV1ParticipationsParticipationIdCancelBodyReasonDetailMax = 500;

export const PostApiV1ParticipationsParticipationIdCancelBody = zod.object({
  reason: zod
    .enum([
      'TIME_UNAVAILABLE',
      'NO_LONGER_WANTED',
      'PREFER_DIRECT_VISIT',
      'BOUGHT_ELSEWHERE',
      'OTHER',
    ])
    .describe('취소 사유. OTHER 선택 시 reasonDetail 필수.'),
  reasonDetail: zod
    .string()
    .max(postApiV1ParticipationsParticipationIdCancelBodyReasonDetailMax)
    .nullish()
    .describe('기타 상세 사유'),
});

export const PostApiV1ParticipationsParticipationIdCancelResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    participationId: zod.number(),
    status: zod.enum(['REFUNDED']),
    cancelledAt: zod.iso
      .datetime({ offset: true })
      .describe("UTC 기준 참여 취소 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
    refundedAt: zod.iso
      .datetime({ offset: true })
      .describe("UTC 기준 환불 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 로그인한 사용자의 방 참여 수량을 생성·변경한다. 서버는 동시성 상황에서 잔여 수량을 다시 검증한다.
요청 수량이 잔여 수량보다 크면 가능한 최대 수량으로 조정해 200을 반환하고 `quantityAdjusted=true`를 제공한다.
총대 결제 요청으로 방이 잠긴 뒤 또는 결제가 시작된 뒤에는 변경할 수 없다.

 * @summary 내 참여 수량 담기 또는 변경
 */
export const PutApiV1GroupBuysGroupBuyIdParticipationParams = zod.object({
  groupBuyId: zod.number(),
});

export const PutApiV1GroupBuysGroupBuyIdParticipationBody = zod.object({
  quantity: zod.number().min(1),
});

export const PutApiV1GroupBuysGroupBuyIdParticipationResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    participationId: zod.number(),
    userId: zod.number(),
    nickname: zod.string(),
    role: zod.enum(['ORGANIZER', 'PARTICIPANT']),
    status: zod
      .enum([
        'JOINED',
        'CANCELLED',
        'CONFIRMED',
        'EXCLUDED',
        'UNPAID',
        'RECEIVED',
      ])
      .describe('방 참여 및 수령 상태'),
    quantity: zod.number().min(1),
    productAmount: zod.number().describe('단가 × 수량의 스냅샷 금액'),
    confirmationStatus: zod.enum([
      'NOT_REQUESTED',
      'PENDING',
      'CONFIRMED',
      'DECLINED',
      'EXCLUDED',
    ]),
    quantityAdjusted: zod
      .boolean()
      .describe('잔여 수량 때문에 요청 수량이 자동 조정되었는지 여부'),
    minimumQuantityMet: zod
      .boolean()
      .nullish()
      .describe(
        '최종 확약 응답 뒤 현재 방 수량이 최소 수량을 충족하는지 여부. 일반 수량 변경·목록 응답에서는 null이다.',
      ),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 결제 요청 전까지만 참여 수량을 모두 취소할 수 있다. 취소 뒤 합계가 최소 수량 미만이면 방은 다시 결제 불가 상태가 된다.
 * @summary 내 참여 취소
 */
export const DeleteApiV1GroupBuysGroupBuyIdParticipationParams = zod.object({
  groupBuyId: zod.number(),
});

export const DeleteApiV1GroupBuysGroupBuyIdParticipationResponse = zod.object({
  success: zod.boolean(),
  data: zod.unknown().nullable(),
  error: zod.unknown().nullable(),
});

/**
 * 최종 확약 요청을 받은 참여자가 확약하거나 방에서 빠진다.
`confirmed=false`는 즉시 참여 취소와 방 수량 재계산으로 처리하며,
마감까지 응답하지 않은 참여자는 서버 배치가 자동 제외한다.

 * @summary 내 참여 최종 확약 또는 빠지기
 */
export const PutApiV1GroupBuysGroupBuyIdParticipationConfirmationParams =
  zod.object({
    groupBuyId: zod.number(),
  });

export const PutApiV1GroupBuysGroupBuyIdParticipationConfirmationBody =
  zod.object({
    confirmed: zod.boolean().describe('false면 즉시 참여 취소 처리한다.'),
  });

export const PutApiV1GroupBuysGroupBuyIdParticipationConfirmationResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      participationId: zod.number(),
      userId: zod.number(),
      nickname: zod.string(),
      role: zod.enum(['ORGANIZER', 'PARTICIPANT']),
      status: zod
        .enum([
          'JOINED',
          'CANCELLED',
          'CONFIRMED',
          'EXCLUDED',
          'UNPAID',
          'RECEIVED',
        ])
        .describe('방 참여 및 수령 상태'),
      quantity: zod.number().min(1),
      productAmount: zod.number().describe('단가 × 수량의 스냅샷 금액'),
      confirmationStatus: zod.enum([
        'NOT_REQUESTED',
        'PENDING',
        'CONFIRMED',
        'DECLINED',
        'EXCLUDED',
      ]),
      quantityAdjusted: zod
        .boolean()
        .describe('잔여 수량 때문에 요청 수량이 자동 조정되었는지 여부'),
      minimumQuantityMet: zod
        .boolean()
        .nullish()
        .describe(
          '최종 확약 응답 뒤 현재 방 수량이 최소 수량을 충족하는지 여부. 일반 수량 변경·목록 응답에서는 null이다.',
        ),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * 참여자가 총대에게 물품을 받은 뒤 수령 완료를 표시한다. 판매자 픽업 처리는 총대의 방 QR 스캔으로만 완료된다.
 * @summary 내 수령 완료 표시
 */
export const PostApiV1GroupBuysGroupBuyIdReceiptParams = zod.object({
  groupBuyId: zod.number(),
});

export const PostApiV1GroupBuysGroupBuyIdReceiptResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    participationId: zod.number(),
    receivedAt: zod.iso.datetime({ offset: true }),
  }),
  error: zod.unknown().nullable(),
});
