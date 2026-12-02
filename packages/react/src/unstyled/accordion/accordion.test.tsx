import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Accordion } from './accordion';

function Fixture({
  multiple = false,
  defaultValue,
  disabled,
  keepMounted,
  onValueChange,
}: {
  multiple?: boolean;
  defaultValue?: string | string[];
  disabled?: boolean;
  keepMounted?: boolean;
  onValueChange?: (value: string | string[]) => void;
}): React.ReactElement {
  return (
    <Accordion.Root
      multiple={multiple}
      defaultValue={defaultValue}
      disabled={disabled}
      keepMounted={keepMounted}
      onValueChange={onValueChange}
    >
      <Accordion.Item value="one">
        <Accordion.Header>
          <Accordion.Trigger>One</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <div>One content</div>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="two">
        <Accordion.Header>
          <Accordion.Trigger>Two</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <div>Two content</div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}

function Controlled({ value }: { value: string }): React.ReactElement {
  return (
    <Accordion.Root value={value}>
      <Accordion.Item value="one">
        <Accordion.Header>
          <Accordion.Trigger>One</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>One content</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="two">
        <Accordion.Header>
          <Accordion.Trigger>Two</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Two content</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}

describe('Accordion', () => {
  it('accordion.aria: wires triggers and panels', () => {
    render(<Fixture defaultValue="one" />);
    const one = screen.getByRole('button', { name: 'One' });
    const two = screen.getByRole('button', { name: 'Two' });

    expect(one).toHaveAttribute('aria-expanded', 'true');
    expect(two).toHaveAttribute('aria-expanded', 'false');
    expect(one).toHaveAttribute('aria-controls');

    const panel = screen.getByRole('region');
    expect(panel).toHaveAttribute('aria-labelledby', one.id);
    expect(screen.getByText('One content')).toBeVisible();
  });

  it('accordion.single: opens one item at a time', async () => {
    const onValueChange = vi.fn<(value: string | string[]) => void>();
    render(<Fixture onValueChange={onValueChange} />);
    const one = screen.getByRole('button', { name: 'One' });
    const two = screen.getByRole('button', { name: 'Two' });

    await userEvent.click(one);
    expect(one).toHaveAttribute('aria-expanded', 'true');
    expect(onValueChange).toHaveBeenLastCalledWith('one');

    await userEvent.click(two);
    expect(one).toHaveAttribute('aria-expanded', 'false');
    expect(two).toHaveAttribute('aria-expanded', 'true');
  });

  it('accordion.multiple: opens more than one item', async () => {
    render(<Fixture multiple />);
    const one = screen.getByRole('button', { name: 'One' });
    const two = screen.getByRole('button', { name: 'Two' });

    await userEvent.click(one);
    await userEvent.click(two);
    expect(one).toHaveAttribute('aria-expanded', 'true');
    expect(two).toHaveAttribute('aria-expanded', 'true');
  });

  it('accordion.keyboard: arrow keys move focus between headers', async () => {
    render(<Fixture />);
    const one = screen.getByRole('button', { name: 'One' });
    const two = screen.getByRole('button', { name: 'Two' });

    one.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(two).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(one).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(two).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    expect(two).toHaveAttribute('aria-expanded', 'true');
  });

  it('accordion.disabled: does not open', async () => {
    render(<Fixture disabled />);
    const one = screen.getByRole('button', { name: 'One' });
    expect(one).toBeDisabled();
    await userEvent.click(one);
    expect(one).toHaveAttribute('aria-expanded', 'false');
  });

  it('accordion.keep-mounted: keeps closed panels in the DOM', () => {
    render(<Fixture keepMounted />);
    const panels = screen.getAllByRole('region', { hidden: true });
    expect(panels).toHaveLength(2);
    expect(panels[0]).toHaveAttribute('hidden');
    expect(screen.getByText('One content')).toBeInTheDocument();
  });

  it('accordion.controlled: follows value', () => {
    const { rerender } = render(<Controlled value="one" />);
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'false');

    rerender(<Controlled value="two" />);
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'true');
  });
});
