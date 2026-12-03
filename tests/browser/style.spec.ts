import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type APIRequestContext, type Page } from '@playwright/test';
import {
  consoleErrorAllowlist,
  focusRingCases,
  nativeInputCases,
  styleCases,
  themeSurfaceCases,
  type StyleCase,
  type StyleCheck,
  type ThemeSurfaceCase,
} from './style-contract';
import { gotoStory, pressTab, type Theme } from './utils';

const themes: Theme[] = ['light', 'dark'];
const sweepParts = 8;

const byLabel = (left: string, right: string): number => left.localeCompare(right);

async function readStyle(page: Page, selector: string, property: string): Promise<string> {
  const target = page.locator(selector).first();
  await expect(target, `${selector} should be visible`).toBeVisible();
  return target.evaluate(
    (element, name) => getComputedStyle(element).getPropertyValue(name),
    property,
  );
}

function probeToken(page: Page, property: string, token: string): Promise<string> {
  return page.evaluate(
    ({ name, prop }) => {
      const probe = document.createElement('div');
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.setProperty(prop, `var(${name})`);
      document.body.append(probe);
      const value = getComputedStyle(probe).getPropertyValue(prop);
      probe.remove();
      return value;
    },
    { name: token, prop: property },
  );
}

function expectedValue(page: Page, check: StyleCheck): Promise<string> {
  if (check.value) return Promise.resolve(check.value);
  if (!check.token) return Promise.resolve('');
  return probeToken(page, check.property, check.token);
}

async function expectCheck(page: Page, check: StyleCheck): Promise<void> {
  const actual = (await readStyle(page, check.selector, check.property)).trim();
  const expected = (await expectedValue(page, check)).trim();

  expect(expected, `${check.property} needs a value or token`).not.toBe('');
  expect(actual, `${check.selector} { ${check.property} }`).toBe(expected);
}

async function expectChecks(page: Page, checks: StyleCheck[]): Promise<void> {
  await Promise.all(checks.map((check) => expectCheck(page, check)));
}

function focusReached(page: Page, selector: string): Promise<boolean> {
  return page.evaluate((target) => document.activeElement?.matches(target) ?? false, selector);
}

async function moveFocus(
  page: Page,
  browserName: string,
  target: string,
  buttonLike: boolean,
  attempt = 0,
): Promise<void> {
  const reached = await focusReached(page, target);
  if (reached) return;
  if (attempt >= 12) throw new Error(`Keyboard focus never reached ${target}.`);
  if (buttonLike) await pressTab(page, browserName);
  else await page.keyboard.press('Tab');
  await moveFocus(page, browserName, target, buttonLike, attempt + 1);
}

interface Outline {
  style: string;
  width: number;
  color: string;
}

function focusOutline(page: Page, ring: string): Promise<Outline> {
  return page
    .locator(ring)
    .first()
    .evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        style: style.outlineStyle,
        width: Number.parseFloat(style.outlineWidth) || 0,
        color: style.outlineColor,
      };
    });
}

function nativeInputStyle(
  page: Page,
  selector: string,
): Promise<{ opacity: string; position: string }> {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const style = getComputedStyle(element);
      return { opacity: style.opacity, position: style.position };
    });
}

async function surfacePair(
  page: Page,
  surface: ThemeSurfaceCase,
): Promise<{ light: string; dark: string }> {
  await gotoStory(page, surface.id, 'light');
  const light = await readStyle(page, surface.selector, 'background-color');
  await gotoStory(page, surface.id, 'dark');
  const dark = await readStyle(page, surface.selector, 'background-color');
  return { light, dark };
}

function componentIds(): string[] {
  const directory = join(process.cwd(), 'packages/knowledge/components');
  return readdirSync(directory)
    .filter((name) => existsSync(join(directory, name, 'component.json')))
    .toSorted(byLabel);
}

async function storyIndex(request: APIRequestContext): Promise<Set<string>> {
  const response = await request.get('/index.json');
  expect(response.ok()).toBeTruthy();
  const index = (await response.json()) as { entries: Record<string, { type: string }> };
  return new Set(Object.keys(index.entries));
}

function referencedStoryIds(): string[] {
  return [
    ...styleCases.map((entry) => entry.id),
    ...nativeInputCases.map((entry) => entry.id),
    ...focusRingCases.map((entry) => entry.id),
    ...themeSurfaceCases.map((entry) => entry.id),
  ].filter((id, index, all) => all.indexOf(id) === index);
}

