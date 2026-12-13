// LIVEPOP intro film: brand mark → components → cards, one seamless loop.
// UI only: no captions or added graphics. 1024×768, driven by a single clock so it can be filmed frame by frame.
// Preview: open index.html. Film: window.__seek(seconds) renders an exact frame.
import { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Chip, IconButton, LiveBadge, LiveCardFeature, ProductListItem, ViewerCount } from 'livepop-ui';
import { FEATURED, PRODUCTS } from '../../examples/data';
import { LETTERS, PETALS } from '../../site/motion/combo-data';
import motionCss from '../../site/motion/motion.css';

export const LOOP = 12.6;
const W = 1024, H = 768, GAP = 560;
const DOTS = ['#C5F655', '#F969B3', '#7DFAF3'];

/* ---------- easing + timeline helpers ---------- */
const bez = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
  if (x <= 0) return 0; if (x >= 1) return 1;
  let t = x;
  for (let i = 0; i < 8; i++) {
    const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x;
    const d = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t;
    if (Math.abs(d) < 1e-6) break;
    t -= cx / d;
  }
  return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
};
const E = { out: bez(0.16, 1, 0.3, 1), inOut: bez(0.65, 0, 0.35, 1), pop: bez(0.34, 1.3, 0.64, 1), in: bez(0.55, 0, 1, 0.45), soft: bez(0.33, 1, 0.68, 1) };
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
/* piecewise track: [[time, value], ...] with an easing per segment */
const track = (t: number, keys: [number, number][], ease = E.inOut) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    if (t <= t1) return v0 + (v1 - v0) * ease(prog(t, t0, t1));
  }
  return keys[keys.length - 1][1];
};
const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let r = Math.imul(seed ^ (seed >>> 15), 1 | seed); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };

/* ---------- story beats (seconds) ---------- */
const CAM: [number, number][] = [[0, 0], [3.4, 0], [4.3, GAP], [8.0, GAP], [8.9, GAP * 2]];
const FADE_OUT = [11.7, 12.6];
type Press = { stage: number; target: string; down: number; seed: number };
const PRESSES: Press[] = [
  { stage: 1, target: 'buy', down: 6.9, seed: 7 },
  { stage: 2, target: 'heart', down: 10.35, seed: 21 },
];
const CURSOR: [number, string, number, number][] = [
  // time, target (or '' = offset from last), dx, dy
  [5.7, 'buy', 120, 110], [6.75, 'buy', 0, 0], [7.6, 'buy', 40, 46],
  [9.4, 'heart', 90, 120], [10.2, 'heart', 0, 0], [10.95, 'heart', 40, 60],
];

