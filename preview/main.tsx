import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import * as AllIcons from 'livepop-ui/icons';
import {
  Avatar, BottomBar, BottomSheet, BrandItem, Button, ChatInput, ChatMessage, Checkbox, Chip, Icon, IconButton, iconNames, InfoRow,
  LiveActionRail, LiveBadge, LiveCardFeature, LiveCardThumbnail, LiveHeader, LiveListItem, LiveProductCard, Logo, AppIcon, NavBar, OrderItem,
  PriceRow, ProductListItem, QuantityStepper, Radio, RecentSearchRow, SearchField, SectionHeader, SocialButton, StatusBadge, TextButton,
  TextField, Toast, TopBar, ViewerCount,
} from 'livepop-ui';
import {
  CheckoutScreen, DiscoverScreen, LiveProductsScreen, LiveScreen, LoginScreen, OnboardingScreen, OrderCompleteScreen, SearchScreen, SplashScreen,
} from '../examples';
import { STATUS_BAR_SVG } from './statusbar';

/* tone = color of the status bar and home indicator on that screen (Figma). splash = switches with the motion. */
type Tone = 'dark' | 'light' | 'splash';
const PATTERNS: [string, string, () => JSX.Element, Tone, Tone][] = [
  ['Splash', 'SplashScreen', SplashScreen, 'splash', 'splash'], ['Onboarding', 'OnboardingScreen', () => <OnboardingScreen />, 'dark', 'dark'], ['Discover', 'DiscoverScreen', () => <DiscoverScreen />, 'dark', 'dark'],
  ['Live', 'LiveScreen', () => <LiveScreen />, 'light', 'light'], ['Live · Products', 'LiveProductsScreen', LiveProductsScreen, 'light', 'dark'], ['Search', 'SearchScreen', () => <SearchScreen />, 'dark', 'dark'],
  ['Login', 'LoginScreen', () => <LoginScreen />, 'dark', 'dark'], ['Checkout', 'CheckoutScreen', () => <CheckoutScreen />, 'dark', 'dark'], ['Order complete', 'OrderCompleteScreen', () => <OrderCompleteScreen />, 'dark', 'dark'],
];

/* Device chrome for the preview only (the app gets the real one from the OS). */
function DeviceChrome({ bar, home }: { bar: Tone; home: Tone }) {
  return (
    <>
      <svg className={`pv-status pv-tone-${bar}`} viewBox="0 0 402 62" aria-hidden dangerouslySetInnerHTML={{ __html: STATUS_BAR_SVG }} />
      <span className={`pv-home pv-tone-${home}`} aria-hidden />
    </>
  );
}

