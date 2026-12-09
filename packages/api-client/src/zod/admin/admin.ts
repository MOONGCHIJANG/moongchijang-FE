/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 운영 관리 요약 영역에 노출되는 환불 금액, 개설승인 대기, 발주 미확정, 오늘 처리 완료 요약을 반환한다.
 * @summary 운영자 대시보드 요약 정보
 */
export const GetApiV1AdminSummaryResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    pendingRefundAmount: zod
      .number()
      .describe(
        '검토 대기 환불 총 금액. 현재는 REFUND_PENDING 참여의 결제 주문 총액 기준',
      ),
    pendingRefundAmountChangeRate: zod
      .number()
      .describe('전일 대비 검토 대기 환불 금액 증감률(%)'),
    reviewPendingRefundCount: zod
      .number()
      .describe(
        '검토 대기 환불 건수. REFUND_PENDING 상태 중 사장님 환불 검토 상태가 PENDING 또는 null인 건수',
      ),
    pendingApprovalCount: zod.number().describe('개설승인 대기 건수'),
    averageReviewMinutes: zod
      .number()
      .describe('개설승인 대기 요청의 평균 검토 시간(분)'),
    pendingApprovalChangeRate: zod
      .number()
      .describe('전일 대비 개설승인 대기 요청 생성 건수 증감률(%)'),
    unconfirmedOrderCount: zod
      .number()
      .describe('달성된 공구 중 발주 확정 대기 건수'),
    unconfirmedOrderOver48hCount: zod
      .number()
      .describe('달성 후 48시간을 초과한 발주 확정 대기 건수'),
    todayCompletedRefundCount: zod
      .number()
      .describe('오늘 환불 처리 완료 건수'),
    todayCompletedApprovalCount: zod
      .number()
      .describe('오늘 개설 승인\/반려 처리 완료 건수'),
    hasOrderOver48h: zod
      .boolean()
      .describe('48시간 초과 발주 미확정 경고 노출 여부'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 달성됐지만 발주 확정 전인 공구와 48시간 초과 여부를 조회한다.
 * @summary 대시보드 발주 미확정 모니터링 (운영자)
 */
export const getApiV1AdminDashboardUnconfirmedOrdersQueryPageDefault = 1;

export const getApiV1AdminDashboardUnconfirmedOrdersQuerySizeDefault = 20;
export const getApiV1AdminDashboardUnconfirmedOrdersQuerySizeMax = 100;

export const GetApiV1AdminDashboardUnconfirmedOrdersQueryParams = zod.object({
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminDashboardUnconfirmedOrdersQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminDashboardUnconfirmedOrdersQuerySizeMax)
    .default(getApiV1AdminDashboardUnconfirmedOrdersQuerySizeDefault),
});

