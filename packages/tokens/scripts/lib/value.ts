export function formatCssValue(type: string, value: unknown): string {
  switch (type) {
    case 'color':
    case 'dimension':
    case 'duration':
    case 'fontWeight':
    case 'number':
      if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
      }
      throw new Error(`Expected a scalar for token type "${type}", received ${typeof value}.`);
    case 'fontFamily':
      if (typeof value === 'string') return value;
      if (Array.isArray(value) && value.every((item) => typeof item === 'string')) {
        return value.join(', ');
      }
      throw new Error(`Expected a font family string or array, received ${typeof value}.`);
    case 'cubicBezier':
      if (
        Array.isArray(value) &&
        value.length === 4 &&
        value.every((item) => typeof item === 'number')
      ) {
        return `cubic-bezier(${value.join(', ')})`;
      }
      throw new Error('Expected a cubicBezier array of four numbers.');
    case 'shadow':
      return formatShadow(value);
    default:
      if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
      }
      throw new Error(`Unsupported token type "${type}".`);
  }
}

function formatShadow(value: unknown): string {
  const shadows = Array.isArray(value) ? value : [value];
  return shadows
    .map((shadow) => {
      if (typeof shadow !== 'object' || shadow === null) {
        throw new Error('Expected a shadow object or array of shadow objects.');
      }
      const record = shadow as Record<string, unknown>;
      const { color, offsetX, offsetY, blur, spread } = record;
      for (const field of [color, offsetX, offsetY, blur, spread]) {
        if (typeof field !== 'string' && typeof field !== 'number') {
          throw new TypeError('Shadow fields must be strings or numbers.');
        }
      }
      return `${String(offsetX)} ${String(offsetY)} ${String(blur)} ${String(spread)} ${String(color)}`;
    })
    .join(', ');
}
