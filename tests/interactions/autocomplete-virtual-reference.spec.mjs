import { expect, test } from '@playwright/test';

const view = (page) => page.locator('[data-pattern-frame="nine-autocomplete-virtualized-demo"]');

test('virtualized Autocomplete mounts a bounded set and navigates to the true last record', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.goto('/reference-patterns/');
  const field = view(page).getByRole('combobox');
  await field.press('ArrowUp');
  const active = view(page).locator('[role=option][aria-selected=true]');
  await expect(active).toHaveAttribute('aria-setsize', '600');
  await expect(active).toHaveAttribute('aria-posinset', '600');
  expect(await view(page).getByRole('option').count()).toBeLessThan(22);
  await expect(field).toBeFocused();
  await field.press('ArrowUp');
  await expect(active).toHaveAttribute('aria-posinset', '599');
  const id = await active.getAttribute('id');
  await expect(field).toHaveAttribute('aria-activedescendant', id);
  const list = view(page).getByRole('listbox');
  await list.evaluate((el) => {
    el.scrollTop = 0;
    el.dispatchEvent(new Event('scroll'));
  });
  await expect(view(page).locator('[aria-posinset="1"]')).toBeVisible();
  await expect(view(page).locator('[id="' + id + '"]')).toHaveAttribute('aria-selected', 'true');
  await field.press('Escape');
  await expect(field).toHaveValue('');
});

test('the virtual list filters the full source and preserves native fallback', async ({ browser, page, baseURL }) => {
  await page.goto('/reference-patterns/');
  const field = view(page).getByRole('combobox');
  await field.press('ArrowUp');
  const last = view(page).locator('[role=option][aria-selected=true] [data-suggest-label]');
  const value = await last.textContent();
  await field.fill(value);
  await expect(view(page).getByRole('option').first()).toBeVisible();
  await expect(view(page).getByRole('option').first()).toHaveAttribute('aria-posinset', '1');
  await field.press('ArrowDown');
  await field.press('Enter');
  await expect(field).toHaveValue(value);

  const noJS = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const native = await noJS.newPage();
    await native.goto('/reference-patterns/');
    await expect(view(native).locator('datalist option')).toHaveCount(24);
    const input = view(native).locator('input[name=q]');
    await input.fill('Native free text');
    await expect(input).toHaveValue('Native free text');
  } finally {
    await noJS.close();
  }
});
