# Color

팝 라임이 메인, 아쿠아 블루·라이브 핑크가 보조입니다. 각 브랜드 컬러는 **페어 다크 컬러와 한 쌍**으로 씁니다.
Figma: ❖ Foundations › Colors 프레임 · 컬렉션 `Primitives`, `Color`

## Brand pairs (가이드 원본 · 변경 금지)
| 브랜드 컬러 | 페어 | Semantic |
|---|---|---|
| Pop Lime `#C5F655` (lime/300) | Lime Black `#0C1B04` (lime/950) | `bg/brand` · `text/on-lime` |
| Aqua Blue `#7DFAF3` (aqua/300) | Aqua Black `#0D2322` (aqua/950) | `bg/aqua` · `text/on-aqua` |
| Live Pink `#F969B3` (pink/500) | Pink Black `#2B111E` (pink/950) | `bg/pink` · `text/on-pink` |

Neutral은 가이드 그레이를 고정점으로 씁니다: Light Gray = neutral/100, Gray = 500, Dark Gray = 700, Lime Black = 950, White = 0.

## Palette
`lime · aqua · pink · neutral · red · amber · green` 각 50–950, `alpha/dark|light` 투명도 단계.
Primitive는 Semantic 토큰을 정의할 때만 참조하고, 화면에 직접 쓰지 않습니다.

## Semantic
| 그룹 | 용도 | 주요 토큰 |
|---|---|---|
| `bg/*` | 면 | default · subtle · muted · emphasis · inverse · brand(+hover/pressed/subtle) · aqua · pink · overlay · glass |
| `text/*` | 글자 | primary · secondary · tertiary · placeholder · disabled · inverse · inverse-secondary · brand · **brand-inverse** · on-lime/aqua/pink · error/success/warning |
| `icon/*` | 아이콘 | primary · secondary · disabled · inverse · on-lime · brand · **brand-inverse** |
| `border/*` | 선 | default · subtle · strong · inverse · brand · **brand-inverse** · focus · error |

> **다크 표면(`bg/inverse`, Lime Black) 위의 네온**은 `*/brand-inverse`(lime/300)를 씁니다. `text/brand`·`icon/brand`는 밝은 배경용 진한 라임이라 다크 표면에 쓰지 않습니다.
| `status/*` | 방송 상태 | live / upcoming / replay + 각 on-* |
| `feedback/*` | 시스템 피드백 | error · warning · success · info (+ subtle) |

## Do
- 라임 위 텍스트·아이콘은 `text/on-lime`, `icon/on-lime`
- 상태 변화는 같은 계열의 다음 단계 사용 (brand → brand-hover → brand-pressed)
- 영상·이미지 위 요소는 `bg/overlay` + `Blur/overlay`

## Don't
- 라임·아쿠아·핑크 위에 흰색/회색 글자
- 브랜드 컬러 세 가지를 한 컴포넌트에 동시 사용
- hex 직접 입력, Primitive 직접 바인딩

## 필요한 색이 없을 때

필요한데 없는 색은 **그 자리에서 시맨틱 변수로 추가합니다.** 작업을 멈추고 기다리지 않습니다.

1. Figma `Color` 컬렉션에 새 변수를 만들고, 값은 **원색 변수(Primitives)를 별칭으로 연결**합니다. hex를 직접 넣지 않습니다.
2. 이름은 `{그룹}/{역할}` 규칙을 따릅니다. 그룹은 `bg` · `text` · `icon` · `border` · `status` · `feedback`, 역할은 쓰임새로 짓습니다 (예: `text/brand-inverse`). 색 이름(`text/lime`)은 쓰지 않습니다.
3. 다크 표면용이면 `-inverse`, 눌림·호버 상태면 `-hover` · `-pressed`를 붙입니다.
4. 추가한 변수는 정기 점검 때 토큰 원본(`scripts/build_tokens.py`)에 옮기고 코드에 반영합니다.
