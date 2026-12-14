import tokens from '../../packages/ui/src/design-tokens.json' with { type: 'json' };
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { catalogCategories } from '../../apps/docs/src/lib/catalog-categories.mjs';
import { openComponentCategory } from '../helpers/component-route.mjs';

const { themes } = tokens;
const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const requiredTokens = [
  '--tui-bg',
  '--tui-panel',
  '--tui-raised',
  '--tui-line',
  '--tui-control-line',
  '--tui-fg',
  '--tui-muted',
  '--tui-accent',
  '--tui-danger',
  '--tui-warning',
  '--tui-success',
];

async function assertNoAxeViolations(page, label) {
  const result = await new AxeBuilder({ page }).withTags(axeTags).analyze();
  const violations = result.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
  }));
  expect(violations, `${label} WCAG 2.2 AA violations: ${JSON.stringify(violations)}`).toEqual([]);
}

test('every main category passes WCAG 2.2 AA automated checks in the default theme', async ({ page }) => {
  test.setTimeout(600_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.mouse.move(0, 0);

  for (const category of catalogCategories) {
    const response = await page.goto(`/components/browse/${category.id}/`);
    expect(response?.ok(), `${category.id} category route`).toBe(true);
    await assertNoAxeViolations(page, category.id);
  }
});

test('all supported themes expose required roles and pass AA checks on representative categories', async ({ page }) => {
  test.setTimeout(600_000);
  const representativeCategories = [
    'interface',
    'forms-workflows',
    'data-charts',
    'developer-tools',
    'layouts-content',
  ];
  for (const categoryId of representativeCategories) {
    for (const theme of themes) {
      await page.goto(`/components/browse/${categoryId}/`);
      await page.locator('html').evaluate((html, value) => {
        html.dataset.tuiTheme = value;
      }, theme);
      const missing = await page.evaluate((tokensToCheck) => {
        const style = getComputedStyle(document.documentElement);
        return tokensToCheck.filter((token) => !style.getPropertyValue(token).trim());
      }, requiredTokens);
      expect(missing, `${categoryId}/${theme} theme tokens`).toEqual([]);
      await assertNoAxeViolations(page, `${categoryId}/${theme}`);
    }
  }
});

test('interactive targets meet 24 CSS pixels and focus stays visible across themes', async ({ page }) => {
  test.setTimeout(180_000);
  const targets = [];
  for (const category of catalogCategories) {
    await page.goto(`/components/browse/${category.id}/`);
    targets.push(
      ...(await page.evaluate(() => {
        const selector = [
          '.tui-action-button',
          '.tui-control',
          '.tui-choice',
          '.tui-toggle',
          '.tui-tabs__list button:not(:disabled)',
          '.tui-navigation a',
          '.tui-breadcrumbs a[href]',
          '.tui-menu summary',
          '.tui-accordion summary',
          '.tui-popover summary',
          '.tui-tree-view [role="treeitem"][tabindex="0"]',
          '.tui-date-picker__trigger',
          '.tui-codeblock__copy',
          '.tui-dialog-trigger',
          '.tui-view[tabindex="0"]',
        ].join(',');
        return [...document.querySelectorAll(selector)]
          .filter((element) => element.getClientRects().length)
          .map((element) => ({
            name: element.getAttribute('aria-label') ?? element.textContent?.trim().slice(0, 32) ?? element.tagName,
            width: element.getBoundingClientRect().width,
            height: element.getBoundingClientRect().height,
          }))
          .filter((target) => target.width < 24 || target.height < 24);
      })),
    );
  }
  expect(targets, `undersized interactive targets: ${JSON.stringify(targets)}`).toEqual([]);

  const dialog = await openComponentCategory(page, 'dialog');
  const trigger = dialog.getByRole('button', { name: 'Review action' });
  for (const theme of themes) {
    await page.locator('html').evaluate((html, value) => {
      html.dataset.tuiTheme = value;
    }, theme);
    await trigger.focus();
    const focus = await trigger.evaluate((target) => {
      const style = getComputedStyle(target);
      return {
        visible: target.matches(':focus-visible'),
        outline: style.outlineStyle,
        width: parseFloat(style.outlineWidth),
      };
    });
    expect(focus.visible, `${theme} keyboard focus visibility`).toBe(true);
    expect(focus.outline, `${theme} focus style`).toBe('solid');
    expect(focus.width, `${theme} focus width`).toBeGreaterThanOrEqual(2);
  }
});

test('reduced motion preserves usable controls and stops decorative animation across categories', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const actions = await openComponentCategory(page, 'spinner');
  const spinner = actions.locator('.tui-spinner');
  const glyphSpinner = actions.locator('.tui-spinner__glyph');
  const block = page.locator('[data-component-entry="loader"] .tui-loader--blocks i').first();
  await expect.poll(() => spinner.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  await expect.poll(() => glyphSpinner.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  await expect.poll(() => block.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');

  const overlay = await openComponentCategory(page, 'tooltip');
  const tooltip = overlay.locator('.tui-tooltip__content');
  await expect
    .poll(() => tooltip.evaluate((element) => parseFloat(getComputedStyle(element).transitionDuration)))
    .toBeLessThanOrEqual(0.00001);
  const drawer = page.locator('article[data-component-entry="drawer"]');
  await drawer.getByRole('button', { name: 'Open right details' }).click();
  await expect
    .poll(() =>
      drawer
        .getByRole('dialog', { name: 'right session details' })
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe('none');
});
