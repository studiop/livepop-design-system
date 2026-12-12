import { useEffect, useState, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AppIcon, Button, ChatInput, ChatMessage, Chip, LiveBadge, NavBar, ProductListItem, QuantityStepper, SearchField, LiveCardThumbnail, Toast,
} from 'livepop-ui';
import * as All from 'livepop-ui/icons';

const ph = (a: string, b: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/></svg>`)}`;
const IMG = { a: ph('#e3cdb6', '#8a6a52'), b: ph('#cfe0d4', '#4f7464'), u1: ph('#f3c9b5', '#c27b62'), u2: ph('#d9d3f0', '#7d6fb3'), u3: ph('#cde3ee', '#5e8fa8'), host: ph('#f0d9c6', '#9b6f58') };
const at = (left: number, top: number, width?: number): CSSProperties => ({ position: 'absolute', left, top, width });
const NAV = [
  { key: 'home', label: '홈', icon: 'fill-home' as const },
  { key: 'search', label: '검색', icon: 'fill-search' as const },
  { key: 'live', label: '라이브 열기', icon: 'outline-plus-circle' as const, activeIcon: 'fill-plus-circle' as const },
  { key: 'like', label: '찜', icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const },
  { key: 'my', label: '마이', icon: 'outline-user' as const },
];

// ── hero: the controls, scattered on a drafting sheet; the cursor story lives here
function Hero() {
  const [chips, setChips] = useState(['향수']);
  const [qty, setQty] = useState(1);
  const [nav, setNav] = useState('home');
  const [q, setQ] = useState('블랑쉬');
  const [toast, setToast] = useState(0);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(0), 2600); return () => clearTimeout(t); }, [toast]);
  return (
    <div className="t-sheet">
      <div style={at(20, 20)} className="h-row">
        {['향수', '뷰티', '패션', '리빙'].map((c) => (
          <Chip key={c} size="lg" selected={chips.includes(c)} onSelectedChange={(on) => setChips(on ? [...chips, c] : chips.filter((x) => x !== c))}>{c}</Chip>
        ))}
      </div>
      <div style={at(20, 80, 244)} className="h-card-shadow"><SearchField size="lg" value={q} onValueChange={setQ} /></div>
      <div style={at(284, 84)} className="h-stepper"><QuantityStepper value={qty} onChange={setQty} /></div>
      <div style={at(20, 144)}><Button variant="primary" size="lg" icon="outline-shopping-bag" onClick={() => setToast(Date.now())} data-cart>장바구니 담기</Button></div>
      <div style={at(192, 144, 190)} className="h-toast">{toast ? <Toast key={toast} message="장바구니에 담았어요" /> : null}</div>
      <div style={at(20, 214, 352)} className="h-nav"><NavBar items={NAV} value={nav} onChange={setNav} /></div>
      <div style={at(396, 20, 200)} className="h-thumb"><LiveCardThumbnail image={IMG.host} host={{ name: 'NayeonKIM6', avatar: IMG.u1 }} title="봄 향수 신상 첫 공개" /></div>
    </div>
  );
}

// ── chat: messages keep arriving on the live screen
const CHATS = [
  ['mintcandy', '오늘 몇 시까지 해요', IMG.u2], ['popper22', '향 진짜 좋아요', IMG.u1], ['dodo.k', '50ml도 있어요?', IMG.u3],
  ['mintcandy', '방금 담았어요', IMG.u2], ['yoon_s', '재고 몇 개 남았어요', IMG.u1], ['popper22', '선물 포장 돼요?', IMG.u3],
] as const;
function Chat() {
  const [n, setN] = useState(2);
  useEffect(() => { const t = setInterval(() => setN((x) => x + 1), 1700); return () => clearInterval(t); }, []);
  const shown = CHATS.slice(0, Math.min(n, CHATS.length)).slice(-4);
  return (
    <div className="t-chat">
      <div className="c-list">{shown.map(([nick, msg, av], i) => <div className="c-msg" key={nick + msg}><ChatMessage nickname={nick} message={msg} avatar={av} /></div>)}</div>
      <div className="c-input"><ChatInput onSend={() => {}} /></div>
    </div>
  );
}