export const GetApiV1AdminDashboardUnconfirmedOrdersResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    totalUnconfirmedCount: zod
      .number()
      .describe('달성된 공구 중 발주 확정 대기 건수'),
    overdueCount: zod
      .number()
      .describe('달성 후 48시간을 초과한 발주 확정 대기 건수'),
    hasOverdue: zod
      .boolean()
      .describe('48시간 초과 발주 미확정 경고 노출 여부'),
    content: zod.array(
      zod.object({
        orderId: zod
          .number()
          .describe('발주 관리 식별자. 현재는 groupBuyId와 동일'),
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
        achievedAt: zod.iso
          .datetime({ offset: true })
          .nullish()
          .describe('공구 달성 일시'),
        finalQuantity: zod.number().describe('최종 참여 수량'),
        pendingRefundCount: zod.number().describe('해당 공구의 환불 대기 건수'),
        pickupDate: zod.iso.date(),
        elapsedHours: zod.number().describe('달성 후 경과 시간'),
        overdue: zod.boolean().describe('달성 후 48시간 초과 여부'),
        progressRate: zod.number().describe('목표 수량 대비 달성률(%)'),
        ownerContacted: zod.boolean().describe('사장님 연락 완료 여부'),
        ownerContactedAt: zod.iso.datetime({ offset: true }).nullish(),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 요청 후 1시간을 초과한 REFUND_PENDING 환불 요청을 조회한다.
 * @summary 대시보드 긴급 환불 요청 조회 (운영자)
 */
export const getApiV1AdminDashboardUrgentRefundsQueryPageDefault = 1;

export const getApiV1AdminDashboardUrgentRefundsQuerySizeDefault = 20;
export const getApiV1AdminDashboardUrgentRefundsQuerySizeMax = 100;

export const GetApiV1AdminDashboardUrgentRefundsQueryParams = zod.object({
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminDashboardUrgentRefundsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminDashboardUrgentRefundsQuerySizeMax)
    .default(getApiV1AdminDashboardUrgentRefundsQuerySizeDefault),
});

export const GetApiV1AdminDashboardUrgentRefundsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    totalUrgentCount: zod
      .number()
      .describe('요청 후 1시간을 초과한 환불 요청 건수'),
    hasUrgentRefunds: zod.boolean().describe('긴급 환불 요청 존재 여부'),
    content: zod.array(
      zod.object({
        requestId: zod
          .number()
          .describe('환불 요청 ID. 현재는 participationId와 동일'),
        caseFilter: zod
          .enum([
            'ALL',
            'PRE_ACHIEVEMENT_FREE_CANCEL',
            'POST_ACHIEVEMENT_CANCEL',
            'PICKUP_PERIOD_NO_SHOW',
            'OWNER_FAULT_CANCEL',
            'TARGET_NOT_MET',
            'DISPUTE_OR_DROPOUT_REFUND',
          ])
          .describe('환불 케이스'),
        consumerName: zod.string(),
        groupBuyName: zod.string(),
        refundAmount: zod
          .number()
          .describe(
            '승인 전에는 환불 가능 예상 금액, 승인 후에는 승인 환불 금액',
          ),
        requestedAt: zod.iso
          .datetime({ offset: true })
          .describe('환불 요청 일시'),
        slaElapsedHours: zod.number().describe('요청 후 경과 시간(시간)'),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 달성된 공구의 발주 확정 대기, 48시간 초과, 확정 완료, 전체 목록을 조회한다.
 * @summary 발주 관리 목록 조회 (운영자)
 */
export const getApiV1AdminOrdersQueryStatusDefault = `ALL`;
export const getApiV1AdminOrdersQueryPageDefault = 1;

export const getApiV1AdminOrdersQuerySizeDefault = 20;
export const getApiV1AdminOrdersQuerySizeMax = 100;

export const GetApiV1AdminOrdersQueryParams = zod.object({
  status: zod
    .enum(['OVERDUE_48H', 'PENDING', 'CONFIRMED', 'ALL'])
    .default(getApiV1AdminOrdersQueryStatusDefault)
    .describe(
      'OVERDUE_48H=48시간 초과, PENDING=확정 대기, CONFIRMED=확정 완료, ALL=전체',
    ),
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminOrdersQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminOrdersQuerySizeMax)
    .default(getApiV1AdminOrdersQuerySizeDefault),
});

export const GetApiV1AdminOrdersResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        orderId: zod
          .number()
          .describe('발주 관리 식별자. 현재는 groupBuyId와 동일'),
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
        achievedAt: zod.iso
          .datetime({ offset: true })
          .nullish()
          .describe('공구 달성 일시'),
        finalQuantity: zod.number().describe('최종 참여 수량'),
        pendingRefundCount: zod.number().describe('해당 공구의 환불 대기 건수'),
        pickupDate: zod.iso.date(),
        elapsedHours: zod.number().describe('달성 후 경과 시간'),
        progressRate: zod.number().describe('목표 수량 대비 달성률(%)'),
        orderStatus: zod.enum(['PENDING', 'CONFIRMED', 'CANCELLED']),
        ownerContactedAt: zod.iso.datetime({ offset: true }).nullish(),
        orderConfirmedAt: zod.iso.datetime({ offset: true }).nullish(),
        actionable: zod
          .boolean()
          .describe('발주 확정\/연락 등 운영 작업 가능 여부'),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 발주 관리 목록에서 선택한 달성 공구의 상세 정보와 처리 상태를 조회한다.
 * @summary 발주 관리 상세 조회 (운영자)
 */
export const GetApiV1AdminOrdersOrderIdParams = zod.object({
  orderId: zod.number().describe('발주 관리 식별자. 현재는 groupBuyId와 동일'),
});

export const GetApiV1AdminOrdersOrderIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    orderId: zod
      .number()
      .describe('발주 관리 식별자. 현재는 groupBuyId와 동일'),
    groupBuyId: zod.number(),
    productName: zod.string(),
    productDescription: zod.string(),
    storeName: zod.string(),
    storeAddress: zod.string(),
    storePhoneNumber: zod.string().nullish(),
    achievedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe('공구 달성 일시'),
    finalQuantity: zod.number().describe('최종 참여 수량'),
    targetQuantity: zod.number().describe('목표 수량'),
    pendingRefundCount: zod.number().describe('해당 공구의 환불 대기 건수'),
    pendingRefundNoticeRequired: zod
      .boolean()
      .describe(
        '환불 처리 중인 건이 있어 운영자 안내문구 노출이 필요한지 여부',
      ),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}),
    pickupTimeEnd: zod.iso.time({}),
    pickupLocation: zod.string(),
    pickupContact: zod.string().nullish(),
    elapsedHours: zod.number().describe('달성 후 경과 시간'),
    progressRate: zod.number().describe('목표 수량 대비 달성률(%)'),
    orderStatus: zod.enum(['PENDING', 'CONFIRMED', 'CANCELLED']),
    ownerContactedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderConfirmedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderCancelledAt: zod.iso.datetime({ offset: true }).nullish(),
    actionable: zod
      .boolean()
      .describe('발주 확정\/연락 등 운영 작업 가능 여부'),
    notificationHistories: zod
      .array(
        zod.object({
          historyId: zod.number(),
          triggerType: zod.enum([
            'OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE',
            'OWNER_ORDER_CANCELLED_IMMEDIATE',
          ]),
          scheduleKey: zod.string(),
          status: zod.enum(['PENDING', 'SUCCESS', 'FAILED']),
          retryCount: zod.number(),
          processedAt: zod.iso.datetime({ offset: true }).nullish(),
          lastError: zod.string().nullish(),
        }),
      )
      .describe('발주 확정 요청 및 발주 취소 사장님 알림 발송 이력'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 확정 대기 발주 건에 사장님 연락 완료 시각을 기록한다.
 * @summary 발주 사장님 연락 완료 기록 (운영자)
 */
export const PostApiV1AdminOrdersOrderIdOwnerContactParams = zod.object({
  orderId: zod.number(),
});

export const PostApiV1AdminOrdersOrderIdOwnerContactResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    orderId: zod
      .number()
      .describe('발주 관리 식별자. 현재는 groupBuyId와 동일'),
    groupBuyId: zod.number(),
    productName: zod.string(),
    productDescription: zod.string(),
    storeName: zod.string(),
    storeAddress: zod.string(),
    storePhoneNumber: zod.string().nullish(),
    achievedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe('공구 달성 일시'),
    finalQuantity: zod.number().describe('최종 참여 수량'),
    targetQuantity: zod.number().describe('목표 수량'),
    pendingRefundCount: zod.number().describe('해당 공구의 환불 대기 건수'),
    pendingRefundNoticeRequired: zod
      .boolean()
      .describe(
        '환불 처리 중인 건이 있어 운영자 안내문구 노출이 필요한지 여부',
      ),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}),
    pickupTimeEnd: zod.iso.time({}),
    pickupLocation: zod.string(),
    pickupContact: zod.string().nullish(),
    elapsedHours: zod.number().describe('달성 후 경과 시간'),
    progressRate: zod.number().describe('목표 수량 대비 달성률(%)'),
    orderStatus: zod.enum(['PENDING', 'CONFIRMED', 'CANCELLED']),
    ownerContactedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderConfirmedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderCancelledAt: zod.iso.datetime({ offset: true }).nullish(),
    actionable: zod
      .boolean()
      .describe('발주 확정\/연락 등 운영 작업 가능 여부'),
    notificationHistories: zod
      .array(
        zod.object({
          historyId: zod.number(),
          triggerType: zod.enum([
            'OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE',
            'OWNER_ORDER_CANCELLED_IMMEDIATE',
          ]),
          scheduleKey: zod.string(),
          status: zod.enum(['PENDING', 'SUCCESS', 'FAILED']),
          retryCount: zod.number(),
          processedAt: zod.iso.datetime({ offset: true }).nullish(),
          lastError: zod.string().nullish(),
        }),
      )
      .describe('발주 확정 요청 및 발주 취소 사장님 알림 발송 이력'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 확정 대기 발주 건을 확정 완료 상태로 변경한다.
 * @summary 발주 확정 처리 (운영자)
 */
export const PostApiV1AdminOrdersOrderIdConfirmParams = zod.object({
  orderId: zod.number(),
});

export const PostApiV1AdminOrdersOrderIdConfirmResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    orderId: zod
      .number()
      .describe('발주 관리 식별자. 현재는 groupBuyId와 동일'),
    groupBuyId: zod.number(),
    productName: zod.string(),
    productDescription: zod.string(),
    storeName: zod.string(),
    storeAddress: zod.string(),
    storePhoneNumber: zod.string().nullish(),
    achievedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe('공구 달성 일시'),
    finalQuantity: zod.number().describe('최종 참여 수량'),
    targetQuantity: zod.number().describe('목표 수량'),
    pendingRefundCount: zod.number().describe('해당 공구의 환불 대기 건수'),
    pendingRefundNoticeRequired: zod
      .boolean()
      .describe(
        '환불 처리 중인 건이 있어 운영자 안내문구 노출이 필요한지 여부',
      ),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}),
    pickupTimeEnd: zod.iso.time({}),
    pickupLocation: zod.string(),
    pickupContact: zod.string().nullish(),
    elapsedHours: zod.number().describe('달성 후 경과 시간'),
    progressRate: zod.number().describe('목표 수량 대비 달성률(%)'),
    orderStatus: zod.enum(['PENDING', 'CONFIRMED', 'CANCELLED']),
    ownerContactedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderConfirmedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderCancelledAt: zod.iso.datetime({ offset: true }).nullish(),
    actionable: zod
      .boolean()
      .describe('발주 확정\/연락 등 운영 작업 가능 여부'),
    notificationHistories: zod
      .array(
        zod.object({
          historyId: zod.number(),
          triggerType: zod.enum([
            'OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE',
            'OWNER_ORDER_CANCELLED_IMMEDIATE',
          ]),
          scheduleKey: zod.string(),
          status: zod.enum(['PENDING', 'SUCCESS', 'FAILED']),
          retryCount: zod.number(),
          processedAt: zod.iso.datetime({ offset: true }).nullish(),
          lastError: zod.string().nullish(),
        }),
      )
      .describe('발주 확정 요청 및 발주 취소 사장님 알림 발송 이력'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 확정 대기 발주 건을 취소 상태로 변경한다.
 * @summary 발주 취소 처리 (운영자)
 */
export const PostApiV1AdminOrdersOrderIdCancelParams = zod.object({
  orderId: zod.number(),
});

export const PostApiV1AdminOrdersOrderIdCancelResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    orderId: zod
      .number()
      .describe('발주 관리 식별자. 현재는 groupBuyId와 동일'),
    groupBuyId: zod.number(),
    productName: zod.string(),
    productDescription: zod.string(),
    storeName: zod.string(),
    storeAddress: zod.string(),
    storePhoneNumber: zod.string().nullish(),
    achievedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe('공구 달성 일시'),
    finalQuantity: zod.number().describe('최종 참여 수량'),
    targetQuantity: zod.number().describe('목표 수량'),
    pendingRefundCount: zod.number().describe('해당 공구의 환불 대기 건수'),
    pendingRefundNoticeRequired: zod
      .boolean()
      .describe(
        '환불 처리 중인 건이 있어 운영자 안내문구 노출이 필요한지 여부',
      ),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}),
    pickupTimeEnd: zod.iso.time({}),
    pickupLocation: zod.string(),
    pickupContact: zod.string().nullish(),
    elapsedHours: zod.number().describe('달성 후 경과 시간'),
    progressRate: zod.number().describe('목표 수량 대비 달성률(%)'),
    orderStatus: zod.enum(['PENDING', 'CONFIRMED', 'CANCELLED']),
    ownerContactedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderConfirmedAt: zod.iso.datetime({ offset: true }).nullish(),
    orderCancelledAt: zod.iso.datetime({ offset: true }).nullish(),
    actionable: zod
      .boolean()
      .describe('발주 확정\/연락 등 운영 작업 가능 여부'),
    notificationHistories: zod
      .array(
        zod.object({
          historyId: zod.number(),
          triggerType: zod.enum([
            'OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE',
            'OWNER_ORDER_CANCELLED_IMMEDIATE',
          ]),
          scheduleKey: zod.string(),
          status: zod.enum(['PENDING', 'SUCCESS', 'FAILED']),
          retryCount: zod.number(),
          processedAt: zod.iso.datetime({ offset: true }).nullish(),
          lastError: zod.string().nullish(),
        }),
      )
      .describe('발주 확정 요청 및 발주 취소 사장님 알림 발송 이력'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 접수, 처리중, 완료, 전체 CS 티켓을 상태와 키워드로 조회한다.
 * @summary CS 티켓 목록 조회 (운영자)
 */
export const getApiV1AdminCsTicketsQueryStatusDefault = `ALL`;
export const getApiV1AdminCsTicketsQueryPageDefault = 1;

export const getApiV1AdminCsTicketsQuerySizeDefault = 20;
export const getApiV1AdminCsTicketsQuerySizeMax = 100;

export const GetApiV1AdminCsTicketsQueryParams = zod.object({
  status: zod
    .enum(['RECEIVED', 'IN_PROGRESS', 'COMPLETED', 'ALL'])
    .default(getApiV1AdminCsTicketsQueryStatusDefault)
    .describe('RECEIVED=접수, IN_PROGRESS=처리중, COMPLETED=완료, ALL=전체'),
  keyword: zod
    .string()
    .optional()
    .describe('티켓 ID, 제목, 소비자 닉네임\/이메일\/전화번호, 공구명 검색어'),
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminCsTicketsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminCsTicketsQuerySizeMax)
    .default(getApiV1AdminCsTicketsQuerySizeDefault),
});

