import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { componentCategoryRoute } from '../helpers/component-route.mjs';

const entry = (page, slug) => page.locator(`article[data-component-entry="${slug}"]`);

test.beforeEach(async ({ page }, testInfo) => {
  const source = readFileSync(testInfo.file, 'utf8');
  const declarations = [...source.matchAll(/test\(\s*(['"])(.*?)\1\s*,/gs)];
  const declaration = declarations.find((match) => match[2] === testInfo.title);
  if (!declaration) throw new Error(`Could not find source for component test "${testInfo.title}".`);
  const after = source.slice(declaration.index + declaration[0].length);
  const nextTest = after.search(/^\s*test(?:\.(?:skip|only))?\(/m);
  const body = nextTest < 0 ? after : after.slice(0, nextTest);
  const slug = body.match(/entry\(page,\s*['"]([^'"]+)['"]\)/)?.[1];
  await page.goto(slug ? componentCategoryRoute(slug) : '/design-system/');
});

test('combobox skips disabled options, announces empty results, closes on Tab, and restores or submits values', async ({
  page,
}) => {
  const preview = entry(page, 'combo-box');
  const input = preview.getByRole('combobox', { name: 'Framework' });
  const value = preview.locator('[data-tui-combobox-value]');
  const list = preview.getByRole('listbox');
  const disabled = preview.locator('[data-tui-combobox-option][data-value="legacy"]');

  await expect(input).toHaveValue('Astro');
  await expect(value).toHaveValue('astro');
  await input.click();
  await input.fill('');
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await expect(input).not.toHaveAttribute('aria-activedescendant', await disabled.getAttribute('id'));
  const tailwind = preview.locator('[data-tui-combobox-option][data-value="tailwind"]');
  await input.press('ArrowDown');
  await expect(input).toHaveAttribute('aria-activedescendant', await tailwind.getAttribute('id'));
  await disabled.dispatchEvent('click');
  await expect(value).toHaveValue('');

  await input.fill('no-such-framework');
  await expect(preview.getByRole('status')).toHaveText('No matching options.');
  await expect(list).toBeHidden();
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await input.press('Enter');
  await input.press('Escape');
  await expect(input).toHaveValue('Astro');
  await expect(value).toHaveValue('astro');

  await input.fill('Tailwind');
  await input.press('Enter');
  await expect(input).toHaveValue('Tailwind CSS');
  await expect(value).toHaveValue('tailwind');
  await input.click();
  await expect(list).toBeVisible();
  await input.press('Tab');
  await expect(list).toBeHidden();
});

test('date picker honors inclusive bounds, keyboard edges, impossible ranges, and form reset', async ({ page }) => {
  const preview = entry(page, 'date-picker');
  const input = preview.getByRole('textbox', { name: 'Release date' });
  const trigger = preview.getByRole('button', { name: 'Choose release date' });
  await expect(input).toHaveValue('2026-06-15');
  await expect(preview.locator('[data-tui-date-value]')).toHaveCount(0);
  await input.evaluate((element) =>
    element.addEventListener('change', () => {
      window.datePickerChange = element.value;
    }),
  );
  await trigger.click();
  const calendar = preview.getByRole('dialog', { name: /June 2026/ });
  await expect(calendar).toBeVisible();
  const selected = calendar.getByRole('gridcell', { selected: true });
  await expect(selected).toHaveCount(1);
  await expect(selected.getByRole('button')).toHaveAttribute('data-tui-date-value', '2026-06-15');
  await expect(selected.getByRole('button')).not.toHaveAttribute('aria-pressed');
  await expect(calendar.getByRole('button', { name: 'Previous month' })).toBeDisabled();
  await expect(calendar.getByRole('button', { name: 'Next month' })).toBeDisabled();
  await calendar.getByRole('button', { name: /Wednesday, June 10, 2026/ }).click();
  await expect(input).toHaveValue('2026-06-10');
  await expect.poll(() => page.evaluate(() => window.datePickerChange)).toBe('2026-06-10');

  await trigger.click();
  const minimum = calendar.getByRole('button', { name: /Wednesday, June 10, 2026/ });
  await minimum.focus();
  await minimum.press('ArrowLeft');
  await expect(minimum).toBeFocused();
  await minimum.press('ArrowRight');
  await expect(calendar.getByRole('button', { name: /Thursday, June 11, 2026/ })).toBeFocused();
  await expect(selected.getByRole('button')).toHaveAttribute('data-tui-date-value', '2026-06-10');
  await expect(input).toHaveValue('2026-06-10');
  await calendar.press('Escape');
  await expect(calendar).toBeHidden();
  await expect(trigger).toBeFocused();

  const unavailable = preview.locator('.tui-date-calendar').nth(1);
  await preview.getByRole('button', { name: 'Choose unavailable date' }).click();
  await expect(unavailable).toBeVisible();
  await expect(unavailable.getByRole('button', { name: 'Previous month' })).toBeDisabled();
  await expect(unavailable.getByRole('button', { name: 'Next month' })).toBeDisabled();
  await expect(unavailable.getByRole('status')).toContainText('minimum date is after the maximum date');
  await expect(unavailable.locator('[data-tui-date-value]:not(:disabled)')).toHaveCount(0);
  await expect(unavailable.locator('[data-tui-date-value][tabindex="0"]')).toHaveCount(0);

  await preview.getByRole('button', { name: 'Reset date' }).click();
  await expect(input).toHaveValue('2026-06-15');
  await expect(calendar).toBeHidden();
});

test('date picker keeps a single roving day stop without committing or trapping Tab', async ({ page }) => {
  const preview = entry(page, 'date-picker');
  await page.clock.setFixedTime(new Date(2026, 6, 1, 12));
  const input = preview.locator('input[type="date"]').last();
  const trigger = preview.getByRole('button', { name: 'Choose optional date' });
  const calendar = preview.locator('[data-tui-date-calendar]').last();
  const stop = calendar.locator('[data-tui-date-value][tabindex="0"]');
  const next = calendar.getByRole('button', { name: 'Next month' });
  await expect(input).toHaveValue('');
  await trigger.press('Enter');
  await expect(stop).toHaveCount(1);
  await expect(stop).toBeEnabled();
  await expect(stop).toBeFocused();
  await expect(stop).toHaveAttribute('data-tui-date-value', '2026-07-10');
  await expect(calendar.getByRole('gridcell', { selected: true })).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await expect(stop).toHaveCount(1);
  await expect(stop).toBeFocused();
  await expect(stop).toHaveAttribute('data-tui-date-value', '2026-07-11');
  await expect(input).toHaveValue('');

  await page.keyboard.press('Shift+Tab');
  const monthControls = calendar.locator('[data-tui-date-nav]:not(:disabled)');
  await expect(monthControls.last()).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(stop).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(preview.getByRole('button', { name: 'Continue after date' })).toBeFocused();
  await expect(calendar).toBeHidden();

  await trigger.press('Enter');
  await next.press('Enter');
  await expect(stop).toHaveCount(1);
  await expect(stop).toBeFocused();
  await expect(stop).not.toHaveAttribute('data-outside', 'true');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(calendar).toBeHidden();
  await expect(input).toHaveValue('');
});

test('tabs select the first enabled tab and leave all-disabled content visible without a false selection', async ({
  page,
}) => {
  const preview = entry(page, 'tabs');
  const enabledTabs = preview.getByRole('tablist', { name: 'Status views' });
  await expect(enabledTabs.getByRole('tab', { name: 'Summary' })).toBeDisabled();
  await expect(enabledTabs.getByRole('tab', { name: 'Events' })).toHaveAttribute('aria-selected', 'true');
  await expect(preview.getByRole('tabpanel', { name: 'Events' })).toBeVisible();
  await enabledTabs.getByRole('tab', { name: 'Events' }).press('Home');
  await expect(enabledTabs.getByRole('tab', { name: 'Events' })).toBeFocused();

  const disabledTabs = preview.getByRole('tablist', { name: 'Unavailable views' });
  await expect(disabledTabs).toHaveCount(0);
  await expect(preview.getByText('Read-only summary remains available.')).toBeVisible();
  await expect(preview.getByText('No tabs are available.')).toBeVisible();
});

test('tree disclosure preserves roving focus and arrow navigation follows visible items', async ({ page }) => {
  const tree = entry(page, 'tree-view').getByRole('tree', { name: 'Project files' });
  const source = tree.getByRole('treeitem', { name: 'src' });
  await source.focus();
  await source.press('ArrowRight');
  await expect(source).toHaveAttribute('aria-expanded', 'true');
  await expect(source).toBeFocused();
  await source.press('ArrowDown');
  const firstChild = tree.getByRole('treeitem', { name: 'index.astro' });
  await expect(firstChild).toBeFocused();
  await firstChild.press('ArrowLeft');
  await expect(source).toBeFocused();
  await source.press('ArrowLeft');
  await expect(source).toHaveAttribute('aria-expanded', 'false');
  await expect(source).toBeFocused();
});

test('menu keeps disabled entries non-navigable and Escape returns focus to its summary', async ({ page }) => {
  const preview = entry(page, 'menu');
  const menu = preview.locator('details.tui-menu');
  const summary = menu.getByText('Open menu', { exact: true });
  await summary.focus();
  await summary.press('Enter');
  await expect(menu).toHaveAttribute('open', '');
  await expect(menu.getByText('Archive', { exact: true })).toHaveAttribute('aria-disabled', 'true');
  await expect(menu.getByRole('link', { name: 'Archive' })).toHaveCount(0);
  await summary.press('Escape');
  await expect(menu).not.toHaveAttribute('open', '');
  await expect(summary).toBeFocused();
});

test('native accordion toggles its disclosure state with keyboard activation', async ({ page }) => {
  const preview = entry(page, 'accordion');
  const disclosure = preview.locator('details.tui-accordion');
  const summary = disclosure.locator(':scope > summary');
  await summary.focus();
  await summary.press('Enter');
  await expect(disclosure).toHaveAttribute('open', '');
  await summary.press('Space');
  await expect(disclosure).not.toHaveAttribute('open', '');
});

test('navigation exposes a named landmark and current-page link', async ({ page }) => {
  const navigation = entry(page, 'navigation').getByRole('navigation', { name: 'Primary navigation' });
  await expect(navigation.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
  await expect(navigation.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
});

test('view is a keyboard-focusable native scroll region when its content overflows', async ({ page }) => {
  const view = entry(page, 'view').locator('.tui-view');
  await expect(view).toHaveAttribute('tabindex', '0');
  await expect.poll(() => view.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
  await view.focus();
  await view.press('ArrowRight');
  await expect.poll(() => view.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test('status components expose named status and progress semantics', async ({ page }) => {
  const actions = entry(page, 'alert');
  await expect(actions.getByRole('status')).toContainText('Connection is stable.');
  await expect(entry(page, 'progress').getByRole('progressbar', { name: 'Progress' })).toBeVisible();
  await expect(entry(page, 'loader').getByRole('status', { name: 'Loading' })).toBeVisible();
});

test('popover dismisses on Escape with focus return and on outside pointer input', async ({ page }) => {
  const preview = entry(page, 'popover');
  const summary = preview.getByText('Options', { exact: true });
  const popover = preview
    .locator('details.tui-popover')
    .filter({ has: page.locator('summary').filter({ hasText: /^Options$/ }) });
  await summary.focus();
  await summary.press('Enter');
  await expect(popover).toHaveAttribute('open', '');
  await summary.press('Escape');
  await expect(popover).not.toHaveAttribute('open', '');
  await expect(summary).toBeFocused();
  await summary.click();
  await expect(popover).toHaveAttribute('open', '');
  await page.locator('h1').click();
  await expect(popover).not.toHaveAttribute('open', '');
});

test('modal dialog keeps its title visible while the body scrolls and restores focus on dismissal', async ({
  page,
}) => {
  const preview = entry(page, 'dialog');
  const trigger = preview.getByRole('button', { name: 'Review action' });
  const dialog = preview.getByRole('dialog', { name: 'Confirm action' });
  await trigger.click();
  await expect(dialog).toBeVisible();
  const body = dialog.locator('.tui-dialog__body');
  await expect.poll(() => body.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
  const headerTop = await dialog
    .locator('.tui-dialog__header')
    .evaluate((element) => element.getBoundingClientRect().top);
  await body.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect.poll(() => body.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await expect
    .poll(() =>
      dialog.locator('.tui-dialog__header').evaluate((element) => Math.round(element.getBoundingClientRect().top)),
    )
    .toBe(Math.round(headerTop));
  const close = dialog.getByRole('button', { name: 'Close dialog', exact: true });
  await close.focus();
  await expect(close).toBeFocused();
  expect(
    await close.evaluate((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    }),
  ).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  const bounds = await dialog.boundingBox();
  const backdropX = bounds.x > 8 ? bounds.x - 4 : bounds.x + bounds.width + 4;
  await page.mouse.click(backdropX, bounds.y + Math.min(24, bounds.height / 2));
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('all drawer placements retain their header and dismiss through their native close action', async ({ page }) => {
  const preview = entry(page, 'drawer');
  for (const side of ['right', 'left', 'bottom']) {
    const trigger = preview.getByRole('button', { name: `Open ${side} details` });
    const dialog = preview.getByRole('dialog', { name: `${side} session details` });
    await trigger.click();
    await expect(dialog).toBeVisible();
    const body = dialog.locator('.tui-dialog__body');
    const header = dialog.locator('.tui-dialog__header');
    await expect.poll(() => body.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
    await dialog.evaluate((element) =>
      Promise.all(element.getAnimations().map((animation) => animation.finished.catch(() => {}))),
    );
    const headerTop = Math.round(await header.evaluate((element) => element.getBoundingClientRect().top));
    await body.evaluate((element) => {
      element.scrollTop = element.scrollHeight;
    });
    await expect
      .poll(async () => Math.round(await header.evaluate((element) => element.getBoundingClientRect().top)))
      .toBe(headerTop);
    await dialog.getByRole('button', { name: 'Close panel' }).click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test('slider output follows keyboard changes and its form reset value', async ({ page }) => {
  const preview = entry(page, 'slider');
  const slider = preview.getByRole('slider', { name: 'Verbosity' });
  const output = preview.locator('output[for="' + (await slider.getAttribute('id')) + '"]');
  await expect(slider).toHaveValue('25');
  await slider.focus();
  await slider.press('ArrowRight');
  await expect(output).toHaveText('26');
  await preview.getByRole('button', { name: 'Reset slider' }).click();
  await expect(slider).toHaveValue('25');
  await expect(output).toHaveText('25');
});

test('code copy announces both clipboard success and denial', async ({ page, context }) => {
  const preview = entry(page, 'code-block');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const copy = preview.locator('button.tui-codeblock__copy');
  const status = preview.getByRole('status');
  await copy.click();
  await expect(status).toHaveText('Code copied to clipboard.');
  await expect(preview.getByRole('button', { name: 'Copied' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('service: ready');

  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error('permission denied');
        },
      },
    }),
  );
  await copy.click();
  await expect(status).toHaveText('Clipboard access unavailable.');
  await expect(preview.getByRole('button', { name: 'Copy unavailable' })).toBeVisible();
});

test('tooltip supports touch focus and does not add a wrapper focus stop around a button', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto('/components/browse/interface/');
  const preview = entry(page, 'tooltip');
  const wrapper = preview.locator('[data-tui-tooltip]');
  const button = preview.getByRole('button', { name: 'Help' });
  const tooltip = preview.locator('[role="tooltip"]');
  await expect(wrapper).not.toHaveAttribute('tabindex');
  await expect(button).toHaveAttribute('aria-describedby', await tooltip.getAttribute('id'));
  await button.tap();
  await expect.poll(() => tooltip.evaluate((element) => getComputedStyle(element).opacity)).toBe('1');
  await context.close();
});

test('modern structural modes preserve native attributes and responsive grid rules', async ({ page }) => {
  const box = entry(page, 'box').locator('.tui-box--line-strong[title="System details"]');
  await expect(box).toHaveAttribute('title', 'System details');
  await expect(box.locator('.tui-box__title')).toHaveText('SYSTEM');
  const dashed = entry(page, 'box').locator('.tui-box--line-dashed');
  await expect(dashed).toHaveCSS('border-top-style', 'dashed');
  const grid = entry(page, 'grid').locator('.tui-grid--connected');
  await expect(grid).toHaveCSS('column-gap', '1px');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => grid.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(2);
  const view = entry(page, 'view').locator('.tui-view');
  await expect(view).toHaveCSS('border-top-width', '1px');
  await expect
    .poll(() =>
      view.evaluate((el) => el.getBoundingClientRect().width <= el.parentElement.getBoundingClientRect().width),
    )
    .toBe(true);
});

test('structural modes render decorative corners and semantic separators', async ({ page }) => {
  await expect(entry(page, 'box').locator('.tui-box__corners')).toHaveAttribute('aria-hidden', 'true');
  await expect(entry(page, 'divider').locator('.tui-divider--full .tui-divider__rule')).toHaveCount(2);
  const vertical = entry(page, 'separator').locator('.tui-separator--vertical');
  await expect(vertical).toHaveAttribute('aria-orientation', 'vertical');
  await expect(entry(page, 'separator').locator('.tui-separator--dashed .tui-separator__rule').first()).toHaveCSS(
    'border-top-style',
    'dashed',
  );
  const pane = entry(page, 'sidebar-layout').locator('.tui-sidebar-layout');
  await expect(pane.locator('.tui-sidebar-layout__main')).toHaveJSProperty('tagName', 'DIV');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(pane.locator('.tui-sidebar-layout__sidebar')).toHaveCSS('grid-column-start', '1');
});

test('developer data and AI displays expose supplied content without actions', async ({ page }) => {
  await expect(entry(page, 'key-value').locator('dd').first()).toHaveText('edge-01');
  await expect(entry(page, 'log').getByRole('region', { name: 'Log' })).toHaveAttribute('tabindex', '0');
  const tool = entry(page, 'tool-call').locator('details.tui-dev-frame');
  await expect(tool).toHaveAttribute('open', '');
  await tool.locator('summary').click();
  await expect(tool).not.toHaveAttribute('open', '');
  await expect(entry(page, 'token-usage').locator('meter')).toHaveJSProperty('value', 3200);
  await expect(entry(page, 'chat-thread').getByRole('region', { name: 'Conversation' })).toContainText('Ready.');
});

test('structural primitives preserve native disabled behavior and accessible sizing', async ({ page }) => {
  const group = entry(page, 'fieldset-frame');
  await expect(group.locator('fieldset').filter({ hasText: 'Locked' })).toHaveAttribute('disabled', '');
  await expect(group.getByRole('textbox', { name: 'Locked host' })).toBeDisabled();
  await expect(entry(page, 'section-frame').getByRole('heading', { name: 'Queue' })).toBeVisible();
  const pane = entry(page, 'resizable-pane');
  await pane.locator('.tui-resizable-pane').evaluate((el) => {
    el.parentElement.style.width = '400px';
  });
  const range = pane.getByRole('slider', { name: 'Primary width' });
  await range.focus();
  await range.press('ArrowRight');
  await expect(pane.locator('[data-pane-output]')).toHaveText('41%');
  await expect
    .poll(() => pane.locator('.tui-resizable-pane').evaluate((el) => el.style.getPropertyValue('--tui-pane-size')))
    .toBe('41%');
});

test('typography primitives preserve text, keyboard semantics and ASCII descriptions', async ({ page }) => {
  await expect(entry(page, 'digits').locator('.tui-digits__value')).toHaveText('0042');
  await expect(entry(page, 'key-chord').locator('kbd')).toHaveCount(3);
  await expect(entry(page, 'ascii-art').getByRole('img', { name: 'Three connected nodes' })).toBeVisible();
  await expect(entry(page, 'prompt-line').locator('[data-component-preview] code')).toHaveText('pnpm validate');
  const truncated = entry(page, 'truncated-text').locator('.tui-truncated-text');
  await expect(truncated).toHaveText('worker-operations-production-00042');
  await expect(truncated).toHaveCSS('text-overflow', 'ellipsis');
});

test('advanced inputs retain native validation and password reveal semantics', async ({ page }) => {
  const email = entry(page, 'email-input').getByRole('textbox', { name: 'Operator email' });
  await email.fill('not-an-email');
  await expect.poll(() => email.evaluate((el) => el.validity.typeMismatch)).toBe(true);
  await email.fill('operator@example.com');
  await expect.poll(() => email.evaluate((el) => el.validity.valid)).toBe(true);
  const pw = entry(page, 'password-input');
  const secret = pw.locator('input');
  await secret.fill('example-only');
  await pw.getByRole('button', { name: 'Show password' }).click();
  await expect(secret).toHaveAttribute('type', 'text');
  await expect(secret).toHaveValue('example-only');
  await pw.getByRole('button', { name: 'Hide password' }).click();
  await expect(secret).toHaveAttribute('type', 'password');
  const mask = entry(page, 'masked-input').getByRole('textbox', { name: 'Asset ID' });
  await mask.fill('AB-1234');
  await expect.poll(() => mask.evaluate((el) => el.validity.valid)).toBe(true);
  await mask.fill('BAD');
  await expect.poll(() => mask.evaluate((el) => el.validity.patternMismatch)).toBe(true);
  const otp = entry(page, 'otp-input').getByRole('textbox', { name: 'Verification code' });
  await otp.fill('001234');
  await expect(otp).toHaveValue('001234');
  await expect.poll(() => otp.evaluate((el) => el.validity.valid)).toBe(true);
});

test('selection controls submit repeated values and restore initial state', async ({ page }) => {
  const group = entry(page, 'checkbox-group');
  await group.getByRole('checkbox', { name: 'Database' }).check();
  await expect
    .poll(() => group.locator('form').evaluate((form) => new FormData(form).getAll('services')))
    .toEqual(['api', 'db']);
  await expect(group.getByRole('checkbox', { name: 'Legacy' })).toBeDisabled();
  await group.getByRole('button', { name: 'Reset' }).click();
  await expect(group.getByRole('checkbox', { name: 'Database' })).not.toBeChecked();
  const tags = entry(page, 'tag-input');
  await tags.getByRole('textbox', { name: 'Project tags' }).fill('edge');
  await tags.getByRole('textbox', { name: 'Project tags' }).press('Enter');
  await expect
    .poll(() => tags.locator('form').evaluate((form) => new FormData(form).getAll('tags')))
    .toEqual(['infra', 'production', 'edge']);
  await tags.getByRole('button', { name: 'Remove edge' }).click();
  await expect(tags.getByRole('button', { name: 'Remove edge' })).toHaveCount(0);
  await tags.getByRole('button', { name: 'Remove infra' }).click();
  await tags.getByRole('button', { name: 'Reset' }).click();
  await expect(tags.getByRole('button', { name: 'Remove infra' })).toBeVisible();
  const transfer = entry(page, 'transfer-list');
  await transfer.locator('[data-available]').selectOption('write');
  await transfer.getByRole('button', { name: 'Move selected items to assigned' }).click();
  await expect
    .poll(() => transfer.locator('form').evaluate((form) => new FormData(form).getAll('permissions')))
    .toEqual(['read', 'write']);
  await transfer.getByRole('button', { name: 'Reset' }).click();
  await expect
    .poll(() => transfer.locator('form').evaluate((form) => new FormData(form).getAll('permissions')))
    .toEqual(['read']);
  await entry(page, 'segmented-control').getByRole('radio', { name: 'METRICS' }).check();
  await expect(entry(page, 'segmented-control').getByRole('radio', { name: 'METRICS' })).toBeChecked();
});

test('navigation primitives expose current state and scoped keyboard controls', async ({ page }) => {
  const palette = entry(page, 'command-palette');
  const trigger = palette.getByRole('button', { name: 'Open commands' });
  await trigger.click();
  const search = palette.getByRole('searchbox', { name: 'Search commands' });
  await expect(search).toBeFocused();
  await search.fill('catalog');
  await expect(palette.getByRole('link', { name: 'Open catalog' })).toBeVisible();
  await expect(palette.getByRole('link', { name: 'Component catalog' })).toBeVisible();
  await search.press('ArrowDown');
  await expect(palette.getByRole('link', { name: 'Open catalog' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(entry(page, 'pagination').locator('[aria-current=page]')).toHaveText('4');
  await expect(entry(page, 'stepper').locator('[aria-current=step]')).toContainText('Review');
  const menu = entry(page, 'shortcut-menu').locator('[data-component-preview]');
  await menu.locator('summary').click();
  await menu.getByRole('link', { name: 'Components' }).focus();
  await page.keyboard.press('Escape');
  await expect(menu.locator('summary')).toBeFocused();
  await expect(menu.locator('details')).not.toHaveAttribute('open', '');
});

test('feedback components expose bounded progress and local notification state', async ({ page }) => {
  const progress = entry(page, 'multi-progress').getByRole('progressbar', { name: 'Indexing' });
  await expect(progress).toHaveJSProperty('value', 80);
  const circle = entry(page, 'progress-circle').getByRole('progressbar', { name: 'Deployment' });
  await expect(circle).toHaveAttribute('aria-valuenow', '72');
  const toast = entry(page, 'toast');
  await toast.getByRole('button', { name: 'Dismiss notification' }).click();
  await expect(toast.locator('[data-toast-panel]')).toBeHidden();
  const notifications = entry(page, 'notification-center');
  await notifications.getByRole('button', { name: 'Mark Build finished read' }).click();
  await expect(notifications.locator('[data-count]')).toHaveText('1 unread');
  await notifications.getByRole('button', { name: 'Mark all read' }).click();
  await expect(notifications.locator('[data-count]')).toHaveText('0 unread');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(
    entry(page, 'activity-indicator').locator('.tui-activity-indicator--active .tui-activity-indicator__glyph'),
  ).toHaveCSS('animation-name', 'none');
});

test('data visualizations expose exact data and native bounded meters', async ({ page }) => {
  const bar = entry(page, 'bar-chart');
  await bar.locator('[data-component-preview] summary').click();
  await expect(bar.getByRole('table')).toContainText('72');
  const heat = entry(page, 'heatmap');
  await expect(heat.getByRole('table')).toContainText('48');
  await expect(entry(page, 'gauge').getByRole('meter', { name: 'CPU utilization' })).toHaveAttribute(
    'aria-valuenow',
    '72',
  );
  await expect(entry(page, 'meter').getByRole('meter', { name: 'Memory usage' })).toHaveJSProperty('value', 64);
  const time = entry(page, 'time-series');
  await time.locator('[data-component-preview] summary').click();
  await expect(time.getByRole('table')).toContainText('2026-11-26T08:00:00.000Z');
});

test('developer tooling filters commands and omits secret values', async ({ page }) => {
  const history = entry(page, 'command-history');
  await history.getByRole('searchbox', { name: 'Filter commands' }).fill('build');
  await expect(history.locator('[data-history-row]').filter({ hasText: 'pnpm test' })).toBeHidden();
  await expect(entry(page, 'environment-variables').locator('dd')).toContainText(['production', '[REDACTED]']);
  const tree = entry(page, 'directory-tree');
  await tree.getByText('src/', { exact: true }).click();
  await expect(tree.getByText('index.ts', { exact: true })).toBeVisible();
});

test('AI approval emits one scoped decision and data tables sort and filter', async ({ page }) => {
  const approval = entry(page, 'tool-approval');
  await approval.locator('tui-tool-approval').evaluate((el) =>
    el.addEventListener('tui-tool-decision', (e) => {
      el.setAttribute('data-observed', e.detail.requestId + ':' + e.detail.decision);
    }),
  );
  await approval.getByRole('button', { name: 'Approve', exact: true }).click();
  await expect(approval.locator('tui-tool-approval')).toHaveAttribute('data-observed', 'demo-42:approve');
  await expect(approval.getByRole('button', { name: 'Reject', exact: true })).toBeDisabled();
  await page.goto('/components/browse/data-charts/');
  const grid = entry(page, 'data-grid');
  await grid.getByRole('button', { name: 'Count', exact: true }).click();
  await expect(grid.locator('tbody tr').first()).toContainText('Beta');
  await grid.getByRole('searchbox', { name: 'Filter rows' }).fill('alpha');
  await expect(grid.locator('tbody tr').filter({ hasText: 'Beta' })).toBeHidden();
  await grid.getByRole('checkbox', { name: 'Select row a' }).check();
  await expect(grid.getByRole('checkbox', { name: 'Select row a' })).toBeChecked();
  const virtual = entry(page, 'virtual-list');
  await expect(virtual.locator('tui-virtual-list')).toHaveAttribute('data-preview-windowed', 'true');
  await expect.poll(() => virtual.locator('[data-index]').count()).toBeLessThan(100);
  await virtual.locator('[data-virtual-viewport]').evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(virtual.getByText('Task 100', { exact: true })).toBeVisible();
  const inspector = entry(page, 'data-inspector');
  await inspector.locator('summary').first().click();
  await expect(inspector.getByText('status: "ready"', { exact: true })).toBeVisible();
});

test('calendar and range components render supplied dates and reject reversed ranges', async ({ page }) => {
  const month = entry(page, 'month-view');
  await expect(month.locator('tbody td')).toHaveCount(42);
  await expect(month.getByText('Review', { exact: true })).toBeVisible();
  const range = entry(page, 'date-range-picker');
  const end = range.locator('[data-range-end]');
  await end.fill('2026-11-25');
  await expect(range.getByRole('status')).toContainText('End must not precede start');
  expect(await end.evaluate((el) => el.validity.customError)).toBe(true);
  await end.fill('2026-11-28');
  expect(await end.evaluate((el) => el.validity.valid)).toBe(true);
  const time = entry(page, 'time-range-picker');
  await time.locator('[data-range-end]').fill('08:00');
  await expect(time.getByRole('status')).toContainText('End must not precede start');
});

test('advanced charts expose exact data and diagrams expose connections', async ({ page }) => {
  const area = entry(page, 'area-chart');
  await area.getByText('Data table', { exact: true }).click();
  await expect(area.getByRole('cell', { name: '34', exact: true })).toBeVisible();
  await page.goto('/components/browse/graphics-terminal/');
  const flow = entry(page, 'flowchart');
  await flow.getByText('Nodes and connections', { exact: true }).click();
  await expect(flow.getByText('Input → Process', { exact: true })).toBeVisible();
  await page.goto('/components/browse/interface/');
  const pixel = entry(page, 'pixel-icon');
  await expect(pixel.getByRole('img', { name: 'Plus' })).toBeVisible();
  await page.goto('/components/browse/graphics-terminal/');
  const gantt = entry(page, 'gantt-chart');
  await gantt.getByText('Data table', { exact: true }).click();
  await expect(gantt.getByRole('cell', { name: '2026-11-29', exact: true })).toBeVisible();
});

test('batch 15 native disclosures and bounded quantity controls', async ({ page }) => {
  const faq = entry(page, 'faq');
  await faq.getByText('Does this need React?', { exact: true }).click();
  await expect(faq.getByText('No. Astro-native.', { exact: true })).toBeVisible();
  await page.goto('/components/browse/forms-workflows/');
  const q = entry(page, 'quantity-input');
  await q.getByRole('button', { name: /Increase Quantity/i }).click();
  await expect(q.getByRole('spinbutton')).toHaveValue('3');
  await page.goto('/components/browse/media-commerce/');
  const lightbox = entry(page, 'lightbox');
  await lightbox.getByRole('button', { name: 'Expand image' }).click();
  await expect(lightbox.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(lightbox.getByRole('dialog')).toBeHidden();
});

test('batch 16 frame scrubbing, pixel editing and permissions', async ({ page }) => {
  const video = entry(page, 'ascii-video');
  await video.getByRole('slider').fill('2');
  await expect(video.getByRole('img', { name: 'Frame sequence' })).toHaveText('[  >>]');
  const pixels = entry(page, 'pixel-grid');
  const cell = pixels.getByRole('checkbox', { name: 'Pixel 1, 1', exact: true });
  await cell.check();
  await expect(cell).toBeChecked();
  await page.goto('/components/browse/forms-workflows/');
  const perms = entry(page, 'permission-matrix');
  await expect(perms.getByRole('checkbox', { name: 'Write / Viewer' })).not.toBeChecked();
  await expect(perms.getByRole('checkbox', { name: 'Read / Viewer' })).toBeChecked();
});

test('GUI contract density and radius tokens resolve', async ({ page }) => {
  const result = await page.evaluate(() => {
    const host = document.createElement('div');
    host.setAttribute('data-tui-contract', '');
    host.setAttribute('data-tui-density', 'compact');
    const button = document.createElement('button');
    button.className = 'tui-contract-control';
    button.textContent = 'Test control';
    host.append(button);
    document.body.append(host);
    const compact = getComputedStyle(button).minBlockSize;
    host.setAttribute('data-tui-density', 'comfortable');
    const comfortable = getComputedStyle(button).minBlockSize;
    const radius = getComputedStyle(button).borderRadius;
    host.remove();
    return { compact, comfortable, radius };
  });
  expect(parseFloat(result.comfortable)).toBeGreaterThan(parseFloat(result.compact));
  expect(result.radius).toBe('0px');
});

test('terminal data distinguishes empty observations and exposes exact over-limit usage', async ({ page }) => {
  const latency = entry(page, 'latency-monitor');
  await expect(latency.getByText('No valid latency samples.')).toBeVisible();
  await expect(latency.getByText('Threshold 200 ms')).toBeVisible();
  await page.goto('/components/browse/developer-tools/');
  await expect(entry(page, 'process-list').getByRole('region', { name: 'Processes table' })).toHaveAttribute(
    'tabindex',
    '0',
  );

  await page.goto('/components/browse/developer-tools/');
  const context = entry(page, 'context-meter');
  await expect(context.getByText('Context limit exceeded.')).toBeVisible();
  await expect(context.getByRole('meter', { name: 'Over limit' })).toHaveJSProperty('value', 32768);
  await expect(context.getByText('32,769 / 32,768')).toBeVisible();
});

test('nested tool approvals dispatch one request and cancellation leaves controls usable', async ({ page }) => {
  const parent = entry(page, 'tool-approval').locator('tui-tool-approval');
  await parent.evaluate((el) => {
    const child = el.cloneNode(true);
    child.dataset.requestId = 'nested';
    el.setAttribute('data-observed', '');
    el.addEventListener('tui-tool-decision', (event) => {
      el.setAttribute('data-observed', el.getAttribute('data-observed') + event.detail.requestId + ';');
      event.preventDefault();
    });
    el.append(child);
  });
  const root = entry(page, 'tool-approval').locator('tui-tool-approval[data-request-id="demo-42"]');
  const button = root.locator('tui-tool-approval[data-request-id="nested"]').getByRole('button', { name: 'Approve' });
  await button.click();
  await expect(root).toHaveAttribute('data-observed', 'nested;');
  await expect(button).toBeEnabled();
  await expect(root.locator(':scope > section [data-approval-actions] > [data-decision="approve"]')).toBeEnabled();
});
