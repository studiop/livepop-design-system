export type Size3 = 'sm' | 'md' | 'lg';
export type Size4 = 'xs' | 'sm' | 'md' | 'lg';

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export const bgImage = (src?: string) => (src ? { backgroundImage: `url("${src}")` } : undefined);
