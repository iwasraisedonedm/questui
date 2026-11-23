import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const components = [
  'alert', 'badge', 'button', 'card', 'checkbox',
  'input', 'progress', 'separator', 'spinner', 'textarea',
];

export const prerender = true;

export function getStaticPaths() {
  return ['theme', ...components].map((name) => ({ params: { name } }));
}

export async function GET({ params }: { params: { name?: string } }) {
  const name = params.name;
  if (!name || (name !== 'theme' && !components.includes(name))) {
    return new Response('Registry item not found', { status: 404 });
  }

  const isTheme = name === 'theme';
  const title = isTheme ? 'Terminal theme' : name.charAt(0).toUpperCase() + name.slice(1);
  const sourcePath = isTheme
    ? resolve(process.cwd(), '../../packages/ui/src/theme.css')
    : resolve(process.cwd(), `../../packages/ui/src/components/${title}.astro`);
  const content = await readFile(sourcePath, 'utf8');
  const target = isTheme ? 'src/styles/tui-theme.css' : `src/components/tui/${name}.astro`;

  return new Response(JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name,
    type: 'registry:item',
    title,
    description: isTheme
      ? 'Tailwind CSS v4 theme tokens for terminal-inspired components.'
      : `Astro ${name} component from TUI Components.`,
    ...(isTheme ? {} : { registryDependencies: ['@tui-components/theme'] }),
    files: [{
      path: isTheme ? 'packages/ui/src/theme.css' : `packages/ui/src/components/${title}.astro`,
      type: 'registry:file',
      target,
      content,
    }],
  }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
