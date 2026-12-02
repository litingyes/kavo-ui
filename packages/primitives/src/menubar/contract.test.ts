import { describe, expect, it } from 'vitest';
import { getMenubarRootProps } from './contract';

describe('menubar contract', () => {
  it('menubar.root: exposes the menubar role and orientation', () => {
    expect(getMenubarRootProps().role).toBe('menubar');
    expect(getMenubarRootProps('vertical')['aria-orientation']).toBe('vertical');
  });
});
