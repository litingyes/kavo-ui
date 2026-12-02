import { Toast, useToast } from '@kavo-ui/react';

function Demo() {
  const { toast } = useToast();
  return <button onClick={() => toast({ title: 'Saved' })}>Save</button>;
}

export function App() {
  return (
    <Toast.Provider>
      <Demo />
      <Toast.Viewport />
    </Toast.Provider>
  );
}
