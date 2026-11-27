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
