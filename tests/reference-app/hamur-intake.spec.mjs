import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const ids=['hamur-file-upload-1','hamur-attachment-1','hamur-image-cropper-1'];

test('the three Hamur examples expose their single-file recipes and screenshots',async({request})=>{
  const {families}=await (await request.get('/reference-variants.json')).json();
  const variants=families.flatMap(family=>family.variants);
  for(const id of ids){
    const variant=variants.find(item=>item.id===id);
    expect(variant.upstreamId).toBe('ex-'+id.slice('hamur-'.length,-2));
    expect(variant.install).toBe('/r/variant-'+id+'.json');
    const res=await request.get(variant.install);
    expect(res.ok()).toBeTruthy();
    const registry=await res.json();
    expect(registry.registryDependencies).toEqual(['@questui/theme']);
    expect(registry.files).toHaveLength(1);
    expect(registry.files[0].target).toBe('src/components/tui/variants/'+id+'.astro');
    expect((await request.head(variant.screenshot)).headers()['content-type']).toContain('image/webp');
  }
});

test('drop and picker validation preserve native form files and remove them by keyboard',async({page})=>{
  await page.goto('/file-intake/');
  const upload=page.locator('tui-hamur-upload');
  const input=upload.getByLabel('Choose an image');
  const status=upload.getByRole('status');
  expect(await input.evaluate(field=>field.multiple)).toBe(false);
  await input.setInputFiles({name:'unsupported.txt',mimeType:'text/plain',buffer:Buffer.from('no')});
  await expect(status).toContainText('unsupported.txt: unsupported type.');
  expect(await input.evaluate(field=>field.files.length)).toBe(0);
  await input.setInputFiles({name:'large.png',mimeType:'image/png',buffer:Buffer.alloc(5*1024*1024+1)});
  await expect(status).toContainText('large.png: over the size limit.');
  const transfer=await page.evaluateHandle(()=>{
    const files=new DataTransfer();
    files.items.add(new File(['fake'], 'first.png', {type:'image/png'}));
    files.items.add(new File(['fake'], 'second.png', {type:'image/png'}));
    return files;
  });
  await upload.locator('[data-drop]').dispatchEvent('drop',{dataTransfer:transfer});
  await expect(status).toContainText('second.png: over the file limit.');
  expect(await input.evaluate(field=>Array.from(field.files,file=>file.name))).toEqual(['first.png']);
  const remove=upload.getByRole('button',{name:'Remove first.png'});
  await remove.focus();
  await remove.press('Enter');
  await expect(input).toBeFocused();
  await expect(status).toContainText('No files selected.');
  expect(await input.evaluate(field=>field.files.length)).toBe(0);
});

test('attachment removal is cancelable, otherwise keeps keyboard focus in the group',async({page})=>{
  await page.goto('/reference-variants/#hamur-attachment-1');
  const card=page.locator('#hamur-attachment-1');
  const remove=card.getByRole('button',{name:'Remove release-report.pdf'});
  await expect(card.getByRole('progressbar')).toHaveAttribute('value','42');
  await card.evaluate(root=>root.addEventListener('tui-attachment-remove',event=>event.preventDefault(),{once:true}));
  await remove.press('Enter');
  await expect(remove).toBeVisible();
  await remove.press('Enter');
  await expect(remove).toHaveCount(0);
  await expect(card.getByRole('button',{name:'Remove terminal-landscape.svg'})).toBeFocused();
});

test('local image framing rejects out-of-bounds crops and downloads a real PNG',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('/file-intake/');
  const fixture=await page.evaluate(()=>{
    const canvas=document.createElement('canvas');
    canvas.width=4;canvas.height=3;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#f00';ctx.fillRect(0,0,2,3);
    ctx.fillStyle='#00f';ctx.fillRect(2,0,2,3);
    return canvas.toDataURL().split(',')[1];
  });
  await page.getByLabel('Choose an image').setInputFiles({name:'swatch.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});
  await expect(page.getByText('Working with swatch.png.',{exact:true})).toBeVisible();
  const prepare=page.getByRole('button',{name:'Prepare cropped PNG'});
  await expect(prepare).toBeEnabled();
  await page.getByRole('spinbutton',{name:'Left',exact:true}).fill('50');
  await prepare.press('Enter');
  await expect(page.getByRole('link',{name:'Download cropped PNG'})).toHaveCount(0);
  await page.getByRole('spinbutton',{name:'Width',exact:true}).fill('50');
  await prepare.press('Enter');
  await expect(page.getByText('2 × 3 pixels prepared locally. Nothing uploaded.')).toBeVisible();
  const preview=page.getByRole('img',{name:'Cropped result'});
  expect(await preview.evaluate(async image=>{
    await image.decode();
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.drawImage(image,0,0);
    return [...ctx.getImageData(0,0,1,1).data];
  })).toEqual([0,0,255,255]);
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('link',{name:'Download cropped PNG'}).click()]);
  expect(download.suggestedFilename()).toBe('cropped-image.png');
  const png=await readFile(await download.path());
  expect(png.subarray(0,8)).toEqual(Buffer.from([137,80,78,71,13,10,26,10]));
  expect(png.readUInt32BE(16)).toBe(2);
  expect(png.readUInt32BE(20)).toBe(3);
  await page.getByRole('button',{name:'Remove cropped-image.png'}).press('Enter');
  await expect(prepare).toBeFocused();
  await expect(page.getByRole('link',{name:'Download cropped PNG'})).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('without JavaScript the native file and crop inputs remain available',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
  try{
    const page=await context.newPage();
    await page.goto('http://127.0.0.1:4323/file-intake/');
    await expect(page.getByLabel('Choose an image')).toHaveAttribute('type','file');
    await expect(page.getByRole('spinbutton',{name:'Width'})).toHaveValue('100');
    const sample=page.getByRole('img',{name:/Original terminal landscape/});
    await sample.scrollIntoViewIfNeeded();
    expect(await sample.evaluate(img=>img.getBoundingClientRect().width)).toBeGreaterThan(200);
    await expect(page.getByText('Crop fields are still readable.',{exact:false})).toBeVisible();
    await expect(page.getByRole('button',{name:'Prepare cropped PNG'})).toHaveCount(0);
  }finally{await context.close();}
});
