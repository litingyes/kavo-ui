import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PreviewCard } from './preview-card';

describe('UI PreviewCard', () => {
  it('preview-card.styles: applies popup and positioner classes', async () => {
    render(
      <PreviewCard.Root delay={0}>
        <PreviewCard.Trigger>Ada</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner">
            <PreviewCard.Popup aria-label="Ada">Profile</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>,
    );
    await userEvent.hover(screen.getByRole('button', { name: 'Ada' }));
    expect(await screen.findByRole('dialog')).toHaveClass('kavo-preview-card-popup');
    expect(screen.getByTestId('positioner')).toHaveClass('kavo-preview-card-positioner');
  });
});
