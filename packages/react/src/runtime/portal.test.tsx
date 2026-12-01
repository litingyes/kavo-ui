import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { getPortalRoot, PORTAL_ROOT_ATTRIBUTE, __resetPortalRootForTests } from '@kavo-ui/core';
import { Portal } from './portal';

afterEach(() => {
  __resetPortalRootForTests();
});

describe('Portal', () => {
  it('renders into a shared portal root', () => {
    render(
      <Portal>
        <div data-testid="content">Content</div>
      </Portal>,
    );

    const content = screen.getByTestId('content');
    expect(content.closest(`[${PORTAL_ROOT_ATTRIBUTE}]`)).not.toBeNull();
    expect(getPortalRoot()).toBe(content.closest(`[${PORTAL_ROOT_ATTRIBUTE}]`));
  });

  it('supports a custom container', () => {
    const container = document.createElement('div');
    document.body.append(container);

    render(
      <Portal container={container}>
        <span data-testid="custom">Custom</span>
      </Portal>,
    );

    expect(container).toContainElement(screen.getByTestId('custom'));
  });

  it('returns the same portal root for repeated calls', () => {
    expect(getPortalRoot()).toBe(getPortalRoot());
  });

  it('renders nothing on the server', () => {
    const html = renderToString(
      <Portal>
        <span>Server</span>
      </Portal>,
    );
    expect(html).toBe('');
  });
});