/* Placeholder imagery (no external requests). Swap with real photos in the app. */
const ph = (a: string, b: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/></svg>`)}`;
const IMG = { a: ph('#c9b8a6', '#5b4a3d'), b: ph('#b8d0c4', '#2f4d40'), c: ph('#e6d5e8', '#7a5b80'), d: ph('#f0e3c7', '#9a7a3a') };
const host = { name: 'NayeonKIM6', avatar: ph('#f3c9b5', '#c27b62') };

const ALL = Object.entries(AllIcons).filter(([k]) => /^(Outline|Fill)/.test(k)) as [string, (p: { size?: number }) => JSX.Element][];
function AllIconGrid() {
  const [q, setQ] = useState('');
  const [style, setStyle] = useState<'Outline' | 'Fill'>('Outline');
  const list = ALL.filter(([k]) => k.startsWith(style) && k.toLowerCase().includes(q.toLowerCase().replace(/[\s-]/g, '')));
  return (
    <>
      <div className="pv-row">
        <div style={{ width: 320 }}><SearchField size="md" value={q} onValueChange={setQ} placeholder="아이콘 이름으로 찾아보세요" /></div>
        {(['Outline', 'Fill'] as const).map((s) => <Chip key={s} size="md" selected={style === s} onSelectedChange={() => setStyle(s)}>{s}</Chip>)}
        <span className="lp-text-body-sm-medium pv-muted">{list.length}개</span>
      </div>
      <div className="pv-icons">
        {list.slice(0, 600).map(([k, C]) => (
          <div key={k} className="pv-icon"><C size={24} /><code className="lp-text-caption-sm">{k}</code></div>
        ))}
      </div>
    </>
  );
}

function Section({ id, title, desc, children }: { id: string; title: string; desc?: string; children: ReactNode }) {
  return (
    <section id={id} className="pv-section">
      <h2 className="lp-text-heading-h3 pv-h">{title}</h2>
      {desc && <p className="lp-text-body-sm-regular pv-desc">{desc}</p>}
      {children}
    </section>
  );
}
const Row = ({ children, dark, col }: { children: ReactNode; dark?: boolean; col?: boolean }) => (
  <div className={`pv-row${dark ? ' pv-dark' : ''}${col ? ' pv-col' : ''}`}>{children}</div>
);
const Phone = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <div className={`pv-phone${dark ? ' pv-dark' : ''}`}>{children}</div>;

const NAV = [
  { key: 'home', label: '홈', icon: 'fill-home' as const },
  { key: 'search', label: '검색', icon: 'fill-search' as const },
  { key: 'live', label: '라이브 열기', icon: 'outline-plus-circle' as const, activeIcon: 'fill-plus-circle' as const },
  { key: 'like', label: '찜', icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const },
  { key: 'my', label: '마이', icon: 'outline-user' as const },
];

const TOC = [
  ['foundations', 'Foundations'], ['actions', 'Actions'], ['selection', 'Selection'], ['communication', 'Communication'],
  ['inputs', 'Text inputs'], ['navigation', 'Navigation'], ['containment', 'Containment'], ['patterns', 'Patterns'], ['icons', 'Icons'], ['all-icons', 'All icons'],
];

function App() {
  const [chips, setChips] = useState<string[]>(['향수']);
  const [qty, setQty] = useState(1);
  const [q, setQ] = useState('바이레도');
  const [nav, setNav] = useState('home');
  const [hearts, setHearts] = useState<string[]>(['feature']);
  const heart = (id: string) => ({ icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const, label: '찜하기', pressed: hearts.includes(id), onClick: () => setHearts(hearts.includes(id) ? hearts.filter((x) => x !== id) : [...hearts, id]) });
  const [picked, setPicked] = useState([true, false, true]);
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [chat, setChat] = useState(['오늘 몇 시까지 해요', '사이즈 문의 드려요']);

  return (
    <div className="pv">
      <aside className="pv-side">
        <Logo type="wordmark" height={20} />
        <p className="lp-text-caption-md pv-muted">UI 1.0.0</p>
        <nav>
          {TOC.map(([id, t]) => (
            <a key={id} href={`#${id}`} className="lp-text-body-sm-medium">
              {t}
            </a>
          ))}
        </nav>
      </aside>

      <main className="pv-main">
        <header className="pv-hero">
          <h1 className="lp-text-display-lg lp-reset">WATCH LIVE<br />POP IT</h1>
          <p className="lp-text-body-md-regular pv-muted">LivePop 디자인 시스템의 React 컴포넌트예요. 모든 값은 Figma와 같은 토큰을 써요.</p>
          <pre className="pv-code">npm i ./livepop-ui-1.0.0.tgz{'\n'}import 'livepop-ui/styles.css';{'\n'}import {'{ Button }'} from 'livepop-ui';</pre>
        </header>

        <Section id="foundations" title="Foundations" desc="색 · 타입 · 라디우스는 docs/foundations 문서에 있어요.">
          <Row>
            {['bg-brand', 'bg-inverse', 'bg-muted', 'bg-subtle', 'status-live', 'bg-aqua', 'bg-pink', 'text-error'].map((t) => (
              <div key={t} className="pv-swatch">
                <span style={{ background: `var(--lp-color-${t})` }} />
                <code className="lp-text-caption-sm">{t}</code>
              </div>
            ))}
          </Row>
          <Row col>
            <span className="lp-text-display-md">POP PICKS</span>
            <span className="lp-text-heading-h2">오늘은 어떤 팝업에 들러볼까요</span>
            <span className="lp-text-title-lg">지금 라이브 중</span>
            <span className="lp-text-body-md-regular">셀러에게 바로 물어보세요</span>
            <span className="lp-text-caption-md pv-muted">Caption/md</span>
          </Row>
        </Section>

        <Section id="actions" title="Actions">
          {(['primary', 'secondary', 'tertiary'] as const).map((v) => (
            <Row key={v}>
              {(['sm', 'md', 'lg'] as const).map((s) => (
                <Button key={s} variant={v} size={s}>
                  구매하기
                </Button>
              ))}
              <Button variant={v} size="lg" icon>
                담기
              </Button>
              <Button variant={v} size="lg" disabled>
                품절
              </Button>
            </Row>
          ))}
          <Row>
            {(['primary', 'secondary', 'tertiary'] as const).map((v) =>
              (['xs', 'sm', 'md', 'lg'] as const).map((s) => <IconButton key={v + s} icon="outline-heart" label="좋아요" variant={v} size={s} />),
            )}
            <TextButton>비밀번호 찾기</TextButton>
          </Row>
          <Row dark>
            {(['xs', 'sm', 'md', 'lg'] as const).map((s) => (
              <IconButton key={s} icon="outline-x" label="닫기" variant="overlay" size={s} />
            ))}
          </Row>
          <Row>
            <SocialButton brand="kakao" />
            <SocialButton brand="apple" />
            <SocialButton brand="google" />
            <SocialButton brand="kakao" shape="circle" />
            <SocialButton brand="apple" shape="circle" />
            <SocialButton brand="google" shape="circle" />
          </Row>
          <div style={{ width: 362 }}>
            <SocialButton brand="kakao" shape="label" />
          </div>
        </Section>

        <Section id="selection" title="Selection">
          <Row>
            {['향수', '뷰티', '패션', '리빙'].map((c) => (
              <Chip key={c} selected={chips.includes(c)} onSelectedChange={(on) => setChips(on ? [...chips, c] : chips.filter((x) => x !== c))}>
                {c}
              </Chip>
            ))}
            <Chip size="sm">작게</Chip>
            <Chip size="lg" selected>
              크게
            </Chip>
          </Row>
          <Row>
            <Checkbox label="전체 동의" defaultChecked />
            <Checkbox label="마케팅 수신" />
            <Radio name="pay" label="카드" defaultChecked />
            <Radio name="pay" label="계좌이체" />
            <QuantityStepper value={qty} onChange={setQty} />
          </Row>
        </Section>

        <Section id="communication" title="Communication">
          <Row dark>
            <LiveBadge size="sm" />
            <LiveBadge />
            <StatusBadge icon="outline-clock">오늘 20:00</StatusBadge>
            <StatusBadge size="sm">다시보기</StatusBadge>
            <ViewerCount count={1284} />
          </Row>
          <Row>
            <StatusBadge tone="glass">다시보기</StatusBadge>
            {(['xs', 'sm', 'md', 'lg'] as const).map((s) => (
              <Avatar key={s} name="나연" size={s} src={host.avatar} />
            ))}
            {(['xs', 'sm', 'md', 'lg'] as const).map((s) => (
              <Avatar key={'i' + s} name="pop" size={s} />
            ))}
          </Row>
          <Row dark col>
            <LiveHeader name="NayeonKIM6" avatar={host.avatar} viewers={1284} />
            {chat.map((m, i) => (
              <ChatMessage key={i} nickname={i % 2 ? 'popper22' : 'mintcandy'} message={m} avatar={i % 2 ? undefined : IMG.c} />
            ))}
            <ChatMessage layout="inline" nickname="popper22" message="이거 재입고 되나요" />
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', width: '100%' }}>
              <div style={{ flex: 1 }}><ChatInput onSend={(t) => setChat([...chat, t])} /></div>
              <LiveActionRail />
            </div>
          </Row>
        </Section>

        <Section id="inputs" title="Text inputs">
          <Row col>
            <div style={{ width: 362, display: 'grid', gap: 16 }}>
              <TextField label="이름" placeholder="이름을 입력해 주세요" size="lg" />
              <TextField label="휴대폰 번호" defaultValue="010-1234" error="번호를 다시 확인해 주세요" />
              <TextField label="쿠폰 코드" placeholder="코드 입력" size="sm" />
              <SearchField value={q} onValueChange={setQ} />
              <SearchField value="" onValueChange={() => {}} size="md" />
              <SearchField value="" onValueChange={() => {}} size="sm" />
            </div>
          </Row>
        </Section>

        <Section id="navigation" title="Navigation">
          <Row dark>
            <NavBar items={NAV} value={nav} onChange={setNav} />
          </Row>
          <Row col>
            <Phone>
              <TopBar title="주문서" onBack={() => {}} />
              <div style={{ padding: '0 20px', display: 'grid', gap: 16 }}>
                <SectionHeader title="지금 라이브" count={12} action={{ type: 'icon', label: '전체 보기' }} />
                <SectionHeader title="최근 검색어" size="md" action={{ type: 'text', label: '전체 삭제' }} />
              </div>
              <BottomBar label="159,600원 결제하기" consent="주문 내용을 확인했고 결제에 동의해요" />
            </Phone>
          </Row>
        </Section>

        <Section id="containment" title="Containment">
          <Row>
            <div style={{ width: 384 }}>
              <LiveCardFeature image={IMG.a} host={host} title="byredo gypsy time sale" meta="GYPSY WATER 오 드 퍼퓸 100ml" action={heart('feature')} />
            </div>
            <LiveCardThumbnail image={IMG.b} host={host} title="byredo gypsy time sale" action={heart('thumb')} />
            <LiveCardThumbnail image={IMG.c} host={host} title="오늘만 이 가격 니치 향수 특가" live={false} />
          </Row>
          <Row col>
            <div style={{ width: 362, display: 'grid', gap: 20 }}>
              <LiveListItem image={IMG.d} host={host} title="byredo gypsy time sale" action={heart('list')} />
              <OrderItem image={IMG.a} brand="BYREDO" name="집시 워터 오 드 퍼퓸 100ml" discount={30} amount={159600} original={228000} quantity={qty} onQuantityChange={setQty} />
              {picked.map((p, i) => (
                <ProductListItem key={i} image={IMG.b} brand="BYREDO" name="집시 워터 오 드 퍼퓸 100ml" discount={30} amount={159600} original={228000} selected={p} onSelectedChange={(on) => setPicked(picked.map((x, j) => (j === i ? on : x)))} />
              ))}
            </div>
          </Row>
          <Row dark>
            <div style={{ width: 306 }}>
              <LiveProductCard image={IMG.a} brand="BYREDO" name="집시 워터 오 드 퍼퓸 100ml" discount={30} amount={159600} onAdd={() => setToast('장바구니에 담았어요')} />
            </div>
          </Row>
          <Row col>
            <div style={{ width: 362 }}>
              <InfoRow label="배송지" value="김나연 · 010-1234-5678" detail="서울 성동구 왕십리로 83-21 1204호" onClick={() => {}} />
              <InfoRow label="결제수단" value="카카오페이" onClick={() => {}} />
            </div>
            <div style={{ width: 362, display: 'grid', gap: 12 }}>
              <PriceRow label="상품 금액" value={228000} />
              <PriceRow label="할인 금액" value={68400} type="discount" />
              <PriceRow label="배송비" value="무료" type="muted" />
              <PriceRow label="결제 금액" value={159600} type="total" />
            </div>
          </Row>
          <Row col>
            <div style={{ width: 362 }}>
              <RecentSearchRow keyword="바이레도" onRemove={() => {}} />
              <RecentSearchRow keyword="니치 향수" onRemove={() => {}} />
            </div>
            <div style={{ display: 'flex', gap: 16 }}>
              {['BYREDO', 'LE LABO', 'DIPTYQUE', 'AESOP'].map((b, i) => (
                <BrandItem key={b} name={b} logo={Object.values(IMG)[i]} />
              ))}
            </div>
          </Row>
          <Row col>
            <Toast message="링크를 복사했어요" />
            <Toast message="링크를 복사했어요" action={{ label: '실행 취소', onClick: () => {} }} />
            <Toast message="장바구니에 담았어요" thumbnail={IMG.a} action={{ label: '보러 가기', onClick: () => {} }} />
            <Button variant="secondary" size="md" onClick={() => setSheet(true)}>
              바텀시트 열기
            </Button>
          </Row>
        </Section>

        <Section id="patterns" title="Patterns" desc="피그마 패턴 9개를 컴포넌트로만 만든 화면이에요. 코드는 examples 폴더에 있어요. 새 화면을 만들 때 참고하세요.">
          <div className="pv-screens">
            {PATTERNS.map(([name, file, S, bar, home]) => (
              <figure key={name} className="pv-screen-wrap">
                <div className="pv-screen"><S /><DeviceChrome bar={bar} home={home} /></div>
                <figcaption className="lp-text-body-sm-medium">{name} <code className="lp-text-caption-md pv-muted">examples/{file}.tsx</code></figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section id="icons" title="Icons" desc="outline = 기본 상태 · fill = 선택 상태. 색은 currentColor를 따라가요.">
          <div className="pv-icons">
            {iconNames.map((n) => (
              <div key={n} className="pv-icon">
                <Icon name={n} />
                <code className="lp-text-caption-sm">{n}</code>
              </div>
            ))}
          </div>
          <Row>
            <Logo type="wordmark" height={32} />
            <Logo type="symbol" height={32} />
            <AppIcon size={56} />
            <AppIcon size={32} />
            <AppIcon size={16} />
            <code className="lp-text-caption-sm">AppIcon · 파비콘과 앱 아이콘이에요 (livepop-ui/brand)</code>
          </Row>
        </Section>

        <Section id="all-icons" title="All icons" desc="피그마 아이콘 전체예요. 이름으로 찾아서 import { 이름 } from 'livepop-ui/icons' 로 쓰면 돼요.">
          <AllIconGrid />
        </Section>
      </main>

      <BottomSheet open={sheet} onClose={() => setSheet(false)} title="POP PICKS" action={{ label: `${picked.filter(Boolean).length}개 담기`, onClick: () => setSheet(false) }}>
        {picked.map((p, i) => (
          <ProductListItem key={i} image={IMG.b} brand="BYREDO" name="집시 워터 오 드 퍼퓸 100ml" discount={30} amount={159600} original={228000} selected={p} onSelectedChange={(on) => setPicked(picked.map((x, j) => (j === i ? on : x)))} />
        ))}
      </BottomSheet>
      {toast && (
        <div className="pv-toast" onClick={() => setToast(null)}>
          <Toast message={toast} thumbnail={IMG.a} />
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
