/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 현재 로그인 사용자의 활성 역할 기준으로 알림 목록을 조회한다.
- 소비자 역할(BUYER): 소비자 알림만 조회
- 사장님 역할(SELLER): 사장님 알림만 조회
- 관리자 역할(ADMIN): 앱 내 알림 API를 사용할 수 없다.
- 역할에 맞지 않는 `category`를 요청하면 400 오류를 반환한다.

 * @summary 알림 목록 조회 (폴링용)
 */
export const getApiV1NotificationsQueryCategoryDefault = `ALL`;
export const getApiV1NotificationsQueryLimitDefault = 20;
export const getApiV1NotificationsQueryLimitMax = 100;

export const GetApiV1NotificationsQueryParams = zod.object({
  category: zod
    .enum([
      'ALL',
      'TOGETHER',
      'SETTLEMENT',
      'PICKUP',
      'WISH',
      'APPLY',
      'REQUEST',
      'TODAY_PICKUP',
      'REMINDER',
      'CONFIRMED',
      'CANCELLED',
    ])
    .default(getApiV1NotificationsQueryCategoryDefault)
    .describe(
      '역할별 알림 탭 필터. 지정하지 않으면 전체 알림을 조회한다.\n- `TOGETHER`: 함께 사기 방 참여·결제·정산 관련 알림\n- `SETTLEMENT`: 송금 요청·확인·정산 리마인드 관련 알림\n- `PICKUP`: 픽업 일정·QR·수령 확인 관련 알림\n- `WISH`: 찜 상품 마감·달성 관련 알림\n- 사장님 역할은 기존 `TODAY_PICKUP`, `REMINDER`, `CONFIRMED`, `CANCELLED` 필터를 사용한다.\n',
    ),
  cursor: zod
    .string()
    .optional()
    .describe('다음 페이지 조회 커서. 형식: `{occurredAt}|{id}`'),
  limit: zod
    .number()
    .min(1)
    .max(getApiV1NotificationsQueryLimitMax)
    .default(getApiV1NotificationsQueryLimitDefault)
    .describe('조회 개수 (1~100, 기본 20)'),
});

