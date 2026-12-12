// Search — Figma › Patterns › Search
import { useState } from 'react';
import { BrandItem, LiveListItem, RecentSearchRow, SearchField, SectionHeader, TextButton } from 'livepop-ui';
import { BRANDS, RECENT, SHOWS } from './data';
import { col, gutter, safeTop, screen } from './screen';

export function SearchScreen({ onCancel }: { onCancel?: () => void }) {
  const [q, setQ] = useState('');
  const [recent, setRecent] = useState(RECENT);
  const [hearts, setHearts] = useState<string[]>([]);
  const heart = (id: string) => ({ icon: 'outline-heart' as const, activeIcon: 'fill-heart' as const, label: '찜하기', pressed: hearts.includes(id), onClick: () => setHearts(hearts.includes(id) ? hearts.filter((x) => x !== id) : [...hearts, id]) });

  return (
    <div style={screen}>
      <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', padding: `calc(${safeTop} + var(--lp-space-8)) ${gutter} var(--lp-space-24)`, ...col('var(--lp-space-24)') }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--lp-space-12)' }}>
          <div style={{ flex: 1 }}>
            <SearchField size="md" value={q} onValueChange={setQ} placeholder="브랜드나 상품을 찾아보세요" autoFocus />
          </div>
          <TextButton onClick={onCancel}>취소</TextButton>
        </div>

        <div style={col('var(--lp-space-40)')}>
          {recent.length > 0 && (
            <section style={col('var(--lp-space-16)')}>
              <SectionHeader title="최근 검색어" size="md" action={{ type: 'text', label: '전체 삭제', onClick: () => setRecent([]) }} />
              <div style={col('var(--lp-space-4)')}>
                {recent.map((k) => <RecentSearchRow key={k} keyword={k} onSelect={() => setQ(k)} onRemove={() => setRecent(recent.filter((x) => x !== k))} />)}
              </div>
            </section>
          )}

          <section style={col('var(--lp-space-16)')}>
            <SectionHeader title="인기 브랜드" size="md" />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {BRANDS.map((b) => <BrandItem key={b.name} {...b} />)}
            </div>
          </section>

          <section style={col('var(--lp-space-16)')}>
            <SectionHeader title="추천 라이브" size="md" />
            <div style={col('var(--lp-space-24)')}>
              {SHOWS.slice(0, 2).map((s) => <LiveListItem key={s.id} {...s} action={heart(s.id)} />)}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
