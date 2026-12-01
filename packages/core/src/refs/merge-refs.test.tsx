import { render } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { mergeRefs, useComposedRefs } from './merge-refs';

describe('mergeRefs', () => {
  it('writes to object refs and calls callback refs', () => {
    const objectRef = React.createRef<HTMLDivElement>();
    const callbackRef = vi.fn<(node: HTMLDivElement | null) => void>();
    const ref = mergeRefs(objectRef, callbackRef);

    const { unmount } = render(<div ref={ref} data-testid="target" />);
    const node = objectRef.current;
    expect(node).toBeInstanceOf(HTMLDivElement);
    expect(callbackRef).toHaveBeenCalledWith(node);

    unmount();
    expect(objectRef.current).toBeNull();
    expect(callbackRef).toHaveBeenLastCalledWith(null);
  });

  it('composes refs in a hook', () => {
    const objectRef = React.createRef<HTMLButtonElement>();
    const callbackRef = vi.fn<(node: HTMLButtonElement | null) => void>();

    function Fixture(): React.ReactElement {
      const ref = useComposedRefs(objectRef, callbackRef);
      return <button ref={ref}>Button</button>;
    }

    render(<Fixture />);
    expect(objectRef.current).toBeInstanceOf(HTMLButtonElement);
    expect(callbackRef).toHaveBeenCalled();
  });
});
