# Icons

```tsx
<Icon name="outline-heart" />            // 24
<Icon name="fill-heart" size={20} />
<Logo type="wordmark" height={24} />     // symbol · wordmark · live
```
- 색은 `currentColor`를 따라가요. 부모에 `color: var(--lp-color-icon-primary)` 같은 토큰을 주세요.
- `outline-*` = 기본 상태 · `fill-*` = 선택 상태.
- 크기 16 · 20 · 24 · 32.

## 들어 있는 아이콘 (27)
`fill-check-bold` `fill-check-circle` `fill-heart` `fill-home` `fill-message-dots-circle` `fill-plus-circle` `fill-search` `fill-share` `fill-shopping-bag` `fill-x-circle`
`outline-arrow-left` `outline-arrow-right` `outline-arrow-up` `outline-bell` `outline-check-bold` `outline-chevron-right` `outline-clock` `outline-heart` `outline-minus` `outline-plus` `outline-plus-circle` `outline-search` `outline-shopping-bag` `outline-user` `outline-x` `outline-x-close` `solid-eye`

## 아이콘 추가하기
1. Figma 아이콘 컴포넌트를 SVG로 내보내기
2. 색을 `fill="currentColor"`로 바꿔 `packages/livepop-ui/src/icons/{fill|outline}-이름.svg`로 저장
3. `npm run build` — `gen-icons.mjs`가 타입까지 자동으로 만들어요

## AppIcon (favicon · app icon)

The single source for the LIVEPOP favicon and app icon. Figma: **App icon** component on the DS page under Logo.

```tsx
import { AppIcon } from 'livepop-ui';
<AppIcon size={48} />            // rounded, as designed (radius 80/256, smoothing 60%)
<AppIcon size={48} shape="square" /> // full bleed, for OS masks
```

| Prop | Type | Default |
|---|---|---|
| size | number | 48 |
| shape | 'rounded' \| 'square' | 'rounded' |

Files in `livepop-ui/brand/`: `favicon.ico` (16/32/48), `favicon.svg`, `apple-touch-icon.png` (180, square, iOS masks it), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `app-icon-1024.png`, `app-icon-square-1024.png` (App Store / Play upload), `site.webmanifest`, `head.html` (the `<link>` tags). Regenerate with `npm run brand`.

Never redraw the icon, recolor it or put the wordmark in it.
