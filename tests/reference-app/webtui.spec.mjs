import {expect,test} from '@playwright/test';

test.describe('without JavaScript',()=>{
  test.use({javaScriptEnabled:false});

  test('native radios switch the selected file and inspector controls the gutter',async({page})=>{
    await page.goto('/webtui/layout-workbench/');
    const root=page.locator('[data-webtui-preview]');
    const first=root.getByRole('radio',{name:'layout.astro',exact:true});
    await expect(first).toBeChecked();
    await expect(root.getByRole('heading',{name:'layout.astro',exact:true})).toBeVisible();
    await first.focus(); await first.press('ArrowDown');
    await expect(root.getByRole('radio',{name:'theme.css',exact:true})).toBeChecked();
    const theme=root.locator('[data-file=theme]');
    await expect(theme).toBeVisible();
    await expect(root.locator('[data-file=layout]')).toBeHidden();
    await expect(theme.locator('[data-gutter]').first()).toBeVisible();
    await root.getByRole('checkbox',{name:'Line numbers'}).uncheck();
    await expect(theme.locator('[data-gutter]').first()).toBeHidden();
    await expect(theme.getByText(/var\(--tui-panel\)/)).toBeVisible();
    await page.setViewportSize({width:320,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  });

  test('keyboard disclosure uses the native one-open group',async({page})=>{
    await page.goto('/webtui/ascii-frames/');
    const root=page.locator('[data-webtui-preview]');
    await expect(root.getByText('A standard widget frame with uninterrupted edges.')).toBeVisible();
    const double=root.getByText('Double rail',{exact:true});
    await double.focus(); await double.press('Enter');
    await expect(root.getByText('An emphasized frame for a named workspace.')).toBeVisible();
    await expect(root.getByText('A standard widget frame with uninterrupted edges.')).toBeHidden();
    await expect(double).toBeFocused();
  });

  test('all 20 canonical install links and screenshots are present in the catalog',async({page})=>{
    await page.goto('/catalog/webtui/');
    await expect(page.getByRole('heading',{name:'WebTUI',level:1})).toBeVisible();
    const region=page.getByRole('region',{name:'Core components'});
    await expect(region.getByRole('link',{name:/^Install /})).toHaveCount(20);
    await expect(region.getByRole('link',{name:/^Screenshot of /})).toHaveCount(20);
    await expect(region.getByRole('link',{name:'Install Typography'})).toHaveAttribute('href','/r/typography-block.json');
  });
});
