// Product pages: foundations, components and patterns of the livepop-ui package.
// Structure after SEED (seed-design.io): Get started · Foundations · Components · Screens.
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import {
  AppIcon, Avatar, BottomBar, BottomSheet, BrandItem, Button, ChatInput, ChatMessage, Checkbox, Chip, Icon, IconButton, iconNames, InfoRow,
  LiveActionRail, LiveBadge, LiveCardFeature, LiveCardThumbnail, LiveHeader, LiveListItem, LiveProductCard, NavBar, OrderItem, PriceRow,
  ProductListItem, QuantityStepper, Radio, RecentSearchRow, SearchField, SectionHeader, SocialButton, StatusBadge, TextButton, TextField,
  Toast as LpToast, TopBar, ViewerCount,
} from 'livepop-ui';
import {
  CheckoutScreen, DiscoverScreen, LiveProductsScreen, LiveScreen, LoginScreen, OnboardingScreen, OrderCompleteScreen, SearchScreen, SplashScreen,
} from '../examples';
import { BRANDS, CHATS, FEATURED, HOST, IMG, PRODUCTS, RECENT } from '../examples/data';
import { STATUS_BAR_SVG } from '../preview/statusbar';
import tokensCss from '../packages/livepop-ui/dist/tokens.css';
import cover from './img/product-cover.jpg';
import { Code, copy, Props, Sec, SideNav, Sub, textOn, type NavRow } from './ui';

/* ---------- pages ---------- */
type Page = { id: string; label: string; title: string; group: string };
export const PRODUCT_PAGES: Page[] = [
  { id: 'start', label: '시작하기', title: 'Get started', group: '' },
  { id: 'tokens', label: '디자인 토큰', title: 'Tokens', group: '기초' },
  { id: 'color', label: '색상', title: 'Color', group: '기초' },
  { id: 'type', label: '타이포그래피', title: 'Type', group: '기초' },
  { id: 'space', label: '간격과 모서리', title: 'Spacing', group: '기초' },
  { id: 'elevation', label: '그림자', title: 'Elevation', group: '기초' },
  { id: 'motion', label: '모션', title: 'Motion', group: '기초' },
  { id: 'icons', label: '아이콘', title: 'Icons', group: '기초' },
  { id: 'buttons', label: '버튼', title: 'Buttons', group: '컴포넌트' },
  { id: 'selection', label: '선택', title: 'Selection', group: '컴포넌트' },
  { id: 'inputs', label: '입력', title: 'Inputs', group: '컴포넌트' },
  { id: 'navigation', label: '내비게이션', title: 'Navigation', group: '컴포넌트' },
  { id: 'cards', label: '카드', title: 'Cards', group: '컴포넌트' },
  { id: 'sheets', label: '시트', title: 'Sheets', group: '컴포넌트' },
  { id: 'toasts', label: '토스트', title: 'Toasts', group: '컴포넌트' },
  { id: 'live', label: '라이브', title: 'Live', group: '컴포넌트' },
  { id: 'patterns', label: '구성 사례', title: 'Patterns', group: '패턴' },
];
const navRows = (current: string): NavRow[] => {
  const rows: NavRow[] = [];
  let g = '-';
  for (const p of PRODUCT_PAGES) {
    if (p.group !== g) { g = p.group; if (g) rows.push({ id: `g-${g}`, label: g, kind: 'group' }); }
    rows.push({ id: `p-${p.id}`, label: p.label, kind: 'page', href: `#/product/${p.id}`, current: p.id === current });
  }
  return rows;
};

/* ---------- tokens parsed from the package ---------- */
const VARS = (() => {
  const vars = new Map<string, string>();
  for (const m of (tokensCss as string).matchAll(/(--lp-[\w-]+):\s*([^;]+);/g)) vars.set(m[1], m[2].trim());
  return vars;
})();
const resolve = (v: string): string => { const m = v.match(/^var\((--lp-[\w-]+)\)$/); return m ? resolve(VARS.get(m[1]) ?? v) : v; };
const pick = (prefix: string) => [...VARS].filter(([k]) => k.startsWith(prefix));

/* ---------- shared bits ---------- */
const Stage = ({ children, tone, col, style }: { children: ReactNode; tone?: 'dark' | 'photo'; col?: boolean; style?: CSSProperties }) => (
  <div className="s-stage" data-tone={tone} data-col={col} style={style}>{children}</div>
);
const Rules = ({ items }: { items: ReactNode[] }) => <ul className="s-rules">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
/* a phone-width box: fixed children (sheet scrim) stay inside it */
const Phone = ({ children, h }: { children: ReactNode; h: number }) => <div className="s-mini" style={{ height: h }}>{children}</div>;

/* =========================================================
   Get started
   ========================================================= */
function Start() {
  return (
    <>
      <p className="s-lead">LIVEPOP의 프로덕트 디자인 시스템 POPCORN입니다.</p>
      <Sec id="install" title="설치" text="패키지를 설치하고 스타일 파일을 불러옵니다. React 18 이상을 지원합니다.">
        <Code>{`npm i ./livepop-ui-1.0.0.tgz

// main.tsx 또는 app/layout.tsx 에서 한 번만
import 'livepop-ui/styles.css';
import { PressFeedback } from 'livepop-ui';

// 앱 최상단에 한 번 렌더링합니다
<PressFeedback />`}</Code>
      </Sec>
      <Sec id="first" title="사용법" text="컴포넌트는 livepop-ui에서 불러옵니다.">
        <Stage><div className="s-w362"><Button variant="primary" size="lg" fullWidth>159,600원 결제하기</Button></div></Stage>
        <Code>{`import { Button } from 'livepop-ui';

<Button variant="primary" size="lg" fullWidth>159,600원 결제하기</Button>`}</Code>
      </Sec>
      <Sec id="figma" title="피그마 연동" text="피그마 변수와 컴포넌트는 코드와 같은 이름을 사용합니다. Dev Mode에서 변수를 선택하면 CSS 변수 이름이 표시됩니다.">
        <table className="s-table">
          <thead><tr><th>피그마</th><th>코드</th></tr></thead>
          <tbody>
            <tr><td><code>bg/brand</code></td><td><code>var(--lp-color-bg-brand)</code></td></tr>
            <tr><td><code>space/20</code></td><td><code>var(--lp-space-20)</code></td></tr>
            <tr><td><code>Title/md</code></td><td><code>.lp-text-title-md</code></td></tr>
            <tr><td><code>Button · Primary · Large</code></td><td><code>{'<Button variant="primary" size="lg">'}</code></td></tr>
          </tbody>
        </table>
      </Sec>
      <Sec id="rules" title="원칙">
        <div className="s-cards4">
          {[
            ['컴포넌트 우선', 'UI는 기존 컴포넌트를 우선 사용합니다. 해당 컴포넌트가 없을 때만 새로 만듭니다.'],
            ['토큰 사용', '색과 크기는 HEX와 px 값 대신 토큰을 사용합니다.'],
            ['Primary 버튼', 'Primary 버튼은 한 화면에 하나만 사용합니다.'],
            ['앱 문구', '앱 문구는 마이크로 카피 가이드를 따릅니다.'],
          ].map(([h, t], i) => <div key={h} className="s-card4"><span>{String(i + 1).padStart(2, '0')}</span><b>{h}</b><p>{t}</p></div>)}
        </div>
      </Sec>
      <Sec id="ai" title="AI 코딩 도구" text="설치 스크립트는 패키지 설치와 스타일 연결 그리고 AGENTS.md 등록을 실행합니다.">
        <Code>{`node 디자인시스템/scripts/install.mjs <앱 폴더>`}</Code>
      </Sec>
    </>
  );
}