// ── picks: selection marks pop in on their own
function Picks() {
  const [p, setP] = useState([true, false]);
  useEffect(() => {
    const a = setTimeout(() => setP([true, true]), 4200);
    return () => clearTimeout(a);
  }, []);
  return (
    <div className="t-picks">
      <div className="p-card">
        <ProductListItem image={IMG.a} brand="BYREDO" name="집시 워터 오 드 퍼퓸 100ml" discount={30} amount={159600} original={228000} selected={p[0]} onSelectedChange={() => {}} />
        <ProductListItem image={IMG.b} brand="BYREDO" name="블랑쉬 오 드 퍼퓸 50ml" discount={20} amount={198000} original={247500} selected={p[1]} onSelectedChange={() => {}} />
      </div>
    </div>
  );
}

const ICONS = ['FillHeart', 'OutlineHome02', 'FillShoppingBag', 'OutlineBell01', 'FillStar01', 'OutlineCamera01', 'FillGift01', 'OutlineTruck01', 'FillMessageCircle01', 'OutlineCalendar', 'FillTag01', 'OutlineCreditCard01', 'FillPlayCircle', 'OutlineMusicNote01', 'FillLightning01', 'OutlineSearchMd', 'FillUser01', 'OutlineShare07', 'FillMarkerPin01', 'OutlineClock', 'FillBookmark', 'OutlinePackage', 'FillSun', 'OutlineHeadphones01', 'FillMoon01', 'OutlineGlobe01', 'FillVideoRecorder', 'OutlineCoins01', 'FillFaceSmile', 'OutlineLock01'];
const iconList = (() => {
  const pool = Object.entries(All).filter(([k, v]) => /^(Fill|Outline)/.test(k) && typeof v === 'object');
  const named = ICONS.map((k) => pool.find(([n]) => n === k)).filter(Boolean) as typeof pool;
  for (const e of pool) { if (named.length >= 30) break; if (!named.includes(e) && named.length % 7 === 3 && Math.random() < 0) named.push(e); }
  let i = 0; while (named.length < 30) { const e = pool[(i += 37) % pool.length]; if (!named.includes(e)) named.push(e); }
  return named;
})();
function Icons() {
  const cells = [...iconList, ...iconList];
  return (
    <div className="t-icons"><div className="i-track">{cells.map(([name, C], i) => { const I = C as unknown as (p: { size?: number }) => JSX.Element; return <span key={i} className="i-cell"><I size={24} /></span>; })}</div></div>
  );
}

function App() {
  const tiles: [string, number, number, number, number, JSX.Element][] = [
    ['hero', 0, 0, 540, 300, <Hero />],
    ['badge', 550, 0, 370, 300, <div className="t-badge"><div className="b-big"><LiveBadge size="md" /></div></div>],
    ['chat', 0, 310, 200, 190, <Chat />],
    ['picks', 210, 310, 330, 190, <Picks />],
    ['app', 550, 310, 180, 190, <div className="t-app"><span className="a-icon" data-app><AppIcon size={88} /></span><span className="a-label">LivePop</span></div>],
    ['icons', 740, 310, 180, 190, <Icons />],
  ];
  return <div className="grid">{tiles.map(([k, x, y, w, h, el], i) => <figure key={k} className={`tile tile--${k}`} style={{ left: x, top: y, width: w, height: h, ['--i' as string]: i }}>{el}</figure>)}</div>;
}
createRoot(document.getElementById('root')!).render(<App />);

const cur = document.getElementById('cursor')!;
addEventListener('mousemove', (e) => { cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; cur.style.opacity = '1'; });
addEventListener('mousedown', () => { cur.dataset.down = '1'; });
addEventListener('mouseup', () => { delete cur.dataset.down; });
