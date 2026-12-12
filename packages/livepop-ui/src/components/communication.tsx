import { useRef, useState, type FormEvent, type HTMLAttributes, type ReactNode } from 'react';
import { cx, type Size4 } from '../utils';
import { Icon, Logo, type IconName } from './Icon';
import { IconButton } from './actions';
import { POPCORNS, POPCORN_MS, POPCORN_PATH_TALL, POPCORN_PATH_WIDE } from './popcorn.data';

/* ------------------------------------------------------------------ LiveBadge */
export interface LiveBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** sm 24 · md 28 */
  size?: 'sm' | 'md';
  /** Brand motion: intro once, then the symbol pops every ~3s (0.86s + 2s rest). Off = static mark. */
  animated?: boolean;
}

/* LIVE letters as separate paths so each one can rise in (brand guide Motion · Live Badge). */
const LIVE_LETTERS = [
  'M0 0.00024422H2.68516V9.42614H7.68175V12.0373H0V0.00024422Z',
  'M8.63954 0H11.3247V12.037H8.63954V0Z',
  'M12.7503 0H15.4354V8.94462C16.6207 8.61125 17.5032 7.96621 18.0836 7.00948C18.6638 6.05291 18.9541 4.7718 18.9541 3.16689V0H21.6392V3.22223C21.6392 5.19774 21.2718 6.84258 20.5374 8.15749C19.8027 9.47226 18.7689 10.4477 17.4356 11.0833C16.1022 11.7194 14.5403 12.037 12.7504 12.037L12.7503 0Z',
  'M22.9528 0H30.8417V2.61113H25.638V4.74069H29.7918V7.25925H25.638V9.42589H30.8417V12.037H22.9528V0Z',
];

