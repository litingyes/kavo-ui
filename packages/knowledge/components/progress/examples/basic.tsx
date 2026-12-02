import { Progress } from '@kavo-ui/react';

export function Upload() {
  return (
    <Progress.Root value={40}>
      <Progress.Label>Upload</Progress.Label>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
