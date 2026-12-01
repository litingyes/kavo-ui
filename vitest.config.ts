import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['packages/core/src/**/*.test.{ts,tsx}'],
          environment: 'jsdom',
          setupFiles: ['./vitest.setup.ts'],
          environmentOptions: { jsdom: { url: 'http://localhost/' } },
        },
      },
      {
        test: {
          name: 'dom',
          include: ['packages/{primitives,react}/src/**/*.test.{ts,tsx}'],
          environment: 'jsdom',
          setupFiles: ['./vitest.setup.ts'],
          environmentOptions: { jsdom: { url: 'http://localhost/' } },
        },
      },
      {
        test: {
          name: 'node',
          include: [
            'packages/tokens/test/**/*.test.ts',
            'packages/knowledge/test/**/*.test.ts',
            'packages/cli/test/**/*.test.ts',
          ],
          environment: 'node',
        },
      },
    ],
  },
});
