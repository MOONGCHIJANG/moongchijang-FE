/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
export interface ApiResponseEmpty {
  success: boolean;
  data: unknown | null;
  error: unknown | null;
}

export type ApiResponseErrorError = {
  code: string;
  message: string;
  /** @nullable */
  detail: string | null;
};

export interface ApiResponseError {
  success: boolean;
  data: unknown | null;
  error: ApiResponseErrorError;
}

export interface KakaoLoginRequest {
  /** 카카오 인가 코드 */
  authorizationCode: string;
  /**
     * 카카오 인가 요청 시 사용한 redirect URI (서버 검증용)
     * @nullable
     */
  redirectUri?: string | null;
}

export type AuthUserProvider = typeof AuthUserProvider[keyof typeof AuthUserProvider];


export const AuthUserProvider = {
  KAKAO: 'KAKAO',
  EMAIL: 'EMAIL',
} as const;

export type AuthUserRole = typeof AuthUserRole[keyof typeof AuthUserRole];


export const AuthUserRole = {
  BUYER: 'BUYER',
  SELLER: 'SELLER',
  ADMIN: 'ADMIN',
} as const;

/**
 * @nullable
 */
export type AuthUserLastRole = typeof AuthUserLastRole[keyof typeof AuthUserLastRole] | null;


export const AuthUserLastRole = {
  BUYER: 'BUYER',
  SELLER: 'SELLER',
  ADMIN: 'ADMIN',
} as const;

export interface AuthUser {
  id: number;
  provider: AuthUserProvider;
  /**
     * 소셜 제공자 아이디 (카카오 고유 ID 등)
     * @nullable
     */
  providerId?: string | null;
  /** @nullable */
  email?: string | null;
  /** @nullable */
  nickname?: string | null;
  /** @nullable */
  phoneNumber?: string | null;
  role: AuthUserRole;
  /** @nullable */
  lastRole?: AuthUserLastRole;
  /** BUYER 역할 assignment 보유 여부 */
  hasBuyerRole?: boolean;
  /** SELLER 역할 assignment 보유 여부 */
  hasSellerRole?: boolean;
  /** BUYER 역할 assignment를 보유했고 현재 역할이 BUYER가 아닐 때 true */
  canSwitchToBuyer?: boolean;
  /** SELLER 역할 assignment를 보유했고 현재 역할이 SELLER가 아닐 때 true */
  canSwitchToSeller?: boolean;
  signupCompleted: boolean;
  sellerSignupCompleted: boolean;
  /**
     * UTC 기준 삭제 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  deletedAt?: string | null;
  /** UTC 기준 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  createdAt: string;
  /** UTC 기준 수정 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  updatedAt: string;
}

export type ApiResponseAuthLoginData = {
  accessToken: string;
  tokenType: string;
  /** Access Token 만료 시간(초) */
  expiresIn: number;
  /** 최초 가입 여부 */
  isNewUser: boolean;
  user: AuthUser;
};

export interface ApiResponseAuthLogin {
  success: boolean;
  data: ApiResponseAuthLoginData;
  error: unknown | null;
}

export type ApiResponseAccessTokenData = {
  accessToken: string;
  tokenType: string;
  /** Access Token 만료 시간(초) */
  expiresIn: number;
};

export interface ApiResponseAccessToken {
  success: boolean;
  data: ApiResponseAccessTokenData;
  error: unknown | null;
}

export interface ApiResponseUserInfo {
  success: boolean;
  data: AuthUser;
  error: unknown | null;
}

/**
 * 현재 사용자 활성 역할
 */
export type WithdrawalContextResponseCurrentRole = typeof WithdrawalContextResponseCurrentRole[keyof typeof WithdrawalContextResponseCurrentRole];


export const WithdrawalContextResponseCurrentRole = {
  BUYER: 'BUYER',
  SELLER: 'SELLER',
  ADMIN: 'ADMIN',
} as const;

/**
 * 소비자 탈퇴 차단 사유
 */
export type BuyerWithdrawalBlockingReason = typeof BuyerWithdrawalBlockingReason[keyof typeof BuyerWithdrawalBlockingReason];


export const BuyerWithdrawalBlockingReason = {
  NONE: 'NONE',
  ACTIVE_TOGETHER_BUY: 'ACTIVE_TOGETHER_BUY',
  PENDING_PICKUP: 'PENDING_PICKUP',
  UNSETTLED_TRANSFER: 'UNSETTLED_TRANSFER',
} as const;

export interface BuyerWithdrawalContext {
  /** 소비자 탈퇴 진행 가능 여부 */
  canProceed: boolean;
  /** 수령 예정 공구 존재 여부 */
  hasPendingPickup: boolean;
  /** 모집·확약·결제·정산 중인 v2 함께 사기 방 존재 여부 */
  hasActiveParticipation: boolean;
  /** 본인이 총대이거나 참여자인 미정산 송금 존재 여부 */
  hasUnsettledTransfer: boolean;
  blockingReason: BuyerWithdrawalBlockingReason;
  /** 동시에 존재하는 탈퇴 차단 사유 전체 */
  blockingReasons: BuyerWithdrawalBlockingReason[];
}

/**
 * 사장님 탈퇴 차단 사유
 */
export type SellerWithdrawalBlockingReason = typeof SellerWithdrawalBlockingReason[keyof typeof SellerWithdrawalBlockingReason];


export const SellerWithdrawalBlockingReason = {
  NONE: 'NONE',
  OPEN_GROUPBUY: 'OPEN_GROUPBUY',
  PENDING_CUSTOMER_PICKUP: 'PENDING_CUSTOMER_PICKUP',
} as const;

export interface SellerWithdrawalContext {
  /** 사장님 탈퇴 진행 가능 여부 */
  canProceed: boolean;
  /** 개설된 진행중 공구 존재 여부 */
  hasOpenGroupBuy: boolean;
  /** 달성/완료 공구 고객 미픽업 존재 여부 */
  hasPendingCustomerPickup: boolean;
  blockingReason: SellerWithdrawalBlockingReason;
}

/**
 * 탈퇴 화면 타입
 */
export type WithdrawalScreenType = typeof WithdrawalScreenType[keyof typeof WithdrawalScreenType];


export const WithdrawalScreenType = {
  BUYER_WITHDRAWAL: 'BUYER_WITHDRAWAL',
  SELLER_WITHDRAWAL: 'SELLER_WITHDRAWAL',
} as const;

export interface WithdrawalContextResponse {
  /** 현재 사용자 활성 역할 */
  currentRole: WithdrawalContextResponseCurrentRole;
  buyer: BuyerWithdrawalContext;
  seller: SellerWithdrawalContext;
  recommendedScreen: WithdrawalScreenType;
  /** 현재 역할 화면에서 강제 이동 필요 여부 */
  forceRedirect: boolean;
  /** 강제 이동 대상 화면 타입(forceRedirect=true일 때만 존재) */
  forceRedirectTarget?: WithdrawalScreenType | null;
}

export interface ApiResponseWithdrawalContext {
  success: boolean;
  data: WithdrawalContextResponse;
  error: unknown | null;
}

export interface SellerSettlementAccountResponse {
  bankCode: string;
  accountNumber: string;
  accountHolderName: string;
}

export interface ApiResponseSellerSettlementAccount {
  success: boolean;
  data: SellerSettlementAccountResponse;
  error: unknown | null;
}

export interface SellerBusinessProfileResponse {
  businessRegistrationNumber: string;
  storeName: string;
  ownerName: string;
  storeAddress: string;
  phoneNumber: string;
}

export interface ApiResponseSellerBusinessProfile {
  success: boolean;
  data: SellerBusinessProfileResponse;
  error: unknown | null;
}

export interface AdditionalInfoUpsertRequest {
  /**
     * 2~10자, 한글/영문/숫자만 허용
     * @minLength 2
     * @maxLength 10
     * @pattern ^[A-Za-z0-9가-힣]{2,10}$
     */
  nickname: string;
  /**
     * 하이픈 포함 휴대폰 번호 (01X-XXXX-XXXX)
     * @pattern ^01[0-9]-[0-9]{3,4}-[0-9]{4}$
     */
  phoneNumber: string;
}

/**
 * 전환할 역할
 */
export type MyPageRoleSwitchRequestRole = typeof MyPageRoleSwitchRequestRole[keyof typeof MyPageRoleSwitchRequestRole];


export const MyPageRoleSwitchRequestRole = {
  BUYER: 'BUYER',
  SELLER: 'SELLER',
} as const;

export interface MyPageRoleSwitchRequest {
  /** 전환할 역할 */
  role: MyPageRoleSwitchRequestRole;
}

/**
 * 탈퇴 사유(선택)
 * @nullable
 */
export type WithdrawRequestReason = typeof WithdrawRequestReason[keyof typeof WithdrawRequestReason] | null;


export const WithdrawRequestReason = {
  NO_DESIRED_GROUPBUY: 'NO_DESIRED_GROUPBUY',
  INCONVENIENT_SERVICE: 'INCONVENIENT_SERVICE',
  PRIVACY_CONCERN: 'PRIVACY_CONCERN',
  OTHER: 'OTHER',
} as const;

export interface WithdrawRequest {
  /**
     * 탈퇴 사유(선택)
     * @nullable
     */
  reason?: WithdrawRequestReason;
  /**
     * 탈퇴 상세 사유 (reason=OTHER 일 때 입력)
     * @maxLength 500
     * @nullable
     */
  reasonDetail?: string | null;
}

/**
 * 사장님 탈퇴 사유(선택)
 * @nullable
 */
export type OwnerWithdrawRequestReason = typeof OwnerWithdrawRequestReason[keyof typeof OwnerWithdrawRequestReason] | null;


export const OwnerWithdrawRequestReason = {
  INCONVENIENT_SERVICE: 'INCONVENIENT_SERVICE',
  NO_LONGER_NEEDED: 'NO_LONGER_NEEDED',
  PRIVACY_CONCERN: 'PRIVACY_CONCERN',
  OTHER: 'OTHER',
} as const;

export interface OwnerWithdrawRequest {
  /**
     * 사장님 탈퇴 사유(선택)
     * @nullable
     */
  reason?: OwnerWithdrawRequestReason;
  /**
     * 사장님 탈퇴 상세 사유 (reason=OTHER 일 때 입력)
     * @maxLength 500
     * @nullable
     */
  reasonDetail?: string | null;
}

export type ApiResponseNicknameAvailabilityData = {
  nickname: string;
  available: boolean;
};

export interface ApiResponseNicknameAvailability {
  success: boolean;
  data: ApiResponseNicknameAvailabilityData;
  error: unknown | null;
}

export type ApiResponseAdditionalInfoUpdatedData = {
  id: number;
  nickname: string;
  phoneNumber: string;
  signupCompleted: boolean;
};

export interface ApiResponseAdditionalInfoUpdated {
  success: boolean;
  data: ApiResponseAdditionalInfoUpdatedData;
  error: unknown | null;
}

export interface BusinessRegistrationLookupRequest {
  /**
     * 사업자등록번호(하이픈 포함/미포함 모두 허용)
     * @pattern ^\d{3}-?\d{2}-?\d{5}$
     */
  businessRegistrationNumber: string;
}

export type ApiResponseBusinessRegistrationLookupDataStatus = typeof ApiResponseBusinessRegistrationLookupDataStatus[keyof typeof ApiResponseBusinessRegistrationLookupDataStatus];


export const ApiResponseBusinessRegistrationLookupDataStatus = {
  VALID: 'VALID',
  CLOSED: 'CLOSED',
  NOT_FOUND: 'NOT_FOUND',
} as const;

export type ApiResponseBusinessRegistrationLookupData = {
  businessRegistrationNumber: string;
  status: ApiResponseBusinessRegistrationLookupDataStatus;
  /** @nullable */
  message?: string | null;
  /** @nullable */
  storeName?: string | null;
  /** @nullable */
  ownerName?: string | null;
  /** @nullable */
  storeAddress?: string | null;
};

export interface ApiResponseBusinessRegistrationLookup {
  success: boolean;
  data: ApiResponseBusinessRegistrationLookupData;
  error: unknown | null;
}

export interface SellerBusinessInfoUpsertRequest {
  /** @pattern ^\d{3}-?\d{2}-?\d{5}$ */
  businessRegistrationNumber: string;
  /** @maxLength 100 */
  storeName: string;
  /** @maxLength 50 */
  ownerName: string;
  /** @maxLength 255 */
  storeAddress: string;
  /** @pattern ^01[0-9]-[0-9]{3,4}-[0-9]{4}$ */
  phoneNumber: string;
}

/**
 * 은행/증권사 선택값(라벨 또는 코드).
- 서버 저장 시 표준 코드로 정규화된다.
- 아래 enum은 저장되는 표준 코드 목록이다.
- BANK codes:
  NONGHYEOP, KAKAOBANK, KOOKMIN, TOSSBANK, SHINHAN, WOORI, IBK, HANA, SAEMAUL, BUSANBANK,
  DAEGUBANK, KBANK, SHINHYEOP, POST, SC, KYONGNAMBANK, GWANGJUBANK, SUHYEOP, JEONBUKBANK,
  SAVINGBANK, JEJUBANK, CITI, KDBBANK, SANLIM, BOA, HSBC, ICBC, DEUTSCHE_BANK, JPMORGAN_CHASE,
  BNP_PARIBAS, CCB, BOC
- SECURITIES codes:
  SAMSUNG_SECURITIES, KB_SECURITIES, NH_INVESTMENT_AND_SECURITIES, YUANTA_SECURITES, DAISHIN_SECURITIES,
  HANA_INVESTMENT_AND_SECURITIES, HANHWA_INVESTMENT_AND_SECURITIES, EUGENE_INVESTMENT_AND_SECURITIES,
  HI_INVESTMENT_AND_SECURITIES, KYOBO_SECURITIES, MERITZ_SECURITIES, SK_SECURITIES,
  LIG_INVESTMENT_AND_SECURITIES, HYUNDAI_MOTOR_SECURITIES, DB_INVESTMENT_AND_SECURITIES,
  SHINYOUNG_SECURITIES, DAOL_INVESTMENT_AND_SECURITIES, BOOKOOK_SECURITIES, TOSS_SECURITIES,
  KAKAOPAY_SECURITIES, MIRAE_ASSET_SECURITIES, KIWOOM, KOREA_INVESTMENT_AND_SECURITIES,
  SHINHAN_SECURITIES, IBK_INVESTMENT_SECURITIES, WOORI_SECURITIES, CAPE_INVESTMENT_SECURITIES,
  BNK_INVESTMENT_SECURITIES, SANGSANGIN_SECURITIES

 * @maxLength 80
 */
export type SellerSettlementInfoUpsertRequestBankCode = typeof SellerSettlementInfoUpsertRequestBankCode[keyof typeof SellerSettlementInfoUpsertRequestBankCode];


export const SellerSettlementInfoUpsertRequestBankCode = {
  NONGHYEOP: 'NONGHYEOP',
  KAKAOBANK: 'KAKAOBANK',
  KOOKMIN: 'KOOKMIN',
  TOSSBANK: 'TOSSBANK',
  SHINHAN: 'SHINHAN',
  WOORI: 'WOORI',
  IBK: 'IBK',
  HANA: 'HANA',
  SAEMAUL: 'SAEMAUL',
  BUSANBANK: 'BUSANBANK',
  DAEGUBANK: 'DAEGUBANK',
  KBANK: 'KBANK',
  SHINHYEOP: 'SHINHYEOP',
  POST: 'POST',
  SC: 'SC',
  KYONGNAMBANK: 'KYONGNAMBANK',
  GWANGJUBANK: 'GWANGJUBANK',
  SUHYEOP: 'SUHYEOP',
  JEONBUKBANK: 'JEONBUKBANK',
  SAVINGBANK: 'SAVINGBANK',
  JEJUBANK: 'JEJUBANK',
  CITI: 'CITI',
  KDBBANK: 'KDBBANK',
  SANLIM: 'SANLIM',
  BOA: 'BOA',
  HSBC: 'HSBC',
  SAMSUNG_SECURITIES: 'SAMSUNG_SECURITIES',
  KB_SECURITIES: 'KB_SECURITIES',
  NH_INVESTMENT_AND_SECURITIES: 'NH_INVESTMENT_AND_SECURITIES',
  YUANTA_SECURITES: 'YUANTA_SECURITES',
  DAISHIN_SECURITIES: 'DAISHIN_SECURITIES',
  HANA_INVESTMENT_AND_SECURITIES: 'HANA_INVESTMENT_AND_SECURITIES',
  HANHWA_INVESTMENT_AND_SECURITIES: 'HANHWA_INVESTMENT_AND_SECURITIES',
  EUGENE_INVESTMENT_AND_SECURITIES: 'EUGENE_INVESTMENT_AND_SECURITIES',
  HI_INVESTMENT_AND_SECURITIES: 'HI_INVESTMENT_AND_SECURITIES',
  KYOBO_SECURITIES: 'KYOBO_SECURITIES',
  MERITZ_SECURITIES: 'MERITZ_SECURITIES',
  SK_SECURITIES: 'SK_SECURITIES',
  LIG_INVESTMENT_AND_SECURITIES: 'LIG_INVESTMENT_AND_SECURITIES',
  HYUNDAI_MOTOR_SECURITIES: 'HYUNDAI_MOTOR_SECURITIES',
  DB_INVESTMENT_AND_SECURITIES: 'DB_INVESTMENT_AND_SECURITIES',
  SHINYOUNG_SECURITIES: 'SHINYOUNG_SECURITIES',
  DAOL_INVESTMENT_AND_SECURITIES: 'DAOL_INVESTMENT_AND_SECURITIES',
  BOOKOOK_SECURITIES: 'BOOKOOK_SECURITIES',
  TOSS_SECURITIES: 'TOSS_SECURITIES',
  KAKAOPAY_SECURITIES: 'KAKAOPAY_SECURITIES',
  MIRAE_ASSET_SECURITIES: 'MIRAE_ASSET_SECURITIES',
  KIWOOM: 'KIWOOM',
  KOREA_INVESTMENT_AND_SECURITIES: 'KOREA_INVESTMENT_AND_SECURITIES',
  SHINHAN_SECURITIES: 'SHINHAN_SECURITIES',
  IBK_INVESTMENT_SECURITIES: 'IBK_INVESTMENT_SECURITIES',
  WOORI_SECURITIES: 'WOORI_SECURITIES',
  CAPE_INVESTMENT_SECURITIES: 'CAPE_INVESTMENT_SECURITIES',
  BNK_INVESTMENT_SECURITIES: 'BNK_INVESTMENT_SECURITIES',
  SANGSANGIN_SECURITIES: 'SANGSANGIN_SECURITIES',
  ICBC: 'ICBC',
  DEUTSCHE_BANK: 'DEUTSCHE_BANK',
  JPMORGAN_CHASE: 'JPMORGAN_CHASE',
  BNP_PARIBAS: 'BNP_PARIBAS',
  CCB: 'CCB',
  BOC: 'BOC',
} as const;

export interface SellerSettlementInfoUpsertRequest {
  /**
     * 은행/증권사 선택값(라벨 또는 코드).
  - 서버 저장 시 표준 코드로 정규화된다.
  - 아래 enum은 저장되는 표준 코드 목록이다.
  - BANK codes:
    NONGHYEOP, KAKAOBANK, KOOKMIN, TOSSBANK, SHINHAN, WOORI, IBK, HANA, SAEMAUL, BUSANBANK,
    DAEGUBANK, KBANK, SHINHYEOP, POST, SC, KYONGNAMBANK, GWANGJUBANK, SUHYEOP, JEONBUKBANK,
    SAVINGBANK, JEJUBANK, CITI, KDBBANK, SANLIM, BOA, HSBC, ICBC, DEUTSCHE_BANK, JPMORGAN_CHASE,
    BNP_PARIBAS, CCB, BOC
  - SECURITIES codes:
    SAMSUNG_SECURITIES, KB_SECURITIES, NH_INVESTMENT_AND_SECURITIES, YUANTA_SECURITES, DAISHIN_SECURITIES,
    HANA_INVESTMENT_AND_SECURITIES, HANHWA_INVESTMENT_AND_SECURITIES, EUGENE_INVESTMENT_AND_SECURITIES,
    HI_INVESTMENT_AND_SECURITIES, KYOBO_SECURITIES, MERITZ_SECURITIES, SK_SECURITIES,
    LIG_INVESTMENT_AND_SECURITIES, HYUNDAI_MOTOR_SECURITIES, DB_INVESTMENT_AND_SECURITIES,
    SHINYOUNG_SECURITIES, DAOL_INVESTMENT_AND_SECURITIES, BOOKOOK_SECURITIES, TOSS_SECURITIES,
    KAKAOPAY_SECURITIES, MIRAE_ASSET_SECURITIES, KIWOOM, KOREA_INVESTMENT_AND_SECURITIES,
    SHINHAN_SECURITIES, IBK_INVESTMENT_SECURITIES, WOORI_SECURITIES, CAPE_INVESTMENT_SECURITIES,
    BNK_INVESTMENT_SECURITIES, SANGSANGIN_SECURITIES

     * @maxLength 80
     */
  bankCode: SellerSettlementInfoUpsertRequestBankCode;
  /** @maxLength 50 */
  accountNumber: string;
  /** @maxLength 50 */
  accountHolderName: string;
}

export type ApiResponseSellerSignupStatusData = {
  id: number;
  sellerSignupCompleted: boolean;
};

export interface ApiResponseSellerSignupStatus {
  success: boolean;
  data: ApiResponseSellerSignupStatusData;
  error: unknown | null;
}

export type ApiResponseEmailAvailabilityData = {
  email: string;
  available: boolean;
};

export interface ApiResponseEmailAvailability {
  success: boolean;
  data: ApiResponseEmailAvailabilityData;
  error: unknown | null;
}

export interface EmailVerificationCodeSendRequest {
  email: string;
}

export type ApiResponseEmailVerificationCodeSentData = {
  expiresInSeconds: number;
  resendAvailableInSeconds: number;
  remainingDailyAttempts: number;
};

export interface ApiResponseEmailVerificationCodeSent {
  success: boolean;
  data: ApiResponseEmailVerificationCodeSentData;
  error: unknown | null;
}

export interface EmailVerificationCodeVerifyRequest {
  email: string;
  /** @pattern ^[0-9]{6}$ */
  code: string;
}

export type ApiResponseEmailVerificationVerifiedData = {
  verified: boolean;
  /** 이메일 회원가입 단계 진행용 임시 토큰 */
  signupToken: string;
};

export interface ApiResponseEmailVerificationVerified {
  success: boolean;
  data: ApiResponseEmailVerificationVerifiedData;
  error: unknown | null;
}

export interface EmailSignupRequest {
  email: string;
  /**
     * 8~20자, 영문+숫자 포함
     * @minLength 8
     * @maxLength 20
     * @pattern ^(?=.*[A-Za-z])(?=.*[0-9]).{8,20}$
     */
  password: string;
  signupToken: string;
}

export interface EmailLoginRequest {
  email: string;
  password: string;
}

export interface NicknameUpdateRequest {
  /**
     * @minLength 2
     * @maxLength 10
     * @pattern ^[A-Za-z0-9가-힣]{2,10}$
     */
  nickname: string;
}

export type ApiResponseNicknameUpdatedData = {
  id: number;
  nickname: string;
};

export interface ApiResponseNicknameUpdated {
  success: boolean;
  data: ApiResponseNicknameUpdatedData;
  error: unknown | null;
}

export interface PhoneNumberUpdateRequest {
  /** @pattern ^01[0-9]-[0-9]{3,4}-[0-9]{4}$ */
  phoneNumber: string;
}

export type ApiResponsePhoneNumberUpdatedData = {
  id: number;
  phoneNumber: string;
};

export interface ApiResponsePhoneNumberUpdated {
  success: boolean;
  data: ApiResponsePhoneNumberUpdatedData;
  error: unknown | null;
}

export interface PhoneVerificationCodeSendRequest {
  /** @pattern ^01[0-9]-[0-9]{3,4}-[0-9]{4}$ */
  phoneNumber: string;
}

export type ApiResponsePhoneVerificationCodeSentData = {
  expiresInSeconds: number;
  resendAvailableInSeconds: number;
};

export interface ApiResponsePhoneVerificationCodeSent {
  success: boolean;
  data: ApiResponsePhoneVerificationCodeSentData;
  error: unknown | null;
}

export interface PhoneVerificationCodeVerifyRequest {
  /** @pattern ^01[0-9]-[0-9]{3,4}-[0-9]{4}$ */
  phoneNumber: string;
  /** @pattern ^[0-9]{6}$ */
  code: string;
}

export type ApiResponsePhoneVerificationVerifiedData = {
  verified: boolean;
};

export interface ApiResponsePhoneVerificationVerified {
  success: boolean;
  data: ApiResponsePhoneVerificationVerifiedData;
  error: unknown | null;
}

/**
 * @nullable
 */
export type OrganizerSettlementAccountSummary = {
  bankCode: string;
  maskedAccountNumber: string;
  maskedAccountHolderName: string;
  verifiedAt: string;
} | null;

export interface OrganizerRegistrationStatus {
  /** 본인인증 완료 여부 */
  identityVerified: boolean;
  /** 가입자 실명과 예금주명이 일치하는 계좌 확인 완료 여부 */
  accountHolderVerified: boolean;
  /** 본인 소비 목적 및 재판매·영업 목적 금지 동의 여부 */
  personalUseAgreed: boolean;
  /** 참여자에게 상품 대금 외 수수료·수고비를 받지 않는다는 동의 여부 */
  noAdditionalFeeAgreed: boolean;
  /** 정산을 위한 계좌 정보 제3자 제공 동의 여부 */
  settlementAccountDisclosureAgreed: boolean;
  /** 총대 등록 요건을 모두 충족해 방 개설을 진행할 수 있는지 여부 */
  canOpenTogetherRoom: boolean;
  settlementAccount?: OrganizerSettlementAccountSummary | null;
}

export interface ApiResponseOrganizerRegistrationStatus {
  success: boolean;
  data: OrganizerRegistrationStatus;
  error: unknown | null;
}

export interface OrganizerIdentityVerificationRequest {
  /**
     * 본인인증 사업자가 발급한 인증 식별자
     * @maxLength 100
     */
  verificationId: string;
}

export type ApiResponseOrganizerIdentityVerificationData = {
  verified: boolean;
  verifiedAt: string;
};

export interface ApiResponseOrganizerIdentityVerification {
  success: boolean;
  data: ApiResponseOrganizerIdentityVerificationData;
  error: unknown | null;
}

export interface OrganizerAccountHolderVerificationRequest {
  /**
     * 은행 또는 증권사 코드
     * @maxLength 20
     */
  bankCode: string;
  /**
     * 하이픈을 포함할 수 있는 계좌번호
     * @pattern ^[0-9-]{6,30}$
     */
  accountNumber: string;
}

export interface OrganizerAccountHolderVerificationResponse {
  /** 본인인증 실명과 예금주명 일치 여부 */
  matched: boolean;
  settlementAccount?: OrganizerSettlementAccountSummary | null;
}

export interface ApiResponseOrganizerAccountHolderVerification {
  success: boolean;
  data: OrganizerAccountHolderVerificationResponse;
  error: unknown | null;
}

export interface OrganizerAgreementsUpdateRequest {
  personalUseAgreed: boolean;
  noAdditionalFeeAgreed: boolean;
  settlementAccountDisclosureAgreed: boolean;
}

/**
 * @nullable
 */
export type OrganizerRoomOpeningPolicyBlockedReason = typeof OrganizerRoomOpeningPolicyBlockedReason[keyof typeof OrganizerRoomOpeningPolicyBlockedReason] | null;


export const OrganizerRoomOpeningPolicyBlockedReason = {
  REGISTRATION_INCOMPLETE: 'REGISTRATION_INCOMPLETE',
  ACTIVE_ROOM_LIMIT_EXCEEDED: 'ACTIVE_ROOM_LIMIT_EXCEEDED',
} as const;

