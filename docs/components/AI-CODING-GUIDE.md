# Coding assistant guide

Use QuestUI as an Astro package. The rendered component examples live at `/components/browse/`; the compact `/catalog/` page links to current collections. Do not search for or generate JSON registry manifests.

```sh
pnpm add @questicles/questui
```

```css
@import 'tailwindcss';
@import '@questicles/questui/styles.css';
```

Prefer an existing exported component and its documented props. Compose semantic HTML and Astro components, style with the package tokens and CSS, and use inline SVG for authored icons. Add client-side behavior only when native HTML and CSS cannot meet the interaction requirement. Verify the consuming Astro build with `pnpm test:consumer` and follow the relevant keyboard/accessibility checks in [Contributing](../../CONTRIBUTING.md).
