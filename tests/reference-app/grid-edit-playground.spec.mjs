import { test, expect } from '@playwright/test';

test('DataGrid validates edits, supports caller veto, and focuses the same cell after sorting', async ({ page }) => {
  await page.goto('/playground/data-grid/');
  const grid = page.locator('tui-data-table');
  await expect(grid.locator('[data-cell-editor]')).toHaveCount(0);
  await expect(grid.locator('template[data-grid-editor-template]')).toHaveCount(2);
  const edit = grid.getByRole('button', { name: 'Edit Replicas for gateway' });
  const field = grid.getByRole('spinbutton', { name: 'Replicas for gateway' });
  await grid.getByRole('button', { name: 'Replicas', exact: true }).click();
  await expect(grid.locator('[data-table-row]').last()).toHaveAttribute('data-row-id', 'gateway');
  await grid.evaluate((node) => {
    node.addEventListener('tui-grid-before-edit', (event) => {
      if (event.detail.value === 7) event.preventDefault();
    });
    node.addEventListener('tui-grid-edit', (event) => {
      node.dataset.testSaved = JSON.stringify(event.detail);
    });
  });
  await edit.press('Enter');
  await expect(field).toBeFocused();
  await expect(grid.locator('[data-cell-editor]')).toHaveCount(1);
  await field.fill('0');
  await field.press('Enter');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(grid.getByRole('alert')).not.toBeEmpty();
  await expect(grid).not.toHaveAttribute('data-test-saved');
  await field.fill('7');
  await field.press('Enter');
  await expect(grid.getByRole('alert')).toHaveText('This change was not accepted.');
  await field.fill('20');
  await field.press('Escape');
  await expect(edit).toBeFocused();
  await expect(grid.locator('[data-cell-editor]')).toHaveCount(0);
  await expect(grid.locator('[data-row-id="gateway"]')).toContainText('4');
  await edit.press('Space');
  await field.fill('1');
  await field.press('Enter');
  await expect(grid.locator('[data-table-row]').first()).toHaveAttribute('data-row-id', 'gateway');
  await expect(edit).toBeFocused();
  await expect(grid.locator('[data-cell-editor]')).toHaveCount(0);
  await expect(grid).toHaveAttribute(
    'data-test-saved',
    '{"rowId":"gateway","columnKey":"replicas","value":1,"previousValue":4}',
  );
});

test('filter hides only saved values and restores focus when a changed row leaves the results', async ({ page }) => {
  await page.goto('/playground/data-grid/');
  const grid = page.locator('tui-data-table');
  const filter = grid.getByRole('searchbox', { name: 'Filter rows' });
  await filter.fill('gateway');
  await grid.getByRole('button', { name: 'Edit Service for gateway' }).click();
  const field = grid.getByRole('textbox', { name: 'Service for gateway' });
  await field.fill('  ');
  await grid.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await field.fill('Router');
  await filter.fill('cache');
  await expect(filter).toHaveValue('gateway');
  await expect(field).toBeFocused();
  await field.press('Enter');
  await expect(filter).toBeFocused();
  await expect(grid.getByRole('status')).toHaveText('0 of 3 rows');
  await filter.fill('router');
  await expect(grid.getByRole('row', { name: /Router/ })).toBeVisible();
});

