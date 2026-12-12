import { forwardRef, type ReactNode, type SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** px, default 24 (Figma icon frame) */
  size?: number;
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  title?: string;
}

/** Wraps one Figma icon body in a 24×24 currentColor svg. */
export function createIcon(name: string, body: ReactNode) {
  const C = forwardRef<SVGSVGElement, IconProps>(function LivePopIcon({ size = 24, title, className, ...rest }, ref) {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className ? `lp-icon ${className}` : 'lp-icon'}
        data-icon={name}
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        focusable="false"
        {...rest}
      >
        {body}
      </svg>
    );
  });
  C.displayName = name;
  return C;
}
