import { useIsomorphicLayoutEffect } from '../dom/use-isomorphic-layout-effect';

let lockCount = 0;
let previousHtmlOverflow = '';
let previousBodyOverflow = '';
let previousBodyPaddingRight = '';

function applyLock(): void {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  const body = document.body;

  previousHtmlOverflow = html.style.overflow;
  previousBodyOverflow = body.style.overflow;
  previousBodyPaddingRight = body.style.paddingRight;

  const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);
  html.style.overflow = 'hidden';
  body.style.overflow = 'hidden';

  if (scrollbarWidth > 0) {
    const computedPadding = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.paddingRight = `${computedPadding + scrollbarWidth}px`;
  }
}

function releaseLock(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.style.overflow = previousHtmlOverflow;
  document.body.style.overflow = previousBodyOverflow;
  document.body.style.paddingRight = previousBodyPaddingRight;
}

/** Reference-counted scroll lock. Safe to call from nested overlays. */
export function lockScroll(): void {
  if (lockCount === 0) applyLock();
  lockCount += 1;
}

export function unlockScroll(): void {
  if (lockCount === 0) return;
  lockCount -= 1;
  if (lockCount === 0) releaseLock();
}

export function useScrollLock(active: boolean): void {
  useIsomorphicLayoutEffect(() => {
    if (!active) return;
    lockScroll();
    return () => unlockScroll();
  }, [active]);
}

/** @internal Test helper. */
export function __resetScrollLockForTests(): void {
  if (lockCount > 0) releaseLock();
  lockCount = 0;
}

/** @internal Test helper. */
export function __getScrollLockCountForTests(): number {
  return lockCount;
}
