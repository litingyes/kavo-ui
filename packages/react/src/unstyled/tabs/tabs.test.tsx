import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Tabs } from './index';
import type { TabsActivationMode, TabsDirection, TabsOrientation } from './context';

interface FixtureProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  activationMode?: TabsActivationMode;
  orientation?: TabsOrientation;
  dir?: TabsDirection;
  disabledSettings?: boolean;
}

function Fixture({
  defaultValue = 'overview',
  value,
  onValueChange,
  activationMode = 'automatic',
  orientation = 'horizontal',
  dir = 'ltr',
  disabledSettings = false,
}: FixtureProps): React.ReactElement {
  return (
    <Tabs.Root
      defaultValue={value === undefined ? defaultValue : undefined}
      value={value}
      onValueChange={onValueChange}
      activationMode={activationMode}
      orientation={orientation}
      dir={dir}
    >
      <Tabs.List aria-label="Sections">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings" disabled={disabledSettings}>
          Settings
        </Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">Overview panel</Tabs.Content>
      <Tabs.Content value="settings">Settings panel</Tabs.Content>
      <Tabs.Content value="billing">Billing panel</Tabs.Content>
    </Tabs.Root>
  );
}

function ControlledTabs(): React.ReactElement {
  const [value, setValue] = React.useState('overview');

  return <Fixture value={value} onValueChange={setValue} />;
}

describe('Tabs', () => {
  it('tabs.roles tabs.selection: renders the APG roles and wires tabs to panels', () => {
    render(<Fixture />);
    const tablist = screen.getByRole('tablist', { name: 'Sections' });
    const tabs = screen.getAllByRole('tab');
    const selected = screen.getByRole('tab', { name: 'Overview' });
    const panel = screen.getByRole('tabpanel');

    expect(tablist).toHaveAttribute('aria-orientation', 'horizontal');
    expect(tabs).toHaveLength(3);
    expect(selected).toHaveAttribute('aria-selected', 'true');
    expect(selected).toHaveAttribute('tabindex', '0');
    expect(selected.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', selected.id);
  });

  it('tabs.selection: changes selection on click and hides inactive panels', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn<(value: string) => void>();
    render(<Fixture onValueChange={onValueChange} />);

    await user.click(screen.getByRole('tab', { name: 'Billing' }));
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Billing panel');
    expect(onValueChange).toHaveBeenCalledWith('billing');
  });

  it('tabs.keyboard-navigation tabs.disabled-skip: skips disabled tabs on click and arrow keys', async () => {
    const user = userEvent.setup();
    render(<Fixture disabledSettings />);

    await user.click(screen.getByRole('tab', { name: 'Settings' }));
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');

    screen.getByRole('tab', { name: 'Overview' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
  });

  it('tabs.keyboard-navigation: supports Home and End', async () => {
    const user = userEvent.setup();
    render(<Fixture />);

    screen.getByRole('tab', { name: 'Overview' }).focus();
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveFocus();

    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveFocus();
  });

  it('tabs.manual-activation: moves focus without selecting in manual activation mode', async () => {
    const user = userEvent.setup();
    render(<Fixture activationMode="manual" />);

    screen.getByRole('tab', { name: 'Overview' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Settings' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Enter}');
    expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute('aria-selected', 'true');
  });

  it('tabs.orientation: supports vertical orientation', async () => {
    const user = userEvent.setup();
    render(<Fixture orientation="vertical" />);

    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
    screen.getByRole('tab', { name: 'Overview' }).focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('tab', { name: 'Settings' })).toHaveFocus();
  });

  it('tabs.rtl: reverses horizontal arrows in RTL', async () => {
    const user = userEvent.setup();
    render(<Fixture dir="rtl" />);

    screen.getByRole('tab', { name: 'Overview' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveFocus();
  });

  it('tabs.controlled: supports controlled values', async () => {
    const user = userEvent.setup();

    render(<ControlledTabs />);
    await user.click(screen.getByRole('tab', { name: 'Billing' }));
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
  });

  it('tabs.first-tab-selection: selects the first enabled tab when uncontrolled without a default', async () => {
    render(
      <Tabs.Root>
        <Tabs.List aria-label="Sections">
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview">Overview panel</Tabs.Content>
        <Tabs.Content value="settings">Settings panel</Tabs.Content>
      </Tabs.Root>,
    );

    await waitFor(() => {
      expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
        'aria-selected',
        'true',
      );
    });
  });

  it('tabs.indicator: renders a decorative indicator and tracks activation direction', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Tabs.Root defaultValue="overview">
        <Tabs.List aria-label="Sections">
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Content value="overview">Overview panel</Tabs.Content>
        <Tabs.Content value="settings">Settings panel</Tabs.Content>
      </Tabs.Root>,
    );
    const indicator = container.querySelector('[data-kavo-tabs-indicator]');
    expect(indicator).toHaveAttribute('aria-hidden', 'true');

    await user.click(screen.getByRole('tab', { name: 'Settings' }));
    expect(container.querySelector('[data-kavo-tabs]')).toHaveAttribute(
      'data-activation-direction',
      'forward',
    );

    await user.click(screen.getByRole('tab', { name: 'Overview' }));
    expect(container.querySelector('[data-kavo-tabs]')).toHaveAttribute(
      'data-activation-direction',
      'backward',
    );
  });

  it('tabs.keep-mounted: keeps inactive panels in the DOM', () => {
    render(
      <Tabs.Root defaultValue="overview">
        <Tabs.List aria-label="Sections">
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview">Overview panel</Tabs.Content>
        <Tabs.Content value="settings" keepMounted>
          Settings panel
        </Tabs.Content>
      </Tabs.Root>,
    );

    expect(screen.getByText('Settings panel')).toBeInTheDocument();
    expect(screen.getByText('Settings panel')).not.toBeVisible();
  });
});
