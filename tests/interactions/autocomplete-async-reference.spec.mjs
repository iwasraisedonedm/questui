import { expect, test } from '@playwright/test';

const asyncField = page => page.locator('[data-pattern-frame="nine-autocomplete-async-demo"]');

test('asynchronous Autocomplete retains only the latest caller results', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const preview=asyncField(page);
  await preview.locator('tui-autocomplete').evaluate(root=>{
    root.addEventListener('tui-autocomplete-query',event=>{
      event.stopPropagation();
      const {query,signal,respondWith}=event.detail;
      signal.addEventListener('abort',()=>root.dataset.aborted=query,{once:true});
      if(query==='first')respondWith(new Promise(resolve=>{
        root.addEventListener('release-first',()=>resolve([{value:'Stale result'}]),{once:true});
      }));
      else respondWith(Promise.resolve([{value:'Fresh result',description:'Updated catalog'}]));
    });
    root.addEventListener('tui-autocomplete-query',event=>{root.dataset.requested=event.detail.query;});
  });
  const field=preview.getByRole('combobox');
  await field.fill('first');
  await expect(preview.locator('tui-autocomplete')).toHaveAttribute('data-requested','first');
  await field.fill('second');
  await expect(preview.locator('tui-autocomplete')).toHaveAttribute('data-aborted','first');
  const option=preview.getByRole('option',{name:/Fresh result/});
  await expect(option).toBeVisible();
  await preview.locator('tui-autocomplete').evaluate(root=>root.dispatchEvent(new Event('release-first')));
  await field.press('ArrowDown');
  await expect(option).toHaveAttribute('aria-selected','true');
  await expect(preview.getByRole('option',{name:'Stale result'})).toHaveCount(0);
  await field.press('Enter');
  await expect(field).toHaveValue('Fresh result');
});

test('the published search reports a fetch error and recovers without taking text focus', async ({ page }) => {
  await page.goto('/reference-patterns/');
  let failed=false;
  await page.route('**/reference-patterns.json',async route=>{
    if(!failed){failed=true;return route.fulfill({status:503,body:'Unavailable'});}
    return route.continue();
  });
  const preview=asyncField(page);
  const field=preview.getByRole('combobox');
  await field.fill('rout');
  await expect(preview.locator('[data-suggest-note]')).toHaveText(/unavailable/);
  await expect(field).toBeFocused();
  await field.fill('dialog');
  await expect(preview.getByRole('option').first()).toBeVisible();
  await field.press('Escape');
  await expect(field).toHaveValue('dialog');
  await expect(field).toHaveAttribute('aria-expanded','false');
});
