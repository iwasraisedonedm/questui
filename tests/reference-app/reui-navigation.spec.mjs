import {test,expect} from '@playwright/test';
import {reuiNavigationPresets} from '../../packages/blocks/src/reference-variants/reui-navigation-presets.mjs';
const sample=(page,id)=>page.locator('#reui-'+id+' [data-variant-frame]');
test.use({reducedMotion:'reduce'});
test.setTimeout(45000);

test('all fourteen ReUI navigation examples have a unique exact source and screenshot',async({request})=>{
  const {families}=await (await request.get('/reference-variants.json')).json();
  const items=families.filter(f=>f.source==='reui').flatMap(f=>f.variants);
  const sources=new Set();
  for(const p of reuiNavigationPresets){
    const item=items.find(v=>v.id===p.id);
    expect(item.upstreamId).toBe('c-'+p.id.slice(5));
    expect(item.install).toBe('/r/variant-'+p.id+'.json');
    const result=await request.get(item.install);
    expect(result.ok()).toBeTruthy();
    const spec=await result.json();
    expect(spec.registryDependencies).toEqual(['@questui/theme']);
    expect(spec.files).toHaveLength(1);
    expect((await request.head(item.screenshot)).headers()['content-type']).toContain('image/webp');
    sources.add(spec.files[0].content);
  }
  expect(sources.size).toBe(14);
});

test('site navigation stays a native disclosure with descriptive links and narrow reflow',async({page})=>{
  await page.setViewportSize({width:320,height:820});
  await page.goto('/reference-variants/#reui-navigation-menu-2');
  const grid=sample(page,'navigation-menu-2');
  const trigger=grid.locator('summary');
  const link=grid.getByRole('link',{name:/Library/});
  await expect(link).toBeVisible();
  await link.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(link).toHaveCount(0);
  await trigger.press('Enter');
  await expect(link).toBeVisible();
  await expect(grid.getByRole('menu')).toHaveCount(0);
  const rect=await grid.boundingBox();
  expect(rect.x+rect.width).toBeLessThanOrEqual(320);
  await expect(sample(page,'navigation-menu-4').getByRole('link',{name:'Learn more'})).toBeVisible();
});

test('the workspace picker and filter are local, and the icon rail retains accessible link names',async({page})=>{
  await page.goto('/reference-variants/#reui-sidebar-1');
  const picker=sample(page,'sidebar-1');
  await picker.getByRole('combobox',{name:'Switch workspace'}).selectOption('docs');
  await expect(picker.getByRole('link',{name:'Reference variants'})).toBeVisible();
  await expect(picker.getByRole('link',{name:'Blocks'})).toHaveCount(0);

  const rail=sample(page,'sidebar-2');
  await expect(rail.getByRole('link',{name:'Reference variants'})).toHaveAttribute('aria-current','page');

  const filter=sample(page,'sidebar-5');
  await filter.getByRole('searchbox',{name:'Filter projects'}).fill('Operations');
  await expect(filter.getByRole('link',{name:'Operations manual'})).toBeVisible();
  await expect(filter.getByRole('link',{name:'Visual inventory'})).toHaveCount(0);
  await expect(filter.getByRole('status').filter({hasText:'1 project.'})).toBeVisible();
  await expect(filter.getByRole('status').filter({hasText:'Loading projects.'})).toBeVisible();
});

test('menubar submenus restore focus and radio choices stay exclusive',async({page})=>{
  await page.goto('/reference-variants/#reui-menubar-2');
  const sub=sample(page,'menubar-2');
  await sub.getByRole('menubar').getByRole('menuitem',{name:'Edit'}).press('Enter');
  await page.keyboard.press('End');
  const find=sub.getByRole('menuitem',{name:'Find',exact:true});
  await expect(find).toBeFocused();
  await find.press('ArrowRight');
  const result=sub.getByRole('menuitem',{name:'Find text'});
  await expect(result).toBeFocused();
  await result.press('Escape');
  await expect(find).toBeFocused();
  await find.press('Escape');

  const choices=sample(page,'menubar-3');
  await choices.getByRole('menubar').getByRole('menuitem',{name:'Theme'}).press('Enter');
  const dark=choices.getByRole('menuitemradio',{name:'Dark'});
  await dark.press('Space');
  await expect(dark).toHaveAttribute('aria-checked','true');
  await expect(choices.getByRole('menuitemradio',{name:'System'})).toHaveAttribute('aria-checked','false');
  await expect(choices.getByRole('status')).toContainText('Preview theme choice: Dark.');
  await dark.press('Escape');

  const icons=sample(page,'menubar-4');
  await icons.getByRole('menubar').getByRole('menuitem',{name:'File'}).press('Enter');
  const open=icons.getByRole('menuitem',{name:'Open document',exact:true});
  await expect(open.locator('.tui-app-marker')).toHaveAttribute('aria-hidden','true');
});

test('without JavaScript, link disclosures and both workspace destinations still work',async({browser})=>{
  const ctx=await browser.newContext({javaScriptEnabled:false,baseURL:'http://127.0.0.1:4323'});
  try{
    const page=await ctx.newPage();
    await page.goto('/reference-variants/#reui-navigation-menu-1');
    const nav=sample(page,'navigation-menu-1');
    await nav.locator('summary').filter({hasText:'Examples'}).press('Enter');
    await expect(nav.getByRole('link',{name:'Reference variants'})).toBeVisible();
    const picker=sample(page,'sidebar-1');
    await expect(picker.getByRole('link',{name:'Blocks'})).toBeVisible();
    await expect(picker.getByRole('link',{name:'Reference variants'})).toBeVisible();
    await expect(picker.getByRole('combobox')).toHaveCount(0);
  }finally{await ctx.close();}
});
