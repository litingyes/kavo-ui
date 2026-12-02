import { describe, expect, it } from 'vitest';
import {
  getAccordionHeaderProps,
  getAccordionIds,
  getAccordionItemProps,
  getAccordionPanelProps,
  getAccordionRootProps,
  getAccordionTriggerProps,
  isAccordionItemOpen,
} from './contract';

const state = { values: ['one'], orientation: 'vertical' as const };
const ids = getAccordionIds('a1', 'one');

describe('accordion contract', () => {
  it('accordion.ids: derives safe trigger and panel ids', () => {
    expect(ids).toStrictEqual({
      triggerId: 'a1-trigger-one',
      panelId: 'a1-panel-one',
    });
    expect(getAccordionIds('a1', 'a b/c').triggerId).toBe('a1-trigger-a-b-c');
  });

  it('accordion.state: marks open items and orientation', () => {
    expect(isAccordionItemOpen(state.values, 'one')).toBe(true);
    expect(isAccordionItemOpen(state.values, 'two')).toBe(false);

    const root = getAccordionRootProps(state);
    expect(root['data-kavo-accordion']).toBe('');
    expect(root['data-orientation']).toBe('vertical');

    const item = getAccordionItemProps(state, 'one');
    expect(item['data-state']).toBe('open');
  });

  it('accordion.trigger: wires aria-expanded and aria-controls', () => {
    const props = getAccordionTriggerProps(state, 'one', ids);
    expect(props.type).toBe('button');
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe(ids.panelId);
    expect(props['data-value']).toBe('one');
  });

  it('accordion.disabled: propagates root and item disabled state', () => {
    const props = getAccordionTriggerProps({ ...state, disabled: true }, 'one', ids);
    expect(props.disabled).toBe(true);
    expect(props['data-disabled']).toBe('');

    const item = getAccordionItemProps(state, 'one', true);
    expect(item['data-disabled']).toBe('');
  });

  it('accordion.panel: supports hidden and hidden=until-found', () => {
    expect(getAccordionPanelProps(state, 'one', ids).hidden).toBeUndefined();
    expect(getAccordionPanelProps({ values: [] }, 'one', ids, { hidden: true }).hidden).toBe(true);
    expect(
      getAccordionPanelProps({ values: [] }, 'one', ids, { hidden: true, hiddenUntilFound: true })
        .hidden,
    ).toBe('until-found');
  });

  it('accordion.header: marks the header wrapper', () => {
    expect(getAccordionHeaderProps()).toStrictEqual({ 'data-kavo-accordion-header': '' });
  });
});
