import { expect, test } from '@playwright/test';

test('finite and two-up carousel controls stop without losing keyboard focus', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const finite = page.locator('#nine-carousel-demo');
  const previous = finite.getByRole('button', { name: 'Previous slide' });
  const next = finite.getByRole('button', { name: 'Next slide' });
  await expect(previous).toBeDisabled();
  await next.press('Enter');
  await expect(finite.getByRole('status')).toHaveText('Slide 2 of 5');
  for (let n = 3; n <= 5; n++) {
    await next.press('Space');
    await expect(finite.getByRole('status')).toHaveText(`Slide ${n} of 5`);
  }
  await expect(next).toBeFocused();
  await expect(next).toBeDisabled();
  const pair = page.locator('#nine-carousel-multiple-demo');
  await expect(pair.locator('[data-carousel-position]')).toHaveText('Slides 1–2 of 5');
  for (let i = 0; i < 3; i++) await pair.getByRole('button', { name: 'Next slide' }).press('Enter');
  await expect(pair.getByRole('status')).toHaveText('Slides 4–5 of 5');
  await expect(pair.getByRole('button', { name: 'Next slide' })).toBeDisabled();
});

test('horizontal and vertical loops wrap; thumbnail state follows native scrolling', async ({ page }) => {
  await page.goto('/reference-patterns/');
  for (const id of ['nine-carousel-looped-demo', 'nine-carousel-vertical-demo']) {
    const sample = page.locator('#' + id);
    const previous = sample.getByRole('button', { name: 'Previous slide' });
    const next = sample.getByRole('button', { name: 'Next slide' });
    await previous.press('Enter');
    await expect(sample.getByRole('status')).toHaveText('Slide 5 of 5');
    await next.press('Enter');
    await expect(sample.getByRole('status')).toHaveText('Slide 1 of 5');
    for (let n = 2; n <= 5; n++) {
      await next.press('Enter');
      await expect(sample.getByRole('status')).toHaveText(`Slide ${n} of 5`);
    }
    await next.press('Enter');
    await expect(sample.getByRole('status')).toHaveText('Slide 1 of 5');
    await expect(sample.locator('[data-carousel-slide]')).toHaveCount(5);
  }
  const thumbnails = page.locator('#nine-carousel-thumbnail-demo');
  const fourth = thumbnails.getByRole('button', { name: /Slide 4 of 5/ });
  await fourth.press('Space');
  await expect(fourth).toHaveAttribute('aria-current', 'true');
  await expect(fourth).toBeFocused();
  const track = thumbnails.locator('[data-carousel-track]');
  await track.evaluate((el) => el.scrollTo({ left: 0, behavior: 'instant' }));
  await expect(thumbnails.getByRole('status')).toHaveText('Slide 1 of 5');
  await expect(thumbnails.getByRole('button', { name: /Slide 1 of 5/ })).toHaveAttribute('aria-current', 'true');
});
