import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './tooltip';

function Fixture(): React.ReactElement {
  return (
    <Tooltip.Root delay={0} closeDelay={0}>
      <Tooltip.Trigger>Copy link</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>
            <Tooltip.Arrow />
            Copy the current URL
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

describe('Tooltip', () => {
  it('tooltip.hover: opens on hover and describes the trigger', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Copy link' });
    await userEvent.hover(trigger);
    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('Copy the current URL');
    expect(trigger).toHaveAttribute('aria-describedby', tooltip.id);

    await userEvent.unhover(trigger);
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  it('tooltip.focus: opens on focus and closes on blur', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Copy link' });
    trigger.focus();
    expect(await screen.findByRole('tooltip')).toBeVisible();
    trigger.blur();
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  it('tooltip.escape: closes the open tooltip', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Copy link' });
    trigger.focus();
    expect(await screen.findByRole('tooltip')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  it('tooltip.arrow: is decorative', async () => {
    render(<Fixture />);
    await userEvent.hover(screen.getByRole('button', { name: 'Copy link' }));
    await screen.findByRole('tooltip');
    expect(document.querySelector('[data-kavo-tooltip-arrow]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });
});