export interface OrganizerRoomOpeningPolicy {
  /** 현재 총대로 진행 중인 방 수 */
  activeRoomCount: number;
  /** 동시에 개설·진행할 수 있는 방 수 한도 */
  maxConcurrentRooms: number;
  /** 추가로 개설할 수 있는 방 수 */
  availableRoomSlots: number;
  /**
     * 신규 총대에게만 적용되는 방당 모집 금액 한도
     * @nullable
     */
  maxRoomAmount?: number | null;
  /** 총대를 포함한 방당 최대 참여 인원 */
  maxParticipants: number;
  /** 총대 역할로 완료한 방 수 */
  completedRoomCount: number;
  /** 완료 이력이 기준 미만인 신규 총대 여부 */
  isNewOrganizer: boolean;
  /** 현재 방 개설 가능 여부 */
  roomOpeningAllowed: boolean;
  /** @nullable */
  blockedReason?: OrganizerRoomOpeningPolicyBlockedReason;
}

export interface ApiResponseOrganizerRoomOpeningPolicy {
  success: boolean;
  data: OrganizerRoomOpeningPolicy;
  error: unknown | null;
}

export interface PasswordChangeRequest {
  currentPassword: string;
  /**
     * 8~20자, 영문+숫자 포함, 이메일 아이디와 동일값 불가
     * @minLength 8
     * @maxLength 20
     * @pattern ^(?=.*[A-Za-z])(?=.*[0-9]).{8,20}$
     */
  newPassword: string;
}

export type ApiResponsePasswordChangedData = {
  changed: boolean;
};

export interface ApiResponsePasswordChanged {
  success: boolean;
  data: ApiResponsePasswordChangedData;
  error: unknown | null;
}

export type ApiResponseMyRegionsData = {
  /** 선택한 관심 지역 목록 (등록 순, 시/도 단위) */
  regions: string[];
  /**
     * 칩에 표시할 첫 번째 지역명. 비어있으면 null
     * @nullable
     */
  primaryRegion: string | null;
  /** primaryRegion 외 추가 지역 수. 예: 서울 외 3곳 → additionalCount=3 */
  additionalCount: number;
};

export interface ApiResponseMyRegions {
  success: boolean;
  data: ApiResponseMyRegionsData;
  error: unknown | null;
}

export interface UpdateRegionsRequest {
  /**
     * 저장할 시/도 지역 목록. 빈 배열이면 전체 해제
     * @maxItems 10
     */
  regions: string[];
}

export type RegionType = typeof RegionType[keyof typeof RegionType];


export const RegionType = {
  NATIONWIDE: 'NATIONWIDE',
  SEOUL: 'SEOUL',
  GYEONGGI: 'GYEONGGI',
  INCHEON: 'INCHEON',
  GANGWON: 'GANGWON',
  DAEJEON: 'DAEJEON',
  SEJONG: 'SEJONG',
  CHUNGNAM: 'CHUNGNAM',
  CHUNGBUK: 'CHUNGBUK',
  BUSAN: 'BUSAN',
  ULSAN: 'ULSAN',
  GYEONGNAM: 'GYEONGNAM',
  GYEONGBUK: 'GYEONGBUK',
  DAEGU: 'DAEGU',
  GWANGJU: 'GWANGJU',
  JEONNAM: 'JEONNAM',
  JEONBUK: 'JEONBUK',
  JEJU: 'JEJU',
} as const;

export type DistrictType = typeof DistrictType[keyof typeof DistrictType];


export const DistrictType = {
  NATIONWIDE: 'NATIONWIDE',
  SEOUL_ALL: 'SEOUL_ALL',
  SEOUL_GANGNAM_YEOKSAM_SAMSEONG: 'SEOUL_GANGNAM_YEOKSAM_SAMSEONG',
  SEOUL_SINSA_APGUJEONG_CHEONGDAM: 'SEOUL_SINSA_APGUJEONG_CHEONGDAM',
  SEOUL_SEOCHO_BANGBAE_GYODAE: 'SEOUL_SEOCHO_BANGBAE_GYODAE',
  SEOUL_JAMSIL_SINCHEON_SONGPA: 'SEOUL_JAMSIL_SINCHEON_SONGPA',
  SEOUL_JONGNO_JUNGGU_EULJIRO_MYEONGDONG: 'SEOUL_JONGNO_JUNGGU_EULJIRO_MYEONGDONG',
  SEOUL_HONGDAE_HAPJEONG_SANGSU_MAPO: 'SEOUL_HONGDAE_HAPJEONG_SANGSU_MAPO',
  SEOUL_SEONGSU_GEONDAE_GWANGJIN: 'SEOUL_SEONGSU_GEONDAE_GWANGJIN',
  SEOUL_ITAEWON_HANNAM_YONGSAN: 'SEOUL_ITAEWON_HANNAM_YONGSAN',
  SEOUL_YEONGDEUNGPO_YEOUIDO: 'SEOUL_YEONGDEUNGPO_YEOUIDO',
  SEOUL_NOWON_DOBONG_GANGBUK: 'SEOUL_NOWON_DOBONG_GANGBUK',
  SEOUL_ETC: 'SEOUL_ETC',
  GYEONGGI_ALL: 'GYEONGGI_ALL',
  GYEONGGI_SUWON_YEONGTONG_PALDAL: 'GYEONGGI_SUWON_YEONGTONG_PALDAL',
  GYEONGGI_SEONGNAM_BUNDANG_PANGYO: 'GYEONGGI_SEONGNAM_BUNDANG_PANGYO',
  GYEONGGI_GOYANG_ILSAN: 'GYEONGGI_GOYANG_ILSAN',
  GYEONGGI_YONGIN_SUJI_GIHEUNG: 'GYEONGGI_YONGIN_SUJI_GIHEUNG',
  GYEONGGI_BUCHEON_JUNGDONG_SANGDONG: 'GYEONGGI_BUCHEON_JUNGDONG_SANGDONG',
  GYEONGGI_ANSAN_DANWON_SANGROK: 'GYEONGGI_ANSAN_DANWON_SANGROK',
  GYEONGGI_NAMYANGJU_DASAN_BYEOLNAE: 'GYEONGGI_NAMYANGJU_DASAN_BYEOLNAE',
  GYEONGGI_ANYANG_PYEONGCHON_BEOMGYE: 'GYEONGGI_ANYANG_PYEONGCHON_BEOMGYE',
  GYEONGGI_HWASEONG_DONGTAN: 'GYEONGGI_HWASEONG_DONGTAN',
  GYEONGGI_PAJU_UNJEONG: 'GYEONGGI_PAJU_UNJEONG',
  GYEONGGI_ETC: 'GYEONGGI_ETC',
  INCHEON_ALL: 'INCHEON_ALL',
  INCHEON_SONGDO_YEONSU: 'INCHEON_SONGDO_YEONSU',
  INCHEON_GUWOL_NAMDONG: 'INCHEON_GUWOL_NAMDONG',
  INCHEON_BUPYEONG_GYEYANG: 'INCHEON_BUPYEONG_GYEYANG',
  INCHEON_CHEONGNA_SEOGU: 'INCHEON_CHEONGNA_SEOGU',
  INCHEON_JUAN_MICHUHOL: 'INCHEON_JUAN_MICHUHOL',
  INCHEON_YEONGJONGDO_JUNGGU: 'INCHEON_YEONGJONGDO_JUNGGU',
  GANGWON_ALL: 'GANGWON_ALL',
  GANGWON_CHUNCHEON: 'GANGWON_CHUNCHEON',
  GANGWON_WONJU: 'GANGWON_WONJU',
  GANGWON_GANGNEUNG: 'GANGWON_GANGNEUNG',
  GANGWON_SOKCHO_YANGYANG: 'GANGWON_SOKCHO_YANGYANG',
  GANGWON_DONGHAE_SAMCHEOK: 'GANGWON_DONGHAE_SAMCHEOK',
  GANGWON_ETC: 'GANGWON_ETC',
  DAEJEON_ALL: 'DAEJEON_ALL',
  DAEJEON_DUNSAN_SEOGU: 'DAEJEON_DUNSAN_SEOGU',
  DAEJEON_EUNHAENG_DAEHEUNG_JUNGGU: 'DAEJEON_EUNHAENG_DAEHEUNG_JUNGGU',
  DAEJEON_YUSEONG_DOAN: 'DAEJEON_YUSEONG_DOAN',
  DAEJEON_DONGGU: 'DAEJEON_DONGGU',
  DAEJEON_DAEDEOK: 'DAEJEON_DAEDEOK',
  SEJONG_ALL: 'SEJONG_ALL',
  CHUNGNAM_ALL: 'CHUNGNAM_ALL',
  CHUNGNAM_CHEONAN_SINBU_DUJEONG: 'CHUNGNAM_CHEONAN_SINBU_DUJEONG',
  CHUNGNAM_ASAN_TANGJEONG: 'CHUNGNAM_ASAN_TANGJEONG',
  CHUNGNAM_DANGJIN: 'CHUNGNAM_DANGJIN',
  CHUNGNAM_SEOSAN: 'CHUNGNAM_SEOSAN',
  CHUNGNAM_GYERYONG_NONSAN: 'CHUNGNAM_GYERYONG_NONSAN',
  CHUNGNAM_ETC: 'CHUNGNAM_ETC',
  CHUNGBUK_ALL: 'CHUNGBUK_ALL',
  CHUNGBUK_CHEONGJU_SANGDANG_HEUNGDEOK: 'CHUNGBUK_CHEONGJU_SANGDANG_HEUNGDEOK',
  CHUNGBUK_CHUNGJU: 'CHUNGBUK_CHUNGJU',
  CHUNGBUK_JECHEON: 'CHUNGBUK_JECHEON',
  CHUNGBUK_EUMSEONG_JINCHEON: 'CHUNGBUK_EUMSEONG_JINCHEON',
  CHUNGBUK_ETC: 'CHUNGBUK_ETC',
  BUSAN_ALL: 'BUSAN_ALL',
  BUSAN_SEOMYEON_JEONPO_JINGU: 'BUSAN_SEOMYEON_JEONPO_JINGU',
  BUSAN_HAEUNDAE_CENTUM_MARINE_CITY: 'BUSAN_HAEUNDAE_CENTUM_MARINE_CITY',
  BUSAN_GWANGALLI_SUYEONG_NAMCHEON: 'BUSAN_GWANGALLI_SUYEONG_NAMCHEON',
  BUSAN_NAMPO_JUNGGU_YEONGDO: 'BUSAN_NAMPO_JUNGGU_YEONGDO',
  BUSAN_DONGRAE_YEONSAN_BUSANDAE: 'BUSAN_DONGRAE_YEONSAN_BUSANDAE',
  BUSAN_SAHA_HADAN: 'BUSAN_SAHA_HADAN',
  BUSAN_ETC: 'BUSAN_ETC',
  ULSAN_ALL: 'ULSAN_ALL',
  ULSAN_SAMSAN_DALDONG_NAMGU: 'ULSAN_SAMSAN_DALDONG_NAMGU',
  ULSAN_SEONGNAM_JUNGGU: 'ULSAN_SEONGNAM_JUNGGU',
  ULSAN_DONGGU: 'ULSAN_DONGGU',
  ULSAN_BUKGU: 'ULSAN_BUKGU',
  ULSAN_ULJU: 'ULSAN_ULJU',
  GYEONGNAM_ALL: 'GYEONGNAM_ALL',
  GYEONGNAM_CHANGWON_SANGNAM_UICHANG: 'GYEONGNAM_CHANGWON_SANGNAM_UICHANG',
  GYEONGNAM_GIMHAE: 'GYEONGNAM_GIMHAE',
  GYEONGNAM_YANGSAN: 'GYEONGNAM_YANGSAN',
  GYEONGNAM_JINJU: 'GYEONGNAM_JINJU',
  GYEONGNAM_GEOJE_TONGYEONG: 'GYEONGNAM_GEOJE_TONGYEONG',
  GYEONGNAM_ETC: 'GYEONGNAM_ETC',
  GYEONGBUK_ALL: 'GYEONGBUK_ALL',
  GYEONGBUK_POHANG: 'GYEONGBUK_POHANG',
  GYEONGBUK_GYEONGJU_HWANGRIDAN_GIL: 'GYEONGBUK_GYEONGJU_HWANGRIDAN_GIL',
  GYEONGBUK_GUMI: 'GYEONGBUK_GUMI',
  GYEONGBUK_GYEONGSAN: 'GYEONGBUK_GYEONGSAN',
  GYEONGBUK_ANDONG: 'GYEONGBUK_ANDONG',
  GYEONGBUK_ETC: 'GYEONGBUK_ETC',
  DAEGU_ALL: 'DAEGU_ALL',
  DAEGU_DONGSEONGNO_JUNGGU: 'DAEGU_DONGSEONGNO_JUNGGU',
  DAEGU_SUSEONGGU_BEOMEO: 'DAEGU_SUSEONGGU_BEOMEO',
  DAEGU_SANGIN_DALSEO: 'DAEGU_SANGIN_DALSEO',
  DAEGU_CHILGOK_BUKGU: 'DAEGU_CHILGOK_BUKGU',
  DAEGU_DONGGU: 'DAEGU_DONGGU',
  DAEGU_ETC: 'DAEGU_ETC',
  GWANGJU_ALL: 'GWANGJU_ALL',
  GWANGJU_SANGMU_JIGYEONG_SEOGU: 'GWANGJU_SANGMU_JIGYEONG_SEOGU',
  GWANGJU_DONGMYEONGDONG_CHUNGJANGRO_DONGGU: 'GWANGJU_DONGMYEONGDONG_CHUNGJANGRO_DONGGU',
  GWANGJU_SUWAN_CHEOMDAN_GWANGSANGU: 'GWANGJU_SUWAN_CHEOMDAN_GWANGSANGU',
  GWANGJU_BONGSEON_NAMGU: 'GWANGJU_BONGSEON_NAMGU',
  GWANGJU_BUKGU: 'GWANGJU_BUKGU',
  JEONNAM_ALL: 'JEONNAM_ALL',
  JEONNAM_YEOSU: 'JEONNAM_YEOSU',
  JEONNAM_SUNCHEON: 'JEONNAM_SUNCHEON',
  JEONNAM_MOKPO_NAMAK: 'JEONNAM_MOKPO_NAMAK',
  JEONNAM_NAJU: 'JEONNAM_NAJU',
  JEONNAM_ETC: 'JEONNAM_ETC',
  JEONBUK_ALL: 'JEONBUK_ALL',
  JEONBUK_JEONJU_GAEKRIDANGIL_WANSAN: 'JEONBUK_JEONJU_GAEKRIDANGIL_WANSAN',
  JEONBUK_IKSAN: 'JEONBUK_IKSAN',
  JEONBUK_GUNSAN: 'JEONBUK_GUNSAN',
  JEONBUK_ETC: 'JEONBUK_ETC',
  JEJU_ALL: 'JEJU_ALL',
  JEJU_JEJU_SI: 'JEJU_JEJU_SI',
  JEJU_AEWOL_HALLIM: 'JEJU_AEWOL_HALLIM',
  JEJU_JOCHEON_GUJWA: 'JEJU_JOCHEON_GUJWA',
  JEJU_SEOGWIPO_SI: 'JEJU_SEOGWIPO_SI',
  JEJU_JUNGMUN_ANDEOK: 'JEJU_JUNGMUN_ANDEOK',
  JEJU_SEONGSAN_PYOSEON: 'JEJU_SEONGSAN_PYOSEON',
} as const;

export interface GroupBuyFeedItemResponse {
  id: number;
  /**
     * 대표 썸네일 이미지 URL
     * @nullable
     */
  thumbnailUrl: string | null;
  /** 마감 D-day (예: D-3 -> 3) */
  dDay: number;
  /** 마감 뱃지 문자열 (예: D-3) */
  dDayLabel: string;
  storeName: string;
  regionType: RegionType;
  /** 시/도 한글 라벨 */
  regionLabel: string;
  districtType: DistrictType;
  /** 세부지역 한글 라벨 */
  districtLabel: string;
  productName: string;
  price: number;
  /** 달성률 % (0~100) */
  achievementRate: number;
  currentQuantity: number;
  targetQuantity: number;
  /** 픽업 날짜 표시 문자열 */
  pickupDateLabel: string;
  /** 마감 일시 원본 값 */
  deadline: string;
}

/**
 * PRODUCT=상품 찜 / LEGACY_GROUP_BUY=상품 연결이 없는 기존 공구 찜
 */
export type WishlistItemResponseTargetType = typeof WishlistItemResponseTargetType[keyof typeof WishlistItemResponseTargetType];


export const WishlistItemResponseTargetType = {
  PRODUCT: 'PRODUCT',
  LEGACY_GROUP_BUY: 'LEGACY_GROUP_BUY',
} as const;

export interface WishlistItemResponse {
  /** PRODUCT=상품 찜 / LEGACY_GROUP_BUY=상품 연결이 없는 기존 공구 찜 */
  targetType: WishlistItemResponseTargetType;
  /**
     * 상품 ID. LEGACY_GROUP_BUY이면 null
     * @nullable
     */
  productId: number | null;
  /**
     * 기존 공구 ID. PRODUCT이면 null
     * @nullable
     */
  groupBuyId: number | null;
  /**
     * 대표 썸네일 URL
     * @nullable
     */
  thumbnailUrl: string | null;
  storeName: string;
  /** 시/도 한글 라벨 */
  regionLabel: string;
  productName: string;
  /** 상품 단가 */
  unitPrice: number;
  /** 최소 구매 수량 */
  minQuantity: number;
  /** 상품 준비 기간 기준 픽업 시작일 */
  pickupAvailableFrom: string;
  /** 진행 중인 함께 사기 방 수. POPULAR 정렬 기준으로 사용 */
  activeTogetherRoomCount: number;
  /** 찜 여부 */
  isWishlisted: boolean;
}

export type ApiResponseGroupBuyFeedPageResponseData = {
  content: GroupBuyFeedItemResponse[];
  /** 현재 페이지(1-base) */
  page: number;
  /** 페이지 크기 */
  size: number;
  /** 전체 페이지 수 */
  totalPages: number;
  totalElements: number;
  /** 다음 페이지 존재 여부 */
  hasNext: boolean;
  /** 지역 설정 조건에 맞는 공구 존재 여부 (없으면 false) */
  hasRegionalResult: boolean;
};

export interface ApiResponseGroupBuyFeedPageResponse {
  success: boolean;
  data: ApiResponseGroupBuyFeedPageResponseData;
  error: unknown | null;
}

export type ApiResponseGroupBuyDetailResponseData = {
  id: number;
  storeName: string;
  regionType: RegionType;
  /** 시/도 한글 라벨 */
  regionLabel: string;
  districtType: DistrictType;
  /** 세부지역 한글 라벨 */
  districtLabel: string;
  productName: string;
  productDescription: string;
  /**
     * 대표 썸네일 이미지 URL
     * @nullable
     */
  thumbnailUrl?: string | null;
  imageUrls: string[];
  price: number;
  /** 달성률 % (0~100) */
  achievementRate: number;
  currentQuantity: number;
  targetQuantity: number;
  /** @nullable */
  maxQuantity?: number | null;
  deadline: string;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  /** 픽업 날짜 표시 문자열 */
  pickupDateLabel: string;
  /** 픽업일시 표시용 문자열 */
  pickupDateTimeLabel: string;
  /** 마감일시 표시용 문자열 */
  deadlineDateTimeLabel: string;
  pickupLocation: string;
  /** @nullable */
  pickupLatitude?: number | null;
  /** @nullable */
  pickupLongitude?: number | null;
  dDay: number;
  /** 마감 뱃지 문자열 (예: D-3) */
  dDayLabel: string;
  isWishlisted: boolean;
  isClosed: boolean;
  isParticipated: boolean;
  canParticipate: boolean;
};

export interface ApiResponseGroupBuyDetailResponse {
  success: boolean;
  data: ApiResponseGroupBuyDetailResponseData;
  error: unknown | null;
}

export type ApiResponseGroupBuyViewerCountData = {
  /** @minimum 0 */
  activeViewerCount: number;
  /** FOMO 문구/뱃지 노출 여부 (activeViewerCount >= threshold) */
  showFomoBadge: boolean;
  /** 노출 기준 인원 수 */
  threshold: number;
};

export interface ApiResponseGroupBuyViewerCount {
  success: boolean;
  data: ApiResponseGroupBuyViewerCountData;
  error: unknown | null;
}

export type ApiResponseGroupBuyProgressData = {
  groupBuyId: number;
  achievementRate: number;
  currentQuantity: number;
  targetQuantity: number;
  isClosed: boolean;
};

export interface ApiResponseGroupBuyProgress {
  success: boolean;
  data: ApiResponseGroupBuyProgressData;
  error: unknown | null;
}

export interface GroupBuyProgressItem {
  groupBuyId: number;
  achievementRate: number;
  currentQuantity: number;
  targetQuantity: number;
  isClosed: boolean;
}

export interface ApiResponseGroupBuyProgressList {
  success: boolean;
  data: GroupBuyProgressItem[];
  error: unknown | null;
}

export type ApiResponseShareMetaData = {
  shareUrl: string;
  title: string;
  description: string;
  /** @nullable */
  imageUrl: string | null;
  storeName: string;
  deadline: string;
  pickupDate: string;
  /** @nullable */
  pickupTimeStart: string | null;
  /** @nullable */
  pickupTimeEnd: string | null;
};

export interface ApiResponseShareMeta {
  success: boolean;
  data: ApiResponseShareMetaData;
  error: unknown | null;
}

export type ProductFeedItemStorageType = typeof ProductFeedItemStorageType[keyof typeof ProductFeedItemStorageType];


export const ProductFeedItemStorageType = {
  ROOM_TEMPERATURE: 'ROOM_TEMPERATURE',
  REFRIGERATED: 'REFRIGERATED',
  FROZEN: 'FROZEN',
} as const;

export interface ProductFeedStore {
  storeId: number;
  name: string;
  region: string;
  district: string;
}

/**
 * @nullable
 */
export type ProductFeedItemUnavailableReason = typeof ProductFeedItemUnavailableReason[keyof typeof ProductFeedItemUnavailableReason] | null;


export const ProductFeedItemUnavailableReason = {
  PRODUCT_NOT_FOR_SALE: 'PRODUCT_NOT_FOR_SALE',
  STORE_NOT_FOR_SALE: 'STORE_NOT_FOR_SALE',
  NO_AVAILABLE_PICKUP_DATE: 'NO_AVAILABLE_PICKUP_DATE',
} as const;

export interface ProductFeedItem {
  productId: number;
  categoryCode: string;
  name: string;
  /** @nullable */
  thumbnailUrl?: string | null;
  unitPrice: number;
  minQuantity: number;
  maxQuantity: number;
  storageType: ProductFeedItemStorageType;
  store: ProductFeedStore;
  /** @nullable */
  earliestPickupDate?: string | null;
  /** @nullable */
  holidaySummary?: string | null;
  isNew: boolean;
  isWishlisted: boolean;
  canPurchase: boolean;
  /** @nullable */
  unavailableReason?: ProductFeedItemUnavailableReason;
  activeTogetherRoomCount: number;
}

export type ApiResponseProductFeedData = {
  items: ProductFeedItem[];
  /** @nullable */
  nextCursor?: string | null;
  hasNext: boolean;
};

export interface ApiResponseProductFeed {
  success: boolean;
  data: ApiResponseProductFeedData;
  error: unknown | null;
}

export type ProductDetailStorageType = typeof ProductDetailStorageType[keyof typeof ProductDetailStorageType];


export const ProductDetailStorageType = {
  ROOM_TEMPERATURE: 'ROOM_TEMPERATURE',
  REFRIGERATED: 'REFRIGERATED',
  FROZEN: 'FROZEN',
} as const;

export type ProductDetailPickupHolidaysItemType = typeof ProductDetailPickupHolidaysItemType[keyof typeof ProductDetailPickupHolidaysItemType];


export const ProductDetailPickupHolidaysItemType = {
  REGULAR: 'REGULAR',
  TEMPORARY: 'TEMPORARY',
} as const;

/**
 * @nullable
 */
export type ProductDetailUnavailableReason = typeof ProductDetailUnavailableReason[keyof typeof ProductDetailUnavailableReason] | null;


export const ProductDetailUnavailableReason = {
  PRODUCT_NOT_FOR_SALE: 'PRODUCT_NOT_FOR_SALE',
  STORE_NOT_FOR_SALE: 'STORE_NOT_FOR_SALE',
  NO_AVAILABLE_PICKUP_DATE: 'NO_AVAILABLE_PICKUP_DATE',
} as const;

export type ProductDetailStore = {
  storeId: number;
  name: string;
  region: string;
  district: string;
  address: string;
  /** @nullable */
  phoneNumber?: string | null;
  /** @nullable */
  placeId?: string | null;
};

export type ProductDetailPickupAvailableDatesItemTimeSlotsItem = {
  startTime: string;
  endTime: string;
};

export type ProductDetailPickupAvailableDatesItem = {
  date: string;
  timeSlots: ProductDetailPickupAvailableDatesItemTimeSlotsItem[];
};

export type ProductDetailPickupHolidaysItem = {
  type: ProductDetailPickupHolidaysItemType;
  /** @nullable */
  dayOfWeek?: number | null;
  /** @nullable */
  date?: string | null;
  /** @nullable */
  reason?: string | null;
};

export type ProductDetailPickup = {
  preparationDays: number;
  availableFrom: string;
  availableUntil: string;
  availableDates: ProductDetailPickupAvailableDatesItem[];
  holidays: ProductDetailPickupHolidaysItem[];
};

export interface ProductDetail {
  productId: number;
  categoryCode: string;
  name: string;
  description: string;
  /** @nullable */
  thumbnailUrl?: string | null;
  imageUrls: string[];
  unitPrice: number;
  minQuantity: number;
  maxQuantity: number;
  storageType: ProductDetailStorageType;
  store: ProductDetailStore;
  pickup: ProductDetailPickup;
  isWishlisted: boolean;
  canPurchase: boolean;
  /** @nullable */
  unavailableReason?: ProductDetailUnavailableReason;
}

export interface ApiResponseProductDetail {
  success: boolean;
  data: ProductDetail;
  error: unknown | null;
}

export type ApiResponseProductShareData = {
  productId: number;
  productName: string;
  storeName: string;
  /** @nullable */
  imageUrl?: string | null;
  shareUrl: string;
};

export interface ApiResponseProductShare {
  success: boolean;
  data: ApiResponseProductShareData;
  error: unknown | null;
}

export type ApiResponseHomeTogetherStatusDataTodayPickupsItemRole = typeof ApiResponseHomeTogetherStatusDataTodayPickupsItemRole[keyof typeof ApiResponseHomeTogetherStatusDataTodayPickupsItemRole];


export const ApiResponseHomeTogetherStatusDataTodayPickupsItemRole = {
  ORGANIZER: 'ORGANIZER',
  PARTICIPANT: 'PARTICIPANT',
} as const;

export type ApiResponseHomeTogetherStatusDataTodayPickupsItem = {
  roomId: number;
  role: ApiResponseHomeTogetherStatusDataTodayPickupsItemRole;
  productName: string;
  quantity: number;
  storeName: string;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  canOpenQr: boolean;
};

export type ApiResponseHomeTogetherStatusDataRoomsItemRole = typeof ApiResponseHomeTogetherStatusDataRoomsItemRole[keyof typeof ApiResponseHomeTogetherStatusDataRoomsItemRole];


export const ApiResponseHomeTogetherStatusDataRoomsItemRole = {
  ORGANIZER: 'ORGANIZER',
  PARTICIPANT: 'PARTICIPANT',
} as const;

export type ApiResponseHomeTogetherStatusDataRoomsItemNextAction = typeof ApiResponseHomeTogetherStatusDataRoomsItemNextAction[keyof typeof ApiResponseHomeTogetherStatusDataRoomsItemNextAction];


export const ApiResponseHomeTogetherStatusDataRoomsItemNextAction = {
  NONE: 'NONE',
  PAY: 'PAY',
  TRANSFER: 'TRANSFER',
  PICKUP: 'PICKUP',
} as const;

export type ApiResponseHomeTogetherStatusDataRoomsItem = {
  roomId: number;
  role: ApiResponseHomeTogetherStatusDataRoomsItemRole;
  /** @nullable */
  productId?: number | null;
  productName: string;
  storeName: string;
  currentQuantity: number;
  minQuantity: number;
  maxQuantity: number;
  paymentDeadlineAt: string;
  nextAction: ApiResponseHomeTogetherStatusDataRoomsItemNextAction;
};

