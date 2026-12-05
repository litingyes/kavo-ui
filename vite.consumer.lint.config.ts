import { defineConfig } from 'vite-plus';

import rootConfig from './vite.config';

// The standalone consumer example is excluded from the root lint pass because
// its @kavo-ui packages are packed tarballs that only the CI consumer job
// installs. This config keeps every root lint rule and removes only that
// exclusion, so `pnpm lint:consumer` runs after the tarball install.
const ignorePatterns = (rootConfig.lint?.ignorePatterns ?? []).filter(
  (pattern) => pattern !== 'examples/console/**',
);

export default defineConfig({
  lint: {
    ...rootConfig.lint,
    ignorePatterns,
  },
});
