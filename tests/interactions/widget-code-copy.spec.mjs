import { expect, test } from '@playwright/test';

test('widget usage remains manually copyable when clipboard permission is unavailable', async ({ page }) => {
  await page.goto('/widgets/monochrome-atlas/');
  const registry = page.locator('#widget-registry');
  await registry.locator('summary').click();
  const button = registry.getByRole('button', { name: 'Copy Astro usage for diagram 1', exact: true });
  await expect(button.locator('..').getByRole('status')).toBeEmpty();
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => Promise.reject(new DOMException('Denied', 'NotAllowedError')) },
    });
  });
  await button.click();
  const fallback = registry.getByRole('textbox', { name: 'Astro usage for diagram 1' });
  await expect(fallback).toBeVisible();
  await expect(fallback).toHaveValue(/WidgetDiagram\.astro/);
  await expect(button.locator('..').getByRole('status')).toContainText('press Ctrl+C or Command+C');
  await expect(fallback).toBeFocused();
  expect(await fallback.evaluate((element) => [element.selectionStart, element.selectionEnd])).toEqual([
    0,
    (await fallback.inputValue()).length,
  ]);
});

test('widget usage copy includes the active theme and stylesheet import', async ({ page }) => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/widgets/monochrome-atlas/');
  await page.getByRole('combobox', { name: 'Color scheme', exact: true }).selectOption('nord-light');
  const registry = page.locator('#widget-registry');
  await registry.locator('summary').click();
  await registry.getByRole('button', { name: 'Copy Astro usage for diagram 1', exact: true }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('import "@questicles/questui/styles.css"');
  expect(copied).toContain('data-tui-theme="nord-light"');
  expect(copied).toContain('<WidgetDiagram id={1} />');
});
