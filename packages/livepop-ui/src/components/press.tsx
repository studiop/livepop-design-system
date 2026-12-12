import { useEffect } from 'react';

/* Press feedback for quick taps.
   CSS shrinks tappable things while :active. A trackpad tap-to-click or a fast tap holds :active
   for only a frame or two, so the shrink never shows. When a press is shorter than the press
   transition, replay it: shrink, then spring back. Long presses keep the pure CSS behaviour. */
const PRESS = '.lp-btn, .lp-icon-btn, .lp-chip, .lp-social-btn, .lp-nav-item, .lp-stepper__btn, .lp-rail__btn, .lp-live-header__follow, .lp-toast__action, .lp-input__clear, .lp-chat-input__send, .lp-text-btn, .lp-recent-row__remove';
const PRESS_SOFT = '.lp-btn--lg, .lp-btn--full, .lp-social-btn--pill';
const PRESS_CARD = '.lp-product--selectable, .lp-info-row--link, .lp-brand-item, .lp-recent-row__keyword, a.lp-thumb-card, a.lp-list-item, a.lp-feature-card, button.lp-thumb-card, button.lp-list-item';
const QUICK_MS = 110;

/** Installs the quick-tap press feedback on the document. Returns a cleanup function. */
export function installPressFeedback(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  let el: HTMLElement | null = null;
  let t0 = 0;
  const down = (e: PointerEvent) => {
    const hit = (e.target as Element | null)?.closest?.(`${PRESS}, ${PRESS_CARD}`) as HTMLElement | null;
    el = hit && !(hit as HTMLButtonElement).disabled ? hit : null;
    t0 = performance.now();
  };
  const up = () => {
    const target = el;
    el = null;
    if (!target || performance.now() - t0 > QUICK_MS || !target.animate) return;
    const scale = target.matches(PRESS_CARD) ? 0.985 : target.matches(PRESS_SOFT) ? 0.975 : 0.96;
    const spring = getComputedStyle(document.documentElement).getPropertyValue('--lp-ease-spring').trim() || 'ease-out';
    // start from where the CSS :active shrink already got to, or the replay snaps back to 1 first (a visible jitter)
    const from = getComputedStyle(target).transform;
    target.animate(
      // ~100ms shrink (ease-out), then the 700ms spring back, same as --lp-duration-spring
      [{ transform: from === 'none' ? 'scale(1)' : from, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }, { transform: `scale(${scale})`, offset: 0.125, easing: spring }, { transform: 'scale(1)' }],
      { duration: 800, easing: 'linear' },
    );
  };
  window.addEventListener('pointerdown', down, true);
  window.addEventListener('pointerup', up, true);
  return () => {
    window.removeEventListener('pointerdown', down, true);
    window.removeEventListener('pointerup', up, true);
  };
}

/** Render once at the app root so quick taps show the press. */
export function PressFeedback() {
  useEffect(() => installPressFeedback(), []);
  return null;
}