export const GetApiV1NotificationsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    items: zod.array(
      zod.object({
        id: zod.number(),
        type: zod.enum(['PICKUP', 'WISH', 'APPLY', 'REQUEST']),
        tab: zod
          .enum(['TOGETHER', 'SETTLEMENT', 'PICKUP', 'WISH'])
          .nullish()
          .describe('소비자 알림 탭 분류. 사장님 알림은 null'),
        scenario: zod
          .enum([
            'NEW_PARTICIPANT',
            'MINIMUM_QUANTITY_REACHED',
            'MAXIMUM_QUANTITY_REACHED',
            'BELOW_MINIMUM_AFTER_CANCELLATION',
            'PAYMENT_DEADLINE_DAY_BEFORE',
            'PAYMENT_DEADLINE_SAME_DAY',
            'ROOM_AUTO_CLOSED',
            'ORGANIZER_PAYMENT_COMPLETED',
            'ROOM_LOCKED',
            'TRANSFER_CONFIRMED',
            'SETTLEMENT_REQUEST_REMINDER',
            'PICKUP_SCHEDULE_CHANGED',
            'PICKUP_DAY_BEFORE',
            'PICKUP_SAME_DAY',
            'RECEIVE_GUIDE',
            'STORE_REQUEST_RESULT',
            'WISH_DEADLINE_MINUS_3_DAYS',
            'WISH_DEADLINE_MINUS_1_DAY',
            'WISH_TARGET_ACHIEVED',
          ])
          .nullish()
          .describe(
            '기능명세서 기준 소비자 알림 발생 시나리오. 사장님 알림은 `scenario`을 사용하지 않는다.\n`WISH_DEADLINE_MINUS_3_DAYS`, `WISH_DEADLINE_MINUS_1_DAY`는 동일 이름의 WISH 트리거와 매핑된다.\n`WISH_TARGET_ACHIEVED`는 `WISH_TARGET_ACHIEVED_IMMEDIATE` 트리거와 매핑된다.\n',
          ),
        title: zod.string(),
        body: zod.string().describe('알림 본문 요약'),
        isRead: zod.boolean(),
        occurredAt: zod.iso.datetime({ offset: true }),
        targetId: zod.number().nullish(),
        deeplinkType: zod.enum([
          'PICKUP_GUIDE',
          'GROUPBUY_DETAIL',
          'MY_APPLYING',
          'REQUEST_STATUS',
        ]),
        triggerType: zod
          .enum([
            'PICKUP_SAME_DAY_MORNING',
            'PICKUP_DAY_BEFORE_MORNING',
            'PICKUP_NOT_COMPLETED_AFTER_CUTOFF',
            'WISH_DEADLINE_MINUS_3_DAYS',
            'WISH_DEADLINE_MINUS_1_DAY',
            'WISH_TARGET_ACHIEVED_IMMEDIATE',
            'APPLY_PAYMENT_SUCCESS_IMMEDIATE',
            'APPLY_GROUPBUY_ACHIEVED_IMMEDIATE',
            'APPLY_GROUPBUY_FAILED_IMMEDIATE',
            'REQUEST_OPENED_IMMEDIATE',
            'REQUEST_REJECTED_IMMEDIATE',
            'REQUEST_NEW_PARTICIPANT_IMMEDIATE',
            'REQUEST_TARGET_ACHIEVED_IMMEDIATE',
            'REQUEST_DEADLINE_MINUS_3_DAYS',
            'OWNER_PICKUP_SAME_DAY_MORNING',
            'OWNER_PICKUP_DAY_BEFORE_MORNING',
            'OWNER_GROUPBUY_ACHIEVED_IMMEDIATE',
            'OWNER_GROUPBUY_FAILED_IMMEDIATE',
            'OWNER_CLOSE_REQUEST_APPROVED_IMMEDIATE',
            'OWNER_CLOSE_REQUEST_REJECTED_IMMEDIATE',
            'OWNER_OPEN_REQUEST_APPROVED_IMMEDIATE',
            'OWNER_OPEN_REQUEST_REJECTED_IMMEDIATE',
            'OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE',
            'OWNER_ORDER_CANCELLED_IMMEDIATE',
          ])
          .describe(
            '알림 시나리오 식별자입니다.\n1=PICKUP_SAME_DAY_MORNING\n2=PICKUP_DAY_BEFORE_MORNING\n3=PICKUP_NOT_COMPLETED_AFTER_CUTOFF\n4=WISH_DEADLINE_MINUS_3_DAYS\n5=WISH_DEADLINE_MINUS_1_DAY\n6=WISH_TARGET_ACHIEVED_IMMEDIATE\n7=APPLY_PAYMENT_SUCCESS_IMMEDIATE\n8=APPLY_GROUPBUY_ACHIEVED_IMMEDIATE\n9=APPLY_GROUPBUY_FAILED_IMMEDIATE\n10=REQUEST_OPENED_IMMEDIATE\n11=REQUEST_REJECTED_IMMEDIATE\n12=REQUEST_NEW_PARTICIPANT_IMMEDIATE\n13=REQUEST_TARGET_ACHIEVED_IMMEDIATE\n14=REQUEST_DEADLINE_MINUS_3_DAYS\n15=OWNER_PICKUP_SAME_DAY_MORNING\n16=OWNER_PICKUP_DAY_BEFORE_MORNING\n17=OWNER_GROUPBUY_ACHIEVED_IMMEDIATE\n18=OWNER_GROUPBUY_FAILED_IMMEDIATE\n19=OWNER_CLOSE_REQUEST_APPROVED_IMMEDIATE\n20=OWNER_CLOSE_REQUEST_REJECTED_IMMEDIATE\n21=OWNER_OPEN_REQUEST_APPROVED_IMMEDIATE\n22=OWNER_OPEN_REQUEST_REJECTED_IMMEDIATE\n23=OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE\n24=OWNER_ORDER_CANCELLED_IMMEDIATE\n',
          )
          .nullish()
          .describe(
            '알림 트리거 타입(1~24 시나리오 식별). 기존 데이터는 null일 수 있습니다.',
          ),
        deeplinkParams: zod
          .record(zod.string(), zod.string())
          .describe(
            '딥링크 파라미터. PICKUP_GUIDE는 participationId, GROUPBUY_DETAIL\/MY_APPLYING은 groupBuyId, REQUEST_STATUS는 requestId를 사용합니다.',
          ),
        action: zod
          .object({
            type: zod
              .enum([
                'VIEW_ROOM',
                'INVITE',
                'PAY',
                'TRANSFER',
                'OPEN_QR',
                'CONFIRM_RECEIPT',
              ])
              .describe('알림 카드에서 바로 실행할 수 있는 인라인 액션'),
            label: zod
              .enum([
                '방 보기',
                '초대하기',
                '결제하기',
                '송금하기',
                'QR 열기',
                '받았어요',
              ])
              .describe('버튼 노출 문구'),
            deeplinkType: zod.enum([
              'PICKUP_GUIDE',
              'GROUPBUY_DETAIL',
              'MY_APPLYING',
              'REQUEST_STATUS',
            ]),
            deeplinkParams: zod
              .record(zod.string(), zod.string())
              .describe('액션 실행 대상 식별자'),
          })
          .nullish()
          .describe('인라인 액션이 없는 알림은 null'),
        section: zod.enum(['TODAY', 'YESTERDAY', 'OLDER']),
      }),
    ),
    nextCursor: zod.string().nullish(),
    hasNext: zod.boolean(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 현재 로그인 사용자의 활성 역할 기준 scope에 해당하는 미읽음 알림 개수만 조회한다.
- BUYER면 소비자 알림 개수만 집계
- SELLER면 사장님 알림 개수만 집계

 * @summary 미읽음 알림 개수 조회
 */
export const GetApiV1NotificationsUnreadCountResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    count: zod.number(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 현재 로그인 사용자의 활성 역할 기준 scope에 해당하는 알림만 전체 읽음 처리한다.
- BUYER면 소비자 알림만 읽음 처리
- SELLER면 사장님 알림만 읽음 처리

 * @summary 전체 알림 읽음 처리
 */
export const PatchApiV1NotificationsReadAllResponse = zod.object({
  success: zod.boolean(),
  data: zod.unknown().nullable(),
  error: zod.unknown().nullable(),
});

/**
 * 현재 로그인 사용자의 활성 역할 scope에 속한 본인 알림만 읽음 처리할 수 있다.
 * @summary 알림 단건 읽음 처리
 */
export const PatchApiV1NotificationsNotificationIdReadParams = zod.object({
  notificationId: zod.number(),
});

export const PatchApiV1NotificationsNotificationIdReadResponse = zod.object({
  success: zod.boolean(),
  data: zod.unknown().nullable(),
  error: zod.unknown().nullable(),
});
