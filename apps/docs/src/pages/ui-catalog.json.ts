import { sharedNames, uiCollections, uiDirectories } from '../lib/catalog/ui-index.mjs';

export const prerender = true;

export function GET() {
  return Response.json({ version: 1, collections: uiCollections, directories: uiDirectories, sharedNames });
}
