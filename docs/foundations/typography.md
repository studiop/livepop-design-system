# Typography

| 역할 | 서체 | 용도 |
|---|---|---|
| Display | **PP Nikkei Journal Ultrabold** | 영문 대문자 헤드라인 전용 |
| 그 외 전부 | **Pretendard** Regular 400 · Medium 500 · SemiBold 600 | 한글·영문 본문, UI, 한글 제목 |

Figma: ❖ Foundations › Typography 프레임 · Text styles 32개 · CSS `.lp-text-*` / Tailwind `text-*`

## Headline setting (UI 프로토타입 기준)
- Tracking **+3%** · Leading 정수 px (글자 크기의 약 83–92%, 작을수록 넓게) · **UPPERCASE**
- 영문만. 한글 제목은 `Heading/*` 사용

## Scale
> 줄간격은 모두 정수 px로 정의합니다. 퍼센트나 소수점 줄간격은 쓰지 않습니다 (Figma 스타일 · CSS 동일).

| 그룹 | 스타일 | size / line-height (px) · tracking |
|---|---|---|
| Display | 2xl 96/80 · xl 72/60 · lg 56/48 · md 48/40 · sm 40/34 · xs 32/28 · 2xs 24/22 | +3% |
| Heading | h1 32/40 · h2 28/36 · h3 24/32 · h4 20/28 | SemiBold · −2% |
| Title | lg 18/26 · md 16/24 · sm 14/20 | SemiBold · −1.5% |
| Body | lg 17/26 · md 15/22 · sm 14/20 · xs 13/19 (모두 140% 이상) | Regular / Medium / SemiBold · −1% |
| Label | lg 16/16 · md 14/14 · sm 12/12 · overline 11/11 (100%, 한 줄 전용) | SemiBold · −0.5% (overline +7%, 대문자) |
| Caption | md 12/16 · sm 11/14 | Medium · 0 |

## 사용 가이드
- 화면 제목(영문 브랜드 카피): Display/xs–lg
- 화면 제목(한글): Heading/h1–h2 · 섹션 제목: Heading/h4 또는 Title/lg
- 카드 제목: Title/md · 본문: Body/md · 메타 정보: Caption/md
- 버튼·칩·탭: Label/*
- 숫자 카운트(시청자 수 등)는 Label 계열

## Don't
- Display에 한글 입력
- 스타일 없이 크기·굵기 직접 지정
- Pretendard Bold 이상 사용 (강조는 SemiBold까지)
