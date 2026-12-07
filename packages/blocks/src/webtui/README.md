# WebTUI in quesTUI

The [WebTUI catalog](https://questui-git-main-questiclessss.vercel.app/catalog/webtui/) maps all 20 core component pages from [WebTUI](https://webtui.ironclad.sh/) to canonical quesTUI native Astro previews, installers and committed WebP screenshots. The coverage endpoint records the source revision and the optional packages deliberately not installed. This is an adaptation of interface patterns, not an import of WebTUI HTML, CSS or fonts.

- **Layout Workbench:** a file index, read-only preview and line-number inspector. Native controls and container queries switch the active file, hide its line numbers and reflow the panes. No client JavaScript, storage or real filesystem access is involved.
- **ASCII Frame Study:** native details disclosures exercise single, double, partial and dashed semantic CSS rules; no font-specific drawing or decorative shadow is necessary.

Both new patterns have independent, copyable Astro files and require only the shared Tailwind v4 theme.
