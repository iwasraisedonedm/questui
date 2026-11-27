import { expect, test } from '@playwright/test';

test('monitoring fixtures expose actual units, status, unknown readings and accessible topology', async ({ page }) => {
  await page.setViewportSize({width:320,height:900});
  await page.goto('/signal-workbench/');
  await expect(page.getByRole('table',{name:'Processes'})).toContainText('fixture-worker');
  await expect(page.getByRole('region',{name:'CPU',exact:true})).toContainText('35');
  await expect(page.getByRole('meter',{name:'Memory in use'})).toHaveJSProperty('value',3);
  await expect(page.getByRole('meter',{name:'Disk in use'})).toHaveJSProperty('value',72);
  await expect(page.getByText('[DEGRADED]',{exact:true})).toBeVisible();
  await expect(page.getByRole('region',{name:'Health matrix checks'})).toContainText('FAIL');
  await page.getByRole('region',{name:'Service status'}).locator('summary').click();
  await expect(page.getByRole('region',{name:'Service status'}).getByText('Gateway → API',{exact:true})).toBeVisible();
  await expect(page.getByText('50% periods up')).toBeVisible();
  await expect(page.getByRole('meter',{name:'Queue usage'})).toHaveJSProperty('value',18);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('chart alternatives provide exact values, missing cells and textual relationships', async ({ page }) => {
  await page.goto('/signal-workbench/');
  const charts = page.getByRole('region',{name:'Charts and equivalents'});
  for (const title of ['Request counts','Load trend','Load by zone','Latency distribution','CPU gauge','Live-format fixture replay','Fixture dependency']) {
    await expect(charts.getByText(title,{exact:true}).first()).toBeVisible();
  }
  await expect(charts.getByRole('img',{name:'Gateway 12, API 8'})).toBeVisible();
  await expect(charts.getByRole('img',{name:'Braille load'})).toBeVisible();
  await expect(charts.getByRole('region',{name:'Load by zone values'})).toContainText('—');
  await charts.locator('figure').filter({hasText:'Live-format fixture replay'}).locator('summary').click();
  await expect(charts.getByRole('region',{name:'Live-format fixture replay data table'})).toContainText('2026-01-01T12:04:00.000Z');
});