export const GetApiV1AdminCsTicketsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        ticketId: zod.number(),
        type: zod
          .enum(['REFUND', 'ORDER', 'PICKUP', 'ACCOUNT', 'ETC'])
          .describe('티켓 유형'),
        title: zod.string(),
        consumerId: zod.number().nullish(),
        consumerName: zod.string().nullish(),
        groupBuyId: zod.number().nullish(),
        groupBuyName: zod.string().nullish(),
        priority: zod.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
        assigneeName: zod.string().nullish(),
        createdAt: zod.iso.datetime({ offset: true }).nullish(),
        slaHours: zod.number().describe('티켓 생성 후 경과 시간'),
        status: zod.enum(['RECEIVED', 'IN_PROGRESS', 'COMPLETED']),
        actionable: zod.boolean().describe('운영 처리 가능 여부'),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 선택한 CS 티켓의 문제 설명, 관련 사용자/공구/환불, 처리 정보를 조회한다.
 * @summary CS 티켓 상세 조회 (운영자)
 */
export const GetApiV1AdminCsTicketsTicketIdParams = zod.object({
  ticketId: zod.number(),
});

export const GetApiV1AdminCsTicketsTicketIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    ticketId: zod.number(),
    type: zod.enum(['REFUND', 'ORDER', 'PICKUP', 'ACCOUNT', 'ETC']),
    title: zod.string(),
    description: zod.string(),
    priority: zod.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
    status: zod.enum(['RECEIVED', 'IN_PROGRESS', 'COMPLETED']),
    createdAt: zod.iso.datetime({ offset: true }).nullish(),
    updatedAt: zod.iso.datetime({ offset: true }).nullish(),
    slaHours: zod.number().describe('티켓 생성 후 경과 시간'),
    consumer: zod
      .object({
        userId: zod.number().nullish(),
        nickname: zod.string().nullish(),
        email: zod.string().nullish(),
        phoneNumber: zod.string().nullish(),
      })
      .nullish(),
    owner: zod
      .object({
        storeId: zod.number(),
        storeName: zod.string(),
        storePhoneNumber: zod.string().nullish(),
      })
      .nullish(),
    groupBuy: zod
      .object({
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
      })
      .nullish(),
    refundParticipationId: zod.number().nullish(),
    assigneeName: zod.string().nullish(),
    processingMemo: zod.string().nullish(),
    resolvedAt: zod.iso.datetime({ offset: true }).nullish(),
    actionable: zod.boolean().describe('운영 처리 가능 여부'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * CS 티켓의 상태, 담당자, 처리 메모를 변경한다.
 * @summary CS 티켓 처리 정보 변경 (운영자)
 */
export const PatchApiV1AdminCsTicketsTicketIdParams = zod.object({
  ticketId: zod.number(),
});

export const patchApiV1AdminCsTicketsTicketIdBodyAssigneeNameMax = 50;

export const patchApiV1AdminCsTicketsTicketIdBodyProcessingMemoMax = 1000;

export const PatchApiV1AdminCsTicketsTicketIdBody = zod.object({
  status: zod.enum(['RECEIVED', 'IN_PROGRESS', 'COMPLETED']).nullish(),
  assigneeName: zod
    .string()
    .max(patchApiV1AdminCsTicketsTicketIdBodyAssigneeNameMax)
    .nullish(),
  processingMemo: zod
    .string()
    .max(patchApiV1AdminCsTicketsTicketIdBodyProcessingMemoMax)
    .nullish(),
});

export const PatchApiV1AdminCsTicketsTicketIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    ticketId: zod.number(),
    type: zod.enum(['REFUND', 'ORDER', 'PICKUP', 'ACCOUNT', 'ETC']),
    title: zod.string(),
    description: zod.string(),
    priority: zod.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
    status: zod.enum(['RECEIVED', 'IN_PROGRESS', 'COMPLETED']),
    createdAt: zod.iso.datetime({ offset: true }).nullish(),
    updatedAt: zod.iso.datetime({ offset: true }).nullish(),
    slaHours: zod.number().describe('티켓 생성 후 경과 시간'),
    consumer: zod
      .object({
        userId: zod.number().nullish(),
        nickname: zod.string().nullish(),
        email: zod.string().nullish(),
        phoneNumber: zod.string().nullish(),
      })
      .nullish(),
    owner: zod
      .object({
        storeId: zod.number(),
        storeName: zod.string(),
        storePhoneNumber: zod.string().nullish(),
      })
      .nullish(),
    groupBuy: zod
      .object({
        groupBuyId: zod.number(),
        productName: zod.string(),
        storeName: zod.string(),
      })
      .nullish(),
    refundParticipationId: zod.number().nullish(),
    assigneeName: zod.string().nullish(),
    processingMemo: zod.string().nullish(),
    resolvedAt: zod.iso.datetime({ offset: true }).nullish(),
    actionable: zod.boolean().describe('운영 처리 가능 여부'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * `OTHER` 사유로 접수된 사장님 공구 마감 요청을 승인한다.
승인 시 공구는 실제로 CLOSED 상태로 전환되고 사장님에게 승인 알림이 발송된다.

 * @summary 사장님 공구 마감 요청 승인 (운영자)
 */
export const PostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsApproveParams =
  zod.object({
    groupBuyId: zod.number(),
  });

export const PostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsApproveResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      groupBuyId: zod.number().describe('마감 요청을 처리한 공구 ID'),
      reviewStatus: zod
        .enum(['PENDING', 'APPROVED', 'REJECTED'])
        .describe('사장님 공구 마감 요청 검토 상태'),
      groupBuyStatus: zod
        .enum(['IN_PROGRESS', 'ACHIEVED', 'COMPLETED', 'FAILED', 'CLOSED'])
        .describe('처리 후 공구 상태'),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * `OTHER` 사유로 접수된 사장님 공구 마감 요청을 반려한다.
반려 시 공구 상태는 유지되며 반려 사유가 저장되고 사장님에게 반려 알림이 발송된다.

 * @summary 사장님 공구 마감 요청 반려 (운영자)
 */
export const PostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectParams =
  zod.object({
    groupBuyId: zod.number(),
  });

export const postApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectBodyRejectionReasonMax = 200;

export const PostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectBody =
  zod.object({
    rejectionReason: zod
      .string()
      .max(
        postApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectBodyRejectionReasonMax,
      )
      .describe('운영자 반려 사유'),
  });

export const PostApiV1AdminOwnerGroupBuysGroupBuyIdCloseRequestsRejectResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      groupBuyId: zod.number().describe('마감 요청을 처리한 공구 ID'),
      reviewStatus: zod
        .enum(['PENDING', 'APPROVED', 'REJECTED'])
        .describe('사장님 공구 마감 요청 검토 상태'),
      groupBuyStatus: zod
        .enum(['IN_PROGRESS', 'ACHIEVED', 'COMPLETED', 'FAILED', 'CLOSED'])
        .describe('처리 후 공구 상태'),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * @summary 공구 요청 목록 조회 (운영자)
 */
export const getApiV1AdminGroupBuyRequestsQueryStatusDefault = `ALL`;
export const getApiV1AdminGroupBuyRequestsQueryPageDefault = 1;

export const getApiV1AdminGroupBuyRequestsQuerySizeDefault = 20;
export const getApiV1AdminGroupBuyRequestsQuerySizeMax = 100;

export const GetApiV1AdminGroupBuyRequestsQueryParams = zod.object({
  status: zod
    .enum([
      'ALL',
      'REQUEST_RECEIVED',
      'IN_REVIEW',
      'STORE_CONFIRMING',
      'COMPLETED',
      'UNAVAILABLE',
    ])
    .default(getApiV1AdminGroupBuyRequestsQueryStatusDefault),
  keyword: zod
    .string()
    .optional()
    .describe(
      '요청 ID, 상품명, 가게명, 요청자 닉네임\/이메일\/전화번호 검색어',
    ),
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminGroupBuyRequestsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminGroupBuyRequestsQuerySizeMax)
    .default(getApiV1AdminGroupBuyRequestsQuerySizeDefault),
});

export const GetApiV1AdminGroupBuyRequestsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        requestId: zod.number(),
        storeName: zod.string(),
        productName: zod.string(),
        status: zod.enum([
          'REQUEST_RECEIVED',
          'IN_REVIEW',
          'STORE_CONFIRMING',
          'COMPLETED',
          'UNAVAILABLE',
        ]),
        requesterId: zod.number(),
        requesterName: zod.string().nullish(),
        originalPrice: zod
          .number()
          .nullish()
          .describe('승인 후 생성된 공구 정가. 승인 전 요청은 null'),
        price: zod
          .number()
          .nullish()
          .describe('승인 후 생성된 공구가. 승인 전 요청은 null'),
        reviewElapsedMinutes: zod
          .number()
          .nullish()
          .describe('요청 생성 후 경과한 검토 시간(분)'),
        actionable: zod
          .boolean()
          .describe('운영자가 승인\/반려 등 후속 작업을 할 수 있는 상태 여부'),
        createdAt: zod.iso.datetime({ offset: true }).nullable(),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 공구 요청 상세 조회 (운영자)
 */
export const GetApiV1AdminGroupBuyRequestsRequestIdParams = zod.object({
  requestId: zod.number(),
});

export const GetApiV1AdminGroupBuyRequestsRequestIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    requestId: zod.number(),
    requester: zod.object({
      userId: zod.number(),
      nickname: zod.string().nullish(),
      phoneNumber: zod.string().nullish(),
      email: zod.string().nullish(),
      provider: zod.enum(['KAKAO', 'EMAIL']).nullish(),
    }),
    storeName: zod.string(),
    storeAddress: zod.string().nullish(),
    placeId: zod.string().nullish(),
    roadAddress: zod.string().nullish(),
    lotAddress: zod.string().nullish(),
    latitude: zod.number().nullish(),
    longitude: zod.number().nullish(),
    productName: zod.string(),
    additionalNote: zod.string().nullish(),
    status: zod.enum([
      'REQUEST_RECEIVED',
      'IN_REVIEW',
      'STORE_CONFIRMING',
      'COMPLETED',
      'UNAVAILABLE',
    ]),
    rejectionReason: zod.string().nullish(),
    openedGroupBuyId: zod.number().nullish(),
    statusHistory: zod.array(
      zod.object({
        status: zod.enum([
          'REQUEST_RECEIVED',
          'IN_REVIEW',
          'STORE_CONFIRMING',
          'COMPLETED',
          'UNAVAILABLE',
        ]),
        changedAt: zod.iso.datetime({ offset: true }),
      }),
    ),
    createdAt: zod.iso.datetime({ offset: true }).nullable(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 공구 요청 상태 변경
 */
export const PatchApiV1AdminGroupBuyRequestsRequestIdStatusParams = zod.object({
  requestId: zod.number(),
});

export const patchApiV1AdminGroupBuyRequestsRequestIdStatusBodyRejectionReasonMax = 500;

export const PatchApiV1AdminGroupBuyRequestsRequestIdStatusBody = zod.object({
  targetStatus: zod.enum([
    'REQUEST_RECEIVED',
    'IN_REVIEW',
    'STORE_CONFIRMING',
    'COMPLETED',
    'UNAVAILABLE',
  ]),
  rejectionReason: zod
    .string()
    .max(patchApiV1AdminGroupBuyRequestsRequestIdStatusBodyRejectionReasonMax)
    .nullish()
    .describe('targetStatus=UNAVAILABLE 시 필수'),
  openedGroupBuyId: zod
    .number()
    .nullish()
    .describe(
      'targetStatus=COMPLETED 시 필수. 실제 개설된 공구 id이며 존재 검증 후 개설 알림 발송에 사용',
    ),
});

export const PatchApiV1AdminGroupBuyRequestsRequestIdStatusResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      requestId: zod.number(),
      storeName: zod.string(),
      storeAddress: zod.string().nullish(),
      placeId: zod.string().nullish(),
      roadAddress: zod.string().nullish(),
      lotAddress: zod.string().nullish(),
      latitude: zod.number().nullish(),
      longitude: zod.number().nullish(),
      productName: zod.string(),
      additionalNote: zod.string().nullish(),
      status: zod
        .enum([
          'REQUEST_RECEIVED',
          'IN_REVIEW',
          'STORE_CONFIRMING',
          'COMPLETED',
          'UNAVAILABLE',
        ])
        .describe(
          'REQUEST_RECEIVED=요청 접수 \/ IN_REVIEW=검토 중 \/\nSTORE_CONFIRMING=매장 확인 중 \/ COMPLETED=입점 완료 \/ UNAVAILABLE=입점 불가\n',
        ),
      rejectionReason: zod
        .string()
        .nullable()
        .describe('status=UNAVAILABLE 시 노출'),
      openedGroupBuyId: zod
        .number()
        .nullable()
        .describe('status=COMPLETED 시 개설된 공구 id'),
      statusHistory: zod.array(
        zod.object({
          status: zod.enum([
            'REQUEST_RECEIVED',
            'IN_REVIEW',
            'STORE_CONFIRMING',
            'COMPLETED',
            'UNAVAILABLE',
          ]),
          changedAt: zod.iso
            .datetime({ offset: true })
            .describe(
              "UTC 기준 상태 변경 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`",
            ),
        }),
      ),
      createdAt: zod.iso
        .datetime({ offset: true })
        .describe(
          "UTC 기준 요청 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`",
        ),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * @summary 소비자 공구 개설 요청 승인 및 공구 생성
 */
export const PostApiV1AdminGroupBuyRequestsRequestIdApproveParams = zod.object({
  requestId: zod.number(),
});

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyStoreNameMax = 100;

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyStoreAddressMax = 200;

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyStorePhoneNumberMax = 20;

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyProductNameMax = 100;

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyProductDescriptionMax = 1000;

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyImageUrlsMax = 5;

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyPickupLocationMax = 200;

export const postApiV1AdminGroupBuyRequestsRequestIdApproveBodyPickupContactMax = 20;

export const PostApiV1AdminGroupBuyRequestsRequestIdApproveBody = zod.object({
  storeId: zod
    .number()
    .nullish()
    .describe(
      '기존 등록 매장을 사용할 때 입력. 없으면 매장명\/주소\/지역 정보로 신규 매장을 생성',
    ),
  storeName: zod
    .string()
    .max(postApiV1AdminGroupBuyRequestsRequestIdApproveBodyStoreNameMax)
    .nullish(),
  storeAddress: zod
    .string()
    .max(postApiV1AdminGroupBuyRequestsRequestIdApproveBodyStoreAddressMax)
    .nullish(),
  storePhoneNumber: zod
    .string()
    .max(postApiV1AdminGroupBuyRequestsRequestIdApproveBodyStorePhoneNumberMax)
    .nullish(),
  region: zod.string().nullish().describe('신규 매장 생성 시 필수'),
  district: zod.string().nullish().describe('신규 매장 생성 시 필수'),
  latitude: zod.number().nullish(),
  longitude: zod.number().nullish(),
  productName: zod
    .string()
    .max(postApiV1AdminGroupBuyRequestsRequestIdApproveBodyProductNameMax)
    .describe('공구 제목'),
  productDescription: zod
    .string()
    .max(
      postApiV1AdminGroupBuyRequestsRequestIdApproveBodyProductDescriptionMax,
    )
    .describe('공구 내용'),
  originalPrice: zod.number().min(1).nullish().describe('정가'),
  price: zod.number().min(1).describe('공구가'),
  targetQuantity: zod.number().min(1).describe('목표 수량'),
  maxQuantity: zod
    .number()
    .min(1)
    .nullish()
    .describe('최대 수량. 생략 시 목표 수량과 동일하게 저장'),
  perUserLimit: zod.number().min(1).nullish().describe('1인 구매 제한'),
  imageUrls: zod
    .array(zod.string())
    .min(1)
    .max(postApiV1AdminGroupBuyRequestsRequestIdApproveBodyImageUrlsMax)
    .describe('상품 이미지 S3 key 목록'),
  recruitmentStartAt: zod.iso.datetime({ offset: true }),
  deadline: zod.iso.datetime({ offset: true }).describe('모집 마감일시'),
  pickupDate: zod.iso.date(),
  pickupTimeStart: zod.iso.time({}),
  pickupTimeEnd: zod.iso.time({}),
  pickupLocation: zod
    .string()
    .max(postApiV1AdminGroupBuyRequestsRequestIdApproveBodyPickupLocationMax),
  pickupContact: zod
    .string()
    .max(postApiV1AdminGroupBuyRequestsRequestIdApproveBodyPickupContactMax)
    .nullish(),
});

/**
 * @summary 소비자 공구 개설 요청 반려
 */
export const PostApiV1AdminGroupBuyRequestsRequestIdRejectParams = zod.object({
  requestId: zod.number(),
});

export const postApiV1AdminGroupBuyRequestsRequestIdRejectBodyRejectionReasonMax = 200;

export const PostApiV1AdminGroupBuyRequestsRequestIdRejectBody = zod.object({
  rejectionReason: zod
    .string()
    .max(postApiV1AdminGroupBuyRequestsRequestIdRejectBodyRejectionReasonMax),
});

export const PostApiV1AdminGroupBuyRequestsRequestIdRejectResponse = zod.object(
  {
    success: zod.boolean(),
    data: zod.object({
      requestId: zod.number(),
      status: zod.enum(['COMPLETED', 'UNAVAILABLE']),
      groupBuyId: zod.number().nullish(),
    }),
    error: zod.unknown().nullable(),
  },
);

/**
 * @summary 사장님 공구 개설 요청 목록 조회
 */
export const getApiV1AdminOwnerGroupBuyRequestsQueryPageDefault = 1;

export const getApiV1AdminOwnerGroupBuyRequestsQuerySizeDefault = 20;
export const getApiV1AdminOwnerGroupBuyRequestsQuerySizeMax = 100;

export const GetApiV1AdminOwnerGroupBuyRequestsQueryParams = zod.object({
  status: zod
    .enum(['PENDING', 'APPROVED', 'REJECTED'])
    .optional()
    .describe('미입력 시 전체 조회'),
  keyword: zod
    .string()
    .optional()
    .describe('요청 ID, 공구명, 사장님 닉네임, 매장명 검색어'),
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminOwnerGroupBuyRequestsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminOwnerGroupBuyRequestsQuerySizeMax)
    .default(getApiV1AdminOwnerGroupBuyRequestsQuerySizeDefault),
});

export const GetApiV1AdminOwnerGroupBuyRequestsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        requestId: zod.number(),
        requestType: zod.enum(['OWNER']).describe('사장님 요청 공구 구분 칩'),
        productName: zod.string(),
        storeName: zod.string(),
        ownerName: zod.string().nullish(),
        originalPrice: zod.number().nullable(),
        price: zod.number(),
        discountRate: zod.number().nullish().describe('정가 대비 할인율(%)'),
        targetQuantity: zod.number(),
        pickupDate: zod.iso.date(),
        requestedAt: zod.iso
          .datetime({ offset: true })
          .nullish()
          .describe(
            "UTC 기준 요청 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`",
          ),
        reviewElapsedMinutes: zod
          .number()
          .describe('요청 생성 후 경과한 검토 시간(분)'),
        status: zod.enum(['PENDING', 'APPROVED', 'REJECTED']),
        actionable: zod.boolean().describe('승인\/반려 작업 가능 여부'),
        approvedGroupBuyId: zod.number().nullish(),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 사장님 공구 개설 요청 상세 조회
 */
export const GetApiV1AdminOwnerGroupBuyRequestsRequestIdParams = zod.object({
  requestId: zod.number(),
});

export const getApiV1AdminOwnerGroupBuyRequestsRequestIdResponseDataRejectionReasonMax = 200;

export const GetApiV1AdminOwnerGroupBuyRequestsRequestIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    requestId: zod.number(),
    requestType: zod.enum(['OWNER']).describe('사장님 요청 공구 구분 칩'),
    status: zod.enum(['PENDING', 'APPROVED', 'REJECTED']),
    owner: zod.object({
      ownerId: zod.number().nullish(),
      nickname: zod.string().nullish(),
      phoneNumber: zod.string().nullish(),
      email: zod.string().nullish(),
    }),
    store: zod.object({
      storeId: zod.number(),
      storeName: zod.string(),
      address: zod.string(),
      phoneNumber: zod.string().nullish(),
    }),
    product: zod.object({
      productName: zod.string(),
      productDescription: zod.string(),
      originalPrice: zod.number().nullish(),
      price: zod.number(),
      discountRate: zod.number().nullish().describe('정가 대비 할인율(%)'),
      targetQuantity: zod.number(),
      maxQuantity: zod.number(),
      perUserLimit: zod.number().nullish(),
    }),
    recruitment: zod.object({
      recruitmentStartAt: zod.iso
        .datetime({ offset: true })
        .nullish()
        .describe(
          '승인 후 생성된 공구의 KST 기준 모집 시작 일시. 승인 전 요청은 null',
        ),
      deadline: zod.iso
        .datetime({ offset: true })
        .describe('KST 기준 모집 마감 일시'),
      pickupDate: zod.iso.date(),
      pickupTimeStart: zod.iso.time({}),
      pickupTimeEnd: zod.iso.time({}),
      pickupLocation: zod.string(),
      pickupContact: zod.string().nullish(),
    }),
    images: zod.array(
      zod.object({
        imageUrl: zod.string(),
        sortOrder: zod.number(),
      }),
    ),
    imageCount: zod.number().describe('승인 확인 팝업에 표시할 이미지 장수'),
    rejectionReason: zod
      .string()
      .max(
        getApiV1AdminOwnerGroupBuyRequestsRequestIdResponseDataRejectionReasonMax,
      )
      .nullish(),
    approvedGroupBuyId: zod.number().nullish(),
    reviewedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe("UTC 기준 검토 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
    requestedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe("UTC 기준 요청 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`"),
    actionable: zod.boolean().describe('승인\/반려 작업 가능 여부'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 요청에 저장된 상품/가격/모집/픽업/이미지 정보로 공구를 생성한다.
 * @summary 사장님 공구 개설 요청 승인 및 공구 생성
 */
export const PostApiV1AdminOwnerGroupBuyRequestsRequestIdApproveParams =
  zod.object({
    requestId: zod.number(),
  });

/**
 * @summary 사장님 공구 개설 요청 반려
 */
export const PostApiV1AdminOwnerGroupBuyRequestsRequestIdRejectParams =
  zod.object({
    requestId: zod.number(),
  });

export const postApiV1AdminOwnerGroupBuyRequestsRequestIdRejectBodyRejectionReasonMax = 200;

export const PostApiV1AdminOwnerGroupBuyRequestsRequestIdRejectBody =
  zod.object({
    rejectionReason: zod
      .string()
      .max(
        postApiV1AdminOwnerGroupBuyRequestsRequestIdRejectBodyRejectionReasonMax,
      ),
  });

export const PostApiV1AdminOwnerGroupBuyRequestsRequestIdRejectResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      requestId: zod.number(),
      status: zod.enum(['APPROVED', 'REJECTED']),
      groupBuyId: zod.number().nullish(),
      approvalSummary: zod
        .object({
          productName: zod.string(),
          price: zod.number(),
          targetQuantity: zod.number(),
          pickupDate: zod.iso.date(),
          imageCount: zod.number(),
        })
        .nullish(),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * 환불 요청 탭/케이스/키워드 기준으로 어드민 환불 요청 목록을 조회한다.
 * @summary 운영자 환불 요청 목록 조회
 */
export const getApiV1AdminRefundRequestsQueryTabDefault = `ALL`;
export const getApiV1AdminRefundRequestsQueryCaseFilterDefault = `ALL`;
export const getApiV1AdminRefundRequestsQueryPageDefault = 1;

export const getApiV1AdminRefundRequestsQuerySizeDefault = 20;
export const getApiV1AdminRefundRequestsQuerySizeMax = 100;

export const GetApiV1AdminRefundRequestsQueryParams = zod.object({
  tab: zod
    .enum(['ALL', 'REVIEW_PENDING', 'IN_PROGRESS', 'APPROVED', 'REJECTED'])
    .default(getApiV1AdminRefundRequestsQueryTabDefault)
    .describe('전체 \/ 검토 대기 \/ 처리 중 \/ 승인 완료 \/ 거절'),
  caseFilter: zod
    .enum([
      'ALL',
      'PRE_ACHIEVEMENT_FREE_CANCEL',
      'POST_ACHIEVEMENT_CANCEL',
      'PICKUP_PERIOD_NO_SHOW',
      'OWNER_FAULT_CANCEL',
      'TARGET_NOT_MET',
      'DISPUTE_OR_DROPOUT_REFUND',
    ])
    .default(getApiV1AdminRefundRequestsQueryCaseFilterDefault)
    .describe(
      '전체 \/ 달성 전 자유 취소 \/ 달성 후 취소 \/ 픽업 기간 미수령 \/ 사장님 귀책 취소 \/ 목표 미달성 \/ 분쟁·하차 환불',
    ),
  keyword: zod.string().optional().describe('요청 ID, 소비자명, 공구명 검색어'),
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminRefundRequestsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminRefundRequestsQuerySizeMax)
    .default(getApiV1AdminRefundRequestsQuerySizeDefault),
});

export const GetApiV1AdminRefundRequestsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        requestId: zod
          .number()
          .describe('환불 요청 ID. 현재는 participationId와 동일'),
        caseFilter: zod
          .enum([
            'ALL',
            'PRE_ACHIEVEMENT_FREE_CANCEL',
            'POST_ACHIEVEMENT_CANCEL',
            'PICKUP_PERIOD_NO_SHOW',
            'OWNER_FAULT_CANCEL',
            'TARGET_NOT_MET',
            'DISPUTE_OR_DROPOUT_REFUND',
          ])
          .describe('환불 케이스'),
        consumerName: zod.string().describe('소비자명'),
        groupBuyName: zod.string().describe('공구명'),
        storeName: zod.string().describe('매장명'),
        paymentAmount: zod.number().describe('결제 금액'),
        refundAmount: zod
          .number()
          .describe(
            '환불 금액. 승인 완료는 승인 환불 금액, 검토 대기는 0 또는 입력된 승인 금액',
          ),
        ownerOpinion: zod.string().nullish().describe('사장님 의견'),
        requestedAt: zod.iso
          .datetime({ offset: true })
          .describe('환불 요청 일시'),
        slaRemainingHours: zod.number().describe('24시간 SLA 기준 잔여 시간'),
        slaWarning: zod.boolean().describe('요청 후 1시간 초과 여부'),
        status: zod
          .enum(['REVIEW_PENDING', 'IN_PROGRESS', 'APPROVED', 'REJECTED'])
          .describe('어드민 환불 요청 처리 상태'),
        actionable: zod
          .boolean()
          .describe(
            '작업 가능 여부. REVIEW_PENDING\/IN_PROGRESS는 true, APPROVED\/REJECTED는 false',
          ),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number().describe('현재 페이지 번호(0-base)'),
    size: zod.number().describe('페이지 크기'),
    hasSlaWarning: zod
      .boolean()
      .describe('요청 후 1시간 초과 SLA 경고 건 존재 여부'),
    slaWarningCount: zod.number().describe('요청 후 1시간 초과 SLA 경고 건수'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 운영자 환불 요청 상세 조회
 */
export const GetApiV1AdminRefundRequestsRequestIdParams = zod.object({
  requestId: zod.number(),
});

export const GetApiV1AdminRefundRequestsRequestIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    requestId: zod
      .number()
      .describe('환불 요청 ID. 현재는 participationId와 동일'),
    status: zod
      .enum(['REVIEW_PENDING', 'IN_PROGRESS', 'APPROVED', 'REJECTED'])
      .describe('어드민 환불 요청 처리 상태'),
    slaRemainingHours: zod.number().describe('24시간 SLA 기준 잔여 시간'),
    slaWarning: zod.boolean().describe('요청 후 1시간 초과 여부'),
    consumerNickname: zod.string().nullish().describe('소비자 닉네임'),
    consumerPhoneNumber: zod.string().nullish().describe('소비자 전화번호'),
    consumerEmail: zod.string().nullish().describe('소비자 이메일'),
    signupProvider: zod.enum(['KAKAO', 'EMAIL']).describe('가입 방식'),
    groupBuyName: zod.string().describe('공구명'),
    storeName: zod.string().describe('매장명'),
    achieved: zod
      .boolean()
      .describe(
        '공구 달성 여부. ACHIEVED, COMPLETED, CLOSED 상태는 true로 응답',
      ),
    pickupDate: zod.iso.date().describe('픽업일(YYYY-MM-DD)'),
    pickupLocation: zod.string().describe('픽업 장소'),
    paymentAmount: zod.number().describe('결제 금액'),
    refundExpectedAmount: zod.number().describe('환불 예정 금액'),
    paymentMethod: zod.string().nullish().describe('결제 수단'),
    approvalNumber: zod.string().nullish().describe('승인 번호'),
    paidAt: zod.iso.datetime({ offset: true }).nullish().describe('결제 일시'),
    refundReason: zod
      .string()
      .describe(
        '환불 사유 라벨. 자동 환불은 목표 미달성 또는 사장님 귀책 취소로 응답',
      ),
    refundReasonDetail: zod.string().nullish().describe('환불 상세 설명'),
    requestedAt: zod.iso.datetime({ offset: true }).describe('환불 요청 일시'),
    ownerOpinionSubmittedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe('사장님 의견 제출 일시'),
    ownerOpinion: zod.string().nullish().describe('사장님 의견 내용'),
    histories: zod
      .array(
        zod.object({
          type: zod.string().describe('이력 타입'),
          occurredAt: zod.iso.datetime({ offset: true }).describe('이력 시각'),
          memo: zod.string().nullish().describe('이력 메모'),
        }),
      )
      .describe('처리 이력'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 운영자 환불 요청 승인 처리
 */
export const PatchApiV1AdminRefundRequestsRequestIdApproveParams = zod.object({
  requestId: zod.number(),
});

export const patchApiV1AdminRefundRequestsRequestIdApproveBodyRefundAmountMin = 0;

export const PatchApiV1AdminRefundRequestsRequestIdApproveBody = zod.object({
  refundAmount: zod
    .number()
    .min(patchApiV1AdminRefundRequestsRequestIdApproveBodyRefundAmountMin)
    .describe('환불 승인 금액'),
});

export const PatchApiV1AdminRefundRequestsRequestIdApproveResponse = zod.object(
  {
    success: zod.boolean(),
    data: zod.object({
      requestId: zod
        .number()
        .describe('환불 요청 ID. 현재는 participationId와 동일'),
      status: zod
        .enum(['REVIEW_PENDING', 'IN_PROGRESS', 'APPROVED', 'REJECTED'])
        .describe('어드민 환불 요청 처리 상태'),
      slaRemainingHours: zod.number().describe('24시간 SLA 기준 잔여 시간'),
      slaWarning: zod.boolean().describe('요청 후 1시간 초과 여부'),
      consumerNickname: zod.string().nullish().describe('소비자 닉네임'),
      consumerPhoneNumber: zod.string().nullish().describe('소비자 전화번호'),
      consumerEmail: zod.string().nullish().describe('소비자 이메일'),
      signupProvider: zod.enum(['KAKAO', 'EMAIL']).describe('가입 방식'),
      groupBuyName: zod.string().describe('공구명'),
      storeName: zod.string().describe('매장명'),
      achieved: zod
        .boolean()
        .describe(
          '공구 달성 여부. ACHIEVED, COMPLETED, CLOSED 상태는 true로 응답',
        ),
      pickupDate: zod.iso.date().describe('픽업일(YYYY-MM-DD)'),
      pickupLocation: zod.string().describe('픽업 장소'),
      paymentAmount: zod.number().describe('결제 금액'),
      refundExpectedAmount: zod.number().describe('환불 예정 금액'),
      paymentMethod: zod.string().nullish().describe('결제 수단'),
      approvalNumber: zod.string().nullish().describe('승인 번호'),
      paidAt: zod.iso
        .datetime({ offset: true })
        .nullish()
        .describe('결제 일시'),
      refundReason: zod
        .string()
        .describe(
          '환불 사유 라벨. 자동 환불은 목표 미달성 또는 사장님 귀책 취소로 응답',
        ),
      refundReasonDetail: zod.string().nullish().describe('환불 상세 설명'),
      requestedAt: zod.iso
        .datetime({ offset: true })
        .describe('환불 요청 일시'),
      ownerOpinionSubmittedAt: zod.iso
        .datetime({ offset: true })
        .nullish()
        .describe('사장님 의견 제출 일시'),
      ownerOpinion: zod.string().nullish().describe('사장님 의견 내용'),
      histories: zod
        .array(
          zod.object({
            type: zod.string().describe('이력 타입'),
            occurredAt: zod.iso
              .datetime({ offset: true })
              .describe('이력 시각'),
            memo: zod.string().nullish().describe('이력 메모'),
          }),
        )
        .describe('처리 이력'),
    }),
    error: zod.unknown().nullable(),
  },
);

/**
 * @summary 운영자 환불 요청 거절 처리
 */
export const PatchApiV1AdminRefundRequestsRequestIdRejectParams = zod.object({
  requestId: zod.number(),
});

export const patchApiV1AdminRefundRequestsRequestIdRejectBodyRejectionReasonMax = 200;

export const PatchApiV1AdminRefundRequestsRequestIdRejectBody = zod.object({
  rejectionReason: zod
    .string()
    .max(patchApiV1AdminRefundRequestsRequestIdRejectBodyRejectionReasonMax)
    .describe('환불 요청 거절 사유'),
});

export const PatchApiV1AdminRefundRequestsRequestIdRejectResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    requestId: zod
      .number()
      .describe('환불 요청 ID. 현재는 participationId와 동일'),
    status: zod
      .enum(['REVIEW_PENDING', 'IN_PROGRESS', 'APPROVED', 'REJECTED'])
      .describe('어드민 환불 요청 처리 상태'),
    slaRemainingHours: zod.number().describe('24시간 SLA 기준 잔여 시간'),
    slaWarning: zod.boolean().describe('요청 후 1시간 초과 여부'),
    consumerNickname: zod.string().nullish().describe('소비자 닉네임'),
    consumerPhoneNumber: zod.string().nullish().describe('소비자 전화번호'),
    consumerEmail: zod.string().nullish().describe('소비자 이메일'),
    signupProvider: zod.enum(['KAKAO', 'EMAIL']).describe('가입 방식'),
    groupBuyName: zod.string().describe('공구명'),
    storeName: zod.string().describe('매장명'),
    achieved: zod
      .boolean()
      .describe(
        '공구 달성 여부. ACHIEVED, COMPLETED, CLOSED 상태는 true로 응답',
      ),
    pickupDate: zod.iso.date().describe('픽업일(YYYY-MM-DD)'),
    pickupLocation: zod.string().describe('픽업 장소'),
    paymentAmount: zod.number().describe('결제 금액'),
    refundExpectedAmount: zod.number().describe('환불 예정 금액'),
    paymentMethod: zod.string().nullish().describe('결제 수단'),
    approvalNumber: zod.string().nullish().describe('승인 번호'),
    paidAt: zod.iso.datetime({ offset: true }).nullish().describe('결제 일시'),
    refundReason: zod
      .string()
      .describe(
        '환불 사유 라벨. 자동 환불은 목표 미달성 또는 사장님 귀책 취소로 응답',
      ),
    refundReasonDetail: zod.string().nullish().describe('환불 상세 설명'),
    requestedAt: zod.iso.datetime({ offset: true }).describe('환불 요청 일시'),
    ownerOpinionSubmittedAt: zod.iso
      .datetime({ offset: true })
      .nullish()
      .describe('사장님 의견 제출 일시'),
    ownerOpinion: zod.string().nullish().describe('사장님 의견 내용'),
    histories: zod
      .array(
        zod.object({
          type: zod.string().describe('이력 타입'),
          occurredAt: zod.iso.datetime({ offset: true }).describe('이력 시각'),
          memo: zod.string().nullish().describe('이력 메모'),
        }),
      )
      .describe('처리 이력'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 선택한 연월의 정산 완료 금액, 정산 예정 금액, 서비스 수수료, 총 거래액을 조회한다. 현재 서비스 수수료 정책은 0원이다.
 * @summary 정산 현황 대시보드 조회 (운영자)
 */
export const getApiV1AdminSettlementsDashboardQueryMonthMax = 12;

export const GetApiV1AdminSettlementsDashboardQueryParams = zod.object({
  year: zod.number(),
  month: zod
    .number()
    .min(1)
    .max(getApiV1AdminSettlementsDashboardQueryMonthMax),
});

export const GetApiV1AdminSettlementsDashboardResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    year: zod.number(),
    month: zod.number(),
    completedSettlementAmount: zod.number().describe('정산 완료 금액 합계'),
    scheduledSettlementAmount: zod.number().describe('정산 예정 금액 합계'),
    platformFeeAmount: zod
      .number()
      .describe('서비스 수수료 합계. 현재 정책은 0원'),
    totalTransactionAmount: zod.number().describe('총 거래액 합계'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 선택한 연월의 정산 예정, 정산 완료, 전체 목록을 조회한다. 현재 settlementId는 groupBuyId와 동일하다.
 * @summary 정산 현황 목록 조회 (운영자)
 */
export const getApiV1AdminSettlementsQueryMonthMax = 12;

export const getApiV1AdminSettlementsQueryStatusDefault = `ALL`;
export const getApiV1AdminSettlementsQueryPageDefault = 1;

export const getApiV1AdminSettlementsQuerySizeDefault = 20;
export const getApiV1AdminSettlementsQuerySizeMax = 100;

export const GetApiV1AdminSettlementsQueryParams = zod.object({
  year: zod.number(),
  month: zod.number().min(1).max(getApiV1AdminSettlementsQueryMonthMax),
  status: zod
    .enum(['SCHEDULED', 'COMPLETED', 'ALL'])
    .default(getApiV1AdminSettlementsQueryStatusDefault)
    .describe('SCHEDULED=정산 예정, COMPLETED=정산 완료, ALL=전체'),
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminSettlementsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminSettlementsQuerySizeMax)
    .default(getApiV1AdminSettlementsQuerySizeDefault),
});

export const GetApiV1AdminSettlementsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        settlementId: zod
          .number()
          .describe('정산 식별자. 현재는 groupBuyId와 동일'),
        groupBuyId: zod.number(),
        storeName: zod.string(),
        productName: zod.string(),
        pickupCompletedDate: zod.iso
          .date()
          .describe('픽업 완료 기준일. 현재는 공구 pickupDate 기준'),
        participantCount: zod.number().describe('정산 대상 참여 인원'),
        totalPaymentAmount: zod.number().describe('총 결제액'),
        refundDeductionAmount: zod.number().describe('환불 차감액'),
        platformFeeAmount: zod
          .number()
          .describe('서비스 수수료. 현재 정책은 0원'),
        settlementAmount: zod.number().describe('총 결제액 - 환불 차감액'),
        scheduledSettlementDate: zod.iso
          .date()
          .describe('정산 예정일. 현재 정책은 pickupCompletedDate + 3일'),
        status: zod.enum(['SCHEDULED', 'COMPLETED']),
        actionable: zod.boolean().describe('운영 작업 가능 여부'),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 목록에서 선택한 정산 건의 상세 팝업용 정보를 조회한다. 현재 settlementId는 groupBuyId와 동일하다.
 * @summary 정산 현황 상세 조회 (운영자)
 */
export const GetApiV1AdminSettlementsSettlementIdParams = zod.object({
  settlementId: zod.number(),
});

export const GetApiV1AdminSettlementsSettlementIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    settlementId: zod
      .number()
      .describe('정산 식별자. 현재는 groupBuyId와 동일'),
    groupBuyId: zod.number(),
    storeName: zod.string(),
    productName: zod.string(),
    pickupCompletedDate: zod.iso
      .date()
      .describe('픽업 완료 기준일. 현재는 공구 pickupDate 기준'),
    participantCount: zod.number().describe('정산 대상 참여 인원'),
    totalPaymentAmount: zod.number().describe('총 결제액'),
    refundDeductionAmount: zod.number().describe('환불 차감액'),
    platformFeeAmount: zod.number().describe('서비스 수수료. 현재 정책은 0원'),
    settlementAmount: zod.number().describe('총 결제액 - 환불 차감액'),
    scheduledSettlementDate: zod.iso
      .date()
      .describe('정산 예정일. 현재 정책은 pickupCompletedDate + 3일'),
    status: zod.enum(['SCHEDULED', 'COMPLETED']),
    actionable: zod.boolean().describe('운영 작업 가능 여부'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 거래 제한 대상 조회
 */
export const getApiV1AdminTransactionRestrictionsQueryStatusDefault = `ACTIVE`;
export const getApiV1AdminTransactionRestrictionsQueryPageDefault = 1;

export const getApiV1AdminTransactionRestrictionsQuerySizeDefault = 20;
export const getApiV1AdminTransactionRestrictionsQuerySizeMax = 100;

export const GetApiV1AdminTransactionRestrictionsQueryParams = zod.object({
  status: zod
    .enum(['ACTIVE', 'RELEASED'])
    .default(getApiV1AdminTransactionRestrictionsQueryStatusDefault),
  page: zod
    .number()
    .min(1)
    .default(getApiV1AdminTransactionRestrictionsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1AdminTransactionRestrictionsQuerySizeMax)
    .default(getApiV1AdminTransactionRestrictionsQuerySizeDefault),
});

export const GetApiV1AdminTransactionRestrictionsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        id: zod.number(),
        userId: zod.number(),
        nickname: zod.string().nullish(),
        restrictionType: zod.enum(['PARTICIPATION', 'ROOM_OPENING']),
        reason: zod.enum([
          'UNPAID_THRESHOLD',
          'DUPLICATE_SETTLEMENT_ACCOUNT',
          'RAPID_ROOM_CREATION',
        ]),
        status: zod.enum(['ACTIVE', 'RELEASED']),
        triggeredAt: zod.iso.datetime({ offset: true }),
        releasedAt: zod.iso.datetime({ offset: true }).nullish(),
        releaseReason: zod.string().nullish(),
      }),
    ),
    totalElements: zod.number(),
    totalPages: zod.number(),
    number: zod.number(),
    size: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 정산 이체 미납 처리
 */
export const PatchApiV1AdminSettlementTransfersSettlementTransferIdUnpaidParams =
  zod.object({
    settlementTransferId: zod.number(),
  });

export const PatchApiV1AdminSettlementTransfersSettlementTransferIdUnpaidResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.unknown().nullable(),
    error: zod.unknown().nullable(),
  });

/**
 * @summary 거래 제한 수동 해제
 */
export const PatchApiV1AdminTransactionRestrictionsRestrictionIdReleaseParams =
  zod.object({
    restrictionId: zod.number(),
  });

export const patchApiV1AdminTransactionRestrictionsRestrictionIdReleaseBodyReasonMax = 500;

export const PatchApiV1AdminTransactionRestrictionsRestrictionIdReleaseBody =
  zod.object({
    reason: zod
      .string()
      .max(
        patchApiV1AdminTransactionRestrictionsRestrictionIdReleaseBodyReasonMax,
      ),
  });

export const PatchApiV1AdminTransactionRestrictionsRestrictionIdReleaseResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.unknown().nullable(),
    error: zod.unknown().nullable(),
  });
