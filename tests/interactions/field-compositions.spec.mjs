import { expect, test } from '@playwright/test';

const preview = (page, id) => page.locator(`[data-pattern-frame="uiable-field-${id}"]`);

test('choice cards preserve native arrow selection and group instructions', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const group = preview(page, 'choice-card').getByRole('group', { name: 'Compute environment' });
  const first = group.getByRole('radio', { name: /^Kubernetes/ });
  const second = group.getByRole('radio', { name: /^Virtual machine/ });
  await expect(group).toHaveAccessibleDescription('Select the compute environment for your cluster.');
  await expect(first).toBeChecked();
  await first.press('ArrowDown');
  await expect(second).toBeChecked();
  await expect(second).toBeFocused();
});

test('responsive profile field responds to its own pane while keeping help and Cancel', async ({ page }) => {
  await page.setViewportSize({ width: 670, height: 740 });
  await page.goto('/reference-patterns/');
  const panel = preview(page, 'responsive');
  const row = panel.locator('.tui-form-field__row');
  const columns = () => row.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length);
  expect(await columns()).toBe(2);
  await panel.locator('form').evaluate((element) => {
    element.style.inlineSize = '245px';
  });
  expect(await columns()).toBe(1);
  await expect(panel.getByRole('textbox', { name: 'Name' })).toHaveAccessibleDescription(
    'Provide your full name for identification.',
  );
  await expect(panel.getByRole('link', { name: 'Cancel' })).toBeVisible();
});

test('textarea instructions may precede or follow the control without losing the accessible description', async ({
  page,
}) => {
  await page.goto('/reference-patterns/');
  const examples = [
    ['field', 'Message', 'Describe the issue before sharing a message.', true],
    ['helper-text', 'Project description', 'Include the goal and what your team needs to know.', false],
  ];
  for (const [id, name, text, before] of examples) {
    const box = page.locator('[data-pattern-frame="uiable-textarea-' + id + '"]').getByRole('textbox', { name });
    await expect(box).toHaveAccessibleDescription(text);
    expect(
      await box.evaluate((el) => {
        const help = document.getElementById(el.getAttribute('aria-describedby'));
        return !!(help.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
      }),
    ).toBe(before);
    await box.focus();
    await expect(box).toBeFocused();
  }
});
