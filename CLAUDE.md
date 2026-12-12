# For Claude: "이 디자인 시스템 설치하고 적용해줘"

When the user hands you this folder and asks to install / apply the LIVEPOP design system to their app:

1. Find the app root (the folder with the app's `package.json`). Ask only if there are several candidates.
2. Run: `node <this folder>/scripts/install.mjs <app root>`
   It installs `livepop-ui`, adds `import 'livepop-ui/styles.css'` to the app entry, installs the `livepop-ui` skill and writes the rules into the app's `CLAUDE.md`.
3. Read `AGENTS.md` (rules) and `docs/components/*.md` (props), then replace the app's existing UI with `livepop-ui` components screen by screen. Start from the closest file in `examples/`.
4. Run the app and look at every changed screen at 402px width. Compare with `preview/index.html` (open it in a browser) and the Figma page **👉 4. UI 디자인 시스템**.
5. Report what changed per screen in Korean.

Rules that always apply: buyer-facing 해요체 copy, no commas in UI copy, "채팅" not "댓글" in live screens, no seller slogans on buyer screens, lime only as an accent.
