import { expect, test } from '@playwright/test';

test('layered canvas retains the chosen layer when it reflows', async ({ page }) => {
  await page.setViewportSize({ width: 1120, height: 900 });
  await page.goto('/lip-gloss/canvas/');
  const canvas = page.locator('lip-canvas');
  await expect(canvas.getByRole('region', { name: 'Signal layer' })).toBeVisible();
  await canvas.getByRole('radio', { name: 'Readout' }).check();
  await expect(canvas).toHaveAttribute('data-focus-layer', 'readout');
  const wide = await canvas.locator('[data-layer="readout"]').boundingBox();
  await page.setViewportSize({ width: 320, height: 740 });
  await expect(canvas.getByRole('radio', { name: 'Readout' })).toBeChecked();
  await expect(canvas).toHaveAttribute('data-focus-layer', 'readout');
  const narrow = await canvas.locator('[data-layer="readout"]').boundingBox();
  const signal = await canvas.locator('[data-layer="signal"]').boundingBox();
  expect(narrow.x).toBeLessThan(wide.x);
  expect(narrow.y).toBeGreaterThanOrEqual(signal.y + signal.height);
});

test('color controls change native gradient parameters; animation can be stopped', async ({ page }) => {
  await page.goto('/lip-gloss/blend-2d-live/');
  const specimen = page.locator('lip-color');
  const before = await specimen.locator('.color-plane').evaluate((el) => getComputedStyle(el).backgroundImage);
  await specimen.getByRole('slider', { name: /Angle/ }).press('ArrowRight');
  await expect(specimen.getByRole('status')).toContainText('5°');
  await specimen.getByRole('combobox', { name: 'Stops' }).selectOption('alarm');
  await expect(specimen.getByRole('status')).toContainText('Alarm stops');
  expect(await specimen.locator('.color-plane').evaluate((el) => getComputedStyle(el).backgroundImage)).not.toBe(
    before,
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/lip-gloss/border-rotation/');
  await page.getByRole('button', { name: 'Animate border' }).click();
  await expect(page.getByRole('status')).toContainText('reduced motion');
  expect(await page.locator('.border-stage').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  await page.getByRole('button', { name: 'Animate border' }).click();
  await expect(page.getByRole('status')).toHaveText('Border motion paused.');
});

test('theme and terminal capability controls affect only the specimen', async ({ page }) => {
  await page.goto('/lip-gloss/color-live/');
  const proof = page.locator('lip-profile');
  await proof.getByRole('combobox', { name: 'Surface theme' }).selectOption('tokyo-night-light');
  await expect(proof.getByRole('region', { name: 'Light example' })).toHaveAttribute(
    'data-tui-theme',
    'tokyo-night-light',
  );
  await expect(page.locator('html')).not.toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await proof.getByRole('button', { name: 'Use neutral' }).click();
  await expect(proof.getByRole('status')).toContainText('Neutral palette selected');
  await page.goto('/lip-gloss/terminal-capabilities/');
  await page.getByRole('combobox', { name: 'Simulated capabilities' }).selectOption('plain');
  await expect(page.getByText('Monochrome · simulated')).toBeVisible();
});

test('tree controls expand and collapse without changing selection outside the branch', async ({ page }) => {
  await page.goto('/lip-gloss/tree-toggle/');
  const tree = page.locator('[data-lip-tree]');
  await tree.getByRole('button', { name: 'Expand all' }).press('Enter');
  await expect(tree.getByText('latest-manifest.json')).toBeVisible();
  await tree.getByRole('button', { name: 'Collapse all' }).press('Enter');
  await expect(tree.getByText('latest-manifest.json')).toBeHidden();
  await expect(tree.getByRole('status')).toContainText('collapsed');
  await page.goto('/lip-gloss/tree-selection/');
  const file = page.getByRole('checkbox', { name: 'signal.tsv' });
  await file.check();
  await expect(file).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'archived.txt' })).toBeDisabled();
});
