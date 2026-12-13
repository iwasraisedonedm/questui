import { expect, test } from '@playwright/test';

const preview = (page, id) => page.locator(`[data-pattern-frame="uiable-button-group-${id}"]`);

test('connected conversation disclosure tabs to its native commands and Escape returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/reference-patterns/');
  const panel = preview(page, 'dropdown');
  const trigger = panel.locator('summary');
  await expect(trigger).toHaveAccessibleName('More conversation actions');
  await trigger.press('Enter');
  await trigger.press('Tab');
  await expect(panel.getByRole('button', { name: 'Mute conversation' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(panel.getByRole('button', { name: 'Mute conversation' })).toBeHidden();
});

test('connected task disclosure leaves native validation to its own form', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 780 },
  });
  try {
    const page = await context.newPage();
    await page.goto('/reference-patterns/');
    const panel = preview(page, 'popover');
    const trigger = panel.locator('summary');
    await trigger.press('Enter');
    const field = panel.getByRole('textbox', { name: 'Task description' });
    await expect(field).toBeVisible();
    await panel.getByRole('button', { name: 'Save task' }).press('Enter');
    await expect(field).toBeFocused();
    await expect(field).toHaveAccessibleDescription('Describe the work. This preview does not create a task.');
  } finally {
    await context.close();
  }
});
