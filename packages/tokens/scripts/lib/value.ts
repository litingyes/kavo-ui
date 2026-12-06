import { parse } from 'culori';

const dimensionPattern =
  /^(?:0|-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|ex|ch|vw|vh|vmin|vmax|svw|svh|lvw|lvh|dvw|dvh|%|pt|pc|in|cm|mm|q))$/iu;
const durationPattern = /^\d+(?:\.\d+)?(?:ms|s)$/u;
const fontWeights = new Set(['normal', 'bold', 'bolder', 'lighter']);

function invalid(path: string, type: string, value: unknown, expectation: string): Error {
  return new Error(
    `Token "${path}" has an invalid ${type} value ${JSON.stringify(value)}: ${expectation}.`,
  );
}

function scalar(value: unknown, path: string, type: string): string {
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  throw invalid(path, type, value, 'expected a string or number');
}

export function formatCssValue(type: string, value: unknown, path = 'token'): string {
  switch (type) {
    case 'color': {
      if (typeof value !== 'string' || !parse(value)) {
        throw invalid(path, type, value, 'expected a CSS color');
      }
      return value;
    }
    case 'dimension': {
      const text = scalar(value, path, type);
      if (!dimensionPattern.test(text)) {
        throw invalid(path, type, value, 'expected a length with a CSS unit or 0');
      }
      return text;
    }
    case 'duration': {
      const text = scalar(value, path, type);
      if (!durationPattern.test(text)) {
        throw invalid(path, type, value, 'expected a duration such as 120ms or 1.4s');
      }
      return text;
    }
    case 'fontWeight': {
      const validNumber =
        (typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 1000) ||
        (typeof value === 'string' && fontWeights.has(value));
      if (!validNumber) {
        throw invalid(path, type, value, 'expected an integer from 1 to 1000 or a weight keyword');
      }
      return String(value);
    }
    case 'number': {
      const validNumber =
        (typeof value === 'number' && Number.isFinite(value)) ||
        (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value)));
      if (!validNumber) {
        throw invalid(path, type, value, 'expected a finite number');
      }
      return String(value);
    }
    case 'fontFamily': {
      if (typeof value === 'string' && value.trim() !== '') return value;
      if (
        Array.isArray(value) &&
        value.length > 0 &&
        value.every((item) => typeof item === 'string')
      ) {
        return value.join(', ');
      }
      throw invalid(path, type, value, 'expected a font family string or array');
    }
    case 'cubicBezier': {
      if (
        !Array.isArray(value) ||
        value.length !== 4 ||
        !value.every((item) => typeof item === 'number')
      ) {
        throw invalid(path, type, value, 'expected four numbers');
      }
      const [x1, , x2] = value as [number, number, number, number];
      if (x1 < 0 || x1 > 1 || x2 < 0 || x2 > 1) {
        throw invalid(path, type, value, 'expected x control points between 0 and 1');
      }
      return `cubic-bezier(${value.join(', ')})`;
    }
    case 'shadow':
      return formatShadow(value, path);
    default:
      if (typeof value === 'string' || typeof value === 'number') {
        throw new TypeError(
          `Token "${path}" uses unsupported type "${type}"; expected one of color, dimension, duration, fontFamily, fontWeight, number, cubicBezier, shadow.`,
        );
      }
      throw new Error(`Token "${path}" uses unsupported type "${type}".`);
  }
}

function formatShadow(value: unknown, path: string): string {
  const shadows = Array.isArray(value) ? value : [value];
  return shadows
    .map((shadow) => {
      if (typeof shadow !== 'object' || shadow === null) {
        throw invalid(path, 'shadow', value, 'expected a shadow object or array of shadow objects');
      }
      const record = shadow as Record<string, unknown>;
      const { color, offsetX, offsetY, blur, spread } = record;
      for (const field of [color, offsetX, offsetY, blur, spread]) {
        if (typeof field !== 'string' && typeof field !== 'number') {
          throw invalid(path, 'shadow', value, 'shadow fields must be strings or numbers');
        }
      }
      return `${String(offsetX)} ${String(offsetY)} ${String(blur)} ${String(spread)} ${String(color)}`;
    })
    .join(', ');
}
