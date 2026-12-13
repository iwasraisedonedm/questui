import { expect, test } from '@playwright/test';

function luminance(css) {
  const values =
    css
      .match(/[\d.]+/g)
      ?.slice(0, 3)
      .map((n) => Number(n) / 255) ?? [];
  return values
    .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
    .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
}

test('solid native studies retain text contrast in the light palette', async ({ page }) => {
  await page.goto('/reference-patterns/#uiable-button-solid-danger');
  await page.evaluate(() => {
    document.documentElement.dataset.tuiTheme = 'tokyo-night-light';
  });
  for (const tone of ['danger', 'primary', 'success']) {
    const link = page.locator('#uiable-button-solid-' + tone + ' [data-pattern-frame]').getByRole('link');
    await expect(link).toBeVisible();
    await expect
      .poll(async () => {
        const [fg, bg] = await link.evaluate((node) => [
          getComputedStyle(node).color,
          getComputedStyle(node).backgroundColor,
        ]);
        const colors = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
        return (colors[0] + 0.05) / (colors[1] + 0.05);
      })
      .toBeGreaterThanOrEqual(4.5);
  }
});

test('icon-only specimen retains its name and a real local destination', async ({ page }) => {
  await page.goto('/reference-patterns/#uiable-button-icon-primary');
  const example = page.locator('#uiable-button-icon-primary [data-pattern-frame]');
  const link = example.getByRole('link', { name: 'Continue' });
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(example.getByText('Sample run destination reached.')).toBeVisible();
});
