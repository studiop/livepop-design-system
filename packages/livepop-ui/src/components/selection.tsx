import { forwardRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx, type Size3 } from '../utils';
import { Icon, type IconName } from './Icon';

const labelClass: Record<Size3, string> = { sm: 'lp-text-label-sm', md: 'lp-text-label-md', lg: 'lp-text-label-lg' };

/* ------------------------------------------------------------------ Chip */
export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  selected?: boolean;
  /** sm 32 · md 40 · lg 48 */
  size?: Size3;
  /** Optional leading icon. Selected shows lime only, no check. */
  icon?: IconName | false;
  onSelectedChange?: (selected: boolean) => void;
  children?: ReactNode;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, size = 'md', icon, onSelectedChange, onClick, className, children, type = 'button', ...rest },
  ref,
) {
  const iconName = icon === false ? undefined : icon;
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={cx('lp-chip', `lp-chip--${size}`, iconName && 'lp-chip--icon', labelClass[size], className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) onSelectedChange?.(!selected);
      }}
      {...rest}
    >
      {iconName && <Icon name={iconName} size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />}
      {children}
    </button>
  );
});

/* ------------------------------------------------------------------ Checkbox / Radio */
export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, ChoiceProps>(function Checkbox({ label, className, ...rest }, ref) {
  return (
    <label className={cx('lp-choice', 'lp-choice--checkbox', 'lp-text-caption-md', className)}>
      <input ref={ref} type="checkbox" {...rest} />
      <span className="lp-choice__box">
        <Icon name="fill-check-bold" size={16} />
      </span>
      {label}
    </label>
  );
});

export const Radio = forwardRef<HTMLInputElement, ChoiceProps>(function Radio({ label, className, ...rest }, ref) {
  return (
    <label className={cx('lp-choice', 'lp-choice--radio', 'lp-text-caption-md', className)}>
      <input ref={ref} type="radio" {...rest} />
      <span className="lp-choice__box">
        <span className="lp-choice__dot" />
      </span>
      {label}
    </label>
  );
});

/* ------------------------------------------------------------------ QuantityStepper */
export interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantityStepper({ value, onChange, min = 1, max = 99, className }: QuantityStepperProps) {
  return (
    <div className={cx('lp-stepper', className)} role="group" aria-label="수량">
      <button type="button" className="lp-stepper__btn" aria-label="수량 빼기" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <Icon name="outline-minus" size={16} />
      </button>
      <span className="lp-stepper__count lp-text-label-md" aria-live="polite">
        {value}
      </span>
      <button type="button" className="lp-stepper__btn" aria-label="수량 더하기" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <Icon name="outline-plus" size={16} />
      </button>
    </div>
  );
}
