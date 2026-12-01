import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  banner: { js: '#!/usr/bin/env node' },
  external: ['@kavo/knowledge'],
  tsconfig: '../../tsconfig.build.json',
});
