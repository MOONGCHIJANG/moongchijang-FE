// 알림 v2 화면용 임시 데이터. 서버 API가 나오면 Orval 훅으로 교체하고 이 파일을 삭제합니다.
// 운영 빌드에서 가짜 데이터가 노출되지 않도록 개발 환경에서만 값을 채웁니다.

import {
  NotificationDeeplinkType,
  NotificationSection,
  NotificationType,
  type NotificationItemResponse,
} from '@moongchijang/api-client/generated/api.schemas';

export type NotificationV2Category = 'TOGETHER' | 'SETTLEMENT';

// 알림 API에 아직 없는 v2 필드
export type NotificationItem = NotificationItemResponse & {
  v2Category?: NotificationV2Category;
  actionLabel?: string;
};

const isDev = process.env.NODE_ENV !== 'production';

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 3_600_000).toISOString();

const V2_NOTIFICATIONS: NotificationItem[] = [
  {
    id: -1,
    type: NotificationType.APPLY,
    title: '최소 수량을 넘었어요!',
    body: '두쫀쿠 오리지널 17개, 지금 결제할 수 있어요',
    isRead: false,
    occurredAt: hoursAgo(0),
    deeplinkType: NotificationDeeplinkType.GROUPBUY_DETAIL,
    deeplinkParams: { groupBuyId: '1' },
    section: NotificationSection.TODAY,
    v2Category: 'TOGETHER',
    actionLabel: '결제하기',
  },
  {
    id: -2,
    type: NotificationType.APPLY,
    title: '총대님이 결제했어요',
    body: '버터떡 플레인 정산금을 총대님께 보내주세요',
    isRead: false,
    occurredAt: hoursAgo(3),
    deeplinkType: NotificationDeeplinkType.GROUPBUY_DETAIL,
    deeplinkParams: { groupBuyId: '2' },
    section: NotificationSection.TODAY,
    v2Category: 'SETTLEMENT',
    actionLabel: '송금하기',
  },
  {
    id: -3,
    type: NotificationType.APPLY,
    title: '새 참여자가 담았어요',
    body: '두쫀쿠 오리지널 방에 3개가 더 담겼어요.',
    isRead: true,
    occurredAt: hoursAgo(12),
    deeplinkType: NotificationDeeplinkType.GROUPBUY_DETAIL,
    deeplinkParams: { groupBuyId: '1' },
    section: NotificationSection.YESTERDAY,
    v2Category: 'TOGETHER',
    actionLabel: '방 보기',
  },
];

export function useNotificationPlaceholder() {
  return {
    v2Notifications: isDev ? V2_NOTIFICATIONS : [],
  };
}
