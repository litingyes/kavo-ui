import * as React from 'react';
import { useIsomorphicLayoutEffect } from '../dom/use-isomorphic-layout-effect';
import { registerLayer, type LayerOptions } from './layer-manager';

export interface UseLayerOptions extends LayerOptions {
  active: boolean;
}

/**
 * Register an open layer with the global layer stack. Options are updated in
 * place so changing closeOnEscape does not reorder the stack.
 */
export function useLayer(options: UseLayerOptions): void {
  const { active, ...layerOptions } = options;
  const layerRef = React.useRef<LayerOptions>(layerOptions);

  useIsomorphicLayoutEffect(() => {
    layerRef.current = layerOptions;
  }, [layerOptions]);

  useIsomorphicLayoutEffect(() => {
    if (!active) return;
    return registerLayer(layerRef.current);
  }, [active]);
}
