# TypeUI terminal study

This collection tracks the 101 examples in the [public TypeUI terminal gallery](https://www.typeui.sh/terminal-ui). The upstream gallery informs the interactions and layout only. The demos here are original Astro, quesTUI primitives, Tailwind CSS v4, and accessible browser controls. They use local fixture data only.

- `catalog.mjs` maps each source slug to one live quesTUI preview and its install resource. It uses the existing resource where it already implements the pattern.
- Dedicated recipes are in this directory. Themes and existing primitives are resolved by the standard registry. The install payload also contains any local Astro siblings used by a recipe.
- The website displays the entries at `/catalog/typeui-terminal/` and includes them in `/ui-catalog.json`. Every entry has a real rendered WebP, a live preview, a source reference, and a code panel.

After `pnpm build`, run `node scripts/verify-ui-catalog.mjs`, `node scripts/verify-typeui-consumer.mjs`, and `pnpm exec playwright test tests/reference-app/typeui-terminal.spec.mjs`.
To refresh specimen images, serve the docs locally and run `node scripts/capture-typeui-terminal.mjs http://127.0.0.1:4358` (Chromium and `cwebp` required). Append slugs to refresh only those specimens. Rebuild after committing the screenshots and manifest.
