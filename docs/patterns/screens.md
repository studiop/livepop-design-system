# Screens

컴포넌트를 조합한 화면 예시 9개예요. 참고용이에요. 이미지는 [patterns/](../../patterns), 피그마는 [패턴 페이지](https://www.figma.com/design/I9BrGYT2HvkkJdbTbjUbtY/?node-id=126-3070)에 있어요. 기준 화면은 402×874(iPhone 16 Pro)이고, 좌우 여백은 모두 20이에요.
9개 화면 모두 컴포넌트로만 만든 코드가 [examples/](../../examples) 에 있어요. 웹 가이드(preview/index.html)의 Patterns에서 바로 볼 수 있어요.

| 화면 | 코드 |
|---|---|
| Splash | `SplashScreen.tsx` |
| Onboarding | `OnboardingScreen.tsx` |
| Discover | `DiscoverScreen.tsx` |
| Live · Live · Products | `LiveScreen.tsx` (`LiveProductsScreen`) |
| Search | `SearchScreen.tsx` |
| Login | `LoginScreen.tsx` |
| Checkout | `CheckoutScreen.tsx` |
| Order complete | `OrderCompleteScreen.tsx` |

샘플 문구와 사진은 `examples/data.ts` 와 `examples/assets/` 에 있어요. 실제 데이터로 바꿔서 쓰면 돼요.

## Splash
브랜드 모션(bloom waves)이 나오는 화면이에요. 팝콘 모양 안의 2줄 로고(LIVE / POP)가 작아졌다가 화면을 채우고 물결 두 번 뒤에 색이 바뀐 로고가 튀어나와요. 키프레임은 Figma 타임라인(9초 루프)을 그대로 옮겼어요. 앱에서는 로딩 동안 한 번만 재생하면 돼요. 코드는 `examples/SplashScreen.tsx` 예요.

## Onboarding
| 영역 | 구성 |
|---|---|
| 가운데 | Logo(wordmark 24) → 24 → 헤드라인 `WATCH LIVE / POP IT` (Display) → 20 → 서브 `오늘은 어떤 팝업에 들러볼까요` (text/secondary) |
| 하단 | Button Large × 3 (Primary · Secondary · Tertiary) · 간격 12 · 좌우 20 |

## Discover
| 영역 | 구성 |
|---|---|
| 헤더 | 높이 56 · 좌우 20 · 왼쪽 Display 타이틀 · 오른쪽 IconButton 40 × 2 (간격 8) |
| 본문 | 섹션 간격 32 · 섹션 안 간격 12~16 |
| Highlight | LiveCardFeature (좌우 여백 포함 가로 스크롤 가능) |
| Live now | SectionHeader(Large · Icon) + LiveCardThumbnail 가로 레일 |
| Upcoming | SectionHeader + LiveListItem 세로 목록 |
| 하단 | NavBar를 화면 아래에서 띄워 가운데 배치 · 본문 아래 패딩 120 |

## Search
| 영역 | 구성 |
|---|---|
| 상단 | SearchField(Medium · Focused) + `취소` 텍스트 버튼 · 간격 12 |
| 섹션 | 간격 40 · 섹션 안 16 |
| 최근 검색 | SectionHeader(Text 액션 `전체 삭제`) + RecentSearchRow |
| 인기 브랜드 | SectionHeader + BrandItem 가로 나열 |
| 추천 | SectionHeader + LiveListItem |

## Login
| 영역 | 구성 |
|---|---|
| 헤더 | 뒤로 가기 IconButton → 24 → Display 타이틀 `WELCOME / LIVEPOP` |
| 폼 | TextField Large × 2 (이메일 · 비밀번호) 간격 16 → 24 → Button Primary Large `로그인` → 20 → TextButton `비밀번호를 잊으셨나요?` |
| 하단 | SocialButton(label) × 3 (카카오 · Apple · Google) 간격 8 → 24 → 약관 안내(caption · text/tertiary) · 아래 48 |

## Live
| 영역 | 구성 |
|---|---|
| 배경 | 세로 영상 전체 · 위쪽 스크림 220 · 아래쪽 스크림 410 (검정 그라디언트) |
| 상단 | LiveHeader · 위에서 78 (상태바 아래) · 좌우 20 |
| 하단 | 아래에서 정렬 · 좌우 20 · 채팅 영역(ChatMessage 목록 + LiveProductCard + ChatInput, 간격 12, 너비 314) 과 LiveActionRail(오른쪽) 간격 16 |

## Live · Products
Live 화면 위에 Dim(bg/scrim) + BottomSheet(`POP PICKS`)를 띄워요. 시트는 좌우 8 · 아래 8 떨어져 있고 ProductListItem 목록과 Primary 버튼이 들어가요.

## Checkout
| 영역 | 구성 |
|---|---|
| 상단 | TopBar(`주문서`) |
| 본문 | 위 16 · 좌우 20 · 그룹 간격 40 |
| 주문 상품 | SectionHeader(Medium) + OrderItem 목록 (간격 16) |
| 배송 · 결제 | InfoRow 2개 사이에 1px 구분선 · 좌우 16 |
| 결제 금액 | SectionHeader(Medium) + PriceRow(default · discount · muted) 간격 8 → 구분선 → PriceRow(total) |
| 하단 | BottomBar(`209,100원 결제하기` + 동의 문구) |

## Order complete
| 영역 | 구성 |
|---|---|
| 상단 | 닫기 IconButton(x) |
| Hero | 제목 + 설명(간격 8) · 오른쪽에 상품 썸네일 겹침(-12) |
| 영수증 | InfoRow 목록 → 결제 PriceRow → Button Tertiary Large `주문 상세 보기` · 간격 24 |
| 하단 | BottomBar(동의 문구 없음) |
