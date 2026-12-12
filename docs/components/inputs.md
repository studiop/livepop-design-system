# Text inputs

## TextField
```tsx
<TextField label="휴대폰 번호" placeholder="010-0000-0000" />
<TextField label="휴대폰 번호" error="번호를 다시 확인해 주세요" />
```
| prop | 값 | 기본 |
|---|---|---|
| `size` | `sm` 32 · `md` 40 · `lg` 48 | `md` |
| `label` | ReactNode | – |
| `error` | ReactNode — 있으면 border/error + 메시지 | – |

bg/muted 바탕 · 포커스 시 border/active 2px(안쪽). 나머지 props는 `<input>`과 같아요.

## SearchField
```tsx
const [q, setQ] = useState('');
<SearchField value={q} onValueChange={setQ} />
```
검색 아이콘 + 입력값이 있으면 지우기 버튼. `lg` 48 · r16 / `md` 40 · r12 / `sm` 32 · r10.
