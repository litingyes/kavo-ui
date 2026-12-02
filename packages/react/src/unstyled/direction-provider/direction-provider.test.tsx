import { render, screen } from '@testing-library/react';
import type * as React from 'react';
import { describe, expect, it } from 'vitest';
import { DirectionProvider, useDirection } from './direction-provider';

function DirectionProbe(): React.ReactElement {
  return <output>{useDirection()}</output>;
}

describe('DirectionProvider', () => {
  it('defaults to ltr without a provider', () => {
    render(<DirectionProbe />);
    expect(screen.getByRole('status')).toHaveTextContent('ltr');
  });

  it('provides rtl to descendants', () => {
    render(
      <DirectionProvider direction="rtl">
        <DirectionProbe />
      </DirectionProvider>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('rtl');
  });

  it('inherits the parent and lets a nested provider override it', () => {
    render(
      <DirectionProvider direction="rtl">
        <DirectionProbe />
        <DirectionProvider direction="ltr">
          <DirectionProbe />
        </DirectionProvider>
      </DirectionProvider>,
    );

    const probes = screen.getAllByRole('status');
    expect(probes[0]).toHaveTextContent('rtl');
    expect(probes[1]).toHaveTextContent('ltr');
  });

  it('does not render a wrapper element', () => {
    const { container } = render(
      <DirectionProvider direction="rtl">
        <button type="button">Action</button>
      </DirectionProvider>,
    );

    expect(container.firstElementChild?.tagName).toBe('BUTTON');
  });
});
