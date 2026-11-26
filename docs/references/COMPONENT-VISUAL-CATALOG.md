# Component visual catalog

The docs catalog at `/components/` contains one live default preview, API notes, usage example, and captured PNG for each Astro export. The preview registry is the single source for its current item count. Screenshots are tightly cropped to the preview frame; they supplement the semantic live examples.

## Capture setup

- Browser: controlled Chromium through `agent-browser`
- Page: `http://localhost:4321/components/` (or a different local docs URL passed to the script)
- Viewport: 1280 × 900 CSS pixels
- Device scale factor: 1
- Color scheme: dark
- Motion preference: reduced motion
- Readiness: wait for the page, then `document.fonts.ready`
- Target: `[data-preview-frame="<component-slug>"]`
- Output: `apps/docs/public/screenshots/components/<component-slug>.png`

## Reproduce captures

From the repository root, start the docs app:

```sh
pnpm --filter @tui-components/docs dev -- --host 127.0.0.1
```

In another terminal, capture every component:

```sh
node scripts/capture-component-visual-catalog.mjs
```

The script reads the checked-in component slug registry, enforces unique targets, opens the catalog in a named `agent-browser` session, sets the fixed viewport and media preferences, waits for font readiness, and captures each frame. Pass a local docs URL as its first argument when the server uses another address:

```sh
node scripts/capture-component-visual-catalog.mjs http://localhost:4322/components/
```

To recapture only selected slugs after changing their component or preview, append the desired slugs after the URL, for example `node scripts/capture-component-visual-catalog.mjs http://localhost:4321/components/ box avatar`.

## Verify the catalog

Run the preview/export parity check after building, then check image files and built-site assets:

```sh
pnpm build
node scripts/verify-component-visual-catalog.mjs previews
node scripts/verify-component-visual-catalog.mjs screenshots
```

Captures intentionally show only documented default states, use deterministic sample content, and keep dialogs, drawers, menus, popovers, tooltips, and disclosure trees closed or unfocused.
