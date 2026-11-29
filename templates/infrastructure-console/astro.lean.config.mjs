import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { stylesheet } from './tui-css-profile.mjs';
const root = fileURLToPath(new URL('./', import.meta.url));
export default defineConfig({
  output: 'static',
  vite: { resolve: { alias: { 'virtual:tui-starter-css': stylesheet(root) } }, plugins: [tailwindcss()] },
});
