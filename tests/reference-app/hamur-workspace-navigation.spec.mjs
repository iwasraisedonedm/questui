import {expect,test} from '@playwright/test';
const ids=['hamur-navigation-menu-1','hamur-sidebar-1','hamur-toolbar-1'];
test.use({reducedMotion:'reduce'});
test.setTimeout(45000);

test('three exact workspace presets have individual installers and screenshots',async({request})=>{
  const {families}=await (await request.get('/reference-variants.json')).json();
  const hamur=families.filter(f=>f.source==='hamur').flatMap(f=>f.variants);
  const sources=new Set();
  for(const id of ids){
    const item=hamur.find(x=>x.id===id);
    expect(item.upstreamId).toBe('ex-'+id.slice(6,-2));
    expect(item.install).toBe('/r/variant-'+id+'.json');
    const spec=await (await request.get(item.install)).json();
    expect(spec.registryDependencies).toEqual(['@questui/theme']);
    expect(spec.files).toHaveLength(1);
    sources.add(spec.files[0].content);
    expect((await request.head(item.screenshot)).headers()['content-type']).toContain('image/webp');
  }
  expect(sources.size).toBe(3);
});

test('native nav disclosures dismiss on Escape and preserve narrow-layout links',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('/reference-variants/#hamur-navigation-menu-1');
  const nav=page.locator('#hamur-navigation-menu-1 [data-variant-frame]').getByRole('navigation');
  const learn=nav.locator('summary').filter({hasText:'Learn'});
  await learn.press('Enter');
  const current=nav.getByRole('link',{name:'Reference variants'});
  await expect(current).toHaveAttribute('aria-current','page');
  await current.press('Escape');
  await expect(learn).toBeFocused();
  await expect(current).toHaveCount(0);
  await expect(nav.getByRole('link',{name:'Getting started'})).toBeVisible();

  const side=page.locator('#hamur-sidebar-1 [data-variant-frame]');
  const sideCurrent=side.getByRole('link',{name:'Reference variants'});
  await expect(sideCurrent).toBeVisible();
  await sideCurrent.press('Escape');
  const references=side.locator('summary').filter({hasText:'References'});
  await expect(references).toBeFocused();
  await expect(sideCurrent).toHaveCount(0);
  await expect(side.getByRole('link',{name:'UI catalog'})).toBeVisible();
  const box=await side.boundingBox();
  expect(box.x+box.width).toBeLessThanOrEqual(320);
});

test('toolbar roves, skips disabled buttons, and applies and undoes a local edit',async({page})=>{
  await page.goto('/reference-variants/#hamur-toolbar-1');
  const card=page.locator('#hamur-toolbar-1');
  const bar=card.getByRole('toolbar',{name:'Formatting'});
  const bold=bar.getByRole('button',{name:'Bold'});
  const italic=bar.getByRole('button',{name:'Italic'});
  await bold.focus();
  await bold.press('ArrowRight');
  await expect(italic).toBeFocused();
  await italic.press('Space');
  await expect(italic).toHaveAttribute('aria-pressed','true');
  await expect(card.getByText('Workspace draft')).toHaveClass(/italic/);
  await italic.press('End');
  const help=bar.getByRole('link',{name:'Formatting help'});
  await expect(help).toBeFocused();
  await help.press('ArrowLeft');
  const undo=bar.getByRole('button',{name:'Undo'});
  await expect(undo).toBeFocused();
  await undo.press('Enter');
  await expect(italic).toHaveAttribute('aria-pressed','false');
  await expect(card.getByText('Workspace draft')).not.toHaveClass(/italic/);
  await expect(bar.getByRole('button',{name:'Redo'})).toBeDisabled();
});

test('no-script disclosure and direct link remain operable',async({browser})=>{
  const ctx=await browser.newContext({javaScriptEnabled:false,baseURL:'http://127.0.0.1:4323'});
  try{
    const page=await ctx.newPage();
    await page.goto('/reference-variants/#hamur-navigation-menu-1');
    const nav=page.locator('#hamur-navigation-menu-1 [data-variant-frame]');
    await nav.locator('summary').filter({hasText:'Learn'}).press('Enter');
    await expect(nav.getByRole('link',{name:'Reference variants'})).toBeVisible();
    const tools=page.locator('#hamur-toolbar-1 [data-variant-frame]');
    await expect(tools.getByRole('button',{name:'Bold'})).toBeDisabled();
    await expect(tools.getByRole('link',{name:'Formatting help'})).toBeVisible();
  }finally{await ctx.close();}
});
