import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const example = (page, name) => page.locator(`article[data-component-entry="${name}"]`);

test('tree ownership, typeahead, and collapse preserve a single visible tab stop', async ({ page }) => {
  await page.goto('/components/');
  const tree = example(page, 'tree-view').getByRole('tree', { name: 'Project files' });
  const src = tree.getByRole('treeitem', { name: 'src', exact: true });
  await src.press('ArrowRight');
  await expect(src.getByRole('group')).toBeVisible();
  await src.press('ArrowRight');
  await expect(src.getByRole('treeitem', { name: 'index.astro' })).toBeFocused();
  await page.keyboard.press('s');
  await expect(src.getByRole('treeitem', { name: 'styles.css' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(src).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(src).toHaveAttribute('aria-expanded', 'false');
  await expect(tree.locator('[role="treeitem"][tabindex="0"]')).toHaveCount(1);
});

test('combobox preserves text editing, reopens without a mouse, and names the popup', async ({ page }) => {
  await page.goto('/components/');
  const sample = example(page, 'combo-box');
  const input = sample.getByRole('combobox', { name: 'Framework' });
  await input.fill('Tailwind');
  await input.press('End');
  expect(await input.evaluate((el) => el.selectionStart)).toBe(8);
  await input.press('Home');
  expect(await input.evaluate((el) => el.selectionStart)).toBe(0);
  await input.press('Escape');
  await expect(input).toHaveValue('Astro');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await input.press('ArrowDown');
  await expect(sample.getByRole('listbox', { name: 'Framework' })).toBeVisible();
  await expect(input).toBeFocused();
  const active = await input.getAttribute('aria-activedescendant');
  await expect(sample.getByRole('option', { name: /Astro/ })).toHaveAttribute('id', active ?? '');
});

test('native controls and content remain usable before scripts initialize', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/components/');
    const combo = example(page, 'combo-box');
    const select = combo.getByRole('combobox', { name: 'Framework' });
    await expect(select).toHaveValue('astro');
    await select.selectOption('tailwind');
    expect(await combo.locator('form').evaluate((f) => new FormData(f).get('framework'))).toBe('tailwind');
    const tabs = example(page, 'tabs');
    await expect(tabs.getByRole('tablist')).toHaveCount(0);
    await expect(tabs.getByRole('heading', { name: 'Events', exact: true })).toBeVisible();
    const tree = example(page, 'tree-view');
    await expect(tree.getByRole('tree')).toHaveCount(0);
    await tree.getByText('src', { exact: true }).press('Enter');
    await expect(tree.getByText('index.astro', { exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test('tooltip is hoverable, Escape dismisses it without moving focus, and reentry restores it', async ({ page }) => {
  await page.goto('/components/');
  const sample = example(page, 'tooltip');
  const tip = sample.locator('[role="tooltip"]');
  const trigger = sample.getByRole('button').first();
  await trigger.focus();
  await expect(tip).toBeVisible();
  await trigger.press('Escape');
  await expect(tip).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.blur();
  await expect(sample.locator('[data-tui-tooltip-dismissed]')).toHaveCount(0);
  await trigger.hover();
  await tip.hover();
  await expect(tip).toBeVisible();
});

test('semantic structure and names pass scoped axe checks in open states', async ({ page }) => {
  await page.goto('/components/');
  await example(page, 'tree-view').getByRole('treeitem', { name: 'src' }).press('ArrowRight');
  await example(page, 'combo-box').getByRole('combobox', { name: 'Framework' }).click();
  const result = await new AxeBuilder({ page })
    .include(
      'article[data-component-entry="tree-view"],article[data-component-entry="tabs"],article[data-component-entry="combo-box"]',
    )
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(result.violations.map((issue) => [issue.id, issue.nodes.map((node) => node.target)])).toEqual([]);
});

test('Escape closes a focused tooltip inside a disclosure before closing the disclosure', async ({ page }) => {
  await page.goto('/components/');
  const tooltip = example(page, 'tooltip').locator('[data-tui-tooltip]');
  const popover = example(page, 'popover').locator('details').first();
  await popover.locator('summary').press('Enter');
  await tooltip.evaluate((node) =>
    document.querySelector('article[data-component-entry="popover"] details[open] .tui-popover__content')?.append(node),
  );
  const help = popover.getByRole('button', { name: 'Help' });
  await help.focus();
  await expect(popover.getByRole('tooltip')).toBeVisible();
  await help.press('Escape');
  await expect(popover.getByRole('tooltip')).toHaveCount(0);
  await expect(popover).toHaveAttribute('open', '');
  await help.press('Escape');
  await expect(popover).not.toHaveAttribute('open', '');
  await expect(popover.locator('summary')).toBeFocused();
});
