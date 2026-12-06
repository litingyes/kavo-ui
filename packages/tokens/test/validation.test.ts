import { describe, expect, it } from 'vitest';
import { formatCssValue } from '../scripts/lib/format';

describe('value validation', () => {
  it('rejects malformed dimensions and durations', () => {
    expect(() => formatCssValue('dimension', '2 px', 'button.height.md')).toThrow(
      /invalid dimension value/u,
    );
    expect(() => formatCssValue('duration', '120', 'motion.duration.fast')).toThrow(
      /invalid duration value/u,
    );
  });

  it('rejects malformed colors and unknown types', () => {
    expect(() => formatCssValue('color', 'not-a-color', 'color.canvas')).toThrow(
      /invalid color value/u,
    );
    expect(() => formatCssValue('gradient', 'linear-gradient(red, blue)', 'x')).toThrow(
      /unsupported type "gradient"/u,
    );
  });

  it('rejects malformed cubic bezier and shadow values', () => {
    expect(() => formatCssValue('cubicBezier', [1.2, 0, 0, 1], 'motion.easing.standard')).toThrow(
      /x control points/u,
    );
    expect(() =>
      formatCssValue('shadow', { color: '#000', offsetX: '0', offsetY: '1px', blur: '2px' }, 's'),
    ).toThrow(/invalid shadow value/u);
  });
});
