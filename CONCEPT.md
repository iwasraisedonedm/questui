# Universal GUI contract

Normative v1. Applies to every public Astro component, internal primitive, catalog example and composition.

## Intent and authority

Modern browser-native terminal-inspired interfaces: legible information, compact rectangular geometry, precise linework, spatial rhythm and predictable interaction. Not a legacy CLI imitation. Astro SSR, semantic HTML and Tailwind CSS v4; progressive enhancement rather than mandatory client frameworks.

Design references: WebTUI, TUIMorphic, Termcn, Textfox, SRCL and the requested Rockaway system. Rockaway CONCEPT.md returned 404; this is an original contract based on the agreed design goals, not a verified adaptation.

This file establishes intent; design/DESIGN.md defines implementation; packages/ui/src/design-tokens.json defines machine-readable foundations; contract.css implements those foundations; theme.css owns palettes.

## Invariants

1. Square container geometry, 1px normal borders, 2px emphasis. Data shapes and glyphs may be circular when function requires.
2. Quarter-rem spacing rhythm; use named steps and intrinsic alignment. Never impose rigid character geometry on wrapping, localization or zoom.
3. Shared mono typography stack, modular role sizes, line-height and tabular numerical alignment.
4. Background, panel and raised surfaces; semantic foreground, muted, accent, status and control-outline roles.
5. Compact, standard and comfortable density changes spacing and minimum controls, not readable type.
6. Native controls and real accessible names; focus, disabled, selected, invalid, pressed, loading and readonly states are explicit. Color alone cannot carry meaning.
7. Preserve data geometry and provide accessible text alternatives. No theme-owned hardcoded colors.
8. Motion is purposeful, interruptible, optional and reduced-motion-aware. No default autoplay.
9. Intrinsic responsive layouts, min-width:0, local overflow for wide data, no unnecessary page overflow.
10. Preserve public APIs, escape untrusted content and delegate authentication, payment and persistence to secure caller-owned backends.
11. Every new component includes typed props, usage, catalog entry, behavior contract and applicable tests.
12. Enforce through static gates and runtime evidence; do not certify untested designs.

See design/DESIGN.md and design/CONFORMANCE.md.
