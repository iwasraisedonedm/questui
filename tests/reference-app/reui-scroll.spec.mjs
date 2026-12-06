import {test,expect} from '@playwright/test';
import {reuiScrollPresets} from '../../packages/blocks/src/reference-variants/reui-scroll-presets.mjs';
test.use({reducedMotion:'reduce'});
test.setTimeout(45000);
const variant=(page,id)=>page.locator('#reui-'+id+' [data-variant-frame]');

test('all seven ReUI scroll examples resolve to exact sources and individual screenshots',async({request})=>{
  const {families}=await (await request.get('/reference-variants.json')).json();
  const items=families.filter(f=>f.source==='reui').flatMap(f=>f.variants);
  const code=new Set();
  for(const {id} of reuiScrollPresets){
    const item=items.find(v=>v.id===id);
    expect(item.upstreamId).toBe('c-'+id.slice(5));
    expect(item.install).toBe('/r/variant-'+id+'.json');
    const res=await request.get(item.install);
    expect(res.ok()).toBeTruthy();
    const payload=await res.json();
    expect(payload.registryDependencies).toEqual(['@questui/theme']);
    expect(payload.files).toHaveLength(id.includes('scrollspy')?2:1);
    expect(payload.files.every(f=>f.content?.trim())).toBeTruthy();
    code.add(payload.files[0].content);
    expect((await request.head(item.screenshot)).headers()['content-type']).toContain('image/webp');
  }
  expect(code.size).toBe(7);
});

test('native scroll regions use the correct axes and retain keyboard control',async({page})=>{
  await page.setViewportSize({width:320,height:820});
  await page.goto('/reference-variants/#reui-scroll-area-1');
  const vertical=variant(page,'scroll-area-1').getByRole('region',{name:'Component index'});
  await vertical.scrollIntoViewIfNeeded();
  await vertical.focus();
  await vertical.press('End');
  await expect.poll(()=>vertical.evaluate(el=>el.scrollTop)).toBeGreaterThan(0);
  expect(await vertical.evaluate(el=>getComputedStyle(el).overflowX)).toBe('hidden');

  const horizontal=variant(page,'scroll-area-2').getByRole('region',{name:'Artifact rail'});
  await horizontal.scrollIntoViewIfNeeded();
  await horizontal.focus();
  await horizontal.press('ArrowRight');
  await expect.poll(()=>horizontal.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
  expect(await horizontal.evaluate(el=>getComputedStyle(el).overflowY)).toBe('hidden');
  const both=variant(page,'scroll-area-3').getByRole('region',{name:'Release matrix'});
  expect(await both.evaluate(el=>el.scrollWidth>el.clientWidth&&el.scrollHeight>el.clientHeight)).toBe(true);
  const gutter=variant(page,'scroll-area-5').getByRole('region',{name:'Stable-gutter index'});
  expect(await gutter.evaluate(el=>getComputedStyle(el).scrollbarGutter)).toBe('stable');
});

test('fade cues follow clipped content and are hidden from accessibility APIs',async({page})=>{
  await page.setViewportSize({width:320,height:820});
  await page.goto('/reference-variants/#reui-scroll-area-4');
  const area=variant(page,'scroll-area-4');
  const host=area.locator('tui-reui-scroll-area');
  const viewport=area.getByRole('region',{name:'Clipped artifact matrix'});
  await expect(host).toHaveAttribute('data-more-bottom','');
  await expect(host).toHaveAttribute('data-more-end','');
  await expect(host).not.toHaveAttribute('data-more-top','');
  await viewport.evaluate(el=>el.scrollTo(el.scrollWidth,el.scrollHeight));
  await expect(host).toHaveAttribute('data-more-top','');
  await expect(host).toHaveAttribute('data-more-start','');
  await expect(host).not.toHaveAttribute('data-more-bottom','');
  await expect(host).not.toHaveAttribute('data-more-end','');
  await expect(host.locator('.scroll-edges')).toHaveAttribute('aria-hidden','true');
});

test('both scrollspy outlines follow local scroll without moving focus or URL',async({page})=>{
  await page.goto('/reference-variants/#reui-scrollspy-1');
  for(const id of ['scrollspy-1','scrollspy-2']){
    const sample=variant(page,id);
    const link=sample.getByRole('link',{name:'Environment'});
    const pane=sample.getByRole('region',{name:'Workspace guide'});
    await link.focus();
    const hashBefore=new URL(page.url()).hash;
    await link.press('Enter');
    await expect(link).toHaveAttribute('aria-current','location');
    await expect(link).toBeFocused();
    expect(new URL(page.url()).hash).toBe(hashBefore);
    await pane.evaluate(el=>el.scrollTo(0,el.scrollHeight));
    await expect(sample.getByRole('link',{name:'Persistence'})).toHaveAttribute('aria-current','location');
  }
});

test('no-script outline links still navigate to native fragments',async({browser})=>{
  const ctx=await browser.newContext({javaScriptEnabled:false,baseURL:'http://127.0.0.1:4323'});
  try{
    const page=await ctx.newPage();
    await page.goto('/reference-variants/#reui-scrollspy-1');
    const sample=variant(page,'scrollspy-1');
    const link=sample.getByRole('link',{name:'Commands'});
    const hash=await link.getAttribute('href');
    await link.press('Enter');
    expect(new URL(page.url()).hash).toBe(hash);
  }finally{await ctx.close();}
});
