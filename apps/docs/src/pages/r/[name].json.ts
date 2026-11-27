import { readFile } from 'node:fs/promises';
import { resolve, dirname, relative, sep } from 'node:path';
import { registryComponents } from '../../lib/registry-components';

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
  const sourcePath = isTheme
    ? resolve(process.cwd(), '../../packages/ui/src/theme.css')
    : resolve(process.cwd(), `../../packages/ui/src/components/${component!.exportName}.astro`);
  const content = await readFile(sourcePath, 'utf8');
  const target = isTheme ? 'src/styles/tui-theme.css' : `src/components/tui/${name}.astro`;

  const componentRoot=resolve(process.cwd(),'../../packages/ui/src/components');
  const files=[{path:isTheme?'packages/ui/src/theme.css':`packages/ui/src/components/${title}.astro`,type:'registry:file',target,content}];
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
    await collect(sourcePath,content);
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
