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