/* =========================================================
   Design tokens
   ========================================================= */
const TERMS: [string, string][] = [
  ['bg', '배경'],
  ['text · icon', '텍스트와 아이콘'],
  ['border', '테두리'],
  ['on-', '색 배경 위의 텍스트와 아이콘'],
  ['subtle', '옅은 배경용 변형'],
  ['hover · pressed', 'Hover와 Pressed 상태'],
  ['inverse', '어두운 배경용 색'],
];
const KINDS: { name: string; prefix: string; page?: string }[] = [
  { name: '색상', prefix: '--lp-color-', page: 'color' },
  { name: '간격', prefix: '--lp-space-', page: 'space' },
  { name: '모서리', prefix: '--lp-radius-', page: 'space' },
  { name: '선 두께', prefix: '--lp-border-width-', page: 'space' },
  { name: '그림자', prefix: '--lp-shadow-', page: 'elevation' },
  { name: '흐림', prefix: '--lp-blur-', page: 'elevation' },
  { name: '시간', prefix: '--lp-duration-', page: 'motion' },
  { name: '곡선', prefix: '--lp-ease-', page: 'motion' },
  { name: '서체', prefix: '--lp-font-', page: 'type' },
];
function Tokens() {
  const parts = [['--lp', '접두어'], ['color', '종류'], ['bg', '속성'], ['brand', '역할'], ['hover', '상태']];
  return (
    <>
      <p className="s-lead">디자인 토큰은 색과 간격 같은 값에 붙인 이름입니다.</p>
      <Sec id="levels" title="토큰 구조" text="Palette 토큰은 색 값 그대로이고 Semantic 토큰은 쓰임에 맞게 붙인 이름입니다. 컴포넌트는 Semantic 토큰을 사용합니다.">
        <div className="s-flow">
          <div className="s-flow-box"><small>팔레트</small><i style={{ background: '#C5F655' }} /><code>lime-300</code><span>#C5F655</span></div>
          <span className="s-flow-arrow" aria-hidden>→</span>
          <div className="s-flow-box"><small>시맨틱</small><i style={{ background: 'var(--lp-color-bg-brand)' }} /><code>bg-brand</code><span>브랜드 배경</span></div>
          <span className="s-flow-arrow" aria-hidden>→</span>
          <div className="s-flow-box"><small>컴포넌트</small><div className="s-flow-demo"><Button size="md">담기</Button></div><code>Button primary</code><span>배경 bg-brand</span></div>
        </div>
      </Sec>
      <Sec id="names" title="네이밍" text="토큰 이름은 접두어와 종류 그리고 속성과 역할과 상태 순서로 구성됩니다.">
        <div className="s-anatomy">
          {parts.map(([w, l], i) => <div key={w}><code>{i ? `-${w}` : w}</code><small>{l}</small></div>)}
        </div>
        <dl className="s-terms">
          {TERMS.map(([w, d]) => <div key={w}><dt><code>{w}</code></dt><dd>{d}</dd></div>)}
        </dl>
      </Sec>
      <Sec id="kinds" title="토큰 종류" text="토큰은 색과 간격 그리고 모서리와 그림자 그리고 시간과 곡선으로 구성됩니다. 텍스트는 글자 스타일로 정의합니다.">
        <table className="s-table">
          <thead><tr><th>종류</th><th>이름</th><th>개수</th><th /></tr></thead>
          <tbody>
            {KINDS.map((k) => (
              <tr key={k.name}><td>{k.name}</td><td><code>{k.prefix}*</code></td><td>{pick(k.prefix).length}</td><td>{k.page && <a className="s-link" href={`#/product/${k.page}`}>보기</a>}</td></tr>
            ))}
            <tr><td>글자 스타일</td><td><code>.lp-text-*</code></td><td>32</td><td><a className="s-link" href="#/product/type">보기</a></td></tr>
          </tbody>
        </table>
      </Sec>
      <Sec id="code" title="사용 방법" text="토큰은 CSS 변수와 Tailwind 프리셋 그리고 JavaScript 객체로 사용합니다.">
        <Code>{`/* CSS */
.my-card { background: var(--lp-color-bg-default); border-radius: var(--lp-radius-2xl); }

// tailwind.config.js
module.exports = { presets: [require('livepop-ui/tailwind-preset')] };

// JS
import { tokens } from 'livepop-ui/tokens';`}</Code>
      </Sec>
      <Sec id="change" title="수정 방법" text={<>토큰 값은 <code>scripts/build_tokens.py</code>에서 수정합니다. 피그마 변수에 같은 값을 반영한 뒤 패키지를 다시 빌드합니다.</>}>
        <Code>{`python3 scripts/build_tokens.py
cd packages/livepop-ui && npm run build && npm pack`}</Code>
      </Sec>
    </>
  );
}

/* =========================================================
   Color
   ========================================================= */
