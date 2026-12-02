import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Collapsible } from './collapsible';

describe('UI Collapsible', () => {
  it('collapsible.styles: applies classes and toggles the panel state', async () => {
    render(
      <Collapsible.Root>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Panel>
          <div>Content</div>
        </Collapsible.Panel>
      </Collapsible.Root>,
    );

    const trigger = screen.getByRole('button', { name: 'Details' });
    expect(trigger).toHaveClass('kavo-collapsible-trigger');
    expect(trigger.closest('[data-kavo-collapsible]')).toHaveClass('kavo-collapsible');

    await userEvent.click(trigger);
    expect(screen.getByRole('region')).toHaveClass('kavo-collapsible-panel');
    expect(trigger.closest('[data-kavo-collapsible]')).toHaveAttribute('data-state', 'open');
  });
});