/** The LIVE mark: pop symbol + LIVE letters on status/live. Animated by default. */
export function LiveBadge({ size = 'md', animated = true, className, style, ...rest }: LiveBadgeProps) {
  // Figma: Small symbol 14 · LIVE 10.7 · gap 3.1 / Medium symbol 15.8 · LIVE 12 · gap 3.5
  const [sym, live, gap] = size === 'sm' ? [14, 10.7, 3.1] : [15.8, 12, 3.5];
  return (
    <span
      role="img"
      aria-label="LIVE"
      className={cx('lp-live-badge', `lp-live-badge--${size}`, animated && 'lp-live-badge--animated', className)}
      style={{ ['--lp-live-h' as string]: size === 'sm' ? '24px' : '28px', ...style }}
      {...rest}
    >
      <span className="lp-live-badge__inner" style={{ gap }}>
        <Logo type="symbol" height={sym} aria-hidden className="lp-live-badge__symbol" />
        <svg viewBox="0 0 30.85 12.04" height={live} width={(live * 30.85) / 12.04} fill="none" aria-hidden className="lp-logo" style={{ overflow: 'visible' }}>
          {LIVE_LETTERS.map((d) => (
            <path key={d} d={d} fill="currentColor" className="lp-live-badge__letter" />
          ))}
        </svg>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ StatusBadge */
export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** overlay = on video · glass = on light imagery */
  tone?: 'overlay' | 'glass';
  size?: 'sm' | 'md';
  icon?: IconName;
  children: ReactNode;
}

/** Small text badge for Upcoming / Replay states and other short labels on media. */
export function StatusBadge({ tone = 'overlay', size = 'md', icon, className, children, ...rest }: StatusBadgeProps) {
  return (
    <span className={cx('lp-badge', `lp-badge--${tone}`, `lp-badge--${size}`, size === 'sm' ? 'lp-text-label-sm' : 'lp-text-label-md', className)} {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 20} />}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ ViewerCount */
export function ViewerCount({ count, size = 'md', className }: { count: number | string; size?: 'sm' | 'md'; className?: string }) {
  const text = typeof count === 'number' ? count.toLocaleString('ko-KR') : count;
  return (
    <StatusBadge size={size} icon="solid-eye" className={className} aria-label={`시청자 ${text}명`}>
      {text}
    </StatusBadge>
  );
}

/* ------------------------------------------------------------------ Avatar */
export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  src?: string;
  /** Used for alt text and the initial fallback. */
  name: string;
  /** xs 24 · sm 32 · md 40 · lg 48 */
  size?: Size4;
}

const initialText: Record<Size4, string> = { xs: 'lp-text-label-overline', sm: 'lp-text-label-sm', md: 'lp-text-label-md', lg: 'lp-text-label-lg' };

export function Avatar({ src, name, size = 'md', className, ...rest }: AvatarProps) {
  const [broken, setBroken] = useState(false);
  return (
    <span className={cx('lp-avatar', `lp-avatar--${size}`, !src || broken ? initialText[size] : undefined, className)} {...rest}>
      {src && !broken ? <img src={src} alt={name} onError={() => setBroken(true)} /> : <span aria-label={name}>{name.trim().charAt(0).toUpperCase()}</span>}
    </span>
  );
}

/* ------------------------------------------------------------------ ChatMessage */
export interface ChatMessageProps {
  nickname: string;
  message: ReactNode;
  avatar?: string;
  /** inline = nickname and message on one line, no avatar */
  layout?: 'stacked' | 'inline';
  className?: string;
}

/** A chat line over live video. Text is inverse, so place it on a dark scrim. */
export function ChatMessage({ nickname, message, avatar, layout = 'stacked', className }: ChatMessageProps) {
  if (layout === 'inline') {
    return (
      <div className={cx('lp-chat-inline', className)}>
        <span className="lp-chat-inline__nick lp-text-body-sm-semibold">{nickname}</span>
        <span className="lp-chat-inline__text lp-text-body-sm-medium">{message}</span>
      </div>
    );
  }
  return (
    <div className={cx('lp-chat-msg', className)}>
      <Avatar src={avatar} name={nickname} size="xs" />
      <div className="lp-chat-msg__body">
        <span className="lp-chat-msg__nick lp-text-caption-md">{nickname}</span>
        <span className="lp-chat-msg__text lp-text-body-sm-medium">{message}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ ChatInput */
export interface ChatInputProps {
  onSend: (text: string) => void;
  placeholder?: string;
  className?: string;
}

/** Glass chat field for the live screen. Send turns lime once there is text. */
export function ChatInput({ onSend, placeholder = '셀러에게 바로 물어보세요', className }: ChatInputProps) {
  const [text, setText] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText('');
  };
  return (
    <form className={cx('lp-chat-input', 'lp-text-body-sm-regular', className)} onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label={placeholder} enterKeyHint="send" />
      <button type="submit" className="lp-chat-input__send" disabled={!text.trim()} aria-label="보내기">
        <Icon name="outline-arrow-up" size={20} />
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ LiveHeader */
export interface LiveHeaderProps {
  name: string;
  avatar?: string;
  viewers?: number | string;
  /** Show the follow mark on the avatar. Hide it once the viewer follows. */
  showFollow?: boolean;
  onFollow?: () => void;
  onClose?: () => void;
  className?: string;
}

/** Top of the live screen: host, LIVE badge, viewer count and close. */
export function LiveHeader({ name, avatar, viewers, showFollow = true, onFollow, onClose, className }: LiveHeaderProps) {
  return (
    <div className={cx('lp-live-header', className)}>
      <div className="lp-live-header__host">
        <Avatar src={avatar} name={name} size="md" />
        <span className="lp-text-label-md">{name}</span>
        {showFollow && (
          <button type="button" className="lp-live-header__follow" aria-label={`${name} 팔로우`} onClick={onFollow}>
            <Icon name="fill-plus-circle" size={24} />
          </button>
        )}
      </div>
      <div className="lp-live-header__status">
        <div className="lp-live-header__badges">
          <LiveBadge size="md" />
          {viewers !== undefined && <ViewerCount count={viewers} />}
        </div>
        <IconButton icon="outline-x" label="닫기" variant="overlay" size="md" onClick={onClose} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ LiveActionRail */
export interface LiveActionRailProps {
  onLike?: () => void;
  onShare?: () => void;
  /** Hidden by default, same as the Figma component. */
  onChat?: () => void;
  showChat?: boolean;
  onProducts?: () => void;
  className?: string;
}

/** Vertical icon rail on the right edge of the live screen.
 *  좋아요 doesn't stay pressed. Like an interactive Lottie, every tap releases 2 random popcorns
 *  from the heart (Figma › Patterns › Live motion, 2s each). Fast taps stack up and leave a trail. */
export function LiveActionRail({ onLike, onShare, onChat, showChat = false, onProducts, className }: LiveActionRailProps) {
  const burst = useRef<HTMLSpanElement>(null);
  const like = () => {
    popPopcorn(burst.current, POPCORNS_PER_TAP);
    onLike?.();
  };
  return (
    <div className={cx('lp-rail', className)}>
      <span ref={burst} className="lp-popcorn" aria-hidden />
      <button type="button" className="lp-rail__btn" aria-label="좋아요" onClick={like}>
        <Icon name="fill-heart" size={32} />
      </button>
      <button type="button" className="lp-rail__btn" aria-label="공유하기" onClick={onShare}>
        <Icon name="fill-share" size={32} />
      </button>
      {showChat && (
        <button type="button" className="lp-rail__btn" aria-label="채팅" onClick={onChat}>
          <Icon name="fill-message-dots-circle" size={32} />
        </button>
      )}
      <button type="button" className="lp-rail__btn" aria-label="상품 보기" onClick={onProducts}>
        <Icon name="fill-shopping-bag" size={32} />
      </button>
    </div>
  );
}

const POPCORNS_PER_TAP = 2;
const SVG_NS = 'http://www.w3.org/2000/svg';

/** Adds `count` random popcorns from the Figma set, plays each once and removes it when done. */
function popPopcorn(root: HTMLElement | null, count: number) {
  if (!root) return;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const pool = POPCORNS.map((_, i) => i);
  for (let n = 0; n < count; n++) {
    const p = POPCORNS[pool.splice(Math.floor(Math.random() * pool.length), 1)[0]];
    const el = document.createElement('span');
    el.className = 'lp-popcorn__piece';
    Object.assign(el.style, { left: `${p.box[0]}px`, top: `${p.box[1]}px`, width: `${p.box[2]}px`, height: `${p.box[2]}px` });
    const wide = p.c === 'lime';
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', wide ? '0 0 31.346 29.108' : '0 0 37.245 40.107');
    Object.assign(svg.style, { left: `${p.v[0]}px`, top: `${p.v[1]}px`, width: `${p.v[2]}px`, height: `${p.v[3]}px` });
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', wide ? POPCORN_PATH_WIDE : POPCORN_PATH_TALL);
    path.setAttribute('fill', wide ? 'var(--lp-color-bg-brand)' : `var(--lp-color-bg-${p.c})`);
    svg.appendChild(path);
    el.appendChild(svg);
    root.appendChild(el);

    const opt = { duration: POPCORN_MS, easing: 'linear', fill: 'both' as const };
    const frames = (vals: number[], times: number[], f: (v: number, j: number) => Keyframe) => vals.map((v, j) => ({ ...f(v, j), offset: times[j] }));
    const done = el.animate(frames(p.opacity[0], p.opacity[1], (v) => ({ opacity: v })), opt);
    if (!reduce) {
      el.animate(frames(p.x[0], p.x[1], (v, j) => ({ translate: `${v}px ${sample(p.y, p.x[1][j])}px` })), opt);
      el.animate(frames(p.rotate[0], p.rotate[1], (v) => ({ rotate: `${v}deg` })), opt);
      el.animate(frames(p.scale[0], p.scale[1], (v) => ({ scale: `${v}` })), opt);
    }
    done.finished.then(() => el.remove(), () => el.remove());
  }
}

/** Value of a track at time t (linear). */
function sample([vals, times]: [number[], number[]], t: number) {
  for (let j = 1; j < times.length; j++) {
    if (t <= times[j]) {
      const k = (t - times[j - 1]) / (times[j] - times[j - 1] || 1);
      return vals[j - 1] + (vals[j] - vals[j - 1]) * k;
    }
  }
  return vals[vals.length - 1];
}
