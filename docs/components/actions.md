# Actions

Figma › Components › Actions

## Button
```tsx
<Button variant="primary" size="lg">구매하기</Button>
<Button variant="secondary" size="md" icon>담기</Button>
<Button variant="primary" size="lg" fullWidth disabled>품절</Button>
```
| prop | 값 | 기본 | 설명 |
|---|---|---|---|
| `variant` | `primary` · `secondary` · `tertiary` | `primary` | lime CTA · 다크 · 그레이 |
| `size` | `sm` 32 · `md` 40 · `lg` 48 | `lg` | 높이(px) |
| `icon` | `IconName` · `true` | – | 앞 아이콘. `true`면 plus-circle |
| `fullWidth` | boolean | – | 부모 너비로 늘리기 |
| `disabled` | boolean | – | bg/disabled + text/disabled |

- 라디우스는 모두 `full`. Hover · Pressed 색은 토큰(`*-hover` · `*-pressed`)으로 자동이에요.
- 한 화면에 Primary는 하나만 써요.

## IconButton
```tsx
<IconButton icon="outline-x" label="닫기" variant="overlay" size="md" />
```
| prop | 값 | 기본 |
|---|---|---|
| `icon` | `IconName` | 필수 |
| `label` | string (스크린리더용) | 필수 |
| `variant` | `primary` · `secondary` · `tertiary` · `overlay` | `tertiary` |
| `size` | `xs` 24 · `sm` 32 · `md` 40 · `lg` 48 | `md` |

`overlay`는 영상 위에 쓰는 반투명 글래스예요(bg/overlay + blur 40).

## TextButton
```tsx
<TextButton onClick={...}>비밀번호 찾기</TextButton>
```
Label/md · text/secondary · padding 8/4.

## SocialButton
```tsx
<SocialButton brand="kakao" />                 // pill 112×48
<SocialButton brand="apple" shape="circle" />  // 56
<SocialButton brand="google" shape="label" />  // 전체 너비 + "Google로 계속하기"
```

## PressFeedback
```tsx
// 앱 최상단에 한 번
<PressFeedback />
```
- 누르고 있는 동안은 CSS `:active`로 작아져요. 트랙패드 탭처럼 아주 짧게 누르면 그 상태가 한두 프레임만 지나가서 안 보여요.
- `PressFeedback`은 110ms보다 짧은 탭을 감지해 한 번 작아졌다가 스프링으로 돌아오게 해요. 버튼 0.96 · 큰 버튼 0.975 · 카드 0.985.
- 동작 줄이기 설정이 켜져 있으면 아무것도 하지 않아요. React 없이 쓰려면 `installPressFeedback()`을 부르고 반환된 함수로 정리해요.
