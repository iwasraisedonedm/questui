# Astro package workflow

Install and compose the supported Astro package. Use the docs site for rendered examples; it is not required by consuming projects.

```sh
pnpm add @questicles/questui
```

In the consumer's global stylesheet, import Tailwind before QuestUI:

```css
@import 'tailwindcss';
@import '@questicles/questui/styles.css';
```

Import components from `@questicles/questui` in `.astro` files and compose them with semantic HTML. Theme and density are controlled by the documented CSS custom properties and root data attributes. See the [package README](../../packages/ui/README.md), [API reference](API.md), and [design contract](../../design/DESIGN.md).

Verify the packed artifact from a clean consumer with `pnpm test:consumer`. QuestUI no longer publishes JSON manifests or a source-copy CLI; component previews and documentation remain in the Astro site.
