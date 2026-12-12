# Elevation

기본은 평면. 떠 있는 레이어에만 그림자를 씁니다. 모든 그림자는 Lime Black(#0C1B04) 톤의 2겹(가까운 contact + 넓은 ambient)으로 구성합니다.
Figma Effect styles `Shadow/*`, `Focus/*`, `Blur/overlay` · CSS `--lp-shadow-*` · Tailwind `shadow-*`

| 스타일 | 용도 |
|---|---|
| Shadow/xs | 입력창, 체크박스 |
| Shadow/sm | 카드 hover |
| Shadow/md | 드롭다운 |
| Shadow/lg | 팝오버, 토스트 |
| Shadow/xl | 바텀시트 |
| Shadow/2xl | 모달 |
| Focus/brand | 키보드 포커스 링 (라임 4px) |
| Focus/error | 에러 필드 포커스 |
| Blur/overlay | 영상 위 배지·컨트롤 (bg/overlay와 함께) |

- 포커스 링은 `:focus-visible`에서만
- 한 화면에 그림자 단계는 2개 이내
