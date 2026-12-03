// Keep local browser downloads inside the workspace; CI uses the default cache.
if (!process.env.CI) {
  process.env.PLAYWRIGHT_BROWSERS_PATH ??= 'node_modules/.playwright-browsers';
}

import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);
const useStaticServer = isCI || process.env.PLAYWRIGHT_STATIC === '1';

// Firefox's content sandbox cannot initialize inside some local sandboxes.
// This only affects the test browser, not the product.
const firefoxEnv = {
  ...(process.env as Record<string, string | undefined>),
  MOZ_DISABLE_CONTENT_SANDBOX: '1',
  MOZ_DISABLE_SOCKET_PROCESS_SANDBOX: '1',
  MOZ_DISABLE_GPU_SANDBOX: '1',
} as Record<string, string>;

export default defineConfig({
  testDir: './tests/browser',
  // Pixel baselines stay local and out of git; the directory is gitignored.
  snapshotPathTemplate: 'tests/browser/__screenshots__/{testFilePath}/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: isCI,
  // Landmines policy: a test that passes on rerun is a flake to fix, not retry.
  retries: 0,
  workers: isCI ? 2 : undefined,
  reporter: isCI
    ? [['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:6006',
    trace: 'retain-on-failure',
  },
  expect: {
    toHaveScreenshot: {
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.01,
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        launchOptions: {
          env: firefoxEnv,
          firefoxUserPrefs: {
            'security.sandbox.content.level': 0,
            'security.sandbox.socket.process.level': 0,
            'security.sandbox.gpu.level': 0,
          },
        },
      },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-webkit',
      use: { ...devices['iPhone 13'] },
    },
  ],
  webServer: {
    command: useStaticServer
      ? 'pnpm storybook:serve'
      : 'STORYBOOK_DISABLE_A11Y=1 pnpm --filter @kavo-ui/storybook storybook --ci --no-open',
    url: 'http://127.0.0.1:6006',
    reuseExistingServer: !isCI,
    timeout: 240_000,
  },
});
