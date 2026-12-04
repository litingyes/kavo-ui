import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: false,
  sourcemap: true,
  treeshake: true,
  external: ['zod'],
  tsconfig: '../../tsconfig.build.json',
});
