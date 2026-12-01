import type { Page } from '@playwright/test';

export type Theme = 'light' | 'dark';

export async function gotoStory(page: Page, id: string, theme: Theme = 'light'): Promise<void> {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
  await page.locator('#storybook-root').waitFor({ state: 'visible' });
  await page.waitForFunction(
    (expected) => document.documentElement.dataset.kavoTheme === expected,
    theme,
  );
  // Wait for a real paint signal instead of a fixed delay: fonts loaded plus
  // two animation frames, so screenshots and focus assertions see final styles.
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
  });
}

export function isInsideDialog(page: Page): Promise<boolean> {
  return page.evaluate(
    () => document.activeElement?.closest('[role="dialog"], [role="alertdialog"]') !== null,
  );
}

export function isStoryRootInert(page: Page): Promise<boolean> {
  return page.evaluate(
    () => document.querySelector('#storybook-root')?.closest('[inert]') !== null,
  );
}

export function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/**
 * macOS WebKit only moves focus to buttons with Safari's Option+Tab
 * (Full Keyboard Access). WebKitGTK, Chromium and Firefox use plain Tab.
 */
export async function pressTab(page: Page, browserName: string, shift = false): Promise<void> {
  if (browserName === 'webkit' && process.platform === 'darwin') {
    await page.keyboard.press(shift ? 'Alt+Shift+Tab' : 'Alt+Tab');
    return;
  }
  await page.keyboard.press(shift ? 'Shift+Tab' : 'Tab');
}
