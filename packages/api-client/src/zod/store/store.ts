/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 함께 사기 방 생성 화면의 캘린더에 사용할 매장별 픽업 가능 날짜와 1시간 단위 시간대를 반환한다.
지난 날짜, 준비 기간 이내 날짜, 최대 리드타임 초과 날짜, 정기·임시 휴무일은 선택 불가로 반환한다.
`paymentDeadline`은 선택한 픽업일에서 매장 준비 기간을 뺀 날의 23:59이며, 당일 마감 여부도 함께 제공한다.

 * @summary 방 개설용 픽업 가능 날짜·시간대 조회
 */
export const GetApiV1StoresStoreIdPickupAvailabilityParams = zod.object({
  storeId: zod.number(),
});

export const GetApiV1StoresStoreIdPickupAvailabilityQueryParams = zod.object({
  from: zod.iso
    .date()
    .optional()
    .describe('조회 시작일. 생략하면 서버 기준 오늘이다.'),
  to: zod.iso
    .date()
    .optional()
    .describe('조회 종료일. 생략하면 매장 최대 리드타임까지다.'),
});

export const getApiV1StoresStoreIdPickupAvailabilityResponseDataPreparationDaysMin = 0;

export const getApiV1StoresStoreIdPickupAvailabilityResponseDataDatesItemSlotsItemRemainingQuantityMin = 0;

export const GetApiV1StoresStoreIdPickupAvailabilityResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    storeId: zod.number(),
    preparationDays: zod
      .number()
      .min(
        getApiV1StoresStoreIdPickupAvailabilityResponseDataPreparationDaysMin,
      )
      .describe('선택일 이전에 확보해야 하는 준비일 수'),
    maxAdvanceDays: zod
      .number()
      .min(1)
      .describe('오늘부터 선택할 수 있는 최대 선행일 수'),
    dates: zod.array(
      zod.object({
        date: zod.iso.date(),
        selectable: zod.boolean(),
        unavailableReason: zod
          .enum([
            'PAST_DATE',
            'PREPARATION_PERIOD',
            'MAX_LEAD_DAYS',
            'REGULAR_HOLIDAY',
            'TEMPORARY_HOLIDAY',
            'NO_ACTIVE_SLOT',
            'FULL',
          ])
          .nullish(),
        paymentDeadline: zod.iso
          .datetime({ offset: true })
          .nullable()
          .describe('선택 가능일이면 픽업일에서 준비 기간을 뺀 날 23:59이다.'),
        sameDayPaymentWarning: zod
          .boolean()
          .describe(
            '결제 마감일이 오늘이어서 즉시 결제 주의 문구를 보여야 하는지 여부',
          ),
        slots: zod.array(
          zod.object({
            startTime: zod.iso.time({}),
            endTime: zod.iso.time({}),
            selectable: zod.boolean(),
            unavailableReason: zod
              .enum(['STORE_CLOSED', 'FULL', 'INACTIVE'])
              .nullish(),
            remainingQuantity: zod
              .number()
              .min(
                getApiV1StoresStoreIdPickupAvailabilityResponseDataDatesItemSlotsItemRemainingQuantityMin,
              )
              .nullish(),
          }),
        ),
      }),
    ),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 매장 소유자 또는 운영자가 준비 기간, 최대 리드타임, 정기 휴무, 임시 휴무, 픽업 시간대를 조회한다.
 * @summary 매장 픽업 정책 조회
 */
export const GetApiV1StoresStoreIdPickupPolicyParams = zod.object({
  storeId: zod.number(),
});

export const getApiV1StoresStoreIdPickupPolicyResponseDataPreparationDaysMin = 0;

export const getApiV1StoresStoreIdPickupPolicyResponseDataBusinessHoursItemDayOfWeekMax = 7;

export const getApiV1StoresStoreIdPickupPolicyResponseDataHolidaysItemReasonMax = 100;

export const getApiV1StoresStoreIdPickupPolicyResponseDataTimeSlotsItemDayOfWeekMax = 7;

export const GetApiV1StoresStoreIdPickupPolicyResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    storeId: zod.number(),
    preparationDays: zod
      .number()
      .min(getApiV1StoresStoreIdPickupPolicyResponseDataPreparationDaysMin),
    maxAdvanceDays: zod.number().min(1),
    businessHours: zod.array(
      zod.object({
        dayOfWeek: zod
          .number()
          .min(1)
          .max(
            getApiV1StoresStoreIdPickupPolicyResponseDataBusinessHoursItemDayOfWeekMax,
          )
          .describe('월=1, 일=7'),
        isClosed: zod.boolean(),
        openTime: zod.iso.time({}).nullish(),
        closeTime: zod.iso.time({}).nullish(),
      }),
    ),
    holidays: zod.array(
      zod.object({
        date: zod.iso.date(),
        reason: zod
          .string()
          .max(
            getApiV1StoresStoreIdPickupPolicyResponseDataHolidaysItemReasonMax,
          )
          .nullish(),
        source: zod.enum(['NAVER', 'ADMIN', 'OWNER']),
      }),
    ),
    timeSlots: zod.array(
      zod.object({
        dayOfWeek: zod
          .number()
          .min(1)
          .max(
            getApiV1StoresStoreIdPickupPolicyResponseDataTimeSlotsItemDayOfWeekMax,
          ),
        startTime: zod.iso.time({}),
        endTime: zod.iso.time({}),
        active: zod.boolean(),
        slotCapacity: zod.number().min(1).nullish(),
      }),
    ),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 현재 역할이 해당 매장 SELLER 또는 ADMIN일 때만 수정할 수 있다. 시간대별 수량 제한은 미확정 정책이므로 `capacity`가 null이면 제한하지 않는다.
 * @summary 매장 픽업 정책 변경
 */
