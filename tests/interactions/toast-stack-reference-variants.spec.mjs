import {expect,test} from '@playwright/test';

test('notices stack without moving focus and the real undo changes the local queue',async ({page})=>{
  await page.goto('/reference-patterns/');
  const plain=page.locator('#nine-toast-demo');
  const read=plain.getByRole('button',{name:'Read current mode'});
  await read.press('Enter');await read.press('Enter');
  const notices=plain.getByRole('region',{name:'Reference notifications'});
  await expect(notices.getByText('Inspect mode')).toHaveCount(2);
  await expect(read).toBeFocused();
  const action=page.locator('#nine-sonner-action-demo');
  const queue=action.getByRole('button',{name:'Queue review report'});
  await queue.press('Enter');
  await expect(action.getByText('1 report queued.')).toBeVisible();
  await action.getByRole('button',{name:'Undo queue'}).press('Enter');
  await expect(action.getByText('No reports queued.')).toBeVisible();
  await expect(action.getByText('The local queue is empty.',{exact:true})).toBeVisible();
  await expect(action.getByRole('button',{name:'Undo queue'})).toHaveCount(0);
  await expect(queue).toBeFocused();
});

test('one pending notice becomes the real settled outcome and does not reappear after dismissal',async ({page})=>{
  let release;
  await page.route('**/r/toast-stack.json',async route=>{
    await new Promise(resolve=>{release=resolve;});
    await route.fulfill({status:200,json:{files:[{target:'ToastStack.astro'},{target:'Toast.astro'}]}});
  });
  await page.goto('/reference-patterns/');
  const sample=page.locator('#nine-toast-promise-demo');
  const trigger=sample.getByRole('button',{name:'Check registry recipe'});
  const stack=sample.locator('[data-toast-stack-items]');
  await trigger.press('Enter');
  await expect(stack.getByText('Checking recipe')).toBeVisible();
  await expect(trigger).toBeFocused();
  await expect.poll(()=>typeof release).toBe('function');
  release();
  await expect(stack.getByText('Recipe read')).toBeVisible();
  await expect(stack.getByText('2 install files in this recipe.')).toBeVisible();
  await expect(stack.locator('tui-toast')).toHaveCount(1);
  release=undefined;
  await trigger.press('Enter');
  await expect(stack.getByText('Checking recipe')).toBeVisible();
  await expect.poll(()=>typeof release).toBe('function');
  await stack.locator('[data-toast-pending]').getByRole('button',{name:'Dismiss notification'}).press('Enter');
  release();
  await expect(stack.locator('tui-toast')).toHaveCount(1);
});
