// Shared site pieces: side nav, section blocks, copy toast, code blocks.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Logo, Toast as LpToast } from 'livepop-ui';

export type NavRow = { id: string; label: string; kind: 'group' | 'page' | 'section'; href?: string; current?: boolean; off?: boolean };

/* ---------- copy to clipboard ---------- */
let showToast: (m: string) => void = () => {};
export function Toast() {
  const [msg, setMsg] = useState('');
  const [on, setOn] = useState(false);
  const t = useRef<number>();
  showToast = (m) => { setMsg(m); setOn(true); clearTimeout(t.current); t.current = window.setTimeout(() => setOn(false), 1400); };
  return <div className="s-toast" data-on={on} aria-live="polite"><LpToast message={msg} /></div>;
}
/* cursor tip: hover any [data-tip] element and a label follows the pointer */
let flashTip: (m: string) => boolean = () => false;
export function CursorTip() {
  const el = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  const [flash, setFlash] = useState('');
  const [on, setOn] = useState(false);
  const onRef = useRef(false);
  const t = useRef<number>();
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.('[data-tip]') as HTMLElement | null;
      if (el.current) el.current.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 18}px, 0)`;
      if (target) { setText(target.dataset.tip || ''); if (!onRef.current) { onRef.current = true; setOn(true); } }
      else if (onRef.current) { onRef.current = false; setOn(false); setFlash(''); }
    };
    const leave = () => { onRef.current = false; setOn(false); setFlash(''); };
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
  }, []);
  flashTip = (m) => { if (!onRef.current) return false; setFlash(m); clearTimeout(t.current); t.current = window.setTimeout(() => setFlash(''), 1400); return true; };
  return <div ref={el} className="s-ctip" data-on={on} role="status" aria-live="polite">{flash || text}</div>;
}
export const copy = (text: string, _label = text, toast = '복사 완료') => { navigator.clipboard?.writeText(text); showToast(toast); };
export const download = (url: string, name: string) => { const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); showToast('다운로드 완료'); };

/* ---------- scroll spy ---------- */
export function useSpy(ids: string[]) {
  const [on, setOn] = useState(ids[0]);
  useEffect(() => {
    const pick = () => {
      let cur = ids[0];
      for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id; }
      setOn(cur);
    };
    pick();
    addEventListener('scroll', pick, { passive: true });
    return () => removeEventListener('scroll', pick);
  }, [ids.join()]);
  return on;
}

/* side nav: a popcorn symbol sits in front of the active row and glides to the next one */
export function SideNav({ rows, active }: { rows: NavRow[]; active: string }) {
  const box = useRef<HTMLElement>(null);
  const [y, setY] = useState<number | null>(null);
  useLayoutEffect(() => {
    const el = box.current?.querySelector<HTMLElement>(`[data-row="${active}"]`);
    if (el) setY(el.offsetTop + el.offsetHeight / 2);
  }, [active, rows.length]);
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <nav className="s-toc" ref={box} aria-label="목차">
      {y !== null && <span className="s-toc-pop" style={{ transform: `translateY(${y}px)` }} aria-hidden><Logo type="symbol" height={12} /></span>}
      {rows.map((r) => {
        if (r.kind === 'group') return <p key={`g-${r.id}`} className="s-toc-label">{r.label}</p>;
        if (r.off) return <span key={r.id} className="s-toc-row" data-kind={r.kind} aria-disabled="true">{r.label}</span>;
        const on = r.id === active;
        return r.href
          ? <a key={r.id} className="s-toc-row" data-kind={r.kind} data-row={r.id} data-on={on || r.current} href={r.href} aria-current={r.current ? 'page' : undefined}>{r.label}</a>
          : <a key={r.id} className="s-toc-row" data-kind={r.kind} data-row={r.id} data-on={on} href={`#${r.id}`} onClick={go(r.id)}>{r.label}</a>;
      })}
    </nav>
  );
}

export function Sec({ id, title, text, children }: { id: string; title: string; text?: ReactNode; children?: ReactNode }) {
  return (
    <section className="s-sec" id={id}>
      <h2 className="s-h2 s-rv">{title}</h2>
      {text && <p className="s-body s-rv">{text}</p>}
      {children && <div className="s-rv">{children}</div>}
    </section>
  );
}
export function Sub({ title, text, children, mono }: { title: string; text?: ReactNode; children?: ReactNode; mono?: boolean }) {
  return (
    <div className="s-sub s-rv">
      <h3 className="s-h3" data-mono={mono}>{title}</h3>
      {text && <p className="s-body">{text}</p>}
      {children}
    </div>
  );
}

/* code block with a copy button */
export function Code({ children }: { children: string }) {
  return (
    <div className="s-code">
      <pre><code>{children}</code></pre>
      <button onClick={() => copy(children)} aria-label="코드 복사">복사</button>
    </div>
  );
}

/* props table */
export function Props({ rows }: { rows: [string, string, string?][] }) {
  return (
    <table className="s-table">
      <thead><tr><th>속성</th><th>값</th><th>설명</th></tr></thead>
      <tbody>{rows.map(([p, v, d]) => <tr key={p}><td><code>{p}</code></td><td><code>{v}</code></td><td>{d ?? ''}</td></tr>)}</tbody>
    </table>
  );
}

/* contrast helpers */
export const lum = (hex: string) => {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
export const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
export const textOn = (hex: string) => (lum(hex) > 0.4 ? '#0C1B04' : '#FFFFFF');
