# Communication

라이브 화면과 영상 위에서 쓰는 요소예요. 대부분 **어두운 배경 위**를 전제로 해요.

## LiveBadge
```tsx
<LiveBadge size="md" />   // 63×28
<LiveBadge size="sm" />   // 53×24
```
팝 심볼 + LIVE 레터링 · status/live. 텍스트를 바꾸지 않아요.

## StatusBadge · ViewerCount
```tsx
<StatusBadge>다시보기</StatusBadge>
<StatusBadge tone="glass" size="sm">준비중</StatusBadge>
<ViewerCount count={7931} />   // 👁 7,931
```
| prop | 값 | 기본 |
|---|---|---|
| `tone` | `overlay` (영상 위) · `glass` (밝은 이미지 위) | `overlay` |
| `size` | `sm` 24 · `md` 28 | `md` |
| `icon` | `IconName` | – |

## Avatar
```tsx
<Avatar src={url} name="나연" size="md" />
<Avatar name="pop" size="xs" />   // 이미지가 없거나 깨지면 첫 글자
```
`xs` 24 · `sm` 32 · `md` 40 · `lg` 48.

## ChatMessage
```tsx
<ChatMessage nickname="mintcandy" message="오늘 몇 시까지 해요" avatar={url} />
<ChatMessage layout="inline" nickname="popper22" message="재입고 되나요" />
```
닉네임 text/inverse-secondary · 메시지 text/inverse. 라이브에서는 "댓글"이 아니라 "채팅"이라고 불러요.

## ChatInput
```tsx
<ChatInput onSend={(text) => send(text)} />
```
글래스 pill 40px. 글자가 있으면 보내기 버튼이 lime으로 바뀌어요. 기본 placeholder는 "셀러에게 바로 물어보세요".

## LiveHeader
```tsx
<LiveHeader name="NayeonKIM6" avatar={url} viewers={1284} showFollow onFollow={follow} onClose={close} />
```
호스트(아바타 + 팔로우 마크 + 이름) · LIVE · 시청자 수 · 닫기(Overlay 40).

## LiveActionRail
```tsx
<LiveActionRail onLike={countLike} onShare={share} onProducts={openSheet} />
```
오른쪽 세로 레일 · 아이콘 32 · 간격 24. 좋아요는 눌린 상태가 없어요. 인터랙티브 로티처럼 누를 때마다 하트에서 팝콘 2개가 랜덤으로 나와요(Figma › Patterns › Live 모션 · 한 개당 2초). 빠르게 여러 번 누르면 팝콘이 겹쳐서 잔상처럼 쌓여요. 분홍 눌림 상태는 카드의 찜에만 써요. 채팅 버튼은 Figma와 같이 기본으로 숨겨져 있어요(`showChat`).
