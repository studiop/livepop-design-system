# Containment

카드 · 리스트 · 시트 · 토스트예요. 가격은 숫자로 넘기면 `159,600원` · `30%` 형태로 자동 표기돼요.

## LiveCardFeature
```tsx
<LiveCardFeature image={cover} host={{ name: 'NayeonKIM6', avatar }} title="byredo gypsy time sale"
  meta="GYPSY WATER 오 드 퍼퓸 100ml" action={{ icon: 'outline-heart', label: '찜하기' }} />
```
3:4 · r32 · 아래쪽 스크림 + progressive blur. 제목은 Display/xs(라틴 대문자 전용)이고 `\n`으로 줄을 나눠요. 화면에 맞춰 비율을 바꿀 땐 `style={{ aspectRatio: '362 / 452' }}` (Discover 패턴).

## LiveCardThumbnail · LiveListItem
```tsx
<LiveCardThumbnail image={cover} host={host} title="byredo gypsy time sale" />
<LiveListItem image={cover} host={host} title="..." action={{ icon: 'outline-heart', label: '찜하기' }} />
// 찜 상태: activeIcon + pressed 를 주면 눌렀을 때 채워진 분홍 하트로 바뀌어요
<LiveListItem {...show} action={{ icon: 'outline-heart', activeIcon: 'fill-heart', label: '찜하기', pressed: saved, onClick: toggleSave }} />
```
썸네일 카드 200×258(가로 레일) · 리스트 아이템 80px 썸네일 + LIVE 배지가 아래 걸침. `live={false}`면 배지가 빠져요.

## LiveProductCard
```tsx
<LiveProductCard image={img} brand="BYREDO" name="집시 워터 오 드 퍼퓸 100ml" discount={30} amount={159600} onAdd={add} />
```
라이브 영상 위 글래스 카드 · 할인율은 text/brand-inverse(lime).

## ProductListItem · OrderItem
```tsx
<ProductListItem {...product} selected={picked} onSelectedChange={setPicked} />
<OrderItem {...product} quantity={qty} onQuantityChange={setQty} />
```
썸네일 60 · 브랜드 Caption · 상품명 1줄 말줄임 · 할인율 text/error · 정가 취소선.

## BottomSheet
```tsx
<BottomSheet open={open} onClose={close} title="POP PICKS" action={{ label: '2개 담기', onClick: add }}>
  {products.map((p) => <ProductListItem key={p.id} {...p} />)}
</BottomSheet>
```
화면 하단에서 8px 띄운 시트 · r40 · 패딩 24 · 제목 Display/2xs. Esc와 바깥 탭으로 닫혀요.

## Toast
```tsx
<Toast message="링크를 복사했어요" />
<Toast message="링크를 복사했어요" action={{ label: '실행 취소', onClick: undo }} />
<Toast message="장바구니에 담았어요" thumbnail={img} action={{ label: '보러 가기', onClick }} />
```
다크 pill 362×48 · shadow-lg. 자동 사라짐(3초 권장)은 앱에서 처리해요.

## InfoRow · PriceRow
```tsx
<InfoRow label="배송지" value="김나연 · 010-1234-5678" detail="서울 성동구 왕십리로 83-21 1204호" onClick={edit} />
<PriceRow label="상품 금액" value={228000} />
<PriceRow label="할인 금액" value={68400} type="discount" />   // -68,400원
<PriceRow label="배송비" value="무료" type="muted" />
<PriceRow label="결제 금액" value={159600} type="total" />
```

## RecentSearchRow · BrandItem
```tsx
<RecentSearchRow keyword="바이레도" onSelect={search} onRemove={remove} />
<BrandItem name="BYREDO" logo={logoUrl} onClick={open} />
```
