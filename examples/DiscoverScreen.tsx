// Discover — Figma › Patterns › Discover
import { useState } from 'react';
import { Chip, IconButton, LiveCardFeature, LiveCardThumbnail, LiveListItem, NavBar, SectionHeader, type NavBarItem } from 'livepop-ui';
import { FEATURED, SHOWS, type Show } from './data';
import { col, gutter, safeBottom, safeTop, screen } from './screen';

const NAV: NavBarItem[] = [
  { key: 'home', label: '홈', icon: 'fill-home' },
  { key: 'search', label: '검색', icon: 'fill-search' },
  { key: 'live', label: '라이브 열기', icon: 'outline-plus-circle', activeIcon: 'fill-plus-circle' },
  { key: 'like', label: '찜', icon: 'outline-heart', activeIcon: 'fill-heart' },
  { key: 'my', label: '마이', icon: 'outline-user' },
];
const FILTERS = ['전체', '라이브', '예정', '다시보기', '뷰티'];
const row = { display: 'flex', gap: 'var(--lp-space-8)', overflowX: 'auto', padding: `0 ${gutter}`, scrollbarWidth: 'none' } as const;

export function DiscoverScreen({ featured = FEATURED, liveNow = SHOWS, upcoming = SHOWS.slice(0, 2), onOpen }: { featured?: Show; liveNow?: Show[]; upcoming?: Show[]; onOpen?: (id: string) => void }) {
  const [filter, setFilter] = useState('전체');
  const [tab, setTab] = useState('home');
  const [hearts, setHearts] = useState<string[]>([]);
  const heart = (id: string) => ({ icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const, label: '찜하기', pressed: hearts.includes(id), onClick: () => setHearts(hearts.includes(id) ? hearts.filter((x) => x !== id) : [...hearts, id]) });

  return (
    <div style={screen}>
      <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', padding: `calc(${safeTop} + var(--lp-space-8)) 0 var(--lp-space-120)`, ...col('var(--lp-space-40)') }}>
        <header style={{ minHeight: 56, padding: `0 ${gutter}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 className="lp-text-display-xs lp-reset">DISCOVER<br />POP-UP</h1>
          <div style={{ display: 'flex', gap: 'var(--lp-space-8)' }}>
            <IconButton icon="outline-search" label="검색" variant="tertiary" size="md" />
            <IconButton icon="outline-bell" label="알림" variant="tertiary" size="md" />
          </div>
        </header>

        <main style={col('var(--lp-space-32)')}>
          <section style={col('var(--lp-space-16)')}>
            <div style={row}>
              {FILTERS.map((f) => <Chip key={f} size="md" icon={false} selected={filter === f} onSelectedChange={() => setFilter(f)}>{f}</Chip>)}
            </div>
            <div style={{ padding: `0 ${gutter}` }}>
              <LiveCardFeature {...featured} action={heart('f-' + featured.id)} style={{ aspectRatio: '362 / 452' }} onClick={() => onOpen?.(featured.id)} />
            </div>
          </section>

          <section style={col('var(--lp-space-12)')}>
            <SectionHeader title="진행 중인 라이브" action={{ type: 'icon', label: '전체 보기' }} style={{ padding: `0 ${gutter}` }} />
            <div style={{ ...row, gap: 'var(--lp-space-12)' }}>
              {liveNow.map((s) => <LiveCardThumbnail key={s.id} {...s} action={heart('n-' + s.id)} onClick={() => onOpen?.(s.id)} />)}
            </div>
          </section>

          <section style={{ ...col('var(--lp-space-12)'), padding: `0 ${gutter}` }}>
            <SectionHeader title="곧 시작할 라이브" action={{ type: 'icon', label: '전체 보기' }} />
            <div style={col('var(--lp-space-24)')}>
              {upcoming.map((s) => <LiveListItem key={s.id} {...s} action={heart('u-' + s.id)} onClick={() => onOpen?.(s.id)} />)}
            </div>
          </section>
        </main>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: `calc(${safeBottom} + 4px)`, display: 'flex', justifyContent: 'center' }}>
        <NavBar items={NAV} value={tab} onChange={setTab} />
      </div>
    </div>
  );
}
