import {expect,test} from '@playwright/test';

const ids=['hamur-dropdown-menu-1','hamur-dropdown-menu-2','hamur-dropdown-menu-3','hamur-context-menu-1','hamur-menubar-1'];
test.use({reducedMotion:'reduce'});
test.setTimeout(45000);

test('menu gallery matches five source IDs with distinct single-file installers',async({request})=>{
  const {families}=await (await request.get('/reference-variants.json')).json();
  const variants=families.flatMap(item=>item.variants);
  const sources=new Set();
  for(const id of ids){
    const entry=variants.find(item=>item.id===id);
    expect(entry.upstreamId).toMatch(/^ex-/);
    expect(entry.install).toBe('/r/variant-'+id+'.json');
    const {name,files,registryDependencies}=await (await request.get(entry.install)).json();
    expect(name).toBe('variant-'+id);
    expect(registryDependencies).toEqual(['@questui/theme']);
    expect(files).toHaveLength(1);
    sources.add(files[0].content);
    expect((await request.head(entry.screenshot)).headers()['content-type']).toContain('image/webp');
  }
  expect(sources.size).toBe(5);
});

test('dropdowns navigate a submenu and update independent or exclusive choices',async({page})=>{
  await page.goto('/reference-variants/#hamur-dropdown-menu-1');
  const account=page.locator('#hamur-dropdown-menu-1');
  const button=account.getByRole('button',{name:'Account'});
  await button.press('Enter');
  await expect(account.getByRole('menuitem',{name:'Profile'})).toBeFocused();
  const workspace=account.getByRole('menuitem',{name:'Workspace'});
  await page.keyboard.press('End');
  await expect(workspace).toBeFocused();
  await workspace.press('ArrowRight');
  const subitem=account.getByRole('menuitem',{name:'Blocks'});
  await expect(subitem).toBeFocused();
  await subitem.press('Escape');
  await expect(workspace).toBeFocused();
  await workspace.press('Escape');
  await expect(button).toBeFocused();

  const checks=page.locator('#hamur-dropdown-menu-2');
  await checks.getByRole('button',{name:'View options'}).press('Enter');
  const wrap=checks.getByRole('menuitemcheckbox',{name:'Wrap long lines'});
  await expect(checks.getByRole('menuitemcheckbox',{name:'Show line numbers'})).toHaveAttribute('aria-checked','true');
  await page.keyboard.press('ArrowDown');
  await expect(wrap).toBeFocused();
  await wrap.press('Space');
  await expect(wrap).toHaveAttribute('aria-checked','true');
  await expect(checks.getByRole('status')).toHaveText('Wrap long lines enabled.');
  const disabled=checks.getByRole('menuitemcheckbox',{name:'Show hidden fields'});
  await page.keyboard.press('ArrowDown');
  await disabled.press('Enter');
  await expect(disabled).toHaveAttribute('aria-checked','false');
  await disabled.press('Escape');

  const radios=page.locator('#hamur-dropdown-menu-3');
  await radios.getByRole('button',{name:'Panel position'}).press('Enter');
  await page.keyboard.press('End');
  const right=radios.getByRole('menuitemradio',{name:'Right'});
  await right.press('Enter');
  await expect(right).toHaveAttribute('aria-checked','true');
  await expect(radios.getByRole('menuitemradio',{name:'Center'})).toHaveAttribute('aria-checked','false');
  await expect(radios.getByRole('status')).toHaveText('Selected position: Right.');
});

test('context menu and menubar open at narrow widths and return focus on Escape',async({page})=>{
  await page.setViewportSize({width:320,height:820});
  await page.goto('/reference-variants/#hamur-context-menu-1');
  const context=page.locator('#hamur-context-menu-1');
  const target=context.getByRole('group',{name:'Context actions target'});
  await target.focus();
  await target.press('Shift+F10');
  const first=context.getByRole('menuitem',{name:'Open library'});
  await expect(first).toBeFocused();
  await first.press('Escape');
  await expect(target).toBeFocused();
  await target.click({button:'right'});
  await expect(first).toBeFocused();
  const menu=context.getByRole('menu');
  const rect=await menu.boundingBox();
  expect(rect.x).toBeGreaterThanOrEqual(0);
  expect(rect.x+rect.width).toBeLessThanOrEqual(320);
  await first.press('Escape');

  const card=page.locator('#hamur-menubar-1');
  const menubar=card.getByRole('menubar');
  await menubar.getByRole('menuitem',{name:'File',exact:true}).focus();
  await page.keyboard.press('ArrowRight');
  const edit=menubar.getByRole('menuitem',{name:'Edit',exact:true});
  await expect(edit).toBeFocused();
  await edit.press('ArrowDown');
  const select=card.getByRole('menuitem',{name:'Select all'});
  await expect(select).toBeFocused();
  await select.press('Escape');
  await expect(edit).toBeFocused();
});

test('native fallback exposes navigation independently of scripted action entries',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false,baseURL:'http://127.0.0.1:4323'});
  try{
    const page=await context.newPage();
    await page.goto('/reference-variants/#hamur-dropdown-menu-1');
    const card=page.locator('#hamur-dropdown-menu-1');
    await card.locator('[data-app-fallback] summary').click();
    await expect(card.getByRole('link',{name:'Profile'})).toHaveAttribute('href','/catalog/');
    await expect(card.getByRole('menu')).toHaveCount(0);
  }finally{await context.close();}
});
