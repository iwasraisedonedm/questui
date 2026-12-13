export const formats = {
  Document: 'pdf,doc,docx,rtf,odt,txt,md,mdx',
  Spreadsheet: 'xls,xlsx,csv,tsv,ods',
  Presentation: 'ppt,pptx,key,odp',
  Image: 'jpg,jpeg,png,svg,webp,gif,avif,heic,tiff,ico',
  Video: 'mp4,mov,webm,mkv,avi',
  Audio: 'mp3,wav,flac,m4a,ogg,aac',
  Archive: 'zip,tar,gz,tgz,rar,7z,bz2',
  Design: 'fig,sketch,psd,ai,xd',
  Code: 'html,css,js,mjs,cjs,jsx,ts,tsx,vue,astro,svelte,py,go,rs,sh,sql,graphql,prisma',
  Config: 'json,yaml,yml,toml,ini,env,tf,docker,make,gitignore',
  Data: 'parquet,xml,ipynb,safetensors,sqlite',
} as const;
const names = new Map(
  Object.entries(formats).flatMap(([family, entries]) => entries.split(',').map((ext) => [ext, family])),
);
const mime: Record<string, string> = {
  'application/pdf': 'pdf',
  'application/zip': 'zip',
  'application/json': 'json',
  'text/plain': 'txt',
  'text/csv': 'csv',
  'video/quicktime': 'mov',
  'image/jpeg': 'jpg',
  'image/svg+xml': 'svg',
  'image/heic': 'heic',
  'video/mp4': 'mp4',
  'audio/mpeg': 'mp3',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
};
export function classifyFile(value: string) {
  const raw = value.trim().toLowerCase();
  const known = mime[(raw.split(';', 1)[0] ?? '').trim()];
  if (known) return { label: known.toUpperCase(), family: names.get(known) ?? 'File' };
  const base = raw.split(/[?#]/, 1)[0];
  if (!base) return { label: 'FILE', family: 'Blank' };
  if (/[\\/]$/.test(base)) return { label: 'DIR', family: 'Folder' };
  const name = base.split(/[\\/]/).at(-1) ?? '';
  const part =
    name === '.gitignore' || name === '.dockerignore'
      ? 'gitignore'
      : name.startsWith('.env')
        ? 'env'
        : name === 'dockerfile'
          ? 'docker'
          : name === 'makefile'
            ? 'make'
            : name.includes('.')
              ? (name.split('.').at(-1) ?? '')
              : '';
  if (!part || !/^[a-z\d_-]{1,20}$/.test(part)) return { label: 'FILE', family: 'Blank' };
  return { label: part.toUpperCase(), family: names.get(part) ?? 'File' };
}
