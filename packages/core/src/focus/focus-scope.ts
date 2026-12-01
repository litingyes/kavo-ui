import { getFirstFocusable, getFocusableElements } from '../dom/focusable';

export interface FocusScopeOptions {
  getContainer: () => HTMLElement | null;
}

export interface FocusScopeActivateOptions {
  initialFocus?: HTMLElement | null;
  restoreFocusTarget?: HTMLElement | null;
}

export interface FocusScopeController {
  /**
   * Enter the scope: save the previous focus, move focus inside, trap Tab.
   * Returns a cleanup that detaches the trap without restoring focus, which is
   * what a re-render while still active needs.
   */
  activate(options?: FocusScopeActivateOptions): () => void;
  /** Leave the scope and, unless disabled, restore the focus saved by `activate`. */
  deactivate(restoreFocus?: boolean): void;
}

/**
 * Move focus into a container, wrap Tab/Shift+Tab, and restore the previous
 * focus when the scope closes. Restore is deferred a microtask so layer
 * cleanup can remove `inert` first.
 */
export function createFocusScope({ getContainer }: FocusScopeOptions): FocusScopeController {
  let previousFocus: HTMLElement | null = null;
  let saved = false;
  let listeningNode: HTMLElement | null = null;

  function handleKeyDown(event: KeyboardEvent): void {
    const node = getContainer();
    if (!node) return;
    if (event.key !== 'Tab') return;

    const focusables = getFocusableElements(node);
    if (focusables.length === 0) {
      event.preventDefault();
      node.focus({ preventScroll: true });
      return;
    }

    const first = focusables[0];
    const last = focusables.at(-1);
    if (!first || !last) return;

    const activeElement = document.activeElement;

    if (activeElement === node || !node.contains(activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }

    if (event.shiftKey && activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function suspend(): void {
    listeningNode?.removeEventListener('keydown', handleKeyDown);
    listeningNode = null;
  }

  function activate(options: FocusScopeActivateOptions = {}): () => void {
    const node = getContainer();
    if (!node) return suspend;

    if (!saved) {
      previousFocus =
        options.restoreFocusTarget ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      saved = true;
    }

    if (!node.contains(document.activeElement)) {
      const initial = options.initialFocus ?? getFirstFocusable(node) ?? node;
      if (initial === node && !node.hasAttribute('tabindex')) {
        node.setAttribute('tabindex', '-1');
      }
      initial.focus({ preventScroll: true });
    }

    if (listeningNode !== node) {
      suspend();
      node.addEventListener('keydown', handleKeyDown);
      listeningNode = node;
    }

    return suspend;
  }

  function deactivate(restoreFocus = true): void {
    suspend();

    if (!saved) return;

    const previous = previousFocus;
    saved = false;
    previousFocus = null;

    if (!restoreFocus || !previous?.isConnected) return;

    queueMicrotask(() => {
      if (saved) return;
      if (!previous.isConnected) return;
      if (previous.closest('[inert]')) return;
      previous.focus({ preventScroll: true });
    });
  }

  return { activate, deactivate };
}
