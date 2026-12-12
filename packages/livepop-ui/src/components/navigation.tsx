import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';
import { Icon, type IconName } from './Icon';
import { Button, IconButton } from './actions';

/* ------------------------------------------------------------------ NavBar */
export interface NavBarItem {
  key: string;
  label: string;
  /** Outline icon shown when not selected. */
  icon: IconName;
  /** Fill icon shown when selected. Falls back to `icon`. */
  activeIcon?: IconName;
  href?: string;
}

export interface NavBarProps {
  items: NavBarItem[];
  value: string;
  onChange?: (key: string) => void;
  className?: string;
}

/** Floating glass tab bar. One white pill glides to the selected slot. */
export function NavBar({ items, value, onChange, className }: NavBarProps) {
  const index = Math.max(0, items.findIndex((it) => it.key === value));
  const n = Math.max(1, items.length);
  return (
    <nav className={cx('lp-nav-bar', className)} aria-label="메인 메뉴">
      <span
        className="lp-nav-bar__indicator"
        aria-hidden
        style={{ width: `calc((100% - 16px) / ${n})`, transform: `translateX(${index * 100}%)` }}
      />
      {items.map((it) => {
        const on = it.key === value;
        const content = <Icon name={on ? it.activeIcon ?? it.icon : it.icon} size={24} />;
        const common = {
          className: 'lp-nav-item',
          'aria-label': it.label,
          'aria-current': on ? ('page' as const) : undefined,
          onClick: () => onChange?.(it.key),
        };
        return it.href ? (
          <a key={it.key} href={it.href} {...common}>
            {content}
          </a>
        ) : (
          <button key={it.key} type="button" {...common}>
            {content}
          </button>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ SectionHeader */
export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  count?: ReactNode;
  /** lg = Title/lg · md = Title/md */
  size?: 'lg' | 'md';
  /** Trailing action: an arrow icon button, or a text button. */
  action?: { type: 'icon'; label: string; onClick?: () => void } | { type: 'text'; label: string; onClick?: () => void };
  as?: 'h2' | 'h3';
}

export function SectionHeader({ title, count, size = 'lg', action, as: H = 'h2', className, ...rest }: SectionHeaderProps) {
  return (
    <div className={cx('lp-section-header', className)} {...rest}>
      <H className={cx('lp-section-header__heading', 'lp-reset', size === 'lg' ? 'lp-text-title-lg' : 'lp-text-title-md')}>
        {title}
        {count !== undefined && <span className="lp-section-header__count">{count}</span>}
      </H>
      {action?.type === 'icon' && <IconButton icon="outline-arrow-right" label={action.label} size="sm" onClick={action.onClick} />}
      {action?.type === 'text' && (
        <Button variant="tertiary" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ TopBar */
export interface TopBarProps {
  title?: ReactNode;
  onBack?: () => void;
  /** Optional right slot, e.g. an IconButton. Keeps the title centered either way. */
  trailing?: ReactNode;
  className?: string;
}

/** 56px top bar with a back button and a centered title. */
export function TopBar({ title, onBack, trailing, className }: TopBarProps) {
  return (
    <header className={cx('lp-top-bar', className)}>
      {onBack ? <IconButton icon="outline-arrow-left" label="뒤로 가기" variant="tertiary" size="md" onClick={onBack} /> : <span className="lp-top-bar__spacer" />}
      {title && <h1 className="lp-top-bar__title lp-text-title-lg lp-reset">{title}</h1>}
      {trailing ?? <span className="lp-top-bar__spacer" />}
    </header>
  );
}

/* ------------------------------------------------------------------ BottomBar */
export interface BottomBarProps {
  /** CTA label, e.g. "159,600원 결제하기" */
  label: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  /** Small note above the button, e.g. order consent. */
  consent?: ReactNode;
  className?: string;
}

/** Sticky bottom CTA area for checkout and product screens. */
export function BottomBar({ label, onClick, disabled, consent, className }: BottomBarProps) {
  return (
    <div className={cx('lp-bottom-bar', className)}>
      {consent && <p className="lp-bottom-bar__consent lp-text-caption-md lp-reset">{consent}</p>}
      <Button variant="primary" size="lg" fullWidth onClick={onClick} disabled={disabled}>
        {label}
      </Button>
    </div>
  );
}
