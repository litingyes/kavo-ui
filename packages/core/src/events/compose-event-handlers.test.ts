import { describe, expect, it, vi } from 'vitest';
import { composeEventHandlers } from './compose-event-handlers';

interface FakeEvent {
  defaultPrevented: boolean;
}

describe('composeEventHandlers', () => {
  it('runs the consumer handler before the internal handler', () => {
    const calls: string[] = [];
    const handler = composeEventHandlers<FakeEvent>(
      () => calls.push('consumer'),
      () => calls.push('internal'),
    );

    handler({ defaultPrevented: false });
    expect(calls).toEqual(['consumer', 'internal']);
  });

  it('skips the internal handler when the consumer prevents default', () => {
    const internal = vi.fn<(event: FakeEvent) => void>();
    const handler = composeEventHandlers<FakeEvent>(undefined, internal);

    handler({ defaultPrevented: true });
    expect(internal).not.toHaveBeenCalled();
  });

  it('can opt out of the default-prevented check', () => {
    const internal = vi.fn<(event: FakeEvent) => void>();
    const handler = composeEventHandlers<FakeEvent>(undefined, internal, {
      checkForDefaultPrevented: false,
    });

    handler({ defaultPrevented: true });
    expect(internal).toHaveBeenCalled();
  });

  it('tolerates missing handlers', () => {
    expect(() =>
      // oxlint-disable-next-line unicorn/no-useless-undefined -- passing no handlers is the case under test.
      composeEventHandlers<FakeEvent>(undefined, undefined)({ defaultPrevented: false }),
    ).not.toThrow();
  });
});
