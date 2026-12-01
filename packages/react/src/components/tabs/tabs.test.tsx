import { render, screen } from '@testing-library/react';
import type * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Tabs } from './tabs';

interface FixtureProps {
  variant?: 'underline' | 'pill';
}

function Fixture({ variant = 'underline' }: FixtureProps): React.ReactElement {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List aria-label="Sections" variant={variant}>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">Overview panel</Tabs.Content>
      <Tabs.Content value="settings">Settings panel</Tabs.Content>
    </Tabs.Root>
  );
}

describe('UI Tabs', () => {
  it('tabs.styles tabs.variants: applies classes and the underline variant', () => {
    const { container } = render(<Fixture />);
    const list = screen.getByRole('tablist', { name: 'Sections' });

    expect(container.firstElementChild).toHaveClass('kavo-tabs');
    expect(list).toHaveClass('kavo-tabs-list');
    expect(list).toHaveAttribute('data-variant', 'underline');
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveClass('kavo-tabs-trigger');
    expect(screen.getByRole('tabpanel')).toHaveClass('kavo-tabs-content');
  });

  it('tabs.variants: renders the pill variant', () => {
    render(<Fixture variant="pill" />);
    expect(screen.getByRole('tablist')).toHaveAttribute('data-variant', 'pill');
  });
});
