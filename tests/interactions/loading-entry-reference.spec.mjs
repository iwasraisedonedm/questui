import { expect, test } from '@playwright/test';

const frame = (page, id) => page.locator('[data-pattern-frame="' + id + '"]');

test('OTP feedback follows the one native field and stays static under reduced motion', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/reference-patterns/');
  const view=frame(page,'uiable-input-otp-animated');
  const field=view.getByRole('textbox',{name:'Sample verification code'});
  const status=view.locator('[data-otp-count]');
  await field.fill('012345');
  await expect(status).toHaveText('Code entered.');
  await expect(view.locator('[data-otp-announcement]')).toHaveText('Code entered.');
  await expect(view.locator('[data-entered]')).toHaveCount(6);
  await expect(view.locator('[data-entered]').first()).toHaveCSS('animation-name','none');
  await expect(field).toHaveValue('012345');
  await field.press('Backspace');
  await expect(status).toHaveText('Characters remaining: 1');
});

test('EmptyState cancellation aborts the request and permits a fresh load', async ({ page }) => {
  await page.goto('/reference-patterns/');
  let hits=0;
  let release;
  const gate=new Promise(resolve=>{release=resolve});
  await page.route('**/reference-patterns.json',async route=>{
    if(++hits===1)await gate;
    await route.continue().catch(()=>{});
  });
  const view=frame(page,'uiable-spinner-empty');
  const button=view.getByRole('button');
  await button.press('Enter');
  await expect(button).toHaveAccessibleName('Cancel load');
  await expect.poll(()=>hits).toBe(1);
  const failure=page.waitForEvent('requestfailed',{predicate:request=>request.url().endsWith('/reference-patterns.json')});
  await button.press('Space');
  release();
  await failure;
  await expect(view.getByRole('status')).toHaveText('Catalog request canceled.');
  await expect(button).toBeFocused();
  await button.press('Enter');
  await expect(view.getByRole('status')).toHaveText('Loaded 600 matched references.');
  await expect(button).toHaveAccessibleName('Load catalog');
});
