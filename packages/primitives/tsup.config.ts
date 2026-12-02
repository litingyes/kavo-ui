import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/button/index.ts',
    'src/checkbox/index.ts',
    'src/field/index.ts',
    'src/fieldset/index.ts',
    'src/form/index.ts',
    'src/input/index.ts',
    'src/radio-group/index.ts',
    'src/switch/index.ts',
    'src/toggle/index.ts',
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
