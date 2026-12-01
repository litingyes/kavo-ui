import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/button/index.ts',
    'src/field/index.ts',
    'src/input/index.ts',
    'src/tabs/index.ts',
    'src/dialog/index.ts',
  ],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  external: ['@kavo-ui/core'],
  tsconfig: '../../tsconfig.build.json',
});
