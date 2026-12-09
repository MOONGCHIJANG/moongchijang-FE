/* /* eslint-disable *\/ */
/**
 * // 이 파일은 Orval이 자동 생성합니다. 직접 수정하지 마세요.
 */
import type {
  ApiResponseTogetherBuyReportGuidance,
  ApiResponseTogetherBuyReportReceipt,
  BadRequestResponse,
  ConflictResponse,
  TogetherBuyReportCreateRequest
} from '../api.schemas';

import { customFetch } from '../../custom-fetch';

/**
 * 사기 의심, 미정산, 부적절 행위를 기존 CS 티켓으로 접수한다. 플랫폼은 참여자 간 송금을 중개하거나 환불하지 않는다.
 * @summary 함께 사기 신고 접수
 */
export type postApiV1CsTicketsReportsResponse201 = {
  data: ApiResponseTogetherBuyReportReceipt
  status: 201
}

export type postApiV1CsTicketsReportsResponse400 = {
  data: BadRequestResponse
  status: 400
}

export type postApiV1CsTicketsReportsResponse409 = {
  data: ConflictResponse
  status: 409
}

export type postApiV1CsTicketsReportsResponseSuccess = (postApiV1CsTicketsReportsResponse201) & {
  headers: Headers;
};
export type postApiV1CsTicketsReportsResponseError = (postApiV1CsTicketsReportsResponse400 | postApiV1CsTicketsReportsResponse409) & {
  headers: Headers;
};

export type postApiV1CsTicketsReportsResponse = (postApiV1CsTicketsReportsResponseSuccess | postApiV1CsTicketsReportsResponseError)

export const getPostApiV1CsTicketsReportsUrl = () => {




  return `/api/v1/cs-tickets/reports`
}

export const postApiV1CsTicketsReports = async (togetherBuyReportCreateRequest: TogetherBuyReportCreateRequest, options?: RequestInit): Promise<postApiV1CsTicketsReportsResponse> => {

  return customFetch<postApiV1CsTicketsReportsResponse>(getPostApiV1CsTicketsReportsUrl(),
  {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      togetherBuyReportCreateRequest,)
  }
);}


/**
 * 송금 분쟁 시 플랫폼의 비중개 원칙, 신고 범위, 경찰청 사이버범죄 신고 경로를 반환한다.
 * @summary 신고 및 분쟁 안내 조회
 */
export type getApiV1CsTicketsReportGuidanceResponse200 = {
  data: ApiResponseTogetherBuyReportGuidance
  status: 200
}

export type getApiV1CsTicketsReportGuidanceResponseSuccess = (getApiV1CsTicketsReportGuidanceResponse200) & {
  headers: Headers;
};
;

export type getApiV1CsTicketsReportGuidanceResponse = (getApiV1CsTicketsReportGuidanceResponseSuccess)

export const getGetApiV1CsTicketsReportGuidanceUrl = () => {




  return `/api/v1/cs-tickets/report-guidance`
}

export const getApiV1CsTicketsReportGuidance = async ( options?: RequestInit): Promise<getApiV1CsTicketsReportGuidanceResponse> => {

  return customFetch<getApiV1CsTicketsReportGuidanceResponse>(getGetApiV1CsTicketsReportGuidanceUrl(),
  {
    ...options,
    method: 'GET'


  }
);}