/* ---------- scene ---------- */
function Scene() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { if (root.current) mount(root.current); }, []);
  return (
    <div className="f-frame" ref={root}>
      <div className="f-world">
        <section className="f-stage" data-stage="0">
          <div className="f-card"><svg className="cm f-cm" viewBox="0 0 690 140" aria-hidden>
            <defs><clipPath id="cm-clip"><rect x="164.566" y="18.168" width="524.916" height="103.664" /></clipPath></defs>
            <g className="cm-all">
              <g clipPath="url(#cm-clip)">{LETTERS.map(([k, d], i) => <path key={k} className={`cm-l${i}`} d={d} fill="#0C1B04" />)}</g>
              <g className="f-cm-dots" />
              <g className="cm-sym">
                {PETALS.map(([cx, cy], i) => <circle key={i} className={`cm-p${i}`} cx={cx} cy={cy} r="25.7384" fill="#C5F655" />)}
                <circle className="cm-kernel" cx="65.0751" cy="70.0687" r="32.8841" fill="#C5F655" />
              </g>
            </g>
          </svg></div>
        </section>

        <section className="f-stage" data-stage="1">
          <div className="f-card"><div className="f-kit">
            <div className="f-row" data-pop="0"><span data-target="buy"><Button variant="primary" size="lg">구매하기</Button></span><Button variant="secondary" size="lg">로그인</Button></div>
            <div className="f-row" data-pop="1"><LiveBadge /><ViewerCount count={7931} /><Chip selected>향수</Chip><Chip>립</Chip></div>
            <div className="f-row" data-pop="2"><IconButton icon="fill-heart" label="좋아요" variant="tertiary" /><IconButton icon="outline-search" label="검색" variant="secondary" /><IconButton icon="outline-plus" label="추가" variant="primary" /><Button variant="tertiary" size="md">둘러보기</Button></div>
          </div></div>
        </section>

        <section className="f-stage" data-stage="2">
          <div className="f-card"><div className="f-cards">
            <div className="f-feature" data-pop="0"><LiveCardFeature {...FEATURED} action={{ icon: 'outline-heart', label: '찜하기' }} /></div>
            <div className="f-live" data-pop="1"><ProductListItem {...PRODUCTS[0]} selected /></div>
          </div></div>
        </section>


        <div className="f-dots" />
        <svg className="f-cursor" width="22" height="30" viewBox="0 0 22 30" aria-hidden>
          <path d="M2 2 L2 24 L8 18.5 L12.2 27.6 L16.1 25.9 L11.9 16.9 L19.6 16.9 Z" fill="#fff" stroke="#0C1B04" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- frame renderer ---------- */
type Geo = { x: number; y: number; w: number; h: number; el: HTMLElement };
function mount(frame: HTMLElement) {
  const world = frame.querySelector<HTMLElement>('.f-world')!;
  const stages = [...frame.querySelectorAll<HTMLElement>('.f-stage')];
  stages.forEach((s, i) => { s.style.left = `${W / 2 + i * GAP}px`; });
  const cursor = frame.querySelector<SVGElement>('.f-cursor')!;
  const dotLayer = frame.querySelector<HTMLElement>('.f-dots')!;
  const cmDots = frame.querySelector<SVGGElement>('.f-cm-dots')!;
  const cmAnims = () => frame.querySelector('.f-cm')!.getAnimations({ subtree: true });

  /* measure targets in world space (world untransformed at this point) */
  const wr = world.getBoundingClientRect();
  const geo: Record<string, Geo> = {};
  const findTarget = (name: string): HTMLElement => {
    if (name === 'buy') return frame.querySelector<HTMLElement>('[data-target="buy"] button')!;
    return frame.querySelector<HTMLElement>('.f-feature button')!;
  };
  for (const n of ['buy', 'heart']) {
    const el = findTarget(n);
    const r = el.getBoundingClientRect();
    geo[n] = { x: r.left - wr.left + r.width / 2, y: r.top - wr.top + r.height / 2, w: r.width, h: r.height, el };
  }

  /* pre-built dots for every press + the logo shake */
  type Dot = { el: HTMLElement | SVGElement; t0: number; dur: number; x: number; y: number; dx: number; dy: number; svg?: boolean };
  const dots: Dot[] = [];
  const burst = (g: Geo | null, t0: number, seed: number, scale = 1) => {
    const r = rng(seed), n = 7, start = r() * Math.PI * 2, c0 = Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const a = start + ((i + (r() - 0.5) * 0.4) / n) * Math.PI * 2;
      const cx = Math.cos(a), cy = Math.sin(a);
      const color = DOTS[(c0 + i) % 3];
      if (g) {
        const k = Math.min((g.w / 2) / Math.abs(cx || 1e-6), (g.h / 2) / Math.abs(cy || 1e-6));
        const size = (i % 2 ? 4.5 : 7) * scale, d = (14 + r() * 6) * scale;
        const el = document.createElement('span');
        el.className = 'f-dot';
        el.style.cssText = `width:${size}px;height:${size}px;background:${color}`;
        dotLayer.appendChild(el);
        dots.push({ el, t0: t0 + r() * 0.04, dur: 0.48, x: g.x + cx * k, y: g.y + cy * k, dx: cx * d, dy: cy * d });
      } else {
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        el.setAttribute('r', String(i % 2 ? 3 : 4.5)); el.setAttribute('fill', color);
        cmDots.appendChild(el);
        const d = 30 + r() * 14;
        dots.push({ el, t0: t0 + r() * 0.04, dur: 0.48, x: 65.08 + cx * 64, y: 70.07 + cy * 64, dx: cx * d, dy: cy * d, svg: true });
      }
    }
  };
  burst(null, 2.07, 3);
  PRESSES.forEach((p) => burst(geo[p.target], p.down + 0.12, p.seed));

  const pops = stages.map((s) => [...s.querySelectorAll<HTMLElement>('[data-pop]')]);
  const POP_IN = [0, 3.9, 8.55]; // when each stage's parts start popping in

  const render = (time: number) => {
    const t = ((time % LOOP) + LOOP) % LOOP;
    /* camera */
    const cam = track(t, CAM);
    const out = E.inOut(prog(t, FADE_OUT[0], FADE_OUT[1]));
    world.style.transform = `translateX(${-cam}px)`;
    world.style.opacity = String(1 - out);
    /* focus: the stage under the camera is lit, the others sit back and dim */
    stages.forEach((s, i) => {
      const dist = Math.min(1, Math.abs(cam - i * GAP) / GAP);
      s.style.opacity = String(1 - dist * 0.6);
      s.style.filter = dist > 0.01 ? `blur(${(dist * 3).toFixed(2)}px)` : 'none';
    });
    /* logo: CSS keyframes seeked; holds the built mark once it is complete */
    const cmT = Math.min(t, 3.3) * 1000;
    const cmSet = new Set(cmAnims());
    for (const a of cmSet) { a.pause(); a.currentTime = cmT; }
    /* every other CSS animation (the LIVE badge) runs on the same clock so filming is frame exact */
    for (const a of frame.getAnimations({ subtree: true })) if (!cmSet.has(a)) { a.pause(); a.currentTime = t * 1000; }
    /* parts pop in, stage by stage (stage 0 is the logo) */
    pops.forEach((list, si) => list.forEach((el, j) => {
      if (si === 0) return;
      const st = POP_IN[si] + j * 0.22;
      const p = prog(t, st, st + 0.5);
      el.style.opacity = String(E.out(prog(t, st, st + 0.2)));
      el.style.transform = `translateY(${((1 - E.out(p)) * 16).toFixed(2)}px) scale(${(0.94 + 0.06 * E.pop(p)).toFixed(4)})`;
    }));
    /* presses: down 0.975, release pop 1.04 */
    for (const p of PRESSES) {
      const g = geo[p.target];
      let s = 1;
      if (t >= p.down && t < p.down + 0.12) s = 1 - 0.025 * E.out(prog(t, p.down, p.down + 0.06));
      else if (t >= p.down + 0.12 && t < p.down + 0.38) {
        const q = prog(t, p.down + 0.12, p.down + 0.38);
        s = q < 0.35 ? 0.975 + (1.04 - 0.975) * E.soft(q / 0.35) : 1.04 - 0.04 * E.soft((q - 0.35) / 0.65);
      }
      g.el.style.scale = String(s);
    }
    /* dots */
    for (const d of dots) {
      const q = prog(t, d.t0, d.t0 + d.dur);
      const on = t >= d.t0 && t <= d.t0 + d.dur;
      const m = E.out(q);
      const sc = q < 0.3 ? E.pop(q / 0.3) : q < 0.6 ? 1 : 1 - E.in((q - 0.6) / 0.4);
      if (d.svg) {
        d.el.setAttribute('cx', (d.x + d.dx * m).toFixed(2)); d.el.setAttribute('cy', (d.y + d.dy * m).toFixed(2));
        d.el.setAttribute('transform-origin', `${(d.x + d.dx * m).toFixed(2)} ${(d.y + d.dy * m).toFixed(2)}`);
        d.el.setAttribute('transform', `scale(${on ? Math.max(0, sc).toFixed(3) : 0})`);
      } else {
        (d.el as HTMLElement).style.transform = `translate(${(d.x + d.dx * m).toFixed(2)}px, ${(d.y + d.dy * m).toFixed(2)}px) translate(-50%, -50%) scale(${on ? Math.max(0, sc).toFixed(3) : 0})`;
      }
    }
    /* cursor: glides between targets, dips on each press */
    let cx = 0, cy = 0, vis = 0;
    const pts = CURSOR.map(([tt, n, dx, dy]) => [tt, geo[n].x + dx, geo[n].y + dy] as const);
    for (let i = 0; i < pts.length; i += 3) {
      const [a, b, c] = [pts[i], pts[i + 1], pts[i + 2]];
      if (t >= a[0] - 0.3 && t <= c[0] + 0.3) {
        vis = Math.min(prog(t, a[0] - 0.3, a[0]), 1 - prog(t, c[0], c[0] + 0.3));
        if (t <= b[0]) { const k = E.inOut(prog(t, a[0], b[0])); cx = a[1] + (b[1] - a[1]) * k; cy = a[2] + (b[2] - a[2]) * k; }
        else { const k = E.inOut(prog(t, b[0] + 0.45, c[0])); cx = b[1] + (c[1] - b[1]) * k; cy = b[2] + (c[2] - b[2]) * k; }
      }
    }
    const press = PRESSES.find((p) => t >= p.down && t < p.down + 0.16);
    cursor.style.opacity = String(frame.dataset.still ? 0 : vis);
    cursor.style.transform = `translate(${(cx - 3).toFixed(2)}px, ${(cy - 3).toFixed(2)}px) scale(${press ? 0.9 : 1})`;
  };

  (window as unknown as { __seek: (s: number) => void }).__seek = (s: number) => render(s);
  (window as unknown as { __ready: boolean }).__ready = true;
  if (!new URLSearchParams(location.search).has('film')) {
    const t0 = performance.now();
    const loop = () => { render((performance.now() - t0) / 1000); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  } else render(0);
  if (new URLSearchParams(location.search).has('still')) frame.dataset.still = '1';
}

const style = document.createElement('style');
style.textContent = motionCss;
document.head.appendChild(style);
createRoot(document.getElementById('root')!).render(<Scene />);
