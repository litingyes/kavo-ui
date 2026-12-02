import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PreviewCard } from './preview-card';

function Fixture(): React.ReactElement {
  return (
    <PreviewCard.Root delay={0} closeDelay={0}>
      <PreviewCard.Trigger>Ada Lovelace</PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner data-testid="positioner">
          <PreviewCard.Popup>
            <PreviewCard.Arrow />
            <PreviewCard.Title>Ada Lovelace</PreviewCard.Title>
            <PreviewCard.Description>Mathematician and writer.</PreviewCard.Description>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}

describe('PreviewCard', () => {
  it('preview-card.hover: opens on hover with a named dialog', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Ada Lovelace' });
    await userEvent.hover(trigger);
    const popup = await screen.findByRole('dialog', { name: 'Ada Lovelace' });
    expect(popup).toHaveAccessibleDescription('Mathematician and writer.');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls', popup.id);
  });

  it('preview-card.leave: closes after the close delay', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Ada Lovelace' });
    await userEvent.hover(trigger);
    await screen.findByRole('dialog');
    await userEvent.unhover(trigger);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('preview-card.focus: opens on focus and closes on Escape', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Ada Lovelace' });
    trigger.focus();
    const popup = await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(popup).not.toBeInTheDocument());
  });

  it('preview-card.positioner: exposes positioned data', async () => {
    render(<Fixture />);
    await userEvent.hover(screen.getByRole('button', { name: 'Ada Lovelace' }));
    await screen.findByRole('dialog');
    expect(screen.getByTestId('positioner')).toHaveAttribute('data-kavo-preview-card-positioner');
  });

  it('preview-card.controlled: follows the open prop', () => {
    const onOpenChange = vi.fn<(open: boolean) => void>();
    const { rerender } = render(
      <PreviewCard.Root open={false} onOpenChange={onOpenChange}>
        <PreviewCard.Trigger>Ada</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup aria-label="Ada">Profile</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    rerender(
      <PreviewCard.Root open onOpenChange={onOpenChange}>
        <PreviewCard.Trigger>Ada</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup aria-label="Ada">Profile</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>,
    );
    expect(screen.getByRole('dialog', { name: 'Ada' })).toBeVisible();
  });
});
