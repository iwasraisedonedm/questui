import tokens from '../../packages/ui/src/design-tokens.json' with { type: 'json' };
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/operations/');
});

test('service search, empty recovery, and table and resource selection update the inspection panel', async ({
  page,
}) => {
  const rows = page.locator('[data-service-row]');
  await expect(rows).toHaveCount(4);

  const search = page.getByRole('searchbox', { name: 'Filter services' });
  await search.fill('cache');
  await expect(page.locator('[data-service-row]:visible')).toHaveCount(1);
  await expect(page.locator('[data-selected-name]')).toHaveText('edge-router-01');

  await search.fill('no-matching-service');
  await expect(page.locator('[data-empty-services]')).toBeVisible();
  await search.fill('');
  await page.locator('[data-service-row]').getByRole('button', { name: 'cache-node-us-03', exact: true }).click();
  await expect(page.locator('[data-selected-name]')).toHaveText('cache-node-us-03');
  await expect(page.locator('[data-log-service]')).toHaveText('cache-node-us-03');

  const resources = page.getByRole('group', { name: 'Service resources' });
  await resources.getByText('Maintenance', { exact: true }).click();
  const resource = resources.getByRole('button', { name: 'ingest-gateway-04' });
  const geometry = await resource.evaluate((el) => [el.offsetWidth, el.offsetHeight]);
  await resource.focus();
  await resource.press('Space');
  await expect(resource).toHaveAttribute('aria-pressed', 'true');
  expect(await resource.evaluate((el) => [el.offsetWidth, el.offsetHeight])).toEqual(geometry);
  await expect(page.locator('[data-selected-name]')).toHaveText('ingest-gateway-04');
  await expect(page.locator('[data-selected-region]')).toHaveText('ap-south');
});

test('event severity, all themes, and the confirmed local action behave as documented', async ({ page }) => {
  const events = page.locator('[data-event]');
  await expect(events).toHaveCount(5);

  await page.getByLabel('Severity').selectOption('critical');
  await expect(page.locator('[data-event]:visible')).toHaveCount(1);
  await page.getByLabel('Severity').selectOption('all');
  await expect(page.locator('[data-event]:visible')).toHaveCount(5);

  const { themes } = tokens;
  for (const theme of themes) {
    await page.getByLabel('Theme').selectOption(theme);
    await expect(page.locator('html')).toHaveAttribute('data-tui-theme', theme);
  }
  await expect(page.locator('[data-selected-name]')).toHaveText('edge-router-01');

  const trigger = page.getByRole('button', { name: 'Restart selected service' });
  const dialog = page.getByRole('dialog');
  const history = page.locator('[data-action-history] > li');
  await page.getByText('Local action history', { exact: true }).click();

  await trigger.focus();
  await trigger.press('Enter');
  await expect(dialog).toContainText('edge-router-01');
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(history).toHaveCount(0);
  await expect(page.getByText('No simulated actions recorded.')).toBeVisible();

  await trigger.press('Enter');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(history).toHaveCount(0);

  await trigger.press('Enter');
  await dialog.getByRole('button', { name: 'Run simulated action' }).click();
  await expect(trigger).toBeFocused();
  await expect(page.locator('[data-action-status]')).toContainText('no service was contacted or changed');
  await expect(history).toHaveText(['Restart simulated for edge-router-01']);

  await page.locator('[data-service-row]').getByRole('button', { name: 'cache-node-us-03' }).click();
  await trigger.click();
  await expect(dialog).toContainText('cache-node-us-03');
  await dialog.getByRole('button', { name: 'Run simulated action' }).click();
  await expect(history).toHaveText(['Restart simulated for cache-node-us-03', 'Restart simulated for edge-router-01']);
});

test('the console stays within supported viewport widths', async ({ page }) => {
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/operations/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `unexpected page-level horizontal overflow at ${width}px`).toBe(false);
  }
});

