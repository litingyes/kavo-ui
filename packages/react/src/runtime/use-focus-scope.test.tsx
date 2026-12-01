import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { useFocusScope } from './use-focus-scope';

interface FixtureProps {
  active: boolean;
  useInitialRef?: boolean;
}

function Fixture({ active, useInitialRef = false }: FixtureProps): React.ReactElement {
  const nodeRef = React.useRef<HTMLDivElement>(null);
  const initialRef = React.useRef<HTMLButtonElement>(null);
  useFocusScope({
    active,
    nodeRef,
    initialFocusRef: useInitialRef ? initialRef : undefined,
  });

  return (
    <div>
      <button type="button">Trigger</button>
      {active ? (
        <div ref={nodeRef} data-testid="scope">
          <button type="button">First</button>
          {useInitialRef ? (
            <button ref={initialRef} type="button">
              Initial
            </button>
          ) : null}
          <button type="button">Last</button>
        </div>
      ) : null}
    </div>
  );
}

function EmptyFixture({ active }: { active: boolean }): React.ReactElement {
  const nodeRef = React.useRef<HTMLDivElement>(null);
  useFocusScope({ active, nodeRef });

  return (
    <div>
      <button type="button">Trigger</button>
      {active ? (
        <div ref={nodeRef} data-testid="empty-scope">
          <span>Nothing focusable</span>
        </div>
      ) : null}
    </div>
  );
}

describe('useFocusScope', () => {
  it('focuses the first focusable element when activated', () => {
    const { rerender } = render(<Fixture active={false} />);
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();

    rerender(<Fixture active />);
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
  });

  it('uses the initial focus ref when provided', () => {
    const { rerender } = render(<Fixture active={false} useInitialRef />);
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();

    rerender(<Fixture active useInitialRef />);
    expect(screen.getByRole('button', { name: 'Initial' })).toHaveFocus();
  });

  it('wraps Tab and Shift+Tab inside the scope', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Fixture active={false} />);
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();
    rerender(<Fixture active />);

    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('button', { name: 'Last' })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();

    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Last' })).toHaveFocus();
  });

  it('restores focus to the previous element when deactivated', async () => {
    const { rerender } = render(<Fixture active={false} />);
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();

    rerender(<Fixture active />);
    rerender(<Fixture active={false} />);

    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('focuses the container when it has no focusable children', () => {
    const { rerender } = render(<EmptyFixture active={false} />);
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();

    rerender(<EmptyFixture active />);
    const scope = screen.getByTestId('empty-scope');
    expect(scope).toHaveFocus();
    expect(scope).toHaveAttribute('tabindex', '-1');
  });
});
