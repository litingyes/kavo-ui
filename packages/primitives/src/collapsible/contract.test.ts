import { describe, expect, it } from 'vitest';
import {
  getCollapsibleIds,
  getCollapsiblePanelProps,
  getCollapsibleRootProps,
  getCollapsibleTriggerProps,
} from './contract';

describe('collapsible contract', () => {
  it('collapsible.ids: derives trigger and panel ids', () => {
    expect(getCollapsibleIds('c1')).toStrictEqual({
      triggerId: 'c1-trigger',
      panelId: 'c1-panel',
    });
  });

  it('collapsible.state: maps open and disabled', () => {
    const props = getCollapsibleRootProps({ open: true, disabled: true });
    expect(props['data-state']).toBe('open');
    expect(props['data-disabled']).toBe('');
    expect(props['data-kavo-collapsible']).toBe('');
  });

  it('collapsible.trigger: wires aria-expanded and aria-controls', () => {
    const ids = getCollapsibleIds('c1');
    const props = getCollapsibleTriggerProps({ open: false }, ids);
    expect(props.type).toBe('button');
    expect(props.id).toBe(ids.triggerId);
    expect(props['aria-expanded']).toBe('false');
    expect(props['aria-controls']).toBe(ids.panelId);
  });

  it('collapsible.panel: supports hidden and hidden=until-found', () => {
    const ids = getCollapsibleIds('c1');
    expect(getCollapsiblePanelProps({ open: true }, ids).hidden).toBeUndefined();
    expect(getCollapsiblePanelProps({ open: false }, ids, { hidden: true }).hidden).toBe(true);
    expect(
      getCollapsiblePanelProps({ open: false }, ids, {
        hidden: true,
        hiddenUntilFound: true,
      }).hidden,
    ).toBe('until-found');
  });
});
