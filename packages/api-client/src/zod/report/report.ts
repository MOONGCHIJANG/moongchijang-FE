/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 사기 의심, 미정산, 부적절 행위를 기존 CS 티켓으로 접수한다. 플랫폼은 참여자 간 송금을 중개하거나 환불하지 않는다.
 * @summary 함께 사기 신고 접수
 */
export const postApiV1CsTicketsReportsBodyDescriptionMax = 2000;

export const PostApiV1CsTicketsReportsBody = zod.object({
  groupBuyId: zod.number(),
  reportedUserId: zod.number(),
  type: zod.enum([
    'FRAUD_SUSPICION',
    'UNPAID_SETTLEMENT',
    'INAPPROPRIATE_BEHAVIOR',
  ]),
  description: zod
    .string()
    .min(1)
    .max(postApiV1CsTicketsReportsBodyDescriptionMax),
});

/**
 * 송금 분쟁 시 플랫폼의 비중개 원칙, 신고 범위, 경찰청 사이버범죄 신고 경로를 반환한다.
 * @summary 신고 및 분쟁 안내 조회
 */
export const GetApiV1CsTicketsReportGuidanceResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    platformPolicy: zod
      .string()
      .describe(
        '플랫폼은 참여자 간 송금을 중개하거나 직접 환불하지 않는다는 안내문',
      ),
    cyberCrimeReportUrl: zod.url().describe('경찰청 사이버범죄 신고 안내 URL'),
  }),
  error: zod.unknown().nullable(),
});
