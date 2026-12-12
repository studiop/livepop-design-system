---
name: livepop-ui
description: Build LIVEPOP buyer app screens with the livepop-ui React design system. Use whenever writing or changing LIVEPOP UI (React/Next.js) — screens, components, styles, copy.
---

# LIVEPOP UI

1. Read `AGENTS.md` at the design system root. Its rules are mandatory.
2. Install once: `npm i ./livepop-ui-1.0.0.tgz` and import `livepop-ui/styles.css` at the app root.
3. Build screens from components. Check `docs/components/*.md` for props. For reference only, see how components combine in `patterns/*.png` and `docs/patterns/screens.md`.
   `examples/` has all 9 Figma pattern screens built only with livepop-ui (Splash, Onboarding, Discover, Live, Live · Products, Search, Login, Checkout, Order complete). For reference: start from the closest one.
4. Style only with `var(--lp-*)` tokens and `.lp-text-*` classes. No hex, no ad hoc font sizes.
5. Copy: buyer-facing 해요체 · no commas · "채팅" in live screens · no seller slogans.
6. Verify before finishing:
   - run the app and look at the screen at 402px width
   - grep the diff for `#`, `px`, `rgb(` in className/style

## Install this skill
Copy this folder to `.claude/skills/livepop-ui/` in the app repo (or `~/.claude/skills/`).
