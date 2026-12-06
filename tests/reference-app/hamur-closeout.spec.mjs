import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {hamurCloseoutPresets} from '../../packages/blocks/src/reference-variants/hamur-closeout-presets.mjs';
const frame=(page,name)=>page.locator('#hamur-'+name+' [data-variant-frame]');
test.use({reducedMotion:'reduce'});
test.setTimeout(65000);

test('all 131 exact Hamur records resolve and the closing recipes carry actual sources',async({request})=>{
  const {families}=await (await request.get('/reference-variants.json')).json();
  const matched=families.filter(f=>f.source==='hamur').flatMap(f=>f.variants).filter(v=>v.upstreamId);
  expect(matched).toHaveLength(131);
  expect(new Set(matched.map(x=>x.upstreamId)).size).toBe(131);
  const closing=new Set(hamurCloseoutPresets.map(p=>p.id));
  expect(closing.size).toBe(24);
  for(const item of matched){
    expect(item.install).toBe('/r/variant-'+item.id+'.json');
    const response=await request.get(item.install);
    expect(response.ok(),item.id).toBeTruthy();
    const spec=await response.json();
    expect(spec.name).toBe('variant-'+item.id);
    expect(spec.files.length).toBeGreaterThan(0);
    if(closing.has(item.id)){
      expect(spec.registryDependencies).toEqual(['@questui/theme']);
      expect(spec.files[0].target).toBe('src/components/tui/variants/'+item.id+'.astro');
      expect(spec.files.every(file=>file.content?.trim())).toBeTruthy();
      expect((await request.head(item.screenshot)).headers()['content-type']).toContain('image/webp');
    }
  }
});

test('all new gallery frames render and keep fixture ownership local',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/reference-variants/#hamur-grid-list-4');
  for(const {id} of hamurCloseoutPresets){
    const specimen=page.locator('#'+id+' [data-variant-frame]');
    await expect(specimen).toBeVisible();
    expect(await specimen.evaluate(node=>node.children.length),id).toBeGreaterThan(0);
  }
  const files=frame(page,'grid-list-4');
  await files.getByRole('radio',{name:/Notes.txt/}).check();
  await files.getByRole('button',{name:'Share selected file'}).click();
  await expect(files.getByRole('status')).toHaveText('Selected for host sharing: notes. Nothing sent.');
  const table=frame(page,'data-table-1');
  await table.getByRole('searchbox',{name:'Filter rows'}).fill('emma');
  await expect(table.getByText('emma@example.test')).toBeVisible();
  await expect(table.getByText('alex@example.test')).toBeHidden();
  const palette=frame(page,'command-1');
  await palette.locator('input[type=search]').fill('Design');
  await expect(palette.getByText('Design contract',{exact:true})).toBeVisible();
  await expect(palette.getByText('Browse components',{exact:true})).toBeHidden();
});

test('keyboard reorder, calendar edits, and both stepper directions update local state',async({page})=>{
  await page.goto('/reference-variants/#hamur-sortable-list-1');
  const reorder=frame(page,'sortable-list-1');
  const move=reorder.getByRole('button',{name:'Move Banana up'});
  await move.press('Enter');
  await expect(move).toBeFocused();
  await expect(reorder.getByRole('status')).toHaveText('Banana moved to position 1.');
  expect(await reorder.locator('input[type=hidden]').evaluateAll(items=>items.map(x=>x.value))).toEqual(['banana','apple','blueberry','peach','pineapple']);
  const week=frame(page,'scheduler-1');
  await expect(week.locator('[data-overlap]:not([hidden])')).toHaveCount(2);
  await week.getByLabel('Day',{exact:true}).selectOption('Wed');
  await week.getByRole('button',{name:'Apply local change'}).click();
  await expect(week.getByRole('region',{name:'Wed'}).getByText('Design review · 09:00–10:30')).toBeVisible();
  await expect(week.locator('[data-overlap]:not([hidden])')).toHaveCount(0);
  for(const [id,orientation] of [['stepper-1','horizontal'],['stepper-2','vertical']]){
    const stepper=frame(page,id);
    await expect(stepper.locator('nav')).toHaveClass(new RegExp('tui-stepper--'+orientation));
    await stepper.getByRole('button',{name:'Continue'}).press('Enter');
    await expect(stepper.getByRole('status')).toHaveText('Step 3 of 3.');
    await expect(stepper.locator('[aria-current=step]')).toContainText('Review');
  }
});

test('toast, tool panel and both tours close with their own scoped state',async({page})=>{
  await page.goto('/reference-variants/#hamur-floating-panel-1');
  const tools=frame(page,'floating-panel-1');
  await tools.locator('summary').press('Enter');
  const minimize=tools.getByRole('button',{name:'Minimize'});
  await minimize.press('Enter');
  await expect(minimize).toHaveAttribute('aria-pressed','true');
  await expect(tools.getByRole('slider')).toHaveCount(0);
  await minimize.press('Escape');
  await expect(tools.locator('summary')).toBeFocused();
  const toast=frame(page,'toast-1');
  await toast.getByRole('button',{name:'Show notification'}).click();
  await expect(toast.getByText('Preview ready',{exact:true})).toBeVisible();
  await toast.getByRole('button',{name:'Dismiss notification'}).click();
  await expect(toast.getByText('Preview ready',{exact:true})).toBeHidden();
  for(const [id,started] of [['tour-1',1],['tour-2',2]]){
    const tour=frame(page,id);
    if(id==='tour-2')await tour.getByLabel('Starting step').selectOption('1');
    const open=tour.getByRole('button',{name:/start.*tour/i});
    await open.click();
    await expect(tour.getByRole('status')).toHaveText('Step '+started+' of 3.');
    await tour.getByRole('button',{name:'Next'}).press('Enter');
    await expect(tour.getByRole('status')).toHaveText('Step '+(started+1)+' of 3.');
    await tour.getByRole('button',{name:'Close'}).press('Escape');
    await expect(open).toBeFocused();
  }
});

test('exported QR is a real PNG and the gallery video has captions and playable metadata',async({page})=>{
  await page.goto('/reference-variants/#hamur-qr-code-1');
  const qr=frame(page,'qr-code-1');
  const [download]=await Promise.all([page.waitForEvent('download'),qr.getByRole('button',{name:'Download PNG'}).click()]);
  const png=await readFile(await download.path());
  expect(png.subarray(0,8)).toEqual(Buffer.from([137,80,78,71,13,10,26,10]));
  expect(png.readUInt32BE(16)).toBe((29+8)*8);
  const media=frame(page,'media-player-1');
  const video=media.locator('video');
  await video.scrollIntoViewIfNeeded();
  await expect(video.locator('track')).toHaveAttribute('kind','captions');
  await expect.poll(()=>video.evaluate(el=>el.duration)).toBeGreaterThan(4);
});
