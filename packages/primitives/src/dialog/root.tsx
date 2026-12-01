import { useControllableState, useStableId } from '@kavo-ui/core';
import * as React from 'react';
import { DialogContext, type DialogContextValue } from './context';

export interface DialogRootProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
  closeOnEscape?: boolean;
  closeOnOutsidePress?: boolean;
  children?: React.ReactNode;
}

export function DialogRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  modal = true,
  closeOnEscape = true,
  closeOnOutsidePress = true,
  children,
}: DialogRootProps): React.ReactElement {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Dialog',
  });
  const [present, setPresent] = React.useState(open);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const baseId = useStableId();
  const [hasTitle, setHasTitle] = React.useState(false);
  const [hasDescription, setHasDescription] = React.useState(false);

  React.useEffect(() => {
    // Keep the content mounted while the exit animation runs.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (open) setPresent(true);
  }, [open]);

  const onExitComplete = React.useCallback(() => {
    setPresent(false);
  }, []);

  const context = React.useMemo<DialogContextValue>(
    () => ({
      open,
      present,
      setOpen,
      modal,
      closeOnEscape,
      closeOnOutsidePress,
      triggerRef,
      contentId: `${baseId}-content`,
      titleId: `${baseId}-title`,
      descriptionId: `${baseId}-description`,
      hasTitle,
      hasDescription,
      setHasTitle,
      setHasDescription,
      onExitComplete,
    }),
    [
      open,
      present,
      setOpen,
      modal,
      closeOnEscape,
      closeOnOutsidePress,
      baseId,
      hasTitle,
      hasDescription,
      onExitComplete,
    ],
  );

  return <DialogContext.Provider value={context}>{children}</DialogContext.Provider>;
}
