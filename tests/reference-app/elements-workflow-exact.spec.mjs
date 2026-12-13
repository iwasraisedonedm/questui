import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-elements-preview]');
test('plan supports actual add, order change, and removal', async ({ page }) => {
  await page.goto('/elements/plan/');
  const p = panel(page);
  await p.getByLabel('New plan step').fill('Review the theme');
  await p.getByRole('button', { name: 'Add step' }).click();
  await expect(p.getByRole('status')).toHaveText('4 ordered steps.');
  await p.getByRole('button', { name: 'Move Review the theme up' }).click();
  await expect(p.locator('[data-copy]').nth(2)).toHaveText('Review the theme');
  await p.getByRole('button', { name: 'Remove Review the theme' }).click();
  await expect(p.getByRole('status')).toHaveText('3 ordered steps.');
});
test('pipeline failures can retry without pretending to advance the stage', async ({ page }) => {
  await page.goto('/elements/pipeline/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Simulate stage failure' }).click();
  await expect(p.getByRole('status')).toHaveText('Inspect draft failed. Retry when ready.');
  await p.getByRole('button', { name: 'Retry current stage' }).click();
  await expect(p.getByRole('status')).toHaveText('Inspect draft is current.');
  await p.getByRole('button', { name: 'Complete current stage' }).click();
  await expect(p.getByRole('status')).toHaveText('Run local checks is current.');
});
test('handoffs and checklists have distinct behaviors', async ({ page }) => {
  await page.goto('/elements/handoff-chain/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Accept and hand off' }).click();
  await expect(p.getByRole('status')).toHaveText('Review is current.');
  await page.goto('/elements/task-list/');
  await p.getByRole('checkbox', { name: /Run local checks/ }).check();
  await expect(p.getByRole('progressbar', { name: 'Completed tasks' })).toHaveAttribute('value', '2');
});
