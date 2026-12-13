import { expect, test } from '@playwright/test';

const frame = (page, n) => page.locator('[data-variant-frame="reui-file-upload-' + n + '"]');
const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j0i0AAAAASUVORK5CYII=',
  'base64',
);
const images = ['front', 'side', 'detail'].map((name) => ({ name: name + '.png', mimeType: 'image/png', buffer: png }));
const csv = { name: 'report.csv', mimeType: 'text/csv', buffer: Buffer.from('name,value\ntest,1\n') };
const input = (view) => view.locator('input[type=file]');
const names = (field) => field.evaluate((node) => [...node.files].map((file) => file.name));
test.beforeEach(async ({ page }) => {
  await page.goto('/reference-variants/', { waitUntil: 'domcontentloaded' });
});

test('basic, avatar and cover each preview a real single raster selection', async ({ page }) => {
  for (const n of [1, 2, 10]) {
    const view = frame(page, n);
    await expect(input(view)).not.toHaveAttribute('multiple', '');
    await input(view).setInputFiles(images[0]);
    await expect.poll(() => view.locator('img[src^="blob:"]').evaluate((img) => img.naturalWidth)).toBe(1);
    await view.getByRole('button', { name: 'Remove front.png' }).press('Enter');
    await expect(input(view)).toBeFocused();
    expect(await names(input(view))).toEqual([]);
  }
});

test('drop adds real files; independent count, type and byte limits filter the field', async ({ page }) => {
  const view = frame(page, 3);
  await view.locator('[data-drop]').evaluate((zone) => {
    const dataTransfer = new DataTransfer();
    for (let i = 0; i < 5; i++)
      dataTransfer.items.add(
        new File([new Uint8Array(i === 1 ? 2100000 : 1)], 'p' + i + '.png', { type: 'image/png' }),
      );
    dataTransfer.items.add(new File(['text'], 'readme.txt', { type: 'text/plain' }));
    zone.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }));
  });
  expect(await names(input(view))).toEqual(['p0.png', 'p2.png', 'p3.png']);
  const feedback = view.locator('[data-status]');
  await expect(feedback).toContainText('p1.png: over 2 MiB');
  await expect(feedback).toContainText('p4.png: file limit reached');
  await expect(feedback).toContainText('readme.txt: unsupported type');
  expect(await names(input(frame(page, 4)))).toEqual([]);
});

test('product lead image follows selection and gallery tiles stay independent', async ({ page }) => {
  const product = frame(page, 7);
  const gallery = frame(page, 4);
  await input(product).setInputFiles(images);
  await input(gallery).setInputFiles(images[2]);
  const lead = product.locator('[data-featured]');
  await expect(lead).toContainText('front.png');
  await lead.getByRole('button', { name: 'Remove front.png' }).press('Space');
  await expect(lead).toContainText('side.png');
  expect(await names(input(gallery))).toEqual(['detail.png']);
});

test('sortable selection updates multipart order after keyboard and drag actions', async ({ page }) => {
  const view = frame(page, 8);
  await input(view).setInputFiles(images);
  await view.getByRole('button', { name: 'Move side.png earlier' }).press('Enter');
  expect(await names(input(view))).toEqual(['side.png', 'front.png', 'detail.png']);
  await expect(view.getByRole('button', { name: 'Move side.png later' })).toBeFocused();
  const list = view.getByRole('list', { name: 'Selected files' });
  const dt = await page.evaluateHandle(() => new DataTransfer());
  await list.locator('[data-drag]').last().dispatchEvent('dragstart', { dataTransfer: dt });
  await list.getByRole('listitem').first().dispatchEvent('drop', { dataTransfer: dt });
  expect(await names(input(view))).toEqual(['detail.png', 'side.png', 'front.png']);
});

test('table and preview cards expose distinct file metadata and batch removal', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  const table = frame(page, 6);
  const cards = frame(page, 9);
  await input(table).setInputFiles([csv, ...images]);
  await input(cards).setInputFiles([csv, ...images]);
  await expect(table.getByRole('table', { name: 'Selected files' }).getByRole('columnheader')).toHaveCount(4);
  await expect(table.getByRole('rowheader', { name: 'report.csv' })).toBeVisible();
  await expect(cards.getByRole('listitem').filter({ hasText: 'report.csv' })).toContainText('text/csv');
  expect(await table.locator('[data-results]').evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
  await table.getByRole('button', { name: 'Remove all' }).press('Enter');
  await expect(input(table)).toBeFocused();
  expect(await names(input(table))).toEqual([]);
  expect(await names(input(cards))).toHaveLength(4);
});

test('progress queue stays distinct from native selection and reset clears that selection', async ({ page }) => {
  const view = frame(page, 5);
  await view.locator('tui-reui-upload').evaluate((node) => {
    const form = document.createElement('form');
    const button = document.createElement('button');
    button.type = 'reset';
    button.textContent = 'Reset files';
    node.replaceWith(form);
    form.append(node, button);
  });
  const progress = view.getByRole('progressbar', { name: 'capture.png transfer progress' });
  await expect(progress).toHaveAttribute('value', '46');
  await expect(view.getByText('Sample states')).toBeVisible();
  await input(view).setInputFiles(csv);
  const submitted = await view
    .locator('form')
    .evaluate((node) => new FormData(node).getAll('files').map((file) => file.name));
  expect(submitted).toEqual(['report.csv']);
  await view.getByRole('button', { name: 'Reset files' }).click();
  await expect(view.getByRole('list', { name: 'Selected files' })).toBeHidden();
  expect(await names(input(view))).toEqual([]);
  await expect(progress).toHaveAttribute('value', '46');
});
