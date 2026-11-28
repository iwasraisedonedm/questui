import tokens from '../../packages/ui/src/design-tokens.json' with { type: 'json' };
import { expect, test } from '@playwright/test';

test('widget dashboard shows all fixture families at narrow and wide viewport widths', async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/widget-workbench/');
    const readings = page.getByRole('region', { name: 'Fixture readings' });
    for (const title of [
      'CPU capacity',
      'Memory allocation',
      'Disk allocation',
      'Network',
      'Health matrix',
      'Uptime widget',
      'Process widget',
      'Resource widget',
      'Fixture worker',
      'Job queue widget',
      'Calendar widget',
      'Counter widget',
      'Shortcuts widget',
      'Activity widget',
      'Fixture cost',
      'Snapshot recorded',
      'fixture-edge',
      'Fixture deployment state: ready.',
      'Workflow progress',
    ]) {
      await expect(readings.getByText(title, { exact: true }).first()).toBeVisible();
    }
    await expect(page.locator('[data-clock]')).toHaveAttribute('datetime', '2026-01-15T10:00:00Z');
    await expect(readings.getByRole('meter', { name: 'Memory usage' })).toHaveJSProperty('value', 4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('caller state controls update source and availability without moving focus', async ({ page }) => {
  await page.goto('/widget-workbench/');
  const root = page.locator('[data-widget-workbench]');
  const state = page.getByRole('combobox', { name: 'Fixture state' });
  const clock = root.locator('[data-clock]');
  const readings = root.locator('[data-readings]');
  const announcement = root.locator('[data-widget-status]');
  await state.focus();
  for (const unavailable of ['loading', 'empty', 'error', 'disabled']) {
    await state.selectOption(unavailable);
    await expect(root).toHaveAttribute('data-phase', unavailable);
    await expect(clock).toHaveText('Unavailable');
    await expect(readings).toBeHidden();
    await expect(state).toBeFocused();
  }
  await state.selectOption('stale');
  await expect(announcement).toContainText('stale');
  await expect(clock).toHaveAttribute('datetime', '2026-01-15T09:00:00Z');
  await expect(readings).toBeVisible();
  await state.selectOption('degraded');
  await expect(announcement).toContainText('degraded');
  for (const theme of tokens.themes) {
    await page.getByRole('combobox', { name: 'Theme' }).selectOption(theme);
    await expect(root).toHaveAttribute('data-tui-theme', theme);
    await expect(clock).toHaveAttribute('datetime', '2026-01-15T10:01:00Z');
  }
  for (const density of ['compact', 'standard', 'comfortable']) {
    await page.getByRole('combobox', { name: 'Density' }).selectOption(density);
    await expect(root).toHaveAttribute('data-tui-density', density);
    await expect(readings).toBeVisible();
  }
});
