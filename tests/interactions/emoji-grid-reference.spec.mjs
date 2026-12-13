import { expect, test } from '@playwright/test';
const scope = (page, id) => page.locator('[data-pattern-frame="nine-emoji-picker-' + id + 'demo"]');

test('inline emoji search filters native choices and grid arrows do not commit', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/reference-patterns/');
  const view = scope(page, ''),
    search = view.getByRole('searchbox', { name: 'Search emoji' });
  const native = view.locator('select[name=reaction]');
  const grid = view.getByRole('grid', { name: 'Emoji choices' });
  await search.press('ArrowDown');
  await expect(grid.getByRole('button', { name: 'Grinning face', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(grid.getByRole('button', { name: 'Slightly smiling face' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(grid.getByRole('button', { name: 'Face with tears of joy' })).toBeFocused();
  await expect(native).toHaveValue('');
  await search.fill('deploy');
  await expect(grid.getByRole('button')).toHaveCount(1);
  await search.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(native).toHaveValue('🚀');
  await expect(grid.getByRole('gridcell', { selected: true }).getByRole('button')).toHaveAccessibleName('Rocket');
  await search.fill('no such emoji');
  await expect(view.getByText('No matching emoji.')).toBeVisible();
  await expect(native).toHaveValue('🚀');
});

test('popover focus follows opening, selection and Escape; no-script input stays native', async ({
  page,
  browser,
}, info) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/reference-patterns/');
  const view = scope(page, 'popover-'),
    trigger = view.getByRole('button', { name: /Choose a reaction/ });
  const search = view.getByRole('searchbox', { name: 'Search emoji' });
  await trigger.click();
  await expect(search).toBeFocused();
  await search.fill('sparkles');
  await search.press('ArrowDown');
  await page.keyboard.press('Space');
  await expect(trigger).toContainText('✨ Sparkles');
  await expect(trigger).toBeFocused();
  await expect(search).toBeHidden();
  await trigger.press('Enter');
  await expect(search).toHaveValue('');
  await search.fill('rocket');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(view.locator('select')).toHaveValue('✨');
  const nojs = await browser.newPage({ javaScriptEnabled: false, baseURL: info.project.use.baseURL });
  try {
    await nojs.goto('/reference-patterns/');
    const plain = scope(nojs, 'popover-');
    await expect(plain.getByRole('button', { name: /Choose a reaction/ })).toHaveCount(0);
    await plain.getByRole('combobox', { name: 'Emoji choices' }).selectOption('🎉');
    await expect(plain.getByRole('combobox', { name: 'Emoji choices' })).toHaveValue('🎉');
  } finally {
    await nojs.close();
  }
});
