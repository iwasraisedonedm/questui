import { defaultVariant, pageGroups } from './catalog.mjs';

/** Select a variant by exact ID. Invalid IDs fail the build, not the user’s navigation. */
const selectedLayouts: Record<string, string> = {};
export const contactAction: string | undefined = undefined;
export const bookingUrl: string | undefined = undefined;

export function variantFor(kind: string): string {
  const selected = selectedLayouts[kind];
  const group = pageGroups.find((item) => item.kind === kind);
  const variant = selected ? group?.variants.find((item) => item.variant === selected) : defaultVariant(kind);
  if (!variant) throw Error('Invalid page layout for ' + kind);
  return variant.variant;
}

export function routeHref(kind: string, article?: string): string {
  if (article) return '/blog/' + encodeURIComponent(article) + '/';
  if (kind === 'home') return '/';
  const group = pageGroups.find((item) => item.kind === kind);
  if (!group || kind === 'article') throw Error('Unknown publication route: ' + kind);
  return group.route + '/';
}
