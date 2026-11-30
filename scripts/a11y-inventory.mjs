import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const scopes = [
  'packages/ui/src/components',
  'packages/ui/src/internal',
  'packages/blocks/src',
  'packages/widgets/src',
  'templates',
  'apps/docs/src',
];
const nativeControls = /<(a|button|input|select|textarea|details|dialog|summary|fieldset|table|meter|progress)\b/gi;
const roleUse = /(?:\brole\s*=\s*|\bsetAttribute\(\s*['"]role['"]\s*,\s*)['"]([a-z-]+)['"]/gi;
const exportedPaths = new Set(
  [
    ...readFileSync(resolve(root, 'packages/ui/src/index.ts'), 'utf8').matchAll(
      /from '\.\/(components\/[^']+\.astro)'/g,
    ),
  ].map((match) => 'packages/ui/src/' + match[1]),
);
const uniq = (values) => [...new Set(values)].sort();

const sources = scopes.flatMap((dir) =>
  readdirSync(resolve(root, dir), { recursive: true })
    .filter((name) => name.endsWith('.astro'))
    .sort()
    .map((name) => {
      const path = dir + '/' + name;
      const text = readFileSync(resolve(root, path), 'utf8');
      const roles = uniq([...text.matchAll(roleUse)].map((match) => match[1]));
      const native = uniq([...text.matchAll(nativeControls)].map((match) => match[1].toLowerCase()));
      const keyboard = /\bkeydown\b|\bkeyup\b/.test(text);
      return { path, publicExport: exportedPaths.has(path), native, roles, keyboard, evidence: 'source hints only' };
    }),
);

const report = {
  publicExports: exportedPaths.size,
  componentSources: sources.filter(({ path }) => path.startsWith('packages/ui/src/components/')).length,
  total: sources.length,
  manualReviewCandidates: sources.filter(({ roles, keyboard }) => roles.length || keyboard).length,
  sources,
};
if (process.argv.includes('--json')) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(
    `ARIA source inventory: ${report.publicExports} public exports, ${report.componentSources} component source files; ${report.total} Astro sources; ${report.manualReviewCandidates} with literal roles or keyboard handlers.`,
  );
  console.log(
    'Native and explicit patterns may be composed or computed. Use --json for file-level hints; this does not prove behavior or accessibility.',
  );
}