export type ApiResponseHomeTogetherStatusData = {
  hasActiveRooms: boolean;
  showTogetherRoomModule: boolean;
  showFirstVisitGuide: boolean;
  togetherTabBadgeCount: number;
  isTodayPickupLeader: boolean;
  todayPickups: ApiResponseHomeTogetherStatusDataTodayPickupsItem[];
  rooms: ApiResponseHomeTogetherStatusDataRoomsItem[];
};

export interface ApiResponseHomeTogetherStatus {
  success: boolean;
  data: ApiResponseHomeTogetherStatusData;
  error: unknown | null;
}

export interface GroupBuyRequestCreate {
  /** @maxLength 100 */
  storeName: string;
  /**
     * 매장 주소. roadAddress가 함께 전달되면 서버는 roadAddress를 우선 저장한다.
     * @maxLength 200
     * @nullable
     */
  storeAddress?: string | null;
  /**
     * 네이버 장소 고유 ID
     * @maxLength 100
     * @nullable
     */
  placeId?: string | null;
  /**
     * 네이버 장소 도로명 주소
     * @maxLength 200
     * @nullable
     */
  roadAddress?: string | null;
  /**
     * 네이버 장소 지번 주소
     * @maxLength 200
     * @nullable
     */
  lotAddress?: string | null;
  /**
     * 네이버 장소 위도
     * @nullable
     */
  latitude?: number | null;
  /**
     * 네이버 장소 경도
     * @nullable
     */
  longitude?: number | null;
  /** @maxLength 100 */
  productName: string;
  /**
     * @maxLength 500
     * @nullable
     */
  additionalNote?: string | null;
}

export type ApiResponseRequestIdData = {
  requestId: number;
};

export interface ApiResponseRequestId {
  success: boolean;
  data: ApiResponseRequestIdData;
  error: unknown | null;
}

/**
 * REQUEST_RECEIVED=요청 접수 / IN_REVIEW=검토 중 /
STORE_CONFIRMING=매장 확인 중 / COMPLETED=입점 완료 / UNAVAILABLE=입점 불가

 */
export type GroupBuyRequestDetailStatus = typeof GroupBuyRequestDetailStatus[keyof typeof GroupBuyRequestDetailStatus];


export const GroupBuyRequestDetailStatus = {
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type GroupBuyRequestDetailStatusHistoryItemStatus = typeof GroupBuyRequestDetailStatusHistoryItemStatus[keyof typeof GroupBuyRequestDetailStatusHistoryItemStatus];


export const GroupBuyRequestDetailStatusHistoryItemStatus = {
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type GroupBuyRequestDetailStatusHistoryItem = {
  status: GroupBuyRequestDetailStatusHistoryItemStatus;
  /** UTC 기준 상태 변경 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  changedAt: string;
};

export interface GroupBuyRequestDetail {
  requestId: number;
  storeName: string;
  /** @nullable */
  storeAddress?: string | null;
  /** @nullable */
  placeId?: string | null;
  /** @nullable */
  roadAddress?: string | null;
  /** @nullable */
  lotAddress?: string | null;
  /** @nullable */
  latitude?: number | null;
  /** @nullable */
  longitude?: number | null;
  productName: string;
  /** @nullable */
  additionalNote?: string | null;
  /** REQUEST_RECEIVED=요청 접수 / IN_REVIEW=검토 중 /
  STORE_CONFIRMING=매장 확인 중 / COMPLETED=입점 완료 / UNAVAILABLE=입점 불가
   */
  status: GroupBuyRequestDetailStatus;
  /**
     * status=UNAVAILABLE 시 노출
     * @nullable
     */
  rejectionReason: string | null;
  /**
     * status=COMPLETED 시 개설된 공구 id
     * @nullable
     */
  openedGroupBuyId: number | null;
  statusHistory: GroupBuyRequestDetailStatusHistoryItem[];
  /** UTC 기준 요청 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  createdAt: string;
}

export interface ApiResponseGroupBuyRequestList {
  success: boolean;
  data: GroupBuyRequestDetail[];
  error: unknown | null;
}

export interface ApiResponseGroupBuyRequestDetail {
  success: boolean;
  data: GroupBuyRequestDetail;
  error: unknown | null;
}

export type ApiResponseWishlistPageData = {
  content: WishlistItemResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseWishlistPage {
  success: boolean;
  data: ApiResponseWishlistPageData;
  error: unknown | null;
}

export interface ParticipationCreate {
  /** @minimum 1 */
  quantity: number;
}

export type ApiResponseParticipationCreatedData = {
  participationId: number;
  /** 포트원 SDK에 전달할 주문명. 예) 두쫀쿠 오리지널 1개 */
  orderName: string;
  /** 상품금액 + 수수료(현재 정책상 0원) — 포트원 SDK totalAmount에 사용 */
  totalAmount: number;
  productAmount: number;
  /** 현재 정책: 0원 */
  feeAmount: number;
};

export interface ApiResponseParticipationCreated {
  success: boolean;
  data: ApiResponseParticipationCreatedData;
  error: unknown | null;
}

/**
 * 포트원 v2 + 토스페이먼츠 결제 성공 후 서버 검증 요청.
클라이언트가 PortOne.requestPayment() 완료 시 반환된 paymentId를 전달한다.
서버는 포트원 API(GET /payments/{paymentId})로 위변조 검증 후 확정 처리한다.

 */
export interface PaymentConfirm {
  /** 서버가 결제 주문 생성 시 반환한 PortOne paymentId */
  paymentId: string;
  /** 결제 요청 금액 — 서버 저장값과 불일치 시 위변조로 처리 */
  amount: number;
}

export interface PaymentOrderCreate {
  /** @minimum 1 */
  quantity: number;
  /** 달성 후 취소 불가 동의 */
  agreedNoCancelAfterGoal: boolean;
  /** 달성 전 이탈 시 전액 환불 동의 */
  agreedRefundBeforeGoal: boolean;
  /** 미수령 환불 불가 동의 */
  agreedNoRefundAfterNoShow: boolean;
  /** 청약철회 불가 동의 */
  agreedNoWithdrawal: boolean;
}

/**
 * 취소 사유. OTHER 선택 시 reasonDetail 필수.
 */
export type CancelParticipationRequestReason = typeof CancelParticipationRequestReason[keyof typeof CancelParticipationRequestReason];


export const CancelParticipationRequestReason = {
  TIME_UNAVAILABLE: 'TIME_UNAVAILABLE',
  NO_LONGER_WANTED: 'NO_LONGER_WANTED',
  PREFER_DIRECT_VISIT: 'PREFER_DIRECT_VISIT',
  BOUGHT_ELSEWHERE: 'BOUGHT_ELSEWHERE',
  OTHER: 'OTHER',
} as const;

export interface CancelParticipationRequest {
  /** 취소 사유. OTHER 선택 시 reasonDetail 필수. */
  reason: CancelParticipationRequestReason;
  /**
     * 기타 상세 사유
     * @maxLength 500
     * @nullable
     */
  reasonDetail?: string | null;
}

export type ApiResponseCheckoutInfoData = {
  groupBuyId: number;
  storeName: string;
  productName: string;
  /** @nullable */
  thumbnailUrl: string | null;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  unitPrice: number;
  quantity: number;
  productAmount: number;
  feeAmount: number;
  totalAmount: number;
  remainingQuantity: number;
};

export interface ApiResponseCheckoutInfo {
  success: boolean;
  data: ApiResponseCheckoutInfoData;
  error: unknown | null;
}

export type ApiResponsePaymentOrderCreatedData = {
  /** PortOne SDK requestPayment에 전달할 paymentId */
  paymentId: string;
  storeId: string;
  channelKey: string;
  orderName: string;
  amount: number;
  /** @nullable */
  customerName: string | null;
  /**
     * KG이니시스 customer.phoneNumber 전달용 구매자 연락처
     * @nullable
     */
  customerPhoneNumber: string | null;
  /**
     * KG이니시스 customer.email 전달용 구매자 이메일
     * @nullable
     */
  customerEmail: string | null;
};

export interface ApiResponsePaymentOrderCreated {
  success: boolean;
  data: ApiResponsePaymentOrderCreatedData;
  error: unknown | null;
}

export type ApiResponsePaymentConfirmedDataParticipationStatus = typeof ApiResponsePaymentConfirmedDataParticipationStatus[keyof typeof ApiResponsePaymentConfirmedDataParticipationStatus];


export const ApiResponsePaymentConfirmedDataParticipationStatus = {
  PAID_WAITING_GOAL: 'PAID_WAITING_GOAL',
  CONFIRMED: 'CONFIRMED',
} as const;

export type ApiResponsePaymentConfirmedData = {
  paymentId: string;
  participationId: number;
  participationStatus: ApiResponsePaymentConfirmedDataParticipationStatus;
  displayStatus: string;
  amount: number;
  /** @nullable */
  method?: string | null;
  /** UTC 기준 결제 승인 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  approvedAt: string;
};

export interface ApiResponsePaymentConfirmed {
  success: boolean;
  data: ApiResponsePaymentConfirmedData;
  error: unknown | null;
}

export type ApiResponseCancelParticipationDataStatus = typeof ApiResponseCancelParticipationDataStatus[keyof typeof ApiResponseCancelParticipationDataStatus];


export const ApiResponseCancelParticipationDataStatus = {
  REFUNDED: 'REFUNDED',
} as const;

export type ApiResponseCancelParticipationData = {
  participationId: number;
  status: ApiResponseCancelParticipationDataStatus;
  /** UTC 기준 참여 취소 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  cancelledAt: string;
  /** UTC 기준 환불 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  refundedAt: string;
};

export interface ApiResponseCancelParticipation {
  success: boolean;
  data: ApiResponseCancelParticipationData;
  error: unknown | null;
}

export interface PortOneWebhook {
  /** @nullable */
  type?: string | null;
  /** @nullable */
  storeId?: string | null;
  /** @nullable */
  paymentId?: string | null;
}

export type ApiResponsePortOneWebhookData = {
  received: boolean;
};

export interface ApiResponsePortOneWebhook {
  success: boolean;
  data: ApiResponsePortOneWebhookData;
  error: unknown | null;
}

/**
 * PENDING=환불대기 / COMPLETED=환불완료
 */
export type ApiResponseRefundListDataItemRefundStatus = typeof ApiResponseRefundListDataItemRefundStatus[keyof typeof ApiResponseRefundListDataItemRefundStatus];


export const ApiResponseRefundListDataItemRefundStatus = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
} as const;

/**
 * 취소 사유
 * @nullable
 */
export type ApiResponseRefundListDataItemCancelReason = typeof ApiResponseRefundListDataItemCancelReason[keyof typeof ApiResponseRefundListDataItemCancelReason] | null;


export const ApiResponseRefundListDataItemCancelReason = {
  TIME_UNAVAILABLE: 'TIME_UNAVAILABLE',
  NO_LONGER_WANTED: 'NO_LONGER_WANTED',
  PREFER_DIRECT_VISIT: 'PREFER_DIRECT_VISIT',
  BOUGHT_ELSEWHERE: 'BOUGHT_ELSEWHERE',
  OTHER: 'OTHER',
} as const;

export type ApiResponseRefundListDataItem = {
  participationId: number;
  /**
     * 카드 상품 이미지 URL
     * @nullable
     */
  thumbnailUrl: string | null;
  productName: string;
  storeName: string;
  /** @nullable */
  pickupDate: string | null;
  /** @nullable */
  pickupTimeStart: string | null;
  /** @nullable */
  pickupTimeEnd: string | null;
  paymentAmount: number;
  quantity: number;
  /** PENDING=환불대기 / COMPLETED=환불완료 */
  refundStatus: ApiResponseRefundListDataItemRefundStatus;
  /**
     * 취소 사유
     * @nullable
     */
  cancelReason: ApiResponseRefundListDataItemCancelReason;
  /**
     * 취소 상세 사유
     * @nullable
     */
  cancelReasonDetail?: string | null;
  /**
     * UTC 기준 결제 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  paidAt: string | null;
  /**
     * 결제 수단
     * @nullable
     */
  paymentMethod: string | null;
  /**
     * UTC 기준 환불 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  refundedAt?: string | null;
};

export interface ApiResponseRefundList {
  success: boolean;
  data: ApiResponseRefundListDataItem[];
  error: unknown | null;
}

export type ApiResponsePickupInfoDataAvailabilityStatus = typeof ApiResponsePickupInfoDataAvailabilityStatus[keyof typeof ApiResponsePickupInfoDataAvailabilityStatus];


export const ApiResponsePickupInfoDataAvailabilityStatus = {
  LOCKED: 'LOCKED',
  AVAILABLE: 'AVAILABLE',
  PICKED_UP: 'PICKED_UP',
} as const;

export type ApiResponsePickupInfoDataPickupStatus = typeof ApiResponsePickupInfoDataPickupStatus[keyof typeof ApiResponsePickupInfoDataPickupStatus];


export const ApiResponsePickupInfoDataPickupStatus = {
  NOT_READY: 'NOT_READY',
  READY: 'READY',
  PICKED_UP: 'PICKED_UP',
  NO_SHOW: 'NO_SHOW',
} as const;

export type ApiResponsePickupInfoData = {
  participationId: number;
  availabilityStatus: ApiResponsePickupInfoDataAvailabilityStatus;
  pickupStatus: ApiResponsePickupInfoDataPickupStatus;
  storeName: string;
  storeAddress: string;
  /** @nullable */
  storePhone?: string | null;
  /** @nullable */
  latitude?: number | null;
  /** @nullable */
  longitude?: number | null;
  /**
     * 대중교통 안내. 현재 저장 원천이 없으면 null
     * @nullable
     */
  transitInfo?: string | null;
  /**
     * 픽업 안내 상단 카드 이미지 URL
     * @nullable
     */
  thumbnailUrl: string | null;
  productName: string;
  quantity: number;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  pickupLocation: string;
  /**
     * 당일 픽업 종료까지 남은 분. 당일이 아니면 null
     * @nullable
     */
  remainingMinutes?: number | null;
  /**
     * UTC 기준 픽업 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  pickedUpAt?: string | null;
};

export interface ApiResponsePickupInfo {
  success: boolean;
  data: ApiResponsePickupInfoData;
  error: unknown | null;
}

export type ApiResponseQrCodeDataAvailabilityStatus = typeof ApiResponseQrCodeDataAvailabilityStatus[keyof typeof ApiResponseQrCodeDataAvailabilityStatus];


export const ApiResponseQrCodeDataAvailabilityStatus = {
  LOCKED: 'LOCKED',
  AVAILABLE: 'AVAILABLE',
  PICKED_UP: 'PICKED_UP',
} as const;

export type ApiResponseQrCodeDataPickupStatus = typeof ApiResponseQrCodeDataPickupStatus[keyof typeof ApiResponseQrCodeDataPickupStatus];


export const ApiResponseQrCodeDataPickupStatus = {
  NOT_READY: 'NOT_READY',
  READY: 'READY',
  PICKED_UP: 'PICKED_UP',
  NO_SHOW: 'NO_SHOW',
} as const;

export type ApiResponseQrCodeData = {
  participationId: number;
  /** 예약 번호. 참여 id 기반 표시값. 예) MCJ-P000123 */
  reservationNumber: string;
  availabilityStatus: ApiResponseQrCodeDataAvailabilityStatus;
  pickupStatus: ApiResponseQrCodeDataPickupStatus;
  /**
     * 참여자 닉네임
     * @nullable
     */
  userName?: string | null;
  productName: string;
  quantity: number;
  storeName: string;
  storeAddress: string;
  pickupLocation: string;
  /** @nullable */
  qrCode?: string | null;
  pickupDate: string;
  /** 픽업 시작 시각. 예) 13:00 */
  pickupTimeStart: string;
  /** 픽업 종료 시각. 예) 17:00 */
  pickupTimeEnd: string;
  /** KST 기준 픽업일까지 남은 날짜. 당일이면 0, 지난 픽업일이면 음수 */
  dDay: number;
  /**
     * UTC 기준 픽업 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  pickedUpAt?: string | null;
};

export interface ApiResponseQrCode {
  success: boolean;
  data: ApiResponseQrCodeData;
  error: unknown | null;
}

/**
 * 후보가 없거나 QR이 잠긴 사유
 * @nullable
 */
export type ApiResponseNearestPickupQrDataReason = typeof ApiResponseNearestPickupQrDataReason[keyof typeof ApiResponseNearestPickupQrDataReason] | null;


export const ApiResponseNearestPickupQrDataReason = {
  NO_AVAILABLE_PICKUP: 'NO_AVAILABLE_PICKUP',
  ONLY_FUTURE_PICKUP: 'ONLY_FUTURE_PICKUP',
} as const;

/**
 * @nullable
 */
export type ApiResponseNearestPickupQrDataItem = {
  participationId: number;
  /** 예약 번호. 참여 id 기반 표시값. 예) MCJ-P000123 */
  reservationNumber: string;
  /** 당일 00시 이후 QR 사용 가능 시 AVAILABLE */
  availabilityStatus: 'LOCKED' | 'AVAILABLE' | 'PICKED_UP';
  pickupStatus: 'NOT_READY' | 'READY' | 'PICKED_UP' | 'NO_SHOW';
  /**
     * 참여자 닉네임
     * @nullable
     */
  userName?: string | null;
  productName: string;
  quantity: number;
  storeName: string;
  storeAddress: string;
  pickupLocation: string;
  /**
     * LOCKED 상태에서는 null
     * @nullable
     */
  qrCode?: string | null;
  pickupDate: string;
  /** 픽업 시작 시각. 예) 13:00 */
  pickupTimeStart: string;
  /** 픽업 종료 시각. 예) 17:00 */
  pickupTimeEnd: string;
  /** KST 기준 픽업일까지 남은 날짜. 당일이면 0, 지난 픽업일이면 음수 */
  dDay: number;
  /** @nullable */
  pickedUpAt?: string | null;
} | null | null;

export type ApiResponseNearestPickupQrData = {
  /** 표시 가능한 픽업 후보가 있으면 true */
  hasCandidate: boolean;
  /** 당일 픽업 예정 건이 2개 이상이면 true */
  hasMultipleToday: boolean;
  /**
     * 후보가 없거나 QR이 잠긴 사유
     * @nullable
     */
  reason?: ApiResponseNearestPickupQrDataReason;
  /** @nullable */
  item: ApiResponseNearestPickupQrDataItem;
};

export interface ApiResponseNearestPickupQr {
  success: boolean;
  data: ApiResponseNearestPickupQrData;
  error: unknown | null;
}

export type ApiResponsePickupVerifyDataPickupStatus = typeof ApiResponsePickupVerifyDataPickupStatus[keyof typeof ApiResponsePickupVerifyDataPickupStatus];


export const ApiResponsePickupVerifyDataPickupStatus = {
  NOT_READY: 'NOT_READY',
  READY: 'READY',
  PICKED_UP: 'PICKED_UP',
  NO_SHOW: 'NO_SHOW',
} as const;

export type ApiResponsePickupVerifyData = {
  participationId: number;
  pickupStatus: ApiResponsePickupVerifyDataPickupStatus;
  /** @nullable */
  userName?: string | null;
  productName: string;
  quantity: number;
  pickedUpAt: string;
  /** @nullable */
  pickupProcessedByUserId?: number | null;
};

export interface ApiResponsePickupVerify {
  success: boolean;
  data: ApiResponsePickupVerifyData;
  error: unknown | null;
}

export type NotificationType = typeof NotificationType[keyof typeof NotificationType];


export const NotificationType = {
  PICKUP: 'PICKUP',
  WISH: 'WISH',
  APPLY: 'APPLY',
  REQUEST: 'REQUEST',
} as const;

/**
 * 소비자 알림 탭 분류. 사장님 알림은 null
 * @nullable
 */
export type NotificationTab = typeof NotificationTab[keyof typeof NotificationTab] | null;


export const NotificationTab = {
  TOGETHER: 'TOGETHER',
  SETTLEMENT: 'SETTLEMENT',
  PICKUP: 'PICKUP',
  WISH: 'WISH',
} as const;

/**
 * 알림 카드에서 바로 실행할 수 있는 인라인 액션
 */
export type NotificationActionType = typeof NotificationActionType[keyof typeof NotificationActionType];


export const NotificationActionType = {
  VIEW_ROOM: 'VIEW_ROOM',
  INVITE: 'INVITE',
  PAY: 'PAY',
  TRANSFER: 'TRANSFER',
  OPEN_QR: 'OPEN_QR',
  CONFIRM_RECEIPT: 'CONFIRM_RECEIPT',
} as const;

/**
 * 버튼 노출 문구
 */
export type NotificationActionLabel = typeof NotificationActionLabel[keyof typeof NotificationActionLabel];


export const NotificationActionLabel = {
  방_보기: '방 보기',
  초대하기: '초대하기',
  결제하기: '결제하기',
  송금하기: '송금하기',
  QR_열기: 'QR 열기',
  받았어요: '받았어요',
} as const;

/**
 * 액션 실행 대상 식별자
 */
export type NotificationActionDeeplinkParams = {[key: string]: string};

export type NotificationDeeplinkType = typeof NotificationDeeplinkType[keyof typeof NotificationDeeplinkType];


export const NotificationDeeplinkType = {
  PICKUP_GUIDE: 'PICKUP_GUIDE',
  GROUPBUY_DETAIL: 'GROUPBUY_DETAIL',
  MY_APPLYING: 'MY_APPLYING',
  REQUEST_STATUS: 'REQUEST_STATUS',
} as const;

export interface NotificationAction {
  type: NotificationActionType;
  /** 버튼 노출 문구 */
  label: NotificationActionLabel;
  deeplinkType: NotificationDeeplinkType;
  /** 액션 실행 대상 식별자 */
  deeplinkParams: NotificationActionDeeplinkParams;
}

/**
 * 기능명세서 기준 소비자 알림 발생 시나리오. 사장님 알림은 `scenario`을 사용하지 않는다.
`WISH_DEADLINE_MINUS_3_DAYS`, `WISH_DEADLINE_MINUS_1_DAY`는 동일 이름의 WISH 트리거와 매핑된다.
`WISH_TARGET_ACHIEVED`는 `WISH_TARGET_ACHIEVED_IMMEDIATE` 트리거와 매핑된다.

 * @nullable
 */
export type NotificationScenario = typeof NotificationScenario[keyof typeof NotificationScenario] | null;


export const NotificationScenario = {
  NEW_PARTICIPANT: 'NEW_PARTICIPANT',
  MINIMUM_QUANTITY_REACHED: 'MINIMUM_QUANTITY_REACHED',
  MAXIMUM_QUANTITY_REACHED: 'MAXIMUM_QUANTITY_REACHED',
  BELOW_MINIMUM_AFTER_CANCELLATION: 'BELOW_MINIMUM_AFTER_CANCELLATION',
  PAYMENT_DEADLINE_DAY_BEFORE: 'PAYMENT_DEADLINE_DAY_BEFORE',
  PAYMENT_DEADLINE_SAME_DAY: 'PAYMENT_DEADLINE_SAME_DAY',
  ROOM_AUTO_CLOSED: 'ROOM_AUTO_CLOSED',
  ORGANIZER_PAYMENT_COMPLETED: 'ORGANIZER_PAYMENT_COMPLETED',
  ROOM_LOCKED: 'ROOM_LOCKED',
  TRANSFER_CONFIRMED: 'TRANSFER_CONFIRMED',
  SETTLEMENT_REQUEST_REMINDER: 'SETTLEMENT_REQUEST_REMINDER',
  PICKUP_SCHEDULE_CHANGED: 'PICKUP_SCHEDULE_CHANGED',
  PICKUP_DAY_BEFORE: 'PICKUP_DAY_BEFORE',
  PICKUP_SAME_DAY: 'PICKUP_SAME_DAY',
  RECEIVE_GUIDE: 'RECEIVE_GUIDE',
  STORE_REQUEST_RESULT: 'STORE_REQUEST_RESULT',
  WISH_DEADLINE_MINUS_3_DAYS: 'WISH_DEADLINE_MINUS_3_DAYS',
  WISH_DEADLINE_MINUS_1_DAY: 'WISH_DEADLINE_MINUS_1_DAY',
  WISH_TARGET_ACHIEVED: 'WISH_TARGET_ACHIEVED',
} as const;

/**
 * 알림 시나리오 식별자입니다.
1=PICKUP_SAME_DAY_MORNING
2=PICKUP_DAY_BEFORE_MORNING
3=PICKUP_NOT_COMPLETED_AFTER_CUTOFF
4=WISH_DEADLINE_MINUS_3_DAYS
5=WISH_DEADLINE_MINUS_1_DAY
6=WISH_TARGET_ACHIEVED_IMMEDIATE
7=APPLY_PAYMENT_SUCCESS_IMMEDIATE
8=APPLY_GROUPBUY_ACHIEVED_IMMEDIATE
9=APPLY_GROUPBUY_FAILED_IMMEDIATE
10=REQUEST_OPENED_IMMEDIATE
11=REQUEST_REJECTED_IMMEDIATE
12=REQUEST_NEW_PARTICIPANT_IMMEDIATE
13=REQUEST_TARGET_ACHIEVED_IMMEDIATE
14=REQUEST_DEADLINE_MINUS_3_DAYS
15=OWNER_PICKUP_SAME_DAY_MORNING
16=OWNER_PICKUP_DAY_BEFORE_MORNING
17=OWNER_GROUPBUY_ACHIEVED_IMMEDIATE
18=OWNER_GROUPBUY_FAILED_IMMEDIATE
19=OWNER_CLOSE_REQUEST_APPROVED_IMMEDIATE
20=OWNER_CLOSE_REQUEST_REJECTED_IMMEDIATE
21=OWNER_OPEN_REQUEST_APPROVED_IMMEDIATE
22=OWNER_OPEN_REQUEST_REJECTED_IMMEDIATE
23=OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE
24=OWNER_ORDER_CANCELLED_IMMEDIATE

 */
export type NotificationTriggerType = typeof NotificationTriggerType[keyof typeof NotificationTriggerType];


export const NotificationTriggerType = {
  PICKUP_SAME_DAY_MORNING: 'PICKUP_SAME_DAY_MORNING',
  PICKUP_DAY_BEFORE_MORNING: 'PICKUP_DAY_BEFORE_MORNING',
  PICKUP_NOT_COMPLETED_AFTER_CUTOFF: 'PICKUP_NOT_COMPLETED_AFTER_CUTOFF',
  WISH_DEADLINE_MINUS_3_DAYS: 'WISH_DEADLINE_MINUS_3_DAYS',
  WISH_DEADLINE_MINUS_1_DAY: 'WISH_DEADLINE_MINUS_1_DAY',
  WISH_TARGET_ACHIEVED_IMMEDIATE: 'WISH_TARGET_ACHIEVED_IMMEDIATE',
  APPLY_PAYMENT_SUCCESS_IMMEDIATE: 'APPLY_PAYMENT_SUCCESS_IMMEDIATE',
  APPLY_GROUPBUY_ACHIEVED_IMMEDIATE: 'APPLY_GROUPBUY_ACHIEVED_IMMEDIATE',
  APPLY_GROUPBUY_FAILED_IMMEDIATE: 'APPLY_GROUPBUY_FAILED_IMMEDIATE',
  REQUEST_OPENED_IMMEDIATE: 'REQUEST_OPENED_IMMEDIATE',
  REQUEST_REJECTED_IMMEDIATE: 'REQUEST_REJECTED_IMMEDIATE',
  REQUEST_NEW_PARTICIPANT_IMMEDIATE: 'REQUEST_NEW_PARTICIPANT_IMMEDIATE',
  REQUEST_TARGET_ACHIEVED_IMMEDIATE: 'REQUEST_TARGET_ACHIEVED_IMMEDIATE',
  REQUEST_DEADLINE_MINUS_3_DAYS: 'REQUEST_DEADLINE_MINUS_3_DAYS',
  OWNER_PICKUP_SAME_DAY_MORNING: 'OWNER_PICKUP_SAME_DAY_MORNING',
  OWNER_PICKUP_DAY_BEFORE_MORNING: 'OWNER_PICKUP_DAY_BEFORE_MORNING',
  OWNER_GROUPBUY_ACHIEVED_IMMEDIATE: 'OWNER_GROUPBUY_ACHIEVED_IMMEDIATE',
  OWNER_GROUPBUY_FAILED_IMMEDIATE: 'OWNER_GROUPBUY_FAILED_IMMEDIATE',
  OWNER_CLOSE_REQUEST_APPROVED_IMMEDIATE: 'OWNER_CLOSE_REQUEST_APPROVED_IMMEDIATE',
  OWNER_CLOSE_REQUEST_REJECTED_IMMEDIATE: 'OWNER_CLOSE_REQUEST_REJECTED_IMMEDIATE',
  OWNER_OPEN_REQUEST_APPROVED_IMMEDIATE: 'OWNER_OPEN_REQUEST_APPROVED_IMMEDIATE',
  OWNER_OPEN_REQUEST_REJECTED_IMMEDIATE: 'OWNER_OPEN_REQUEST_REJECTED_IMMEDIATE',
  OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE: 'OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE',
  OWNER_ORDER_CANCELLED_IMMEDIATE: 'OWNER_ORDER_CANCELLED_IMMEDIATE',
} as const;

export type NotificationSection = typeof NotificationSection[keyof typeof NotificationSection];


export const NotificationSection = {
  TODAY: 'TODAY',
  YESTERDAY: 'YESTERDAY',
  OLDER: 'OLDER',
} as const;

/**
 * 딥링크 파라미터. PICKUP_GUIDE는 participationId, GROUPBUY_DETAIL/MY_APPLYING은 groupBuyId, REQUEST_STATUS는 requestId를 사용합니다.
 */
export type NotificationItemResponseDeeplinkParams = {[key: string]: string};

export interface NotificationItemResponse {
  id: number;
  type: NotificationType;
  tab?: NotificationTab | null;
  scenario?: NotificationScenario | null;
  title: string;
  /** 알림 본문 요약 */
  body: string;
  isRead: boolean;
  occurredAt: string;
  /** @nullable */
  targetId?: number | null;
  deeplinkType: NotificationDeeplinkType;
  /** 알림 트리거 타입(1~24 시나리오 식별). 기존 데이터는 null일 수 있습니다. */
  triggerType?: NotificationTriggerType | null;
  /** 딥링크 파라미터. PICKUP_GUIDE는 participationId, GROUPBUY_DETAIL/MY_APPLYING은 groupBuyId, REQUEST_STATUS는 requestId를 사용합니다. */
  deeplinkParams: NotificationItemResponseDeeplinkParams;
  /** 인라인 액션이 없는 알림은 null */
  action?: NotificationAction | null;
  section: NotificationSection;
}

export interface NotificationListResponse {
  items: NotificationItemResponse[];
  /** @nullable */
  nextCursor?: string | null;
  hasNext: boolean;
}

export interface ApiResponseNotificationListResponse {
  success: boolean;
  data: NotificationListResponse;
  error: unknown | null;
}

export type ApiResponseNotificationUnreadCountResponseData = {
  count: number;
};

export interface ApiResponseNotificationUnreadCountResponse {
  success: boolean;
  data: ApiResponseNotificationUnreadCountResponseData;
  error: unknown | null;
}

export type ApiResponseMypageParticipationListDataItemParticipationStatus = typeof ApiResponseMypageParticipationListDataItemParticipationStatus[keyof typeof ApiResponseMypageParticipationListDataItemParticipationStatus];


export const ApiResponseMypageParticipationListDataItemParticipationStatus = {
  PENDING: 'PENDING',
  PAID_WAITING_GOAL: 'PAID_WAITING_GOAL',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
  REFUND_PENDING: 'REFUND_PENDING',
  REFUNDED: 'REFUNDED',
} as const;

export type ApiResponseMypageParticipationListDataItemAchievementStatus = typeof ApiResponseMypageParticipationListDataItemAchievementStatus[keyof typeof ApiResponseMypageParticipationListDataItemAchievementStatus];


export const ApiResponseMypageParticipationListDataItemAchievementStatus = {
  BEFORE_ACHIEVED: 'BEFORE_ACHIEVED',
  ACHIEVED: 'ACHIEVED',
} as const;

/**
 * 픽업/참여 상태 조합 기반 화면 표시 상태
 */
export type ApiResponseMypageParticipationListDataItemDisplayStatus = typeof ApiResponseMypageParticipationListDataItemDisplayStatus[keyof typeof ApiResponseMypageParticipationListDataItemDisplayStatus];


export const ApiResponseMypageParticipationListDataItemDisplayStatus = {
  PICKED_UP: 'PICKED_UP',
  PAID_WAITING_GOAL: 'PAID_WAITING_GOAL',
  CONFIRMED: 'CONFIRMED',
  REFUND_PENDING: 'REFUND_PENDING',
  REFUNDED: 'REFUNDED',
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED',
} as const;

export type ApiResponseMypageParticipationListDataItemPickupStatus = typeof ApiResponseMypageParticipationListDataItemPickupStatus[keyof typeof ApiResponseMypageParticipationListDataItemPickupStatus];


export const ApiResponseMypageParticipationListDataItemPickupStatus = {
  NOT_READY: 'NOT_READY',
  READY: 'READY',
  PICKED_UP: 'PICKED_UP',
  NO_SHOW: 'NO_SHOW',
} as const;

export type ApiResponseMypageParticipationListDataItemQrAvailability = typeof ApiResponseMypageParticipationListDataItemQrAvailability[keyof typeof ApiResponseMypageParticipationListDataItemQrAvailability];


export const ApiResponseMypageParticipationListDataItemQrAvailability = {
  UNAVAILABLE: 'UNAVAILABLE',
  LOCKED: 'LOCKED',
  AVAILABLE: 'AVAILABLE',
  PICKED_UP: 'PICKED_UP',
} as const;

export type ApiResponseMypageParticipationListDataItem = {
  participationId: number;
  groupBuyId: number;
  /**
     * 카드 상품 이미지 URL
     * @nullable
     */
  thumbnailUrl: string | null;
  productName: string;
  participationStatus: ApiResponseMypageParticipationListDataItemParticipationStatus;
  /**
     * 현재 수량 기준 달성률
     * @minimum 0
     * @maximum 100
     */
  achievementRate: number;
  achievementStatus: ApiResponseMypageParticipationListDataItemAchievementStatus;
  /** 픽업/참여 상태 조합 기반 화면 표시 상태 */
  displayStatus: ApiResponseMypageParticipationListDataItemDisplayStatus;
  storeName: string;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  pickupLocation: string;
  paymentAmount: number;
  /**
     * 주문 상세 결제 날짜
     * @nullable
     */
  paidAt: string | null;
  /**
     * 결제 내역 결제 수단
     * @nullable
     */
  paymentMethod: string | null;
  quantity: number;
  pickupStatus: ApiResponseMypageParticipationListDataItemPickupStatus;
  /** 공구 마감일까지 남은 일수 */
  dDay: number;
  /** PAID_WAITING_GOAL 참여이고 APPROVED 결제 주문이 있으면 true */
  canCancel: boolean;
  /** 참여 확정 후 픽업 미완료이면 /api/v1/participations/{participationId}/pickup 호출 가능 */
  canViewPickup: boolean;
  /** 참여 확정 후 픽업 미완료이면 /api/v1/participations/{participationId}/qr 호출 가능. 픽업일 전에는 QR API가 LOCKED를 반환 */
  canViewQr: boolean;
  qrAvailability: ApiResponseMypageParticipationListDataItemQrAvailability;
};

export interface ApiResponseMypageParticipationList {
  success: boolean;
  data: ApiResponseMypageParticipationListDataItem[];
  error: unknown | null;
}

export type ApiResponseMypageGroupBuyRequestListDataItemStatus = typeof ApiResponseMypageGroupBuyRequestListDataItemStatus[keyof typeof ApiResponseMypageGroupBuyRequestListDataItemStatus];


export const ApiResponseMypageGroupBuyRequestListDataItemStatus = {
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type ApiResponseMypageGroupBuyRequestListDataItem = {
  productName: string;
  status: ApiResponseMypageGroupBuyRequestListDataItemStatus;
  storeName: string;
  requestId: number;
};

export interface ApiResponseMypageGroupBuyRequestList {
  success: boolean;
  data: ApiResponseMypageGroupBuyRequestListDataItem[];
  error: unknown | null;
}

export type ApiResponseParticipationPageDataContentItemAchievementStatus = typeof ApiResponseParticipationPageDataContentItemAchievementStatus[keyof typeof ApiResponseParticipationPageDataContentItemAchievementStatus];


export const ApiResponseParticipationPageDataContentItemAchievementStatus = {
  BEFORE_ACHIEVED: 'BEFORE_ACHIEVED',
  ACHIEVED: 'ACHIEVED',
} as const;

export type ApiResponseParticipationPageDataContentItem = {
  participationId: number;
  productName: string;
  storeName: string;
  /** @nullable */
  pickupDate: string | null;
  /** @nullable */
  pickupTimeStart: string | null;
  /** @nullable */
  pickupTimeEnd: string | null;
  paymentAmount: number;
  quantity: number;
  achievementRate: number;
  achievementStatus: ApiResponseParticipationPageDataContentItemAchievementStatus;
  dDay: number;
  groupBuyId: number;
  canCancel: boolean;
  canViewPickup: boolean;
  canViewQr: boolean;
};

export type ApiResponseParticipationPageData = {
  content: ApiResponseParticipationPageDataContentItem[];
  totalElements: number;
  totalPages: number;
};

export interface ApiResponseParticipationPage {
  success: boolean;
  data: ApiResponseParticipationPageData;
  error: unknown | null;
}

export type ApiResponseInProgressParticipationPageDataContentItem = {
  participationId: number;
  groupBuyId: number;
  productName: string;
  storeName: string;
  pickupAt: string;
  paidAmount: number;
  quantity: number;
  /** 0~100 정수 퍼센트 */
  achievementRate: number;
  /** 마감일까지 남은 일수 */
  dDay: number;
  participatedAt: string;
};

export type ApiResponseInProgressParticipationPageData = {
  content: ApiResponseInProgressParticipationPageDataContentItem[];
  totalElements: number;
  totalPages: number;
};

export interface ApiResponseInProgressParticipationPage {
  success: boolean;
  data: ApiResponseInProgressParticipationPageData;
  error: unknown | null;
}

export type ApiResponsePickupWaitingParticipationPageDataContentItem = {
  participationId: number;
  groupBuyId: number;
  productName: string;
  storeName: string;
  pickupAt: string;
  paidAmount: number;
  quantity: number;
  /** 마감 공구 여부 */
  isClosed: boolean;
  participatedAt: string;
};

export type ApiResponsePickupWaitingParticipationPageData = {
  content: ApiResponsePickupWaitingParticipationPageDataContentItem[];
  totalElements: number;
  totalPages: number;
};

export interface ApiResponsePickupWaitingParticipationPage {
  success: boolean;
  data: ApiResponsePickupWaitingParticipationPageData;
  error: unknown | null;
}

export type ApiResponseTabCountsData = {
  /** 진행 중 */
  inProgressCount: number;
  /** 픽업 대기 */
  pickupWaitingCount: number;
  /** 픽업 완료 */
  pickupCompletedCount: number;
  /** 환불/취소 */
  cancelledOrRefundedCount: number;
  /** 개설 요청 내역 */
  requestCount: number;
};

export interface ApiResponseTabCounts {
  success: boolean;
  data: ApiResponseTabCountsData;
  error: unknown | null;
}

export type ApiResponseOwnerSummaryData = {
  pickupWaitingCount: number;
  pickupCompletedCount: number;
  activeGroupBuyCount: number;
  /** @nullable */
  nextPickupTime: string | null;
};

export interface ApiResponseOwnerSummary {
  success: boolean;
  data: ApiResponseOwnerSummaryData;
  error: unknown | null;
}

export type ApiResponsePickupScheduleListDataItem = {
  timeSlot: string;
  totalReservationCount: number;
  waitingCount: number;
  completedCount: number;
};

export interface ApiResponsePickupScheduleList {
  success: boolean;
  data: ApiResponsePickupScheduleListDataItem[];
  error: unknown | null;
}

export type ApiResponseOwnerGroupBuyListDataItemStatus = typeof ApiResponseOwnerGroupBuyListDataItemStatus[keyof typeof ApiResponseOwnerGroupBuyListDataItemStatus];


export const ApiResponseOwnerGroupBuyListDataItemStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  ACHIEVED: 'ACHIEVED',
  FAILED: 'FAILED',
} as const;

export type ApiResponseOwnerGroupBuyListDataItem = {
  groupBuyId: number;
  productName: string;
  achievementRate: number;
  currentQuantity: number;
  targetQuantity: number;
  /** 공구가 */
  price: number;
  deadline: string;
  status: ApiResponseOwnerGroupBuyListDataItemStatus;
};

export interface ApiResponseOwnerGroupBuyList {
  success: boolean;
  data: ApiResponseOwnerGroupBuyListDataItem[];
  error: unknown | null;
}

export type ApiResponseOwnerGroupBuySummaryData = {
  /** 진행 중 공구 건수 */
  ongoingCount: number;
  /** 달성 완료 공구 건수 */
  achievedCount: number;
  /** 오늘 픽업 예정 인원 수 */
  todayPickupUserCount: number;
  /** 정산 예정 금액 */
  settlementExpectedAmount: number;
  /** 공구 요약 데이터 비어있는지 여부 */
  isEmpty: boolean;
};

export interface ApiResponseOwnerGroupBuySummary {
  success: boolean;
  data: ApiResponseOwnerGroupBuySummaryData;
  error: unknown | null;
}

export type OwnerGroupBuyManageListItemStatus = typeof OwnerGroupBuyManageListItemStatus[keyof typeof OwnerGroupBuyManageListItemStatus];


export const OwnerGroupBuyManageListItemStatus = {
  ALL: 'ALL',
  IN_PROGRESS: 'IN_PROGRESS',
  ACHIEVED: 'ACHIEVED',
  ENDED: 'ENDED',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
} as const;

export interface OwnerGroupBuyManageListItem {
  /**
     * 실제 공구 항목일 때 사용하는 공구 ID. PENDING_APPROVAL 항목에서는 null
     * @nullable
     */
  groupBuyId?: number | null;
  /**
     * 승인대기(PENDING_APPROVAL) 항목일 때 사용하는 공구 개설 요청 ID. 실제 공구 항목에서는 null
     * @nullable
     */
  requestId?: number | null;
  productName: string;
  price: number;
  pickupDate: string;
  /** @nullable */
  deadlineDday?: number | null;
  /** @nullable */
  achievementRate?: number | null;
  /** @nullable */
  currentQuantity?: number | null;
  /** @nullable */
  targetQuantity?: number | null;
  status: OwnerGroupBuyManageListItemStatus;
}

export interface ApiResponseOwnerGroupBuyManageList {
  success: boolean;
  data: OwnerGroupBuyManageListItem[];
  error: unknown | null;
}

export type OwnerGroupBuyManageDetailStatus = typeof OwnerGroupBuyManageDetailStatus[keyof typeof OwnerGroupBuyManageDetailStatus];


export const OwnerGroupBuyManageDetailStatus = {
  ALL: 'ALL',
  IN_PROGRESS: 'IN_PROGRESS',
  ACHIEVED: 'ACHIEVED',
  ENDED: 'ENDED',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
} as const;

export interface OwnerGroupBuyManageParticipantSummary {
  totalCount: number;
  completedCount: number;
  waitingCount: number;
}

export interface OwnerGroupBuyParticipantItem {
  name: string;
  phoneNumber: string;
  productName: string;
  quantity: number;
  paymentMethod: string;
  paymentStatus: string;
  pickupTime: string;
}

export interface OwnerGroupBuyManageDetail {
  groupBuyId: number;
  status: OwnerGroupBuyManageDetailStatus;
  recruitmentStartDate: string;
  recruitmentEndDate: string;
  participantSummary: OwnerGroupBuyManageParticipantSummary;
  participants: OwnerGroupBuyParticipantItem[];
}

export interface ApiResponseOwnerGroupBuyManageDetail {
  success: boolean;
  data: OwnerGroupBuyManageDetail;
  error: unknown | null;
}

export interface OwnerGroupBuyExtensionRequest {
  /** 연장 희망 마감일시 (기존 마감일 이후) */
  extendedDeadline: string;
}

export type OwnerGroupBuyCloseReasonType = typeof OwnerGroupBuyCloseReasonType[keyof typeof OwnerGroupBuyCloseReasonType];


export const OwnerGroupBuyCloseReasonType = {
  SOLD_OUT: 'SOLD_OUT',
  STORE_CONDITION: 'STORE_CONDITION',
  OTHER: 'OTHER',
} as const;

/**
 * 사장님 공구 마감 요청 검토 상태
 */
export type GroupBuyCloseRequestReviewStatus = typeof GroupBuyCloseRequestReviewStatus[keyof typeof GroupBuyCloseRequestReviewStatus];


export const GroupBuyCloseRequestReviewStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export interface OwnerGroupBuyCloseRequest {
  reason: OwnerGroupBuyCloseReasonType;
  /**
     * reason이 OTHER일 때 필수
     * @maxLength 100
     * @nullable
     */
  reasonDetail?: string | null;
}

export interface AdminOwnerGroupBuyCloseRequestReject {
  /**
     * 운영자 반려 사유
     * @maxLength 200
     */
  rejectionReason: string;
}

/**
 * 처리 후 공구 상태
 */
export type AdminOwnerGroupBuyCloseRequestActionGroupBuyStatus = typeof AdminOwnerGroupBuyCloseRequestActionGroupBuyStatus[keyof typeof AdminOwnerGroupBuyCloseRequestActionGroupBuyStatus];


export const AdminOwnerGroupBuyCloseRequestActionGroupBuyStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  ACHIEVED: 'ACHIEVED',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CLOSED: 'CLOSED',
} as const;

export interface AdminOwnerGroupBuyCloseRequestAction {
  /** 마감 요청을 처리한 공구 ID */
  groupBuyId: number;
  reviewStatus: GroupBuyCloseRequestReviewStatus;
  /** 처리 후 공구 상태 */
  groupBuyStatus: AdminOwnerGroupBuyCloseRequestActionGroupBuyStatus;
}

export interface ApiResponseAdminOwnerGroupBuyCloseRequestAction {
  success: boolean;
  data: AdminOwnerGroupBuyCloseRequestAction;
  error: unknown | null;
}

export interface OwnerSettlementMonthlySummary {
  year: number;
  month: number;
  settlementExpectedAmount: number;
  grossRevenueAmount: number;
  refundFeeAmount: number;
}

export interface ApiResponseOwnerSettlementMonthlySummary {
  success: boolean;
  data: OwnerSettlementMonthlySummary;
  error: unknown | null;
}

export interface OwnerSettlementMonthChip {
  year: number;
  month: number;
  label: string;
}

export interface OwnerSettlementMonthChipList {
  chips: OwnerSettlementMonthChip[];
}

export interface ApiResponseOwnerSettlementMonthChipList {
  success: boolean;
  data: OwnerSettlementMonthChipList;
  error: unknown | null;
}

/**
 * 사장님 공구 정산 상태
 */
export type OwnerSettlementStatus = typeof OwnerSettlementStatus[keyof typeof OwnerSettlementStatus];


export const OwnerSettlementStatus = {
  SETTLEMENT_COMPLETED: 'SETTLEMENT_COMPLETED',
  SETTLEMENT_PENDING: 'SETTLEMENT_PENDING',
  REFUND_PROCESSING: 'REFUND_PROCESSING',
} as const;

export interface OwnerSettlementItem {
  groupBuyId: number;
  productName: string;
  participantCount: number;
  pickupDate: string;
  amount: number;
  settlementStatus: OwnerSettlementStatus;
}

export interface OwnerSettlementItemList {
  year: number;
  month: number;
  items: OwnerSettlementItem[];
}

export interface ApiResponseOwnerSettlementItemList {
  success: boolean;
  data: OwnerSettlementItemList;
  error: unknown | null;
}

export type OwnerRefundRequestListItemStatus = typeof OwnerRefundRequestListItemStatus[keyof typeof OwnerRefundRequestListItemStatus];


export const OwnerRefundRequestListItemStatus = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
} as const;

