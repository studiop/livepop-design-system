# Iconography

UI 아이콘은 **Outline / Fill** 두 세트. Figma ❖ Foundations › Icons 프레임 오른쪽의 Outline·Fill 아이콘 프레임에 컴포넌트로 등록합니다.

| 크기 | 용도 |
|---|---|
| 16 | 텍스트 옆 인라인 |
| 20 | 컴팩트 UI, 영상 위 배지 |
| 24 | 기본 |
| 32 | 큰 액션, 빈 상태 |

- 24px 그리드 · 라이브 영역 20px · 여백 2px · Line 두께 1.5px
- 기본 상태 Line, 선택·활성 상태 Fill (탭바 선택, 찜 완료, 알림 있음)
- 색은 `icon/*` 토큰만. 라임 위는 `icon/on-lime`
- 컴포넌트 안 아이콘은 Instance swap 속성으로 노출
- 이름 규칙: `Outline/{Category}/{name}` · `Fill/{Category}/{name}` (예: `Fill/General/heart`) · 20개 카테고리, Outline 1,207 / Fill 1,225

## Illustration icons
브랜드 가이드의 128px 일러스트 아이콘 18종은 **배경 그래픽 전용**입니다. 버튼·내비게이션 등 UI 아이콘으로 쓰지 않습니다.
