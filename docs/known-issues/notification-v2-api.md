# 알림 API에 v2 카테고리(함께 사기·정산)와 인라인 액션이 없음

## 무엇이 다른지

- 기능명세 v2 7.1.1: 알림 필터는 `전체 / 함께 사기 / 정산 / 픽업 / 찜`입니다(기존 신청·요청 칩 삭제).
- 기능명세 v2 7.1.3: 알림 카드에 인라인 액션 버튼(`방 보기`, `초대하기`, `결제하기`, `송금하기`, `QR 열기`, `받았어요`)이 있습니다.
- 실제 API: `GetApiV1NotificationsCategory`의 소비자 값은 `ALL`, `WISH`, `APPLY`, `PICKUP`, `REQUEST`뿐이고, `NotificationItemResponse`에는 함께 사기·정산 분류나 액션을 나타내는 필드가 없습니다.

그래서 현재 화면은 아래처럼 동작합니다.

- 운영 빌드: 탭은 `전체 / 픽업 / 찜` 3종만 노출합니다. 신청·요청 알림은 `전체`에서만 보입니다.
- 개발 환경(`NODE_ENV`가 `production`이 아닐 때. `next dev`, 테스트, Storybook 포함): 탭 5종을 모두 노출합니다. 함께 사기·정산 알림은 API가 없어 `useNotificationPlaceholder`의 임시 데이터로 채우며, `전체` 탭에는 API 목록 뒤에 덧붙입니다. 피드 홈의 `useFeedHomePlaceholder`와 같은 방식입니다.
- 인라인 액션은 임시 데이터의 `actionLabel`이 있을 때만 표시하며, 누르면 카드와 같은 딥링크로 이동합니다.

## 어디서 확인했는지

- `packages/api-client/src/generated/api.schemas.ts`의 `GetApiV1NotificationsCategory`, `GetApiV1NotificationsParams`, `NotificationItemResponse`
- 임시 데이터와 타입: `apps/web/src/app/(pages)/notifications/_hooks/useNotificationPlaceholder.ts`
- 사용처: 같은 라우트의 `_components/NoticeClient.tsx`(탭), `_components/NoticeItem.tsx`(아이콘·액션 표시)

## 왜 지금 우리 코드에서 고치면 안 되는지

카테고리 값과 필드 이름은 백엔드 명세가 정합니다. `v2Category`·`actionLabel`은 프론트가 임시로 붙인 이름이라 실서버 요청·응답에 쓰면 스펙 추측이 됩니다. 그래서 요청에는 쓰지 않고, 임시 데이터는 개발 환경에서만 보이게 해 운영에는 노출하지 않습니다.

임시 알림은 서버에 없는 항목입니다. 눌렀을 때 보내는 읽음 처리 요청에는 서버가 오류를 돌려주고, 읽음 상태는 바뀌지 않습니다. 화면에는 오류가 표시되지 않습니다.

## 언제/누가 해결해야 하는지

백엔드가 알림 v2(함께 사기·정산 카테고리, 인라인 액션 정보)를 명세에 반영하고 Orval 생성 코드가 갱신되면 프론트에서 아래를 함께 처리합니다.

- `useNotificationPlaceholder.ts`를 삭제하고 생성 타입·Orval 훅으로 교체
- 탭의 개발 환경 분기를 제거하고 서버 카테고리로 조회
- 인라인 액션별 이동 경로·동작 연결