test('density and cell layout preserve selection and scoped editing', async ({ page }) => {
  await page.locator('[data-service-row]').getByRole('button', { name: 'cache-node-us-03', exact: true }).click();
  const root = page.locator('[data-operations-console]');
  const search = page.getByRole('searchbox', { name: 'Filter services' });
  await search.fill('cache');
  await search.press('Home');
  await search.press('End');
  await search.press('Space');
  await expect(search).toHaveValue('cache ');
  for (const density of ['compact', 'comfortable', 'standard']) {
    await page.getByLabel('Density').selectOption(density);
    await expect(root).toHaveAttribute('data-tui-density', density);
    const minimum = await page.getByLabel('Density').evaluate((el) => getComputedStyle(el).minBlockSize);
    expect(minimum).toBe({ compact: '32px', standard: '40px', comfortable: '48px' }[density]);
    await expect(page.locator('[data-selected-name]')).toHaveText('cache-node-us-03');
    await expect(search).toHaveValue('cache ');
  }
  await page.getByLabel('Theme').selectOption('nord');
  await expect(page.locator('[data-selected-name]')).toHaveText('cache-node-us-03');
});

test('connected widgets follow the slot with single seams, including forced colors', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const groups = page.locator('main .tui-widget-region');
  await expect(groups).toHaveCount(3);
  const sidebarEdge = await page.locator('.operations-sidebar .tui-widget + .tui-widget').evaluate((el) => {
    const style = getComputedStyle(el);
    return [style.borderInlineStartWidth, style.borderBlockStartWidth];
  });
  expect(sidebarEdge).toEqual(['0px', '1px']);
  const seamWidths = () =>
    groups.evaluateAll((regions) =>
      regions.map((region) => {
        const group = region.querySelector('.tui-widget-group');
        const [first, second] = group.querySelectorAll(':scope > .tui-widget');
        const edge = getComputedStyle(second);
        const start = getComputedStyle(first);
        return [
          getComputedStyle(group).borderInlineStartWidth,
          start.borderInlineEndWidth,
          start.borderBlockEndWidth,
          edge.borderInlineStartWidth,
          edge.borderBlockStartWidth,
        ];
      }),
    );
  expect(await seamWidths()).toEqual(Array.from({ length: 3 }, () => ['1px', '0px', '0px', '1px', '0px']));
  await groups.evaluateAll((regions) =>
    regions.forEach((region) => {
      region.style.inlineSize = '30rem';
    }),
  );
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  expect(await seamWidths()).toEqual(Array.from({ length: 3 }, () => ['1px', '0px', '0px', '0px', '1px']));
  await page.keyboard.press('Tab');
  const trigger = page.getByRole('button', { name: 'Restart selected service' });
  await trigger.focus();
  await expect(trigger).toBeFocused();
  expect(await trigger.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
});

test('event triage connects the selected service, event filters and output without stealing focus', async ({
  page,
}) => {
  const severity = page.getByLabel('Severity');
  const scope = page.getByLabel('Event scope');
  const stream = page.getByRole('region', { name: '02 / Event stream' });
  const results = stream.getByRole('status');
  await expect(results).toHaveText('5 events · all services');
  await severity.selectOption('critical');
  const inspect = stream.getByRole('button', { name: 'Inspect job-runner-eu-02' });
  await inspect.focus();
  await inspect.press('Enter');
  await expect(inspect).toBeFocused();
  await expect(severity).toHaveValue('critical');
  await expect(page.locator('[data-selected-name]')).toHaveText('job-runner-eu-02');
  await expect(page.locator('[data-log-service]')).toHaveText('job-runner-eu-02');
  await scope.selectOption('selected');
  await expect(results).toHaveText('1 event · job-runner-eu-02');
  await page.locator('[data-service-row]').getByRole('button', { name: 'cache-node-us-03' }).click();
  await expect(results).toHaveText('0 events · cache-node-us-03');
  await expect(stream.getByText('No events match these filters.', { exact: false })).toBeVisible();
  await severity.selectOption('all');
  await expect(results).toHaveText('1 event · cache-node-us-03');
  await scope.selectOption('all');
  await expect(results).toHaveText('5 events · all services');
});

test('console shell follows available space with one sidebar seam', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const main = page.locator('.operations-main');
  const widths = () =>
    main.evaluate((el) => {
      const css = getComputedStyle(el);
      return [css.borderBlockStartWidth, css.borderInlineStartWidth];
    });
  expect(await widths()).toEqual(['0px', '1px']);
  await page.locator('[data-operations-console]').evaluate((el) => {
    el.style.maxInlineSize = '38rem';
  });
  expect(await widths()).toEqual(['1px', '0px']);
  await expect(page.getByRole('button', { name: 'Restart selected service' })).toBeVisible();
});
