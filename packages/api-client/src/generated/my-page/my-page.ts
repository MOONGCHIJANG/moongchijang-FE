/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import type {
  ApiResponseInProgressParticipationPage,
  ApiResponseMypageGroupBuyRequestList,
  ApiResponseMypageParticipationList,
  ApiResponseOrganizerRefundPage,
  ApiResponsePickupWaitingParticipationPage,
  ApiResponseRefundList,
  ApiResponseTabCounts,
  ApiResponseTogetherBuyMyPage,
  ApiResponseTogetherBuyMyPageSummary,
  ApiResponseTogetherBuyReportPage,
  BadRequestResponse,
  GetApiV1UsersMeOrganizerRefundsParams,
  GetApiV1UsersMeParticipationsInProgressParams,
  GetApiV1UsersMeParticipationsParams,
  GetApiV1UsersMeParticipationsPickupWaitingParams,
  GetApiV1UsersMeReportsParams,
  GetApiV1UsersMeTogetherBuysParams,
  UnauthorizedResponse
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';

/**
 * v2에서는 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 내 참여 내역 상태별 조회 (v1 레거시)
 */
export type getApiV1UsersMeParticipationsResponse200 = {
  data: ApiResponseMypageParticipationList
  status: 200
}

export type getApiV1UsersMeParticipationsResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type getApiV1UsersMeParticipationsResponseSuccess = (getApiV1UsersMeParticipationsResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeParticipationsResponseError = (getApiV1UsersMeParticipationsResponse400) & {
  headers: Headers;
};

export type getApiV1UsersMeParticipationsResponse = (getApiV1UsersMeParticipationsResponseSuccess | getApiV1UsersMeParticipationsResponseError)

export const getGetApiV1UsersMeParticipationsUrl = (params: GetApiV1UsersMeParticipationsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/participations?${stringifiedParams}` : `/api/v1/users/me/participations`
}

export const getApiV1UsersMeParticipations = async (params: GetApiV1UsersMeParticipationsParams, options?: RequestInit): Promise<getApiV1UsersMeParticipationsResponse> => {

  return customFetch<getApiV1UsersMeParticipationsResponse>(getGetApiV1UsersMeParticipationsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * v2에서는 모집·결제·정산을 하나의 `IN_PROGRESS` 구간으로 보는 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 진행 중 탭 참여 공구 목록 조회 (v1 레거시)
 */
export type getApiV1UsersMeParticipationsInProgressResponse200 = {
  data: ApiResponseInProgressParticipationPage
  status: 200
}

export type getApiV1UsersMeParticipationsInProgressResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1UsersMeParticipationsInProgressResponseSuccess = (getApiV1UsersMeParticipationsInProgressResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeParticipationsInProgressResponseError = (getApiV1UsersMeParticipationsInProgressResponse401) & {
  headers: Headers;
};

export type getApiV1UsersMeParticipationsInProgressResponse = (getApiV1UsersMeParticipationsInProgressResponseSuccess | getApiV1UsersMeParticipationsInProgressResponseError)

export const getGetApiV1UsersMeParticipationsInProgressUrl = (params?: GetApiV1UsersMeParticipationsInProgressParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/participations/in-progress?${stringifiedParams}` : `/api/v1/users/me/participations/in-progress`
}

export const getApiV1UsersMeParticipationsInProgress = async (params?: GetApiV1UsersMeParticipationsInProgressParams, options?: RequestInit): Promise<getApiV1UsersMeParticipationsInProgressResponse> => {

  return customFetch<getApiV1UsersMeParticipationsInProgressResponse>(getGetApiV1UsersMeParticipationsInProgressUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * v2에서는 `PICKUP` 구간의 `GET /api/v1/users/me/together-buys`를 사용한다.
 * @deprecated
 * @summary 픽업 대기 탭 참여 완료 공구 이력 조회 (v1 레거시)
 */
export type getApiV1UsersMeParticipationsPickupWaitingResponse200 = {
  data: ApiResponsePickupWaitingParticipationPage
  status: 200
}

export type getApiV1UsersMeParticipationsPickupWaitingResponse401 = {
  data: UnauthorizedResponse
  status: 401
}

export type getApiV1UsersMeParticipationsPickupWaitingResponseSuccess = (getApiV1UsersMeParticipationsPickupWaitingResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeParticipationsPickupWaitingResponseError = (getApiV1UsersMeParticipationsPickupWaitingResponse401) & {
  headers: Headers;
};

export type getApiV1UsersMeParticipationsPickupWaitingResponse = (getApiV1UsersMeParticipationsPickupWaitingResponseSuccess | getApiV1UsersMeParticipationsPickupWaitingResponseError)

export const getGetApiV1UsersMeParticipationsPickupWaitingUrl = (params?: GetApiV1UsersMeParticipationsPickupWaitingParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/participations/pickup-waiting?${stringifiedParams}` : `/api/v1/users/me/participations/pickup-waiting`
}

export const getApiV1UsersMeParticipationsPickupWaiting = async (params?: GetApiV1UsersMeParticipationsPickupWaitingParams, options?: RequestInit): Promise<getApiV1UsersMeParticipationsPickupWaitingResponse> => {

  return customFetch<getApiV1UsersMeParticipationsPickupWaitingResponse>(getGetApiV1UsersMeParticipationsPickupWaitingUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * @summary 내 공구 개설 요청 내역 조회
 */
export type getApiV1UsersMeGroupBuyRequestsResponse200 = {
  data: ApiResponseMypageGroupBuyRequestList
  status: 200
}

export type getApiV1UsersMeGroupBuyRequestsResponseSuccess = (getApiV1UsersMeGroupBuyRequestsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeGroupBuyRequestsResponse = (getApiV1UsersMeGroupBuyRequestsResponseSuccess)

export const getGetApiV1UsersMeGroupBuyRequestsUrl = () => {




  return `/api/v1/users/me/group-buy-requests`
}

export const getApiV1UsersMeGroupBuyRequests = async ( options?: RequestInit): Promise<getApiV1UsersMeGroupBuyRequestsResponse> => {

  return customFetch<getApiV1UsersMeGroupBuyRequestsResponse>(getGetApiV1UsersMeGroupBuyRequestsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * v2에서는 `GET /api/v1/users/me/together-buys/summary`를 사용한다.
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */
export type getApiV1UsersMeTabsCountsResponse200 = {
  data: ApiResponseTabCounts
  status: 200
}

export type getApiV1UsersMeTabsCountsResponseSuccess = (getApiV1UsersMeTabsCountsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeTabsCountsResponse = (getApiV1UsersMeTabsCountsResponseSuccess)

export const getGetApiV1UsersMeTabsCountsUrl = () => {




  return `/api/v1/users/me/tabs/counts`
}

export const getApiV1UsersMeTabsCounts = async ( options?: RequestInit): Promise<getApiV1UsersMeTabsCountsResponse> => {

  return customFetch<getApiV1UsersMeTabsCountsResponse>(getGetApiV1UsersMeTabsCountsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * v2에서는 `GET /api/v1/users/me/together-buys/summary`를 사용한다.
 * @deprecated
 * @summary 마이페이지 탭별 건수 조회 (v1 레거시)
 */
export type getApiV1MypageSummaryResponse200 = {
  data: ApiResponseTabCounts
  status: 200
}

export type getApiV1MypageSummaryResponseSuccess = (getApiV1MypageSummaryResponse200) & {
  headers: Headers;
};
;

export type getApiV1MypageSummaryResponse = (getApiV1MypageSummaryResponseSuccess)

export const getGetApiV1MypageSummaryUrl = () => {




  return `/api/v1/mypage/summary`
}

export const getApiV1MypageSummary = async ( options?: RequestInit): Promise<getApiV1MypageSummaryResponse> => {

  return customFetch<getApiV1MypageSummaryResponse>(getGetApiV1MypageSummaryUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * v2에서는 총대 예외 환불만 `GET /api/v1/users/me/organizer-refunds`로 제공한다.
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시)
 */
export type getApiV1MypageRefundsResponse200 = {
  data: ApiResponseRefundList
  status: 200
}

export type getApiV1MypageRefundsResponseSuccess = (getApiV1MypageRefundsResponse200) & {
  headers: Headers;
};
;

export type getApiV1MypageRefundsResponse = (getApiV1MypageRefundsResponseSuccess)

export const getGetApiV1MypageRefundsUrl = () => {




  return `/api/v1/mypage/refunds`
}

export const getApiV1MypageRefunds = async ( options?: RequestInit): Promise<getApiV1MypageRefundsResponse> => {

  return customFetch<getApiV1MypageRefundsResponse>(getGetApiV1MypageRefundsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * v2에서는 총대 예외 환불만 `GET /api/v1/users/me/organizer-refunds`로 제공한다.
 * @deprecated
 * @summary 내 환불 내역 조회 (v1 레거시 alias)
 */
export type getApiV1UsersMeRefundsResponse200 = {
  data: ApiResponseRefundList
  status: 200
}

export type getApiV1UsersMeRefundsResponseSuccess = (getApiV1UsersMeRefundsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeRefundsResponse = (getApiV1UsersMeRefundsResponseSuccess)

export const getGetApiV1UsersMeRefundsUrl = () => {




  return `/api/v1/users/me/refunds`
}

export const getApiV1UsersMeRefunds = async ( options?: RequestInit): Promise<getApiV1UsersMeRefundsResponse> => {

  return customFetch<getApiV1UsersMeRefundsResponse>(getGetApiV1UsersMeRefundsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * @summary 내 공구 개설 요청 내역 조회
 */
export type getApiV1MypageGroupBuyRequestsResponse200 = {
  data: ApiResponseMypageGroupBuyRequestList
  status: 200
}

export type getApiV1MypageGroupBuyRequestsResponseSuccess = (getApiV1MypageGroupBuyRequestsResponse200) & {
  headers: Headers;
};
;

export type getApiV1MypageGroupBuyRequestsResponse = (getApiV1MypageGroupBuyRequestsResponseSuccess)

export const getGetApiV1MypageGroupBuyRequestsUrl = () => {




  return `/api/v1/mypage/group-buy-requests`
}

export const getApiV1MypageGroupBuyRequests = async ( options?: RequestInit): Promise<getApiV1MypageGroupBuyRequestsResponse> => {

  return customFetch<getApiV1MypageGroupBuyRequestsResponse>(getGetApiV1MypageGroupBuyRequestsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * v2 마이페이지의 함께 사기 탭을 위한 목록이다. 구간은 `IN_PROGRESS`(모집·결제·정산), `PICKUP`, `COMPLETED_OR_CANCELLED` 세 가지다.
카드에는 상품·매장·픽업일시·내 수량·내 금액·방 상태·확약 상태·다음 행동을 포함한다.

 * @summary 내 함께 사기 방 목록 조회
 */
export type getApiV1UsersMeTogetherBuysResponse200 = {
  data: ApiResponseTogetherBuyMyPage
  status: 200
}

export type getApiV1UsersMeTogetherBuysResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type getApiV1UsersMeTogetherBuysResponseSuccess = (getApiV1UsersMeTogetherBuysResponse200) & {
  headers: Headers;
};
export type getApiV1UsersMeTogetherBuysResponseError = (getApiV1UsersMeTogetherBuysResponse400) & {
  headers: Headers;
};

export type getApiV1UsersMeTogetherBuysResponse = (getApiV1UsersMeTogetherBuysResponseSuccess | getApiV1UsersMeTogetherBuysResponseError)

export const getGetApiV1UsersMeTogetherBuysUrl = (params: GetApiV1UsersMeTogetherBuysParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/together-buys?${stringifiedParams}` : `/api/v1/users/me/together-buys`
}

export const getApiV1UsersMeTogetherBuys = async (params: GetApiV1UsersMeTogetherBuysParams, options?: RequestInit): Promise<getApiV1UsersMeTogetherBuysResponse> => {

  return customFetch<getApiV1UsersMeTogetherBuysResponse>(getGetApiV1UsersMeTogetherBuysUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * @summary 내 함께 사기 탭별 건수 조회
 */
export type getApiV1UsersMeTogetherBuysSummaryResponse200 = {
  data: ApiResponseTogetherBuyMyPageSummary
  status: 200
}

export type getApiV1UsersMeTogetherBuysSummaryResponseSuccess = (getApiV1UsersMeTogetherBuysSummaryResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeTogetherBuysSummaryResponse = (getApiV1UsersMeTogetherBuysSummaryResponseSuccess)

export const getGetApiV1UsersMeTogetherBuysSummaryUrl = () => {




  return `/api/v1/users/me/together-buys/summary`
}

export const getApiV1UsersMeTogetherBuysSummary = async ( options?: RequestInit): Promise<getApiV1UsersMeTogetherBuysSummaryResponse> => {

  return customFetch<getApiV1UsersMeTogetherBuysSummaryResponse>(getGetApiV1UsersMeTogetherBuysSummaryUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * CS 티켓 중 함께 사기 신고 유형만 반환한다. 신고 횟수는 본인에게만 노출한다.
 * @summary 내 함께 사기 신고 내역 조회
 */
export type getApiV1UsersMeReportsResponse200 = {
  data: ApiResponseTogetherBuyReportPage
  status: 200
}

export type getApiV1UsersMeReportsResponseSuccess = (getApiV1UsersMeReportsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeReportsResponse = (getApiV1UsersMeReportsResponseSuccess)

export const getGetApiV1UsersMeReportsUrl = (params?: GetApiV1UsersMeReportsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/reports?${stringifiedParams}` : `/api/v1/users/me/reports`
}

export const getApiV1UsersMeReports = async (params?: GetApiV1UsersMeReportsParams, options?: RequestInit): Promise<getApiV1UsersMeReportsResponse> => {

  return customFetch<getApiV1UsersMeReportsResponse>(getGetApiV1UsersMeReportsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


/**
 * 매장 귀책으로 발생한 총대 결제 건의 예외 환불 내역만 반환한다. 참여자 개인 환불 내역은 v2에서 제공하지 않는다.
 * @summary 총대 예외 환불 내역 조회
 */
export type getApiV1UsersMeOrganizerRefundsResponse200 = {
  data: ApiResponseOrganizerRefundPage
  status: 200
}

export type getApiV1UsersMeOrganizerRefundsResponseSuccess = (getApiV1UsersMeOrganizerRefundsResponse200) & {
  headers: Headers;
};
;

export type getApiV1UsersMeOrganizerRefundsResponse = (getApiV1UsersMeOrganizerRefundsResponseSuccess)

export const getGetApiV1UsersMeOrganizerRefundsUrl = (params?: GetApiV1UsersMeOrganizerRefundsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/users/me/organizer-refunds?${stringifiedParams}` : `/api/v1/users/me/organizer-refunds`
}

export const getApiV1UsersMeOrganizerRefunds = async (params?: GetApiV1UsersMeOrganizerRefundsParams, options?: RequestInit): Promise<getApiV1UsersMeOrganizerRefundsResponse> => {

  return customFetch<getApiV1UsersMeOrganizerRefundsResponse>(getGetApiV1UsersMeOrganizerRefundsUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}


