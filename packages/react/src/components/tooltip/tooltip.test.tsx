import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './tooltip';

describe('UI Tooltip', () => {
  it('tooltip.styles: applies popup and positioner classes', async () => {
    render(
      <Tooltip.Root delay={0}>
        <Tooltip.Trigger>Copy link</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner data-testid="positioner">
            <Tooltip.Popup>Copy the current URL</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>,
    );
    await userEvent.hover(screen.getByRole('button', { name: 'Copy link' }));
    expect(await screen.findByRole('tooltip')).toHaveClass('kavo-tooltip-popup');
    expect(screen.getByTestId('positioner')).toHaveClass('kavo-tooltip-positioner');
  });
});
