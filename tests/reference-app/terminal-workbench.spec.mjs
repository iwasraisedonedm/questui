import { expect, test } from '@playwright/test';

test('terminal workbench composes escaped fixture output, log, banner, prompt and keyboard guide', async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/terminal-workbench/');
    await expect(page.getByRole('heading', { name: 'Terminal Workbench' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'ASCII art: TUI DEMO' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Fixture output lines' })).toContainText('No shell is attached.');
    await expect(page.getByRole('region', { name: 'Fixture activity log' })).toContainText(
      'Loaded deterministic fixture.',
    );
    await expect(page.getByText('Move between controls')).toBeVisible();
    await expect(page.locator('.tui-prompt-line code')).toHaveText('status');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('replay is explicitly local and history filtering stays separate', async ({ page }) => {
  await page.goto('/terminal-workbench/');
  const form = page.locator('[data-command-form]');
  const input = form.getByRole('textbox', { name: 'Fixture command' });
  const button = form.getByRole('button', { name: 'Replay command' });
  const result = page.locator('[data-terminal-result]');
  await button.focus();
  await button.press('Enter');
  await expect(result).toHaveText('Ready for a fixture command.');
  await input.fill('HELP');
  await input.press('Tab');
  await expect(button).toBeFocused();
  await button.press('Enter');
  await expect(result).toHaveText('Available fixture commands: help, status.');
  await input.fill('<b>status</b>');
  await button.press('Enter');
  await expect(result).toHaveText('Unknown fixture command. Try help or status.');
  await expect(input).toHaveValue('<b>status</b>');

  const search = page.getByRole('searchbox', { name: 'Filter commands' });
  await search.fill('status');
  await expect(page.locator('[data-history-row]:visible')).toHaveCount(1);
  await expect(page.locator('[data-history-row]:visible [data-command]')).toHaveText('status');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          document.body.dataset.copiedFixture = text;
        },
      },
    });
  });
  await page.locator('[data-history-row]:visible').getByRole('button', { name: 'Copy' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-copied-fixture', 'status');
  await expect(result).toHaveText('Unknown fixture command. Try help or status.');
  await expect(page).toHaveURL(/terminal-workbench\/$/);
});
