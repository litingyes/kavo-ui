import type { SelectIds, SelectState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface SelectContextValue {
  state: SelectState;
  ids: SelectIds;
  setOpen: (open: boolean) => void;
  setValue: (value: string | null) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  popupRef: React.RefObject<HTMLDivElement | null>;
  registerLabel: (value: string, label: string) => void;
  getLabel: (value: string | null) => string | undefined;
  labelVersion: number;
}

export const SelectContext = React.createContext<SelectContextValue | null>(null);

export function useSelectContext(part: string): SelectContextValue {
  const context = React.useContext(SelectContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Select.Root>.`);
  return context;
}
