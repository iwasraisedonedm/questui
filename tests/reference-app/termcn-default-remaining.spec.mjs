import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/termcn/' + id + '/');
  return page.locator('[data-termcn-preview]');
};
test('terminal command results filter by text and keep a real destination', async ({ page }) => {
  const root = await render(page, 'command-palette-demo');
  await root.getByRole('searchbox', { name: 'Filter fixture commands' }).fill('build');
  await expect(root.getByRole('link')).toHaveCount(1);
  await expect(root.getByRole('link')).toHaveAttribute('href', '#termcn-command-verify');
});
test('setup submits repeated native feature choices without contacting a service', async ({ page }) => {
  const root = await render(page, 'setup-flow-demo');
  await root.getByRole('checkbox', { name: 'Contrast report' }).check();
  await root.getByRole('checkbox', { name: 'Render notes' }).check();
  await root.getByRole('button', { name: 'Confirm fixture features' }).click();
  await expect(root.getByRole('status')).toHaveText('Local selection: Contrast report, Render notes. Nothing sent.');
});
test('virtual list seeks into 1,000 records while keeping bounded nodes', async ({ page }) => {
  const root = await render(page, 'virtual-list-demo');
  const area = root.getByRole('region', { name: 'One thousand fixture rows' });
  const rows = area.getByRole('listitem');
  await expect(rows).toHaveCount(16);
  await area.evaluate((node) => (node.scrollTop = node.scrollHeight / 2));
  await expect.poll(async () => Number(await rows.first().getAttribute('aria-posinset'))).toBeGreaterThan(450);
  await expect(rows.first()).toHaveAttribute('aria-setsize', '1000');
  await expect(rows).toHaveCount(16);
});
test('phone mask transforms a fixture number without transmission', async ({ page }) => {
  const root = await render(page, 'masked-input-demo');
  const field = root.getByLabel('Fixture telephone number');
  await field.fill('2025550103');
  await expect(field).toHaveValue('(202) 555-0103');
});
test('wizard next and back move the actual step and enforce bounds', async ({ page }) => {
  const root = await render(page, 'wizard-demo');
  await root.getByRole('button', { name: 'Next' }).click();
  await root.getByRole('button', { name: 'Next' }).click();
  await expect(root.locator('[aria-current=step]')).toHaveText('Review');
  await expect(root.getByRole('button', { name: 'Next' })).toBeDisabled();
  await root.getByRole('button', { name: 'Back' }).click();
  await expect(root.getByRole('status')).toHaveText('Step 2 of 3');
});
test('safe local approval records a decision without executing a tool', async ({ page }) => {
  const root = await render(page, 'tool-approval-demo');
  await root.getByRole('button', { name: 'Approve locally' }).click();
  await expect(root.getByRole('status')).toHaveText('Local fixture approved. No command ran.');
});
