# Selection

## Chip
```tsx
<Chip selected={on} onSelectedChange={setOn}>향수</Chip>
```
| prop | 값 | 기본 |
|---|---|---|
| `selected` | boolean | `false` |
| `size` | `sm` · `md` · `lg` (Button과 같은 높이) | `md` |
| `icon` | `IconName` · `false` | 앞에 붙는 아이콘 (기본 없음 · Selected는 라임 배경만) |
| `onSelectedChange` | `(selected) => void` | – |

선택 = bg/brand + text/on-lime. 미선택 = bg/muted. `aria-pressed`가 자동으로 붙어요.

## Checkbox · Radio
```tsx
<Checkbox label="전체 동의" checked={all} onChange={(e) => setAll(e.target.checked)} />
<Radio name="pay" value="card" label="카드" defaultChecked />
```
20px 박스 · border/strong 1.5 · 선택 시 bg/inverse. 라벨은 Caption/md, 간격 8. 네이티브 input이라 폼에 그대로 써요.

## QuantityStepper
```tsx
<QuantityStepper value={qty} onChange={setQty} min={1} max={10} />
```
84×32 · bg/muted pill · 최소/최대에서 버튼이 비활성화돼요.
