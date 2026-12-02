export type FloatingSide = 'top' | 'bottom' | 'left' | 'right';
export type FloatingAlign = 'start' | 'center' | 'end';
export type FloatingPlacement =
  | FloatingSide
  | `${FloatingSide}-${Exclude<FloatingAlign, 'center'>}`;

export interface FloatingRect {
  x: number;
  y: number;
  width: number;
  height: number;
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface FloatingViewport {
  width: number;
  height: number;
}

export interface ComputePositionOptions {
  anchor: FloatingRect;
  floating: FloatingRect;
  viewport: FloatingViewport;
  placement?: FloatingPlacement;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
  flip?: boolean;
  shift?: boolean;
}

export interface FloatingPosition {
  x: number;
  y: number;
  side: FloatingSide;
  align: FloatingAlign;
  placement: FloatingPlacement;
}

export function parsePlacement(placement: FloatingPlacement): {
  side: FloatingSide;
  align: FloatingAlign;
} {
  const [sidePart, alignPart] = placement.split('-');
  const side: FloatingSide =
    sidePart === 'top' || sidePart === 'bottom' || sidePart === 'left' || sidePart === 'right'
      ? sidePart
      : 'bottom';
  const align: FloatingAlign = alignPart === 'start' || alignPart === 'end' ? alignPart : 'center';
  return { side, align };
}

export function getOppositeSide(side: FloatingSide): FloatingSide {
  if (side === 'top') return 'bottom';
  if (side === 'bottom') return 'top';
  if (side === 'left') return 'right';
  return 'left';
}

function getCoordinates(
  anchor: FloatingRect,
  floating: FloatingRect,
  side: FloatingSide,
  align: FloatingAlign,
  sideOffset: number,
  alignOffset: number,
): { x: number; y: number } {
  if (side === 'bottom' || side === 'top') {
    let x = anchor.left + alignOffset;
    if (align === 'center') x = anchor.left + (anchor.width - floating.width) / 2;
    else if (align === 'end') x = anchor.right - floating.width - alignOffset;
    const y =
      side === 'bottom' ? anchor.bottom + sideOffset : anchor.top - floating.height - sideOffset;
    return { x, y };
  }

  let y = anchor.top + alignOffset;
  if (align === 'center') y = anchor.top + (anchor.height - floating.height) / 2;
  else if (align === 'end') y = anchor.bottom - floating.height - alignOffset;
  const x =
    side === 'right' ? anchor.right + sideOffset : anchor.left - floating.width - sideOffset;
  return { x, y };
}

function overflows(
  coordinates: { x: number; y: number },
  floating: FloatingRect,
  viewport: FloatingViewport,
  padding: number,
): boolean {
  return (
    coordinates.x < padding ||
    coordinates.y < padding ||
    coordinates.x + floating.width > viewport.width - padding ||
    coordinates.y + floating.height > viewport.height - padding
  );
}

/**
 * Deterministic placement math. DOM rects and viewport are inputs so the
 * function is testable without a browser and shared by every floating surface.
 */
export function computePosition({
  anchor,
  floating,
  viewport,
  placement = 'bottom',
  sideOffset = 0,
  alignOffset = 0,
  collisionPadding = 0,
  flip = true,
  shift = true,
}: ComputePositionOptions): FloatingPosition {
  const parsed = parsePlacement(placement);
  let side = parsed.side;
  let coordinates = getCoordinates(anchor, floating, side, parsed.align, sideOffset, alignOffset);

  if (flip && overflows(coordinates, floating, viewport, collisionPadding)) {
    const opposite = getOppositeSide(side);
    const flipped = getCoordinates(
      anchor,
      floating,
      opposite,
      parsed.align,
      sideOffset,
      alignOffset,
    );
    if (
      overflows(coordinates, floating, viewport, collisionPadding) &&
      !overflows(flipped, floating, viewport, collisionPadding)
    ) {
      side = opposite;
      coordinates = flipped;
    }
  }

  if (shift) {
    coordinates = {
      x: Math.min(
        Math.max(coordinates.x, collisionPadding),
        Math.max(collisionPadding, viewport.width - floating.width - collisionPadding),
      ),
      y: Math.min(
        Math.max(coordinates.y, collisionPadding),
        Math.max(collisionPadding, viewport.height - floating.height - collisionPadding),
      ),
    };
  }

  return {
    x: Math.round(coordinates.x),
    y: Math.round(coordinates.y),
    side,
    align: parsed.align,
    placement: side === parsed.side ? placement : side,
  };
}

export function rectFromElement(element: Element): FloatingRect {
  const rect = element.getBoundingClientRect();
  return {
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: rect.height,
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
    left: rect.left,
  };
}
