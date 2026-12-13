import { expect, test } from '@playwright/test';

const scope = (page) => page.locator('[data-pattern-frame="uiable-select-align-item"]');
const boxes = (field) =>
  field.evaluate((e) => {
    const select = e.getBoundingClientRect(),
      option = e.selectedOptions[0].getBoundingClientRect();
    return {
      centerDistance: Math.abs(select.top + select.height / 2 - option.top - option.height / 2),
      top: option.top,
      bottom: option.bottom,
    };
  });

test('alignment switch moves the actual selected option without changing its value', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 840 });
  await page.goto('/reference-patterns/');
  const item = scope(page),
    field = item.getByRole('combobox', { name: 'Fruit' }),
    mode = item.getByRole('switch', { name: 'Align selected item with trigger' });
  await field.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(mode).toBeChecked();
  await field.click();
  await expect(field).toHaveJSProperty('value', 'banana');
  await expect.poll(async () => (await boxes(field)).centerDistance).toBeLessThan(2);
  await page.keyboard.press('Escape');
  await mode.press('Space');
  await field.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await field.click();
  expect((await boxes(field)).centerDistance).toBeGreaterThan(10);
  await expect(field).toHaveValue('banana');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(field).toHaveValue('blueberry');
  await mode.press('Space');
  await field.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await field.click();
  await expect.poll(async () => (await boxes(field)).centerDistance).toBeLessThan(2);
  await page.keyboard.press('Escape');
  await expect(field).toHaveValue('blueberry');
});

test('short viewports and no scripts retain ordinary native selection', async ({ page, browser }, info) => {
  await page.setViewportSize({ width: 320, height: 380 });
  await page.goto('/reference-patterns/');
  const item = scope(page);
  await expect(item.getByRole('switch')).toHaveCount(0);
  await item.getByRole('combobox', { name: 'Fruit' }).selectOption('pineapple');
  await expect(item.getByRole('combobox', { name: 'Fruit' })).toHaveValue('pineapple');
  const nojs = await browser.newPage({ javaScriptEnabled: false, baseURL: info.project.use.baseURL });
  try {
    await nojs.goto('/reference-patterns/');
    const item = scope(nojs),
      field = item.getByRole('combobox', { name: 'Fruit' });
    await expect(item.getByRole('switch')).toHaveCount(0);
    await expect(field).toHaveAttribute('name', 'fruit');
    await field.selectOption('apple');
    await expect(field).toHaveValue('apple');
  } finally {
    await nojs.close();
  }
});
