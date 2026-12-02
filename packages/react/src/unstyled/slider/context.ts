import type { SliderState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface SliderContextValue {
  state: SliderState;
  labelId: string;
  hasLabel: boolean;
  setHasLabel: (value: boolean) => void;
  setValues: (values: number[]) => void;
  format?: (value: number) => string;
}

export const SliderContext = React.createContext<SliderContextValue | null>(null);

export function useSliderContext(part: string): SliderContextValue {
  const context = React.useContext(SliderContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Slider.Root>.`);
  return context;
}
