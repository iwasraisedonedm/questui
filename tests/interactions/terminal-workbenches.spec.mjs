import { expect, test } from '@playwright/test';
import { workbenchBlocks } from '../../packages/blocks/src/workbench-catalog.mjs';

const route = (slug) => '/blocks/workbench-' + slug + '/';

test('all terminal workbenches reflow in the catalog at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const block of workbenchBlocks) {
    await page.goto('/blocks/' + block.slug + '/');
    const frame = page.getByRole('region', { name: block.title, exact: true });
    await expect(frame).toBeVisible();
    await expect(frame).toHaveCSS('border-radius', '0px');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});

test('review and documentation links reveal and focus native targets without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto(route('repository-review'));
    await page.getByRole('link', { name: 'backoff.ts' }).press('Enter');
    await expect(page).toHaveURL(/#review-file-1$/);
    await expect(page.locator('#review-file-1')).toBeFocused();
    await expect(page.getByText('return Math.min', { exact: false })).toBeVisible();
    await page.goto(route('versioned-docs'));
    await page
      .getByRole('navigation', { name: 'Article outline' })
      .getByRole('link', { name: 'Triage signals' })
      .press('Enter');
    await expect(page.locator('#relay-guide-section-1')).toBeFocused();
  } finally {
    await context.close();
  }
});

test('log filtering and the action directory stay local and support keyboard dismissal', async ({ page }) => {
  await page.goto(route('run-log'));
  const filter = page.getByRole('searchbox', { name: 'Find text' });
  await filter.fill('snapshot');
  await page.getByRole('combobox', { name: 'Level' }).selectOption('warning');
  await expect(page.locator('[data-terminal-line]:visible')).toHaveCount(1);
  await expect(page.locator('[data-terminal-line]:visible')).toContainText('Snapshot differs');
  await page.getByRole('button', { name: 'Clear' }).press('Enter');
  await expect(filter).toBeFocused();
  await expect(page.locator('[data-terminal-line]:visible')).toHaveCount(5);

  await page.goto(route('keyboard-command'));
  const trigger = page.getByRole('button', { name: 'Search actions' });
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Searchable action directory' });
  const search = dialog.getByRole('searchbox');
  await search.fill('git diff');
  await expect(dialog.getByRole('link')).toHaveCount(1);
  await search.press('ArrowDown');
  await expect(dialog.getByRole('link', { name: /Open repository review/ })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});
