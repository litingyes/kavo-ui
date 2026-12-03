import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Combobox } from './combobox';

describe('UI Combobox', () => {
  it('combobox.styles: applies input, popup and item classes', async () => {
    render(
      <Combobox.Root>
        <Combobox.Label>Assignee</Combobox.Label>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner data-testid="positioner">
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Item value="ada">Ada</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>,
    );
    await userEvent.type(screen.getByRole('combobox', { name: 'Assignee' }), 'a');
    expect(screen.getByRole('combobox')).toHaveClass('kavo-combobox-input');
    expect(screen.getByRole('listbox')).toHaveClass('kavo-combobox-list');
    expect(document.querySelector('.kavo-combobox-popup')).not.toBeNull();
    expect(screen.getByRole('option')).toHaveClass('kavo-combobox-item');
    expect(screen.getByTestId('positioner')).toHaveClass('kavo-combobox-positioner');
  });
});
