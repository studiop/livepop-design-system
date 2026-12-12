import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx, type Size3 } from '../utils';
import { Icon } from './Icon';

const inputText: Record<Size3, string> = { sm: 'lp-text-body-xs-medium', md: 'lp-text-body-sm-medium', lg: 'lp-text-body-lg-medium' };
const labelText: Record<Size3, string> = { sm: 'lp-text-caption-sm', md: 'lp-text-caption-md', lg: 'lp-text-body-xs-medium' };

/* ------------------------------------------------------------------ TextField */
export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  /** Error message. When set, the field shows the error border. */
  error?: ReactNode;
  /** sm 32 · md 40 · lg 48 */
  size?: Size3;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, size = 'md', className, id, ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const errId = `${inputId}-error`;
  return (
    <div className={cx('lp-field', className)}>
      {label && (
        <label htmlFor={inputId} className={cx('lp-field__label', labelText[size])}>
          {label}
        </label>
      )}
      <div className={cx('lp-input', `lp-input--${size}`, error ? 'lp-input--error' : undefined, inputText[size])}>
        <input ref={ref} id={inputId} aria-invalid={!!error} aria-describedby={error ? errId : undefined} {...rest} />
      </div>
      {error && (
        <span id={errId} className={cx('lp-field__help', size === 'sm' ? 'lp-text-caption-sm' : size === 'lg' ? 'lp-text-body-xs-medium' : 'lp-text-caption-md')}>
          {error}
        </span>
      )}
    </div>
  );
});

/* ------------------------------------------------------------------ SearchField */
export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'value'> {
  value: string;
  onValueChange: (value: string) => void;
  /** sm 32 · md 40 · lg 48 */
  size?: Size3;
}

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { value, onValueChange, size = 'lg', placeholder = '검색어를 입력해 주세요', className, ...rest },
  ref,
) {
  const glyph = size === 'sm' ? 16 : size === 'md' ? 20 : 24; // Figma: 16 / 20 / 24
  return (
    <div role="search" className={cx('lp-input', `lp-input--${size}`, value && 'lp-input--filled', inputText[size], className)}>
      <Icon name="fill-search" size={glyph} className="lp-input__icon" />
      <input
        ref={ref}
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => onValueChange(e.target.value)}
        {...rest}
      />
      {value && (
        <button type="button" className="lp-input__clear" aria-label="검색어 지우기" onClick={() => onValueChange('')}>
          <Icon name="fill-x-circle" size={glyph} />
        </button>
      )}
    </div>
  );
});
