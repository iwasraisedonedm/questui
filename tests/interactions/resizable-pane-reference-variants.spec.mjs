import { test, expect } from '@playwright/test';

test('nested panes stay independent and stack only the outer split on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 });
  await page.goto('/reference-patterns/#panes-nested');
  const root = page.locator('[data-pattern-frame="panes-nested"]');
  const outer = root.getByRole('slider', { name: 'Service index width' });
  const inner = root.getByRole('slider', { name: 'Queue summary height' });
  await expect(outer).toHaveValue('50');
  await expect(inner).toHaveValue('25');
  await outer.press('ArrowRight');
  await expect(outer).toHaveValue('51');
  await expect(inner).toHaveValue('25');
  await inner.press('End');
  await expect(inner).toHaveValue('75');
  await expect(outer).toHaveValue('51');
  await page.setViewportSize({ width: 320, height: 850 });
  await expect(outer).toBeHidden();
  await expect(inner).toBeVisible();
  await inner.press('Home');
  await expect(inner).toHaveValue('20');
  await expect(root.getByText('Selected job')).toBeVisible();
});

test('bare seam and marked grip drag the same bounded values as the native range', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 });
  await page.goto('/reference-patterns/#panes-block');
  for (const [id, label, axis] of [
    ['panes-block', 'Summary height', 'y'],
    ['panes-handle', 'Workspace rail width', 'x'],
  ]) {
    const root = page.locator('[data-pattern-frame="' + id + '"]');
    const slider = root.getByRole('slider', { name: label });
    const seam = root.locator('[data-pane-handle]');
    await seam.scrollIntoViewIfNeeded();
    await expect(slider).toHaveValue('25');
    await expect(seam).toBeVisible();
    expect(await seam.getAttribute('data-pane-seam')).toBe(axis === 'y' ? 'true' : null);
    const { x, y, width, height } = await seam.boundingBox();
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(x + width / 2 + (axis === 'x' ? 100 : 0), y + height / 2 + (axis === 'y' ? 100 : 0), {
      steps: 5,
    });
    await page.mouse.up();
    expect(Number(await slider.inputValue())).toBeGreaterThan(25);
    await slider.press('Home');
    await expect(slider).toHaveValue('20');
    await slider.press('End');
    await expect(slider).toHaveValue('75');
  }
});
