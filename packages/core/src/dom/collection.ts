export interface CollectionItem {
  element: HTMLElement;
  value: string;
  disabled: boolean;
}

/**
 * Read a collection from the DOM at interaction time. This keeps dynamic
 * add/remove behavior correct without a registration-based collection kernel.
 */
export function getCollectionItems(
  container: HTMLElement | null,
  selector = '[data-kavo-collection-item]',
): CollectionItem[] {
  if (!container) return [];

  return Array.from(container.querySelectorAll<HTMLElement>(selector))
    .map((element) => ({
      element,
      value: element.getAttribute('data-value') ?? '',
      disabled:
        element.hasAttribute('data-disabled') ||
        element.hasAttribute('disabled') ||
        element.getAttribute('aria-disabled') === 'true',
    }))
    .filter((item) => item.value !== '');
}
