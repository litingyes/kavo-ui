import { Button, Dialog } from '@kavo-ui/react';

export function DeleteProjectDialog(): React.ReactElement {
  return (
    <Dialog.Root closeOnOutsidePress={false}>
      <Dialog.Trigger variant="destructive">Delete project</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content role="alertdialog" size="sm">
          <Dialog.Header>
            <Dialog.Title>Delete project?</Dialog.Title>
            <Dialog.Description>
              This permanently deletes the project and all of its data.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close>Cancel</Dialog.Close>
            <Button variant="destructive">Delete project</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
