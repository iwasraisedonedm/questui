import { test, expect } from '@playwright/test';

const ids=['hamur-tooltip-1','hamur-tooltip-2','hamur-hover-card-1'];
test.use({reducedMotion:'reduce'});
test.setTimeout(45000);

test('each source-matched hint has a distinct single-file install and specimen',async({request})=>{
  const {families}=await (await request.get('/reference-variants.json')).json();
  const matches=families.filter(x=>x.source==='hamur').flatMap(x=>x.variants);
  const sources=new Set();
  for(const id of ids){
    const entry=matches.find(x=>x.id===id);
    expect(entry.upstreamId).toMatch(/^ex-/);
    expect(entry.install).toBe('/r/variant-'+id+'.json');
    const spec=await (await request.get(entry.install)).json();
    expect(spec.registryDependencies).toEqual(['@questui/theme']);
    expect(spec.files).toHaveLength(1);
    sources.add(spec.files[0].content);
    expect((await request.head(entry.screenshot)).headers()['content-type']).toContain('image/webp');
  }
  expect(sources.size).toBe(3);
});

test('tooltips keep keyboard focus and fit at all four narrow viewport edges',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('/reference-variants/#hamur-tooltip-1');
  const sample=page.locator('#hamur-tooltip-1');
  const trigger=sample.getByRole('button',{name:'Library help'});
  await trigger.scrollIntoViewIfNeeded();
  await trigger.focus();
  await expect(sample.getByRole('tooltip')).toBeVisible();
  await expect(trigger).toHaveAccessibleDescription('Browse the reusable components in this library.');
  await trigger.press('Escape');
  await expect(sample.getByRole('tooltip')).toHaveCount(0);
  await expect(trigger).toBeFocused();

  const card=page.locator('#hamur-tooltip-2');
  for(const name of ['Top','Right','Bottom','Left']){
    const button=card.getByRole('button',{name,exact:true});
    await button.scrollIntoViewIfNeeded();
    await button.focus();
    const tip=card.getByRole('tooltip').filter({hasText:'Preferred placement: '+name.toLowerCase()+'.'});
    await expect(tip).toBeVisible();
    const box=await tip.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x+box.width).toBeLessThanOrEqual(320);
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y+box.height).toBeLessThanOrEqual(800);
    await button.press('Escape');
    await expect(tip).toHaveCount(0);
  }
});

test('mouse preview remains reachable and the hover card returns keyboard focus on Escape',async({page})=>{
  await page.goto('/reference-variants/#hamur-hover-card-1');
  const sample=page.locator('#hamur-hover-card-1');
  const trigger=sample.locator('tui-hamur-hover-card summary');
  const profile=sample.getByRole('link',{name:'View profile destination'});
  await trigger.hover();
  await expect(profile).toBeVisible();
  await profile.hover();
  await expect(profile).toBeVisible();
  await page.locator('h1').hover();
  await expect(profile).toHaveCount(0);
  await trigger.focus();
  await trigger.press('Enter');
  await expect(profile).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(profile).toBeFocused();
  await profile.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(profile).toHaveCount(0);
});

test('tap opens and closes both kinds of overlay without a hover dependency',async({browser})=>{
  const ctx=await browser.newContext({hasTouch:true,viewport:{width:390,height:844},baseURL:'http://127.0.0.1:4323'});
  try{
    const page=await ctx.newPage();
    await page.goto('/reference-variants/#hamur-tooltip-1');
    const sample=page.locator('#hamur-tooltip-1');
    const trigger=sample.getByRole('button',{name:'Library help'});
    await trigger.tap();
    await expect(sample.getByRole('tooltip')).toBeVisible();
    await trigger.tap();
    await expect(sample.getByRole('tooltip')).toHaveCount(0);
    const card=page.locator('#hamur-hover-card-1');
    const summary=card.locator('tui-hamur-hover-card summary');
    await summary.tap();
    await expect(card.getByRole('link',{name:'View profile destination'})).toBeVisible();
    await summary.tap();
    await expect(card.getByRole('link',{name:'View profile destination'})).toHaveCount(0);
  }finally{await ctx.close();}
});

test('no-JavaScript hints are text and the profile still opens as a disclosure',async({browser})=>{
  const ctx=await browser.newContext({javaScriptEnabled:false,baseURL:'http://127.0.0.1:4323'});
  try{
    const page=await ctx.newPage();
    await page.goto('/reference-variants/#hamur-tooltip-1');
    const sample=page.locator('#hamur-tooltip-1');
    await expect(sample.getByText('Browse the reusable components in this library.')).toBeVisible();
    await expect(sample.getByRole('button',{name:'Library help'})).toHaveCount(0);
    const card=page.locator('#hamur-hover-card-1');
    await card.locator('tui-hamur-hover-card summary').press('Enter');
    await expect(card.getByRole('link',{name:'View profile destination'})).toBeVisible();
  }finally{await ctx.close();}
});
