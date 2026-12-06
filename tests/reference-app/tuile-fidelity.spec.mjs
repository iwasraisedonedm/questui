import { expect, test } from '@playwright/test';

test('contribution cells stay compact and exact values remain keyboard reachable in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 880 });
  await page.goto('/blocks/tuile-activity-graph/');
  const preview = page.getByRole('region', { name: /Activity grid preview/ });
  await expect(preview.locator('[data-level]')).toHaveCount(364);
  await expect(preview.locator('[data-level="missing"]').first()).toBeVisible();
  await preview.focus();
  expect(await preview.evaluate((el) => el.scrollWidth > el.clientWidth)).toBeTruthy();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const records = page.getByText('View exact activity values', { exact: true });
  await records.focus();
  await records.press('Enter');
  await expect(page.getByRole('region', { name: 'Contribution activity values' }).getByRole('table')).toBeVisible();
  const before = await preview
    .locator('[data-level="4"]')
    .first()
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.getByLabel('Site palette').selectOption('tokyo-night-light');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect
    .poll(async () =>
      preview
        .locator('[data-level="4"]')
        .first()
        .evaluate((el) => getComputedStyle(el).backgroundColor),
    )
    .not.toBe(before);
});

test('agent activity shares a time axis, stacks overlap and exposes exact intervals', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 880 });
  await page.goto('/blocks/tuile-agent-lanes/');
  await expect(page.locator('[data-tuile-axis]')).toContainText('60s');
  const tracks = page.locator('.lane-track');
  await expect(tracks).toHaveCount(3);
  const overlap = tracks.first().locator('.lane-segment');
  await expect(overlap).toHaveCount(2);
  expect(await overlap.nth(0).evaluate((el) => el.style.getPropertyValue('--track'))).not.toBe(
    await overlap.nth(1).evaluate((el) => el.style.getPropertyValue('--track')),
  );
  await page.getByText('View exact activity intervals', { exact: true }).press('Enter');
  await expect(page.getByText('31s–ongoing', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('draft controls open the scoped picker and return focus to the draft on selection', async ({ page }) => {
  await page.goto('/blocks/tuile-composer-desk/');
  const commands = page.getByRole('button', { name: 'Commands', exact: true });
  await expect(commands).toHaveAttribute('aria-expanded', 'false');
  await commands.press('Enter');
  await expect(commands).toHaveAttribute('aria-expanded', 'true');
  const search = page.getByRole('searchbox', { name: 'Find a command' });
  await expect(search).toBeFocused();
  await search.fill('review');
  await search.press('ArrowDown');
  await page.keyboard.press('Enter');
  const draft = page.getByRole('textbox', { name: /Draft prompt/ });
  await expect(draft).toBeFocused();
  await expect(draft).toHaveValue('/review ');
});

test('Monitor keeps the process tree and readings readable at 320px without JavaScript', async ({
  browser,
  request,
}) => {
  const response = await request.get('/r/block-tuile-monitor-desk.json');
  expect(response.ok()).toBeTruthy();
  const manifest = await response.json();
  expect(manifest.registryDependencies).toEqual(['@questui/theme']);
  expect(manifest.files.some(({ target }) => target.endsWith('/TuileMonitorDesk.astro'))).toBeTruthy();

  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 860 } });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/tuile-monitor-desk/');
    const monitor = page.locator('[data-tuile-monitor]');
    await expect(monitor.getByRole('link', { name: 'Monitor' })).toHaveAttribute('aria-current', 'page');
    for (const name of ['CPU', 'Memory', 'Processes', 'Network', 'Storage']) {
      await expect(monitor.getByRole('heading', { name, exact: true })).toBeVisible();
    }
    const group = monitor.getByText('Review session', { exact: false });
    await group.press('Enter');
    await expect(monitor.getByText('Browser check · running')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});

test('token strips expose capacity and reported zero without relying on color or JavaScript', async ({
  browser,
  request,
}) => {
  for (const slug of ['context-map', 'token-meter']) {
    const response = await request.get('/r/block-tuile-' + slug + '.json');
    expect(response.ok()).toBeTruthy();
    const spec = await response.json();
    expect(
      spec.files.some(
        ({ target, content }) =>
          target.endsWith('/TuileTokenStrip.astro') && content.includes('Token counts by source'),
      ),
    ).toBeTruthy();
  }
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 860 } });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/tuile-context-map/');
    let strip = page.locator('[data-token-strip]');
    await expect(strip.getByText('6,490 / 8,192 tokens', { exact: true })).toBeVisible();
    await expect(strip.getByText('Remaining', { exact: true })).toBeVisible();
    await expect(strip.getByText('1,702', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.goto('/blocks/tuile-token-meter/');
    strip = page.locator('[data-token-strip]');
    await expect(strip.getByText('Cache write', { exact: true })).toBeVisible();
    await expect(strip.getByText('0', { exact: true })).toBeVisible();
    await expect(strip.getByText('Remaining', { exact: true })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});
