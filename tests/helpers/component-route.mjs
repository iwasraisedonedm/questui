import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogFamilies } from '../../apps/docs/src/lib/catalog-families.mjs';

const projectRoot = resolve(fileURLToPath(new URL('.', import.meta.url)), '../..');
const familyBySlug = new Map();

for (const { id, preview } of catalogFamilies) {
  const source = readFileSync(resolve(projectRoot, `apps/docs/src/components/previews/${preview}.astro`), 'utf8');
  for (const [, slug] of source.matchAll(/<ComponentPreview\b[^>]*\bslug="([^"]+)"/g)) {
    familyBySlug.set(slug, id);
  }
}

export function componentFamilyForSlug(slug) {
  const family = familyBySlug.get(slug);
  if (!family) throw new Error(`No current component family preview contains "${slug}".`);
  return family;
}

export function componentFamilyRoute(slug) {
  return `/components/browse/${componentFamilyForSlug(slug)}/`;
}

export async function openComponentFamily(page, slug) {
  await page.goto(componentFamilyRoute(slug));
  return page.locator(`article[data-component-entry="${slug}"]`);
}
