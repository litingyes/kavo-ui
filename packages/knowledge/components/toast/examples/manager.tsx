import { Toast, useToast } from '@kavo-ui/react';

function Demo() {
  const { toast, update, promise } = useToast();

  return (
    <div>
      <button type="button" onClick={() => toast({ id: 'save', title: 'Saving…', duration: 0 })}>
        Start save
      </button>
      <button type="button" onClick={() => update('save', { title: 'Saved', duration: 5000 })}>
        Finish save
      </button>
      <button
        type="button"
        onClick={() => {
          void promise(
            fetch('/api/save').then(() => 'Ada'),
            {
              loading: 'Saving…',
              success: (name) => `Saved ${name}`,
              error: 'Save failed',
            },
          );
        }}
      >
        Save with promise
      </button>
    </div>
  );
}

export function App() {
  return (
    <Toast.Provider>
      <Demo />
      <Toast.Viewport />
    </Toast.Provider>
  );
}
