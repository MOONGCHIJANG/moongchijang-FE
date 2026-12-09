/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 방 개설 전 필요한 본인 확인, 계좌 예금주 확인, 필수 동의 3종의 완료 상태를 조회한다.
실명은 서버가 본인인증 사업자 결과에서 보관한 값만 사용하며 응답으로 제공하지 않는다.

 * @summary 총대 등록 상태 조회
 */
export const GetApiV1UsersMeOrganizerRegistrationResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    identityVerified: zod.boolean().describe('본인인증 완료 여부'),
    accountHolderVerified: zod
      .boolean()
      .describe('가입자 실명과 예금주명이 일치하는 계좌 확인 완료 여부'),
    personalUseAgreed: zod
      .boolean()
      .describe('본인 소비 목적 및 재판매·영업 목적 금지 동의 여부'),
    noAdditionalFeeAgreed: zod
      .boolean()
      .describe(
        '참여자에게 상품 대금 외 수수료·수고비를 받지 않는다는 동의 여부',
      ),
    settlementAccountDisclosureAgreed: zod
      .boolean()
      .describe('정산을 위한 계좌 정보 제3자 제공 동의 여부'),
    canOpenTogetherRoom: zod
      .boolean()
      .describe('총대 등록 요건을 모두 충족해 방 개설을 진행할 수 있는지 여부'),
    settlementAccount: zod
      .object({
        bankCode: zod.string(),
        maskedAccountNumber: zod.string(),
        maskedAccountHolderName: zod.string(),
        verifiedAt: zod.iso.datetime({ offset: true }),
      })
      .nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 본인인증 사업자가 발급한 인증 식별자로 총대 본인인증 결과를 등록한다.
개발 환경에서는 문서에 정의된 테스트 식별자만 사용할 수 있으며, 운영 환경은 외부 연동 전까지 완료 처리되지 않는다.

 * @summary 총대 본인인증 결과 등록
 */
export const postApiV1UsersMeOrganizerIdentityVerificationsBodyVerificationIdMax = 100;

export const PostApiV1UsersMeOrganizerIdentityVerificationsBody = zod.object({
  verificationId: zod
    .string()
    .max(postApiV1UsersMeOrganizerIdentityVerificationsBodyVerificationIdMax)
    .describe('본인인증 사업자가 발급한 인증 식별자'),
});

export const PostApiV1UsersMeOrganizerIdentityVerificationsResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      verified: zod.boolean(),
      verifiedAt: zod.iso.datetime({ offset: true }),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * 서버에 등록된 본인인증 실명과 은행·계좌번호로 조회한 예금주명을 비교한다.
본인 실명이나 예금주명은 요청으로 받지 않으며, 일치할 때만 암호화하여 저장한다.
1원 송금 인증은 사용하지 않는다.

 * @summary 총대 정산 계좌 예금주 확인
 */
export const postApiV1UsersMeOrganizerAccountHolderVerificationBodyBankCodeMax = 20;

export const postApiV1UsersMeOrganizerAccountHolderVerificationBodyAccountNumberRegExp =
  new RegExp('^[0-9-]{6,30}$');

export const PostApiV1UsersMeOrganizerAccountHolderVerificationBody =
  zod.object({
    bankCode: zod
      .string()
      .max(postApiV1UsersMeOrganizerAccountHolderVerificationBodyBankCodeMax)
      .describe('은행 또는 증권사 코드'),
    accountNumber: zod
      .string()
      .regex(
        postApiV1UsersMeOrganizerAccountHolderVerificationBodyAccountNumberRegExp,
      )
      .describe('하이픈을 포함할 수 있는 계좌번호'),
  });

export const PostApiV1UsersMeOrganizerAccountHolderVerificationResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      matched: zod.boolean().describe('본인인증 실명과 예금주명 일치 여부'),
      settlementAccount: zod
        .object({
          bankCode: zod.string(),
          maskedAccountNumber: zod.string(),
          maskedAccountHolderName: zod.string(),
          verifiedAt: zod.iso.datetime({ offset: true }),
        })
        .nullish(),
    }),
    error: zod.unknown().nullable(),
  });

/**
 * 총대 등록에 필요한 동의 3종을 각각 저장한다.
세 항목 모두 동의해야 총대 등록을 완료할 수 있다.

 * @summary 총대 필수 동의 저장
 */
export const PutApiV1UsersMeOrganizerAgreementsBody = zod.object({
  personalUseAgreed: zod.boolean(),
  noAdditionalFeeAgreed: zod.boolean(),
  settlementAccountDisclosureAgreed: zod.boolean(),
});

export const PutApiV1UsersMeOrganizerAgreementsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    identityVerified: zod.boolean().describe('본인인증 완료 여부'),
    accountHolderVerified: zod
      .boolean()
      .describe('가입자 실명과 예금주명이 일치하는 계좌 확인 완료 여부'),
    personalUseAgreed: zod
      .boolean()
      .describe('본인 소비 목적 및 재판매·영업 목적 금지 동의 여부'),
    noAdditionalFeeAgreed: zod
      .boolean()
      .describe(
        '참여자에게 상품 대금 외 수수료·수고비를 받지 않는다는 동의 여부',
      ),
    settlementAccountDisclosureAgreed: zod
      .boolean()
      .describe('정산을 위한 계좌 정보 제3자 제공 동의 여부'),
    canOpenTogetherRoom: zod
      .boolean()
      .describe('총대 등록 요건을 모두 충족해 방 개설을 진행할 수 있는지 여부'),
    settlementAccount: zod
      .object({
        bankCode: zod.string(),
        maskedAccountNumber: zod.string(),
        maskedAccountHolderName: zod.string(),
        verifiedAt: zod.iso.datetime({ offset: true }),
      })
      .nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대 등록 완료 여부, 현재 진행 방 수와 적용 중인 한도를 조회한다.
방당 최대 참여 인원에는 총대 본인이 포함된다.
실제 방 개설 시에는 서버가 등록 상태와 한도를 다시 검증한다.

 * @summary 총대 방 개설 한도 및 이력 조회
 */
export const GetApiV1UsersMeOrganizerRoomOpeningPolicyResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    activeRoomCount: zod.number().describe('현재 총대로 진행 중인 방 수'),
    maxConcurrentRooms: zod
      .number()
      .describe('동시에 개설·진행할 수 있는 방 수 한도'),
    availableRoomSlots: zod.number().describe('추가로 개설할 수 있는 방 수'),
    maxRoomAmount: zod
      .number()
      .nullish()
      .describe('신규 총대에게만 적용되는 방당 모집 금액 한도'),
    maxParticipants: zod.number().describe('총대를 포함한 방당 최대 참여 인원'),
    completedRoomCount: zod.number().describe('총대 역할로 완료한 방 수'),
    isNewOrganizer: zod
      .boolean()
      .describe('완료 이력이 기준 미만인 신규 총대 여부'),
    roomOpeningAllowed: zod.boolean().describe('현재 방 개설 가능 여부'),
    blockedReason: zod
      .enum(['REGISTRATION_INCOMPLETE', 'ACTIVE_ROOM_LIMIT_EXCEEDED'])
      .nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 총대 거래 이력 조회
 */
export const GetApiV1OrganizersOrganizerIdTransactionHistoryParams = zod.object(
  {
    organizerId: zod.number(),
  },
);

export const getApiV1OrganizersOrganizerIdTransactionHistoryQueryPageDefault = 1;

export const getApiV1OrganizersOrganizerIdTransactionHistoryQuerySizeDefault = 20;
export const getApiV1OrganizersOrganizerIdTransactionHistoryQuerySizeMax = 100;

export const GetApiV1OrganizersOrganizerIdTransactionHistoryQueryParams =
  zod.object({
    page: zod
      .number()
      .min(1)
      .default(getApiV1OrganizersOrganizerIdTransactionHistoryQueryPageDefault)
      .describe('페이지 번호 (1부터 시작)'),
    size: zod
      .number()
      .max(getApiV1OrganizersOrganizerIdTransactionHistoryQuerySizeMax)
      .default(getApiV1OrganizersOrganizerIdTransactionHistoryQuerySizeDefault),
  });

export const GetApiV1OrganizersOrganizerIdTransactionHistoryResponse =
  zod.object({
    success: zod.boolean(),
    data: zod.object({
      summary: zod.object({
        organizerUserId: zod.number(),
        completedCount: zod.number(),
        unfulfilledCount: zod.number(),
      }),
      content: zod.array(
        zod.object({
          groupBuyId: zod.number(),
          productName: zod.string(),
          outcome: zod.enum(['COMPLETED', 'UNFULFILLED']),
          occurredAt: zod.iso.datetime({ offset: true }),
        }),
      ),
      totalElements: zod.number(),
      totalPages: zod.number(),
      number: zod.number(),
      size: zod.number(),
    }),
    error: zod.unknown().nullable(),
  });
