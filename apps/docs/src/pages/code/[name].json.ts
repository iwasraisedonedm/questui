import { resolve } from 'node:path';
import { emitProjectCode, projectCodeNames } from '../../lib/project-code.mjs';
import { GET as registry } from '../r/[name].json.ts';

export const prerender = true;
export function getStaticPaths() {
  return projectCodeNames.map((name) => ({params:{name}}));
}

export async function GET({params}: {params:{name?: string}}) {
  if (!params.name || !projectCodeNames.includes(params.name)) return new Response(null,{status:404});
  const bundle = await emitProjectCode(resolve(process.cwd(),'../../'), params.name, async (name) => {
    const response = await registry({params:{name}});
    if (!response.ok) throw Error('Project source not found: ' + name);
    return response.json();
  });
  return Response.json(bundle);
}
