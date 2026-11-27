import { test, expect } from '@playwright/test';

test('worker policy validates, reviews, applies, and discards at 320px without network requests', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto('/flagships/infrastructure/');
  const root = page.getByRole('region', { name: 'Worker queue policy' });
  const concurrency = root.getByRole('spinbutton', { name: 'Concurrent jobs' });
  const retries = root.getByRole('spinbutton', { name: 'Retry limit' });
  const rollout = root.getByRole('combobox', { name: 'Rollout strategy' });
  const review = root.getByRole('button', { name: 'Review changes' });
  const dialog = root.getByRole('dialog', { name: 'Review Worker execution policy' });
  const status = root.locator('[data-staged-status]');
  const requests = [];
  page.on('request', (request) => requests.push(request.url()));

  await review.press('Enter');
  await expect(status).toHaveText('No changes to review.');
  await concurrency.fill('17');
  await review.press('Enter');
  await expect(concurrency).toBeFocused();
  await expect(concurrency).toHaveAttribute('aria-invalid', 'true');
  await expect(dialog).toBeHidden();

  await concurrency.fill('8');
  await rollout.selectOption('immediate');
  await review.press('Enter');
  await expect(concurrency).toHaveAccessibleDescription(/Immediate rollout supports at most 4 concurrent jobs/);
  await expect(concurrency).toBeFocused();
  await expect(dialog).toBeHidden();
  await rollout.selectOption('canary');
  await retries.fill('0');
  await review.press('Enter');
  await expect(dialog.getByRole('listitem')).toHaveText(['Concurrent jobs: 4 → 8', 'Retry limit: 2 → 0']);
  await expect(dialog.getByRole('button', { name: 'Keep editing' })).toBeFocused();
  await expect(root.locator('[data-policy-concurrency]')).toHaveText('4');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  await page.keyboard.press('Escape');
  await expect(review).toBeFocused();
  await expect(retries).toHaveValue('0');

  await review.press('Enter');
  await dialog.getByRole('button', { name: 'Apply changes' }).press('Enter');
  await expect(status).toHaveText('Changes applied.');
  await expect(root.locator('[data-policy-concurrency]')).toHaveText('8');
  await expect(root.locator('[data-policy-retries]')).toHaveText('0');
  await concurrency.fill('4');
  await rollout.selectOption('immediate');
  await review.press('Enter');
  await expect(dialog.getByRole('listitem')).toHaveText([
    'Concurrent jobs: 8 → 4',
    'Rollout strategy: Canary rollout → Immediate rollout',
  ]);
  await dialog.getByRole('button', { name: 'Discard changes' }).press('Enter');
  await expect(status).toHaveText('Changes discarded.');
  await expect(concurrency).toHaveValue('8');
  await expect(retries).toHaveValue('0');
  await expect(rollout).toHaveValue('canary');
  expect(requests).toEqual([]);
  await page.reload();
  await expect(root.locator('[data-policy-concurrency]')).toHaveText('4');
});

test('StagedForm supports text trimming and an immutable, vetoable apply event', async ({ page }) => {
  await page.goto('/components/#component-staged-form');
  const root = page.locator('[data-component-entry="staged-form"] tui-staged-form');
  const field = root.getByRole('textbox', { name: 'Release label' });
  const review = root.getByRole('button', { name: 'Review changes' });
  const dialog = root.getByRole('dialog', { name: 'Review Release policy' });
  await root.evaluate((node) => {
    node.addEventListener('tui-staged-form-before-apply', (event) => {
      if (event.detail.values.label === 'Denied') event.preventDefault();
    });
    node.addEventListener('tui-staged-form-apply', (event) => {
      const detail = event.detail;
      node.dataset.applied = JSON.stringify(detail);
      node.dataset.immutable = [detail, detail.values, detail.changes, detail.changes[0]]
        .every(Object.isFrozen)
        .toString();
    });
  });
  await field.fill('   ');
  await review.press('Enter');
  await expect(field).toHaveAccessibleDescription('Enter a value.');
  await field.fill(' Denied ');
  await review.press('Enter');
  await expect(dialog.getByRole('listitem')).toHaveText('Release label: Stable → Denied');
  await dialog.getByRole('button', { name: 'Apply changes' }).press('Enter');
  await expect(dialog.getByRole('status')).toHaveText('Changes were not applied.');
  await expect(root).not.toHaveAttribute('data-applied');
  await dialog.getByRole('button', { name: 'Keep editing' }).press('Enter');
  await expect(field).toHaveValue(' Denied ');
  await field.fill('  Candidate  ');
  await review.press('Enter');
  await dialog.getByRole('button', { name: 'Apply changes' }).press('Enter');
  await expect(field).toHaveValue('Candidate');
  await expect(root).toHaveAttribute(
    'data-applied',
    '{"values":{"label":"Candidate","count":2},"changes":[{"name":"label","previousValue":"Stable","value":"Candidate"}]}',
  );
  await expect(root).toHaveAttribute('data-immutable', 'true');
});

test('no JavaScript leaves the initial staged policy readable and cannot submit', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4323/flagships/infrastructure/');
    const root = page.getByRole('region', { name: 'Worker queue policy' });
    await expect(root.getByRole('spinbutton', { name: 'Concurrent jobs' })).toHaveValue('4');
    await expect(root.getByRole('button', { name: 'Review changes' })).toBeDisabled();
    await expect(root.getByText('JavaScript is required to review changes. Nothing is submitted.')).toBeVisible();
  } finally {
    await context.close();
  }
});
