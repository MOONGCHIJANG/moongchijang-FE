/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 총대가 방 결제 완료 후 참여자에게 공개할 정산 계좌를 등록한다.
제3자 제공 동의가 필수이며, 확약 완료 참여자에게만 예금주·은행·계좌번호를 공개한다.

 * @summary 총대 정산 계좌 등록 또는 변경
 */
export const PutApiV1GroupBuysGroupBuyIdSettlementAccountParams = zod.object({
  groupBuyId: zod.number(),
});

export const putApiV1GroupBuysGroupBuyIdSettlementAccountBodyAccountNumberMin = 4;
export const putApiV1GroupBuysGroupBuyIdSettlementAccountBodyAccountNumberMax = 50;

export const PutApiV1GroupBuysGroupBuyIdSettlementAccountBody = zod.object({
  bankCode: zod.string(),
  bankName: zod.string(),
  accountNumber: zod
    .string()
    .min(putApiV1GroupBuysGroupBuyIdSettlementAccountBodyAccountNumberMin)
    .max(putApiV1GroupBuysGroupBuyIdSettlementAccountBodyAccountNumberMax),
  accountHolder: zod.string(),
  thirdPartyProvisionAgreed: zod
    .literal(true)
    .describe('확약 완료 참여자에게 정산 계좌정보를 제공하는 것에 대한 동의'),
});

export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTotalExpectedAmountMin = 0;

export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTotalSubmittedAmountMin = 0;

export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTotalConfirmedAmountMin = 0;

export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataMyTransferOneExpectedAmountMin = 0;

export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataMyTransferOneReminderCountMin = 0;
export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataMyTransferOneReminderCountMax = 3;

export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTransfersItemExpectedAmountMin = 0;

export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTransfersItemReminderCountMin = 0;
export const putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTransfersItemReminderCountMax = 3;

