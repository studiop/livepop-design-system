# Radius

약함 · 중간 · 강함 세 단계 감각으로 운영합니다. Figma `radius/*`, CSS `--lp-radius-*`, Tailwind `rounded-*`.

| 토큰 | 값 | 단계 | 용도 |
|---|---|---|---|
| none | 0 | — | 구분선, 풀블리드 이미지 |
| xs | 4 | Soft | 작은 태그, 카운터 |
| sm | 6 | Soft | 툴팁, 영상 위 배지 |
| md | 8 | Soft | 썸네일, 작은 입력 |
| lg | 12 | Medium | 입력창, 버튼 S |
| xl | 16 | Medium | 버튼, 리스트 아이템 |
| 2xl | 20 | Medium | 쇼 카드, 미디어 |
| 3xl | 24 | Strong | 모달, 바텀시트, 문서 카드 |
| 4xl | 32 | Strong | 큰 패널, 프로모션 |
| full | 999 | Strong | 칩, 아바타, 탭바, pill 버튼 |

- 중첩 요소는 안쪽 라운드 = 바깥 라운드 − 패딩 (최소 xs)
- 같은 화면에서 카드 라운드는 하나로 통일
