# LivePop Design System

라이브팝 구매자 앱을 만드는 디자인 시스템입니다.
**Figma 컴포넌트·변수와 React 컴포넌트·CSS 토큰이 같은 이름과 같은 값을 씁니다.**

| 어디서 | 무엇을 |
|---|---|
| Figma | `Live-Pop` 파일 › **👉 4. UI 디자인 시스템** (Foundations · Components · Patterns) |
| React | `livepop-ui-1.0.0.tgz` — 컴포넌트 34종 + 아이콘 27종 + 토큰 + 폰트 |
| 미리보기 | `preview/index.html` — 모든 컴포넌트를 한 페이지에서 눌러볼 수 있어요 |
| 문서 | `docs/foundations` · `docs/components` · `docs/patterns` · `examples/` |
| AI 코딩툴 | `AGENTS.md` · `claude/livepop-ui/SKILL.md` |

---

## 3분 시작하기

### 1. 설치
```bash
npm i ./livepop-ui-1.0.0.tgz
```
React 18 이상이 필요해요. 사내 npm 레지스트리에 올리면 `npm i livepop-ui`로 바꾸면 됩니다.

### 2. 스타일 한 줄
```tsx
// main.tsx 또는 app/layout.tsx 에서 한 번만
import 'livepop-ui/styles.css';
```
`styles.css` 안에 토큰 변수 · 타입 클래스 · 컴포넌트 스타일 · 폰트(@font-face)가 모두 들어 있어요.

### 3. 컴포넌트 쓰기
```tsx
import { Button, LiveCardThumbnail, NavBar } from 'livepop-ui';

<Button variant="primary" size="lg" fullWidth>159,600원 결제하기</Button>
```

### 4. 직접 스타일이 필요할 때
```css
.my-card { background: var(--lp-color-bg-default); border-radius: var(--lp-radius-2xl); }
```
```js
// tailwind.config.js (선택)
module.exports = { presets: [require('livepop-ui/tailwind-preset')] };
```
```ts
import { tokens } from 'livepop-ui/tokens';
```

---

## 컴포넌트 목록

| 그룹 | 컴포넌트 | 문서 |
|---|---|---|
| Actions | Button · IconButton · TextButton · SocialButton | [actions](docs/components/actions.md) |
| Selection | Chip · Checkbox · Radio · QuantityStepper | [selection](docs/components/selection.md) |
| Communication | LiveBadge · StatusBadge · ViewerCount · Avatar · ChatMessage · ChatInput · LiveHeader · LiveActionRail | [communication](docs/components/communication.md) |
| Text inputs | TextField · SearchField | [inputs](docs/components/inputs.md) |
| Navigation | NavBar · TopBar · BottomBar · SectionHeader | [navigation](docs/components/navigation.md) |
| Containment | LiveCardFeature · LiveCardThumbnail · LiveListItem · LiveProductCard · ProductListItem · OrderItem · BottomSheet · Toast · InfoRow · PriceRow · RecentSearchRow · BrandItem | [containment](docs/components/containment.md) |
| Icons | Icon · Logo · AppIcon · 전체 아이콘 2436개 (`livepop-ui/icons`) | [icons](docs/components/icons.md) · [icons-all](docs/components/icons-all.md) |

### 파비콘 · 앱 아이콘

우리 파비콘과 앱 아이콘은 피그마 **App icon** 컴포넌트 하나로 써요 (라임 바탕 + 라임 블랙 심볼 · 256 기준 radius 80 · 코너 스무딩 60%).

- 파일: `livepop-ui/brand/` → `favicon.ico` · `favicon.svg` · `apple-touch-icon.png` (180) · `icon-192.png` · `icon-512.png` · `icon-maskable-512.png` · `app-icon-1024.png` · `app-icon-square-1024.png` (스토어 제출용 정사각) · `site.webmanifest`
- `<head>` 태그: `livepop-ui/brand/head.html` 복사
- 화면 안에서: `<AppIcon size={48} />`
- 설치 스크립트가 `public/`에 자동으로 넣어줘요


화면 조합은 [docs/patterns](docs/patterns/screens.md)와 [examples/](examples) 에 있어요.

---

## 토큰 구조

```
Primitive  lime · aqua · pink · neutral · red · amber · green · alpha   (화면에 직접 사용 금지)
    │ alias
Semantic   bg/* · text/* · icon/* · border/* · status/* · feedback/* · depth/*
    │
Component  livepop-ui 컴포넌트 (Figma 컴포넌트와 1:1)
```

| 종류 | 코드 |
|---|---|
| Color | `--lp-color-{group}-{name}` 예) `--lp-color-bg-brand` |
| Space | `--lp-space-{0…160}` |
| Radius | `--lp-radius-{xs…5xl · full}` |
| Shadow · Blur | `--lp-shadow-{xs…2xl}` · `--lp-blur-glass` · `--lp-blur-progressive` |
| Type | `.lp-text-{display · heading · title · body · label · caption}-*` |

Figma Dev Mode에서 변수를 선택하면 같은 CSS 변수 이름이 보여요.

---

## 값 바꾸는 방법

1. `scripts/build_tokens.py` 값 수정 → `python3 scripts/build_tokens.py` (tokens/ · build/ 재생성)
2. Figma 변수도 같은 값으로 수정
3. 패키지 다시 만들기
   ```bash
   cd packages/livepop-ui && npm install && npm run build && npm pack
   ```
4. 미리보기 갱신: `node preview/build.mjs`

`build/` 와 `packages/livepop-ui/dist/` 는 생성물이라 직접 고치지 않아요.

---

## 폴더

```
디자인시스템/
├── README.md · CHANGELOG.md · AGENTS.md
├── livepop-ui-1.0.0.tgz    설치용 패키지
├── preview/                컴포넌트 미리보기 (index.html)
├── packages/livepop-ui/    React 컴포넌트 소스
├── docs/foundations        색 · 타입 · 간격 · 라디우스 · 그림자 · 아이콘
├── docs/components         컴포넌트별 props와 사용법
├── docs/patterns           화면 조합
├── examples/               피그마 패턴 9개 화면 코드 (tsx) + 샘플 사진
├── patterns/               피그마 패턴 화면 이미지 9장 (참고용)
├── claude/                 Claude Code용 스킬
├── tokens/ · build/        토큰 원본과 생성물
├── scripts/                build_tokens.py
└── assets/fonts            PP Nikkei Journal Ultrabold · Pretendard 400/500/600
```
