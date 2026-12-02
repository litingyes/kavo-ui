import { describe, expect, it } from 'vitest';
import {
  getNavigationMenuIds,
  getNavigationMenuTriggerProps,
  isNavigationMenuOpen,
} from './contract';

const ids = getNavigationMenuIds('n', 'products');

describe('navigation menu contract', () => {
  it('navigation-menu.trigger: links to its content region', () => {
    const props = getNavigationMenuTriggerProps({ openValue: 'products' }, 'products', ids);
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe(ids.contentId);
    expect(props['data-value']).toBe('products');
  });

  it('navigation-menu.state: compares the open value', () => {
    expect(isNavigationMenuOpen({ openValue: 'products' }, 'products')).toBe(true);
    expect(isNavigationMenuOpen({ openValue: 'products' }, 'docs')).toBe(false);
  });
});
