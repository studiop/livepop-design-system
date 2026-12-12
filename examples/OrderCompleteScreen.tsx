// Order complete — Figma › Patterns › Order complete
import { BottomBar, Button, IconButton, InfoRow, PriceRow } from 'livepop-ui';
import { ADDRESS, PRODUCTS } from './data';
import { col, divider, gutter, safeBottom, safeTop, screen } from './screen';

const thumb = { width: 40, height: 40, borderRadius: 'var(--lp-radius-md)', objectFit: 'cover', background: 'var(--lp-color-bg-subtle)' } as const;

export function OrderCompleteScreen({ onClose, onDetail, onBackToLive }: { onClose?: () => void; onDetail?: () => void; onBackToLive?: () => void }) {
  return (
    <div style={{ ...screen, paddingTop: safeTop }}>
      <header className="lp-top-bar">
        <IconButton icon="outline-x" label="닫기" variant="tertiary" size="md" onClick={onClose} />
      </header>

      <main style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', padding: `var(--lp-space-16) ${gutter} var(--lp-space-24)`, ...col('var(--lp-space-40)') }}>
        <section style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 'var(--lp-space-16)' }}>
          <div style={col('var(--lp-space-8)')}>
            <h1 className="lp-text-display-xs lp-reset">ORDER<br />COMPLETE</h1>
            <p className="lp-text-body-sm-regular lp-reset" style={{ color: 'var(--lp-color-text-secondary)' }}>주문번호 LP20261211-0381</p>
          </div>
          <div style={{ display: 'flex' }}>
            <img src={PRODUCTS[0].image} alt="" style={thumb} />
            <img src={PRODUCTS[2].image} alt="" style={{ ...thumb, marginLeft: -12 }} />
          </div>
        </section>

        <section style={col('var(--lp-space-24)')}>
          <div>
            <hr style={divider} />
            <InfoRow label="배송지" value={ADDRESS.name} detail={ADDRESS.detail} />
            <hr style={divider} />
            <InfoRow label="도착 예정" value="12월 15일 (화)" />
            <hr style={divider} />
          </div>
          <div style={col('var(--lp-space-16)')}>
            <PriceRow label="카카오페이" value={209100} type="muted" />
            <PriceRow label="총 결제 금액" value={209100} type="total" />
          </div>
          <Button variant="tertiary" size="lg" fullWidth onClick={onDetail}>주문 상세 보기</Button>
        </section>
      </main>

      <div style={{ paddingBottom: safeBottom }}>
        <BottomBar label="라이브로 돌아가기" onClick={onBackToLive} />
      </div>
    </div>
  );
}
