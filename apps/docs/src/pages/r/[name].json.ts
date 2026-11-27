import { readFile } from 'node:fs/promises';
import { resolve, dirname, relative, sep } from 'node:path';
import { registryComponents } from '../../lib/registry-components';
import { registryStyles } from '../../lib/registry-styles';

export const prerender = true;

export function getStaticPaths() {
  return [
    { params: { name: 'theme' } },
    ...registryComponents.map(({ name }) => ({ params: { name } })),
  ];
}

export async function GET({ params }: { params: { name?: string } }) {
  const name = params.name;
  const isTheme = name === 'theme';
  const component = registryComponents.find((entry) => entry.name === name);
  if (!name || (!isTheme && !component)) {
    return new Response('Registry item not found', { status: 404 });
  }

  const title = isTheme ? 'Terminal theme' : component!.exportName;
  const sourcePath = resolve(process.cwd(), '../../', isTheme ? registryStyles[0].path : `packages/ui/src/components/${title}.astro`);
  const files = isTheme
    ? await Promise.all(registryStyles.map(async (file) => {
        const css = await readFile(resolve(process.cwd(), '../../', file.path), 'utf8');
        return { ...file, content: file === registryStyles[0] ? css.replace('@source "./components";', '@source "../components/tui";') : css };
      }))
    : [{ path: `packages/ui/src/components/${title}.astro`, type: 'registry:file' as const, target: `src/components/tui/${name}.astro`, content: await readFile(sourcePath, 'utf8') }];

  const componentRoot=resolve(process.cwd(),'../../packages/ui/src/components');
  // Preserve relative imports in copied Astro components, including internal helpers.
  const seen=new Set([sourcePath]);
  async function collect(path:string,source:string){
    for(const match of source.matchAll(/(?:from\s*|import\s*)['"](\.\.?\/[^'"]+\.(?:astro|ts|js|css))['"]/g)){
      const dependency=resolve(dirname(path),match[1]);
      const rel=relative(componentRoot,dependency);
      if(rel==='..'||rel.startsWith('..'+sep)||seen.has(dependency))continue;
      seen.add(dependency);
      const dependencyContent=await readFile(dependency,'utf8');
      files.push({path:'packages/ui/src/components/'+rel,type:'registry:file',target:'src/components/tui/'+rel,content:dependencyContent});
      await collect(dependency,dependencyContent);
    }
  }
  if(!isTheme){
    await collect(sourcePath,files[0].content);
  }
  return new Response(JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name,
    type: 'registry:item',
    title,
    description: isTheme
      ? 'Tailwind CSS v4 theme tokens for terminal-inspired components.'
      : `Astro ${name} component from TUI Components.`,
    ...(isTheme ? {} : { registryDependencies: ['@tui-components/theme'] }),
    files,
  }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
