import { Button, Dialog, Field, Form, Input } from '@kavo-ui/react';
import * as React from 'react';

function requiredName(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? undefined : 'Name is required.';
}

function validEmail(value: unknown): string | undefined {
  return typeof value === 'string' && value.includes('@') ? undefined : 'Enter a valid email.';
}

export interface DialogFormExampleProps {
  defaultOpen?: boolean;
}

export function DialogFormExample({
  defaultOpen = false,
}: DialogFormExampleProps = {}): React.ReactElement {
  const [open, setOpen] = React.useState(defaultOpen);
  const [sentTo, setSentTo] = React.useState<string | null>(null);
  const nameRef = React.useRef<HTMLInputElement>(null);

  return (
    <>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger>Invite member</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Content initialFocusRef={nameRef}>
            <Dialog.Header>
              <Dialog.Title>Invite member</Dialog.Title>
              <Dialog.Description>They will receive an email invitation.</Dialog.Description>
            </Dialog.Header>
            <Form
              aria-label="Invite member"
              style={{ display: 'grid', gap: 'var(--kavo-space-4)' }}
              onFormSubmit={(values) => {
                setSentTo(typeof values.email === 'string' ? values.email : '');
                setOpen(false);
              }}
            >
              <Field.Root name="name" validate={requiredName}>
                <Field.Label>Name</Field.Label>
                <Input ref={nameRef} placeholder="Mary Jackson" />
                <Field.Error />
              </Field.Root>
              <Field.Root name="email" required validate={validEmail}>
                <Field.Label>Email</Field.Label>
                <Input type="email" placeholder="mary@example.com" />
                <Field.Error />
              </Field.Root>
              <Dialog.Footer>
                <Dialog.Close>Cancel</Dialog.Close>
                <Button type="submit">Send invite</Button>
              </Dialog.Footer>
            </Form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {sentTo ? <output>Invitation sent to {sentTo}.</output> : null}
    </>
  );
}