export interface OwnerRefundRequestListItem {
  participationId: number;
  groupBuyId: number;
  productName: string;
  paymentAmount: number;
  requesterName: string;
  requesterCode: string;
  refundReasonLabel: string;
  requestedDate: string;
  status: OwnerRefundRequestListItemStatus;
  exceeded24Hours: boolean;
}

export interface OwnerRefundRequestList {
  pendingCount: number;
  completedCount: number;
  hasPendingItems: boolean;
  items: OwnerRefundRequestListItem[];
}

export interface ApiResponseOwnerRefundRequestList {
  success: boolean;
  data: OwnerRefundRequestList;
  error: unknown | null;
}

export type OwnerRefundRequestDetailStatus = typeof OwnerRefundRequestDetailStatus[keyof typeof OwnerRefundRequestDetailStatus];


export const OwnerRefundRequestDetailStatus = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
} as const;

export interface OwnerRefundRequestDetail {
  participationId: number;
  groupBuyId: number;
  productName: string;
  requesterName: string;
  requestedDate: string;
  paymentAmount: number;
  penaltyAmount: number;
  refundExpectedAmount: number;
  /** @nullable */
  refundReasonDetail?: string | null;
  status: OwnerRefundRequestDetailStatus;
}

export interface ApiResponseOwnerRefundRequestDetail {
  success: boolean;
  data: OwnerRefundRequestDetail;
  error: unknown | null;
}

export type OwnerRefundReviewActionType = typeof OwnerRefundReviewActionType[keyof typeof OwnerRefundReviewActionType];


export const OwnerRefundReviewActionType = {
  APPROVE: 'APPROVE',
  DISPUTE: 'DISPUTE',
} as const;

export interface OwnerRefundReviewSubmitRequest {
  action: OwnerRefundReviewActionType;
  /**
     * action이 DISPUTE일 때 입력
     * @maxLength 500
     * @nullable
     */
  disputeReason?: string | null;
}

export interface OwnerRefundReviewSubmitResponse {
  participationId: number;
  processed: boolean;
}

export interface ApiResponseOwnerRefundReviewSubmit {
  success: boolean;
  data: OwnerRefundReviewSubmitResponse;
  error: unknown | null;
}

export interface OwnerGroupBuyRequestCreate {
  /** 요청자가 소속된 매장 ID */
  storeId: number;
  /**
     * 공구명
     * @maxLength 30
     */
  productName: string;
  /**
     * 상품 설명
     * @maxLength 30
     */
  productDescription: string;
  /** 희망 모집 마감일시. 현재 시각 기준 최소 7일 이후여야 한다. */
  deadline: string;
  /**
     * 상품 정가
     * @minimum 1
     * @nullable
     */
  originalPrice?: number | null;
  /**
     * 공구가
     * @minimum 1
     */
  price: number;
  /**
     * 목표 수량
     * @minimum 1
     */
  targetQuantity: number;
  /**
     * 최대 수량. 목표 수량 이상이어야 한다.
     * @minimum 1
     */
  maxQuantity: number;
  /**
     * 1인 구매 제한 수량
     * @minimum 1
     * @nullable
     */
  perUserLimit?: number | null;
  /**
     * 상품 이미지 S3 key 목록. 첫 번째 key를 대표 이미지로 사용한다.
     * @minItems 1
     * @maxItems 5
     */
  imageUrls: string[];
  /** 픽업일. 공구 마감일 이후여야 한다. */
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  /** @maxLength 200 */
  pickupLocation: string;
  /**
     * @maxLength 20
     * @nullable
     */
  pickupContact?: string | null;
}

export type ApiResponseOwnerGroupBuyRequestCreatedDataStatus = typeof ApiResponseOwnerGroupBuyRequestCreatedDataStatus[keyof typeof ApiResponseOwnerGroupBuyRequestCreatedDataStatus];


export const ApiResponseOwnerGroupBuyRequestCreatedDataStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export type ApiResponseOwnerGroupBuyRequestCreatedData = {
  requestId: number;
  status: ApiResponseOwnerGroupBuyRequestCreatedDataStatus;
};

export interface ApiResponseOwnerGroupBuyRequestCreated {
  success: boolean;
  data: ApiResponseOwnerGroupBuyRequestCreatedData;
  error: unknown | null;
}

export type ApiResponseOwnerGroupBuyRequestListDataContentItemStatus = typeof ApiResponseOwnerGroupBuyRequestListDataContentItemStatus[keyof typeof ApiResponseOwnerGroupBuyRequestListDataContentItemStatus];


export const ApiResponseOwnerGroupBuyRequestListDataContentItemStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export type ApiResponseOwnerGroupBuyRequestListDataContentItem = {
  requestId: number;
  productName: string;
  storeName: string;
  /** @nullable */
  originalPrice?: number | null;
  price: number;
  targetQuantity: number;
  pickupDate: string;
  /** @nullable */
  requestedAt?: string | null;
  status: ApiResponseOwnerGroupBuyRequestListDataContentItemStatus;
  /** @nullable */
  rejectionReason?: string | null;
  /** @nullable */
  approvedGroupBuyId?: number | null;
};

