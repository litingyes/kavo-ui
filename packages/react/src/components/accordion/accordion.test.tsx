import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Accordion } from './accordion';

describe('UI Accordion', () => {
  it('accordion.styles: applies classes and data-state', async () => {
    render(
      <Accordion.Root>
        <Accordion.Item value="one">
          <Accordion.Header>
            <Accordion.Trigger>One</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>
            <div>Content</div>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );

    const trigger = screen.getByRole('button', { name: 'One' });
    expect(trigger.closest('[data-kavo-accordion]')).toHaveClass('kavo-accordion');
    expect(trigger.closest('[data-kavo-accordion-item]')).toHaveAttribute('data-state', 'closed');
    expect(trigger).toHaveClass('kavo-accordion-trigger');

    await userEvent.click(trigger);
    expect(trigger.closest('[data-kavo-accordion-item]')).toHaveAttribute('data-state', 'open');
    expect(screen.getByRole('region')).toHaveClass('kavo-accordion-panel');
  });
});