test('Infrastructure Console stages, reviews, applies and discards fixture configuration at 320px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/flagships/infrastructure/');
  const status = page.locator('[data-service-edit-status]');
  const filter = page.getByRole('searchbox', { name: 'Filter rows' });
  const edit = page.getByRole('button', { name: 'Edit Replicas for queue' });
  const field = page.getByRole('spinbutton', { name: 'Replicas for queue' });
  const applied = page.locator('[data-applied-service="queue"]');
  const review = page.locator('[data-service-configuration]').getByRole('button', { name: 'Review changes' });
  const dialog = page.getByRole('dialog', { name: 'Review replica changes' });
  const requests = [];
  page.on('request', (request) => requests.push(request.url()));
  const stage = async (count) => {
    await edit.press('Enter');
    await field.fill(String(count));
    await field.press('Enter');
    await expect(status).toHaveText('1 staged change.');
  };
  await filter.fill('worker queue');
  await stage(6);
  await expect(applied).toHaveText('3');
  await review.press('Enter');
  await expect(dialog).toContainText('Worker queue: 3 → 6 replicas');
  await expect(dialog.getByRole('button', { name: 'Keep editing' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(review).toBeFocused();
  await review.press('Enter');
  await dialog.getByRole('button', { name: 'Apply changes' }).press('Enter');
  await expect(applied).toHaveText('6');
  await expect(status).toHaveText('Applied 1 change.');
  await expect(filter).toBeFocused();
  await stage(8);
  await review.press('Enter');
  await dialog.getByRole('button', { name: 'Discard changes' }).press('Enter');
  await expect(status).toHaveText('Discarded 1 change.');
  await expect(applied).toHaveText('6');
  await expect(
    page.getByRole('row', { name: /Worker queue/ }).locator('[data-edit-key="replicas"] [data-cell-value]'),
  ).toHaveText('6');
  await expect(filter).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  expect(requests).toEqual([]);
  await page.reload();
  await expect(applied).toHaveText('3');
});

test('playground shares scoped settings across specimens and copies exact source and install command', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copiedSpecimen = text;
        },
      },
    });
  });
  await page.goto('/playground/');
  await expect(page).toHaveURL(/\/playground\/data-grid\/$/);
  await page.getByRole('combobox', { name: 'Palette', exact: true }).selectOption('amber');
  await page.getByLabel('Density').selectOption('comfortable');
  const preview = page.locator('[data-playground-preview]');
  await expect(preview).toHaveAttribute('data-tui-theme', 'amber');
  const comfortable = await preview.evaluate((node) =>
    getComputedStyle(node).getPropertyValue('--tui-density-control').trim(),
  );
  expect(comfortable).toBe('3rem');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  await page.getByRole('link', { name: 'Tabs', exact: true }).click();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname.endsWith('/tabs/') &&
      url.searchParams.get('palette') === 'amber' &&
      url.searchParams.get('density') === 'comfortable',
  );
  await expect(preview).toHaveAttribute('data-tui-density', 'comfortable');
  await page.getByRole('tab', { name: 'Summary' }).press('ArrowRight');
  await expect(page.getByRole('tabpanel')).toHaveText('No live connections.');
  await page.getByRole('button', { name: 'Copy Astro example' }).click();
  expect(await page.evaluate(() => window.copiedSpecimen)).toContain("import { Tabs } from 'astro-tui-components'");
  await page.getByRole('button', { name: 'Copy install command' }).click();
  expect(await page.evaluate(() => window.copiedSpecimen)).toBe(
    'pnpm tui add tabs --target /path/to/consumer --registry apps/docs/dist/r --apply',
  );
  await page.getByRole('link', { name: 'Input', exact: true }).click();
  await expect(page.getByLabel('Read-only region')).toHaveAttribute('readonly', '');
  await expect(page.getByLabel('Invalid identifier')).toHaveAccessibleDescription('Use letters, digits, or hyphens.');
  await page.getByRole('link', { name: 'Button', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});

test('playground keeps navigation, source, and the static table usable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4323/playground/data-grid/');
    await expect(page.getByRole('table', { name: 'Replica settings' })).toContainText('Worker queue');
    await expect(page.getByRole('button', { name: 'Edit Replicas for queue' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Copy Astro example' })).toHaveCount(0);
    await expect(page.getByRole('combobox', { name: 'Palette', exact: true })).toBeHidden();
    await expect(page.locator('#playground-usage')).toContainText('<DataGrid');
    await page.getByRole('link', { name: 'Input', exact: true }).click();
    await expect(page.getByLabel('Endpoint')).toBeEditable();
  } finally {
    await context.close();
  }
});

test('DataGrid static fallback shows committed rows without building idle editors', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/playground/data-grid/');
    const grid = page.locator('tui-data-table');
    await expect(grid.getByRole('row', { name: /gateway/i })).toContainText('4');
    await expect(grid.locator('[data-cell-editor], [data-cell-input]')).toHaveCount(0);
    await expect(grid.getByRole('button', { name: /^Edit / })).toHaveCount(0);
  } finally {
    await context.close();
  }
});
