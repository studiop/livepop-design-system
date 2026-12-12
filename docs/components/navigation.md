# Navigation

## NavBar
```tsx
const items = [
  { key: 'home', label: '홈', icon: 'fill-home' },
  { key: 'search', label: '검색', icon: 'fill-search' },
  { key: 'bag', label: '장바구니', icon: 'outline-shopping-bag', activeIcon: 'fill-shopping-bag' },
  { key: 'my', label: '마이', icon: 'outline-user' },
];
<NavBar items={items} value={tab} onChange={setTab} />
```
떠 있는 글래스 탭바 356×60 · 선택 항목은 흰 pill. 화면 하단에서 띄워서 배치해요. `href`를 주면 링크로 렌더링돼요.

## TopBar
```tsx
<TopBar title="주문서" onBack={() => history.back()} />
```
높이 56 · 패딩 8/20 · 제목 가운데 정렬. `trailing`에 IconButton을 넣을 수 있어요.

## BottomBar
```tsx
<BottomBar label="159,600원 결제하기" consent="주문 내용을 확인했고 결제에 동의해요" onClick={pay} />
```
하단 고정 CTA 영역 · bg/default · 패딩 12/20/8.

## SectionHeader
```tsx
<SectionHeader title="지금 라이브" count={12} action={{ type: 'icon', label: '전체 보기', onClick }} />
<SectionHeader title="최근 검색어" size="md" action={{ type: 'text', label: '전체 삭제', onClick }} />
```
제목 Title/lg(또는 md) · 개수는 같은 크기 text/tertiary. 액션은 Icon button Small 또는 Button Tertiary Small.