export const PutApiV1GroupBuysGroupBuyIdSettlementAccountResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    status: zod.enum([
      'NOT_STARTED',
      'AWAITING_ACCOUNT',
      'OPEN',
      'CLOSED',
      'OVERDUE',
    ]),
    settlementDeadline: zod.iso
      .datetime({ offset: true })
      .describe('픽업일 24시간 전. 미송금 금액은 총대 부담으로 기록된다.'),
    accountVisible: zod.boolean(),
    account: zod
      .object({
        bankCode: zod.string(),
        bankName: zod.string(),
        accountHolder: zod.string(),
        accountNumber: zod
          .string()
          .nullish()
          .describe(
            '정산 기간의 확약 완료 참여자 또는 총대에게만 전체 값이 제공된다.',
          ),
        accountNumberMasked: zod.string(),
        visibleToCurrentUser: zod.boolean(),
      })
      .nullish(),
    totalExpectedAmount: zod
      .number()
      .min(
        putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTotalExpectedAmountMin,
      ),
    totalSubmittedAmount: zod
      .number()
      .min(
        putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTotalSubmittedAmountMin,
      ),
    totalConfirmedAmount: zod
      .number()
      .min(
        putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTotalConfirmedAmountMin,
      ),
    myTransfer: zod
      .object({
        transferId: zod.number(),
        participationId: zod.number(),
        nickname: zod.string(),
        expectedAmount: zod
          .number()
          .min(
            putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataMyTransferOneExpectedAmountMin,
          ),
        status: zod.enum(['PENDING', 'SUBMITTED', 'CONFIRMED', 'UNPAID']),
        depositorName: zod.string().nullish(),
        submittedAt: zod.iso.datetime({ offset: true }).nullish(),
        confirmedAt: zod.iso.datetime({ offset: true }).nullish(),
        reminderCount: zod
          .number()
          .min(
            putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataMyTransferOneReminderCountMin,
          )
          .max(
            putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataMyTransferOneReminderCountMax,
          ),
        nextReminderAvailableAt: zod.iso.datetime({ offset: true }).nullish(),
      })
      .nullish(),
    transfers: zod
      .array(
        zod.object({
          transferId: zod.number(),
          participationId: zod.number(),
          nickname: zod.string(),
          expectedAmount: zod
            .number()
            .min(
              putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTransfersItemExpectedAmountMin,
            ),
          status: zod.enum(['PENDING', 'SUBMITTED', 'CONFIRMED', 'UNPAID']),
          depositorName: zod.string().nullish(),
          submittedAt: zod.iso.datetime({ offset: true }).nullish(),
          confirmedAt: zod.iso.datetime({ offset: true }).nullish(),
          reminderCount: zod
            .number()
            .min(
              putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTransfersItemReminderCountMin,
            )
            .max(
              putApiV1GroupBuysGroupBuyIdSettlementAccountResponseDataTransfersItemReminderCountMax,
            ),
          nextReminderAvailableAt: zod.iso.datetime({ offset: true }).nullish(),
        }),
      )
      .describe('총대에게는 전체 목록, 참여자에게는 자신의 항목만 반환한다.'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 참여자는 자신의 송금 상태와 총대 계좌를, 총대는 확약 참여자 전체의 송금 상태·합계를 조회한다.
개인정보 보호를 위해 정산 기간에만 확약 완료 참여자의 계좌정보를 공개하며 종료 뒤에는 마스킹한다.

 * @summary 방 정산 현황 조회
 */
export const GetApiV1GroupBuysGroupBuyIdSettlementParams = zod.object({
  groupBuyId: zod.number(),
});

export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataTotalExpectedAmountMin = 0;

export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataTotalSubmittedAmountMin = 0;

export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataTotalConfirmedAmountMin = 0;

export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataMyTransferOneExpectedAmountMin = 0;

export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataMyTransferOneReminderCountMin = 0;
export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataMyTransferOneReminderCountMax = 3;

export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataTransfersItemExpectedAmountMin = 0;

export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataTransfersItemReminderCountMin = 0;
export const getApiV1GroupBuysGroupBuyIdSettlementResponseDataTransfersItemReminderCountMax = 3;

export const GetApiV1GroupBuysGroupBuyIdSettlementResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    status: zod.enum([
      'NOT_STARTED',
      'AWAITING_ACCOUNT',
      'OPEN',
      'CLOSED',
      'OVERDUE',
    ]),
    settlementDeadline: zod.iso
      .datetime({ offset: true })
      .describe('픽업일 24시간 전. 미송금 금액은 총대 부담으로 기록된다.'),
    accountVisible: zod.boolean(),
    account: zod
      .object({
        bankCode: zod.string(),
        bankName: zod.string(),
        accountHolder: zod.string(),
        accountNumber: zod
          .string()
          .nullish()
          .describe(
            '정산 기간의 확약 완료 참여자 또는 총대에게만 전체 값이 제공된다.',
          ),
        accountNumberMasked: zod.string(),
        visibleToCurrentUser: zod.boolean(),
      })
      .nullish(),
    totalExpectedAmount: zod
      .number()
      .min(
        getApiV1GroupBuysGroupBuyIdSettlementResponseDataTotalExpectedAmountMin,
      ),
    totalSubmittedAmount: zod
      .number()
      .min(
        getApiV1GroupBuysGroupBuyIdSettlementResponseDataTotalSubmittedAmountMin,
      ),
    totalConfirmedAmount: zod
      .number()
      .min(
        getApiV1GroupBuysGroupBuyIdSettlementResponseDataTotalConfirmedAmountMin,
      ),
    myTransfer: zod
      .object({
        transferId: zod.number(),
        participationId: zod.number(),
        nickname: zod.string(),
        expectedAmount: zod
          .number()
          .min(
            getApiV1GroupBuysGroupBuyIdSettlementResponseDataMyTransferOneExpectedAmountMin,
          ),
        status: zod.enum(['PENDING', 'SUBMITTED', 'CONFIRMED', 'UNPAID']),
        depositorName: zod.string().nullish(),
        submittedAt: zod.iso.datetime({ offset: true }).nullish(),
        confirmedAt: zod.iso.datetime({ offset: true }).nullish(),
        reminderCount: zod
          .number()
          .min(
            getApiV1GroupBuysGroupBuyIdSettlementResponseDataMyTransferOneReminderCountMin,
          )
          .max(
            getApiV1GroupBuysGroupBuyIdSettlementResponseDataMyTransferOneReminderCountMax,
          ),
        nextReminderAvailableAt: zod.iso.datetime({ offset: true }).nullish(),
      })
      .nullish(),
    transfers: zod
      .array(
        zod.object({
          transferId: zod.number(),
          participationId: zod.number(),
          nickname: zod.string(),
          expectedAmount: zod
            .number()
            .min(
              getApiV1GroupBuysGroupBuyIdSettlementResponseDataTransfersItemExpectedAmountMin,
            ),
          status: zod.enum(['PENDING', 'SUBMITTED', 'CONFIRMED', 'UNPAID']),
          depositorName: zod.string().nullish(),
          submittedAt: zod.iso.datetime({ offset: true }).nullish(),
          confirmedAt: zod.iso.datetime({ offset: true }).nullish(),
          reminderCount: zod
            .number()
            .min(
              getApiV1GroupBuysGroupBuyIdSettlementResponseDataTransfersItemReminderCountMin,
            )
            .max(
              getApiV1GroupBuysGroupBuyIdSettlementResponseDataTransfersItemReminderCountMax,
            ),
          nextReminderAvailableAt: zod.iso.datetime({ offset: true }).nullish(),
        }),
      )
      .describe('총대에게는 전체 목록, 참여자에게는 자신의 항목만 반환한다.'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 참여자가 총대 계좌로 이체한 뒤 송금 완료를 표시한다. 플랫폼은 실제 입금을 검증하거나 중개하지 않는다.
입금자명은 닉네임과 금액 접미어를 권장하며, 총대는 별도 확인 후 상태를 확정한다.

 * @summary 내 송금 완료 표시
 */
export const PutApiV1GroupBuysGroupBuyIdSettlementTransfersMeParams =
  zod.object({
    groupBuyId: zod.number(),
  });

export const putApiV1GroupBuysGroupBuyIdSettlementTransfersMeBodyDepositorNameMax = 30;

export const PutApiV1GroupBuysGroupBuyIdSettlementTransfersMeBody = zod.object({
  depositorName: zod
    .string()
    .max(putApiV1GroupBuysGroupBuyIdSettlementTransfersMeBodyDepositorNameMax)
    .describe('실제 이체자명. 닉네임과 금액 접미어 표기를 권장한다.'),
});

export const putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseDataExpectedAmountMin = 0;

export const putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseDataReminderCountMin = 0;
export const putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseDataReminderCountMax = 3;

export const PutApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      transferId: zod.number(),
      participationId: zod.number(),
      nickname: zod.string(),
      expectedAmount: zod
        .number()
        .min(
          putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseDataExpectedAmountMin,
        ),
      status: zod.enum(['PENDING', 'SUBMITTED', 'CONFIRMED', 'UNPAID']),
      depositorName: zod.string().nullish(),
      submittedAt: zod.iso.datetime({ offset: true }).nullish(),
      confirmedAt: zod.iso.datetime({ offset: true }).nullish(),
      reminderCount: zod
        .number()
        .min(
          putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseDataReminderCountMin,
        )
        .max(
          putApiV1GroupBuysGroupBuyIdSettlementTransfersMeResponseDataReminderCountMax,
        ),
      nextReminderAvailableAt: zod.iso.datetime({ offset: true }).nullish(),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * 총대가 픽업 전까지 참여자의 송금 완료를 확인하거나 다시 미확인 상태로 되돌린다. 정산 거절 상태는 사용하지 않는다.
 * @summary 총대의 송금 확인 또는 되돌리기
 */
export const PatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdParams =
  zod.object({
    groupBuyId: zod.number(),
    transferId: zod.number(),
  });

export const PatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdBody =
  zod.object({
    confirmed: zod
      .boolean()
      .describe('true면 입금 확인, false면 다시 미확인 상태로 되돌린다.'),
  });

export const patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseDataExpectedAmountMin = 0;

export const patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseDataReminderCountMin = 0;
export const patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseDataReminderCountMax = 3;

export const PatchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      transferId: zod.number(),
      participationId: zod.number(),
      nickname: zod.string(),
      expectedAmount: zod
        .number()
        .min(
          patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseDataExpectedAmountMin,
        ),
      status: zod.enum(['PENDING', 'SUBMITTED', 'CONFIRMED', 'UNPAID']),
      depositorName: zod.string().nullish(),
      submittedAt: zod.iso.datetime({ offset: true }).nullish(),
      confirmedAt: zod.iso.datetime({ offset: true }).nullish(),
      reminderCount: zod
        .number()
        .min(
          patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseDataReminderCountMin,
        )
        .max(
          patchApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdResponseDataReminderCountMax,
        ),
      nextReminderAvailableAt: zod.iso.datetime({ offset: true }).nullish(),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * 총대만 호출할 수 있다. 참여자당 하루 1회, 전체 최대 3회까지만 재발송할 수 있다.
 * @summary 미송금 참여자에게 정산 알림 재발송
 */
export const PostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersParams =
  zod.object({
    groupBuyId: zod.number(),
    transferId: zod.number(),
  });

export const postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseDataExpectedAmountMin = 0;

export const postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseDataReminderCountMin = 0;
export const postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseDataReminderCountMax = 3;

export const PostApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      transferId: zod.number(),
      participationId: zod.number(),
      nickname: zod.string(),
      expectedAmount: zod
        .number()
        .min(
          postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseDataExpectedAmountMin,
        ),
      status: zod.enum(['PENDING', 'SUBMITTED', 'CONFIRMED', 'UNPAID']),
      depositorName: zod.string().nullish(),
      submittedAt: zod.iso.datetime({ offset: true }).nullish(),
      confirmedAt: zod.iso.datetime({ offset: true }).nullish(),
      reminderCount: zod
        .number()
        .min(
          postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseDataReminderCountMin,
        )
        .max(
          postApiV1GroupBuysGroupBuyIdSettlementTransfersTransferIdRemindersResponseDataReminderCountMax,
        ),
      nextReminderAvailableAt: zod.iso.datetime({ offset: true }).nullish(),
    }),
    error: zod.unknown().nullable(),
  });
