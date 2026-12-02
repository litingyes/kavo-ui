import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Collapsible } from './collapsible';

function Fixture(props: {
  defaultOpen?: boolean;
  disabled?: boolean;
  keepMounted?: boolean;
  hiddenUntilFound?: boolean;
  onOpenChange?: (open: boolean) => void;
}): React.ReactElement {
  return (
    <Collapsible.Root {...props}>
      <Collapsible.Trigger>Details</Collapsible.Trigger>
      <Collapsible.Panel>
        <div>Details content</div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

describe('Collapsible', () => {
  it('collapsible.trigger: wires aria-expanded and aria-controls', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Details' });

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('aria-controls');
    expect(screen.queryByText('Details content')).not.toBeInTheDocument();

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const region = screen.getByRole('region');
    expect(region).toHaveAttribute('aria-labelledby', trigger.id);
    expect(screen.getByText('Details content')).toBeVisible();
  });

  it('collapsible.keyboard: Enter and Space activate the trigger', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Details' });

    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard(' ');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('collapsible.disabled: does not toggle', async () => {
    render(<Fixture disabled />);
    const trigger = screen.getByRole('button', { name: 'Details' });

    expect(trigger).toBeDisabled();
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('collapsible.keep-mounted: keeps the closed panel in the DOM', () => {
    render(<Fixture keepMounted />);
    const panel = screen.getByRole('region', { hidden: true });
    expect(panel).toHaveAttribute('hidden');
    expect(screen.getByText('Details content')).toBeInTheDocument();
  });

  it('collapsible.hidden-until-found: uses the until-found hidden value', () => {
    render(<Fixture hiddenUntilFound />);
    expect(screen.getByRole('region', { hidden: true })).toHaveAttribute('hidden', 'until-found');
  });

  it('collapsible.controlled: follows the open prop', async () => {
    const onOpenChange = vi.fn<(open: boolean) => void>();
    const { rerender } = render(
      <Collapsible.Root open={false} onOpenChange={onOpenChange}>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Panel>
          <div>Details content</div>
        </Collapsible.Panel>
      </Collapsible.Root>,
    );
    const trigger = screen.getByRole('button', { name: 'Details' });

    await userEvent.click(trigger);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    rerender(
      <Collapsible.Root open onOpenChange={onOpenChange}>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Panel>
          <div>Details content</div>
        </Collapsible.Panel>
      </Collapsible.Root>,
    );
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
  });
});
