/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import * as zod from 'zod';

/**
 * 진행 중인 공구 목록(2열 카드 피드)을 페이지네이션으로 조회한다. 비로그인 허용.
- `filter=ALL`: 전체
- `filter=CLOSING_SOON`: 마감임박 (마감일 D-3 이하)
- `filter=ALMOST_ACHIEVED`: 달성임박 (달성률 80% 이상)
- 지역 필터는 `districts`로 복수 선택(최대 10개) 가능
- 클라이언트 표시는 한글 라벨, 요청 전송값은 영문 코드(enum) 사용
- 선택 규칙:
  - 같은 시/도 내 `*_ALL`과 하위 세부지역 동시 선택 불가
  - 전체 선택 개수(지역/세부지역 통합) 최대 10개

 * @summary 공구 피드 목록 조회
 */
export const getApiV1GroupBuysQueryFilterDefault = `ALL`;
export const getApiV1GroupBuysQueryDistrictsMax = 10;

export const getApiV1GroupBuysQueryPageDefault = 1;

export const getApiV1GroupBuysQuerySizeDefault = 20;
export const getApiV1GroupBuysQuerySizeMax = 100;

export const GetApiV1GroupBuysQueryParams = zod.object({
  filter: zod
    .enum(['ALL', 'CLOSING_SOON', 'ALMOST_ACHIEVED'])
    .default(getApiV1GroupBuysQueryFilterDefault)
    .describe('전체\/마감임박\/달성임박 단일 선택 칩'),
  districts: zod
    .array(
      zod.enum([
        'NATIONWIDE',
        'SEOUL_ALL',
        'SEOUL_GANGNAM_YEOKSAM_SAMSEONG',
        'SEOUL_SINSA_APGUJEONG_CHEONGDAM',
        'SEOUL_SEOCHO_BANGBAE_GYODAE',
        'SEOUL_JAMSIL_SINCHEON_SONGPA',
        'SEOUL_JONGNO_JUNGGU_EULJIRO_MYEONGDONG',
        'SEOUL_HONGDAE_HAPJEONG_SANGSU_MAPO',
        'SEOUL_SEONGSU_GEONDAE_GWANGJIN',
        'SEOUL_ITAEWON_HANNAM_YONGSAN',
        'SEOUL_YEONGDEUNGPO_YEOUIDO',
        'SEOUL_NOWON_DOBONG_GANGBUK',
        'SEOUL_ETC',
        'GYEONGGI_ALL',
        'GYEONGGI_SUWON_YEONGTONG_PALDAL',
        'GYEONGGI_SEONGNAM_BUNDANG_PANGYO',
        'GYEONGGI_GOYANG_ILSAN',
        'GYEONGGI_YONGIN_SUJI_GIHEUNG',
        'GYEONGGI_BUCHEON_JUNGDONG_SANGDONG',
        'GYEONGGI_ANSAN_DANWON_SANGROK',
        'GYEONGGI_NAMYANGJU_DASAN_BYEOLNAE',
        'GYEONGGI_ANYANG_PYEONGCHON_BEOMGYE',
        'GYEONGGI_HWASEONG_DONGTAN',
        'GYEONGGI_PAJU_UNJEONG',
        'GYEONGGI_ETC',
        'INCHEON_ALL',
        'INCHEON_SONGDO_YEONSU',
        'INCHEON_GUWOL_NAMDONG',
        'INCHEON_BUPYEONG_GYEYANG',
        'INCHEON_CHEONGNA_SEOGU',
        'INCHEON_JUAN_MICHUHOL',
        'INCHEON_YEONGJONGDO_JUNGGU',
        'GANGWON_ALL',
        'GANGWON_CHUNCHEON',
        'GANGWON_WONJU',
        'GANGWON_GANGNEUNG',
        'GANGWON_SOKCHO_YANGYANG',
        'GANGWON_DONGHAE_SAMCHEOK',
        'GANGWON_ETC',
        'DAEJEON_ALL',
        'DAEJEON_DUNSAN_SEOGU',
        'DAEJEON_EUNHAENG_DAEHEUNG_JUNGGU',
        'DAEJEON_YUSEONG_DOAN',
        'DAEJEON_DONGGU',
        'DAEJEON_DAEDEOK',
        'SEJONG_ALL',
        'CHUNGNAM_ALL',
        'CHUNGNAM_CHEONAN_SINBU_DUJEONG',
        'CHUNGNAM_ASAN_TANGJEONG',
        'CHUNGNAM_DANGJIN',
        'CHUNGNAM_SEOSAN',
        'CHUNGNAM_GYERYONG_NONSAN',
        'CHUNGNAM_ETC',
        'CHUNGBUK_ALL',
        'CHUNGBUK_CHEONGJU_SANGDANG_HEUNGDEOK',
        'CHUNGBUK_CHUNGJU',
        'CHUNGBUK_JECHEON',
        'CHUNGBUK_EUMSEONG_JINCHEON',
        'CHUNGBUK_ETC',
        'BUSAN_ALL',
        'BUSAN_SEOMYEON_JEONPO_JINGU',
        'BUSAN_HAEUNDAE_CENTUM_MARINE_CITY',
        'BUSAN_GWANGALLI_SUYEONG_NAMCHEON',
        'BUSAN_NAMPO_JUNGGU_YEONGDO',
        'BUSAN_DONGRAE_YEONSAN_BUSANDAE',
        'BUSAN_SAHA_HADAN',
        'BUSAN_ETC',
        'ULSAN_ALL',
        'ULSAN_SAMSAN_DALDONG_NAMGU',
        'ULSAN_SEONGNAM_JUNGGU',
        'ULSAN_DONGGU',
        'ULSAN_BUKGU',
        'ULSAN_ULJU',
        'GYEONGNAM_ALL',
        'GYEONGNAM_CHANGWON_SANGNAM_UICHANG',
        'GYEONGNAM_GIMHAE',
        'GYEONGNAM_YANGSAN',
        'GYEONGNAM_JINJU',
        'GYEONGNAM_GEOJE_TONGYEONG',
        'GYEONGNAM_ETC',
        'GYEONGBUK_ALL',
        'GYEONGBUK_POHANG',
        'GYEONGBUK_GYEONGJU_HWANGRIDAN_GIL',
        'GYEONGBUK_GUMI',
        'GYEONGBUK_GYEONGSAN',
        'GYEONGBUK_ANDONG',
        'GYEONGBUK_ETC',
        'DAEGU_ALL',
        'DAEGU_DONGSEONGNO_JUNGGU',
        'DAEGU_SUSEONGGU_BEOMEO',
        'DAEGU_SANGIN_DALSEO',
        'DAEGU_CHILGOK_BUKGU',
        'DAEGU_DONGGU',
        'DAEGU_ETC',
        'GWANGJU_ALL',
        'GWANGJU_SANGMU_JIGYEONG_SEOGU',
        'GWANGJU_DONGMYEONGDONG_CHUNGJANGRO_DONGGU',
        'GWANGJU_SUWAN_CHEOMDAN_GWANGSANGU',
        'GWANGJU_BONGSEON_NAMGU',
        'GWANGJU_BUKGU',
        'JEONNAM_ALL',
        'JEONNAM_YEOSU',
        'JEONNAM_SUNCHEON',
        'JEONNAM_MOKPO_NAMAK',
        'JEONNAM_NAJU',
        'JEONNAM_ETC',
        'JEONBUK_ALL',
        'JEONBUK_JEONJU_GAEKRIDANGIL_WANSAN',
        'JEONBUK_IKSAN',
        'JEONBUK_GUNSAN',
        'JEONBUK_ETC',
        'JEJU_ALL',
        'JEJU_JEJU_SI',
        'JEJU_AEWOL_HALLIM',
        'JEJU_JOCHEON_GUJWA',
        'JEJU_SEOGWIPO_SI',
        'JEJU_JUNGMUN_ANDEOK',
        'JEJU_SEONGSAN_PYOSEON',
      ]),
    )
    .max(getApiV1GroupBuysQueryDistrictsMax)
    .optional()
    .describe(
      '지역\/세부지역 통합 필터 (복수 선택, 최대 10개, 예: SEOUL_ALL \/ SEOUL_GANGNAM_YEOKSAM_SAMSEONG)',
    ),
  page: zod
    .number()
    .min(1)
    .default(getApiV1GroupBuysQueryPageDefault)
    .describe('페이지 번호 (1부터 시작)'),
  size: zod
    .number()
    .max(getApiV1GroupBuysQuerySizeMax)
    .default(getApiV1GroupBuysQuerySizeDefault),
});

