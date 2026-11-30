# Universal TUI design contract — v2

The [accessibility contract](design/ACCESSIBILITY.md) defines how native semantics and applicable W3C ARIA Authoring Practices govern all terminal surfaces.

Normative design authority for every public Astro component, internal primitive, example and application composition. This is a compact terminal-native web system, not a dashboard kit with a monospace font applied.

## Identity

A precision instrument: dense small monospace, square geometry, thin continuous rules, connected panes, short labels, restrained semantic colors, visible state and deliberate ASCII/box-drawing accents. The interface reads like an organized interactive terminal rather than a simulated vintage desktop. No default rounded cards, pill controls, shadows, gradients, glass, ornamental giant type, excessive gutters or retro block-heavy chrome.

## Reference hierarchy

[Rockaway](https://github.com/oddurs/rockaway/blob/main/docs/concept.md) is the architectural reference: cell dimensions, topology before glyphs, separation of content and chrome, invariant state geometry, declared exceptions, theme roles and layered evidence. [Tuile](https://github.com/osyna/tuile/blob/main/docs/src/reference/widget-contract.md) informs widget anatomy, state ownership, graceful size degradation and scoped events. [WebTUI](https://webtui.ironclad.sh/) informs terminal typography and CSS-native boxes; [TUIMorphic](https://tuimorphic.com/docs) compact interactive composition; [Textfox](https://github.com/adriankarlen/textfox) continuous browser chrome; [Termcn](https://www.termcn.dev/llms.txt) developer/AI widget breadth. These latter four are visual direction, not claims of source parity. Midnight Commander is explicitly excluded. Adapt principles; do not import terminal engines or copy upstream code.

## Invariants

- C01 — Semantics stay in the DOM. Chrome never substitutes for a control, accessible name or actual content.
- C02 — Square by default: radius zero, a single quiet CSS-pixel rule; when a composition needs a hierarchy, use one 6px-total double workspace border (2px rail + 2px gap + 2px rail), a 1.5px solid primary task region, and 1px nested widgets and seams. If titled, the workspace is labeled at inline start and its primary region at inline end; the inner border is uninterrupted.
- C03 — A cell is character advance by line box. Use character and row counts for terminal alignment; allow intrinsic reflow, user zoom and arbitrary language content.
- C04 — One compact monospace voice. Hierarchy primarily uses weight, case, reverse, position and linework; larger typography is exceptional, not routine widget chrome.
- C05 — A boundary has one owner. Adjacent connected regions share one seam; geometry, not repeated font glyphs, guarantees continuity.
- C06 — Themes map semantic roles. Color supplements explicit marks and text, never replaces them.
- C07 — State does not shift surrounding geometry. Reserve mark space; distinguish keyboard cursor, selection, activation and current route.
- C08 — Density changes spacing and target minima, not readable font size. Never trade usable targets for terminal fidelity.
- C09 — Widgets share frame/header/body/footer anatomy, own only documented local state, and leave network, persistence, authorization and committed outcomes to callers.
- C10 — Keyboard ownership is local; native editing and tab navigation win. Overlays return focus, preserve context and expose dismissal.
- C11 — Narrow regions degrade visibly: wrap, stack, locally scroll or disclose; never hide a required action silently.
- C12 — Motion is optional and informational, never needed to understand state. Reduced motion retains the same information.
- C13 — Render actual values, accessible alternatives, valid native semantics and escaped untrusted content; never fake successful backend work.
- C14 — Preserve public props, slots and supported class overrides. Prefer existing primitives, finite variants and Astro SSR over new runtime dependencies.
- C15 — Declare geometric exceptions with nonempty reasons. Source checks, executed browser tests and visual review are distinct evidence; never certify untested components.

## Authority and implementation status

[design/DESIGN.md](design/DESIGN.md) defines normative rules and target recipes; [design/CONFORMANCE.md](design/CONFORMANCE.md) defines evidence; [design/TOKENS.md](design/TOKENS.md) defines token architecture and benchmarking; design-tokens.json is the canonical source; [designtoken.md](designtoken.md), tokens.css and tokens.dtcg.json are generated; contract.css owns layout recipes and theme.css imports generated palettes. [Visual guide](docs/design/TUI-DESIGN-LANGUAGE.md) illustrates this authority. OpenSpec tracks migration. V2 is a design target, not a claim that every existing export already conforms. Existing package APIs and accessible defaults stay intact during adoption.
