import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const themes=['dark','light','amber','catppuccin','everforest','gruvbox','nord','osmium','vitesse'];
const densities=['compact','standard','comfortable'];
for(const theme of themes)for(const density of densities)test('contract '+theme+'/'+density,async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/components/');
 await page.evaluate(({theme,density})=>{document.documentElement.setAttribute('data-tui-theme',theme);document.documentElement.setAttribute('data-tui-density',density);document.body.setAttribute('data-tui-theme',theme);document.body.setAttribute('data-tui-density',density);},{theme,density});
 expect(await page.locator('[data-component-entry]').count()).toBeGreaterThanOrEqual(349);
 const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,theme:getComputedStyle(document.body).getPropertyValue('--tui-fg').trim(),density:getComputedStyle(document.body).getPropertyValue('--tui-density-control').trim()}));
 expect(result.overflow).toBe(false);expect(result.theme).not.toBe('');expect(result.density).not.toBe('');
 const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
 expect(audit.violations).toEqual([]);
});

test('shared AI and layout widgets expose density-aware anatomy', async ({page}) => {
  await page.goto('/components/');
  const slugs=['card','dashboard-shell','agent-workspace','agent-status','agent-trace','context-meter','tool-result','tool-approval'];
  for(const slug of slugs) {
    const entry=page.locator('#component-'+slug);
    const widget=entry.locator('.tui-widget').first();
    await expect(widget).toBeAttached();
    await expect(widget.locator('.tui-widget-header').first()).toBeAttached();
    await expect(widget.locator('.tui-widget-body').first()).toBeAttached();
  }
});

test('dashboard and agent workbench share an inset seam that follows their available width', async ({ page }) => {
  await page.setViewportSize({width: 1440, height: 900});
  await page.goto('/components/');
  for (const slug of ['dashboard-shell', 'agent-workspace']) {
    const region = page.locator('#component-'+slug+' .tui-widget-region').first();
    const group = region.locator('.tui-widget-group--inset');
    const panes = group.locator(':scope > .tui-widget');
    await expect(panes).toHaveCount(2);
    const seams = () => group.evaluate(el => {
      const [first, second] = el.children;
      const [frame, a, b] = [el, first, second].map(node => getComputedStyle(node));
      return [frame.borderInlineStartWidth, a.borderInlineEndWidth, a.borderBlockEndWidth, b.borderInlineStartWidth, b.borderBlockStartWidth];
    });
    await region.evaluate(el => { el.style.inlineSize = '45rem'; });
    expect(await seams()).toEqual(['0px', '0px', '0px', '1px', '0px']);
    await region.evaluate(el => { el.style.inlineSize = '26rem'; });
    expect(await seams()).toEqual(['0px', '0px', '0px', '0px', '1px']);
    await expect(panes.nth(1)).toContainText(slug === 'dashboard-shell' ? 'Dashboard workspace' : 'Prompt area');
  }
});

test('the workbench applies nested themes and densities and demonstrates square 8/2/1 frames', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/design-system/');
  const root = page.locator('[data-design-workbench]');
  const theme = page.getByRole('combobox', { name: 'Theme' });
  const density = page.getByRole('combobox', { name: 'Density' });
  const field = page.getByRole('textbox', { name: 'Field' });
  const sample = root.locator('[data-frame-sample]');
  const frameStyles = () => sample.evaluate(el => {
    const layers = [el, el.querySelector('.tui-frame--region'), el.querySelector('.tui-frame--region > .tui-frame')].map(node => {
      const css = getComputedStyle(node);
      return [css.borderInlineStartWidth, css.borderInlineStartStyle, css.borderTopLeftRadius];
    });
    const rail = getComputedStyle(el, '::before');
    return [...layers, [rail.borderInlineStartWidth, rail.borderInlineStartStyle, rail.insetInlineStart]];
  });
  const expected = [['4px', 'solid', '0px'], ['2px', 'solid', '0px'], ['1px', 'solid', '0px'], ['4px', 'solid', '2px']];
  const title = sample.getByRole('heading', { name: 'WORKSPACE / 4 + 4' });
  await expect(title).toHaveCSS('background-color', await sample.evaluate(el => getComputedStyle(el).backgroundColor));
  expect(await frameStyles()).toEqual(expected);
  await field.fill('preserve local value');
  for (const name of themes) {
    await theme.selectOption(name);
    await expect(root).toHaveAttribute('data-tui-theme', name);
    await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'dark');
    const colors = await root.evaluate(el => {
      const style = getComputedStyle(el);
      const sample = document.createElement('span');
      sample.style.color = 'var(--tui-fg)';
      sample.style.background = 'var(--tui-bg)';
      el.append(sample);
      const expected = getComputedStyle(sample);
      const result = [style.color, expected.color, style.backgroundColor, expected.backgroundColor];
      sample.remove();
      return result;
    });
    expect(colors[0]).toBe(colors[1]);
    expect(colors[2]).toBe(colors[3]);
  }
  for (const [name, minimum] of [['compact', '32px'], ['standard', '40px'], ['comfortable', '48px']]) {
    await density.selectOption(name);
    await expect(root).toHaveAttribute('data-tui-density', name);
    await expect(density).toHaveCSS('min-block-size', minimum);
    expect(await frameStyles()).toEqual(expected);
  }
  await expect(field).toHaveValue('preserve local value');
  await field.focus();
  await expect(field).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
