import * as React from 'react';
import {
  computePosition,
  type FloatingAlign,
  type FloatingPlacement,
  type FloatingSide,
} from '@kavo-ui/core';
import { useIsomorphicLayoutEffect } from './use-isomorphic-layout-effect';

export interface UsePositionOptions {
  open: boolean;
  anchorRef: React.RefObject<HTMLElement | null>;
  positionerRef: React.RefObject<HTMLElement | null>;
  placement?: FloatingPlacement;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
  flip?: boolean;
  shift?: boolean;
}

export interface PositionState {
  x: number;
  y: number;
  side: FloatingSide;
  align: FloatingAlign;
  placement: FloatingPlacement;
  positioned: boolean;
}

const INITIAL: PositionState = {
  x: 0,
  y: 0,
  side: 'bottom',
  align: 'center',
  placement: 'bottom',
  positioned: false,
};

/** React binding for the deterministic floating position kernel. */
export function usePosition({
  open,
  anchorRef,
  positionerRef,
  placement = 'bottom',
  sideOffset = 4,
  alignOffset = 0,
  collisionPadding = 8,
  flip = true,
  shift = true,
}: UsePositionOptions): PositionState {
  const [position, setPosition] = React.useState<PositionState>(INITIAL);

  useIsomorphicLayoutEffect(() => {
    if (!open) return;
    const anchor = anchorRef.current;
    const positioner = positionerRef.current;
    if (!anchor || !positioner) return;

    const update = () => {
      const anchorRect = anchor.getBoundingClientRect();
      const floatingRect = positioner.getBoundingClientRect();
      const viewport = {
        width: document.documentElement.clientWidth,
        height: document.documentElement.clientHeight,
      };
      const next = computePosition({
        anchor: anchorRect,
        floating: floatingRect,
        viewport,
        placement,
        sideOffset,
        alignOffset,
        collisionPadding,
        flip,
        shift,
      });
      setPosition({ ...next, positioned: true });
    };

    update();
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => update());
    observer?.observe(anchor);
    observer?.observe(positioner);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [
    open,
    anchorRef,
    positionerRef,
    placement,
    sideOffset,
    alignOffset,
    collisionPadding,
    flip,
    shift,
  ]);

  return position;
}
