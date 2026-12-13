import { test, expect } from '@playwright/test';

async function open(page, slug) {
  const r = await page.goto('/bubble-tea/' + slug + '/');
  expect(r?.status()).toBe(200);
  return page.locator('[data-bubble-tea-preview]');
}
test('spinner animation is optional and can be paused', async ({ page }) => {
  const root = await open(page, 'spinner-style-jump');
  const motion = root.getByRole('button', { name: 'Play animation' });
  const glyph = root.locator('[data-glyph]');
  const first = (await glyph.textContent()) ?? '';
  await motion.click();
  await expect.poll(() => glyph.textContent()).not.toBe(first);
  await root.getByRole('button', { name: 'Pause animation' }).click();
  await expect(root.getByRole('status')).toContainText('Paused at frame');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(motion).toBeDisabled();
  const paused = (await glyph.textContent()) ?? '';
  await root.getByRole('button', { name: 'Step frame' }).click();
  await expect(glyph).not.toHaveText(paused);
});
test('all four plans start partway through and complete their own actions', async ({ page }) => {
  for (const [id, result] of [
    ['garden', 'Bed layout ready'],
    ['market', 'Market route ready'],
    ['reading', 'Reading list ready'],
    ['friends', 'Meetup details ready'],
  ]) {
    const root = await open(page, 'planning-' + id);
    await expect(root.getByRole('progressbar')).toHaveAttribute('value', '50');
    await root.getByRole('button', { name: 'Complete step' }).click();
    await expect(root.getByRole('status')).toHaveText(result);
    const restart = root.getByRole('button', { name: 'Restart plan' });
    await expect(restart).toBeFocused();
    await restart.click();
    await expect(root.getByRole('progressbar')).toHaveAttribute('value', '0');
  }
});
test('cursor variants render their preset and follow grapheme-safe editor input', async ({ page }) => {
  const root = await open(page, 'caret-underline');
  await expect(root.locator('bt-cursor-study')).toHaveAttribute('data-shape', 'underline');
  await root.getByRole('combobox', { name: 'Shape' }).selectOption('bar');
  await expect(root.locator('bt-cursor-study')).toHaveAttribute('data-shape', 'bar');
  const editor = root.getByRole('textbox', { name: 'Editor text' });
  await editor.fill('A🧪界');
  await editor.press('Home');
  await editor.press('ArrowRight');
  await expect(root.locator('[data-cell]')).toHaveText('🧪');
});
test('grocery title, paging, filter and inserted item are independent', async ({ page }) => {
  const root = await open(page, 'grocery-no-title');
  await expect(root.getByRole('heading', { name: /GROCERY/ })).toHaveCount(0);
  await root.getByRole('checkbox', { name: 'Title', exact: true }).check();
  await expect(root.getByRole('heading', { name: /GROCERY/ })).toBeVisible();
  await root.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(root.getByText('Page 2 of 2')).toBeVisible();
  await root.getByRole('searchbox').fill('oat');
  await expect(root.getByRole('status')).toHaveText('2 results');
  await root.getByRole('button', { name: 'Insert grocery' }).click();
  await expect(root.getByText('Ginger', { exact: true })).toBeVisible();
  await expect(root.getByRole('status')).toContainText('Added Ginger');
  await root.getByRole('checkbox', { name: 'Pagination' }).uncheck();
  await expect(root.getByRole('button', { name: 'Next', exact: true })).toHaveCount(0);
  await expect(root.getByRole('list', { name: 'Grocery results' }).getByRole('listitem')).toHaveCount(7);
});