export const GetApiV1GroupBuysResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    content: zod.array(
      zod.object({
        id: zod.number(),
        thumbnailUrl: zod
          .string()
          .nullable()
          .describe('대표 썸네일 이미지 URL'),
        dDay: zod.number().describe('마감 D-day (예: D-3 -> 3)'),
        dDayLabel: zod.string().describe('마감 뱃지 문자열 (예: D-3)'),
        storeName: zod.string(),
        regionType: zod.enum([
          'NATIONWIDE',
          'SEOUL',
          'GYEONGGI',
          'INCHEON',
          'GANGWON',
          'DAEJEON',
          'SEJONG',
          'CHUNGNAM',
          'CHUNGBUK',
          'BUSAN',
          'ULSAN',
          'GYEONGNAM',
          'GYEONGBUK',
          'DAEGU',
          'GWANGJU',
          'JEONNAM',
          'JEONBUK',
          'JEJU',
        ]),
        regionLabel: zod.string().describe('시\/도 한글 라벨'),
        districtType: zod.enum([
          'NATIONWIDE',
          'SEOUL_ALL',
          'SEOUL_GANGNAM_YEOKSAM_SAMSEONG',
          'SEOUL_SINSA_APGUJEONG_CHEONGDAM',
          'SEOUL_SEOCHO_BANGBAE_GYODAE',
          'SEOUL_JAMSIL_SINCHEON_SONGPA',
          'SEOUL_JONGNO_JUNGGU_EULJIRO_MYEONGDONG',
          'SEOUL_HONGDAE_HAPJEONG_SANGSU_MAPO',
          'SEOUL_SEONGSU_GEONDAE_GWANGJIN',
          'SEOUL_ITAEWON_HANNAM_YONGSAN',
          'SEOUL_YEONGDEUNGPO_YEOUIDO',
          'SEOUL_NOWON_DOBONG_GANGBUK',
          'SEOUL_ETC',
          'GYEONGGI_ALL',
          'GYEONGGI_SUWON_YEONGTONG_PALDAL',
          'GYEONGGI_SEONGNAM_BUNDANG_PANGYO',
          'GYEONGGI_GOYANG_ILSAN',
          'GYEONGGI_YONGIN_SUJI_GIHEUNG',
          'GYEONGGI_BUCHEON_JUNGDONG_SANGDONG',
          'GYEONGGI_ANSAN_DANWON_SANGROK',
          'GYEONGGI_NAMYANGJU_DASAN_BYEOLNAE',
          'GYEONGGI_ANYANG_PYEONGCHON_BEOMGYE',
          'GYEONGGI_HWASEONG_DONGTAN',
          'GYEONGGI_PAJU_UNJEONG',
          'GYEONGGI_ETC',
          'INCHEON_ALL',
          'INCHEON_SONGDO_YEONSU',
          'INCHEON_GUWOL_NAMDONG',
          'INCHEON_BUPYEONG_GYEYANG',
          'INCHEON_CHEONGNA_SEOGU',
          'INCHEON_JUAN_MICHUHOL',
          'INCHEON_YEONGJONGDO_JUNGGU',
          'GANGWON_ALL',
          'GANGWON_CHUNCHEON',
          'GANGWON_WONJU',
          'GANGWON_GANGNEUNG',
          'GANGWON_SOKCHO_YANGYANG',
          'GANGWON_DONGHAE_SAMCHEOK',
          'GANGWON_ETC',
          'DAEJEON_ALL',
          'DAEJEON_DUNSAN_SEOGU',
          'DAEJEON_EUNHAENG_DAEHEUNG_JUNGGU',
          'DAEJEON_YUSEONG_DOAN',
          'DAEJEON_DONGGU',
          'DAEJEON_DAEDEOK',
          'SEJONG_ALL',
          'CHUNGNAM_ALL',
          'CHUNGNAM_CHEONAN_SINBU_DUJEONG',
          'CHUNGNAM_ASAN_TANGJEONG',
          'CHUNGNAM_DANGJIN',
          'CHUNGNAM_SEOSAN',
          'CHUNGNAM_GYERYONG_NONSAN',
          'CHUNGNAM_ETC',
          'CHUNGBUK_ALL',
          'CHUNGBUK_CHEONGJU_SANGDANG_HEUNGDEOK',
          'CHUNGBUK_CHUNGJU',
          'CHUNGBUK_JECHEON',
          'CHUNGBUK_EUMSEONG_JINCHEON',
          'CHUNGBUK_ETC',
          'BUSAN_ALL',
          'BUSAN_SEOMYEON_JEONPO_JINGU',
          'BUSAN_HAEUNDAE_CENTUM_MARINE_CITY',
          'BUSAN_GWANGALLI_SUYEONG_NAMCHEON',
          'BUSAN_NAMPO_JUNGGU_YEONGDO',
          'BUSAN_DONGRAE_YEONSAN_BUSANDAE',
          'BUSAN_SAHA_HADAN',
          'BUSAN_ETC',
          'ULSAN_ALL',
          'ULSAN_SAMSAN_DALDONG_NAMGU',
          'ULSAN_SEONGNAM_JUNGGU',
          'ULSAN_DONGGU',
          'ULSAN_BUKGU',
          'ULSAN_ULJU',
          'GYEONGNAM_ALL',
          'GYEONGNAM_CHANGWON_SANGNAM_UICHANG',
          'GYEONGNAM_GIMHAE',
          'GYEONGNAM_YANGSAN',
          'GYEONGNAM_JINJU',
          'GYEONGNAM_GEOJE_TONGYEONG',
          'GYEONGNAM_ETC',
          'GYEONGBUK_ALL',
          'GYEONGBUK_POHANG',
          'GYEONGBUK_GYEONGJU_HWANGRIDAN_GIL',
          'GYEONGBUK_GUMI',
          'GYEONGBUK_GYEONGSAN',
          'GYEONGBUK_ANDONG',
          'GYEONGBUK_ETC',
          'DAEGU_ALL',
          'DAEGU_DONGSEONGNO_JUNGGU',
          'DAEGU_SUSEONGGU_BEOMEO',
          'DAEGU_SANGIN_DALSEO',
          'DAEGU_CHILGOK_BUKGU',
          'DAEGU_DONGGU',
          'DAEGU_ETC',
          'GWANGJU_ALL',
          'GWANGJU_SANGMU_JIGYEONG_SEOGU',
          'GWANGJU_DONGMYEONGDONG_CHUNGJANGRO_DONGGU',
          'GWANGJU_SUWAN_CHEOMDAN_GWANGSANGU',
          'GWANGJU_BONGSEON_NAMGU',
          'GWANGJU_BUKGU',
          'JEONNAM_ALL',
          'JEONNAM_YEOSU',
          'JEONNAM_SUNCHEON',
          'JEONNAM_MOKPO_NAMAK',
          'JEONNAM_NAJU',
          'JEONNAM_ETC',
          'JEONBUK_ALL',
          'JEONBUK_JEONJU_GAEKRIDANGIL_WANSAN',
          'JEONBUK_IKSAN',
          'JEONBUK_GUNSAN',
          'JEONBUK_ETC',
          'JEJU_ALL',
          'JEJU_JEJU_SI',
          'JEJU_AEWOL_HALLIM',
          'JEJU_JOCHEON_GUJWA',
          'JEJU_SEOGWIPO_SI',
          'JEJU_JUNGMUN_ANDEOK',
          'JEJU_SEONGSAN_PYOSEON',
        ]),
        districtLabel: zod.string().describe('세부지역 한글 라벨'),
        productName: zod.string(),
        price: zod.number(),
        achievementRate: zod.number().describe('달성률 % (0~100)'),
        currentQuantity: zod.number(),
        targetQuantity: zod.number(),
        pickupDateLabel: zod.string().describe('픽업 날짜 표시 문자열'),
        deadline: zod.iso
          .datetime({ offset: true })
          .describe('마감 일시 원본 값'),
      }),
    ),
    page: zod.number().describe('현재 페이지(1-base)'),
    size: zod.number().describe('페이지 크기'),
    totalPages: zod.number().describe('전체 페이지 수'),
    totalElements: zod.number(),
    hasNext: zod.boolean().describe('다음 페이지 존재 여부'),
    hasRegionalResult: zod
      .boolean()
      .describe('지역 설정 조건에 맞는 공구 존재 여부 (없으면 false)'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대가 매장 상품, 픽업 날짜·시간대, 본인 수량을 선택해 v2 함께 사기 방을 생성한다.
단가·최소/최대 수량·픽업 가능 여부·결제 마감은 서버의 매장 상품 및 픽업 정책을 기준으로 검증·계산한다.
`isSoloRoom=true`이면 초대·참여자 모집 없이 총대만 결제 가능한 방으로 생성된다.
`Idempotency-Key`를 지정하면 같은 총대의 동일한 재시도는 기존 방을 반환하며, 첫 참여와 감사 이력을 중복 생성하지 않는다.

 * @summary 함께 사기 방 생성
 */
export const postApiV1GroupBuysHeaderIdempotencyKeyMax = 100;

export const PostApiV1GroupBuysHeader = zod.object({
  'Idempotency-Key': zod
    .string()
    .max(postApiV1GroupBuysHeaderIdempotencyKeyMax)
    .optional()
    .describe(
      '방 생성 재시도 식별 키. 같은 총대가 같은 키로 재시도하면 최초 생성 결과를 반환한다.',
    ),
});

export const PostApiV1GroupBuysBody = zod.object({
  storeId: zod.number(),
  storeProductId: zod
    .number()
    .describe(
      '매장 상품 설정 식별자. 단가와 최소·최대 수량은 서버가 이 값으로 조회한다.',
    ),
  pickupDate: zod.iso.date(),
  pickupSlotStart: zod.iso.time({}),
  pickupSlotEnd: zod.iso.time({}),
  organizerQuantity: zod.number().min(1),
  resaleProhibitionAgreed: zod
    .literal(true)
    .describe('재판매 금지 동의. true만 허용한다.'),
  isSoloRoom: zod
    .boolean()
    .describe('true면 총대 단독 구매 방이며 초대·참여를 받지 않는다.'),
});

/**
 * 방의 상품·매장·모집 현황·픽업·확약·현재 사용자의 참여 상태를 조회한다. 비로그인도 방 정보와 모집 현황은 조회할 수 있지만 참여·정산·총대 기능은 인증 후에만 사용할 수 있다.
방이 가득 참, 잠김 또는 종료 상태이면 `status`와 `availableActions`로 안내 화면의 CTA를 결정한다.

 * @summary 함께 사기 방 상세 조회
 */
export const GetApiV1GroupBuysGroupBuyIdParams = zod.object({
  groupBuyId: zod.number(),
});

export const getApiV1GroupBuysGroupBuyIdResponseDataOrganizerCompletedRoomCountMin = 0;

export const getApiV1GroupBuysGroupBuyIdResponseDataProductUnitPriceMin = 0;

export const getApiV1GroupBuysGroupBuyIdResponseDataProgressTotalQuantityMin = 0;

export const getApiV1GroupBuysGroupBuyIdResponseDataProgressRemainingQuantityMin = 0;

export const getApiV1GroupBuysGroupBuyIdResponseDataProgressParticipantCountMin = 0;

export const GetApiV1GroupBuysGroupBuyIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    status: zod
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
    organizer: zod.object({
      userId: zod.number(),
      nickname: zod.string(),
      completedRoomCount: zod
        .number()
        .min(
          getApiV1GroupBuysGroupBuyIdResponseDataOrganizerCompletedRoomCountMin,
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
        .min(getApiV1GroupBuysGroupBuyIdResponseDataProductUnitPriceMin),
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
    progress: zod.object({
      status: zod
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
      totalQuantity: zod
        .number()
        .min(getApiV1GroupBuysGroupBuyIdResponseDataProgressTotalQuantityMin),
      minQuantity: zod.number().min(1),
      maxQuantity: zod.number().min(1),
      remainingQuantity: zod
        .number()
        .min(
          getApiV1GroupBuysGroupBuyIdResponseDataProgressRemainingQuantityMin,
        ),
      participantCount: zod
        .number()
        .min(
          getApiV1GroupBuysGroupBuyIdResponseDataProgressParticipantCountMin,
        ),
      canRequestConfirmation: zod
        .boolean()
        .describe('최소 수량 충족 및 총대 권한이 있으면 true'),
    }),
    paymentDeadline: zod.iso.datetime({ offset: true }),
    confirmationDeadline: zod.iso.datetime({ offset: true }).nullish(),
    isSoloRoom: zod.boolean(),
    resaleProhibitionAgreed: zod.boolean(),
    myParticipation: zod
      .object({
        participationId: zod.number().nullish(),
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
        receivedAt: zod.iso.datetime({ offset: true }).nullish(),
      })
      .nullish()
      .describe('비로그인 또는 미참여자면 null'),
    availableActions: zod.object({
      canJoin: zod.boolean(),
      canUpdateParticipation: zod.boolean(),
      canCancelParticipation: zod.boolean(),
      canRequestConfirmation: zod.boolean(),
      canPay: zod.boolean(),
      canSettle: zod.boolean(),
      canViewPickupQr: zod.boolean(),
    }),
    createdAt: zod.iso.datetime({ offset: true }),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대만 결제 전 `RECRUITING` 또는 `READY_TO_PAY` 상태에서 본인 수량과 픽업 일시를 변경할 수 있다.
픽업 일시가 바뀌면 결제 마감도 서버가 재계산하고, 참여자에게 변경 알림을 발송한다.

 * @summary 총대의 방 수량 또는 픽업 일시 변경
 */
export const PatchApiV1GroupBuysGroupBuyIdParams = zod.object({
  groupBuyId: zod.number(),
});

export const PatchApiV1GroupBuysGroupBuyIdBody = zod.object({
  organizerQuantity: zod.number().min(1).optional(),
  pickupDate: zod.iso.date().optional(),
});

export const patchApiV1GroupBuysGroupBuyIdResponseDataOrganizerCompletedRoomCountMin = 0;

export const patchApiV1GroupBuysGroupBuyIdResponseDataProductUnitPriceMin = 0;

export const patchApiV1GroupBuysGroupBuyIdResponseDataProgressTotalQuantityMin = 0;

export const patchApiV1GroupBuysGroupBuyIdResponseDataProgressRemainingQuantityMin = 0;

export const patchApiV1GroupBuysGroupBuyIdResponseDataProgressParticipantCountMin = 0;

export const PatchApiV1GroupBuysGroupBuyIdResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    status: zod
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
    organizer: zod.object({
      userId: zod.number(),
      nickname: zod.string(),
      completedRoomCount: zod
        .number()
        .min(
          patchApiV1GroupBuysGroupBuyIdResponseDataOrganizerCompletedRoomCountMin,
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
        .min(patchApiV1GroupBuysGroupBuyIdResponseDataProductUnitPriceMin),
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
    progress: zod.object({
      status: zod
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
      totalQuantity: zod
        .number()
        .min(patchApiV1GroupBuysGroupBuyIdResponseDataProgressTotalQuantityMin),
      minQuantity: zod.number().min(1),
      maxQuantity: zod.number().min(1),
      remainingQuantity: zod
        .number()
        .min(
          patchApiV1GroupBuysGroupBuyIdResponseDataProgressRemainingQuantityMin,
        ),
      participantCount: zod
        .number()
        .min(
          patchApiV1GroupBuysGroupBuyIdResponseDataProgressParticipantCountMin,
        ),
      canRequestConfirmation: zod
        .boolean()
        .describe('최소 수량 충족 및 총대 권한이 있으면 true'),
    }),
    paymentDeadline: zod.iso.datetime({ offset: true }),
    confirmationDeadline: zod.iso.datetime({ offset: true }).nullish(),
    isSoloRoom: zod.boolean(),
    resaleProhibitionAgreed: zod.boolean(),
    myParticipation: zod
      .object({
        participationId: zod.number().nullish(),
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
        receivedAt: zod.iso.datetime({ offset: true }).nullish(),
      })
      .nullish()
      .describe('비로그인 또는 미참여자면 null'),
    availableActions: zod.object({
      canJoin: zod.boolean(),
      canUpdateParticipation: zod.boolean(),
      canCancelParticipation: zod.boolean(),
      canRequestConfirmation: zod.boolean(),
      canPay: zod.boolean(),
      canSettle: zod.boolean(),
      canViewPickupQr: zod.boolean(),
    }),
    createdAt: zod.iso.datetime({ offset: true }),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 함께 사기 방 모집 현황 조회 (폴링용)
 */
export const GetApiV1GroupBuysGroupBuyIdProgressParams = zod.object({
  groupBuyId: zod.number(),
});

export const getApiV1GroupBuysGroupBuyIdProgressResponseDataTotalQuantityMin = 0;

export const getApiV1GroupBuysGroupBuyIdProgressResponseDataRemainingQuantityMin = 0;

export const getApiV1GroupBuysGroupBuyIdProgressResponseDataParticipantCountMin = 0;

export const GetApiV1GroupBuysGroupBuyIdProgressResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    status: zod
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
    totalQuantity: zod
      .number()
      .min(getApiV1GroupBuysGroupBuyIdProgressResponseDataTotalQuantityMin),
    minQuantity: zod.number().min(1),
    maxQuantity: zod.number().min(1),
    remainingQuantity: zod
      .number()
      .min(getApiV1GroupBuysGroupBuyIdProgressResponseDataRemainingQuantityMin),
    participantCount: zod
      .number()
      .min(getApiV1GroupBuysGroupBuyIdProgressResponseDataParticipantCountMin),
    canRequestConfirmation: zod
      .boolean()
      .describe('최소 수량 충족 및 총대 권한이 있으면 true'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 공구 상세 화면 진입 시 및 체류 중 일정 주기(예: 20~30초)로 호출한다.
서버는 세션 TTL을 연장하고 최신 활성 조회자 수를 반환한다.
비로그인 사용자는 viewerSessionId 쿠키가 없으면 서버에서 자동 발급한다.
로그인 사용자는 userId 기준으로 집계한다.

 * @summary 활성 조회자 heartbeat 조회/갱신
 */
export const PostApiV1GroupBuysGroupBuyIdViewersHeartbeatParams = zod.object({
  groupBuyId: zod.number(),
});

export const postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseDataActiveViewerCountMin = 0;

export const PostApiV1GroupBuysGroupBuyIdViewersHeartbeatResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    activeViewerCount: zod
      .number()
      .min(
        postApiV1GroupBuysGroupBuyIdViewersHeartbeatResponseDataActiveViewerCountMin,
      ),
    showFomoBadge: zod
      .boolean()
      .describe('FOMO 문구\/뱃지 노출 여부 (activeViewerCount >= threshold)'),
    threshold: zod.number().describe('노출 기준 인원 수'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 다건 공구 달성률 조회 (피드 갱신용)
 */

export const getApiV1GroupBuysProgressQueryIdsMax = 20;

export const GetApiV1GroupBuysProgressQueryParams = zod.object({
  ids: zod
    .array(zod.number().min(1))
    .max(getApiV1GroupBuysProgressQueryIdsMax)
    .describe('조회할 공구 ID 목록 (양수 ID만 허용, 최대 20개)'),
});

export const GetApiV1GroupBuysProgressResponse = zod.object({
  success: zod.boolean(),
  data: zod.array(
    zod.object({
      groupBuyId: zod.number(),
      achievementRate: zod.number(),
      currentQuantity: zod.number(),
      targetQuantity: zod.number(),
      isClosed: zod.boolean(),
    }),
  ),
  error: zod.unknown().nullable(),
});

/**
 * SNS 공유용 딥링크 URL 및 카드 메타데이터를 반환한다.
 * @summary 공유 메타데이터 조회
 */
export const GetApiV1GroupBuysGroupBuyIdShareParams = zod.object({
  groupBuyId: zod.number(),
});

export const GetApiV1GroupBuysGroupBuyIdShareResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    shareUrl: zod.string(),
    title: zod.string(),
    description: zod.string(),
    imageUrl: zod.string().nullable(),
    storeName: zod.string(),
    deadline: zod.iso.datetime({ offset: true }),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}).nullable(),
    pickupTimeEnd: zod.iso.time({}).nullable(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 검색어를 ngram FULLTEXT 인덱스 두 축(상품명 / 매장·주소)에 각각 매칭해 동네/상품 키워드 검출 여부를 판정하고
최근 검색어로 저장한다. 두 인덱스 매칭 결과 조합에 따라 4가지 케이스로 분기한다.
자체 검색 결과가 없을 때 제공되는 recommendedStores는 Naver Local Search 결과 중
베이커리/디저트 도메인으로 분류된 매장만 반환한다.
- PRODUCT_ONLY: 상품명 인덱스만 매치
- NEIGHBORHOOD_ONLY: 매장/주소 인덱스만 매치
- BOTH_DETECTED: 두 인덱스 모두 매치
- NONE_DETECTED: 두 인덱스 모두 미매치

 * @summary 검색 실행 및 FULLTEXT 기반 분류 (1.1.4-1)
 */

export const PostApiV1SearchBody = zod.object({
  keyword: zod.string().min(1),
});

export const PostApiV1SearchResponse = zod.object({
  success: zod.boolean().optional(),
  data: zod
    .object({
      searchCase: zod
        .enum([
          'BOTH_DETECTED',
          'PRODUCT_ONLY',
          'NEIGHBORHOOD_ONLY',
          'NONE_DETECTED',
        ])
        .describe(
          'FULLTEXT 인덱스 매칭 결과 기반 분류 케이스(상품 인덱스 + 매장\/주소 인덱스 hit 조합)',
        ),
      detectedRegion: zod
        .string()
        .nullish()
        .describe('매장\/주소 인덱스가 매치된 경우 검색어, 아니면 null'),
      detectedProduct: zod
        .string()
        .nullish()
        .describe('상품 인덱스가 매치된 경우 검색어, 아니면 null'),
      confidence: zod
        .number()
        .describe(
          'FULLTEXT 분류 신뢰도. BOTH=1.0 \/ 단일 인덱스 매치=0.5 \/ NONE=0.0',
        ),
      uiState: zod
        .enum([
          'RESULTS',
          'EMPTY_CAN_REQUEST',
          'NEED_REGION',
          'NEED_PRODUCT',
          'NEED_BOTH',
          'AMBIGUOUS_CONFIRMATION',
        ])
        .describe(
          '프론트 화면 분기 상태.\nRESULTS=공구 결과 노출 \/\nEMPTY_CAN_REQUEST=검색 결과 없음, 공구 개설 요청 진입점 \/\nNEED_REGION\/NEED_PRODUCT\/NEED_BOTH=추가 키워드 입력 안내 \/\nAMBIGUOUS_CONFIRMATION=분류 결과 재확인 필요\n',
        ),
      totalCount: zod.number().describe('전체 공구 결과 개수'),
      results: zod
        .array(
          zod.object({
            id: zod.number(),
            thumbnailUrl: zod
              .string()
              .nullable()
              .describe('대표 썸네일 이미지 URL'),
            dDay: zod.number().describe('마감 D-day (예: D-3 -> 3)'),
            dDayLabel: zod.string().describe('마감 뱃지 문자열 (예: D-3)'),
            storeName: zod.string(),
            regionType: zod.enum([
              'NATIONWIDE',
              'SEOUL',
              'GYEONGGI',
              'INCHEON',
              'GANGWON',
              'DAEJEON',
              'SEJONG',
              'CHUNGNAM',
              'CHUNGBUK',
              'BUSAN',
              'ULSAN',
              'GYEONGNAM',
              'GYEONGBUK',
              'DAEGU',
              'GWANGJU',
              'JEONNAM',
              'JEONBUK',
              'JEJU',
            ]),
            regionLabel: zod.string().describe('시\/도 한글 라벨'),
            districtType: zod.enum([
              'NATIONWIDE',
              'SEOUL_ALL',
              'SEOUL_GANGNAM_YEOKSAM_SAMSEONG',
              'SEOUL_SINSA_APGUJEONG_CHEONGDAM',
              'SEOUL_SEOCHO_BANGBAE_GYODAE',
              'SEOUL_JAMSIL_SINCHEON_SONGPA',
              'SEOUL_JONGNO_JUNGGU_EULJIRO_MYEONGDONG',
              'SEOUL_HONGDAE_HAPJEONG_SANGSU_MAPO',
              'SEOUL_SEONGSU_GEONDAE_GWANGJIN',
              'SEOUL_ITAEWON_HANNAM_YONGSAN',
              'SEOUL_YEONGDEUNGPO_YEOUIDO',
              'SEOUL_NOWON_DOBONG_GANGBUK',
              'SEOUL_ETC',
              'GYEONGGI_ALL',
              'GYEONGGI_SUWON_YEONGTONG_PALDAL',
              'GYEONGGI_SEONGNAM_BUNDANG_PANGYO',
              'GYEONGGI_GOYANG_ILSAN',
              'GYEONGGI_YONGIN_SUJI_GIHEUNG',
              'GYEONGGI_BUCHEON_JUNGDONG_SANGDONG',
              'GYEONGGI_ANSAN_DANWON_SANGROK',
              'GYEONGGI_NAMYANGJU_DASAN_BYEOLNAE',
              'GYEONGGI_ANYANG_PYEONGCHON_BEOMGYE',
              'GYEONGGI_HWASEONG_DONGTAN',
              'GYEONGGI_PAJU_UNJEONG',
              'GYEONGGI_ETC',
              'INCHEON_ALL',
              'INCHEON_SONGDO_YEONSU',
              'INCHEON_GUWOL_NAMDONG',
              'INCHEON_BUPYEONG_GYEYANG',
              'INCHEON_CHEONGNA_SEOGU',
              'INCHEON_JUAN_MICHUHOL',
              'INCHEON_YEONGJONGDO_JUNGGU',
              'GANGWON_ALL',
              'GANGWON_CHUNCHEON',
              'GANGWON_WONJU',
              'GANGWON_GANGNEUNG',
              'GANGWON_SOKCHO_YANGYANG',
              'GANGWON_DONGHAE_SAMCHEOK',
              'GANGWON_ETC',
              'DAEJEON_ALL',
              'DAEJEON_DUNSAN_SEOGU',
              'DAEJEON_EUNHAENG_DAEHEUNG_JUNGGU',
              'DAEJEON_YUSEONG_DOAN',
              'DAEJEON_DONGGU',
              'DAEJEON_DAEDEOK',
              'SEJONG_ALL',
              'CHUNGNAM_ALL',
              'CHUNGNAM_CHEONAN_SINBU_DUJEONG',
              'CHUNGNAM_ASAN_TANGJEONG',
              'CHUNGNAM_DANGJIN',
              'CHUNGNAM_SEOSAN',
              'CHUNGNAM_GYERYONG_NONSAN',
              'CHUNGNAM_ETC',
              'CHUNGBUK_ALL',
              'CHUNGBUK_CHEONGJU_SANGDANG_HEUNGDEOK',
              'CHUNGBUK_CHUNGJU',
              'CHUNGBUK_JECHEON',
              'CHUNGBUK_EUMSEONG_JINCHEON',
              'CHUNGBUK_ETC',
              'BUSAN_ALL',
              'BUSAN_SEOMYEON_JEONPO_JINGU',
              'BUSAN_HAEUNDAE_CENTUM_MARINE_CITY',
              'BUSAN_GWANGALLI_SUYEONG_NAMCHEON',
              'BUSAN_NAMPO_JUNGGU_YEONGDO',
              'BUSAN_DONGRAE_YEONSAN_BUSANDAE',
              'BUSAN_SAHA_HADAN',
              'BUSAN_ETC',
              'ULSAN_ALL',
              'ULSAN_SAMSAN_DALDONG_NAMGU',
              'ULSAN_SEONGNAM_JUNGGU',
              'ULSAN_DONGGU',
              'ULSAN_BUKGU',
              'ULSAN_ULJU',
              'GYEONGNAM_ALL',
              'GYEONGNAM_CHANGWON_SANGNAM_UICHANG',
              'GYEONGNAM_GIMHAE',
              'GYEONGNAM_YANGSAN',
              'GYEONGNAM_JINJU',
              'GYEONGNAM_GEOJE_TONGYEONG',
              'GYEONGNAM_ETC',
              'GYEONGBUK_ALL',
              'GYEONGBUK_POHANG',
              'GYEONGBUK_GYEONGJU_HWANGRIDAN_GIL',
              'GYEONGBUK_GUMI',
              'GYEONGBUK_GYEONGSAN',
              'GYEONGBUK_ANDONG',
              'GYEONGBUK_ETC',
              'DAEGU_ALL',
              'DAEGU_DONGSEONGNO_JUNGGU',
              'DAEGU_SUSEONGGU_BEOMEO',
              'DAEGU_SANGIN_DALSEO',
              'DAEGU_CHILGOK_BUKGU',
              'DAEGU_DONGGU',
              'DAEGU_ETC',
              'GWANGJU_ALL',
              'GWANGJU_SANGMU_JIGYEONG_SEOGU',
              'GWANGJU_DONGMYEONGDONG_CHUNGJANGRO_DONGGU',
              'GWANGJU_SUWAN_CHEOMDAN_GWANGSANGU',
              'GWANGJU_BONGSEON_NAMGU',
              'GWANGJU_BUKGU',
              'JEONNAM_ALL',
              'JEONNAM_YEOSU',
              'JEONNAM_SUNCHEON',
              'JEONNAM_MOKPO_NAMAK',
              'JEONNAM_NAJU',
              'JEONNAM_ETC',
              'JEONBUK_ALL',
              'JEONBUK_JEONJU_GAEKRIDANGIL_WANSAN',
              'JEONBUK_IKSAN',
              'JEONBUK_GUNSAN',
              'JEONBUK_ETC',
              'JEJU_ALL',
              'JEJU_JEJU_SI',
              'JEJU_AEWOL_HALLIM',
              'JEJU_JOCHEON_GUJWA',
              'JEJU_SEOGWIPO_SI',
              'JEJU_JUNGMUN_ANDEOK',
              'JEJU_SEONGSAN_PYOSEON',
            ]),
            districtLabel: zod.string().describe('세부지역 한글 라벨'),
            productName: zod.string(),
            price: zod.number(),
            achievementRate: zod.number().describe('달성률 % (0~100)'),
            currentQuantity: zod.number(),
            targetQuantity: zod.number(),
            pickupDateLabel: zod.string().describe('픽업 날짜 표시 문자열'),
            deadline: zod.iso
              .datetime({ offset: true })
              .describe('마감 일시 원본 값'),
          }),
        )
        .describe('검색된 공구 카드 목록'),
      recommendedStores: zod
        .array(
          zod.object({
            placeId: zod.string().describe('외부 장소 ID(예: 네이버 Local)'),
            storeName: zod.string(),
            roadAddress: zod.string(),
            lotAddress: zod.string().nullish(),
            latitude: zod.number(),
            longitude: zod.number(),
            imageUrl: zod
              .string()
              .nullish()
              .describe('추천 매장 표시용 이미지 URL'),
          }),
        )
        .nullish()
        .describe(
          '검색 결과 0건(EMPTY_CAN_REQUEST) 일 때 동봉되는 동네 매장 추천 목록',
        ),
    })
    .optional(),
  error: zod.unknown().nullish(),
});

/**
 * 검색창 탭 시 표시할 사용자의 최근 검색어를 최신순으로 반환한다. (1.1.4-10)
동일 검색어는 중복 저장하지 않고 가장 최근 검색 위치로 이동한다.
최근 검색어는 최대 10개까지 반환하며, 검색 이력이 없으면 빈 배열을 반환한다.

 * @summary 최근 검색어 목록 조회
 */
export const GetApiV1SearchRecentResponse = zod.object({
  success: zod.boolean(),
  data: zod
    .array(zod.string())
    .describe('최근 검색어 목록 (최신순). 이력 없으면 빈 배열.'),
  error: zod.unknown().nullable(),
});

/**
 * @summary 최근 검색어 전체 삭제
 */
export const DeleteApiV1SearchRecentResponse = zod.object({
  success: zod.boolean(),
  data: zod.unknown().nullable(),
  error: zod.unknown().nullable(),
});

/**
 * @summary 최근 검색어 단건 삭제
 */
export const DeleteApiV1SearchRecentKeywordParams = zod.object({
  keyword: zod.string(),
});

export const DeleteApiV1SearchRecentKeywordResponse = zod.object({
  success: zod.boolean(),
  data: zod.unknown().nullable(),
  error: zod.unknown().nullable(),
});

/**
 * 총대 전용 결제 화면에 필요한 확약 참여자별 분담 내역, 총 결제 금액, 매장 판매자 정보, 필수 동의 항목을 반환한다.
참여자별 PG 결제가 아닌 방 합계 1회 결제이며, `canCreatePaymentOrder=false`면 `blockingReason`을 안내한다.

 * @summary 총대 결제 화면 정보 조회
 */
export const GetApiV1GroupBuysGroupBuyIdCheckoutParams = zod.object({
  groupBuyId: zod.number(),
});

export const getApiV1GroupBuysGroupBuyIdCheckoutResponseDataTotalAmountMin = 0;

export const getApiV1GroupBuysGroupBuyIdCheckoutResponseDataAllocationsItemAmountMin = 0;

export const GetApiV1GroupBuysGroupBuyIdCheckoutResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    canCreatePaymentOrder: zod.boolean(),
    blockingReason: zod
      .enum([
        'MIN_QUANTITY_NOT_MET',
        'CONFIRMATION_IN_PROGRESS',
        'CONFIRMATION_NOT_COMPLETE',
        'PAYMENT_DEADLINE_PASSED',
        'ALREADY_PAID',
      ])
      .nullish(),
    totalQuantity: zod.number().min(1),
    totalAmount: zod
      .number()
      .min(getApiV1GroupBuysGroupBuyIdCheckoutResponseDataTotalAmountMin),
    seller: zod.object({
      businessName: zod.string(),
      representativeName: zod.string(),
      businessRegistrationNumber: zod.string(),
      address: zod.string(),
      phoneNumber: zod.string(),
    }),
    allocations: zod
      .array(
        zod.object({
          participationId: zod.number(),
          nickname: zod.string(),
          quantity: zod.number().min(1),
          amount: zod
            .number()
            .min(
              getApiV1GroupBuysGroupBuyIdCheckoutResponseDataAllocationsItemAmountMin,
            ),
        }),
      )
      .describe('총대와 확약 참여자의 수량·금액 분담 내역'),
    agreements: zod.object({
      orderAndPaymentAgreed: zod.boolean().describe('주문 및 결제 동의'),
      productionNoCancellationAgreed: zod
        .boolean()
        .describe('제조 시작 후 취소 불가 동의'),
      noShowPickupPolicyAgreed: zod.boolean().describe('미수령 픽업 정책 동의'),
      privacyCollectionAgreed: zod
        .boolean()
        .describe('개인정보 수집 및 이용 동의'),
      intermediaryNonInvolvementAgreed: zod
        .boolean()
        .describe('플랫폼 비중개 및 비관여 동의'),
    }),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대가 v2 필수 동의 5개를 모두 제출한 뒤 방 합계 금액의 PG 결제 주문을 생성한다.
방이 잠김 상태이고 확약 마감이 완료된 경우에만 생성할 수 있으며, 중복 결제 주문 생성을 방지한다.

 * @summary 총대 단일 PG 결제 주문 생성
 */
export const PostApiV1GroupBuysGroupBuyIdPaymentOrdersParams = zod.object({
  groupBuyId: zod.number(),
});

export const PostApiV1GroupBuysGroupBuyIdPaymentOrdersBody = zod.object({
  agreements: zod.object({
    orderAndPaymentAgreed: zod.boolean().describe('주문 및 결제 동의'),
    productionNoCancellationAgreed: zod
      .boolean()
      .describe('제조 시작 후 취소 불가 동의'),
    noShowPickupPolicyAgreed: zod.boolean().describe('미수령 픽업 정책 동의'),
    privacyCollectionAgreed: zod
      .boolean()
      .describe('개인정보 수집 및 이용 동의'),
    intermediaryNonInvolvementAgreed: zod
      .boolean()
      .describe('플랫폼 비중개 및 비관여 동의'),
  }),
});

export const postApiV1GroupBuysGroupBuyIdPaymentOrdersResponseDataAmountMin = 0;

export const PostApiV1GroupBuysGroupBuyIdPaymentOrdersResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    paymentOrderId: zod.number(),
    merchantUid: zod.string().describe('PortOne 결제 요청 식별자'),
    orderName: zod.string(),
    amount: zod
      .number()
      .min(postApiV1GroupBuysGroupBuyIdPaymentOrdersResponseDataAmountMin),
    currency: zod.enum(['KRW']),
    storeSubmallMerchantId: zod
      .string()
      .nullish()
      .describe('매장 서브몰 직정산에 쓰이는 PG 판매자 식별자'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * PG 결제를 서버에서 검증해 방을 `PAID`로 전이하고, 확약 참여자에게 정산 요청을 시작한다. 검증 실패 시 방 잠금을 해제해 총대가 다시 결제할 수 있게 한다.
 * @summary 총대 단일 PG 결제 완료 서버 검증
 */
export const PostApiV1PaymentsPortoneCompleteBody = zod.object({
  paymentOrderId: zod.number(),
  paymentId: zod.string().describe('PortOne 결제 완료 식별자'),
});

export const PostApiV1PaymentsPortoneCompleteResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    status: zod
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
    paidAt: zod.iso.datetime({ offset: true }),
    receiptUrl: zod.url().describe('PG 결제 영수증 조회 URL'),
    settlementStarted: zod.boolean(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대가 결제 전 `RECRUITING` 또는 `READY_TO_PAY` 상태의 방을 해산한다. 참여자에게 종료 알림을 보내며 결제 전이므로 환불은 발생하지 않는다.
 * @summary 총대의 방 해산
 */
export const PostApiV1GroupBuysGroupBuyIdDissolveParams = zod.object({
  groupBuyId: zod.number(),
});

export const postApiV1GroupBuysGroupBuyIdDissolveResponseDataOrganizerCompletedRoomCountMin = 0;

export const postApiV1GroupBuysGroupBuyIdDissolveResponseDataProductUnitPriceMin = 0;

export const postApiV1GroupBuysGroupBuyIdDissolveResponseDataProgressTotalQuantityMin = 0;

export const postApiV1GroupBuysGroupBuyIdDissolveResponseDataProgressRemainingQuantityMin = 0;

export const postApiV1GroupBuysGroupBuyIdDissolveResponseDataProgressParticipantCountMin = 0;

export const PostApiV1GroupBuysGroupBuyIdDissolveResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    status: zod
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
    organizer: zod.object({
      userId: zod.number(),
      nickname: zod.string(),
      completedRoomCount: zod
        .number()
        .min(
          postApiV1GroupBuysGroupBuyIdDissolveResponseDataOrganizerCompletedRoomCountMin,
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
        .min(
          postApiV1GroupBuysGroupBuyIdDissolveResponseDataProductUnitPriceMin,
        ),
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
    progress: zod.object({
      status: zod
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
      totalQuantity: zod
        .number()
        .min(
          postApiV1GroupBuysGroupBuyIdDissolveResponseDataProgressTotalQuantityMin,
        ),
      minQuantity: zod.number().min(1),
      maxQuantity: zod.number().min(1),
      remainingQuantity: zod
        .number()
        .min(
          postApiV1GroupBuysGroupBuyIdDissolveResponseDataProgressRemainingQuantityMin,
        ),
      participantCount: zod
        .number()
        .min(
          postApiV1GroupBuysGroupBuyIdDissolveResponseDataProgressParticipantCountMin,
        ),
      canRequestConfirmation: zod
        .boolean()
        .describe('최소 수량 충족 및 총대 권한이 있으면 true'),
    }),
    paymentDeadline: zod.iso.datetime({ offset: true }),
    confirmationDeadline: zod.iso.datetime({ offset: true }).nullish(),
    isSoloRoom: zod.boolean(),
    resaleProhibitionAgreed: zod.boolean(),
    myParticipation: zod
      .object({
        participationId: zod.number().nullish(),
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
        receivedAt: zod.iso.datetime({ offset: true }).nullish(),
      })
      .nullish()
      .describe('비로그인 또는 미참여자면 null'),
    availableActions: zod.object({
      canJoin: zod.boolean(),
      canUpdateParticipation: zod.boolean(),
      canCancelParticipation: zod.boolean(),
      canRequestConfirmation: zod.boolean(),
      canPay: zod.boolean(),
      canSettle: zod.boolean(),
      canViewPickupQr: zod.boolean(),
    }),
    createdAt: zod.iso.datetime({ offset: true }),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대 또는 이미 참여한 사용자가 카카오 공유·링크 복사·QR 공유용 초대 링크를 생성한다. 응답에는 공유 카드에 필요한 최신 방 요약을 포함한다.
 * @summary 함께 사기 초대 링크 생성
 */
export const PostApiV1GroupBuysGroupBuyIdInvitesParams = zod.object({
  groupBuyId: zod.number(),
});

export const PostApiV1GroupBuysGroupBuyIdInvitesBody = zod.object({
  expiresAt: zod.iso
    .datetime({ offset: true })
    .nullish()
    .describe('생략 시 방의 결제 마감시각을 사용한다.'),
});

/**
 * 로그인 전에도 초대받은 방의 상품·매장·모집 현황을 조회한다. 초대 링크 방문은 집계할 수 있다.
로그인 또는 가입 완료 뒤에는 동일 토큰을 포함한 딥링크로 방 상세 화면에 복귀한다.

 * @summary 초대 링크로 방 미리보기 조회
 */
export const getApiV1InvitesInviteTokenPathInviteTokenMin = 16;

export const GetApiV1InvitesInviteTokenParams = zod.object({
  inviteToken: zod.string().min(getApiV1InvitesInviteTokenPathInviteTokenMin),
});

export const getApiV1InvitesInviteTokenResponseDataRoomOrganizerCompletedRoomCountMin = 0;

export const getApiV1InvitesInviteTokenResponseDataRoomProductUnitPriceMin = 0;

export const getApiV1InvitesInviteTokenResponseDataRoomProgressTotalQuantityMin = 0;

export const getApiV1InvitesInviteTokenResponseDataRoomProgressRemainingQuantityMin = 0;

export const getApiV1InvitesInviteTokenResponseDataRoomProgressParticipantCountMin = 0;

export const GetApiV1InvitesInviteTokenResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    room: zod.object({
      groupBuyId: zod.number(),
      status: zod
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
      organizer: zod.object({
        userId: zod.number(),
        nickname: zod.string(),
        completedRoomCount: zod
          .number()
          .min(
            getApiV1InvitesInviteTokenResponseDataRoomOrganizerCompletedRoomCountMin,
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
          .min(getApiV1InvitesInviteTokenResponseDataRoomProductUnitPriceMin),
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
      progress: zod.object({
        status: zod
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
        totalQuantity: zod
          .number()
          .min(
            getApiV1InvitesInviteTokenResponseDataRoomProgressTotalQuantityMin,
          ),
        minQuantity: zod.number().min(1),
        maxQuantity: zod.number().min(1),
        remainingQuantity: zod
          .number()
          .min(
            getApiV1InvitesInviteTokenResponseDataRoomProgressRemainingQuantityMin,
          ),
        participantCount: zod
          .number()
          .min(
            getApiV1InvitesInviteTokenResponseDataRoomProgressParticipantCountMin,
          ),
        canRequestConfirmation: zod
          .boolean()
          .describe('최소 수량 충족 및 총대 권한이 있으면 true'),
      }),
      paymentDeadline: zod.iso.datetime({ offset: true }),
      confirmationDeadline: zod.iso.datetime({ offset: true }).nullish(),
      isSoloRoom: zod.boolean(),
      resaleProhibitionAgreed: zod.boolean(),
      myParticipation: zod
        .object({
          participationId: zod.number().nullish(),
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
          receivedAt: zod.iso.datetime({ offset: true }).nullish(),
        })
        .nullish()
        .describe('비로그인 또는 미참여자면 null'),
      availableActions: zod.object({
        canJoin: zod.boolean(),
        canUpdateParticipation: zod.boolean(),
        canCancelParticipation: zod.boolean(),
        canRequestConfirmation: zod.boolean(),
        canPay: zod.boolean(),
        canSettle: zod.boolean(),
        canViewPickupQr: zod.boolean(),
      }),
      createdAt: zod.iso.datetime({ offset: true }),
    }),
    ogTitle: zod.string(),
    ogDescription: zod.string(),
    ogImageUrl: zod.string().nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대 또는 해당 방의 참여자만 조회할 수 있다. 총대는 본인이 최상단에 오며, 참여자별 닉네임·수량·금액·확약 상태를 확인할 수 있다.
 * @summary 방 참여자 목록 조회
 */
export const GetApiV1GroupBuysGroupBuyIdParticipantsParams = zod.object({
  groupBuyId: zod.number(),
});

export const GetApiV1GroupBuysGroupBuyIdParticipantsResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    organizerParticipationId: zod.number(),
    participants: zod
      .array(
        zod.object({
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
      )
      .describe('총대가 항상 첫 번째 항목이다.'),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 총대 또는 활성 참여자가 현재·최소·최대·남은 수량과 확약 진행 상태를 조회한다.
 * @summary 함께 사기 방 모집 현황 대시보드 조회
 */
export const GetApiV1GroupBuysGroupBuyIdDashboardParams = zod.object({
  groupBuyId: zod.number(),
});

export const getApiV1GroupBuysGroupBuyIdDashboardResponseDataTotalQuantityMin = 0;

export const getApiV1GroupBuysGroupBuyIdDashboardResponseDataRemainingQuantityMin = 0;

export const GetApiV1GroupBuysGroupBuyIdDashboardResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    organizerUserId: zod.number(),
    totalQuantity: zod
      .number()
      .min(getApiV1GroupBuysGroupBuyIdDashboardResponseDataTotalQuantityMin),
    minQuantity: zod.number().min(1),
    maxQuantity: zod.number().min(1),
    remainingQuantity: zod
      .number()
      .min(
        getApiV1GroupBuysGroupBuyIdDashboardResponseDataRemainingQuantityMin,
      ),
    minimumQuantityMet: zod.boolean(),
    confirmationRequested: zod.boolean(),
    pickupScheduleChangeRequired: zod
      .boolean()
      .describe('매장 정책 변경으로 기존 픽업 일정의 변경이 필요한지 여부'),
    confirmationDeadline: zod.iso.datetime({ offset: true }).nullish(),
    paymentDeadline: zod.iso.datetime({ offset: true }).nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 결제와 최종 확약 요청 전까지 총대가 매장 정책상 선택 가능한 픽업 일시로 변경한다. 결제 마감도 새 픽업일 기준으로 다시 계산한다.
 * @summary 함께 사기 방 픽업 일시 변경
 */
export const PutApiV1GroupBuysGroupBuyIdPickupParams = zod.object({
  groupBuyId: zod.number(),
});

export const PutApiV1GroupBuysGroupBuyIdPickupBody = zod.object({
  pickupDate: zod.iso.date(),
  pickupSlotStart: zod.iso.time({}),
  pickupSlotEnd: zod.iso.time({}),
});

export const PutApiV1GroupBuysGroupBuyIdPickupResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    pickup: zod.object({
      date: zod.iso.date(),
      slotStart: zod.iso.time({}),
      slotEnd: zod.iso.time({}),
      address: zod.string(),
      mapUrl: zod.string().nullish(),
      phoneNumber: zod.string().nullish(),
    }),
    paymentDeadline: zod.iso.datetime({ offset: true }),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 결제와 최종 확약 요청 전까지 총대가 방을 해산한다. 해산된 방은 종료 상태가 된다.
 * @summary 함께 사기 방 해산
 */
export const PostApiV1GroupBuysGroupBuyIdDissolutionParams = zod.object({
  groupBuyId: zod.number(),
});

export const PostApiV1GroupBuysGroupBuyIdDissolutionResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    status: zod.enum(['CLOSED']),
    dissolvedAt: zod.iso.datetime({ offset: true }),
  }),
  error: zod.unknown().nullable(),
});

/**
 * @summary 함께 사기 참여 완료 대기 화면 조회
 */
export const GetApiV1GroupBuysGroupBuyIdWaitingParams = zod.object({
  groupBuyId: zod.number(),
});

export const GetApiV1GroupBuysGroupBuyIdWaitingResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    quantity: zod.number(),
    amount: zod.number(),
    pickupDate: zod.iso.date(),
    pickupTimeStart: zod.iso.time({}),
    pickupTimeEnd: zod.iso.time({}),
    status: zod.string(),
    totalQuantity: zod.number(),
    minQuantity: zod.number(),
    maxQuantity: zod.number(),
    pickupScheduleChangeRequired: zod
      .boolean()
      .describe('매장 정책 변경으로 기존 픽업 일정의 변경이 필요한지 여부'),
    paymentDeadline: zod.iso.datetime({ offset: true }).nullish(),
  }),
  error: zod.unknown().nullable(),
});

/**
 * 최대 수량 도달, 결제 잠금, 결제 마감 경과 또는 종료된 방에 진입했을 때 상태와 대체 행동 CTA를 반환한다. 로그인 없이 조회할 수 있다.
 * @summary 함께 사기 링크 진입 상태 조회
 */
export const GetApiV1GroupBuysGroupBuyIdEntryStatusParams = zod.object({
  groupBuyId: zod.number(),
});

export const GetApiV1GroupBuysGroupBuyIdEntryStatusResponse = zod.object({
  success: zod.boolean(),
  data: zod.object({
    groupBuyId: zod.number(),
    entryStatus: zod
      .enum(['OPEN', 'FULL', 'PAYMENT_LOCKED', 'EXPIRED', 'CLOSED'])
      .describe(
        'OPEN은 정상 진입 가능 상태이고, 나머지는 상태 안내 화면을 노출해야 하는 상태다.',
      ),
    alternativeActions: zod
      .array(zod.enum(['CREATE_TOGETHER_BUY', 'BUY_ALONE']))
      .describe(
        '상태 안내 화면에서 노출할 대체 행동 CTA다. OPEN이면 빈 배열이다.',
      ),
  }),
  error: zod.unknown().nullable(),
  pickupSlotStart: zod.iso.time({}).optional(),
  pickupSlotEnd: zod.iso.time({}).optional(),
});

/**
 * 최소 수량을 충족한 총대가 방을 잠그고 참여자 전원에게 최종 확약을 요청한다.
확약 요청 중에는 참여 수량을 변경하거나 참여를 취소할 수 없다.
개별 확약 응답과 미응답 자동 제외·수량 재계산은 후속 확약 처리 단계에서 제공한다.

 * @summary 참여자 최종 확약 요청
 */
export const PostApiV1GroupBuysGroupBuyIdConfirmationsParams = zod.object({
  groupBuyId: zod.number(),
});

export const PostApiV1GroupBuysGroupBuyIdConfirmationsBody = zod.object({
  confirmationDeadline: zod.iso
    .datetime({ offset: true })
    .nullish()
    .describe(
      '생략 시 요청 시각으로부터 1시간 뒤와 모집 마감 중 이른 시각을 사용한다.',
    ),
});
