import { expect, test } from '@playwright/test';
const path = process.env.REUI_FILTER_TEST_URL ?? '/reference-variants/';
const f = (page, i) => page.locator('[data-variant-frame="reui-filters-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
const apply = (area) => area.getByRole('button', { name: 'Apply filter' });
test('nested path search finds aliases and applies the underlying attribute', async ({ page }) => {
  const area = f(page, 2);
  await area.getByRole('searchbox', { name: 'Find an attribute' }).fill('deadline');
  await expect(area.getByRole('combobox', { name: 'Attribute', exact: true })).toHaveValue('delivery.target.date');
  await apply(area).press('Enter');
  await expect(area.locator('[data-filter-applied]')).toContainText('delivery.target.date');
});
test('status overflow retains selections and priority', async ({ page }) => {
  const area = f(page, 3);
  await area.locator('summary').press('Enter');
  await area.getByRole('checkbox', { name: 'Blocked' }).check();
  await area.getByRole('combobox', { name: 'Priority' }).selectOption('High');
  await apply(area).press('Enter');
  await expect(area.locator('output')).toContainText('Open, Blocked · High');
});
test('paged directory retains selected IDs through searching and new pages', async ({ page }) => {
  const area = f(page, 4);
  await area.getByRole('checkbox', { name: 'Lee Tang' }).check();
  await area.getByRole('button', { name: 'Next page' }).press('Enter');
  await expect(area.locator('[data-person-info]')).toHaveText('Page 2 of 3');
  await area.getByRole('checkbox', { name: 'Kai Reed' }).check();
  await area.getByRole('searchbox').fill('River');
  await expect(area.getByRole('checkbox', { name: 'River Shaw' })).toBeVisible();
  await expect(area.locator('[data-person-selection]')).toContainText('2 selected');
  await apply(area).press('Enter');
  await expect(area.locator('[data-filter-applied]')).toContainText('person-0, person-5');
});
test('range operator enables its second bound without crossing values', async ({ page }) => {
  const area = f(page, 6);
  await expect(area.getByRole('slider', { name: 'Maximum cost' })).toBeHidden();
  await area.getByRole('combobox', { name: 'Number operator' }).selectOption('between');
  await expect(area.getByRole('slider', { name: 'Maximum cost' })).toBeEnabled();
  await area.getByRole('slider', { name: 'Minimum cost' }).press('End');
  await apply(area).press('Enter');
  await expect(area.locator('[data-filter-applied]')).toHaveText('80–80');
});
test('choice editor and typed drafts commit different kinds of values', async ({ page }) => {
  const choices = f(page, 8);
  await choices.getByRole('radio', { name: 'Region', exact: true }).check();
  await choices.getByRole('combobox', { name: 'Sample region' }).selectOption('Europe');
  await apply(choices).press('Enter');
  await expect(choices.locator('[data-filter-applied]')).toHaveText('Europe');
  const typed = f(page, 9),
    type = typed.getByRole('combobox', { name: 'Field type' });
  await type.selectOption('date');
  await typed.getByLabel('Draft value').fill('2026-10-14');
  await apply(typed).press('Enter');
  await typed.getByLabel('Draft value').fill('2026-10-18');
  await typed.getByRole('button', { name: 'Cancel draft' }).press('Enter');
  await expect(typed.getByLabel('Draft value')).toHaveValue('2026-10-14');
  await expect(typed.locator('output')).toHaveText('date = 2026-10-14');
});
test('builder rules edit and remove using named controls', async ({ page }) => {
  const area = f(page, 11),
    value = area.getByRole('textbox', { name: 'Filter value' });
  await value.fill('open');
  await area.getByRole('button', { name: 'Add rule' }).press('Enter');
  await area.getByRole('button', { name: 'Edit status is open' }).press('Enter');
  await value.fill('closed');
  await area.getByRole('button', { name: 'Update rule' }).press('Enter');
  await expect(area.getByRole('list', { name: 'Applied filters' })).toContainText('status is closed');
  await area.getByRole('button', { name: 'Remove status is closed' }).press('Enter');
  await expect(area.locator('[data-filter-applied]')).toHaveText('0 applied filters.');
});
test('controller state is stable across German and Japanese labels', async ({ page }) => {
  const area = f(page, 12);
  await area.getByRole('button', { name: 'Set closed from host' }).press('Enter');
  const locale = area.getByRole('combobox', { name: 'Display language' });
  await locale.selectOption('de');
  await area.getByRole('button', { name: 'Filter anwenden' }).press('Enter');
  await expect(area.locator('output')).toHaveText('status=closed');
  await locale.selectOption('ja');
  await area.getByRole('button', { name: 'フィルターを適用' }).press('Enter');
  await expect(area.locator('output')).toHaveText('status=closed');
});