const GROUP: Record<string, { label: string; desc: string }> = {
  bg: { label: '배경', desc: '화면과 컴포넌트의 배경 색입니다.' },
  text: { label: '텍스트', desc: '본문은 primary 보조 텍스트는 secondary를 사용합니다. 색 배경 위의 텍스트는 on 토큰을 사용합니다.' },
  icon: { label: '아이콘', desc: '아이콘 색입니다. 텍스트와 같은 규칙을 따릅니다.' },
  border: { label: '테두리', desc: '기본은 default 강조는 strong Focus 상태는 focus를 사용합니다.' },
  status: { label: '라이브 상태', desc: '방송 중과 다시보기 그리고 방송 예정 배지의 색입니다.' },
  feedback: { label: '피드백', desc: '성공과 안내 그리고 주의와 오류 상태를 표현합니다. 옅은 배경은 subtle을 사용합니다.' },
  depth: { label: '깊이', desc: '' },
};
function Color() {
  const { groups, ramps } = useMemo(() => {
    const alias = (v: string) => v.match(/^var\(--lp-color-([\w-]+)\)$/)?.[1] ?? '';
    const semantic = [...VARS].filter(([k, v]) => /^--lp-color-(bg|text|icon|border|status|feedback|depth)-/.test(k) && v.startsWith('var('));
    const groups: Record<string, { name: string; alias: string; value: string }[]> = {};
    for (const [k, v] of semantic) (groups[k.split('-')[4]] ??= []).push({ name: k, alias: alias(v), value: resolve(v) });
    const ramps = ['lime', 'aqua', 'pink', 'red', 'amber', 'green', 'neutral'].map((hue) => ({
      hue,
      steps: [...VARS].filter(([k]) => new RegExp(`^--lp-color-${hue}-\\d+$`).test(k) && !k.endsWith('-0')).map(([k, v]) => ({ step: k.split('-').pop()!, name: k, value: v })),
    }));
    return { groups, ramps };
  }, []);
  const pairs = [
    ['bg-brand', 'text-on-lime', '팝 라임'],
    ['bg-aqua', 'text-on-aqua', '아쿠아 블루'],
    ['bg-pink', 'text-on-pink', '라이브 핑크'],
    ['bg-inverse', 'text-inverse', '라임 블랙'],
  ];
  return (
    <>
      <p className="s-lead">색으로 브랜드를 드러내고 중요한 정보와 상태를 구분합니다.</p>
      <Sec id="roles" title="시맨틱 색상" text={<>컴포넌트는 역할이 정의된 시맨틱 색상을 사용합니다. 행을 누르면 토큰 이름이 복사됩니다.</>}>
        <div className="s-tokens">
          {Object.entries(groups).map(([g, list]) => (
            <section key={g} className="s-group">
              <h3>{GROUP[g]?.label ?? g}</h3>
              {GROUP[g]?.desc && <p className="s-group-desc">{GROUP[g].desc}</p>}
              {list.map((t) => (
                <button data-tip="이름 복사" key={t.name} className="s-row" onClick={() => copy(`var(${t.name})`)}>
                  <i style={{ '--c': t.value } as CSSProperties} />
                  <code>{t.name.replace('--lp-color-', '')}</code>
                  <small>{t.alias}</small>
                </button>
              ))}
            </section>
          ))}
        </div>
      </Sec>
      <Sec id="pairs" title="색상 조합" text="색 배경 위에는 지정된 on 텍스트 색을 사용합니다. 라임과 아쿠아 그리고 핑크 배경에는 흰색과 회색 텍스트를 사용하지 않습니다.">
        <div className="s-cpairs">
          {pairs.map(([bg, fg, name]) => (
            <div key={bg} className="s-cpair" style={{ background: `var(--lp-color-${bg})`, color: `var(--lp-color-${fg})` }}>
              <b>{name}</b>
              <span><code>{bg}</code><br /><code>{fg}</code></span>
            </div>
          ))}
        </div>
      </Sec>
      <Sec id="meaning" title="사용 기준" text="라임은 Primary 행동과 브랜드 요소에만 사용합니다. 빨강은 오류와 할인에 분홍은 찜에 사용합니다. 장식 목적으로 색을 사용하지 않습니다." />
      <Sec id="palette" title="팔레트" text="팔레트는 시맨틱 색상이 없는 경우에만 사용합니다. 단계는 50부터 950까지이며 숫자가 클수록 진합니다. 칸을 누르면 HEX 값이 복사됩니다.">
        <div className="s-ramps">
          <div className="s-ramp-head"><span />{ramps[0].steps.map((s) => <span key={s.step}>{s.step}</span>)}</div>
          {ramps.map((r) => (
            <div key={r.hue} className="s-ramp">
              <b>{r.hue}</b>
              {r.steps.map((s) => (
                <button data-tip="값 복사" key={s.name} style={{ background: s.value, color: s.value.startsWith('#') ? textOn(s.value) : undefined }} onClick={() => copy(s.value)} aria-label={`${r.hue} ${s.step} ${s.value}`}>
                  <span>{s.value.replace('#', '')}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </Sec>
    </>
  );
}

/* =========================================================
   Type
   ========================================================= */
const TYPE: { group: string; note: string; rows: [string, string, string][] }[] = [
  { group: 'Display', note: '영문 대문자 타이틀', rows: [['display-xl', '72 / 60', 'POP PICKS'], ['display-md', '48 / 40', 'WATCH LIVE'], ['display-xs', '32 / 28', 'TIME SALE'], ['display-2xs', '24 / 22', 'POP PICKS']] },
  { group: 'Heading', note: '한글 화면 타이틀', rows: [['heading-h1', '32 / 40', '오늘의 라이브'], ['heading-h2', '28 / 36', '오늘의 라이브'], ['heading-h3', '24 / 32', '주문이 끝났어요'], ['heading-h4', '20 / 28', '주문이 끝났어요']] },
  { group: 'Title', note: '섹션과 카드 타이틀', rows: [['title-lg', '18 / 26', '지금 라이브'], ['title-md', '16 / 24', '집시 워터 오 드 퍼퓸'], ['title-sm', '14 / 20', '최근 검색어']] },
  { group: 'Body', note: '본문 Regular · Medium · SemiBold', rows: [['body-lg-regular', '17 / 26', '셀러에게 바로 물어보세요'], ['body-md-regular', '15 / 22', '셀러에게 바로 물어보세요'], ['body-sm-regular', '14 / 20', '셀러에게 바로 물어보세요'], ['body-xs-regular', '13 / 19', '셀러에게 바로 물어보세요']] },
  { group: 'Label', note: '버튼과 칩 그리고 탭', rows: [['label-lg', '16 / 16', '장바구니 담기'], ['label-md', '14 / 14', '장바구니 담기'], ['label-sm', '12 / 12', '장바구니 담기'], ['label-overline', '11 / 11', 'NEW DROP']] },
  { group: 'Caption', note: '메타 정보', rows: [['caption-md', '12 / 16', '1시간 전'], ['caption-sm', '11 / 14', '1시간 전']] },
];
function TypePage() {
  return (
    <>
      <p className="s-lead">글자 스타일은 서체와 크기와 굵기와 행간을 정해 둔 묶음입니다.</p>
      <Sec id="faces" title="서체" text="영문 대문자 타이틀은 PP Nikkei Journal을 사용합니다. 한글과 그 밖의 텍스트는 Pretendard를 사용합니다.">
        <div className="s-fonts">
          <div className="s-font s-font-title"><span>Aa</span><div><b>PP Nikkei Journal Ultrabold</b><small>영문 대문자 제목</small></div></div>
          <div className="s-font s-font-body"><span>가Aa</span><div><b>Pretendard 400 · 500 · 600</b><small>한글과 본문 그리고 UI</small></div></div>
        </div>
      </Sec>
      <Sec id="scale" title="글자 스타일" text={<>스타일 이름은 피그마 Text Style과 같습니다. 코드에서는 <code>.lp-text-</code> 클래스를 사용합니다. 행을 누르면 클래스 이름이 복사됩니다.</>}>
        {TYPE.map((g) => (
          <div key={g.group} className="s-typegroup">
            <div className="s-typehead"><b>{g.group}</b><span>{g.note}</span></div>
            {g.rows.map(([cls, spec, sample]) => (
              <button data-tip="이름 복사" key={cls} className="s-typerow" onClick={() => copy(`lp-text-${cls}`)}>
                <span className={`lp-text-${cls}`}>{sample}</span>
                <code>{cls}</code>
                <small>{spec}</small>
              </button>
            ))}
          </div>
        ))}
      </Sec>
      <Sec id="use" title="사용 기준">
        <Rules items={[
          '한글 화면 타이틀은 Heading 영문 브랜드 타이틀은 Display를 사용합니다.',
          '섹션 타이틀은 Title/lg 카드 타이틀은 Title/md 본문은 Body/md를 기본으로 사용합니다.',
          '버튼과 칩 그리고 탭은 Label을 사용합니다. 시청자 수 같은 숫자도 Label을 사용합니다.',
          '굵기는 SemiBold까지 사용합니다.',
          '행간은 정수 px 값을 사용합니다.',
        ]} />
      </Sec>
    </>
  );
}

/* =========================================================
   Spacing and radius
   ========================================================= */
const RADIUS_USE: Record<string, string> = {
  xs: '작은 태그', sm: '영상 위 배지', md: '작은 썸네일', 'field-sm': '작은 입력 필드', lg: '입력 필드와 상품 이미지', xl: '큰 입력 필드',
  '2xl': '미디어', '3xl': '썸네일 카드', '4xl': '피처 카드', '5xl': '바텀 시트', full: '버튼과 칩 그리고 아바타',
};
function SpacePage() {
  const space = pick('--lp-space-').filter(([k]) => k !== '--lp-space-0');
  const radius = pick('--lp-radius-').filter(([k]) => k !== '--lp-radius-none');
  const widths = pick('--lp-border-width-').filter(([k]) => !k.endsWith('none'));
  return (
    <>
      <p className="s-lead">간격은 4px 단위로 맞춥니다.</p>
      <Sec id="scale" title="간격" text="간격 토큰은 2부터 160까지입니다. 2와 6은 작은 컴포넌트 내부에만 사용합니다. 10은 full 모서리 버튼의 아이콘 정렬 보정에만 사용합니다. 행을 누르면 토큰 이름이 복사됩니다.">
        <div className="s-spaces">
          {space.map(([k, v]) => (
            <button data-tip="이름 복사" key={k} className="s-space" onClick={() => copy(`var(${k})`)}>
              <code>{k.replace('--lp-', '')}</code><i style={{ width: v }} /><small>{v}</small>
            </button>
          ))}
        </div>
      </Sec>
      <Sec id="steps" title="간격 단계" text="간격은 다섯 단계로 구분합니다. 화면 좌우 여백은 20 카드 사이는 12 섹션 사이는 32에서 40을 사용합니다.">
        <table className="s-table">
          <thead><tr><th>단계</th><th>범위</th><th>예시</th></tr></thead>
          <tbody>
            <tr><td>Inline</td><td>2 – 8</td><td>아이콘과 텍스트 사이 그리고 배지 내부</td></tr>
            <tr><td>Component</td><td>8 – 20</td><td>버튼과 칩 그리고 입력 필드의 내부 여백</td></tr>
            <tr><td>Stack</td><td>20 – 32</td><td>카드 내부와 리스트 사이</td></tr>
            <tr><td>Section</td><td>40 – 64</td><td>섹션 사이</td></tr>
            <tr><td>Layout</td><td>72 – 160</td><td>페이지 여백과 히어로</td></tr>
          </tbody>
        </table>
      </Sec>
      <Sec id="radius" title="모서리" text="모서리는 요소 크기에 비례합니다. 안쪽 요소의 모서리는 바깥 모서리에서 여백만큼 뺀 값입니다. 칸을 누르면 토큰 이름이 복사됩니다.">
        <div className="s-radii">
          {radius.map(([k, v]) => {
            const n = k.replace('--lp-radius-', '');
            return (
              <button data-tip="이름 복사" key={k} className="s-radius" onClick={() => copy(`var(${k})`)}>
                <i style={{ borderTopLeftRadius: v }} />
                <code>{n}</code><small>{v === '999px' ? 'full' : v}</small>
                <span>{RADIUS_USE[n] ?? ''}</span>
              </button>
            );
          })}
        </div>
      </Sec>
      <Sec id="stroke" title="선 두께" text="구분선은 1 테두리는 1.5 Selected와 Focus 상태는 2를 사용합니다.">
        <div className="s-widths">
          {widths.map(([k, v]) => <div key={k}><i style={{ borderTopWidth: v }} /><code>{k.replace('--lp-border-width-', '')}</code><small>{v}</small></div>)}
        </div>
      </Sec>
    </>
  );
}

/* =========================================================
   Elevation
   ========================================================= */
const SHADOW_USE: Record<string, string> = { xs: '입력 필드와 체크박스', sm: 'Hover 상태의 카드', md: '내비게이션 바', lg: '토스트와 팝오버', xl: '바텀 시트', '2xl': '모달' };
function Elevation() {
  return (
    <>
      <p className="s-lead">그림자는 화면 위에 떠 있는 요소에만 사용합니다.</p>
      <Sec id="shadow" title="그림자" text="그림자는 라임 블랙 톤의 두 레이어로 구성됩니다.">
        <div className="s-shadows">
          {pick('--lp-shadow-').map(([k]) => {
            const n = k.replace('--lp-shadow-', '');
            return <button data-tip="이름 복사" key={k} className="s-shadow" style={{ boxShadow: `var(${k})` }} onClick={() => copy(`var(${k})`)}><code>{n}</code><span>{SHADOW_USE[n]}</span></button>;
          })}
        </div>
      </Sec>
      <Sec id="blur" title="흐림" text="영상 위의 배지와 버튼은 반투명 배경에 흐림 40을 사용합니다. 카드 하단 텍스트 영역에는 흐림 80을 그라데이션으로 사용합니다.">
        <Stage tone="photo">
          <StatusBadge>다시보기</StatusBadge>
          <ViewerCount count={7931} />
          <IconButton icon="outline-x" label="닫기" variant="overlay" />
        </Stage>
      </Sec>
      <Sec id="rules" title="사용 기준">
        <Rules items={[
          '한 화면에는 그림자를 두 단계까지 사용합니다.',
          '카드와 리스트는 그림자 대신 배경 색으로 구분합니다.',
          '라임 포커스 링은 키보드 Focus 상태에만 표시합니다.',
        ]} />
      </Sec>
    </>
  );
}

/* =========================================================
   Motion
   ========================================================= */
const DURATION_USE: Record<string, string> = {
  press: '버튼과 칩의 누름 반응', fast: '입력 필드 테두리와 선택 상태', base: '시트 뒤 딤 처리', slow: '토스트 등장',
  spring: '찜과 체크 아이콘 등장', glide: '내비게이션 바 인디케이터 이동', sheet: '바텀 시트 열기와 닫기',
};
// each duration plays with the curve it is paired with in the components, so spring bounces and sheet glides
const DURATION_EASE: Record<string, string> = { fast: 'ease', spring: 'var(--lp-ease-spring)', glide: 'var(--lp-ease-glide)', sheet: 'var(--lp-ease-drawer)' };
const EASE_USE: Record<string, string> = {
  out: '등장과 퇴장', 'in-out': '화면 안에서 위치 이동', drawer: '시트', pop: '누름 반응', rise: '하단에서 등장', spring: '반동이 있는 움직임', glide: '감속하며 멈추는 이동',
};
function MotionRow({ name, sub, dur, ease }: { name: string; sub: string; dur: string; ease: string }) {
  const [on, setOn] = useState(false);
  return (
    <button className="s-mrow" onClick={() => { setOn(false); requestAnimationFrame(() => requestAnimationFrame(() => setOn(true))); }} aria-label={`${name} 재생`}>
      <code>{name}</code>
      <span className="s-mtrack"><i style={{ transform: on ? 'translateX(calc(100cqw - 20px))' : 'none', transition: on ? `transform ${dur} ${ease}` : 'none' }} /></span>
      <small>{sub}</small>
    </button>
  );
}
function MotionPage() {
  return (
    <>
      <p className="s-lead">모션은 무엇이 바뀌었는지 알려 줍니다. 시간과 곡선 토큰으로 움직임을 맞춥니다.</p>
      <Sec id="duration" title="시간" text="시간 토큰은 일곱 단계입니다. 행을 누르면 해당 시간으로 재생됩니다.">
        <div className="s-mlist">
          {pick('--lp-duration-').map(([k, v]) => {
            const n = k.replace('--lp-duration-', '');
            return <MotionRow key={k} name={`${n} ${v}`} sub={DURATION_USE[n] ?? ''} dur={v} ease={DURATION_EASE[n] ?? 'var(--lp-ease-out)'} />;
          })}
        </div>
      </Sec>
      <Sec id="ease" title="곡선" text="행을 누르면 각 곡선이 520ms 동안 재생됩니다.">
        <div className="s-mlist">
          {pick('--lp-ease-').map(([k]) => {
            const n = k.replace('--lp-ease-', '');
            return <MotionRow key={k} name={n} sub={EASE_USE[n] ?? ''} dur="520ms" ease={`var(${k})`} />;
          })}
        </div>
      </Sec>
      <Sec id="reduce" title="움직임 줄이기" text="기기의 동작 줄이기 설정이 켜져 있으면 모션 없이 상태가 바뀝니다." />
      <Sec id="brand" title="브랜드 모션" text={<>로고와 화면 전환 모션은 <a className="s-link" href="#/">브랜드</a> 페이지에 정의되어 있습니다.</>} />
    </>
  );
}

/* =========================================================
   Icons
   ========================================================= */
type IconSet = { outline: [string, string][]; fill: [string, string][] };
function useIconSet() {
  const w = window as unknown as { LP_ICONS?: IconSet };
  const [set, setSet] = useState<IconSet | undefined>(w.LP_ICONS);
  useEffect(() => {
    if (set) return;
    const s = document.createElement('script');
    s.src = './assets/icons-all.js';
    s.onload = () => setSet(w.LP_ICONS);
    document.head.appendChild(s);
  }, []);
  return set;
}
function AllIcons() {
  const set = useIconSet();
  const [style, setStyle] = useState<'outline' | 'fill'>('outline');
  const [q, setQ] = useState('');
  const list = set ? set[style] : [];
  const key = q.trim().toLowerCase().replace(/[\s-]/g, '');
  const shown = key ? list.filter(([n]) => n.toLowerCase().includes(key)) : list;
  return (
    <>
      <div className="s-ibar">
        <div className="s-ibar-tabs">
          <Chip size="sm" selected={style === 'outline'} onClick={() => setStyle('outline')}>Outline {set ? set.outline.length : ''}</Chip>
          <Chip size="sm" selected={style === 'fill'} onClick={() => setStyle('fill')}>Fill {set ? set.fill.length : ''}</Chip>
        </div>
        <div className="s-ibar-search"><SearchField size="sm" value={q} onValueChange={setQ} placeholder="영문 이름으로 찾기" aria-label="아이콘 검색" /></div>
      </div>
      {!set && <p className="s-body">아이콘을 불러오는 중입니다</p>}
      {set && !shown.length && <p className="s-body">찾는 아이콘이 없습니다</p>}
      <div className="s-icons s-icons-all">
        {shown.map(([n, body]) => (
          <button data-tip="이름 복사" key={n} className="s-icon" onClick={() => copy(n)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden dangerouslySetInnerHTML={{ __html: body }} />
            <code>{n}</code>
          </button>
        ))}
      </div>
    </>
  );
}
function IconsPage() {
  return (
    <>
      <p className="s-lead">아이콘은 글자를 읽지 않아도 무엇을 하는지 바로 알 수 있게 합니다.</p>
      <Sec id="all" title="전체 아이콘" text="앱에서 쓰는 아이콘입니다. 평소에는 outline 아이콘을 쓰고 Selected 상태에는 fill 아이콘을 씁니다. 칸을 누르면 컴포넌트 이름이 복사됩니다.">
        <AllIcons />
        <Code>{`import { OutlineGift01 } from 'livepop-ui/icons';`}</Code>
      </Sec>
      <Sec id="size" title="크기와 색" text="기본 크기는 24이며 16과 20 그리고 32를 함께 사용합니다. 색은 icon 토큰을 사용합니다.">
        <Stage>
          {[16, 20, 24, 32].map((s) => <div key={s} className="s-isize"><Icon name="outline-heart" size={s} /><small>{s}</small></div>)}
          {(['icon-primary', 'icon-secondary', 'icon-brand'] as const).map((t) => <div key={t} className="s-isize" style={{ color: `var(--lp-color-${t})` }}><Icon name="fill-heart" size={24} /><small>{t}</small></div>)}
        </Stage>
        <Code>{`<Icon name="outline-heart" />
<Icon name="fill-heart" size={20} />`}</Code>
      </Sec>
      <Sec id="app" title="앱 아이콘" text="파비콘과 앱 아이콘은 라임 배경에 라임 블랙 심볼을 사용합니다. 형태와 색은 변형하지 않습니다.">
        <Stage>{[96, 64, 48, 32].map((s) => <AppIcon key={s} size={s} />)}</Stage>
      </Sec>
      <Sec id="add" title="아이콘 추가">
        <Rules items={[
          '피그마 아이콘 컴포넌트를 SVG로 내보냅니다.',
          <>색을 <code>currentColor</code>로 바꾸고 <code>{'src/icons/{fill|outline}-이름.svg'}</code>로 저장합니다.</>,
          <><code>npm run build</code>를 실행하면 타입까지 자동으로 만들어집니다.</>,
        ]} />
      </Sec>
    </>
  );
}

/* =========================================================
   Components
   ========================================================= */
/* click effect: dots pop around the button (lime, pink, aqua) */
const POP_COLORS = ['#C5F655', '#F969B3', '#7DFAF3'];
/* pop burst: small dots spaced evenly around the button (random start angle each click),
   fling out with ease-out while growing then shrinking away */
function popAt(host: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const w = host.offsetWidth, h = host.offsetHeight;
  const n = 6 + Math.floor(Math.random() * 3);
  const start = Math.random() * Math.PI * 2;
  const btn = host.firstElementChild as HTMLElement;
  /* lime, pink and aqua in equal share, starting from a random one each click */
  const c0 = Math.floor(Math.random() * 3);
  /* the button itself gives a short pop as it is released */
  btn.animate([{ scale: 1 }, { scale: 1.04, offset: 0.35 }, { scale: 1 }], { duration: 260, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' });
  for (let i = 0; i < n; i++) {
    const ang = start + ((i + (Math.random() - 0.5) * 0.4) / n) * Math.PI * 2;
    const cx = Math.cos(ang), cy = Math.sin(ang);
    const size = i % 2 ? 4 + Math.random() * 1.5 : 6.5 + Math.random() * 1.5;
    /* start on the button outline along this angle */
    const k = Math.min((w / 2) / Math.abs(cx || 1e-6), (h / 2) / Math.abs(cy || 1e-6));
    const d = 14 + Math.random() * 6;
    const el = document.createElement('span');
    el.className = 's-pop';
    el.style.cssText = `left:${w / 2 + cx * k}px;top:${h / 2 + cy * k}px;width:${size}px;height:${size}px;background:${POP_COLORS[(c0 + i) % 3]}`;
    host.appendChild(el);
    const dur = 480 * (0.9 + Math.random() * 0.2), delay = Math.random() * 40;
    /* travel and size run on separate properties: travel eases out the whole way,
       size pops in, holds, then snaps away with ease-in so the exit is crisp */
    el.animate([
      { translate: '-50% -50%' },
      { translate: `calc(-50% + ${(cx * d).toFixed(1)}px) calc(-50% + ${(cy * d).toFixed(1)}px)` },
    ], { duration: dur, delay, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' });
    el.animate([
      { scale: 0, easing: 'cubic-bezier(0.34, 1.3, 0.64, 1)' },
      { scale: 1, offset: 0.3 },
      { scale: 1, offset: 0.6, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
      { scale: 0 },
    ], { duration: dur, delay, fill: 'both' }).onfinish = () => el.remove();
  }
}
function PopButton({ children }: { children: ReactNode }) {
  return (
    <span className="s-pophost" onClick={(e) => popAt(e.currentTarget)}>
      {children}
    </span>
  );
}

function Buttons() {
  return (
    <>
      <p className="s-lead">사용자가 행동을 실행할 때 사용하는 컴포넌트입니다.</p>
      <Sec id="button" title="버튼" text="버튼은 Primary와 Secondary 그리고 Tertiary 세 가지 Variant를 가집니다. Primary는 한 화면에 하나만 사용합니다.">
        <Stage col>
          <div className="s-row3"><Button variant="primary">구매하기</Button><Button variant="secondary">로그인</Button><Button variant="tertiary">둘러보기</Button></div>
          <div className="s-row3"><Button size="sm">담기</Button><Button size="md">담기</Button><Button size="lg">담기</Button><Button size="md" icon>담기</Button><Button size="lg" disabled>품절</Button></div>
        </Stage>
        <Code>{`<Button variant="primary" size="lg">구매하기</Button>
<Button variant="secondary" size="md" icon>담기</Button>`}</Code>
        <Props rows={[['variant', 'primary · secondary · tertiary', '라임 · 다크 · 그레이'], ['size', 'sm 32 · md 40 · lg 48', '높이'], ['icon', 'IconName · true', 'Label 앞 아이콘'], ['fullWidth', 'boolean', '부모 너비에 맞춤'], ['disabled', 'boolean', 'Disabled 상태']]} />
      </Sec>
      <Sec id="click-effect" title="클릭 효과" text="구매하기나 라이브 시작처럼 기쁜 순간의 버튼에는 점이 터지는 클릭 효과를 추천합니다. 버튼을 누르면 버튼이 톡 튀고 둘레에서 라임과 핑크와 아쿠아 점이 뿅 터지고 사라집니다. 움직임 줄이기 설정에서는 터지지 않습니다.">
        <Stage tone="dark">
          <PopButton><Button variant="primary">구매하기</Button></PopButton>
          <PopButton><Button variant="tertiary">라이브 시작</Button></PopButton>
          <PopButton><IconButton icon="fill-heart" label="좋아요" variant="tertiary" /></PopButton>
        </Stage>
      </Sec>
      <Sec id="icon-button" title="아이콘 버튼" text="아이콘만 있는 버튼입니다. 영상 위에서는 Overlay Variant를 사용합니다. label은 스크린 리더가 읽는 이름입니다.">
        <Stage>
          <IconButton icon="outline-bell" label="알림" variant="tertiary" />
          <IconButton icon="outline-search" label="검색" variant="secondary" />
          <IconButton icon="outline-plus" label="추가" variant="primary" />
          <IconButton icon="outline-arrow-left" label="뒤로" variant="tertiary" size="sm" />
        </Stage>
        <Stage tone="photo">
          <IconButton icon="outline-x" label="닫기" variant="overlay" />
          <IconButton icon="fill-share" label="공유" variant="overlay" />
        </Stage>
        <Props rows={[['icon', 'IconName', '필수'], ['label', 'string', '스크린 리더용 이름 필수'], ['variant', 'primary · secondary · tertiary · overlay', '기본 tertiary'], ['size', 'xs 24 · sm 32 · md 40 · lg 48', '기본 md']]} />
      </Sec>
      <Sec id="text-button" title="텍스트 버튼" text="텍스트만 있는 보조 행동 버튼입니다.">
        <Stage><TextButton>비밀번호를 잊으셨나요</TextButton></Stage>
      </Sec>
      <Sec id="social" title="소셜 로그인 버튼" text="간편 로그인 버튼입니다. pill과 circle 그리고 label 세 가지 형태를 가집니다.">
        <Stage col>
          <div className="s-row3"><SocialButton brand="kakao" /><SocialButton brand="apple" /><SocialButton brand="google" /></div>
          <div className="s-row3"><SocialButton brand="kakao" shape="circle" /><SocialButton brand="apple" shape="circle" /><SocialButton brand="google" shape="circle" /></div>
          <div className="s-w362"><SocialButton brand="google" shape="label" /></div>
        </Stage>
      </Sec>
    </>
  );
}

function Selection() {
  const cats = ['전체', '향수', '립', '스킨케어'];
  const [on, setOn] = useState(['향수']);
  const [qty, setQty] = useState(1);
  return (
    <>
      <p className="s-lead">여러 항목 중 값을 선택하거나 수량을 정할 때 사용하는 컴포넌트입니다.</p>
      <Sec id="chip" title="칩" text="필터와 카테고리를 선택할 때 사용합니다. Selected 상태는 라임 배경으로 표시합니다.">
        <Stage>
          {cats.map((c) => <Chip key={c} selected={on.includes(c)} onSelectedChange={(s) => setOn(s ? [...on, c] : on.filter((x) => x !== c))}>{c}</Chip>)}
        </Stage>
        <Code>{`<Chip selected={on} onSelectedChange={setOn}>향수</Chip>`}</Code>
        <Props rows={[['selected', 'boolean', 'Selected 상태'], ['size', 'sm · md · lg', '버튼과 같은 높이'], ['icon', 'IconName · false', '앞에 붙는 아이콘'], ['onSelectedChange', '(selected) => void', '']]} />
      </Sec>
      <Sec id="check" title="체크박스와 라디오" text="폼에서 동의와 옵션을 선택할 때 사용합니다. 네이티브 input 요소를 사용합니다.">
        <Stage col>
          <Checkbox label="전체 동의" defaultChecked />
          <Checkbox label="마케팅 정보 받기" />
          <Radio name="s-pay" value="card" label="카드" defaultChecked />
          <Radio name="s-pay" value="easy" label="간편결제" />
        </Stage>
      </Sec>
      <Sec id="stepper" title="수량 선택" text="수량을 1씩 조절합니다. 최솟값과 최댓값에서는 해당 버튼이 Disabled 상태가 됩니다.">
        <Stage><QuantityStepper value={qty} onChange={setQty} min={1} max={10} /></Stage>
        <Code>{`<QuantityStepper value={qty} onChange={setQty} min={1} max={10} />`}</Code>
      </Sec>
    </>
  );
}

function Inputs() {
  const [q, setQ] = useState('바이레도');
  return (
    <>
      <p className="s-lead">텍스트를 입력하거나 검색할 때 사용하는 컴포넌트입니다.</p>
      <Sec id="text-field" title="텍스트 필드" text="텍스트 필드는 Label과 Input 그리고 Error Message로 구성됩니다. Focus 상태에서는 테두리가 진해지고 Error 상태에서는 빨간색으로 바뀝니다.">
        <Stage col>
          <div className="s-w362"><TextField label="휴대폰 번호" placeholder="010-0000-0000" /></div>
          <div className="s-w362"><TextField label="휴대폰 번호" defaultValue="010-1234" error="번호를 다시 확인해 주세요" /></div>
        </Stage>
        <Code>{`<TextField label="휴대폰 번호" placeholder="010-0000-0000" />
<TextField label="휴대폰 번호" error="번호를 다시 확인해 주세요" />`}</Code>
        <Props rows={[['label', 'ReactNode', 'Input 위 Label'], ['error', 'ReactNode', '값이 있으면 Error 상태'], ['size', 'sm 32 · md 40 · lg 48', '기본 md']]} />
      </Sec>
      <Sec id="search-field" title="검색 필드" text="검색 아이콘이 있는 입력 필드입니다. 입력값이 있으면 지우기 버튼이 표시됩니다.">
        <Stage><div className="s-w362"><SearchField value={q} onValueChange={setQ} /></div></Stage>
        <Code>{`<SearchField value={q} onValueChange={setQ} />`}</Code>
      </Sec>
    </>
  );
}

const NAV_ITEMS = [
  { key: 'home', label: '홈', icon: 'fill-home' as const },
  { key: 'search', label: '검색', icon: 'fill-search' as const },
  { key: 'like', label: '찜', icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const },
  { key: 'my', label: '마이', icon: 'outline-user' as const },
];
function Navigation() {
  const [tab, setTab] = useState('home');
  return (
    <>
      <p className="s-lead">화면 사이를 이동할 때 사용하는 컴포넌트입니다.</p>
      <Sec id="nav-bar" title="내비게이션 바" text="화면 하단에 고정되는 탭 바입니다. 선택된 탭은 흰색 인디케이터로 표시합니다.">
        <Stage tone="photo"><NavBar items={NAV_ITEMS} value={tab} onChange={setTab} /></Stage>
        <Code>{`<NavBar items={items} value={tab} onChange={setTab} />`}</Code>
      </Sec>
      <Sec id="top-bar" title="상단 바" text="화면 타이틀과 뒤로 가기 버튼으로 구성됩니다. 오른쪽에 아이콘 버튼을 추가할 수 있습니다.">
        <Stage><div className="s-w402 s-surface"><TopBar title="주문서" onBack={() => {}} /></div></Stage>
      </Sec>
      <Sec id="bottom-bar" title="하단 바" text="화면 하단에 고정되는 결제 버튼 영역입니다. 동의 문구를 함께 표시할 수 있습니다.">
        <Stage><div className="s-w402 s-surface"><BottomBar label="159,600원 결제하기" consent="주문 내용을 확인했고 결제에 동의해요" /></div></Stage>
      </Sec>
      <Sec id="section-header" title="섹션 헤더" text="섹션 제목과 개수 그리고 전체 보기 버튼을 한 줄로 표시합니다.">
        <Stage col>
          <div className="s-w362"><SectionHeader title="지금 라이브" count={12} action={{ type: 'icon', label: '전체 보기' }} /></div>
          <div className="s-w362"><SectionHeader title="최근 검색어" size="md" action={{ type: 'text', label: '전체 삭제' }} /></div>
        </Stage>
      </Sec>
    </>
  );
}

function Cards() {
  const [saved, setSaved] = useState(true);
  const [picked, setPicked] = useState([true, false]);
  const [qty, setQty] = useState(1);
  const heart = { icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const, label: '찜하기', pressed: saved, onClick: () => setSaved(!saved) };
  return (
    <>
      <p className="s-lead">라이브와 상품 정보를 한 덩어리로 보여 줄 때 사용하는 컴포넌트입니다.</p>
      <Sec id="feature" title="라이브 피처 카드" text="추천 라이브 하나를 크게 표시합니다. 타이틀은 영문 대문자 Display를 사용합니다.">
        <Stage><div className="s-w362"><LiveCardFeature image={FEATURED.image} host={FEATURED.host} title={FEATURED.title} meta={FEATURED.meta} action={heart} /></div></Stage>
      </Sec>
      <Sec id="thumbnail" title="라이브 썸네일 카드와 리스트" text="가로 스크롤 썸네일 카드와 세로 리스트입니다. 찜하면 하트 아이콘이 분홍색으로 채워집니다.">
        <Stage>
          <LiveCardThumbnail image={IMG.cover} host={HOST} title="byredo gypsy time sale" action={heart} />
          <div className="s-w362"><LiveListItem image={IMG.cover} host={HOST} title="byredo gypsy time sale" action={heart} /></div>
        </Stage>
      </Sec>
      <Sec id="product" title="상품 리스트와 주문 상품" text="선택할 수 있는 상품 리스트와 수량을 조절하는 주문 상품입니다. 가격은 숫자로 전달하면 원 단위로 표시됩니다.">
        <Stage col>
          {PRODUCTS.slice(0, 2).map((p, i) => <div key={p.id} className="s-w362"><ProductListItem {...p} selected={picked[i]} onSelectedChange={(s) => setPicked(picked.map((v, j) => (j === i ? s : v)))} /></div>)}
          <div className="s-w362"><OrderItem {...PRODUCTS[2]} quantity={qty} onQuantityChange={setQty} /></div>
        </Stage>
      </Sec>
      <Sec id="rows" title="정보 행과 가격 행" text="주문서의 배송지와 결제 금액을 표시합니다. 할인 금액에는 빼기 기호를 붙이고 결제 금액은 크게 표시합니다.">
        <Stage><div className="s-w362 s-surface s-pad">
          <InfoRow label="배송지" value="김나연 · 010-1234-5678" detail="서울 성동구 왕십리로 83-21 1204호" onClick={() => {}} />
          <div className="s-gap8">
            <PriceRow label="상품 금액" value={228000} />
            <PriceRow label="할인 금액" value={68400} type="discount" />
            <PriceRow label="배송비" value="무료" type="muted" />
            <PriceRow label="결제 금액" value={159600} type="total" />
          </div>
        </div></Stage>
      </Sec>
      <Sec id="search-rows" title="최근 검색어와 브랜드" text="검색 화면의 최근 검색어와 인기 브랜드입니다.">
        <Stage col>
          <div className="s-w362">{RECENT.map((k) => <RecentSearchRow key={k} keyword={k} />)}</div>
          <div className="s-row3">{BRANDS.map((b) => <BrandItem key={b.name} {...b} />)}</div>
        </Stage>
      </Sec>
    </>
  );
}
function Sheets() {
  const [sheet, setSheet] = useState(false);
  const [sheetPick, setSheetPick] = useState([true, false, true]);
  return (
    <>
      <p className="s-lead">현재 화면을 벗어나지 않고 선택지나 추가 정보를 보여 줄 때 사용하는 컴포넌트입니다.</p>
      <Sec id="sheet" title="바텀 시트" text="화면 하단에서 올라오는 시트입니다. 바깥 영역이나 Esc를 누르면 닫힙니다.">
        <Stage>
          <Phone h={620}>
            <div className="s-mini-body"><Button variant="secondary" onClick={() => setSheet(true)}>시트 열기</Button></div>
            <BottomSheet open={sheet} onClose={() => setSheet(false)} title="POP PICKS" action={{ label: `${sheetPick.filter(Boolean).length}개 담기`, onClick: () => setSheet(false) }}>
              {PRODUCTS.map((p, i) => <ProductListItem key={p.id} {...p} selected={sheetPick[i]} onSelectedChange={(s) => setSheetPick(sheetPick.map((v, j) => (j === i ? s : v)))} />)}
            </BottomSheet>
          </Phone>
        </Stage>
      </Sec>
    </>
  );
}
function Toasts() {
  return (
    <>
      <p className="s-lead">작업 결과를 짧게 알릴 때 사용하는 컴포넌트입니다.</p>
      <Sec id="toast" title="토스트" text="작업 결과를 알리고 3초 뒤 사라집니다. 실행 취소나 이동 버튼을 함께 표시할 수 있습니다.">
        <Stage col>
          <LpToast message="링크를 복사했어요" />
          <LpToast message="장바구니에 담았어요" thumbnail={IMG.perfume} action={{ label: '보러 가기', onClick: () => {} }} />
        </Stage>
      </Sec>
    </>
  );
}

function Live() {
  const [chats, setChats] = useState(CHATS.slice(0, 3));
  return (
    <>
      <p className="s-lead">라이브 영상 위에 표시되는 컴포넌트입니다.</p>
      <Sec id="badge" title="라이브 배지" text="방송 중임을 표시합니다. 팝콘 심볼과 LIVE 글자는 변형하지 않습니다.">
        <Stage><LiveBadge size="md" /><LiveBadge size="sm" /></Stage>
      </Sec>
      <Sec id="status" title="상태 배지와 시청자 수" text="영상 위의 상태와 시청자 수를 표시합니다. 밝은 영상 위에서는 Glass Tone을 사용합니다.">
        <Stage tone="photo"><StatusBadge>다시보기</StatusBadge><StatusBadge tone="glass">준비중</StatusBadge><ViewerCount count={7931} /></Stage>
      </Sec>
      <Sec id="header" title="라이브 헤더" text="호스트와 LIVE 배지 그리고 시청자 수와 닫기 버튼을 한 줄로 표시합니다.">
        <Stage tone="photo"><div className="s-w362"><LiveHeader name={HOST.name} avatar={HOST.avatar} viewers={1284} showFollow /></div></Stage>
      </Sec>
      <Sec id="chat" title="채팅 메시지와 채팅 입력" text="라이브에서는 댓글 대신 채팅이라고 표기합니다. 입력값이 있으면 보내기 버튼이 라임으로 바뀝니다.">
        <Stage tone="photo" col>
          <div className="s-w314 s-gap12">
            {chats.map((c) => <ChatMessage key={c.id} nickname={c.nickname} message={c.message} avatar={c.avatar} />)}
            <ChatInput onSend={(t) => setChats([...chats.slice(-3), { id: String(Date.now()), nickname: 'me', message: t, avatar: undefined }])} />
          </div>
        </Stage>
      </Sec>
      <Sec id="rail" title="액션 레일과 라이브 상품 카드" text="액션 레일은 좋아요와 공유 그리고 상품 버튼으로 구성됩니다. 좋아요를 누르면 팝콘 모션이 재생됩니다. 라이브 상품 카드는 현재 소개 중인 상품을 표시합니다.">
        <Stage tone="photo">
          <div className="s-w314"><LiveProductCard {...PRODUCTS[0]} onAdd={() => {}} /></div>
          <LiveActionRail onLike={() => {}} onShare={() => {}} onProducts={() => {}} />
        </Stage>
      </Sec>
      <Sec id="avatar" title="아바타" text="프로필 이미지입니다. 이미지가 없으면 이름의 첫 글자를 표시합니다.">
        <Stage>{(['xs', 'sm', 'md', 'lg'] as const).map((s) => <Avatar key={s} src={HOST.avatar} name={HOST.name} size={s} />)}<Avatar name="pop" size="lg" /></Stage>
      </Sec>
    </>
  );
}

/* =========================================================
   Patterns
   ========================================================= */
type Tone = 'dark' | 'light' | 'splash';
type Shot = [string, string, () => JSX.Element, Tone, Tone];
const PATTERNS: { id: string; title: string; text: string; shots: Shot[] }[] = [
  { id: 'enter', title: '온보딩', shots: [
    ['스플래시', '', SplashScreen, 'splash', 'splash'],
    ['온보딩', '', () => <OnboardingScreen />, 'dark', 'dark'],
    ['로그인', '', () => <LoginScreen />, 'dark', 'dark'],
  ] },
  { id: 'find', title: '탐색', shots: [
    ['둘러보기', '', () => <DiscoverScreen />, 'dark', 'dark'],
    ['검색', '', () => <SearchScreen />, 'dark', 'dark'],
  ] },
  { id: 'watch', title: '라이브', shots: [
    ['라이브', '', () => <LiveScreen />, 'light', 'light'],
    ['라이브 상품', '', LiveProductsScreen, 'light', 'dark'],
  ] },
  { id: 'buy', title: '결제', shots: [
    ['주문서', '', () => <CheckoutScreen />, 'dark', 'dark'],
    ['주문 완료', '', () => <OrderCompleteScreen />, 'dark', 'dark'],
  ] },
];
function Patterns() {
  return (
    <>
      <p className="s-lead">컴포넌트를 활용한 구성 사례입니다.</p>
      {PATTERNS.map((p) => (
        <Sec key={p.id} id={p.id} title={p.title}>
          <div className="s-screens">
            {p.shots.map(([name, desc, S, bar, home]) => (
              <figure key={name} className="s-screen-fig">
                <div className="s-screen-box"><div className="s-screen">
                  <S />
                  <svg className={`s-status s-tone-${bar}`} viewBox="0 0 402 62" aria-hidden dangerouslySetInnerHTML={{ __html: STATUS_BAR_SVG }} />
                  <span className={`s-home s-tone-${home}`} aria-hidden />
                </div></div>
                <figcaption><b>{name}</b></figcaption>
              </figure>
            ))}
          </div>
        </Sec>
      ))}
    </>
  );
}

/* =========================================================
   page frame
   ========================================================= */
const BODY: Record<string, () => JSX.Element> = {
  start: Start, tokens: Tokens, color: Color, type: TypePage, space: SpacePage, elevation: Elevation, motion: MotionPage, icons: IconsPage,
  buttons: Buttons, selection: Selection, inputs: Inputs, navigation: Navigation, cards: Cards, sheets: Sheets, toasts: Toasts, live: Live, patterns: Patterns,
};
export function ProductPage({ page }: { page: string }) {
  const i = Math.max(0, PRODUCT_PAGES.findIndex((p) => p.id === page));
  const p = PRODUCT_PAGES[i];
  const Body = BODY[p.id];
  const prev = PRODUCT_PAGES[i - 1];
  const next = PRODUCT_PAGES[i + 1];
  return (
    <main>
      {p.id === 'start' && <div className="s-cover-img"><img src={cover} alt="LIVEPOP 온보딩 화면이 켜진 검은 아이폰" /></div>}
      <div className="s-page" data-cover={p.id === 'start'}>
        <h1 className="s-ptitle">{p.title}</h1>
        <div className="s-layout">
          <SideNav rows={navRows(p.id)} active={`p-${p.id}`} />
          <div className="s-content">
            <Body />
            <nav className="s-next" aria-label="이전 다음 페이지">
              {prev ? <a href={`#/product/${prev.id}`}>← {prev.label}</a> : <a href="#/">← 브랜드</a>}
              {next && <a href={`#/product/${next.id}`}>{next.label} →</a>}
            </nav>
          </div>
        </div>
      </div>
    </main>
  );
}
