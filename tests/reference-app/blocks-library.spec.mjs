import { test, expect } from '@playwright/test';
import { blocks } from '../../packages/blocks/src/catalog.mjs';

test('all block routes are discoverable, uniquely labeled and fit mobile',async({page,request})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('/blocks/');
  await expect(page.locator('[data-block]')).toHaveCount(blocks.length);
  for (const block of blocks) {
    const item=await request.get('/r/'+block.name+'.json');
    expect(item.ok()).toBeTruthy();
    expect((await item.json()).type).toBe('registry:block');
    const response=await page.goto(block.route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole('heading',{level:1,name:block.title})).toBeVisible();
    await expect(page.getByRole('region',{name:block.title,exact:true})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  }
});
test('blocks preserve real filtering, disclosure, navigation and exact measurement states',async({page})=>{
  await page.goto('/blocks/service-health/');
  const filter=page.getByRole('searchbox',{name:'Filter rows'});
  await filter.fill('degraded');
  await expect(page.getByRole('row',{name:/Worker/})).toBeVisible();
  await expect(page.getByRole('row',{name:/API/})).toBeHidden();
  await expect(page.getByRole('status')).toContainText('1 of 3 rows');
  await filter.fill('no match');
  await expect(page.getByRole('status')).toContainText('0 of 3 rows');
  await page.goto('/blocks/agent-review-queue/');
  const summary=page.locator('summary').filter({hasText:'Inspect tool result'});
  await summary.press('Enter');
  await expect(page.getByText('The caller did not provide a result. No tool will be started here.')).toBeVisible();
  await summary.press('Enter');
  await expect(page.getByText('The caller did not provide a result. No tool will be started here.')).toBeHidden();
  await page.goto('/blocks/kpi-comparison/');
  await page.getByText('Data table',{exact:true}).click();
  await expect(page.getByRole('row',{name:'Tuesday 0 requests'})).toBeVisible();
  await expect(page.getByText('Not reported',{exact:true})).toBeVisible();
  await page.goto('/blocks/workspace-navigation/');
  const nav=page.getByRole('navigation',{name:'Workspace navigation destinations'});
  await expect(nav.getByRole('link',{name:'Workspace navigation'})).toHaveAttribute('aria-current','page');
  await nav.getByRole('link',{name:'Blocks library'}).click();
  await expect(page).toHaveURL(/\/blocks\/$/);
  await page.goto('/blocks/incident-updates/');
  await expect(page.getByText('Recovery audit',{exact:true})).toBeVisible();
  await expect(page.getByText('[PENDING]',{exact:true})).toBeVisible();
});
