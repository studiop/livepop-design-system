import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { bgImage, cx } from '../utils';
import { Icon, type IconName } from './Icon';
import { Button, IconButton } from './actions';
import { Avatar, LiveBadge } from './communication';
import { QuantityStepper } from './selection';

const won = (v: number | string) => (typeof v === 'number' ? `${v.toLocaleString('ko-KR')}원` : v);
const pct = (v: number | string) => (typeof v === 'number' ? `${v}%` : v);

/* ------------------------------------------------------------------ shared price line */
export interface PriceProps {
  amount: number | string;
  discount?: number | string;
  original?: number | string;
}

function PriceLine({ amount, discount, original }: PriceProps) {
  return (
    <span className="lp-price">
      {discount !== undefined && <span className="lp-price__discount lp-text-body-sm-semibold">{pct(discount)}</span>}
      <span className="lp-price__amount lp-text-body-sm-semibold">{won(amount)}</span>
      {original !== undefined && (
        <s className="lp-price__original lp-text-caption-md" aria-label={`정가 ${won(original)}`}>
          {won(original)}
        </s>
      )}
    </span>
  );
}

interface Host {
  name: string;
  avatar?: string;
}

/* ------------------------------------------------------------------ CardAction */
/** Heart (찜하기) on live cards. With `pressed` the icon swaps to `activeIcon` and turns pink. */
export interface CardAction {
  icon: IconName;
  label: string;
  onClick?: () => void;
  /** e.g. `fill-heart`, shown while pressed */
  activeIcon?: IconName;
  pressed?: boolean;
}

function CardActionButton({ action, variant, size }: { action: CardAction; variant: 'overlay' | 'tertiary'; size: 'sm' | 'md' }) {
  const on = action.pressed;
  return (
    <IconButton
      icon={on && action.activeIcon ? action.activeIcon : action.icon}
      label={action.label}
      variant={variant}
      size={size}
      aria-pressed={on === undefined ? undefined : on}
      className={cx(on && 'lp-icon-btn--liked')}
      onClick={(e) => {
        e.stopPropagation();
        action.onClick?.();
      }}
    />
  );
}

/* ------------------------------------------------------------------ LiveCardFeature */
export interface LiveCardFeatureProps {
  image: string;
  host: Host;
  /** Latin display headline. Uppercased by the type style. */
  title: string;
  meta?: ReactNode;
  live?: boolean;
  onClick?: () => void;
  /** Top-right action. Figma uses `outline-heart` (찜하기). See CardAction. */
  action?: CardAction;
  className?: string;
  /** e.g. { aspectRatio: '362 / 452' } when a screen needs a shorter card than the default 3:4 */
  style?: CSSProperties;
}

