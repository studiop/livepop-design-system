// Checkout — Figma › Patterns › Checkout
import { useState } from 'react';
import { BottomBar, InfoRow, OrderItem, PriceRow, SectionHeader, TopBar } from 'livepop-ui';
import { ADDRESS, PRODUCTS } from './data';
import { col, divider, gutter, safeBottom, safeTop, screen } from './screen';

const ITEMS = [PRODUCTS[0], PRODUCTS[2]];

export function CheckoutScreen({ onBack, onPay }: { onBack?: () => void; onPay?: () => void }) {
  const [qty, setQty] = useState<Record<string, number>>(Object.fromEntries(ITEMS.map((i) => [i.id, 1])));
  const original = ITEMS.reduce((s, i) => s + (i.original ?? i.amount) * qty[i.id], 0);
  const total = ITEMS.reduce((s, i) => s + i.amount * qty[i.id], 0);

  return (
    <div style={{ ...screen, paddingTop: safeTop }}>
      <TopBar title="주문서" onBack={onBack ?? (() => history.back())} />

      <main style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', padding: `var(--lp-space-16) ${gutter} var(--lp-space-24)`, ...col('var(--lp-space-40)') }}>
        <section style={col('var(--lp-space-16)')}>
          <SectionHeader title="주문 상품" count={ITEMS.length} size="md" />
          <div style={col('var(--lp-space-16)')}>
            {ITEMS.map((i) => <OrderItem key={i.id} {...i} quantity={qty[i.id]} onQuantityChange={(q) => setQty({ ...qty, [i.id]: q })} />)}
          </div>
        </section>

        <section style={{ padding: '0 var(--lp-space-16)', borderRadius: 'var(--lp-radius-3xl)', background: 'var(--lp-color-bg-subtle)' }}>
          <InfoRow label="배송지" value={ADDRESS.name} detail={ADDRESS.detail} onClick={() => {}} />
          <hr style={divider} />
          <InfoRow label="결제" value="카카오페이" onClick={() => {}} />
        </section>

        <section style={col('var(--lp-space-16)')}>
          <SectionHeader title="결제 금액" size="md" />
          <div style={col('var(--lp-space-8)')}>
            <PriceRow label="상품 금액" value={original} />
            <PriceRow label="할인 금액" value={`−${(original - total).toLocaleString('ko-KR')}원`} type="discount" />
            <PriceRow label="배송비" value="무료" />
          </div>
          <hr style={divider} />
          <PriceRow label="총 결제 금액" value={total} type="total" />
        </section>
      </main>

      <div style={{ paddingBottom: safeBottom }}>
        <BottomBar label={`${total.toLocaleString('ko-KR')}원 결제하기`} consent="주문 내용을 확인했으며 결제에 동의합니다." onClick={onPay} />
      </div>
    </div>
  );
}
