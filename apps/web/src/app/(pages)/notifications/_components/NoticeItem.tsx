import Image from 'next/image';
import React from 'react';
import { useRouter } from 'next/navigation';
import { NotificationDeeplinkType } from '@moongchijang/api-client/generated/api.schemas';
import {
  formatNotificationTime,
  resolveDeeplinkPath,
  resolveIcon,
} from '@/lib/notice';
import { usePatchApiV1NotificationsNotificationIdRead } from '@moongchijang/api-client/hooks/notification/notification';
import { useQueryClient } from '@tanstack/react-query';
import { logEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import type {
  NotificationItem,
  NotificationV2Category,
} from '../_hooks/useNotificationPlaceholder';

function resolveNotificationType(
  deeplinkType: NotificationDeeplinkType,
): 'group_open' | 'pickup_reminder' | 'request_result' {
  if (deeplinkType === NotificationDeeplinkType.PICKUP_GUIDE)
    return 'pickup_reminder';
  if (deeplinkType === NotificationDeeplinkType.REQUEST_STATUS)
    return 'request_result';
  return 'group_open';
}

const V2_ICON: Record<NotificationV2Category, string> = {
  TOGETHER: 'party',
  SETTLEMENT: 'money',
};

const ICON_SIZE: Record<string, { width: number; height: number }> = {
  money: { width: 17.77, height: 18.18 },
};

type NoticeItemProps = {
  item: NotificationItem;
};

const NoticeItem = ({ item }: NoticeItemProps) => {
  const { id, title, body, isRead, occurredAt, section, actionLabel } = item;
  const router = useRouter();
  const queryClient = useQueryClient();
  const timeLabel = formatNotificationTime(occurredAt, section);
  const textColor = isRead ? 'text-text-subtle-inverse' : 'text-text-subtle';
  const icon = item.v2Category
    ? V2_ICON[item.v2Category]
    : resolveIcon(item.triggerType, item.deeplinkType);
  const iconSize = ICON_SIZE[icon] ?? { width: 20, height: 20 };

  const { mutate: markAsRead } = usePatchApiV1NotificationsNotificationIdRead({
    mutation: {
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ['/api/v1/notifications'] });
      },
    },
  });

  const handleClick = () => {
    const path = resolveDeeplinkPath(
      item.triggerType,
      item.deeplinkType,
      item.deeplinkParams,
    );
    logEvent('notification_click', {
      notification_type: resolveNotificationType(item.deeplinkType),
    });
    if (!isRead) {
      markAsRead({ notificationId: id });
    }
    router.push(path);
  };

  return (
    <button
      className="px-p7 py-g4 flex gap-5.5 items-center border-b border-b-border-natural w-full cursor-pointer"
      onClick={handleClick}
    >
      <span className="flex size-5 shrink-0 items-center justify-center">
        <Image
          src={`/icons/notifications/${icon}.svg`}
          alt=""
          width={iconSize.width}
          height={iconSize.height}
        />
      </span>
      <div className="flex flex-1 flex-col gap-g3">
        <div className="flex">
          <div className="flex flex-col gap-g3 flex-1 items-start">
            <p className={`${textColor} body-md-semibold`}>{title}</p>
            <p
              className={`${textColor} caption-sm-regular line-clamp-2 text-left`}
            >
              {body}
            </p>
          </div>
          <p className="text-text-subtle-inverse caption-sm-regular min-w-15 text-right">
            {timeLabel}
          </p>
        </div>
        {/* 인라인 액션(명세 7.1.3). 전용 동작이 생길 때까지 표시만 함 */}
        {actionLabel && (
          <span
            className={cn(
              'w-full rounded-large border px-g5 py-g2 text-center caption-xs-bold',
              isRead
                ? 'border-border-default bg-surface-white text-text-subtle-inverse'
                : 'border-border-brand bg-surface-brand-lighter text-text-brand',
            )}
          >
            {actionLabel}
          </span>
        )}
      </div>
    </button>
  );
};

export default NoticeItem;
