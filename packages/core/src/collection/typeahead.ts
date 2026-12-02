import type { KeyboardLike } from '../types/event-like';

export interface TypeaheadItem {
  element: HTMLElement;
  text: string;
  disabled?: boolean;
}

export interface TypeaheadController {
  handleKey(
    event: Pick<KeyboardLike, 'key' | 'shiftKey' | 'ctrlKey' | 'metaKey' | 'altKey'>,
    items: TypeaheadItem[],
  ): HTMLElement | null;
  clear(): void;
}

export interface TypeaheadOptions {
  /** How long the typed prefix stays active, in milliseconds. */
  timeout?: number;
}

/**
 * Prefix matching for menu/listbox typeahead. The controller owns the buffer
 * and timer; the component owns focus and DOM collection.
 */
export function createTypeahead(options: TypeaheadOptions = {}): TypeaheadController {
  const timeout = options.timeout ?? 500;
  let buffer = '';
  let timer: ReturnType<typeof setTimeout> | null = null;

  function resetTimer(): void {
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      buffer = '';
      timer = null;
    }, timeout);
  }

  function clear(): void {
    buffer = '';
    if (timer !== null) clearTimeout(timer);
    timer = null;
  }

  function handleKey(
    event: Pick<KeyboardLike, 'key' | 'shiftKey' | 'ctrlKey' | 'metaKey' | 'altKey'>,
    items: TypeaheadItem[],
  ): HTMLElement | null {
    // Space activates the focused item; Enter/arrows/Escape are handled elsewhere.
    if (event.key.length !== 1 || event.key === ' ') return null;
    if (event.ctrlKey || event.metaKey || event.altKey) return null;

    const character = event.key.toLocaleLowerCase();
    buffer += character;
    resetTimer();

    const enabled = items.filter((item) => !item.disabled);
    const match =
      enabled.find((item) => item.text.toLocaleLowerCase().startsWith(buffer)) ??
      enabled.find((item) => item.text.toLocaleLowerCase().startsWith(character));

    if (!match) return null;

    // A fresh single character starts a new prefix for the next keystroke.
    if (!match.text.toLocaleLowerCase().startsWith(buffer)) buffer = character;
    return match.element;
  }

  return { handleKey, clear };
}