/** Hero card for the top of Discover. 3:4, full width. */
export function LiveCardFeature({ image, host, title, meta, live = true, onClick, action, className, style }: LiveCardFeatureProps) {
  return (
    <article className={cx('lp-feature-card', className)} style={{ ...bgImage(image), ...style }} onClick={onClick}>
      <div className="lp-feature-card__top">
        <span className="lp-feature-card__profile">
          <Avatar src={host.avatar} name={host.name} size="md" />
          <span className="lp-text-body-sm-medium">{host.name}</span>
        </span>
        {action && (
          <CardActionButton action={action} variant="overlay" size="md" />
        )}
      </div>
      <div className="lp-feature-card__content">
        {live && <LiveBadge size="md" />}
        <h3 className="lp-text-display-xs lp-reset">{title}</h3>
        {meta && <p className="lp-feature-card__meta lp-text-body-xs-regular lp-reset">{meta}</p>}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ LiveCardThumbnail */
export interface LiveCardThumbnailProps {
  image: string;
  host: Host;
  title: string;
  live?: boolean;
  action?: CardAction;
  onClick?: () => void;
  className?: string;
}

/** 200px card for horizontal rails. */
export function LiveCardThumbnail({ image, host, title, live = true, action, onClick, className }: LiveCardThumbnailProps) {
  return (
    <article className={cx('lp-thumb-card', className)} onClick={onClick}>
      <div className="lp-thumb-card__cover" style={bgImage(image)}>
        {live ? <LiveBadge size="md" /> : <span />}
        {action && (
          <CardActionButton action={action} variant="overlay" size="sm" />
        )}
      </div>
      <Meta host={host} title={title} />
    </article>
  );
}

function Meta({ host, title }: { host: Host; title: string }) {
  return (
    <div className="lp-meta">
      <span className="lp-meta__profile lp-text-caption-md">
        <Avatar src={host.avatar} name={host.name} size="xs" />
        {host.name}
      </span>
      <span className="lp-meta__title lp-text-body-md-medium lp-truncate">{title}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ LiveListItem */
export interface LiveListItemProps {
  image: string;
  host: Host;
  title: string;
  live?: boolean;
  action?: CardAction;
  onClick?: () => void;
  className?: string;
}

/** Row for vertical live lists and search results. */
export function LiveListItem({ image, host, title, live = true, action, onClick, className }: LiveListItemProps) {
  return (
    <div className={cx('lp-list-item', className)} onClick={onClick}>
      <div className="lp-list-item__thumb">
        <div className="lp-list-item__cover" style={bgImage(image)} />
        {live && <LiveBadge size="sm" className="lp-list-item__badge" />}
      </div>
      <Meta host={host} title={title} />
      {action && (
        <CardActionButton action={action} variant="tertiary" size="md" />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ LiveProductCard */
export interface ProductInfo {
  image: string;
  brand: string;
  name: string;
  amount: number | string;
  discount?: number | string;
  original?: number | string;
}

export interface LiveProductCardProps extends ProductInfo {
  onAdd?: () => void;
  onClick?: () => void;
  className?: string;
}

/** Product pinned on the live screen. Glass on video. */
export function LiveProductCard({ image, brand, name, amount, discount, onAdd, onClick, className }: LiveProductCardProps) {
  return (
    <div className={cx('lp-live-product', className)} onClick={onClick}>
      <span className="lp-thumb-60" style={bgImage(image)} />
      <div className="lp-live-product__info">
        <span className="lp-live-product__brand lp-text-caption-md">{brand}</span>
        <span className="lp-live-product__name lp-text-body-sm-medium lp-truncate">{name}</span>
        <span className="lp-price">
          {discount !== undefined && <span className="lp-live-product__discount lp-text-body-sm-semibold">{pct(discount)}</span>}
          <span className="lp-live-product__amount lp-text-body-sm-semibold">{won(amount)}</span>
        </span>
      </div>
      <IconButton
        icon="outline-shopping-bag"
        label="담기"
        variant="primary"
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          onAdd?.();
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ ProductListItem */
export interface ProductListItemProps extends ProductInfo {
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  className?: string;
}

/** Selectable product row used in the live products sheet. */
export function ProductListItem({ image, brand, name, amount, discount, original, selected = false, onSelectedChange, className }: ProductListItemProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      className={cx('lp-product', 'lp-product--selectable', className)}
      onClick={() => onSelectedChange?.(!selected)}
    >
      <span className="lp-thumb-60" style={bgImage(image)} />
      <span className="lp-product__info">
        <span className="lp-product__brand lp-text-caption-md">{brand}</span>
        <span className="lp-product__name lp-text-body-sm-medium lp-truncate">{name}</span>
        <PriceLine amount={amount} discount={discount} original={original} />
      </span>
      <span className="lp-product__check">{selected && <Icon name="outline-check-bold" size={16} />}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ OrderItem */
export interface OrderItemProps extends ProductInfo {
  quantity?: number;
  onQuantityChange?: (q: number) => void;
  className?: string;
}

/** Product row in checkout with a quantity stepper. */
export function OrderItem({ image, brand, name, amount, discount, original, quantity, onQuantityChange, className }: OrderItemProps) {
  return (
    <div className={cx('lp-product', className)}>
      <span className="lp-thumb-60" style={bgImage(image)} />
      <div className="lp-product__info">
        <span className="lp-product__brand lp-text-caption-md">{brand}</span>
        <span className="lp-product__name lp-text-body-sm-medium lp-truncate">{name}</span>
        <PriceLine amount={amount} discount={discount} original={original} />
      </div>
      {quantity !== undefined && onQuantityChange && <QuantityStepper value={quantity} onChange={onQuantityChange} />}
    </div>
  );
}

/* ------------------------------------------------------------------ BottomSheet */
export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  /** Primary CTA at the bottom of the sheet. */
  action?: { label: ReactNode; onClick?: () => void; disabled?: boolean };
  className?: string;
}

/** Floating sheet with a handle, Latin display title, close and optional CTA. */
export function BottomSheet({ open, onClose, title, children, action, className }: BottomSheetProps) {
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  // Stay mounted while the exit transition plays (drawer slides back down, scrim fades).
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) return setMounted(true);
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setMounted(false), reduce ? 0 : 260);
    return () => window.clearTimeout(t);
  }, [open]);
  if (!open && !mounted) return null;
  return (
    <div className="lp-sheet-scrim" data-state={open ? 'open' : 'closed'} onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby={titleId} className={cx('lp-sheet', className)} onClick={(e) => e.stopPropagation()}>
        <span className="lp-sheet__handle" aria-hidden />
        <header className="lp-sheet__header">
          <h2 id={titleId} className="lp-sheet__title lp-text-display-2xs lp-reset">
            {title}
          </h2>
          <IconButton icon="outline-x" label="닫기" variant="tertiary" size="md" onClick={onClose} />
        </header>
        <div className="lp-sheet__list">{children}</div>
        {action && (
          <Button variant="primary" size="lg" fullWidth onClick={action.onClick} disabled={action.disabled}>
            {action.label}
          </Button>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ Toast */
export interface ToastProps {
  message: ReactNode;
  /** Text action on the right, e.g. 실행 취소 */
  action?: { label: string; onClick: () => void };
  /** Show a round product image instead of the check icon. */
  thumbnail?: string;
  className?: string;
}

/** Dark pill toast. Place it above the nav bar; auto-hide is up to the app. */
export function Toast({ message, action, thumbnail, className }: ToastProps) {
  return (
    <div role="status" className={cx('lp-toast', thumbnail ? 'lp-toast--thumbnail' : undefined, className)}>
      {thumbnail ? <span className="lp-toast__thumb" style={bgImage(thumbnail)} /> : <Icon name="fill-check-circle" size={20} className="lp-toast__icon" />}
      <span className="lp-toast__message lp-text-body-sm-medium lp-truncate">{message}</span>
      {action && (
        <button type="button" className="lp-toast__action lp-text-label-md" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ InfoRow */
export interface InfoRowProps {
  label: ReactNode;
  value: ReactNode;
  detail?: ReactNode;
  /** Makes the row a button with a chevron. */
  onClick?: () => void;
  className?: string;
}

/** Label + value row for checkout details (배송지, 결제수단 …). Stack them; dividers come for free. */
export function InfoRow({ label, value, detail, onClick, className }: InfoRowProps) {
  const body = (
    <>
      <span className="lp-info-row__label lp-text-body-sm-regular">{label}</span>
      <span className="lp-info-row__content">
        <span className="lp-info-row__value lp-text-body-sm-medium">{value}</span>
        {detail && <span className="lp-info-row__detail lp-text-body-sm-regular">{detail}</span>}
      </span>
      {onClick && <Icon name="outline-chevron-right" size={20} className="lp-info-row__chevron" />}
    </>
  );
  return onClick ? (
    <button type="button" className={cx('lp-info-row', 'lp-info-row--link', className)} onClick={onClick}>
      {body}
    </button>
  ) : (
    <div className={cx('lp-info-row', className)}>{body}</div>
  );
}

/* ------------------------------------------------------------------ PriceRow */
export interface PriceRowProps {
  label: ReactNode;
  value: number | string;
  /** default · discount (red) · muted · total (large) */
  type?: 'default' | 'discount' | 'muted' | 'total';
  className?: string;
}

export function PriceRow({ label, value, type = 'default', className }: PriceRowProps) {
  const total = type === 'total';
  return (
    <div className={cx('lp-price-row', `lp-price-row--${type}`, className)}>
      <span className={cx('lp-price-row__label', total ? 'lp-text-title-sm' : 'lp-text-body-sm-regular')}>{label}</span>
      <span className={cx('lp-price-row__value', total ? 'lp-text-title-lg' : type === 'muted' ? 'lp-text-body-sm-regular' : 'lp-text-body-sm-medium')}>
        {type === 'discount' && typeof value === 'number' ? `-${won(value)}` : won(value)}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ RecentSearchRow */
export interface RecentSearchRowProps {
  keyword: string;
  onSelect?: () => void;
  onRemove?: () => void;
  className?: string;
}

export function RecentSearchRow({ keyword, onSelect, onRemove, className }: RecentSearchRowProps) {
  return (
    <div className={cx('lp-recent-row', className)}>
      <span className="lp-recent-row__icon">
        <Icon name="outline-clock" size={20} />
      </span>
      <button type="button" className="lp-recent-row__keyword lp-text-body-md-medium lp-truncate" onClick={onSelect}>
        {keyword}
      </button>
      {onRemove && (
        <button type="button" className="lp-recent-row__remove" aria-label={`${keyword} 지우기`} onClick={onRemove}>
          <Icon name="outline-x" size={20} />
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ BrandItem */
export interface BrandItemProps {
  name: string;
  logo?: string;
  onClick?: () => void;
  className?: string;
}

export function BrandItem({ name, logo, onClick, className }: BrandItemProps) {
  return (
    <button type="button" className={cx('lp-brand-item', className)} onClick={onClick}>
      <span className="lp-brand-item__logo" style={bgImage(logo)} />
      <span className="lp-brand-item__name lp-text-caption-sm lp-truncate">{name}</span>
    </button>
  );
}