export type ApiResponseOwnerGroupBuyRequestListData = {
  content: ApiResponseOwnerGroupBuyRequestListDataContentItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseOwnerGroupBuyRequestList {
  success: boolean;
  data: ApiResponseOwnerGroupBuyRequestListData;
  error: unknown | null;
}

export type ApiResponseOwnerGroupBuyRequestDetailDataStatus = typeof ApiResponseOwnerGroupBuyRequestDetailDataStatus[keyof typeof ApiResponseOwnerGroupBuyRequestDetailDataStatus];


export const ApiResponseOwnerGroupBuyRequestDetailDataStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export type ApiResponseOwnerGroupBuyRequestDetailData = {
  requestId: number;
  storeId: number;
  storeName: string;
  productName: string;
  productDescription: string;
  /** @nullable */
  originalPrice?: number | null;
  price: number;
  targetQuantity: number;
  maxQuantity: number;
  /** @nullable */
  perUserLimit?: number | null;
  thumbnailUrl: string;
  imageUrls: string[];
  /** KST 기준 모집 마감 일시. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss` */
  deadline: string;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  pickupLocation: string;
  /** @nullable */
  pickupContact?: string | null;
  status: ApiResponseOwnerGroupBuyRequestDetailDataStatus;
  /** @nullable */
  rejectionReason?: string | null;
  /** @nullable */
  approvedGroupBuyId?: number | null;
  /**
     * UTC 기준 검토 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  reviewedAt?: string | null;
  /**
     * UTC 기준 요청 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  requestedAt?: string | null;
};

export interface ApiResponseOwnerGroupBuyRequestDetail {
  success: boolean;
  data: ApiResponseOwnerGroupBuyRequestDetailData;
  error: unknown | null;
}

export type ApiResponseReservationPageDataContentItemStatus = typeof ApiResponseReservationPageDataContentItemStatus[keyof typeof ApiResponseReservationPageDataContentItemStatus];


export const ApiResponseReservationPageDataContentItemStatus = {
  WAITING: 'WAITING',
  COMPLETED: 'COMPLETED',
} as const;

export type ApiResponseReservationPageDataContentItem = {
  participationId: number;
  userName: string;
  productName: string;
  quantity: number;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  status: ApiResponseReservationPageDataContentItemStatus;
};

export type ApiResponseReservationPageData = {
  content: ApiResponseReservationPageDataContentItem[];
  waitingCount: number;
  completedCount: number;
  totalElements: number;
  totalPages: number;
};

export interface ApiResponseReservationPage {
  success: boolean;
  data: ApiResponseReservationPageData;
  error: unknown | null;
}

export type ApiResponseAdminDashboardSummaryData = {
  /** 검토 대기 환불 총 금액. 현재는 REFUND_PENDING 참여의 결제 주문 총액 기준 */
  pendingRefundAmount: number;
  /** 전일 대비 검토 대기 환불 금액 증감률(%) */
  pendingRefundAmountChangeRate: number;
  /** 검토 대기 환불 건수. REFUND_PENDING 상태 중 사장님 환불 검토 상태가 PENDING 또는 null인 건수 */
  reviewPendingRefundCount: number;
  /** 개설승인 대기 건수 */
  pendingApprovalCount: number;
  /** 개설승인 대기 요청의 평균 검토 시간(분) */
  averageReviewMinutes: number;
  /** 전일 대비 개설승인 대기 요청 생성 건수 증감률(%) */
  pendingApprovalChangeRate: number;
  /** 달성된 공구 중 발주 확정 대기 건수 */
  unconfirmedOrderCount: number;
  /** 달성 후 48시간을 초과한 발주 확정 대기 건수 */
  unconfirmedOrderOver48hCount: number;
  /** 오늘 환불 처리 완료 건수 */
  todayCompletedRefundCount: number;
  /** 오늘 개설 승인/반려 처리 완료 건수 */
  todayCompletedApprovalCount: number;
  /** 48시간 초과 발주 미확정 경고 노출 여부 */
  hasOrderOver48h: boolean;
};

export interface ApiResponseAdminDashboardSummary {
  success: boolean;
  data: ApiResponseAdminDashboardSummaryData;
  error: unknown | null;
}

export interface AdminDashboardUnconfirmedOrderItem {
  /** 발주 관리 식별자. 현재는 groupBuyId와 동일 */
  orderId: number;
  groupBuyId: number;
  productName: string;
  storeName: string;
  /**
     * 공구 달성 일시
     * @nullable
     */
  achievedAt?: string | null;
  /** 최종 참여 수량 */
  finalQuantity: number;
  /** 해당 공구의 환불 대기 건수 */
  pendingRefundCount: number;
  pickupDate: string;
  /** 달성 후 경과 시간 */
  elapsedHours: number;
  /** 달성 후 48시간 초과 여부 */
  overdue: boolean;
  /** 목표 수량 대비 달성률(%) */
  progressRate: number;
  /** 사장님 연락 완료 여부 */
  ownerContacted: boolean;
  /** @nullable */
  ownerContactedAt?: string | null;
}

export type ApiResponseAdminDashboardUnconfirmedOrdersData = {
  /** 달성된 공구 중 발주 확정 대기 건수 */
  totalUnconfirmedCount: number;
  /** 달성 후 48시간을 초과한 발주 확정 대기 건수 */
  overdueCount: number;
  /** 48시간 초과 발주 미확정 경고 노출 여부 */
  hasOverdue: boolean;
  content: AdminDashboardUnconfirmedOrderItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseAdminDashboardUnconfirmedOrders {
  success: boolean;
  data: ApiResponseAdminDashboardUnconfirmedOrdersData;
  error: unknown | null;
}

/**
 * 환불 케이스
 */
export type AdminDashboardUrgentRefundItemCaseFilter = typeof AdminDashboardUrgentRefundItemCaseFilter[keyof typeof AdminDashboardUrgentRefundItemCaseFilter];


export const AdminDashboardUrgentRefundItemCaseFilter = {
  ALL: 'ALL',
  PRE_ACHIEVEMENT_FREE_CANCEL: 'PRE_ACHIEVEMENT_FREE_CANCEL',
  POST_ACHIEVEMENT_CANCEL: 'POST_ACHIEVEMENT_CANCEL',
  PICKUP_PERIOD_NO_SHOW: 'PICKUP_PERIOD_NO_SHOW',
  OWNER_FAULT_CANCEL: 'OWNER_FAULT_CANCEL',
  TARGET_NOT_MET: 'TARGET_NOT_MET',
  DISPUTE_OR_DROPOUT_REFUND: 'DISPUTE_OR_DROPOUT_REFUND',
} as const;

export interface AdminDashboardUrgentRefundItem {
  /** 환불 요청 ID. 현재는 participationId와 동일 */
  requestId: number;
  /** 환불 케이스 */
  caseFilter: AdminDashboardUrgentRefundItemCaseFilter;
  consumerName: string;
  groupBuyName: string;
  /** 승인 전에는 환불 가능 예상 금액, 승인 후에는 승인 환불 금액 */
  refundAmount: number;
  /** 환불 요청 일시 */
  requestedAt: string;
  /** 요청 후 경과 시간(시간) */
  slaElapsedHours: number;
}

export type ApiResponseAdminDashboardUrgentRefundsData = {
  /** 요청 후 1시간을 초과한 환불 요청 건수 */
  totalUrgentCount: number;
  /** 긴급 환불 요청 존재 여부 */
  hasUrgentRefunds: boolean;
  content: AdminDashboardUrgentRefundItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseAdminDashboardUrgentRefunds {
  success: boolean;
  data: ApiResponseAdminDashboardUrgentRefundsData;
  error: unknown | null;
}

export type AdminOrderListItemOrderStatus = typeof AdminOrderListItemOrderStatus[keyof typeof AdminOrderListItemOrderStatus];


export const AdminOrderListItemOrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export interface AdminOrderListItem {
  /** 발주 관리 식별자. 현재는 groupBuyId와 동일 */
  orderId: number;
  groupBuyId: number;
  productName: string;
  storeName: string;
  /**
     * 공구 달성 일시
     * @nullable
     */
  achievedAt?: string | null;
  /** 최종 참여 수량 */
  finalQuantity: number;
  /** 해당 공구의 환불 대기 건수 */
  pendingRefundCount: number;
  pickupDate: string;
  /** 달성 후 경과 시간 */
  elapsedHours: number;
  /** 목표 수량 대비 달성률(%) */
  progressRate: number;
  orderStatus: AdminOrderListItemOrderStatus;
  /** @nullable */
  ownerContactedAt?: string | null;
  /** @nullable */
  orderConfirmedAt?: string | null;
  /** 발주 확정/연락 등 운영 작업 가능 여부 */
  actionable: boolean;
}

export type ApiResponseAdminOrderPageData = {
  content: AdminOrderListItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseAdminOrderPage {
  success: boolean;
  data: ApiResponseAdminOrderPageData;
  error: unknown | null;
}

export type AdminOrderDetailOrderStatus = typeof AdminOrderDetailOrderStatus[keyof typeof AdminOrderDetailOrderStatus];


export const AdminOrderDetailOrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export type AdminOrderNotificationHistoryTriggerType = typeof AdminOrderNotificationHistoryTriggerType[keyof typeof AdminOrderNotificationHistoryTriggerType];


export const AdminOrderNotificationHistoryTriggerType = {
  OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE: 'OWNER_ORDER_CONFIRM_REQUIRED_IMMEDIATE',
  OWNER_ORDER_CANCELLED_IMMEDIATE: 'OWNER_ORDER_CANCELLED_IMMEDIATE',
} as const;

export type AdminOrderNotificationHistoryStatus = typeof AdminOrderNotificationHistoryStatus[keyof typeof AdminOrderNotificationHistoryStatus];


export const AdminOrderNotificationHistoryStatus = {
  PENDING: 'PENDING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
} as const;

export interface AdminOrderNotificationHistory {
  historyId: number;
  triggerType: AdminOrderNotificationHistoryTriggerType;
  scheduleKey: string;
  status: AdminOrderNotificationHistoryStatus;
  retryCount: number;
  /** @nullable */
  processedAt?: string | null;
  /** @nullable */
  lastError?: string | null;
}

export interface AdminOrderDetail {
  /** 발주 관리 식별자. 현재는 groupBuyId와 동일 */
  orderId: number;
  groupBuyId: number;
  productName: string;
  productDescription: string;
  storeName: string;
  storeAddress: string;
  /** @nullable */
  storePhoneNumber?: string | null;
  /**
     * 공구 달성 일시
     * @nullable
     */
  achievedAt?: string | null;
  /** 최종 참여 수량 */
  finalQuantity: number;
  /** 목표 수량 */
  targetQuantity: number;
  /** 해당 공구의 환불 대기 건수 */
  pendingRefundCount: number;
  /** 환불 처리 중인 건이 있어 운영자 안내문구 노출이 필요한지 여부 */
  pendingRefundNoticeRequired: boolean;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  pickupLocation: string;
  /** @nullable */
  pickupContact?: string | null;
  /** 달성 후 경과 시간 */
  elapsedHours: number;
  /** 목표 수량 대비 달성률(%) */
  progressRate: number;
  orderStatus: AdminOrderDetailOrderStatus;
  /** @nullable */
  ownerContactedAt?: string | null;
  /** @nullable */
  orderConfirmedAt?: string | null;
  /** @nullable */
  orderCancelledAt?: string | null;
  /** 발주 확정/연락 등 운영 작업 가능 여부 */
  actionable: boolean;
  /** 발주 확정 요청 및 발주 취소 사장님 알림 발송 이력 */
  notificationHistories: AdminOrderNotificationHistory[];
}

export interface ApiResponseAdminOrderDetail {
  success: boolean;
  data: AdminOrderDetail;
  error: unknown | null;
}

/**
 * 티켓 유형
 */
export type AdminCsTicketListItemType = typeof AdminCsTicketListItemType[keyof typeof AdminCsTicketListItemType];


export const AdminCsTicketListItemType = {
  REFUND: 'REFUND',
  ORDER: 'ORDER',
  PICKUP: 'PICKUP',
  ACCOUNT: 'ACCOUNT',
  ETC: 'ETC',
} as const;

export type AdminCsTicketListItemPriority = typeof AdminCsTicketListItemPriority[keyof typeof AdminCsTicketListItemPriority];


export const AdminCsTicketListItemPriority = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  URGENT: 'URGENT',
} as const;

export type AdminCsTicketListItemStatus = typeof AdminCsTicketListItemStatus[keyof typeof AdminCsTicketListItemStatus];


export const AdminCsTicketListItemStatus = {
  RECEIVED: 'RECEIVED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
} as const;

export interface AdminCsTicketListItem {
  ticketId: number;
  /** 티켓 유형 */
  type: AdminCsTicketListItemType;
  title: string;
  /** @nullable */
  consumerId?: number | null;
  /** @nullable */
  consumerName?: string | null;
  /** @nullable */
  groupBuyId?: number | null;
  /** @nullable */
  groupBuyName?: string | null;
  priority: AdminCsTicketListItemPriority;
  /** @nullable */
  assigneeName?: string | null;
  /** @nullable */
  createdAt?: string | null;
  /** 티켓 생성 후 경과 시간 */
  slaHours: number;
  status: AdminCsTicketListItemStatus;
  /** 운영 처리 가능 여부 */
  actionable: boolean;
}

export type ApiResponseAdminCsTicketPageData = {
  content: AdminCsTicketListItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseAdminCsTicketPage {
  success: boolean;
  data: ApiResponseAdminCsTicketPageData;
  error: unknown | null;
}

export type AdminCsTicketDetailType = typeof AdminCsTicketDetailType[keyof typeof AdminCsTicketDetailType];


export const AdminCsTicketDetailType = {
  REFUND: 'REFUND',
  ORDER: 'ORDER',
  PICKUP: 'PICKUP',
  ACCOUNT: 'ACCOUNT',
  ETC: 'ETC',
} as const;

export type AdminCsTicketDetailPriority = typeof AdminCsTicketDetailPriority[keyof typeof AdminCsTicketDetailPriority];


export const AdminCsTicketDetailPriority = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  URGENT: 'URGENT',
} as const;

export type AdminCsTicketDetailStatus = typeof AdminCsTicketDetailStatus[keyof typeof AdminCsTicketDetailStatus];


export const AdminCsTicketDetailStatus = {
  RECEIVED: 'RECEIVED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
} as const;

export interface AdminCsTicketUser {
  /** @nullable */
  userId?: number | null;
  /** @nullable */
  nickname?: string | null;
  /** @nullable */
  email?: string | null;
  /** @nullable */
  phoneNumber?: string | null;
}

export interface AdminCsTicketOwner {
  storeId: number;
  storeName: string;
  /** @nullable */
  storePhoneNumber?: string | null;
}

export interface AdminCsTicketGroupBuy {
  groupBuyId: number;
  productName: string;
  storeName: string;
}

export interface AdminCsTicketDetail {
  ticketId: number;
  type: AdminCsTicketDetailType;
  title: string;
  description: string;
  priority: AdminCsTicketDetailPriority;
  status: AdminCsTicketDetailStatus;
  /** @nullable */
  createdAt?: string | null;
  /** @nullable */
  updatedAt?: string | null;
  /** 티켓 생성 후 경과 시간 */
  slaHours: number;
  consumer?: AdminCsTicketUser | null;
  owner?: AdminCsTicketOwner | null;
  groupBuy?: AdminCsTicketGroupBuy | null;
  /** @nullable */
  refundParticipationId?: number | null;
  /** @nullable */
  assigneeName?: string | null;
  /** @nullable */
  processingMemo?: string | null;
  /** @nullable */
  resolvedAt?: string | null;
  /** 운영 처리 가능 여부 */
  actionable: boolean;
}

export interface ApiResponseAdminCsTicketDetail {
  success: boolean;
  data: AdminCsTicketDetail;
  error: unknown | null;
}

/**
 * @nullable
 */
export type AdminCsTicketUpdateRequestStatus = typeof AdminCsTicketUpdateRequestStatus[keyof typeof AdminCsTicketUpdateRequestStatus] | null;


export const AdminCsTicketUpdateRequestStatus = {
  RECEIVED: 'RECEIVED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
} as const;

export interface AdminCsTicketUpdateRequest {
  /** @nullable */
  status?: AdminCsTicketUpdateRequestStatus;
  /**
     * @maxLength 50
     * @nullable
     */
  assigneeName?: string | null;
  /**
     * @maxLength 1000
     * @nullable
     */
  processingMemo?: string | null;
}

export type ApiResponseAdminRequestPageDataContentItemStatus = typeof ApiResponseAdminRequestPageDataContentItemStatus[keyof typeof ApiResponseAdminRequestPageDataContentItemStatus];


export const ApiResponseAdminRequestPageDataContentItemStatus = {
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type ApiResponseAdminRequestPageDataContentItem = {
  requestId: number;
  storeName: string;
  productName: string;
  status: ApiResponseAdminRequestPageDataContentItemStatus;
  requesterId: number;
  /** @nullable */
  requesterName?: string | null;
  /**
     * 승인 후 생성된 공구 정가. 승인 전 요청은 null
     * @nullable
     */
  originalPrice?: number | null;
  /**
     * 승인 후 생성된 공구가. 승인 전 요청은 null
     * @nullable
     */
  price?: number | null;
  /**
     * 요청 생성 후 경과한 검토 시간(분)
     * @nullable
     */
  reviewElapsedMinutes?: number | null;
  /** 운영자가 승인/반려 등 후속 작업을 할 수 있는 상태 여부 */
  actionable: boolean;
  /** @nullable */
  createdAt: string | null;
};

export type ApiResponseAdminRequestPageData = {
  content: ApiResponseAdminRequestPageDataContentItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseAdminRequestPage {
  success: boolean;
  data: ApiResponseAdminRequestPageData;
  error: unknown | null;
}

/**
 * @nullable
 */
export type ApiResponseAdminRequestDetailDataRequesterProvider = typeof ApiResponseAdminRequestDetailDataRequesterProvider[keyof typeof ApiResponseAdminRequestDetailDataRequesterProvider] | null;


export const ApiResponseAdminRequestDetailDataRequesterProvider = {
  KAKAO: 'KAKAO',
  EMAIL: 'EMAIL',
} as const;

export type ApiResponseAdminRequestDetailDataRequester = {
  userId: number;
  /** @nullable */
  nickname?: string | null;
  /** @nullable */
  phoneNumber?: string | null;
  /** @nullable */
  email?: string | null;
  /** @nullable */
  provider?: ApiResponseAdminRequestDetailDataRequesterProvider;
};

export type ApiResponseAdminRequestDetailDataStatus = typeof ApiResponseAdminRequestDetailDataStatus[keyof typeof ApiResponseAdminRequestDetailDataStatus];


export const ApiResponseAdminRequestDetailDataStatus = {
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type ApiResponseAdminRequestDetailDataStatusHistoryItemStatus = typeof ApiResponseAdminRequestDetailDataStatusHistoryItemStatus[keyof typeof ApiResponseAdminRequestDetailDataStatusHistoryItemStatus];


export const ApiResponseAdminRequestDetailDataStatusHistoryItemStatus = {
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type ApiResponseAdminRequestDetailDataStatusHistoryItem = {
  status: ApiResponseAdminRequestDetailDataStatusHistoryItemStatus;
  changedAt: string;
};

export type ApiResponseAdminRequestDetailData = {
  requestId: number;
  requester: ApiResponseAdminRequestDetailDataRequester;
  storeName: string;
  /** @nullable */
  storeAddress?: string | null;
  /** @nullable */
  placeId?: string | null;
  /** @nullable */
  roadAddress?: string | null;
  /** @nullable */
  lotAddress?: string | null;
  /** @nullable */
  latitude?: number | null;
  /** @nullable */
  longitude?: number | null;
  productName: string;
  /** @nullable */
  additionalNote?: string | null;
  status: ApiResponseAdminRequestDetailDataStatus;
  /** @nullable */
  rejectionReason?: string | null;
  /** @nullable */
  openedGroupBuyId?: number | null;
  statusHistory: ApiResponseAdminRequestDetailDataStatusHistoryItem[];
  /** @nullable */
  createdAt: string | null;
};

export interface ApiResponseAdminRequestDetail {
  success: boolean;
  data: ApiResponseAdminRequestDetailData;
  error: unknown | null;
}

export type AdminRequestStatusUpdateTargetStatus = typeof AdminRequestStatusUpdateTargetStatus[keyof typeof AdminRequestStatusUpdateTargetStatus];


export const AdminRequestStatusUpdateTargetStatus = {
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export interface AdminRequestStatusUpdate {
  targetStatus: AdminRequestStatusUpdateTargetStatus;
  /**
     * targetStatus=UNAVAILABLE 시 필수
     * @maxLength 500
     * @nullable
     */
  rejectionReason?: string | null;
  /**
     * targetStatus=COMPLETED 시 필수. 실제 개설된 공구 id이며 존재 검증 후 개설 알림 발송에 사용
     * @nullable
     */
  openedGroupBuyId?: number | null;
}

export interface AdminGroupBuyRequestApprove {
  /**
     * 기존 등록 매장을 사용할 때 입력. 없으면 매장명/주소/지역 정보로 신규 매장을 생성
     * @nullable
     */
  storeId?: number | null;
  /**
     * @maxLength 100
     * @nullable
     */
  storeName?: string | null;
  /**
     * @maxLength 200
     * @nullable
     */
  storeAddress?: string | null;
  /**
     * @maxLength 20
     * @nullable
     */
  storePhoneNumber?: string | null;
  /**
     * 신규 매장 생성 시 필수
     * @nullable
     */
  region?: string | null;
  /**
     * 신규 매장 생성 시 필수
     * @nullable
     */
  district?: string | null;
  /** @nullable */
  latitude?: number | null;
  /** @nullable */
  longitude?: number | null;
  /**
     * 공구 제목
     * @maxLength 100
     */
  productName: string;
  /**
     * 공구 내용
     * @maxLength 1000
     */
  productDescription: string;
  /**
     * 정가
     * @minimum 1
     * @nullable
     */
  originalPrice?: number | null;
  /**
     * 공구가
     * @minimum 1
     */
  price: number;
  /**
     * 목표 수량
     * @minimum 1
     */
  targetQuantity: number;
  /**
     * 최대 수량. 생략 시 목표 수량과 동일하게 저장
     * @minimum 1
     * @nullable
     */
  maxQuantity?: number | null;
  /**
     * 1인 구매 제한
     * @minimum 1
     * @nullable
     */
  perUserLimit?: number | null;
  /**
     * 상품 이미지 S3 key 목록
     * @minItems 1
     * @maxItems 5
     */
  imageUrls: string[];
  recruitmentStartAt: string;
  /** 모집 마감일시 */
  deadline: string;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  /** @maxLength 200 */
  pickupLocation: string;
  /**
     * @maxLength 20
     * @nullable
     */
  pickupContact?: string | null;
}

export interface AdminGroupBuyRequestReject {
  /** @maxLength 200 */
  rejectionReason: string;
}

export type ApiResponseAdminGroupBuyRequestActionDataStatus = typeof ApiResponseAdminGroupBuyRequestActionDataStatus[keyof typeof ApiResponseAdminGroupBuyRequestActionDataStatus];


export const ApiResponseAdminGroupBuyRequestActionDataStatus = {
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type ApiResponseAdminGroupBuyRequestActionData = {
  requestId: number;
  status: ApiResponseAdminGroupBuyRequestActionDataStatus;
  /** @nullable */
  groupBuyId?: number | null;
};

export interface ApiResponseAdminGroupBuyRequestAction {
  success: boolean;
  data: ApiResponseAdminGroupBuyRequestActionData;
  error: unknown | null;
}

/**
 * 사장님 요청 공구 구분 칩
 */
export type AdminOwnerGroupBuyRequestListItemRequestType = typeof AdminOwnerGroupBuyRequestListItemRequestType[keyof typeof AdminOwnerGroupBuyRequestListItemRequestType];


export const AdminOwnerGroupBuyRequestListItemRequestType = {
  OWNER: 'OWNER',
} as const;

export type AdminOwnerGroupBuyRequestListItemStatus = typeof AdminOwnerGroupBuyRequestListItemStatus[keyof typeof AdminOwnerGroupBuyRequestListItemStatus];


export const AdminOwnerGroupBuyRequestListItemStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export interface AdminOwnerGroupBuyRequestListItem {
  requestId: number;
  /** 사장님 요청 공구 구분 칩 */
  requestType: AdminOwnerGroupBuyRequestListItemRequestType;
  productName: string;
  storeName: string;
  /** @nullable */
  ownerName?: string | null;
  /** @nullable */
  originalPrice: number | null;
  price: number;
  /**
     * 정가 대비 할인율(%)
     * @nullable
     */
  discountRate?: number | null;
  targetQuantity: number;
  pickupDate: string;
  /**
     * UTC 기준 요청 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  requestedAt?: string | null;
  /** 요청 생성 후 경과한 검토 시간(분) */
  reviewElapsedMinutes: number;
  status: AdminOwnerGroupBuyRequestListItemStatus;
  /** 승인/반려 작업 가능 여부 */
  actionable: boolean;
  /** @nullable */
  approvedGroupBuyId?: number | null;
}

export type ApiResponseAdminOwnerGroupBuyRequestPageData = {
  content: AdminOwnerGroupBuyRequestListItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseAdminOwnerGroupBuyRequestPage {
  success: boolean;
  data: ApiResponseAdminOwnerGroupBuyRequestPageData;
  error: unknown | null;
}

/**
 * 사장님 요청 공구 구분 칩
 */
export type AdminOwnerGroupBuyRequestDetailRequestType = typeof AdminOwnerGroupBuyRequestDetailRequestType[keyof typeof AdminOwnerGroupBuyRequestDetailRequestType];


export const AdminOwnerGroupBuyRequestDetailRequestType = {
  OWNER: 'OWNER',
} as const;

export type AdminOwnerGroupBuyRequestDetailStatus = typeof AdminOwnerGroupBuyRequestDetailStatus[keyof typeof AdminOwnerGroupBuyRequestDetailStatus];


export const AdminOwnerGroupBuyRequestDetailStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export interface AdminOwnerGroupBuyRequestOwner {
  /** @nullable */
  ownerId?: number | null;
  /** @nullable */
  nickname?: string | null;
  /** @nullable */
  phoneNumber?: string | null;
  /** @nullable */
  email?: string | null;
}

export interface AdminOwnerGroupBuyRequestStore {
  storeId: number;
  storeName: string;
  address: string;
  /** @nullable */
  phoneNumber?: string | null;
}

export interface AdminOwnerGroupBuyRequestProduct {
  productName: string;
  productDescription: string;
  /** @nullable */
  originalPrice?: number | null;
  price: number;
  /**
     * 정가 대비 할인율(%)
     * @nullable
     */
  discountRate?: number | null;
  targetQuantity: number;
  maxQuantity: number;
  /** @nullable */
  perUserLimit?: number | null;
}

export interface AdminOwnerGroupBuyRequestRecruitment {
  /**
     * 승인 후 생성된 공구의 KST 기준 모집 시작 일시. 승인 전 요청은 null
     * @nullable
     */
  recruitmentStartAt?: string | null;
  /** KST 기준 모집 마감 일시 */
  deadline: string;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  pickupLocation: string;
  /** @nullable */
  pickupContact?: string | null;
}

export interface AdminOwnerGroupBuyRequestImage {
  imageUrl: string;
  sortOrder: number;
}

export interface AdminOwnerGroupBuyRequestDetail {
  requestId: number;
  /** 사장님 요청 공구 구분 칩 */
  requestType: AdminOwnerGroupBuyRequestDetailRequestType;
  status: AdminOwnerGroupBuyRequestDetailStatus;
  owner: AdminOwnerGroupBuyRequestOwner;
  store: AdminOwnerGroupBuyRequestStore;
  product: AdminOwnerGroupBuyRequestProduct;
  recruitment: AdminOwnerGroupBuyRequestRecruitment;
  images: AdminOwnerGroupBuyRequestImage[];
  /** 승인 확인 팝업에 표시할 이미지 장수 */
  imageCount: number;
  /**
     * @maxLength 200
     * @nullable
     */
  rejectionReason?: string | null;
  /** @nullable */
  approvedGroupBuyId?: number | null;
  /**
     * UTC 기준 검토 완료 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  reviewedAt?: string | null;
  /**
     * UTC 기준 요청 생성 시각. 응답 형식은 `yyyy-MM-dd'T'HH:mm:ss`
     * @nullable
     */
  requestedAt?: string | null;
  /** 승인/반려 작업 가능 여부 */
  actionable: boolean;
}

export interface ApiResponseAdminOwnerGroupBuyRequestDetail {
  success: boolean;
  data: AdminOwnerGroupBuyRequestDetail;
  error: unknown | null;
}

export interface AdminOwnerGroupBuyRequestReject {
  /** @maxLength 200 */
  rejectionReason: string;
}

export interface AdminOwnerGroupBuyRequestApprove {
  /**
     * 승인 확인 팝업에 표시된 공구 제목
     * @maxLength 100
     */
  productName: string;
  /**
     * 승인 확인 팝업에 표시된 공구가
     * @minimum 1
     */
  price: number;
  /**
     * 승인 확인 팝업에 표시된 목표 수량
     * @minimum 1
     */
  targetQuantity: number;
  /** 승인 확인 팝업에 표시된 픽업일 */
  pickupDate: string;
  /**
     * 승인 확인 팝업에 표시된 이미지 장수
     * @minimum 1
     * @maximum 5
     */
  imageCount: number;
}

export type ApiResponseAdminOwnerGroupBuyRequestActionDataStatus = typeof ApiResponseAdminOwnerGroupBuyRequestActionDataStatus[keyof typeof ApiResponseAdminOwnerGroupBuyRequestActionDataStatus];


export const ApiResponseAdminOwnerGroupBuyRequestActionDataStatus = {
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export interface AdminOwnerGroupBuyRequestApprovalSummary {
  productName: string;
  price: number;
  targetQuantity: number;
  pickupDate: string;
  imageCount: number;
}

export type ApiResponseAdminOwnerGroupBuyRequestActionData = {
  requestId: number;
  status: ApiResponseAdminOwnerGroupBuyRequestActionDataStatus;
  /** @nullable */
  groupBuyId?: number | null;
  approvalSummary?: AdminOwnerGroupBuyRequestApprovalSummary | null;
};

export interface ApiResponseAdminOwnerGroupBuyRequestAction {
  success: boolean;
  data: ApiResponseAdminOwnerGroupBuyRequestActionData;
  error: unknown | null;
}

/**
 * 환불 케이스
 */
export type AdminRefundRequestListItemCaseFilter = typeof AdminRefundRequestListItemCaseFilter[keyof typeof AdminRefundRequestListItemCaseFilter];


export const AdminRefundRequestListItemCaseFilter = {
  ALL: 'ALL',
  PRE_ACHIEVEMENT_FREE_CANCEL: 'PRE_ACHIEVEMENT_FREE_CANCEL',
  POST_ACHIEVEMENT_CANCEL: 'POST_ACHIEVEMENT_CANCEL',
  PICKUP_PERIOD_NO_SHOW: 'PICKUP_PERIOD_NO_SHOW',
  OWNER_FAULT_CANCEL: 'OWNER_FAULT_CANCEL',
  TARGET_NOT_MET: 'TARGET_NOT_MET',
  DISPUTE_OR_DROPOUT_REFUND: 'DISPUTE_OR_DROPOUT_REFUND',
} as const;

/**
 * 어드민 환불 요청 처리 상태
 */
export type AdminRefundRequestListItemStatus = typeof AdminRefundRequestListItemStatus[keyof typeof AdminRefundRequestListItemStatus];


export const AdminRefundRequestListItemStatus = {
  REVIEW_PENDING: 'REVIEW_PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export interface AdminRefundRequestListItem {
  /** 환불 요청 ID. 현재는 participationId와 동일 */
  requestId: number;
  /** 환불 케이스 */
  caseFilter: AdminRefundRequestListItemCaseFilter;
  /** 소비자명 */
  consumerName: string;
  /** 공구명 */
  groupBuyName: string;
  /** 매장명 */
  storeName: string;
  /** 결제 금액 */
  paymentAmount: number;
  /** 환불 금액. 승인 완료는 승인 환불 금액, 검토 대기는 0 또는 입력된 승인 금액 */
  refundAmount: number;
  /**
     * 사장님 의견
     * @nullable
     */
  ownerOpinion?: string | null;
  /** 환불 요청 일시 */
  requestedAt: string;
  /** 24시간 SLA 기준 잔여 시간 */
  slaRemainingHours: number;
  /** 요청 후 1시간 초과 여부 */
  slaWarning: boolean;
  /** 어드민 환불 요청 처리 상태 */
  status: AdminRefundRequestListItemStatus;
  /** 작업 가능 여부. REVIEW_PENDING/IN_PROGRESS는 true, APPROVED/REJECTED는 false */
  actionable: boolean;
}

export type ApiResponseAdminRefundRequestPageData = {
  content: AdminRefundRequestListItem[];
  totalElements: number;
  totalPages: number;
  /** 현재 페이지 번호(0-base) */
  number: number;
  /** 페이지 크기 */
  size: number;
  /** 요청 후 1시간 초과 SLA 경고 건 존재 여부 */
  hasSlaWarning: boolean;
  /** 요청 후 1시간 초과 SLA 경고 건수 */
  slaWarningCount: number;
};

export interface ApiResponseAdminRefundRequestPage {
  success: boolean;
  data: ApiResponseAdminRefundRequestPageData;
  error: unknown | null;
}

/**
 * 어드민 환불 요청 처리 상태
 */
export type AdminRefundRequestDetailStatus = typeof AdminRefundRequestDetailStatus[keyof typeof AdminRefundRequestDetailStatus];


export const AdminRefundRequestDetailStatus = {
  REVIEW_PENDING: 'REVIEW_PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

/**
 * 가입 방식
 */
export type AdminRefundRequestDetailSignupProvider = typeof AdminRefundRequestDetailSignupProvider[keyof typeof AdminRefundRequestDetailSignupProvider];


export const AdminRefundRequestDetailSignupProvider = {
  KAKAO: 'KAKAO',
  EMAIL: 'EMAIL',
} as const;

export interface AdminRefundRequestHistoryItem {
  /** 이력 타입 */
  type: string;
  /** 이력 시각 */
  occurredAt: string;
  /**
     * 이력 메모
     * @nullable
     */
  memo?: string | null;
}

export interface AdminRefundRequestDetail {
  /** 환불 요청 ID. 현재는 participationId와 동일 */
  requestId: number;
  /** 어드민 환불 요청 처리 상태 */
  status: AdminRefundRequestDetailStatus;
  /** 24시간 SLA 기준 잔여 시간 */
  slaRemainingHours: number;
  /** 요청 후 1시간 초과 여부 */
  slaWarning: boolean;
  /**
     * 소비자 닉네임
     * @nullable
     */
  consumerNickname?: string | null;
  /**
     * 소비자 전화번호
     * @nullable
     */
  consumerPhoneNumber?: string | null;
  /**
     * 소비자 이메일
     * @nullable
     */
  consumerEmail?: string | null;
  /** 가입 방식 */
  signupProvider: AdminRefundRequestDetailSignupProvider;
  /** 공구명 */
  groupBuyName: string;
  /** 매장명 */
  storeName: string;
  /** 공구 달성 여부. ACHIEVED, COMPLETED, CLOSED 상태는 true로 응답 */
  achieved: boolean;
  /** 픽업일(YYYY-MM-DD) */
  pickupDate: string;
  /** 픽업 장소 */
  pickupLocation: string;
  /** 결제 금액 */
  paymentAmount: number;
  /** 환불 예정 금액 */
  refundExpectedAmount: number;
  /**
     * 결제 수단
     * @nullable
     */
  paymentMethod?: string | null;
  /**
     * 승인 번호
     * @nullable
     */
  approvalNumber?: string | null;
  /**
     * 결제 일시
     * @nullable
     */
  paidAt?: string | null;
  /** 환불 사유 라벨. 자동 환불은 목표 미달성 또는 사장님 귀책 취소로 응답 */
  refundReason: string;
  /**
     * 환불 상세 설명
     * @nullable
     */
  refundReasonDetail?: string | null;
  /** 환불 요청 일시 */
  requestedAt: string;
  /**
     * 사장님 의견 제출 일시
     * @nullable
     */
  ownerOpinionSubmittedAt?: string | null;
  /**
     * 사장님 의견 내용
     * @nullable
     */
  ownerOpinion?: string | null;
  /** 처리 이력 */
  histories: AdminRefundRequestHistoryItem[];
}

export interface ApiResponseAdminRefundRequestDetail {
  success: boolean;
  data: AdminRefundRequestDetail;
  error: unknown | null;
}

export interface AdminRefundRequestApproveRequest {
  /**
     * 환불 승인 금액
     * @minimum 0
     */
  refundAmount: number;
}

export interface AdminRefundRequestRejectRequest {
  /**
     * 환불 요청 거절 사유
     * @maxLength 200
     */
  rejectionReason: string;
}

export type ApiResponseAdminSettlementDashboardData = {
  year: number;
  month: number;
  /** 정산 완료 금액 합계 */
  completedSettlementAmount: number;
  /** 정산 예정 금액 합계 */
  scheduledSettlementAmount: number;
  /** 서비스 수수료 합계. 현재 정책은 0원 */
  platformFeeAmount: number;
  /** 총 거래액 합계 */
  totalTransactionAmount: number;
};

export interface ApiResponseAdminSettlementDashboard {
  success: boolean;
  data: ApiResponseAdminSettlementDashboardData;
  error: unknown | null;
}

export type AdminSettlementListItemStatus = typeof AdminSettlementListItemStatus[keyof typeof AdminSettlementListItemStatus];


export const AdminSettlementListItemStatus = {
  SCHEDULED: 'SCHEDULED',
  COMPLETED: 'COMPLETED',
} as const;

export interface AdminSettlementListItem {
  /** 정산 식별자. 현재는 groupBuyId와 동일 */
  settlementId: number;
  groupBuyId: number;
  storeName: string;
  productName: string;
  /** 픽업 완료 기준일. 현재는 공구 pickupDate 기준 */
  pickupCompletedDate: string;
  /** 정산 대상 참여 인원 */
  participantCount: number;
  /** 총 결제액 */
  totalPaymentAmount: number;
  /** 환불 차감액 */
  refundDeductionAmount: number;
  /** 서비스 수수료. 현재 정책은 0원 */
  platformFeeAmount: number;
  /** 총 결제액 - 환불 차감액 */
  settlementAmount: number;
  /** 정산 예정일. 현재 정책은 pickupCompletedDate + 3일 */
  scheduledSettlementDate: string;
  status: AdminSettlementListItemStatus;
  /** 운영 작업 가능 여부 */
  actionable: boolean;
}

export type ApiResponseAdminSettlementPageData = {
  content: AdminSettlementListItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

export interface ApiResponseAdminSettlementPage {
  success: boolean;
  data: ApiResponseAdminSettlementPageData;
  error: unknown | null;
}

export type AdminSettlementDetail = AdminSettlementListItem;

export interface ApiResponseAdminSettlementDetail {
  success: boolean;
  data: AdminSettlementDetail;
  error: unknown | null;
}

/**
 * FULLTEXT 인덱스 매칭 결과 기반 분류 케이스(상품 인덱스 + 매장/주소 인덱스 hit 조합)
 */
export type ApiResponseSearchAnalysisDataSearchCase = typeof ApiResponseSearchAnalysisDataSearchCase[keyof typeof ApiResponseSearchAnalysisDataSearchCase];


export const ApiResponseSearchAnalysisDataSearchCase = {
  BOTH_DETECTED: 'BOTH_DETECTED',
  PRODUCT_ONLY: 'PRODUCT_ONLY',
  NEIGHBORHOOD_ONLY: 'NEIGHBORHOOD_ONLY',
  NONE_DETECTED: 'NONE_DETECTED',
} as const;

/**
 * 프론트 화면 분기 상태.
RESULTS=공구 결과 노출 /
EMPTY_CAN_REQUEST=검색 결과 없음, 공구 개설 요청 진입점 /
NEED_REGION/NEED_PRODUCT/NEED_BOTH=추가 키워드 입력 안내 /
AMBIGUOUS_CONFIRMATION=분류 결과 재확인 필요

 */
export type ApiResponseSearchAnalysisDataUiState = typeof ApiResponseSearchAnalysisDataUiState[keyof typeof ApiResponseSearchAnalysisDataUiState];


export const ApiResponseSearchAnalysisDataUiState = {
  RESULTS: 'RESULTS',
  EMPTY_CAN_REQUEST: 'EMPTY_CAN_REQUEST',
  NEED_REGION: 'NEED_REGION',
  NEED_PRODUCT: 'NEED_PRODUCT',
  NEED_BOTH: 'NEED_BOTH',
  AMBIGUOUS_CONFIRMATION: 'AMBIGUOUS_CONFIRMATION',
} as const;

export interface RecommendedStoreDto {
  /** 외부 장소 ID(예: 네이버 Local) */
  placeId: string;
  storeName: string;
  roadAddress: string;
  /** @nullable */
  lotAddress?: string | null;
  latitude: number;
  longitude: number;
  /**
     * 추천 매장 표시용 이미지 URL
     * @nullable
     */
  imageUrl?: string | null;
}

export type ApiResponseSearchAnalysisData = {
  /** FULLTEXT 인덱스 매칭 결과 기반 분류 케이스(상품 인덱스 + 매장/주소 인덱스 hit 조합) */
  searchCase: ApiResponseSearchAnalysisDataSearchCase;
  /**
     * 매장/주소 인덱스가 매치된 경우 검색어, 아니면 null
     * @nullable
     */
  detectedRegion?: string | null;
  /**
     * 상품 인덱스가 매치된 경우 검색어, 아니면 null
     * @nullable
     */
  detectedProduct?: string | null;
  /** FULLTEXT 분류 신뢰도. BOTH=1.0 / 단일 인덱스 매치=0.5 / NONE=0.0 */
  confidence: number;
  /** 프론트 화면 분기 상태.
  RESULTS=공구 결과 노출 /
  EMPTY_CAN_REQUEST=검색 결과 없음, 공구 개설 요청 진입점 /
  NEED_REGION/NEED_PRODUCT/NEED_BOTH=추가 키워드 입력 안내 /
  AMBIGUOUS_CONFIRMATION=분류 결과 재확인 필요
   */
  uiState: ApiResponseSearchAnalysisDataUiState;
  /** 전체 공구 결과 개수 */
  totalCount: number;
  /** 검색된 공구 카드 목록 */
  results: GroupBuyFeedItemResponse[];
  /**
     * 검색 결과 0건(EMPTY_CAN_REQUEST) 일 때 동봉되는 동네 매장 추천 목록
     * @nullable
     */
  recommendedStores?: RecommendedStoreDto[] | null;
};

export interface ApiResponseSearchAnalysis {
  success?: boolean;
  data?: ApiResponseSearchAnalysisData;
  error?: unknown | null;
}

export interface ApiResponseRecentSearchList {
  success: boolean;
  /** 최근 검색어 목록 (최신순). 이력 없으면 빈 배열. */
  data: string[];
  error: unknown | null;
}

export type ApiResponseStoreSearchListDataStoresItem = {
  /** 외부 지도 API 장소 고유 ID (운영자 공구 개설 시 storeId 대신 활용) */
  placeId?: string;
  /** 매장명. 예) 모모양과 */
  storeName?: string;
  /** 도로명 주소. 예) 서울 성북구 화랑로11길 23 */
  roadAddress?: string;
  /**
     * 지번 주소
     * @nullable
     */
  lotAddress?: string | null;
  /** 위도 */
  latitude?: number;
  /** 경도 */
  longitude?: number;
  /**
     * 추천 매장 표시용 이미지 URL
     * @nullable
     */
  imageUrl?: string | null;
};

export type ApiResponseStoreSearchListData = {
  /** 외부 지도 API 기반 매장 후보 목록 */
  stores?: ApiResponseStoreSearchListDataStoresItem[];
};

export interface ApiResponseStoreSearchList {
  success?: boolean;
  data?: ApiResponseStoreSearchListData;
  error?: unknown | null;
}

/**
 * 매장 추천 API 전용 단일 지역 코드. 전체/기타 지역 코드는 포함하지 않는다.
 */
export type StoreRecommendationRegionType = typeof StoreRecommendationRegionType[keyof typeof StoreRecommendationRegionType];


export const StoreRecommendationRegionType = {
  SEOUL_GANGNAM: 'SEOUL_GANGNAM',
  SEOUL_YEOKSAM: 'SEOUL_YEOKSAM',
  SEOUL_SAMSEONG: 'SEOUL_SAMSEONG',
  SEOUL_SINSA: 'SEOUL_SINSA',
  SEOUL_APGUJEONG: 'SEOUL_APGUJEONG',
  SEOUL_CHEONGDAM: 'SEOUL_CHEONGDAM',
  SEOUL_SEOCHO: 'SEOUL_SEOCHO',
  SEOUL_BANGBAE: 'SEOUL_BANGBAE',
  SEOUL_GYODAE: 'SEOUL_GYODAE',
  SEOUL_JAMSIL: 'SEOUL_JAMSIL',
  SEOUL_SINCHEON: 'SEOUL_SINCHEON',
  SEOUL_SONGPA: 'SEOUL_SONGPA',
  SEOUL_JONGNO: 'SEOUL_JONGNO',
  SEOUL_JUNGGU: 'SEOUL_JUNGGU',
  SEOUL_EULJIRO: 'SEOUL_EULJIRO',
  SEOUL_MYEONGDONG: 'SEOUL_MYEONGDONG',
  SEOUL_HONGDAE: 'SEOUL_HONGDAE',
  SEOUL_HAPJEONG: 'SEOUL_HAPJEONG',
  SEOUL_SANGSU: 'SEOUL_SANGSU',
  SEOUL_MAPO: 'SEOUL_MAPO',
  SEOUL_SEONGSU: 'SEOUL_SEONGSU',
  SEOUL_GEONDAE: 'SEOUL_GEONDAE',
  SEOUL_GWANGJIN: 'SEOUL_GWANGJIN',
  SEOUL_ITAEWON: 'SEOUL_ITAEWON',
  SEOUL_HANNAM: 'SEOUL_HANNAM',
  SEOUL_YONGSAN: 'SEOUL_YONGSAN',
  SEOUL_YEONGDEUNGPO: 'SEOUL_YEONGDEUNGPO',
  SEOUL_YEOUIDO: 'SEOUL_YEOUIDO',
  SEOUL_NOWON: 'SEOUL_NOWON',
  SEOUL_DOBONG: 'SEOUL_DOBONG',
  SEOUL_GANGBUK: 'SEOUL_GANGBUK',
  GYEONGGI_SUWON: 'GYEONGGI_SUWON',
  GYEONGGI_YEONGTONG: 'GYEONGGI_YEONGTONG',
  GYEONGGI_PALDAL: 'GYEONGGI_PALDAL',
  GYEONGGI_SEONGNAM: 'GYEONGGI_SEONGNAM',
  GYEONGGI_BUNDANG: 'GYEONGGI_BUNDANG',
  GYEONGGI_PANGYO: 'GYEONGGI_PANGYO',
  GYEONGGI_GOYANG: 'GYEONGGI_GOYANG',
  GYEONGGI_ILSAN: 'GYEONGGI_ILSAN',
  GYEONGGI_YONGIN: 'GYEONGGI_YONGIN',
  GYEONGGI_SUJI: 'GYEONGGI_SUJI',
  GYEONGGI_GIHEUNG: 'GYEONGGI_GIHEUNG',
  GYEONGGI_BUCHEON: 'GYEONGGI_BUCHEON',
  GYEONGGI_JUNGDONG: 'GYEONGGI_JUNGDONG',
  GYEONGGI_SANGDONG: 'GYEONGGI_SANGDONG',
  GYEONGGI_ANSAN: 'GYEONGGI_ANSAN',
  GYEONGGI_DANWON: 'GYEONGGI_DANWON',
  GYEONGGI_SANGROK: 'GYEONGGI_SANGROK',
  GYEONGGI_NAMYANGJU: 'GYEONGGI_NAMYANGJU',
  GYEONGGI_DASAN: 'GYEONGGI_DASAN',
  GYEONGGI_BYEOLNAE: 'GYEONGGI_BYEOLNAE',
  GYEONGGI_ANYANG: 'GYEONGGI_ANYANG',
  GYEONGGI_PYEONGCHON: 'GYEONGGI_PYEONGCHON',
  GYEONGGI_BEOMGYE: 'GYEONGGI_BEOMGYE',
  GYEONGGI_HWASEONG: 'GYEONGGI_HWASEONG',
  GYEONGGI_DONGTAN: 'GYEONGGI_DONGTAN',
  GYEONGGI_PAJU: 'GYEONGGI_PAJU',
  GYEONGGI_UNJEONG: 'GYEONGGI_UNJEONG',
  INCHEON_SONGDO: 'INCHEON_SONGDO',
  INCHEON_YEONSU: 'INCHEON_YEONSU',
  INCHEON_GUWOL: 'INCHEON_GUWOL',
  INCHEON_NAMDONG: 'INCHEON_NAMDONG',
  INCHEON_BUPYEONG: 'INCHEON_BUPYEONG',
  INCHEON_GYEYANG: 'INCHEON_GYEYANG',
  INCHEON_CHEONGNA: 'INCHEON_CHEONGNA',
  INCHEON_SEOGU: 'INCHEON_SEOGU',
  INCHEON_JUAN: 'INCHEON_JUAN',
  INCHEON_MICHUHOL: 'INCHEON_MICHUHOL',
  INCHEON_YEONGJONGDO: 'INCHEON_YEONGJONGDO',
  INCHEON_JUNGGU: 'INCHEON_JUNGGU',
  GANGWON_CHUNCHEON: 'GANGWON_CHUNCHEON',
  GANGWON_WONJU: 'GANGWON_WONJU',
  GANGWON_GANGNEUNG: 'GANGWON_GANGNEUNG',
  GANGWON_SOKCHO: 'GANGWON_SOKCHO',
  GANGWON_YANGYANG: 'GANGWON_YANGYANG',
  GANGWON_DONGHAE: 'GANGWON_DONGHAE',
  GANGWON_SAMCHEOK: 'GANGWON_SAMCHEOK',
  DAEJEON_DUNSAN: 'DAEJEON_DUNSAN',
  DAEJEON_SEOGU: 'DAEJEON_SEOGU',
  DAEJEON_EUNHAENG: 'DAEJEON_EUNHAENG',
  DAEJEON_DAEHEUNG: 'DAEJEON_DAEHEUNG',
  DAEJEON_JUNGGU: 'DAEJEON_JUNGGU',
  DAEJEON_YUSEONG: 'DAEJEON_YUSEONG',
  DAEJEON_DOAN: 'DAEJEON_DOAN',
  DAEJEON_DONGGU: 'DAEJEON_DONGGU',
  DAEJEON_DAEDEOK: 'DAEJEON_DAEDEOK',
  SEJONG_SEJONG: 'SEJONG_SEJONG',
  CHUNGNAM_CHEONAN: 'CHUNGNAM_CHEONAN',
  CHUNGNAM_SINBU: 'CHUNGNAM_SINBU',
  CHUNGNAM_DUJEONG: 'CHUNGNAM_DUJEONG',
  CHUNGNAM_ASAN: 'CHUNGNAM_ASAN',
  CHUNGNAM_TANGJEONG: 'CHUNGNAM_TANGJEONG',
  CHUNGNAM_DANGJIN: 'CHUNGNAM_DANGJIN',
  CHUNGNAM_SEOSAN: 'CHUNGNAM_SEOSAN',
  CHUNGNAM_GYERYONG: 'CHUNGNAM_GYERYONG',
  CHUNGNAM_NONSAN: 'CHUNGNAM_NONSAN',
  CHUNGBUK_CHEONGJU: 'CHUNGBUK_CHEONGJU',
  CHUNGBUK_SANGDANG: 'CHUNGBUK_SANGDANG',
  CHUNGBUK_HEUNGDEOK: 'CHUNGBUK_HEUNGDEOK',
  CHUNGBUK_CHUNGJU: 'CHUNGBUK_CHUNGJU',
  CHUNGBUK_JECHEON: 'CHUNGBUK_JECHEON',
  CHUNGBUK_EUMSEONG: 'CHUNGBUK_EUMSEONG',
  CHUNGBUK_JINCHEON: 'CHUNGBUK_JINCHEON',
  BUSAN_SEOMYEON: 'BUSAN_SEOMYEON',
  BUSAN_JEONPO: 'BUSAN_JEONPO',
  BUSAN_JINGU: 'BUSAN_JINGU',
  BUSAN_HAEUNDAE: 'BUSAN_HAEUNDAE',
  BUSAN_CENTUM: 'BUSAN_CENTUM',
  BUSAN_MARINE_CITY: 'BUSAN_MARINE_CITY',
  BUSAN_GWANGALLI: 'BUSAN_GWANGALLI',
  BUSAN_SUYEONG: 'BUSAN_SUYEONG',
  BUSAN_NAMCHEON: 'BUSAN_NAMCHEON',
  BUSAN_NAMPO: 'BUSAN_NAMPO',
  BUSAN_JUNGGU: 'BUSAN_JUNGGU',
  BUSAN_YEONGDO: 'BUSAN_YEONGDO',
  BUSAN_DONGRAE: 'BUSAN_DONGRAE',
  BUSAN_YEONSAN: 'BUSAN_YEONSAN',
  BUSAN_BUSANDAE: 'BUSAN_BUSANDAE',
  BUSAN_SAHA: 'BUSAN_SAHA',
  BUSAN_HADAN: 'BUSAN_HADAN',
  ULSAN_SAMSAN: 'ULSAN_SAMSAN',
  ULSAN_DALDONG: 'ULSAN_DALDONG',
  ULSAN_NAMGU: 'ULSAN_NAMGU',
  ULSAN_SEONGNAM: 'ULSAN_SEONGNAM',
  ULSAN_JUNGGU: 'ULSAN_JUNGGU',
  ULSAN_DONGGU: 'ULSAN_DONGGU',
  ULSAN_BUKGU: 'ULSAN_BUKGU',
  ULSAN_ULJU: 'ULSAN_ULJU',
  GYEONGNAM_CHANGWON: 'GYEONGNAM_CHANGWON',
  GYEONGNAM_SANGNAM: 'GYEONGNAM_SANGNAM',
  GYEONGNAM_UICHANG: 'GYEONGNAM_UICHANG',
  GYEONGNAM_GIMHAE: 'GYEONGNAM_GIMHAE',
  GYEONGNAM_YANGSAN: 'GYEONGNAM_YANGSAN',
  GYEONGNAM_JINJU: 'GYEONGNAM_JINJU',
  GYEONGNAM_GEOJE: 'GYEONGNAM_GEOJE',
  GYEONGNAM_TONGYEONG: 'GYEONGNAM_TONGYEONG',
  GYEONGBUK_POHANG: 'GYEONGBUK_POHANG',
  GYEONGBUK_GYEONGJU: 'GYEONGBUK_GYEONGJU',
  GYEONGBUK_HWANGRIDAN_GIL: 'GYEONGBUK_HWANGRIDAN_GIL',
  GYEONGBUK_GUMI: 'GYEONGBUK_GUMI',
  GYEONGBUK_GYEONGSAN: 'GYEONGBUK_GYEONGSAN',
  GYEONGBUK_ANDONG: 'GYEONGBUK_ANDONG',
  DAEGU_DONGSEONGNO: 'DAEGU_DONGSEONGNO',
  DAEGU_JUNGGU: 'DAEGU_JUNGGU',
  DAEGU_SUSEONGGU: 'DAEGU_SUSEONGGU',
  DAEGU_BEOMEO: 'DAEGU_BEOMEO',
  DAEGU_SANGIN: 'DAEGU_SANGIN',
  DAEGU_DALSEO: 'DAEGU_DALSEO',
  DAEGU_CHILGOK: 'DAEGU_CHILGOK',
  DAEGU_BUKGU: 'DAEGU_BUKGU',
  DAEGU_DONGGU: 'DAEGU_DONGGU',
  GWANGJU_SANGMU_JIGU: 'GWANGJU_SANGMU_JIGU',
  GWANGJU_CHIPYEONG: 'GWANGJU_CHIPYEONG',
  GWANGJU_SEOGU: 'GWANGJU_SEOGU',
  GWANGJU_DONGMYEONGDONG: 'GWANGJU_DONGMYEONGDONG',
  GWANGJU_CHUNGJANGRO: 'GWANGJU_CHUNGJANGRO',
  GWANGJU_DONGGU: 'GWANGJU_DONGGU',
  GWANGJU_SUWAN: 'GWANGJU_SUWAN',
  GWANGJU_CHEOMDAN: 'GWANGJU_CHEOMDAN',
  GWANGJU_GWANGSANGU: 'GWANGJU_GWANGSANGU',
  GWANGJU_BONGSEON: 'GWANGJU_BONGSEON',
  GWANGJU_NAMGU: 'GWANGJU_NAMGU',
  GWANGJU_BUKGU: 'GWANGJU_BUKGU',
  JEONNAM_YEOSU: 'JEONNAM_YEOSU',
  JEONNAM_SUNCHEON: 'JEONNAM_SUNCHEON',
  JEONNAM_MOKPO: 'JEONNAM_MOKPO',
  JEONNAM_NAMAK: 'JEONNAM_NAMAK',
  JEONNAM_NAJU: 'JEONNAM_NAJU',
  JEONBUK_JEONJU: 'JEONBUK_JEONJU',
  JEONBUK_GAEKRIDANGIL: 'JEONBUK_GAEKRIDANGIL',
  JEONBUK_WANSAN: 'JEONBUK_WANSAN',
  JEONBUK_IKSAN: 'JEONBUK_IKSAN',
  JEONBUK_GUNSAN: 'JEONBUK_GUNSAN',
  JEJU_JEJU_SI: 'JEJU_JEJU_SI',
  JEJU_AEWOL: 'JEJU_AEWOL',
  JEJU_HALLIM: 'JEJU_HALLIM',
  JEJU_JOCHEON: 'JEJU_JOCHEON',
  JEJU_GUJWA: 'JEJU_GUJWA',
  JEJU_SEOGWIPO_SI: 'JEJU_SEOGWIPO_SI',
  JEJU_JUNGMUN: 'JEJU_JUNGMUN',
  JEJU_ANDEOK: 'JEJU_ANDEOK',
  JEJU_SEONGSAN: 'JEJU_SEONGSAN',
  JEJU_PYOSEON: 'JEJU_PYOSEON',
} as const;

export interface StoreRecommendationRequest {
  region: StoreRecommendationRegionType;
  /**
     * 확정된 상품 조건
     * @maxLength 100
     */
  productName: string;
}

export type ApiResponseStoreRecommendationDataStoresItem = {
  /** 네이버 장소 고유 ID */
  placeId: string;
  /** HTML 태그가 제거된 매장명 */
  storeName: string;
  /** 도로명 주소 */
  roadAddress: string;
  /**
     * 지번 주소
     * @nullable
     */
  lotAddress?: string | null;
  /** 위도 */
  latitude: number;
  /** 경도 */
  longitude: number;
  /**
     * 추천 매장 표시용 이미지 URL
     * @nullable
     */
  imageUrl?: string | null;
  /** 네이버 Local Search 카테고리 */
  category: string;
  /** 주소가 요청 region을 포함하는지 여부 */
  addressMatched: boolean;
  /** 카테고리가 상품 조건과 관련 있는지 여부 */
  categoryMatched: boolean;
  /** 자사 DB 등록 매장 여부 */
  registeredStore: boolean;
  /** 과거 공구 이력이 있는 매장 여부 */
  previousGroupBuyStore: boolean;
};

export type ApiResponseStoreRecommendationData = {
  /** 추천 검색에 사용된 단일 지역 라벨 */
  region: string;
  productName: string;
  /** 추천 매장 후보 목록. 최대 10개이며 fallback 시 빈 배열. */
  stores: ApiResponseStoreRecommendationDataStoresItem[];
};

export interface ApiResponseStoreRecommendation {
  success?: boolean;
  data?: ApiResponseStoreRecommendationData;
  error?: unknown | null;
}

/**
 * 이미지 업로드 카테고리
 */
export type ImageUploadCategory = typeof ImageUploadCategory[keyof typeof ImageUploadCategory];


export const ImageUploadCategory = {
  THUMBNAIL: 'THUMBNAIL',
  PRODUCT: 'PRODUCT',
} as const;

export interface ImagePresignedUploadItemRequest {
  category: ImageUploadCategory;
  /** 원본 파일명 */
  fileName: string;
  /** 파일 Content-Type */
  contentType: string;
}

export interface ImagePresignedUploadRequest {
  /**
     * 공구 ID. 생성 전 단계면 null
     * @nullable
     */
  groupBuyId?: number | null;
  /** 발급 대상 파일 목록 */
  files: ImagePresignedUploadItemRequest[];
}

export interface ImagePresignedUploadItemResponse {
  category: ImageUploadCategory;
  /** S3 Object Key */
  key: string;
  /** S3 업로드용 Presigned URL */
  uploadUrl: string;
  method: string;
}

export interface ImagePresignedUploadResponse {
  /** 발급 결과 목록 */
  items: ImagePresignedUploadItemResponse[];
}

export interface ApiResponseImagePresignedUpload {
  success: boolean;
  data: ImagePresignedUploadResponse;
  error: unknown | null;
}

export interface ImageDeleteRequest {
  /** 삭제할 S3 key 목록 */
  keys: string[];
}

export interface ImageDeleteResponse {
  /** 삭제 완료 key 목록 */
  deletedKeys: string[];
  /** 삭제 실패 key 목록 */
  failedKeys: string[];
}

export interface ApiResponseImageDelete {
  success: boolean;
  data: ImageDeleteResponse;
  error: unknown | null;
}

/**
 * 함께 사기 방 상태
 */
export type TogetherBuyRoomStatus = typeof TogetherBuyRoomStatus[keyof typeof TogetherBuyRoomStatus];


export const TogetherBuyRoomStatus = {
  RECRUITING: 'RECRUITING',
  READY_TO_PAY: 'READY_TO_PAY',
  LOCKED: 'LOCKED',
  PAID: 'PAID',
  SETTLING: 'SETTLING',
  PICKUP_READY: 'PICKUP_READY',
  COMPLETED: 'COMPLETED',
  CLOSED_FAILED: 'CLOSED_FAILED',
  CLOSED_BY_ORGANIZER: 'CLOSED_BY_ORGANIZER',
  CLOSED_BY_STORE: 'CLOSED_BY_STORE',
} as const;

export type TogetherBuyParticipantRole = typeof TogetherBuyParticipantRole[keyof typeof TogetherBuyParticipantRole];


export const TogetherBuyParticipantRole = {
  ORGANIZER: 'ORGANIZER',
  PARTICIPANT: 'PARTICIPANT',
} as const;

/**
 * 방 참여 및 수령 상태
 */
export type TogetherBuyParticipationStatus = typeof TogetherBuyParticipationStatus[keyof typeof TogetherBuyParticipationStatus];


export const TogetherBuyParticipationStatus = {
  JOINED: 'JOINED',
  CANCELLED: 'CANCELLED',
  CONFIRMED: 'CONFIRMED',
  EXCLUDED: 'EXCLUDED',
  UNPAID: 'UNPAID',
  RECEIVED: 'RECEIVED',
} as const;

export type TogetherBuyConfirmationStatus = typeof TogetherBuyConfirmationStatus[keyof typeof TogetherBuyConfirmationStatus];


export const TogetherBuyConfirmationStatus = {
  NOT_REQUESTED: 'NOT_REQUESTED',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  DECLINED: 'DECLINED',
  EXCLUDED: 'EXCLUDED',
} as const;

/**
 * v2 함께 사기 탭 구간
 */
export type TogetherBuyMyPageSegment = typeof TogetherBuyMyPageSegment[keyof typeof TogetherBuyMyPageSegment];


export const TogetherBuyMyPageSegment = {
  IN_PROGRESS: 'IN_PROGRESS',
  PICKUP: 'PICKUP',
  COMPLETED_OR_CANCELLED: 'COMPLETED_OR_CANCELLED',
} as const;

/**
 * @nullable
 */
export type StorePickupDateAvailabilityUnavailableReason = typeof StorePickupDateAvailabilityUnavailableReason[keyof typeof StorePickupDateAvailabilityUnavailableReason] | null;


export const StorePickupDateAvailabilityUnavailableReason = {
  PAST_DATE: 'PAST_DATE',
  PREPARATION_PERIOD: 'PREPARATION_PERIOD',
  MAX_LEAD_DAYS: 'MAX_LEAD_DAYS',
  REGULAR_HOLIDAY: 'REGULAR_HOLIDAY',
  TEMPORARY_HOLIDAY: 'TEMPORARY_HOLIDAY',
  NO_ACTIVE_SLOT: 'NO_ACTIVE_SLOT',
  FULL: 'FULL',
} as const;

/**
 * @nullable
 */
export type StorePickupSlotAvailabilityUnavailableReason = typeof StorePickupSlotAvailabilityUnavailableReason[keyof typeof StorePickupSlotAvailabilityUnavailableReason] | null;


export const StorePickupSlotAvailabilityUnavailableReason = {
  STORE_CLOSED: 'STORE_CLOSED',
  FULL: 'FULL',
  INACTIVE: 'INACTIVE',
} as const;

export interface StorePickupSlotAvailability {
  startTime: string;
  endTime: string;
  selectable: boolean;
  /** @nullable */
  unavailableReason?: StorePickupSlotAvailabilityUnavailableReason;
  /**
     * @minimum 0
     * @nullable
     */
  remainingQuantity?: number | null;
}

export interface StorePickupDateAvailability {
  date: string;
  selectable: boolean;
  /** @nullable */
  unavailableReason?: StorePickupDateAvailabilityUnavailableReason;
  /**
     * 선택 가능일이면 픽업일에서 준비 기간을 뺀 날 23:59이다.
     * @nullable
     */
  paymentDeadline: string | null;
  /** 결제 마감일이 오늘이어서 즉시 결제 주의 문구를 보여야 하는지 여부 */
  sameDayPaymentWarning: boolean;
  slots: StorePickupSlotAvailability[];
}

export interface StorePickupAvailability {
  storeId: number;
  /**
     * 선택일 이전에 확보해야 하는 준비일 수
     * @minimum 0
     */
  preparationDays: number;
  /**
     * 오늘부터 선택할 수 있는 최대 선행일 수
     * @minimum 1
     */
  maxAdvanceDays: number;
  dates: StorePickupDateAvailability[];
}

export interface ApiResponseStorePickupAvailability {
  success: boolean;
  data: StorePickupAvailability;
  error: unknown | null;
}

export interface StoreBusinessHour {
  /**
     * 월=1, 일=7
     * @minimum 1
     * @maximum 7
     */
  dayOfWeek: number;
  isClosed: boolean;
  /** @nullable */
  openTime?: string | null;
  /** @nullable */
  closeTime?: string | null;
}

export type StoreHolidaySource = typeof StoreHolidaySource[keyof typeof StoreHolidaySource];


export const StoreHolidaySource = {
  NAVER: 'NAVER',
  ADMIN: 'ADMIN',
  OWNER: 'OWNER',
} as const;

export interface StoreHoliday {
  date: string;
  /**
     * @maxLength 100
     * @nullable
     */
  reason?: string | null;
  source: StoreHolidaySource;
}

export interface StorePickupTimeSlot {
  /**
     * @minimum 1
     * @maximum 7
     */
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  active: boolean;
  /**
     * @minimum 1
     * @nullable
     */
  slotCapacity?: number | null;
}

export interface StorePickupPolicy {
  storeId: number;
  /** @minimum 0 */
  preparationDays: number;
  /** @minimum 1 */
  maxAdvanceDays: number;
  businessHours: StoreBusinessHour[];
  holidays: StoreHoliday[];
  timeSlots: StorePickupTimeSlot[];
}

export interface StorePickupPolicyUpdateRequest {
  /** @minimum 0 */
  preparationDays: number;
  /** @minimum 1 */
  maxAdvanceDays: number;
  /**
     * @minItems 7
     * @maxItems 7
     */
  businessHours: StoreBusinessHour[];
  holidays: StoreHoliday[];
  timeSlots: StorePickupTimeSlot[];
}

export interface ApiResponseStorePickupPolicy {
  success: boolean;
  data: StorePickupPolicy;
  error: unknown | null;
}

export interface TogetherBuyRoomCreateRequest {
  storeId: number;
  /** 매장 상품 설정 식별자. 단가와 최소·최대 수량은 서버가 이 값으로 조회한다. */
  storeProductId: number;
  pickupDate: string;
  pickupSlotStart: string;
  pickupSlotEnd: string;
  /** @minimum 1 */
  organizerQuantity: number;
  /** 재판매 금지 동의. true만 허용한다. */
  resaleProhibitionAgreed: true;
  /** true면 총대 단독 구매 방이며 초대·참여를 받지 않는다. */
  isSoloRoom: boolean;
}

export interface TogetherBuyRoomUpdateRequest {
  /** @minimum 1 */
  organizerQuantity?: number;
  pickupDate?: string;
}

export interface TogetherBuyPickupScheduleChangeRequest {
  pickupDate: string;
  pickupSlotStart: string;
  pickupSlotEnd: string;
}

export interface TogetherBuyPickup {
  date: string;
  slotStart: string;
  slotEnd: string;
  address: string;
  /** @nullable */
  mapUrl?: string | null;
  /** @nullable */
  phoneNumber?: string | null;
}

export interface TogetherBuyPickupScheduleChange {
  groupBuyId: number;
  pickup: TogetherBuyPickup;
  paymentDeadline: string;
}

export interface ApiResponseTogetherBuyPickupScheduleChange {
  success: boolean;
  data: TogetherBuyPickupScheduleChange;
  error: unknown | null;
}

export type TogetherBuyRoomDissolutionStatus = typeof TogetherBuyRoomDissolutionStatus[keyof typeof TogetherBuyRoomDissolutionStatus];


export const TogetherBuyRoomDissolutionStatus = {
  CLOSED: 'CLOSED',
} as const;

export interface TogetherBuyRoomDissolution {
  groupBuyId: number;
  status: TogetherBuyRoomDissolutionStatus;
  dissolvedAt: string;
}

export interface ApiResponseTogetherBuyRoomDissolution {
  success: boolean;
  data: TogetherBuyRoomDissolution;
  error: unknown | null;
}

export interface TogetherBuyWaiting {
  groupBuyId: number;
  quantity: number;
  amount: number;
  pickupDate: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  status: string;
  totalQuantity: number;
  minQuantity: number;
  maxQuantity: number;
  /** 매장 정책 변경으로 기존 픽업 일정의 변경이 필요한지 여부 */
  pickupScheduleChangeRequired: boolean;
  /** @nullable */
  paymentDeadline?: string | null;
}

export interface ApiResponseTogetherBuyWaiting {
  success: boolean;
  data: TogetherBuyWaiting;
  error: unknown | null;
}

/**
 * OPEN은 정상 진입 가능 상태이고, 나머지는 상태 안내 화면을 노출해야 하는 상태다.
 */
export type TogetherBuyRoomEntryEntryStatus = typeof TogetherBuyRoomEntryEntryStatus[keyof typeof TogetherBuyRoomEntryEntryStatus];


export const TogetherBuyRoomEntryEntryStatus = {
  OPEN: 'OPEN',
  FULL: 'FULL',
  PAYMENT_LOCKED: 'PAYMENT_LOCKED',
  EXPIRED: 'EXPIRED',
  CLOSED: 'CLOSED',
} as const;

export type TogetherBuyRoomEntryAlternativeActionsItem = typeof TogetherBuyRoomEntryAlternativeActionsItem[keyof typeof TogetherBuyRoomEntryAlternativeActionsItem];


export const TogetherBuyRoomEntryAlternativeActionsItem = {
  CREATE_TOGETHER_BUY: 'CREATE_TOGETHER_BUY',
  BUY_ALONE: 'BUY_ALONE',
} as const;

export interface TogetherBuyRoomEntry {
  groupBuyId: number;
  /** OPEN은 정상 진입 가능 상태이고, 나머지는 상태 안내 화면을 노출해야 하는 상태다. */
  entryStatus: TogetherBuyRoomEntryEntryStatus;
  /** 상태 안내 화면에서 노출할 대체 행동 CTA다. OPEN이면 빈 배열이다. */
  alternativeActions: TogetherBuyRoomEntryAlternativeActionsItem[];
}

export interface ApiResponseTogetherBuyRoomEntry {
  success: boolean;
  data: TogetherBuyRoomEntry;
  error: unknown | null;
  pickupSlotStart?: string;
  pickupSlotEnd?: string;
}

export interface TogetherBuyOrganizer {
  userId: number;
  nickname: string;
  /**
     * 총대 완료 방 수. 신고 누적은 본인 외에 공개하지 않는다.
     * @minimum 0
     */
  completedRoomCount: number;
}

export interface TogetherBuyStore {
  storeId: number;
  name: string;
  address: string;
  /** @nullable */
  phoneNumber?: string | null;
  /** @nullable */
  latitude?: number | null;
  /** @nullable */
  longitude?: number | null;
  /** @nullable */
  thumbnailUrl?: string | null;
}

export interface TogetherBuyProduct {
  storeProductId: number;
  name: string;
  /** @nullable */
  imageUrl?: string | null;
  /** @minimum 0 */
  unitPrice: number;
  /** @minimum 1 */
  minQuantity: number;
  /** @minimum 1 */
  maxQuantity: number;
}

export interface TogetherBuyProgress {
  status: TogetherBuyRoomStatus;
  /** @minimum 0 */
  totalQuantity: number;
  /** @minimum 1 */
  minQuantity: number;
  /** @minimum 1 */
  maxQuantity: number;
  /** @minimum 0 */
  remainingQuantity: number;
  /** @minimum 0 */
  participantCount: number;
  /** 최소 수량 충족 및 총대 권한이 있으면 true */
  canRequestConfirmation: boolean;
}

export interface TogetherBuyAvailableActions {
  canJoin: boolean;
  canUpdateParticipation: boolean;
  canCancelParticipation: boolean;
  canRequestConfirmation: boolean;
  canPay: boolean;
  canSettle: boolean;
  canViewPickupQr: boolean;
}

export interface TogetherBuyMyParticipation {
  /** @nullable */
  participationId?: number | null;
  role: TogetherBuyParticipantRole;
  status: TogetherBuyParticipationStatus;
  /** @minimum 1 */
  quantity: number;
  /** 단가 × 수량의 스냅샷 금액 */
  productAmount: number;
  confirmationStatus: TogetherBuyConfirmationStatus;
  /** @nullable */
  receivedAt?: string | null;
}

export interface TogetherBuyRoom {
  groupBuyId: number;
  status: TogetherBuyRoomStatus;
  organizer: TogetherBuyOrganizer;
  store: TogetherBuyStore;
  product: TogetherBuyProduct;
  pickup: TogetherBuyPickup;
  progress: TogetherBuyProgress;
  paymentDeadline: string;
  /** @nullable */
  confirmationDeadline?: string | null;
  isSoloRoom: boolean;
  resaleProhibitionAgreed: boolean;
  /** 비로그인 또는 미참여자면 null */
  myParticipation?: TogetherBuyMyParticipation | null;
  availableActions: TogetherBuyAvailableActions;
  createdAt: string;
}

export interface ApiResponseTogetherBuyRoom {
  success: boolean;
  data: TogetherBuyRoom;
  error: unknown | null;
}

export type TogetherBuyRoomCreatedStatus = typeof TogetherBuyRoomCreatedStatus[keyof typeof TogetherBuyRoomCreatedStatus];


export const TogetherBuyRoomCreatedStatus = {
  RECRUITING: 'RECRUITING',
} as const;

export type TogetherBuyRoomCreatedOrganizer = {
  userId: number;
  /** @nullable */
  nickname: string | null;
};

export type TogetherBuyRoomCreatedStore = {
  storeId: number;
  name: string;
  address: string;
  /** @nullable */
  phoneNumber?: string | null;
};

export type TogetherBuyRoomCreatedProduct = {
  storeProductId: number;
  name: string;
  /** @minimum 0 */
  unitPrice: number;
  /** @minimum 1 */
  minQuantity: number;
  /** @minimum 1 */
  maxQuantity: number;
};

export type TogetherBuyRoomCreatedPickup = {
  date: string;
  slotStart: string;
  slotEnd: string;
  address: string;
};

export type TogetherBuyRoomCreatedProgress = {
  /** @minimum 1 */
  totalQuantity: number;
  /** @minimum 1 */
  minQuantity: number;
  /** @minimum 1 */
  maxQuantity: number;
  /** @minimum 0 */
  remainingQuantity: number;
};

export interface TogetherBuyRoomCreated {
  groupBuyId: number;
  status: TogetherBuyRoomCreatedStatus;
  organizer: TogetherBuyRoomCreatedOrganizer;
  store: TogetherBuyRoomCreatedStore;
  product: TogetherBuyRoomCreatedProduct;
  pickup: TogetherBuyRoomCreatedPickup;
  progress: TogetherBuyRoomCreatedProgress;
  paymentDeadline: string;
  isSoloRoom: boolean;
  resaleProhibitionAgreed: boolean;
  createdAt: string;
}

export interface ApiResponseTogetherBuyRoomCreated {
  success: boolean;
  data: TogetherBuyRoomCreated;
  error: unknown | null;
}

export interface ApiResponseTogetherBuyProgress {
  success: boolean;
  data: TogetherBuyProgress;
  error: unknown | null;
}

export interface TogetherBuyParticipationUpsertRequest {
  /** @minimum 1 */
  quantity: number;
}

export interface TogetherBuyParticipation {
  participationId: number;
  userId: number;
  nickname: string;
  role: TogetherBuyParticipantRole;
  status: TogetherBuyParticipationStatus;
  /** @minimum 1 */
  quantity: number;
  /** 단가 × 수량의 스냅샷 금액 */
  productAmount: number;
  confirmationStatus: TogetherBuyConfirmationStatus;
  /** 잔여 수량 때문에 요청 수량이 자동 조정되었는지 여부 */
  quantityAdjusted: boolean;
  /**
     * 최종 확약 응답 뒤 현재 방 수량이 최소 수량을 충족하는지 여부. 일반 수량 변경·목록 응답에서는 null이다.
     * @nullable
     */
  minimumQuantityMet?: boolean | null;
}

export interface ApiResponseTogetherBuyParticipation {
  success: boolean;
  data: TogetherBuyParticipation;
  error: unknown | null;
}

export interface TogetherBuyParticipantRoster {
  organizerParticipationId: number;
  /** 총대가 항상 첫 번째 항목이다. */
  participants: TogetherBuyParticipation[];
}

export interface ApiResponseTogetherBuyParticipantRoster {
  success: boolean;
  data: TogetherBuyParticipantRoster;
  error: unknown | null;
}

export interface TogetherBuyDashboard {
  groupBuyId: number;
  organizerUserId: number;
  /** @minimum 0 */
  totalQuantity: number;
  /** @minimum 1 */
  minQuantity: number;
  /** @minimum 1 */
  maxQuantity: number;
  /** @minimum 0 */
  remainingQuantity: number;
  minimumQuantityMet: boolean;
  confirmationRequested: boolean;
  /** 매장 정책 변경으로 기존 픽업 일정의 변경이 필요한지 여부 */
  pickupScheduleChangeRequired: boolean;
  /** @nullable */
  confirmationDeadline?: string | null;
  /** @nullable */
  paymentDeadline?: string | null;
}

export interface ApiResponseTogetherBuyDashboard {
  success: boolean;
  data: TogetherBuyDashboard;
  error: unknown | null;
}

export interface TogetherBuyConfirmationRequest {
  /**
     * 생략 시 요청 시각으로부터 1시간 뒤와 모집 마감 중 이른 시각을 사용한다.
     * @nullable
     */
  confirmationDeadline?: string | null;
}

export interface TogetherBuyConfirmationDecisionRequest {
  /** false면 즉시 참여 취소 처리한다. */
  confirmed: boolean;
}

export type TogetherBuyConfirmationStatusProperty = typeof TogetherBuyConfirmationStatusProperty[keyof typeof TogetherBuyConfirmationStatusProperty];


export const TogetherBuyConfirmationStatusProperty = {
  REQUESTED: 'REQUESTED',
} as const;

export interface TogetherBuyConfirmation {
  groupBuyId: number;
  status: TogetherBuyConfirmationStatusProperty;
  confirmationDeadline: string;
  /** @minimum 0 */
  confirmedParticipantCount: number;
  /** @minimum 0 */
  pendingParticipantCount: number;
}

export interface ApiResponseTogetherBuyConfirmation {
  success: boolean;
  data: TogetherBuyConfirmation;
  error: unknown | null;
}

export interface TogetherBuyInviteCreateRequest {
  /**
     * 생략 시 방의 결제 마감시각을 사용한다.
     * @nullable
     */
  expiresAt?: string | null;
}

export interface TogetherBuyInvite {
  inviteToken: string;
  shareUrl: string;
  expiresAt: string;
}

export interface ApiResponseTogetherBuyInvite {
  success: boolean;
  data: TogetherBuyInvite;
  error: unknown | null;
}

export interface TogetherBuyInvitePreview {
  room: TogetherBuyRoom;
  ogTitle: string;
  ogDescription: string;
  /** @nullable */
  ogImageUrl?: string | null;
}

export interface ApiResponseTogetherBuyInvitePreview {
  success: boolean;
  data: TogetherBuyInvitePreview;
  error: unknown | null;
}

export interface OrganizerPaymentAgreements {
  /** 주문 및 결제 동의 */
  orderAndPaymentAgreed: boolean;
  /** 제조 시작 후 취소 불가 동의 */
  productionNoCancellationAgreed: boolean;
  /** 미수령 픽업 정책 동의 */
  noShowPickupPolicyAgreed: boolean;
  /** 개인정보 수집 및 이용 동의 */
  privacyCollectionAgreed: boolean;
  /** 플랫폼 비중개 및 비관여 동의 */
  intermediaryNonInvolvementAgreed: boolean;
}

export interface OrganizerPaymentSellerInfo {
  businessName: string;
  representativeName: string;
  businessRegistrationNumber: string;
  address: string;
  phoneNumber: string;
}

export interface OrganizerPaymentAllocation {
  participationId: number;
  nickname: string;
  /** @minimum 1 */
  quantity: number;
  /** @minimum 0 */
  amount: number;
}

/**
 * @nullable
 */
export type OrganizerPaymentCheckoutBlockingReason = typeof OrganizerPaymentCheckoutBlockingReason[keyof typeof OrganizerPaymentCheckoutBlockingReason] | null;


export const OrganizerPaymentCheckoutBlockingReason = {
  MIN_QUANTITY_NOT_MET: 'MIN_QUANTITY_NOT_MET',
  CONFIRMATION_IN_PROGRESS: 'CONFIRMATION_IN_PROGRESS',
  CONFIRMATION_NOT_COMPLETE: 'CONFIRMATION_NOT_COMPLETE',
  PAYMENT_DEADLINE_PASSED: 'PAYMENT_DEADLINE_PASSED',
  ALREADY_PAID: 'ALREADY_PAID',
} as const;

export interface OrganizerPaymentCheckout {
  groupBuyId: number;
  canCreatePaymentOrder: boolean;
  /** @nullable */
  blockingReason?: OrganizerPaymentCheckoutBlockingReason;
  /** @minimum 1 */
  totalQuantity: number;
  /** @minimum 0 */
  totalAmount: number;
  seller: OrganizerPaymentSellerInfo;
  /** 총대와 확약 참여자의 수량·금액 분담 내역 */
  allocations: OrganizerPaymentAllocation[];
  agreements: OrganizerPaymentAgreements;
}

export interface ApiResponseOrganizerPaymentCheckout {
  success: boolean;
  data: OrganizerPaymentCheckout;
  error: unknown | null;
}

export interface OrganizerPaymentOrderCreateRequest {
  agreements: OrganizerPaymentAgreements;
}

export type OrganizerPaymentOrderCreatedCurrency = typeof OrganizerPaymentOrderCreatedCurrency[keyof typeof OrganizerPaymentOrderCreatedCurrency];


export const OrganizerPaymentOrderCreatedCurrency = {
  KRW: 'KRW',
} as const;

export interface OrganizerPaymentOrderCreated {
  paymentOrderId: number;
  /** PortOne 결제 요청 식별자 */
  merchantUid: string;
  orderName: string;
  /** @minimum 0 */
  amount: number;
  currency: OrganizerPaymentOrderCreatedCurrency;
  /**
     * 매장 서브몰 직정산에 쓰이는 PG 판매자 식별자
     * @nullable
     */
  storeSubmallMerchantId?: string | null;
}

export interface ApiResponseOrganizerPaymentOrderCreated {
  success: boolean;
  data: OrganizerPaymentOrderCreated;
  error: unknown | null;
}

export interface OrganizerPaymentConfirmationRequest {
  paymentOrderId: number;
  /** PortOne 결제 완료 식별자 */
  paymentId: string;
}

export interface OrganizerPaymentConfirmed {
  groupBuyId: number;
  status: TogetherBuyRoomStatus;
  paidAt: string;
  /** PG 결제 영수증 조회 URL */
  receiptUrl: string;
  settlementStarted: boolean;
}

export interface ApiResponseOrganizerPaymentConfirmed {
  success: boolean;
  data: OrganizerPaymentConfirmed;
  error: unknown | null;
}

export type TogetherBuySettlementStatus = typeof TogetherBuySettlementStatus[keyof typeof TogetherBuySettlementStatus];


export const TogetherBuySettlementStatus = {
  NOT_STARTED: 'NOT_STARTED',
  AWAITING_ACCOUNT: 'AWAITING_ACCOUNT',
  OPEN: 'OPEN',
  CLOSED: 'CLOSED',
  OVERDUE: 'OVERDUE',
} as const;

export type TogetherBuyTransferStatus = typeof TogetherBuyTransferStatus[keyof typeof TogetherBuyTransferStatus];


export const TogetherBuyTransferStatus = {
  PENDING: 'PENDING',
  SUBMITTED: 'SUBMITTED',
  CONFIRMED: 'CONFIRMED',
  UNPAID: 'UNPAID',
} as const;

export interface TogetherBuySettlementAccountUpsertRequest {
  bankCode: string;
  bankName: string;
  /**
     * @minLength 4
     * @maxLength 50
     */
  accountNumber: string;
  accountHolder: string;
  /** 확약 완료 참여자에게 정산 계좌정보를 제공하는 것에 대한 동의 */
  thirdPartyProvisionAgreed: true;
}

export interface TogetherBuySettlementAccount {
  bankCode: string;
  bankName: string;
  accountHolder: string;
  /**
     * 정산 기간의 확약 완료 참여자 또는 총대에게만 전체 값이 제공된다.
     * @nullable
     */
  accountNumber?: string | null;
  accountNumberMasked: string;
  visibleToCurrentUser: boolean;
}

export interface TogetherBuySettlementTransfer {
  transferId: number;
  participationId: number;
  nickname: string;
  /** @minimum 0 */
  expectedAmount: number;
  status: TogetherBuyTransferStatus;
  /** @nullable */
  depositorName?: string | null;
  /** @nullable */
  submittedAt?: string | null;
  /** @nullable */
  confirmedAt?: string | null;
  /**
     * @minimum 0
     * @maximum 3
     */
  reminderCount: number;
  /** @nullable */
  nextReminderAvailableAt?: string | null;
}

export interface TogetherBuySettlement {
  groupBuyId: number;
  status: TogetherBuySettlementStatus;
  /** 픽업일 24시간 전. 미송금 금액은 총대 부담으로 기록된다. */
  settlementDeadline: string;
  accountVisible: boolean;
  account?: TogetherBuySettlementAccount | null;
  /** @minimum 0 */
  totalExpectedAmount: number;
  /** @minimum 0 */
  totalSubmittedAmount: number;
  /** @minimum 0 */
  totalConfirmedAmount: number;
  myTransfer?: TogetherBuySettlementTransfer | null;
  /** 총대에게는 전체 목록, 참여자에게는 자신의 항목만 반환한다. */
  transfers: TogetherBuySettlementTransfer[];
}

export interface ApiResponseTogetherBuySettlement {
  success: boolean;
  data: TogetherBuySettlement;
  error: unknown | null;
}

export interface TogetherBuyTransferSubmissionRequest {
  /**
     * 실제 이체자명. 닉네임과 금액 접미어 표기를 권장한다.
     * @maxLength 30
     */
  depositorName: string;
}

export interface TogetherBuyTransferReviewRequest {
  /** true면 입금 확인, false면 다시 미확인 상태로 되돌린다. */
  confirmed: boolean;
}

export interface ApiResponseTogetherBuySettlementTransfer {
  success: boolean;
  data: TogetherBuySettlementTransfer;
  error: unknown | null;
}

export type TogetherBuyReportType = typeof TogetherBuyReportType[keyof typeof TogetherBuyReportType];


export const TogetherBuyReportType = {
  FRAUD_SUSPICION: 'FRAUD_SUSPICION',
  UNPAID_SETTLEMENT: 'UNPAID_SETTLEMENT',
  INAPPROPRIATE_BEHAVIOR: 'INAPPROPRIATE_BEHAVIOR',
} as const;

export type TogetherBuyReportStatus = typeof TogetherBuyReportStatus[keyof typeof TogetherBuyReportStatus];


export const TogetherBuyReportStatus = {
  RECEIVED: 'RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  RESOLVED: 'RESOLVED',
  CLOSED: 'CLOSED',
} as const;

export interface TogetherBuyReportCreateRequest {
  groupBuyId: number;
  reportedUserId: number;
  type: TogetherBuyReportType;
  /**
     * @minLength 1
     * @maxLength 2000
     */
  description: string;
}

export interface TogetherBuyReportReceipt {
  ticketId: number;
  ticketNumber: string;
  type: TogetherBuyReportType;
  status: TogetherBuyReportStatus;
  createdAt: string;
}

export interface ApiResponseTogetherBuyReportReceipt {
  success: boolean;
  data: TogetherBuyReportReceipt;
  error: unknown | null;
}

export interface TogetherBuyReportGuidance {
  /** 플랫폼은 참여자 간 송금을 중개하거나 직접 환불하지 않는다는 안내문 */
  platformPolicy: string;
  /** 경찰청 사이버범죄 신고 안내 URL */
  cyberCrimeReportUrl: string;
}

export interface ApiResponseTogetherBuyReportGuidance {
  success: boolean;
  data: TogetherBuyReportGuidance;
  error: unknown | null;
}

export type TogetherBuyPickupGuideRoomPickupStatus = typeof TogetherBuyPickupGuideRoomPickupStatus[keyof typeof TogetherBuyPickupGuideRoomPickupStatus];


export const TogetherBuyPickupGuideRoomPickupStatus = {
  SCHEDULED: 'SCHEDULED',
  AVAILABLE: 'AVAILABLE',
  USED: 'USED',
  EXPIRED: 'EXPIRED',
} as const;

export interface TogetherBuyPickupGuide {
  groupBuyId: number;
  organizer: TogetherBuyOrganizer;
  store: TogetherBuyStore;
  product: TogetherBuyProduct;
  pickup: TogetherBuyPickup;
  /** @minimum 1 */
  totalQuantity: number;
  /**
     * 참여자에게만 노출할 총대 연락 수단
     * @nullable
     */
  organizerContact?: string | null;
  qrAvailableAt: string;
  roomPickupStatus: TogetherBuyPickupGuideRoomPickupStatus;
}

export interface ApiResponseTogetherBuyPickupGuide {
  success: boolean;
  data: TogetherBuyPickupGuide;
  error: unknown | null;
}

export interface TogetherBuyPickupQr {
  groupBuyId: number;
  /**
     * 활성 시에만 제공하는 방 단위 1회용 QR 토큰
     * @nullable
     */
  qrCode?: string | null;
  availableAt: string;
  active: boolean;
  used: boolean;
  /** @nullable */
  usedAt?: string | null;
}

export interface ApiResponseTogetherBuyPickupQr {
  success: boolean;
  data: TogetherBuyPickupQr;
  error: unknown | null;
}

export interface TogetherBuyReceipt {
  groupBuyId: number;
  participationId: number;
  receivedAt: string;
}

export interface ApiResponseTogetherBuyReceipt {
  success: boolean;
  data: TogetherBuyReceipt;
  error: unknown | null;
}

export interface TodayOrganizerPickup {
  groupBuyId: number;
  productName: string;
  storeName: string;
  pickup: TogetherBuyPickup;
  qrActive: boolean;
}

export type ApiResponseTodayOrganizerPickupsData = {
  pickups: TodayOrganizerPickup[];
};

export interface ApiResponseTodayOrganizerPickups {
  success: boolean;
  data: ApiResponseTodayOrganizerPickupsData;
  error: unknown | null;
}

export interface ShakeQrSettingUpdateRequest {
  enabled: boolean;
}

export interface ShakeQrSetting {
  enabled: boolean;
  /** 오늘 총대 픽업 대상이 있어 QR 열기 동작을 수행할 수 있는지 여부 */
  canOpenTodayPickupQr: boolean;
}

export interface ApiResponseShakeQrSetting {
  success: boolean;
  data: ShakeQrSetting;
  error: unknown | null;
}

export type TogetherBuyMyPageCardNextAction = typeof TogetherBuyMyPageCardNextAction[keyof typeof TogetherBuyMyPageCardNextAction];


export const TogetherBuyMyPageCardNextAction = {
  NONE: 'NONE',
  JOIN_ROOM: 'JOIN_ROOM',
  CONFIRM_PARTICIPATION: 'CONFIRM_PARTICIPATION',
  PAY_AS_ORGANIZER: 'PAY_AS_ORGANIZER',
  REGISTER_SETTLEMENT_ACCOUNT: 'REGISTER_SETTLEMENT_ACCOUNT',
  TRANSFER_TO_ORGANIZER: 'TRANSFER_TO_ORGANIZER',
  CHECK_TRANSFER: 'CHECK_TRANSFER',
  VIEW_PICKUP_GUIDE: 'VIEW_PICKUP_GUIDE',
  SHOW_PICKUP_QR: 'SHOW_PICKUP_QR',
  MARK_RECEIVED: 'MARK_RECEIVED',
} as const;

export interface TogetherBuyMyPageCard {
  groupBuyId: number;
  productName: string;
  /** @nullable */
  productImageUrl?: string | null;
  storeName: string;
  pickup: TogetherBuyPickup;
  /** @minimum 1 */
  myQuantity: number;
  /** @minimum 0 */
  myAmount: number;
  roomStatus: TogetherBuyRoomStatus;
  confirmationStatus: TogetherBuyConfirmationStatus;
  nextAction: TogetherBuyMyPageCardNextAction;
  /** @nullable */
  nextActionDueAt?: string | null;
}

export interface TogetherBuyMyPage {
  segment: TogetherBuyMyPageSegment;
  content: TogetherBuyMyPageCard[];
  /** @minimum 0 */
  page: number;
  /** @minimum 1 */
  size: number;
  /** @minimum 0 */
  totalPages: number;
  /** @minimum 0 */
  totalElements: number;
  hasNext: boolean;
}

export interface ApiResponseTogetherBuyMyPage {
  success: boolean;
  data: TogetherBuyMyPage;
  error: unknown | null;
}

export interface TogetherBuyMyPageSummary {
  /** @minimum 0 */
  inProgressCount: number;
  /** @minimum 0 */
  pickupCount: number;
  /** @minimum 0 */
  completedOrCancelledCount: number;
}

export interface ApiResponseTogetherBuyMyPageSummary {
  success: boolean;
  data: TogetherBuyMyPageSummary;
  error: unknown | null;
}

export interface TogetherBuyReportItem {
  ticketId: number;
  ticketNumber: string;
  groupBuyId: number;
  type: TogetherBuyReportType;
  status: TogetherBuyReportStatus;
  createdAt: string;
}

export type ApiResponseTogetherBuyReportPageData = {
  content: TogetherBuyReportItem[];
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
  hasNext: boolean;
};

export interface ApiResponseTogetherBuyReportPage {
  success: boolean;
  data: ApiResponseTogetherBuyReportPageData;
  error: unknown | null;
}

export type OrganizerRefundItemStatus = typeof OrganizerRefundItemStatus[keyof typeof OrganizerRefundItemStatus];


export const OrganizerRefundItemStatus = {
  REQUESTED: 'REQUESTED',
  APPROVED: 'APPROVED',
  COMPLETED: 'COMPLETED',
  REJECTED: 'REJECTED',
} as const;

export interface OrganizerRefundItem {
  refundId: number;
  groupBuyId: number;
  productName: string;
  storeName: string;
  /** @minimum 0 */
  amount: number;
  status: OrganizerRefundItemStatus;
  requestedAt: string;
  /** @nullable */
  completedAt?: string | null;
}

export type ApiResponseOrganizerRefundPageData = {
  content: OrganizerRefundItem[];
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
  hasNext: boolean;
};

export interface ApiResponseOrganizerRefundPage {
  success: boolean;
  data: ApiResponseOrganizerRefundPageData;
  error: unknown | null;
}

export type ApiResponseRoomPickupVerificationDataRoomPickupStatus = typeof ApiResponseRoomPickupVerificationDataRoomPickupStatus[keyof typeof ApiResponseRoomPickupVerificationDataRoomPickupStatus];


export const ApiResponseRoomPickupVerificationDataRoomPickupStatus = {
  USED: 'USED',
} as const;

export type ApiResponseRoomPickupVerificationData = {
  groupBuyId: number;
  roomPickupStatus: ApiResponseRoomPickupVerificationDataRoomPickupStatus;
  pickedUpAt: string;
  /** @nullable */
  pickupProcessedByUserId?: number | null;
};

export interface ApiResponseRoomPickupVerification {
  success: boolean;
  data: ApiResponseRoomPickupVerificationData;
  error: unknown | null;
}

export interface AdminTransactionRestrictionReleaseRequest {
  /** @maxLength 500 */
  reason: string;
}

export type OrganizerTransactionHistoryPageSummary = {
  organizerUserId: number;
  completedCount: number;
  unfulfilledCount: number;
};

export type OrganizerTransactionHistoryPageContentItemOutcome = typeof OrganizerTransactionHistoryPageContentItemOutcome[keyof typeof OrganizerTransactionHistoryPageContentItemOutcome];


export const OrganizerTransactionHistoryPageContentItemOutcome = {
  COMPLETED: 'COMPLETED',
  UNFULFILLED: 'UNFULFILLED',
} as const;

export type OrganizerTransactionHistoryPageContentItem = {
  groupBuyId: number;
  productName: string;
  outcome: OrganizerTransactionHistoryPageContentItemOutcome;
  occurredAt: string;
};

export interface OrganizerTransactionHistoryPage {
  summary: OrganizerTransactionHistoryPageSummary;
  content: OrganizerTransactionHistoryPageContentItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export type TransactionRestrictionPageContentItemRestrictionType = typeof TransactionRestrictionPageContentItemRestrictionType[keyof typeof TransactionRestrictionPageContentItemRestrictionType];


export const TransactionRestrictionPageContentItemRestrictionType = {
  PARTICIPATION: 'PARTICIPATION',
  ROOM_OPENING: 'ROOM_OPENING',
} as const;

export type TransactionRestrictionPageContentItemReason = typeof TransactionRestrictionPageContentItemReason[keyof typeof TransactionRestrictionPageContentItemReason];


export const TransactionRestrictionPageContentItemReason = {
  UNPAID_THRESHOLD: 'UNPAID_THRESHOLD',
  DUPLICATE_SETTLEMENT_ACCOUNT: 'DUPLICATE_SETTLEMENT_ACCOUNT',
  RAPID_ROOM_CREATION: 'RAPID_ROOM_CREATION',
} as const;

export type TransactionRestrictionPageContentItemStatus = typeof TransactionRestrictionPageContentItemStatus[keyof typeof TransactionRestrictionPageContentItemStatus];


export const TransactionRestrictionPageContentItemStatus = {
  ACTIVE: 'ACTIVE',
  RELEASED: 'RELEASED',
} as const;

export type TransactionRestrictionPageContentItem = {
  id: number;
  userId: number;
  /** @nullable */
  nickname?: string | null;
  restrictionType: TransactionRestrictionPageContentItemRestrictionType;
  reason: TransactionRestrictionPageContentItemReason;
  status: TransactionRestrictionPageContentItemStatus;
  triggeredAt: string;
  /** @nullable */
  releasedAt?: string | null;
  /** @nullable */
  releaseReason?: string | null;
};

export interface TransactionRestrictionPage {
  content: TransactionRestrictionPageContentItem[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface ApiResponseOrganizerTransactionHistoryPage {
  success: boolean;
  data: OrganizerTransactionHistoryPage;
  error: unknown | null;
}

export interface ApiResponseTransactionRestrictionPage {
  success: boolean;
  data: TransactionRestrictionPage;
  error: unknown | null;
}

/**
 * 성공 (데이터 없음)
 */
export type SuccessNoDataResponse = ApiResponseEmpty;

/**
 * 잘못된 요청
 */
export type BadRequestResponse = ApiResponseError;

/**
 * 인증 실패
 */
export type UnauthorizedResponse = ApiResponseError;

/**
 * 권한 없음
 */
export type ForbiddenResponse = ApiResponseError;

/**
 * 리소스 없음
 */
export type NotFoundResponse = ApiResponseError;

/**
 * 상태 충돌
 */
export type ConflictResponse = ApiResponseError;

/**
 * 요청 횟수 초과
 */
export type TooManyRequestsResponse = ApiResponseError;

/**
 * 페이지 번호 (1부터 시작)
 */
export type PageParameter = number;

export type SizeParameter = number;

export type GetApiV1UsersNicknameAvailabilityParams = {
/**
 * 2~10자, 한글/영문/숫자만 허용
 * @minLength 2
 * @maxLength 10
 * @pattern ^[A-Za-z0-9가-힣]{2,10}$
 */
nickname: string;
};

export type GetApiV1AuthEmailAvailabilityParams = {
email: string;
};

export type GetApiV1GroupBuysParams = {
/**
 * 전체/마감임박/달성임박 단일 선택 칩
 */
filter?: GetApiV1GroupBuysFilter;
/**
 * 지역/세부지역 통합 필터 (복수 선택, 최대 10개, 예: SEOUL_ALL / SEOUL_GANGNAM_YEOKSAM_SAMSEONG)
 * @maxItems 10
 */
districts?: DistrictType[];
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1GroupBuysFilter = typeof GetApiV1GroupBuysFilter[keyof typeof GetApiV1GroupBuysFilter];


export const GetApiV1GroupBuysFilter = {
  ALL: 'ALL',
  CLOSING_SOON: 'CLOSING_SOON',
  ALMOST_ACHIEVED: 'ALMOST_ACHIEVED',
} as const;

export type GetApiV1GroupBuysProgressParams = {
/**
 * 조회할 공구 ID 목록 (양수 ID만 허용, 최대 20개)
 * @maxItems 20
 */
ids: number[];
};

export type PostApiV1SearchBody = {
  /** @minLength 1 */
  keyword: string;
};

export type GetApiV1StoresSearchParams = {
/**
 * 매장명 또는 주소 검색어
 * @minLength 1
 */
keyword: string;
};

export type GetApiV1ProductsParams = {
categoryCodes?: string[];
districts?: string[];
pickupThisWeek?: boolean;
smallQuantity?: boolean;
newOnly?: boolean;
sort?: GetApiV1ProductsSort;
/**
 * @nullable
 */
cursor?: string | null;
/**
 * @minimum 1
 * @maximum 100
 */
limit?: number;
};

export type GetApiV1ProductsSort = typeof GetApiV1ProductsSort[keyof typeof GetApiV1ProductsSort];


export const GetApiV1ProductsSort = {
  LATEST: 'LATEST',
  PRICE_LOW: 'PRICE_LOW',
  MIN_QUANTITY: 'MIN_QUANTITY',
  TOGETHER_POPULAR: 'TOGETHER_POPULAR',
} as const;

export type PostApiV1GroupBuyOpenRequestsBody = {
  /**
     * 알림 신청 대상 지역(동/구 등)
     * @maxLength 50
     */
  region: string;
  /**
     * 알림 신청 대상 상품명
     * @maxLength 100
     */
  productName: string;
};

export type GetApiV1WishlistsParams = {
/**
 * LATEST=최근 찜한 순 / POPULAR=진행 중인 함께 사기 방이 많은 순 / PRICE_ASC=낮은 단가 순
 */
sort?: GetApiV1WishlistsSort;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1WishlistsSort = typeof GetApiV1WishlistsSort[keyof typeof GetApiV1WishlistsSort];


export const GetApiV1WishlistsSort = {
  LATEST: 'LATEST',
  POPULAR: 'POPULAR',
  PRICE_ASC: 'PRICE_ASC',
} as const;

export type GetApiV1AdminDashboardUnconfirmedOrdersParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminDashboardUrgentRefundsParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminOrdersParams = {
/**
 * OVERDUE_48H=48시간 초과, PENDING=확정 대기, CONFIRMED=확정 완료, ALL=전체
 */
status?: GetApiV1AdminOrdersStatus;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminOrdersStatus = typeof GetApiV1AdminOrdersStatus[keyof typeof GetApiV1AdminOrdersStatus];


export const GetApiV1AdminOrdersStatus = {
  OVERDUE_48H: 'OVERDUE_48H',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  ALL: 'ALL',
} as const;

export type GetApiV1AdminCsTicketsParams = {
/**
 * RECEIVED=접수, IN_PROGRESS=처리중, COMPLETED=완료, ALL=전체
 */
status?: GetApiV1AdminCsTicketsStatus;
/**
 * 티켓 ID, 제목, 소비자 닉네임/이메일/전화번호, 공구명 검색어
 */
keyword?: string;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminCsTicketsStatus = typeof GetApiV1AdminCsTicketsStatus[keyof typeof GetApiV1AdminCsTicketsStatus];


export const GetApiV1AdminCsTicketsStatus = {
  RECEIVED: 'RECEIVED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  ALL: 'ALL',
} as const;

export type GetApiV1NotificationsParams = {
/**
 * 역할별 알림 탭 필터. 지정하지 않으면 전체 알림을 조회한다.
- `TOGETHER`: 함께 사기 방 참여·결제·정산 관련 알림
- `SETTLEMENT`: 송금 요청·확인·정산 리마인드 관련 알림
- `PICKUP`: 픽업 일정·QR·수령 확인 관련 알림
- `WISH`: 찜 상품 마감·달성 관련 알림
- 사장님 역할은 기존 `TODAY_PICKUP`, `REMINDER`, `CONFIRMED`, `CANCELLED` 필터를 사용한다.

 */
category?: GetApiV1NotificationsCategory;
/**
 * 다음 페이지 조회 커서. 형식: `{occurredAt}|{id}`
 */
cursor?: string;
/**
 * 조회 개수 (1~100, 기본 20)
 * @minimum 1
 * @maximum 100
 */
limit?: number;
};

export type GetApiV1NotificationsCategory = typeof GetApiV1NotificationsCategory[keyof typeof GetApiV1NotificationsCategory];


export const GetApiV1NotificationsCategory = {
  ALL: 'ALL',
  TOGETHER: 'TOGETHER',
  SETTLEMENT: 'SETTLEMENT',
  PICKUP: 'PICKUP',
  WISH: 'WISH',
  APPLY: 'APPLY',
  REQUEST: 'REQUEST',
  TODAY_PICKUP: 'TODAY_PICKUP',
  REMINDER: 'REMINDER',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export type GetApiV1UsersMeParticipationsParams = {
/**
 * IN_PROGRESS=진행 중 / PICKUP_WAITING=픽업 대기 / PICKUP_COMPLETED=픽업 완료 / CANCELLED_OR_REFUNDED=환불·취소
 */
status: GetApiV1UsersMeParticipationsStatus;
};

export type GetApiV1UsersMeParticipationsStatus = typeof GetApiV1UsersMeParticipationsStatus[keyof typeof GetApiV1UsersMeParticipationsStatus];


export const GetApiV1UsersMeParticipationsStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  PICKUP_WAITING: 'PICKUP_WAITING',
  PICKUP_COMPLETED: 'PICKUP_COMPLETED',
  CANCELLED_OR_REFUNDED: 'CANCELLED_OR_REFUNDED',
} as const;

export type GetApiV1UsersMeParticipationsInProgressParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1UsersMeParticipationsPickupWaitingParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1OwnerGroupBuysManageParams = {
/**
 * 상태 필터 (기본값 ALL)
 */
filter?: GetApiV1OwnerGroupBuysManageFilter;
};

export type GetApiV1OwnerGroupBuysManageFilter = typeof GetApiV1OwnerGroupBuysManageFilter[keyof typeof GetApiV1OwnerGroupBuysManageFilter];


export const GetApiV1OwnerGroupBuysManageFilter = {
  ALL: 'ALL',
  IN_PROGRESS: 'IN_PROGRESS',
  ACHIEVED: 'ACHIEVED',
  ENDED: 'ENDED',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
} as const;

export type GetApiV1OwnerSettlementsMonthlySummaryParams = {
year: number;
/**
 * @minimum 1
 * @maximum 12
 */
month: number;
};

export type GetApiV1OwnerSettlementsItemsParams = {
/**
 * @minimum 2000
 * @maximum 2100
 */
year: number;
/**
 * @minimum 1
 * @maximum 12
 */
month: number;
};

export type GetApiV1OwnerSettlementsRefundRequestsParams = {
tab?: GetApiV1OwnerSettlementsRefundRequestsTab;
};

export type GetApiV1OwnerSettlementsRefundRequestsTab = typeof GetApiV1OwnerSettlementsRefundRequestsTab[keyof typeof GetApiV1OwnerSettlementsRefundRequestsTab];


export const GetApiV1OwnerSettlementsRefundRequestsTab = {
  ALL: 'ALL',
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
} as const;

export type GetApiV1OwnerGroupBuyRequestsParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1OwnerReservationsParams = {
status?: GetApiV1OwnerReservationsStatus;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1OwnerReservationsStatus = typeof GetApiV1OwnerReservationsStatus[keyof typeof GetApiV1OwnerReservationsStatus];


export const GetApiV1OwnerReservationsStatus = {
  ALL: 'ALL',
  WAITING: 'WAITING',
  COMPLETED: 'COMPLETED',
} as const;

export type GetApiV1AdminGroupBuyRequestsParams = {
status?: GetApiV1AdminGroupBuyRequestsStatus;
/**
 * 요청 ID, 상품명, 가게명, 요청자 닉네임/이메일/전화번호 검색어
 */
keyword?: string;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminGroupBuyRequestsStatus = typeof GetApiV1AdminGroupBuyRequestsStatus[keyof typeof GetApiV1AdminGroupBuyRequestsStatus];


export const GetApiV1AdminGroupBuyRequestsStatus = {
  ALL: 'ALL',
  REQUEST_RECEIVED: 'REQUEST_RECEIVED',
  IN_REVIEW: 'IN_REVIEW',
  STORE_CONFIRMING: 'STORE_CONFIRMING',
  COMPLETED: 'COMPLETED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type GetApiV1AdminOwnerGroupBuyRequestsParams = {
/**
 * 미입력 시 전체 조회
 */
status?: GetApiV1AdminOwnerGroupBuyRequestsStatus;
/**
 * 요청 ID, 공구명, 사장님 닉네임, 매장명 검색어
 */
keyword?: string;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminOwnerGroupBuyRequestsStatus = typeof GetApiV1AdminOwnerGroupBuyRequestsStatus[keyof typeof GetApiV1AdminOwnerGroupBuyRequestsStatus];


export const GetApiV1AdminOwnerGroupBuyRequestsStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export type GetApiV1AdminRefundRequestsParams = {
/**
 * 전체 / 검토 대기 / 처리 중 / 승인 완료 / 거절
 */
tab?: GetApiV1AdminRefundRequestsTab;
/**
 * 전체 / 달성 전 자유 취소 / 달성 후 취소 / 픽업 기간 미수령 / 사장님 귀책 취소 / 목표 미달성 / 분쟁·하차 환불
 */
caseFilter?: GetApiV1AdminRefundRequestsCaseFilter;
/**
 * 요청 ID, 소비자명, 공구명 검색어
 */
keyword?: string;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminRefundRequestsTab = typeof GetApiV1AdminRefundRequestsTab[keyof typeof GetApiV1AdminRefundRequestsTab];


export const GetApiV1AdminRefundRequestsTab = {
  ALL: 'ALL',
  REVIEW_PENDING: 'REVIEW_PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export type GetApiV1AdminRefundRequestsCaseFilter = typeof GetApiV1AdminRefundRequestsCaseFilter[keyof typeof GetApiV1AdminRefundRequestsCaseFilter];


export const GetApiV1AdminRefundRequestsCaseFilter = {
  ALL: 'ALL',
  PRE_ACHIEVEMENT_FREE_CANCEL: 'PRE_ACHIEVEMENT_FREE_CANCEL',
  POST_ACHIEVEMENT_CANCEL: 'POST_ACHIEVEMENT_CANCEL',
  PICKUP_PERIOD_NO_SHOW: 'PICKUP_PERIOD_NO_SHOW',
  OWNER_FAULT_CANCEL: 'OWNER_FAULT_CANCEL',
  TARGET_NOT_MET: 'TARGET_NOT_MET',
  DISPUTE_OR_DROPOUT_REFUND: 'DISPUTE_OR_DROPOUT_REFUND',
} as const;

export type GetApiV1AdminSettlementsDashboardParams = {
year: number;
/**
 * @minimum 1
 * @maximum 12
 */
month: number;
};

export type GetApiV1AdminSettlementsParams = {
year: number;
/**
 * @minimum 1
 * @maximum 12
 */
month: number;
/**
 * SCHEDULED=정산 예정, COMPLETED=정산 완료, ALL=전체
 */
status?: GetApiV1AdminSettlementsStatus;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminSettlementsStatus = typeof GetApiV1AdminSettlementsStatus[keyof typeof GetApiV1AdminSettlementsStatus];


export const GetApiV1AdminSettlementsStatus = {
  SCHEDULED: 'SCHEDULED',
  COMPLETED: 'COMPLETED',
  ALL: 'ALL',
} as const;

export type GetApiV1StoresStoreIdPickupAvailabilityParams = {
/**
 * 조회 시작일. 생략하면 서버 기준 오늘이다.
 */
from?: string;
/**
 * 조회 종료일. 생략하면 매장 최대 리드타임까지다.
 */
to?: string;
};

export type GetApiV1UsersMeTogetherBuysParams = {
segment: TogetherBuyMyPageSegment;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1UsersMeReportsParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1UsersMeOrganizerRefundsParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1OrganizersOrganizerIdTransactionHistoryParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1UsersMeTransactionRestrictionsParams = {
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminTransactionRestrictionsParams = {
status?: GetApiV1AdminTransactionRestrictionsStatus;
/**
 * 페이지 번호 (1부터 시작)
 * @minimum 1
 */
page?: PageParameter;
/**
 * @maximum 100
 */
size?: SizeParameter;
};

export type GetApiV1AdminTransactionRestrictionsStatus = typeof GetApiV1AdminTransactionRestrictionsStatus[keyof typeof GetApiV1AdminTransactionRestrictionsStatus];


export const GetApiV1AdminTransactionRestrictionsStatus = {
  ACTIVE: 'ACTIVE',
  RELEASED: 'RELEASED',
} as const;

