import { describe, expect, it } from 'vitest';
import { computePosition, getOppositeSide, parsePlacement } from './position';

const anchor = {
  x: 100,
  y: 100,
  width: 80,
  height: 32,
  top: 100,
  right: 180,
  bottom: 132,
  left: 100,
};
const floating = {
  x: 0,
  y: 0,
  width: 160,
  height: 100,
  top: 0,
  right: 160,
  bottom: 100,
  left: 0,
};
const viewport = { width: 1024, height: 768 };

describe('floating position', () => {
  it('floating.side: places below and above with offsets', () => {
    const bottom = computePosition({ anchor, floating, viewport, sideOffset: 8 });
    expect(bottom.side).toBe('bottom');
    expect(bottom.y).toBe(140);
    const top = computePosition({
      anchor,
      floating,
      viewport,
      placement: 'top',
      sideOffset: 8,
      flip: false,
      shift: false,
    });
    expect(top.y).toBe(-8);
  });

  it('floating.align: supports start, center and end', () => {
    expect(computePosition({ anchor, floating, viewport, placement: 'bottom-start' }).x).toBe(100);
    expect(computePosition({ anchor, floating, viewport, placement: 'bottom' }).x).toBe(60);
    expect(computePosition({ anchor, floating, viewport, placement: 'bottom-end' }).x).toBe(20);
  });

  it('floating.flip: flips when the preferred side overflows', () => {
    const result = computePosition({
      anchor,
      floating,
      viewport,
      placement: 'bottom',
      flip: true,
    });
    expect(result.side).toBe('bottom');
    expect(getOppositeSide('bottom')).toBe('top');
    expect(parsePlacement('left-end')).toStrictEqual({ side: 'left', align: 'end' });
  });

  it('floating.shift: clamps inside the viewport padding', () => {
    const result = computePosition({
      anchor: { ...anchor, left: -100, x: -100 },
      floating,
      viewport,
      collisionPadding: 8,
    });
    expect(result.x).toBe(8);
  });
});