export const PatchApiV1StoresStoreIdPickupPolicyParams = zod.object({
  storeId: zod.number(),
});

export const patchApiV1StoresStoreIdPickupPolicyBodyPreparationDaysMin = 0;

export const patchApiV1StoresStoreIdPickupPolicyBodyBusinessHoursItemDayOfWeekMax = 7;

export const patchApiV1StoresStoreIdPickupPolicyBodyBusinessHoursMin = 7;
export const patchApiV1StoresStoreIdPickupPolicyBodyBusinessHoursMax = 7;

export const patchApiV1StoresStoreIdPickupPolicyBodyHolidaysItemReasonMax = 100;

export const patchApiV1StoresStoreIdPickupPolicyBodyTimeSlotsItemDayOfWeekMax = 7;

export const PatchApiV1StoresStoreIdPickupPolicyBody = zod.object({
  preparationDays: zod
    .number()
    .min(patchApiV1StoresStoreIdPickupPolicyBodyPreparationDaysMin),
  maxAdvanceDays: zod.number().min(1),
  businessHours: zod
    .array(
      zod.object({
        dayOfWeek: zod
          .number()
          .min(1)
          .max(
            patchApiV1StoresStoreIdPickupPolicyBodyBusinessHoursItemDayOfWeekMax,
          )
          .describe('월=1, 일=7'),
        isClosed: zod.boolean(),
        openTime: zod.iso.time({}).nullish(),
        closeTime: zod.iso.time({}).nullish(),
      }),
    )
    .min(patchApiV1StoresStoreIdPickupPolicyBodyBusinessHoursMin)
    .max(patchApiV1StoresStoreIdPickupPolicyBodyBusinessHoursMax),
  holidays: zod.array(
    zod.object({
      date: zod.iso.date(),
      reason: zod
        .string()
        .max(patchApiV1StoresStoreIdPickupPolicyBodyHolidaysItemReasonMax)
        .nullish(),
      source: zod.enum(['NAVER', 'ADMIN', 'OWNER']),
    }),
  ),
  timeSlots: zod.array(
    zod.object({
      dayOfWeek: zod
        .number()
        .min(1)
        .max(patchApiV1StoresStoreIdPickupPolicyBodyTimeSlotsItemDayOfWeekMax),
      startTime: zod.iso.time({}),
      endTime: zod.iso.time({}),
      active: zod.boolean(),
      slotCapacity: zod.number().min(1).nullish(),
    }),
  ),
});

export const patchApiV1StoresStoreIdPickupPolicyResponseDataPreparationDaysMin = 0;

export const patchApiV1StoresStoreIdPickupPolicyResponseDataBusinessHoursItemDayOfWeekMax = 7;

export const patchApiV1StoresStoreIdPickupPolicyResponseDataHolidaysItemReasonMax = 100;

export const patchApiV1StoresStoreIdPickupPolicyResponseDataTimeSlotsItemDayOfWeekMax = 7;

export const PatchApiV1StoresStoreIdPickupPolicyResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    storeId: zod.number(),
    preparationDays: zod
      .number()
      .min(patchApiV1StoresStoreIdPickupPolicyResponseDataPreparationDaysMin),
    maxAdvanceDays: zod.number().min(1),
    businessHours: zod.array(
      zod.object({
        dayOfWeek: zod
          .number()
          .min(1)
          .max(
            patchApiV1StoresStoreIdPickupPolicyResponseDataBusinessHoursItemDayOfWeekMax,
          )
          .describe('월=1, 일=7'),
        isClosed: zod.boolean(),
        openTime: zod.iso.time({}).nullish(),
        closeTime: zod.iso.time({}).nullish(),
      }),
    ),
    holidays: zod.array(
      zod.object({
        date: zod.iso.date(),
        reason: zod
          .string()
          .max(
            patchApiV1StoresStoreIdPickupPolicyResponseDataHolidaysItemReasonMax,
          )
          .nullish(),
        source: zod.enum(['NAVER', 'ADMIN', 'OWNER']),
      }),
    ),
    timeSlots: zod.array(
      zod.object({
        dayOfWeek: zod
          .number()
          .min(1)
          .max(
            patchApiV1StoresStoreIdPickupPolicyResponseDataTimeSlotsItemDayOfWeekMax,
          ),
        startTime: zod.iso.time({}),
        endTime: zod.iso.time({}),
        active: zod.boolean(),
        slotCapacity: zod.number().min(1).nullish(),
      }),
    ),
  }),
  error: zod.unknown().nullable(),
});
