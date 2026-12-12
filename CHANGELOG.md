# Changelog

## 1.0.0 — 2026-12-11

- 피그마 패턴 9개 화면을 컴포넌트로만 만든 코드 추가 (examples/) · 웹 가이드에 Patterns 추가
- 패턴은 참고용으로 정리 (patterns/ 이미지 · 피그마 링크)
- LiveCardFeature: style 속성 추가 · 제목 줄바꿈 유지
- 상태 뱃지 아이콘과 글자 간격 4
- LiveActionRail: 좋아요를 누를 때마다 팝콘 2개가 랜덤으로 나와요 (Figma 모션) · 눌린 상태 없음
- 카드 찜: activeIcon · pressed 로 분홍 하트 상태 추가
- LiveCardFeature: 하단 블러가 둥근 모서리 밖으로 나오던 문제 수정
- Splash 예제: Figma 브랜드 모션(bloom waves) 적용

첫 배포.

### Foundations
- Color 94 primitive · 75 semantic (bg · text · icon · border · status · feedback · depth)
- Type 32 styles · Space · Radius (`field-sm 10` · `5xl 40` 추가) · Border width · Shadow 6 · Blur (glass 40 · progressive 80)
- 새 토큰: `bg/disabled-inverse` · `depth/brand` · `depth/inverse` · `depth/neutral`

### Components (Figma ↔ React 1:1)
- Actions: Button · IconButton · TextButton · SocialButton
- Selection: Chip · Checkbox · Radio · QuantityStepper
- Communication: LiveBadge · StatusBadge · ViewerCount · Avatar · ChatMessage · ChatInput · LiveHeader · LiveActionRail
- Text inputs: TextField · SearchField
- Navigation: NavBar · TopBar · BottomBar · SectionHeader
- Containment: LiveCardFeature · LiveCardThumbnail · LiveListItem · LiveProductCard · ProductListItem · OrderItem · BottomSheet · Toast · InfoRow · PriceRow · RecentSearchRow · BrandItem
- Icon 27종 · Logo (symbol · wordmark · live)

### Patterns
- Onboarding · Discover · Search · Live · Live Products · Checkout · Order complete
