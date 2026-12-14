import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogCategories } from '../../apps/docs/src/lib/catalog-categories.mjs';

const projectRoot = resolve(fileURLToPath(new URL('.', import.meta.url)), '../..');
const categoryBySlug = new Map();

for (const { id, previews } of catalogCategories) {
  for (const preview of previews) {
    const source = readFileSync(resolve(projectRoot, `apps/docs/src/components/previews/${preview}.astro`), 'utf8');
    for (const [, slug] of source.matchAll(/<ComponentPreview\b[^>]*\bslug="([^"]+)"/g)) {
      categoryBySlug.set(slug, id);
    }
  }
}

export function componentCategoryForSlug(slug) {
  const category = categoryBySlug.get(slug);
  if (!category) throw new Error(`No current component category preview contains "${slug}".`);
  return category;
}

export function componentCategoryRoute(slug) {
  return `/components/browse/${componentCategoryForSlug(slug)}/`;
}

export async function openComponentCategory(page, slug) {
  await page.goto(componentCategoryRoute(slug));
  return page.locator(`article[data-component-entry="${slug}"]`);
}
