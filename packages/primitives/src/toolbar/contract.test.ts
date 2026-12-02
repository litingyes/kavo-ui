import { describe, expect, it } from 'vitest';
import {
  getToolbarButtonProps,
  getToolbarGroupProps,
  getToolbarInputProps,
  getToolbarLinkProps,
  getToolbarRootProps,
  getToolbarSeparatorProps,
  isToolbarInputNavigationKey,
} from './contract';

describe('toolbar contract', () => {
  it('toolbar.root: exposes the toolbar role and orientation', () => {
    const props = getToolbarRootProps();
    expect(props.role).toBe('toolbar');
    expect(props['data-orientation']).toBe('horizontal');
    expect(props['aria-orientation']).toBeUndefined();
    expect(getToolbarRootProps({ orientation: 'vertical' })['aria-orientation']).toBe('vertical');
  });

  it('toolbar.button: supports pressed and disabled states', () => {
    const pressed = getToolbarButtonProps({}, { value: 'bold', pressed: true });
    expect(pressed.type).toBe('button');
    expect(pressed['aria-pressed']).toBe('true');
    expect(pressed['data-state']).toBe('on');

    const disabled = getToolbarButtonProps({ disabled: true }, { value: 'bold' });
    expect(disabled.disabled).toBe(true);
    expect(disabled['data-disabled']).toBe('');
  });

  it('toolbar.link: uses aria-disabled instead of disabled', () => {
    const props = getToolbarLinkProps({}, { value: 'docs', disabled: true });
    expect(props['aria-disabled']).toBe('true');
    expect(props.tabIndex).toBe(-1);
  });

  it('toolbar.group and separator: expose roles', () => {
    expect(getToolbarGroupProps().role).toBe('group');
    expect(getToolbarSeparatorProps()['aria-orientation']).toBe('vertical');
    expect(getToolbarSeparatorProps({ orientation: 'vertical' })['aria-orientation']).toBe(
      'horizontal',
    );
  });

  it('toolbar.input: keeps arrow keys for editing', () => {
    expect(getToolbarInputProps()['data-kavo-toolbar-input']).toBe('');
    expect(isToolbarInputNavigationKey('ArrowLeft')).toBe(true);
    expect(isToolbarInputNavigationKey('Home')).toBe(true);
    expect(isToolbarInputNavigationKey('a')).toBe(false);
  });
});
