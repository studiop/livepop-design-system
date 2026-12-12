# livepop-ui

LIVEPOP design system for React.

```bash
npm i ./livepop-ui-1.0.0.tgz
```
```tsx
import 'livepop-ui/styles.css';
import { Button, PressFeedback } from 'livepop-ui';

<PressFeedback /> {/* once at the app root: quick taps show the press */}
<Button variant="primary" size="lg">구매하기</Button>
```

| Entry | What |
|---|---|
| `livepop-ui` | 34 components + `Icon` · `Logo` (ESM + CJS + types) |
| `livepop-ui/styles.css` | tokens + type classes + component styles + fonts |
| `livepop-ui/tokens.css` | tokens only |
| `livepop-ui/tokens` | `tokens` object for TS |
| `livepop-ui/tailwind-preset` | Tailwind preset |

Docs: `docs/components` in the design system folder.

Build: `npm install && npm run build && npm pack`