function missingStoryIds(known: Set<string>): string[] {
  return referencedStoryIds().filter((id) => !known.has(id));
}

function coveredComponents(): string[] {
  return [...new Set(styleCases.map((entry) => entry.component))].toSorted(byLabel);
}

interface SweepState {
  id: string;
}

function collectConsoleErrors(page: Page, errors: string[], state: SweepState): void {
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`${state.id}: ${message.text()}`);
  });
  page.on('pageerror', (error) => {
    errors.push(`${state.id}: ${error.message}`);
  });
}

function isAllowedError(error: string): boolean {
  return consoleErrorAllowlist.some(
    (waiver) => error.startsWith(`${waiver.id}:`) && error.includes(waiver.message),
  );
}

function unexpectedErrors(errors: string[]): string[] {
  return errors.filter((error) => !isAllowedError(error));
}

async function visitStories(
  page: Page,
  ids: string[],
  state: SweepState,
  index = 0,
): Promise<void> {
  const id = ids[index];
  if (!id) return;
  state.id = id;
  await gotoStory(page, id);
  await visitStories(page, ids, state, index + 1);
}

async function storySweepIds(request: APIRequestContext, part: number): Promise<string[]> {
  const index = (await (await request.get('/index.json')).json()) as {
    entries: Record<string, { type: string }>;
  };
  return Object.keys(index.entries)
    .filter((id) => index.entries[id]?.type === 'story')
    .filter((_, position) => position % sweepParts === part);
}

function renderCase(styleCase: StyleCase, theme: Theme): void {
  test(`${styleCase.component} renders in ${theme}`, async ({ page }) => {
    await gotoStory(page, styleCase.id, theme);
    await expect(page.locator(styleCase.root).first()).toBeVisible();
    await expectChecks(page, styleCase.checks ?? []);
  });
}

test.describe('visual contract', () => {
  for (const styleCase of styleCases) {
    for (const theme of themes) {
      renderCase(styleCase, theme);
    }
  }

  test('every component manifest has a style case', () => {
    expect(coveredComponents()).toEqual(componentIds());
  });

  test('style cases reference real stories', async ({ request }) => {
    expect(missingStoryIds(await storyIndex(request))).toEqual([]);
  });
});

test.describe('native form controls', () => {
  for (const nativeCase of nativeInputCases) {
    for (const theme of themes) {
      test(`${nativeCase.id} hides the native input in ${theme}`, async ({ page }) => {
        await gotoStory(page, nativeCase.id, theme);
        await expect(page.locator(nativeCase.input).first()).toBeAttached();

        const style = await nativeInputStyle(page, nativeCase.input);
        expect(style.opacity, `${nativeCase.input} must not paint`).toBe('0');
        expect(style.position, `${nativeCase.input} must overlay the indicator`).toBe('absolute');
      });
    }
  }
});

test.describe('keyboard focus', () => {
  for (const focusCase of focusRingCases) {
    test(`${focusCase.id} shows a ring on ${focusCase.ring}`, async ({ page, browserName }) => {
      await gotoStory(page, focusCase.id);
      await moveFocus(page, browserName, focusCase.target, focusCase.buttonLike);

      const outline = await focusOutline(page, focusCase.ring);
      expect(outline.style, 'focus ring must be painted').not.toBe('none');
      expect(outline.width, 'focus ring must be at least 2px').toBeGreaterThanOrEqual(2);
      expect(outline.color).not.toBe('rgba(0, 0, 0, 0)');
    });
  }
});

test.describe('theme surfaces', () => {
  for (const surface of themeSurfaceCases) {
    test(`${surface.id} paints a theme-aware surface`, async ({ page }) => {
      const pair = await surfacePair(page, surface);
      expect(pair.light).not.toBe('rgba(0, 0, 0, 0)');
      expect(pair.dark).not.toBe('rgba(0, 0, 0, 0)');
      expect(pair.light, 'light and dark surfaces must differ').not.toBe(pair.dark);
    });
  }
});

test.describe('story health', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Console sweep runs once on Chromium; behaviour is covered per browser elsewhere.',
  );

  for (let part = 0; part < sweepParts; part += 1) {
    test(`stories render without console errors (${part + 1}/${sweepParts})`, async ({
      page,
      request,
    }) => {
      const errors: string[] = [];
      const state: SweepState = { id: 'storybook' };
      collectConsoleErrors(page, errors, state);
      await visitStories(page, await storySweepIds(request, part), state);
      expect(unexpectedErrors(errors)).toEqual([]);
    });
  }
});
