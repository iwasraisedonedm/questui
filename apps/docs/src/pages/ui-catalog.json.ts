import { sharedNames, uiDirectories } from '../lib/catalog/ui-index.mjs';

export const prerender = true;

export function GET() {
  return Response.json({ version: 1, directories: uiDirectories, sharedNames });
}
