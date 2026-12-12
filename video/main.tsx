import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BottomSheet, Button, ChatInput, ChatMessage, Chip, LiveActionRail, LiveBadge, LiveHeader, LiveProductCard, NavBar, ProductListItem, Toast,
} from 'livepop-ui';

const ph = (a: string, b: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/></svg>`)}`;
const IMG = { a: ph('#d9c3ad', '#6b5544'), b: ph('#c2d6ca', '#35574a'), host: ph('#f3c9b5', '#c27b62'), c: ph('#e6d5e8', '#7a5b80') };

const NAV = [
  { key: 'home', label: '홈', icon: 'fill-home' as const },
  { key: 'search', label: '검색', icon: 'fill-search' as const },
  { key: 'live', label: '라이브 열기', icon: 'outline-plus-circle' as const, activeIcon: 'fill-plus-circle' as const },
  { key: 'like', label: '찜', icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const },
  { key: 'my', label: '마이', icon: 'outline-user' as const },
];

function Copy({ lead, rest }: { lead: string; rest: string }) {
  return (
    <p className="v-copy">
      <b>{lead}</b> {rest}
    </p>
  );
}

function App() {
  const [nav, setNav] = useState('home');
  const [chips, setChips] = useState(['향수']);
  const [sheet, setSheet] = useState(false);
  const [picked, setPicked] = useState([true, false]);
  const [toast, setToast] = useState(0);
  const [liked, setLiked] = useState(false);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(0), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <div className="v-grid">
      <section className="v-tile v-hero" style={{ ['--i' as string]: 0 }}>
        <Copy lead="라이브 화면 그대로" rest="컴포넌트만 조립하면 돼요" />
        <div className="v-screen" data-target="screen">
          <div className="v-video" />
          <div className="v-top"><LiveHeader name="NayeonKIM6" avatar={IMG.host} viewers={1284} /></div>
          <div className="v-bottom">
            <div className="v-chat">
              <ChatMessage nickname="mintcandy" message="오늘 몇 시까지 해요" avatar={IMG.c} />
              <ChatMessage nickname="popper22" message="향 진짜 좋아요" />
            </div>
            <LiveProductCard image={IMG.a} brand="BYREDO" name="집시 워터 오 드 퍼퓸 100ml" discount={30} amount={159600} onAdd={() => setSheet(true)} />
            <div className="v-input"><div style={{ flex: 1 }}><ChatInput onSend={() => {}} /></div></div>
          </div>
          <div className="v-rail"><LiveActionRail liked={liked} onLike={() => setLiked(!liked)} /></div>
          <BottomSheet open={sheet} onClose={() => setSheet(false)} title="POP PICKS" action={{ label: `${picked.filter(Boolean).length}개 담기`, onClick: () => setSheet(false) }}>
            {picked.map((p, i) => (
              <ProductListItem key={i} image={i ? IMG.b : IMG.a} brand="BYREDO" name={i ? '블랑쉬 오 드 퍼퓸 50ml' : '집시 워터 오 드 퍼퓸 100ml'} discount={i ? 20 : 30} amount={i ? 198000 : 159600} original={i ? 247500 : 228000} selected={p} onSelectedChange={(on) => setPicked(picked.map((x, j) => (j === i ? on : x)))} />
            ))}
          </BottomSheet>
        </div>
      </section>

      <section className="v-tile v-nav" style={{ ['--i' as string]: 1 }}>
        <Copy lead="탭은 미끄러지듯" rest="선택이 자연스럽게 따라와요" />
        <div className="v-stage v-stage--nav"><NavBar items={NAV} value={nav} onChange={setNav} /></div>
      </section>

      <section className="v-tile v-badge" style={{ ['--i' as string]: 2 }}>
        <Copy lead="LIVE 뱃지" rest="브랜드 모션이 계속 숨 쉬어요" />
        <div className="v-stage"><div className="v-badge-big"><LiveBadge size="md" /></div></div>
      </section>

      <section className="v-tile v-chips" style={{ ['--i' as string]: 3 }}>
        <Copy lead="누르면 살짝 눌려요" rest="손끝에 바로 반응해요" />
        <div className="v-stage v-stage--col">
          <div className="v-chiprow">
            {['향수', '뷰티', '패션', '리빙'].map((c) => (
              <Chip key={c} size="lg" selected={chips.includes(c)} onSelectedChange={(on) => setChips(on ? [...chips, c] : chips.filter((x) => x !== c))}>{c}</Chip>
            ))}
          </div>
          <Button variant="primary" size="lg" icon="outline-shopping-bag" data-target="cart">장바구니 담기</Button>
        </div>
      </section>

      <section className="v-tile v-toast" style={{ ['--i' as string]: 4 }}>
        <Copy lead="알림은 아래에서 스르륵" rest="툭 튀어나오지 않아요" />
        <div className="v-stage v-stage--col">
          <div className="v-toast-slot">{toast ? <Toast key={toast} message="링크를 복사했어요" /> : null}</div>
          <Button variant="secondary" size="lg" icon="fill-share" onClick={() => setToast(Date.now())}>링크 복사하기</Button>
        </div>
      </section>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);

/* fake cursor that follows the real pointer, so the recording shows it */
const cur = document.getElementById('cursor')!;
addEventListener('mousemove', (e) => { cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; cur.style.opacity = '1'; });
addEventListener('mousedown', (e) => {
  cur.dataset.down = '1';
  const r = document.createElement('span'); r.className = 'v-ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
  document.body.appendChild(r); setTimeout(() => r.remove(), 600);
});
addEventListener('mouseup', () => { delete cur.dataset.down; });
