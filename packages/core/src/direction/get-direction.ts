export type Direction = 'ltr' | 'rtl';

function isDirection(value: string | null | undefined): value is Direction {
  return value === 'ltr' || value === 'rtl';
}

/**
 * Resolve the reading direction of an element. The nearest explicit
 * `dir="ltr|rtl"` ancestor wins; `dir="auto"` falls through to the computed
 * style so browsers can resolve it from content. SSR returns the fallback.
 */
export function getDirection(element?: Element | null, fallback: Direction = 'ltr'): Direction {
  if (typeof document === 'undefined') return fallback;

  const target = element ?? document.documentElement;
  const explicit = target.closest('[dir]')?.getAttribute('dir');

  if (isDirection(explicit)) return explicit;

  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    const computed = window.getComputedStyle(target).direction;
    if (computed === 'rtl' || computed === 'ltr') return computed;
  }

  return fallback;
}
