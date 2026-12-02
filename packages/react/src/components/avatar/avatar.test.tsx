import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './avatar';

describe('UI Avatar', () => {
  it('avatar.styles: applies root, image and fallback classes', () => {
    render(
      <Avatar.Root>
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar.Root>,
    );
    expect(screen.getByText('AL').closest('[data-kavo-avatar]')).toHaveClass('kavo-avatar');
    expect(screen.getByText('AL')).toHaveClass('kavo-avatar-fallback');
  });
});
