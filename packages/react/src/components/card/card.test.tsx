import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './card';

describe('UI Card', () => {
  it('card.heading: renders the requested heading level', () => {
    render(
      <Card.Root>
        <Card.Header>
          <Card.Title level={2}>Project Atlas</Card.Title>
          <Card.Description>Updated recently.</Card.Description>
        </Card.Header>
      </Card.Root>,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Project Atlas' })).toBeVisible();
    expect(screen.getByText('Updated recently.').tagName).toBe('P');
  });

  it('card.parts: renders every styled part hook', () => {
    const { container } = render(
      <Card.Root>
        <Card.Media>
          <img alt="Project cover" src="cover.svg" />
        </Card.Media>
        <Card.Header>
          <Card.Title>Project Atlas</Card.Title>
        </Card.Header>
        <Card.Content>Content</Card.Content>
        <Card.Footer>Footer</Card.Footer>
      </Card.Root>,
    );

    const root = container.firstElementChild;
    expect(root).toHaveClass('kavo-card');
    expect(root).toHaveAttribute('data-kavo-card');
    expect(container.querySelector('[data-kavo-card-media]')).toHaveClass('kavo-card-media');
    expect(container.querySelector('[data-kavo-card-header]')).toHaveClass('kavo-card-header');
    expect(container.querySelector('[data-kavo-card-title]')).toHaveClass('kavo-card-title');
    expect(container.querySelector('[data-kavo-card-content]')).toHaveClass('kavo-card-content');
    expect(container.querySelector('[data-kavo-card-footer]')).toHaveClass('kavo-card-footer');
  });

  it('card.variants: forwards variant and padding as data attributes', () => {
    const { container, rerender } = render(
      <Card.Root variant="elevated" padding="lg">
        <Card.Content>Body</Card.Content>
      </Card.Root>,
    );

    const root = container.firstElementChild;
    expect(root).toHaveAttribute('data-variant', 'elevated');
    expect(root).toHaveAttribute('data-padding', 'lg');

    rerender(
      <Card.Root padding="none">
        <Card.Content>Body</Card.Content>
      </Card.Root>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'outline');
    expect(container.firstElementChild).toHaveAttribute('data-padding', 'none');
  });
});
