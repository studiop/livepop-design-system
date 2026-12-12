import type { CSSProperties } from 'react';

// Every pattern screen is one phone-height box.
// --lp-screen-h / --lp-safe-top / --lp-safe-bottom default to the device; the web guide sets them to 874 / 62 / 34 like Figma.
export const screen: CSSProperties = {
  position: 'relative',
  boxSizing: 'border-box',
  height: 'var(--lp-screen-h, 100dvh)',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--lp-color-bg-default)',
};
export const safeTop = 'var(--lp-safe-top, env(safe-area-inset-top))';
export const safeBottom = 'var(--lp-safe-bottom, env(safe-area-inset-bottom))';
export const gutter = 'var(--lp-space-20)';
export const col = (gap: string): CSSProperties => ({ display: 'flex', flexDirection: 'column', gap });
export const divider: CSSProperties = { height: 1, background: 'var(--lp-color-border-subtle)', border: 0, margin: 0 };
