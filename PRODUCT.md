# quesTUI product

## Purpose

QuestUI is an Astro component framework for building accessible, terminal-inspired web interfaces. It provides Astro components, shared CSS and Tailwind CSS v4 tokens, theme palettes, and a compact rendered catalog.

## Audience and workflows

The primary audience is frontend developers building documentation, developer tools, operations consoles, dashboards, and other information-dense interfaces with Astro. Consumers install the `questui` package and compose native HTML controls and exported Astro components with the shared theme and tokens.

The documentation site is both the product guide and the live reference catalog. It is not a requirement for using the package. The package's supported versions and integration limits are maintained in [Supported Environments](docs/design/SUPPORTED-ENVIRONMENTS.md).

## Product principles

- Astro components render useful semantic HTML without requiring a client framework.
- HTML and browser behavior provide the foundation; JavaScript is limited to behavior that native elements and CSS cannot provide.
- CSS and Tailwind CSS v4 consume one canonical token source. Generated outputs are checked rather than edited independently.
- Inline SVG is the preferred authored icon format when a text glyph is not sufficient. Icons use the shared visual grammar and never replace accessible names.
- Consumers can compose and theme the framework through documented props, slots, tokens, CSS custom properties, and package exports.
- Accessibility, responsive reflow, and readable information density are product requirements.

## Scope

The product includes the `questui` Astro package, its tokens and themes, documentation and examples, a copyable Astro block atlas, and the scripts that validate those public contracts. Astro and Tailwind CSS v4 are the supported integration path.

The visual identity is defined by [CONCEPT.md](CONCEPT.md) and implemented by [design/DESIGN.md](design/DESIGN.md). Token ownership and generation are documented in [design/TOKENS.md](design/TOKENS.md) and the generated [token reference](designtoken.md).

## Non-goals

- A framework-agnostic or React/Vue/Svelte component runtime.
- A terminal emulator, backend, authentication system, data service, or persistence layer.
- Requiring hydration for static presentation or basic form and navigation behavior.
- Reproducing upstream reference projects or distributing their runtimes and assets.
- Making every catalog specimen a supported public package component.
- Claiming universal browser, adapter, assistive-technology, or WCAG conformance beyond the verification recorded by the project.
