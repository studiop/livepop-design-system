import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx, type Size3, type Size4 } from '../utils';
import { BrandGlyph, Icon, type IconName } from './Icon';

const labelClass: Record<Size3, string> = { sm: 'lp-text-label-sm', md: 'lp-text-label-md', lg: 'lp-text-label-lg' };
const iconSize: Record<Size3, number> = { sm: 16, md: 20, lg: 24 }; // Figma: Large uses 24

/* ------------------------------------------------------------------ Button */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Primary = lime CTA · Secondary = dark · Tertiary = muted gray */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** sm 32 · md 40 · lg 48 */
  size?: Size3;
  /** Leading icon. Pass `true` for the default plus-circle. */
  icon?: IconName | true;
  /** Stretch to the parent width (bottom bars, sheets). */
  fullWidth?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'lg', icon, fullWidth, className, children, type = 'button', ...rest },
  ref,
) {
  const iconName: IconName | undefined = icon === true ? 'fill-plus-circle' : icon;
  return (
    <button
      ref={ref}
      type={type}
      className={cx('lp-btn', `lp-btn--${variant}`, `lp-btn--${size}`, iconName && 'lp-btn--icon', fullWidth && 'lp-btn--full', labelClass[size], className)}
      {...rest}
    >
      {iconName && <Icon name={iconName} size={iconSize[size]} />}
      {children}
    </button>
  );
});

/* ------------------------------------------------------------------ IconButton */
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  /** Required: what the button does, read by screen readers. */
  label: string;
  /** Overlay = translucent dark glass, for use on top of video. */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'overlay';
  /** xs 24 · sm 32 · md 40 · lg 48 */
  size?: Size4;
}

const iconBtnGlyph: Record<Size4, number> = { xs: 16, sm: 20, md: 24, lg: 28 }; // Figma: Large uses 28

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'tertiary', size = 'md', className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cx('lp-icon-btn', `lp-icon-btn--${variant}`, `lp-icon-btn--${size}`, className)}
      {...rest}
    >
      <Icon name={icon} size={iconBtnGlyph[size]} />
    </button>
  );
});

/* ------------------------------------------------------------------ TextButton */
export const TextButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(function TextButton(
  { className, type = 'button', ...rest },
  ref,
) {
  return <button ref={ref} type={type} className={cx('lp-text-btn', 'lp-text-label-md', className)} {...rest} />;
});

/* ------------------------------------------------------------------ SocialButton */
export interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  brand: 'kakao' | 'apple' | 'google';
  /** pill 112×48 · circle 56 · label = full width with text */
  shape?: 'pill' | 'circle' | 'label';
  children?: ReactNode;
}

const brandName = { kakao: '카카오', apple: 'Apple', google: 'Google' } as const;

export function SocialButton({ brand, shape = 'pill', className, children, type = 'button', ...rest }: SocialButtonProps) {
  const text = children ?? `${brandName[brand]}로 시작하기`;
  return (
    <button
      type={type}
      aria-label={shape === 'label' ? undefined : typeof text === 'string' ? text : brandName[brand]}
      className={cx('lp-social-btn', `lp-social-btn--${shape}`, shape === 'label' && 'lp-text-label-lg', className)}
      {...rest}
    >
      <BrandGlyph name={`social-${brand}`} />
      {shape === 'label' && text}
    </button>
  );
}
