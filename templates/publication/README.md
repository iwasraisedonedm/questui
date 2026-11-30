# TUI Publication site

An offline-ready Astro starter with 11 route types and 25 layout variants. Defaults are already wired. From the library, browse `/pages/` or read `/page-catalog.json` for the exact page and layout IDs.

## Choose a layout

| Route | Layout IDs |
| --- | --- |
| / (also /home redirect) | signal, dispatch, briefing |
| /about | roster, chronicle |
| /services | directory, scope, blueprint |
| /solutions | systems, compare, signals |
| /faq | desk, ledger |
| /privacy | policy |
| /terms | agreement |
| /book | agenda, intake |
| /contact | dispatch, directory |
| /blog | featured, grid, archive |
| /blog/[slug] | reading, reference, field-note |

Run `pnpm tui starter create publication --out /path/to/new-app` from the provider checkout to preview the scaffold, then add `--apply` for a new destination. Edit `src/components/publication/config.ts` to choose a different layout; the catalog next to it lists the exact identifiers. Edit `src/components/publication/content.ts` to replace the sample studio and article data. The blog generates static pages from the post slugs.

From a built provider checkout, install the registry dependencies below into TARGET (this generated app). Use `--diff` instead of `--apply` first to review a copy. Install the pinned dependencies in TARGET, and run `pnpm dev` or `pnpm build`.

## Release checklist

Before publishing, replace all sample content, including legal placeholders, and verify the form endpoint and booking link. The starter defaults to noindex. Flip `site.preview` only after substituting approved content and business details. The contact form is a same-origin POST only; the host owns CSRF, data validation, retention, rate limiting, and response handling. The booking page links to a host-owned HTTPS scheduler; it never simulates an appointment or confirmation.

## Design decisions

- Canvas, panel, and raised areas map to existing semantic theme roles; emphasis adds the active surface without changing geometry. Native links, disclosure and focus states remain visible without animation.
- Joined panes use one seam, with DOM order matching mobile reading order. The featured home uses the 6px double / 1.5px region / 1px seam hierarchy; quieter editorial and legal layouts use simple linework. Compact diagrams replace wide graphics with a readable linear representation.
- Reference patterns: [Textual theme roles](https://textual.textualize.io/guide/design/), [Lip Gloss composition](https://github.com/charmbracelet/lipgloss#joining-paragraphs), [TermCN](https://www.termcn.dev/docs/components), and [Tuimorphic](https://tuimorphic.com/docs). These are references, not dependencies.
