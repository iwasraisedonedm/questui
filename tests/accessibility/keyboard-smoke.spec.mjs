import { expect, test } from '@playwright/test';

test('first keyboard stop skips repeated navigation without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 760 } });
  try {
    const page = await context.newPage();
    for (const [route, id] of [
      ['/', 'main-content'],
      ['/components/browse/', 'main-content'],
      ['/components/browse/forms-workflows/', 'main-content'],
      ['/design-system/', 'main-content'],
      ['/catalog/', 'main-content'],
      ['/widgets/monochrome-atlas/', 'main-content'],
    ]) {
      await page.goto(route);
      const skip = page.getByRole('link', { name: 'Skip to content', exact: true });
      await expect(skip).toHaveAttribute('href', `#${id}`);
      await page.keyboard.press('Tab');
      await expect(skip).toBeFocused();
      await expect(skip).toHaveCSS('clip-path', 'none');
      await page.keyboard.press('Enter');
      const content = page.locator(`#${id}`);
      await expect(content).toHaveCount(1);
      await expect(content).toBeFocused();
    }
  } finally {
    await context.close();
  }
});

test('native keyboard entry, selection and dismissal work for form and dialog', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await page.goto('/components/browse/forms-workflows/');
  const datePicker = page.locator('#component-date-picker');
  const trigger = datePicker.getByRole('button', { name: 'Choose release date' });
  const selected = datePicker.getByRole('gridcell', { selected: true }).getByRole('button');
  await trigger.press('Enter');
  await expect(selected).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(datePicker.locator('[data-tui-date-value="2026-06-16"]')).toBeFocused();
  await expect(selected).toHaveAttribute('data-tui-date-value', '2026-06-15');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();

  await page.goto('/components/browse/interface/');
  const dialogTrigger = page.getByRole('button', { name: 'Review action' });
  await dialogTrigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Confirm action' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close dialog' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(dialogTrigger).toBeFocused();
});
