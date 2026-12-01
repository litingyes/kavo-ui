import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts', 'src/unstyled/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  external: ['react', 'react-dom', '@kavo-ui/core', '@kavo-ui/primitives'],
  tsconfig: '../../tsconfig.build.json',
});
