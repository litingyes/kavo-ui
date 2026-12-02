import { Accordion } from '@kavo-ui/react';

export function Faq() {
  return (
    <Accordion.Root defaultValue="one">
      <Accordion.Item value="one">
        <Accordion.Header>
          <Accordion.Trigger>What is Kavo?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>An agent-native UI system.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
