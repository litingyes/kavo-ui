import { Combobox } from '../combobox';
import * as React from 'react';

/**
 * Autocomplete is a filtered combobox. The parts, ARIA contract and styling
 * are shared with Combobox; the difference is intent, not a separate DOM tree.
 */
export const Autocomplete = Combobox;

export const AutocompleteRoot = Autocomplete.Root;
export const AutocompleteLabel = Autocomplete.Label;
export const AutocompleteInput = Autocomplete.Input;
export const AutocompleteTrigger = Autocomplete.Trigger;
export const AutocompleteClear = Autocomplete.Clear;
export const AutocompletePortal = Autocomplete.Portal;
export const AutocompletePositioner = Autocomplete.Positioner;
export const AutocompletePopup = Autocomplete.Popup;
export const AutocompleteList = Autocomplete.List;
export const AutocompleteItem = Autocomplete.Item;
export const AutocompleteEmpty = Autocomplete.Empty;
export const AutocompleteGroup = Autocomplete.Group;
export const AutocompleteGroupLabel = Autocomplete.GroupLabel;
export const AutocompleteSeparator = Autocomplete.Separator;

export type AutocompleteProps = React.ComponentProps<typeof Autocomplete.Root>;
