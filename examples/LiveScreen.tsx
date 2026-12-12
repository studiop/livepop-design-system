// Live — Figma › Patterns › Live and Live · Products (the same screen with the POP PICKS sheet open)
import { useState } from 'react';
import { BottomSheet, ChatInput, ChatMessage, LiveActionRail, LiveHeader, LiveProductCard, ProductListItem } from 'livepop-ui';
import timeSale from './assets/time-sale.svg';
import { CHATS, LIVE, PRODUCTS } from './data';
import { col, gutter, safeBottom, safeTop, screen } from './screen';

export function LiveScreen({ sheetOpen = false, onClose }: { sheetOpen?: boolean; onClose?: () => void }) {
  const [sheet, setSheet] = useState(sheetOpen);
  const [picked, setPicked] = useState<string[]>(['p1', 'p3']);
  const total = PRODUCTS.filter((p) => picked.includes(p.id)).reduce((s, p) => s + p.amount, 0);

  return (
    <div style={{ ...screen, background: 'var(--lp-color-bg-inverse)' }}>
      {/* live video (a still photo here) */}
      <img src={LIVE.video} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: '0 0 auto', height: 220, background: 'linear-gradient(var(--lp-color-alpha-black-24), transparent)' }} />
      <div style={{ position: 'absolute', inset: 'auto 0 0', height: 410, background: 'linear-gradient(transparent, var(--lp-color-alpha-black-56))' }} />

      {/* seller's own promo art over the video */}
      <img src={timeSale} alt="타임 세일 30%" width={91} height={118} style={{ position: 'absolute', top: 145, right: 0 }} />

      <div style={{ position: 'absolute', top: `calc(${safeTop} + var(--lp-space-16))`, left: gutter, right: gutter }}>
        <LiveHeader name={LIVE.host.name} avatar={LIVE.host.avatar} viewers={LIVE.viewers.toLocaleString('ko-KR')} onClose={onClose} />
      </div>

      <div style={{ position: 'absolute', left: gutter, right: gutter, bottom: `calc(${safeBottom} + var(--lp-space-8))`, display: 'flex', alignItems: 'flex-end', gap: 'var(--lp-space-16)' }}>
        <div style={{ flex: 1, minWidth: 0, ...col('var(--lp-space-12)') }}>
          {CHATS.map((c) => <ChatMessage key={c.id} nickname={c.nickname} message={c.message} avatar={c.avatar} />)}
          <LiveProductCard {...PRODUCTS[0]} onClick={() => setSheet(true)} onAdd={() => setSheet(true)} />
          <ChatInput onSend={() => {}} />
        </div>
        <LiveActionRail onProducts={() => setSheet(true)} />
      </div>

      <BottomSheet
        open={sheet}
        onClose={() => setSheet(false)}
        title="POP PICKS"
        action={{ label: picked.length ? `${total.toLocaleString('ko-KR')}원 구매하기` : '상품을 골라 주세요', disabled: !picked.length }}
      >
        {PRODUCTS.map((p) => (
          <ProductListItem key={p.id} {...p} selected={picked.includes(p.id)} onSelectedChange={(on) => setPicked(on ? [...picked, p.id] : picked.filter((x) => x !== p.id))} />
        ))}
      </BottomSheet>
    </div>
  );
}

export const LiveProductsScreen = () => <LiveScreen sheetOpen />;
