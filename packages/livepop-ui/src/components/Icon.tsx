import type { SVGProps } from 'react';
import { brandGlyphs, iconGlyphs, type BrandGlyphName, type IconName } from '../icons/generated';
import { cx } from '../utils';

export type { IconName, BrandGlyphName };
export const iconNames = Object.keys(iconGlyphs) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  /** Icon name from the LivePop set: `outline-*` is default state, `fill-*` is selected or active. */
  name: IconName;
  /** 16 · 20 · 24 (default) · 32 */
  size?: number;
  /** Accessible label. Leave empty for decorative icons. */
  label?: string;
}

/** Single-color icon. Color follows `currentColor`, so set it with an `icon-*` token on the parent. */
export function Icon({ name, size = 24, label, className, ...rest }: IconProps) {
  const g = iconGlyphs[name];
  return (
    <svg
      viewBox={g.viewBox}
      width={size}
      height={size}
      fill="none"
      className={cx('lp-icon', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      {g.body}
    </svg>
  );
}

export interface LogoProps extends SVGProps<SVGSVGElement> {
  /** Symbol (the pop mark) · Wordmark (LIVEPOP) · Live (LIVE letters used in the Live badge) */
  type?: 'symbol' | 'wordmark' | 'live';
  /** Height in px. Width follows the logo ratio. */
  height?: number;
}

/** LivePop logo. Color follows `currentColor`. */
export function Logo({ type = 'wordmark', height = 24, className, ...rest }: LogoProps) {
  const g = brandGlyphs[`logo-${type}` as BrandGlyphName];
  const [, , w, h] = g.viewBox.split(' ').map(Number);
  return (
    <svg
      viewBox={g.viewBox}
      height={height}
      width={(height * w) / h}
      fill="none"
      className={cx('lp-logo', className)}
      role="img"
      aria-label="LivePop"
      {...rest}
    >
      {g.body}
    </svg>
  );
}

/** @internal multi-color glyphs (social brands) */
export function BrandGlyph({ name, size = 24 }: { name: BrandGlyphName; size?: number }) {
  const g = brandGlyphs[name];
  return (
    <svg viewBox={g.viewBox} width={size} height={size} fill="none" aria-hidden className="lp-icon" focusable="false">
      {g.body}
    </svg>
  );
}

const APP_ICON_SHAPE = 'M128 0c44.804 0 67.206 0 84.319 8.719a80 80 0 0 1 34.961 34.961c8.719 17.113 8.719 39.515 8.719 84.319L256 128c0 44.804 0 67.206 -8.719 84.319a80 80 0 0 1 -34.961 34.961c-17.113 8.719 -39.515 8.719 -84.319 8.719L128 256c-44.804 0 -67.206 0 -84.319 -8.719a80 80 0 0 1 -34.961 -34.961c-8.719 -17.113 -8.719 -39.515 -8.719 -84.319L0 128c0 -44.804 0 -67.206 8.719 -84.319a80 80 0 0 1 34.961 -34.961c17.113 -8.719 39.515 -8.719 84.319 -8.719Z';
const APP_ICON_SYMBOL = 'M55 103.101C55.0003 87.059 67.9402 74.0543 83.9031 74.0543C89.5782 74.0543 94.87 75.7 99.3355 78.5395C99.3328 78.3758 99.3296 78.2114 99.3296 78.047C99.3298 62.0048 112.27 49.0003 128.233 49C144.196 49 157.137 62.0046 157.137 78.047C157.137 78.113 157.134 78.1793 157.133 78.2452C161.498 75.5859 166.619 74.0542 172.096 74.0542C188.059 74.0543 201 87.0589 201 103.101C201 113.724 195.325 123.014 186.856 128.08C195.324 133.145 201 142.433 201 153.055C201 169.098 188.059 182.104 172.096 182.104C166.62 182.104 161.5 180.572 157.136 177.914C157.136 177.927 157.137 177.939 157.137 177.952C157.137 193.994 144.196 207 128.233 207C112.27 207 99.3296 193.994 99.3296 177.952C99.3296 177.841 99.3319 177.731 99.3331 177.621C94.8683 180.459 89.5769 182.104 83.9031 182.104C67.9401 182.104 55 169.098 55 153.055C55 142.433 60.674 133.145 69.1415 128.08C60.6736 123.014 55 113.724 55 103.101Z';

export interface AppIconProps extends SVGProps<SVGSVGElement> {
  /** Size in px. Default 48. */
  size?: number;
  /** rounded: the app icon as designed (Figma "App icon", radius 80/256, smoothing 60%). square: full bleed, for OS masks. */
  shape?: 'rounded' | 'square';
}

/** LivePop app icon and favicon. Same artwork as `livepop-ui/brand/*`. */
export function AppIcon({ size = 48, shape = 'rounded', className, ...rest }: AppIconProps) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} className={cx('lp-app-icon', className)} role="img" aria-label="LivePop" {...rest}>
      {shape === 'square' ? <rect width="256" height="256" fill="#C5F655" /> : <path d={APP_ICON_SHAPE} fill="#C5F655" />}
      <path d={APP_ICON_SYMBOL} fill="#0C1B04" />
    </svg>
  );
}
