import type { ComboboxIds, ComboboxState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface ComboboxContextValue {
  state: ComboboxState;
  ids: ComboboxIds;
  text: string;
  setText: (text: string) => void;
  filter: string;
  setFilter: (filter: string) => void;
  activeId: string | undefined;
  setActiveId: (id: string | undefined) => void;
  setOpen: (open: boolean) => void;
  selectValue: (value: string | null, label: string) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  popupRef: React.RefObject<HTMLDivElement | null>;
  hasLabel: boolean;
  setHasLabel: (value: boolean) => void;
}

export const ComboboxContext = React.createContext<ComboboxContextValue | null>(null);

export function useComboboxContext(part: string): ComboboxContextValue {
  const context = React.useContext(ComboboxContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Combobox.Root>.`);
  return context;
}
