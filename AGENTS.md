# AGENTS.md — LivePop Design System rules for AI coding tools

You are writing UI for LivePop, a live-commerce app for buyers (React web).
Follow these rules exactly.

Sources of truth:
- `livepop-ui` package: React components, `livepop-ui/styles.css`, `livepop-ui/tokens`, `livepop-ui/tailwind-preset`
- `docs/components/*.md` for each component's props
- `docs/foundations/*.md` for color, type, spacing, radius, elevation and icons

Reference only (not rules):
- Patterns: example screens that combine the components. `patterns/*.png`, `docs/patterns/screens.md`, Figma: https://www.figma.com/design/I9BrGYT2HvkkJdbTbjUbtY/?node-id=126-3070

## 0. Use components first
1. Import `livepop-ui/styles.css` once at the app root and render `<PressFeedback />` once there (quick taps then show the press shrink).
2. Before writing any markup, check whether a `livepop-ui` component covers the need (list below). Use it as is.
   Do not restyle a component with overrides. If it truly does not fit, add a variant to the package instead of forking it in the app.
3. Only build new UI when no component fits. Then follow rules 1–6.

| Need | Component |
|---|---|
| CTA, secondary action | `Button` (`primary` lime · `secondary` dark · `tertiary` gray) |
| Icon-only action | `IconButton` (`overlay` on video) |
| Small link-like action | `TextButton` |
| Social login | `SocialButton` |
| Filter / category | `Chip` |
| Agreement, options | `Checkbox` · `Radio` |
| Quantity | `QuantityStepper` |
| LIVE mark | `LiveBadge` (never write "LIVE" text by hand) |
| Short status on media | `StatusBadge` · `ViewerCount` |
| Profile image | `Avatar` |
| Live chat | `ChatMessage` · `ChatInput` |
| Live screen top / right rail | `LiveHeader` · `LiveActionRail` |
| Form field / search | `TextField` · `SearchField` |
| Tab bar / top bar / sticky CTA | `NavBar` · `TopBar` · `BottomBar` |
| Section title | `SectionHeader` |
| Show cards | `LiveCardFeature` · `LiveCardThumbnail` · `LiveListItem` |
| Product rows | `LiveProductCard` (on video) · `ProductListItem` (selectable) · `OrderItem` (checkout) |
| Sheet / toast | `BottomSheet` · `Toast` |
| Checkout details | `InfoRow` · `PriceRow` |
| Search page | `RecentSearchRow` · `BrandItem` |
| Icons and logo | `Icon` · `Logo` |

## 1. No raw values
Never write hex, rgb, px spacing, px radius or box-shadow literals for product UI.
Use `var(--lp-*)` variables, `.lp-text-*` classes, or Tailwind classes from the preset.
If the semantic color you need does not exist, add one in `scripts/build_tokens.py` (`SEMANTIC`, aliasing a primitive, named `{group}/{role}`, `-inverse` for dark surfaces) and rebuild. Do not fall back to a primitive or a hex.

## 2. Semantic tokens only
Use `bg/*`, `text/*`, `icon/*`, `border/*`, `status/*`, `feedback/*`, `depth/*`.
Primitive palette values (`lime/300`, `neutral/600`…) are allowed only when no semantic token fits — leave a `// TODO(ds): semantic token` comment.

## 3. Brand pairs
Content on a brand color uses its pair:
- `bg/brand` → `text/on-lime` · `icon/on-lime`
- `bg/aqua` → `text/on-aqua`
- `bg/pink` → `text/on-pink`
Never put white or gray text on lime, aqua or pink. Do not overuse lime: one lime CTA per screen.

## 4. Spacing
Only `0 2 4 6 8 10 12 14 16 20 24 28 32 40 48 56 64 72 80 96 120 160`. Screen side padding is 20.
Group related items: the gap inside a group is smaller than the gap between groups.

## 5. Typography
Use the type scale (`.lp-text-*` or `text-*` preset classes). Never set font-size, weight or line-height ad hoc.
Display (PP Nikkei Journal) is for uppercase Latin headlines only (e.g. `POP PICKS`). Korean headings use Heading/Title (Pretendard).

## 6. Copy
- Buyer-facing, friendly 해요체. Plain action first.
- No commas in UI copy.
- In live screens it is "채팅", not "댓글".
- Seller-facing slogans from the landing page never appear in the buyer app.

## Cheatsheet
| Need | Use |
|---|---|
| Page background | `--lp-color-bg-default` · secondary areas `bg-subtle` / `bg-muted` |
| Body text | `text-primary` · meta `text-secondary` · hint `text-tertiary` |
| Divider | `border-subtle` 1px |
| On video | `bg-overlay` + `blur(var(--lp-blur-glass))` + `text-inverse` |
| Error | `text-error` · field `border-error` |
| Focus | `0 0 0 3px var(--lp-color-border-focus)` |

## Radius
`xs 4 · sm 6 · md 8 · field-sm 10 · lg 12 · xl 16 · 2xl 20 · 3xl 24 · 4xl 32 · 5xl 40 · full`
Buttons, chips, avatars, nav bar, toast: `full` · inputs `lg`/`xl` · product images `lg` · thumbnails `3xl` · feature card `4xl` · bottom sheet `5xl`.

## Elevation
Mostly flat. Shadows only on floating layers: nav bar `shadow-md`, toast `shadow-lg`, bottom sheet `shadow-xl`.

## Icons
24 default (16/20/32 allowed). `outline-*` = default state, `fill-*` = selected. Color follows `currentColor`; set it with `icon/*` tokens.

## Before you finish
- grep your diff for `#`, `px`, `rgb(` inside className/style and replace them with tokens.
- Check that every brand-colored surface uses its pair color for content.
- Check UI copy for commas.
