import type { Page } from '@playwright/test';

export type Theme = 'light' | 'dark';

export async function gotoStory(page: Page, id: string, theme: Theme = 'light'): Promise<void> {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
  await page.locator('#storybook-root').waitFor({ state: 'visible' });
  await page.waitForFunction(
    (expected) => document.documentElement.getAttribute('data-kavo-theme') === expected,
    theme,
  );
  await page.waitForTimeout(50);
}

export async function isInsideDialog(page: Page): Promise<boolean> {
  return page.evaluate(
    () => document.activeElement?.closest('[role="dialog"], [role="alertdialog"]') !== null,
  );
}

export async function isStoryRootInert(page: Page): Promise<boolean> {
  return page.evaluate(
    () => document.querySelector('#storybook-root')?.closest('[inert]') !== null,
  );
}

export async function pageOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/**
 * WebKit headless only moves focus to buttons with Safari's Option+Tab
 * (Full Keyboard Access). Desktop Chromium/Firefox use plain Tab.
 */
export async function pressTab(page: Page, browserName: string, shift = false): Promise<void> {
  if (browserName === 'webkit') {
    await page.keyboard.press(shift ? 'Alt+Shift+Tab' : 'Alt+Tab');
    return;
  }
  await page.keyboard.press(shift ? 'Shift+Tab' : 'Tab');
}
