import { DialogBackdrop } from './backdrop';
import { DialogClose } from './close';
import { DialogContent } from './content';
import { DialogDescription } from './description';
import { DialogPortal } from './portal';
import { DialogRoot } from './root';
import { DialogTitle } from './title';
import { DialogTrigger } from './trigger';

export { DialogContext, useDialogContext } from './context';
export type { DialogContextValue } from './context';
export { DialogRoot, type DialogRootProps } from './root';
export { DialogTrigger, type DialogTriggerProps } from './trigger';
export { DialogPortal, type DialogPortalProps } from './portal';
export { DialogBackdrop, type DialogBackdropProps } from './backdrop';
export { DialogContent, type DialogContentProps } from './content';
export { DialogTitle, type DialogTitleProps } from './title';
export { DialogDescription, type DialogDescriptionProps } from './description';
export { DialogClose, type DialogCloseProps } from './close';

export const Dialog = {
  Root: DialogRoot,
  Trigger: DialogTrigger,
  Portal: DialogPortal,
  Backdrop: DialogBackdrop,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
};
