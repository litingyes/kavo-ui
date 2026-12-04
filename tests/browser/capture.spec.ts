import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { styleCases, type StyleCase } from './style-contract';
import { gotoStory, type Theme } from './utils';

const evidenceRoot = join(process.cwd(), 'packages/knowledge/evidence/visual');

/**
 * Optional comma-separated component filter, e.g. CAPTURE_COMPONENTS=card,table.
 * Filtering keeps existing screenshots and their reviews valid when only new
 * components are captured.
 */
const requestedComponents = new Set(
  (process.env.CAPTURE_COMPONENTS ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean),
);
const captureCases =
  requestedComponents.size > 0
    ? styleCases.filter((styleCase) => requestedComponents.has(styleCase.component))
    : styleCases;

function screenshotPath(component: string, theme: Theme): string {
  const directory = join(evidenceRoot, component);
  mkdirSync(directory, { recursive: true });
  return join(directory, `${theme}.png`);
}

async function captureTheme(page: Page, styleCase: StyleCase, theme: Theme): Promise<void> {
  await gotoStory(page, styleCase.id, theme);
  await expect(page.locator(styleCase.root).first()).toBeVisible();
  await page.screenshot({
    path: screenshotPath(styleCase.component, theme),
    animations: 'disabled',
  });
}

async function captureCase(page: Page, styleCase: StyleCase): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 720 });
  await captureTheme(page, styleCase, 'light');
  await captureTheme(page, styleCase, 'dark');
}

/**
 * Captures the screenshots a model review inspects. Not part of the test gate:
 * run with `CAPTURE=1`, then review `packages/knowledge/evidence/visual/`.
 */
test.describe('Visual review capture', () => {
  test.skip(process.env.CAPTURE !== '1', 'Set CAPTURE=1 to capture review screenshots.');
  test.skip(({ browserName }) => browserName !== 'chromium', 'Review capture uses Chromium.');

  for (const styleCase of captureCases) {
    test(`capture ${styleCase.component}`, async ({ page }) => {
      await captureCase(page, styleCase);
    });
  }
});
