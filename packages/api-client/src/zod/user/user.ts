/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * @summary 내 거래 제한 이력 조회
 */
export const getApiV1UsersMeTransactionRestrictionsQueryPageDefault = 1;

export const getApiV1UsersMeTransactionRestrictionsQuerySizeDefault = 20;
export const getApiV1UsersMeTransactionRestrictionsQuerySizeMax = 100;

export const GetApiV1UsersMeTransactionRestrictionsQueryParams = zod.object({
  page: zod
    .number()
    .min(1)
    .default(getApiV1UsersMeTransactionRestrictionsQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1UsersMeTransactionRestrictionsQuerySizeMax)
    .default(getApiV1UsersMeTransactionRestrictionsQuerySizeDefault),
});

export const GetApiV1UsersMeTransactionRestrictionsResponse = zod.object({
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
