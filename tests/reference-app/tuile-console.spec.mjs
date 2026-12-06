import { expect, test } from '@playwright/test';
import { tuileWidgetBlocks } from '../../packages/blocks/src/tuile-recipes/catalog.mjs';
const librarySlugs = new Set(tuileWidgetBlocks.map(({ slug }) => slug));

const composerSlugs = new Set(
  [
    'composer-desk',
    'slash-menu',
    'mention-picker',
    'attachment-chips',
    'mode-badge',
    'harness-status',
    'question-card',
    'plan-view',
    'message-queue',
    'suggestions',
  ].map((id) => 'tuile-' + id),
);

test('Tuile console supports scoped keyboard and local actions', async ({ page }) => {
  await page.goto('/blocks/tuile-operations-console/');
  await expect(page.getByText('OPS / RELEASE DESK')).toBeVisible();
  const trigger = page.getByRole('button', { name: 'Open commands' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const search = page.getByRole('searchbox', { name: 'Search commands' });
  await expect(search).toBeFocused();
  await search.fill('output');
  await expect(page.getByText('Open the log specimen')).toBeVisible();
  await expect(page.getByText('Open the records specimen')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.getByRole('button', { name: 'Mark all read' }).click();
  await expect(page.getByText('0 unread', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Approve', exact: true }).click();
  await expect(page.getByText('Approval requested')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Send prompt' })).toBeDisabled();
});

test('Tuile recipes have catalog entries and reflow without scripting', async ({ browser, request }) => {
  const response = await request.get('/block-catalog.json');
  expect(response.ok()).toBeTruthy();
  const entries = (await response.json()).blocks.filter(
    ({ slug }) =>
      slug.startsWith('tuile-') && slug !== 'tuile-monitor-desk' && !composerSlugs.has(slug) && !librarySlugs.has(slug),
  );
  expect(entries).toHaveLength(13);
  for (const entry of entries) {
    const res = await request.get(entry.registryUrl);
    expect(res.ok(), entry.slug).toBeTruthy();
    const manifest = await res.json();
    expect(manifest.registryDependencies).toEqual(['@questui/theme']);
    expect(manifest.files.some(({ target }) => target.endsWith('/TuileOperationsConsole.astro'))).toBeTruthy();
  }
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 860 } });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/tuile-operations-console/');
    await expect(page.getByText('Package build', { exact: true })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Recorded log lines' })).toContainText('Package complete');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});
