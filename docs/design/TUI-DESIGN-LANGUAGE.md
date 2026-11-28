# TUI Design Language

> Visual guide. [Universal contract v2](../../design/DESIGN.md) is normative and takes precedence over historical size suggestions in this guide. The target is compact 12–14px monospace chrome at the default root, square single-line framing and connected panels; larger type is exceptional. Existing components are not automatically certified.

## Purpose

This document describes the visual and interaction language for the TUI component library. It is the shared picture contributors should have in mind when they design a primitive, build a component, compose a screen, choose a token, or review a screenshot.

The library brings the character of old-school terminal interfaces into semantic, browser-native UI. It should feel like a carefully organized control surface: compact, deliberate, information-rich, and built from text, lines, box-drawing forms, and a restrained palette. Its browser rendering should preserve the clarity and keyboard orientation of a terminal without pretending that a web page is a real shell.

Modernized terminal design is the direction: precise single-pixel rules, compact titles, connected surfaces, and restrained contrast rather than heavy retro blocks or simulated desktop chrome. [textfox](https://github.com/adriankarlen/textfox) is a structural reference for continuous linework and compact chrome. Midnight Commander is not a design reference. Legacy rounded props remain compatible but square rendering is the default; double framing is exceptional.

Follow explicit project scope and owner constraints first, then the canonical contract, then this illustrative visual guide. The [reference evidence](../references/TUI-DESIGN-BENCHMARK.md) records observed upstream values separately from adopted rules.

The design takes visual and compositional cues from [WebTUI](https://webtui.ironclad.sh/) and [Tuimorphic](https://tuimorphic.com/docs). Those projects are references for terminal typography, character-cell spacing, box framing, themes, and component states. They are not templates to copy. This library keeps its Astro-native implementation, its public API, and its own token system.

[termcn](https://www.termcn.dev/llms.txt) is an additional reference for developer-facing data, AI workflows, navigation and terminal visualization breadth. Translate useful contracts into native browser semantics and existing tokens; do not import Ink/OpenTUI runtime or copy their implementation.

## Frontend implementation contract

This is an Astro frontend UI component library for websites and web applications, not a terminal emulator or a CLI runtime. Components render browser-native HTML and use Tailwind CSS v4 semantic theme utilities (`bg-terminal-*`, `text-terminal-*`, `border-terminal-*`) backed by the existing `--tui-*` tokens. Shared component CSS handles geometry and interaction states when utilities alone are insufficient. Keep consumer class overrides, responsive composition, accessible native controls and minimal scoped client JavaScript. Do not introduce terminal runtime dependencies, fixed desktop-only assumptions or application-owned business logic.

## Design Intent

The interface should communicate its hierarchy through a small number of dependable signals: position, type scale, spacing, color role, surface depth, and line work. A user should be able to scan a screen and tell what area they are in, which items belong together, what can be operated, what is selected, and what needs attention.

The visual mood is technical and nostalgic, but the reading experience remains contemporary. Dense data should still have breathing room. Status color must have a text or shape cue beside it. Focus must be visible. Content must remain readable when animation is absent, a theme changes, or a viewport narrows.

### Core Principles

1. **Terminal first.** Use monospaced typography, character-aligned spacing, restrained color, and purposeful line work as the foundation.
2. **Compact, never cramped.** Prefer useful information density over decorative whitespace, while leaving enough separation for fast scanning and accurate interaction.
3. **Hierarchy before ornament.** Use size, weight, placement, framing, and semantic color to express importance. Do not add decoration that competes with content.
4. **Surfaces have jobs.** A background, panel, inset control, raised item, and overlay must be distinguishable by a repeatable rule.
5. **Lines organize.** Borders and separators describe containment, alignment, and grouping. They should not become a grid drawn around every element.
6. **State is explicit.** Focus, selection, current location, disabled state, loading, and outcome must be visible and semantically represented.
7. **Themes recolor roles.** A theme changes the palette, not the component hierarchy, meaning, or interaction model.
8. **Native behavior is the default.** Prefer semantic HTML and browser controls; add custom interaction only where the reference behavior or user need calls for it.
9. **Every component composes.** A component should remain useful on its own and retain its meaning when nested inside another framed surface.

## Visual Grammar

### Character-Cell Foundation

The design uses a monospaced font so labels, values, borders, and ASCII marks align predictably. Horizontal spacing should be considered in character units (`ch`); vertical rhythm should be considered in line units (`lh`). These units make grids, boxes, code, and data tables feel related even when their containers resize.

The interface should not force every region to a fixed character width. Use character units for alignment, gaps, and terminal-like measures, while allowing content regions to shrink, wrap, and scroll when the viewport requires it. Long identifiers and log lines must not push neighboring regions off screen.

### Typography

Typography should resemble a legible terminal display rather than a generic dashboard. The default family is a system monospace stack, with a project or consumer override allowed through the theme font token. Avoid mixing in a proportional display face for headings; consistency is more valuable than a novelty contrast.

| Role | Intended treatment | Current scale reference |
|---|---|---|
| Page title | Strongest text on a page; concise and easy to locate | `2rem`, bold |
| Major section heading | Clear section boundary; often paired with a bottom rule or label | `1.5rem`, bold |
| Subsection heading | Distinguishable from body copy without dominating a compact screen | `1.125rem` to `1.25rem`, semibold |
| Body and data | High-legibility default for prose, rows, and control values | `1rem` or `0.875rem` |
| Supporting text | Help, timestamps, metadata, secondary labels | `0.75rem` to `0.875rem` |
| Micro-label | Short field names, compact metadata, caps, and state tags | Around `0.7rem` to `0.75rem`, with restrained tracking |
| Code and key hints | Monospaced inline or block content; distinguishable by surface and border | Inherit body size unless density requires a documented adjustment |

Use the scale as a system rather than setting a new size for each component. A component may have a small, medium, or large size when that difference changes its use; size variants should map to the same shared scale. Do not make essential labels or status values tiny simply to fit more content.

Body line height should support scanning and multi-line reading. Compact data rows may use a tighter rhythm than prose, but labels, values, and interactive targets must not collapse into one visual line. Uppercase text is for short headings, tags, and control-room labels; use sentence case for longer reading content.

### Component Scale and Geometry

Components use a small shared geometry scale. Values below are the target reference for new work; an existing component may differ where native control behavior or captured reference evidence requires it. New variants should map to these roles rather than inventing unrelated dimensions.

| Size role | Text | Typical use | Target control geometry |
|---|---|---|---|
| Small | `0.75rem` | Dense toolbars, metadata controls, compact tables | About `2rem` minimum block size; `0.5ch` inline padding |
| Medium | `0.875rem` | Default buttons and form controls | About `2.5rem` minimum block size; `0.75ch` to `1ch` inline padding |
| Large | `1rem` | Primary, high-visibility, or touch-priority controls | About `3rem` minimum block size; `1ch` to `1.5ch` inline padding |

Size variants change both type and usable area. They should not change semantic importance by themselves. A primary action is distinguished by its action role and state, not merely because it is larger.

Use these geometry rules as the default:

- **Line height:** body copy typically uses `1.4` to `1.65`; compact labels may be tighter if they remain readable.
- **Inline spacing:** use half-character steps for close pairs and one character step for ordinary control or content padding.
- **Block spacing:** use half-line steps inside a group and one line step between related groups; use larger gaps only between major regions.
- **Panel inset:** give a framed region enough inner padding to keep content clear of the border, generally at least `1ch` horizontally and `0.5lh` vertically.
- **Standard border:** one quiet line. Use a double frame only for intentionally stronger emphasis.
- **Focus indicator:** at least a two-pixel visible outline with offset from the control boundary; it must remain distinct against both the control surface and its parent.
- **Targets:** visual density never removes a usable pointer target or keyboard focus area. Small variants are for compact contexts, not for making essential actions difficult to operate.
- **Glyphs:** align terminal symbols to the surrounding text line; do not enlarge a decorative glyph until it disrupts row rhythm.

The values are a design scale, not a mandate to force every component to the same height. Native input types, platform controls, and content-driven components may need different geometry. Those differences should be documented and should still read as part of the same scale.

### Color and Theme Roles

Color communicates role, not decoration. Components consume semantic tokens instead of embedding palette values. The current theme contract provides roles for the canvas, panel, raised surface, quiet line, control boundary, primary text, muted text, accent, strong accent surface, danger, warning, and success.

| Token role | Purpose |
|---|---|
| `bg` | The deepest page or workspace canvas |
| `panel` | A contained region that groups a related task or information set |
| `raised` | A stronger surface used for headers, selected rows, or controls that sit above a panel |
| `line` | Dividers, table rules, outlines, and quiet framing |
| `control-line` | Higher-contrast boundary for idle inputs, secondary controls, and disclosure triggers |
| `fg` | Primary content and values |
| `muted` | Secondary content, metadata, hints, and less prominent labels |
| `accent` | Active navigation, focus, primary actions, and meaningful emphasis |
| `accent-strong` | A restrained accent-tinted background for selected or emphasized content |
| `success`, `warning`, `danger` | Outcome and risk states that must also have a text, icon, or shape cue |

The existing themes are `dark`, `light`, `amber`, `catppuccin`, `everforest`, `gruvbox`, `nord`, `osmium`, `vitesse`, `tokyo-night-dark`, and `tokyo-night-light`. Every theme maps to the same semantic roles. A success badge means success in every theme; only its palette changes.

The default dark theme currently grounds those roles in these values. The other themes keep the same role mapping with their own palettes.

| Role | Default dark value |
|---|---|
| Canvas (`bg`) | `#0d1110` |
| Panel | `#121a17` |
| Raised surface | `#19231f` |
| Quiet line | `#31433a` |
| Control boundary | `#5f6f66` |
| Primary text (`fg`) | `#e4eee8` |
| Muted text | `#91a69a` |
| Accent | `#5cdb9c` |
| Strong accent surface | `#102c20` |
| Danger | `#ff8e8e` |
| Warning | `#f3c96b` |
| Success | `#77e3aa` |

The palette should remain restrained. Most of the screen belongs to neutral surfaces and text. Accent colors should guide the eye to the current location or primary action, while success, warning, and danger should be reserved for actual state. Do not use color as the only carrier of meaning, and do not invent a new semantic color for a one-off component.

Contrast, focus visibility, and status readability are design requirements, not aesthetic preferences. Theme work must be checked with measured evidence across the full theme set. If a theme cannot distinguish muted content, borders, and state colors clearly, the tokens need correction rather than a local component workaround.

### Surface Depth and Nesting

Surfaces form a shallow hierarchy. Each layer should answer a question: where am I, what belongs together, what is interactive, or what is temporarily in front?

1. **Canvas:** the page or application workspace background.
2. **Panel:** a large region that groups a task, navigation area, or information family.
3. **Raised surface:** a header, table head, selected row, or actionable item that must sit above its parent panel.
4. **Inset surface:** an input, code area, log viewport, or other place where content is entered or inspected.
5. **Overlay:** a dialog, drawer, popover, menu, or tooltip that temporarily takes precedence over the underlying screen.

Nested surfaces must be identifiable without relying on a pile of shadows. Use a measured change in background role, one clear boundary, and enough inset spacing. Prefer one framed parent with cleanly grouped children over a frame around every child. Inset content should feel recessed or focused, not like another unrelated card. Overlays require a clear boundary and enough contrast from the surface beneath them.

Depth is intentionally shallow. Do not create multiple nearly identical layers merely to make a screen look dimensional. If two adjacent regions use the same surface, separate them with spacing, a labeled divider, or a meaningful border rather than a subtle arbitrary tint.

### Borders, Frames, and Separators

Line work is a central part of the identity. It should recall terminal windows, ASCII diagrams, and box-drawing characters while remaining stable in a proportional browser layout.

Use three framing strengths:

| Frame role | Use |
|---|---|
| Quiet rule | Separate table rows, metadata, or adjacent sections without enclosing them |
| Single frame | Contain a meaningful panel, card, control group, or code area |
| Double or emphasized frame | Mark a primary workspace, important dialog, selected region, or exceptional callout |

The visual vocabulary may include single-line corners and edges (`┌ ┐ └ ┘ ─ │`), double-line framing (`╔ ╗ ╚ ╝ ═ ║`), tree branches (`├ └ │`), and plain ASCII fallbacks (`+ - |`). Use the glyph set consistently within a component family. Do not mix unrelated corner and edge characters in one frame.

Framing should follow meaningful grouping. A page shell may have a strong outer boundary, while its content sections use lighter rules. A table may use row dividers and a clear header surface without boxing every cell individually. A control can have its own outline because the outline signals its interactive boundary.

Decorative dividers and structural framing use the quiet `line` token. Idle controls and disclosure triggers use the higher-contrast `control-line` token, then the accent for focus or selected states. Double-line or heavy frames are reserved for emphasis; if everything is prominent, nothing is.

### Spacing and Separation

Spacing is compact and regular. Base horizontal steps should align to character units, and vertical steps should align to line height. Components may have named spacing tokens, but those tokens should map back to this shared rhythm.

Use separation in this order:

1. **Whitespace** for closely related items that need no explicit boundary.
2. **A rule or divider** when two content groups need a visible reading boundary.
3. **A single frame** when a group has its own task, state, or interaction.
4. **A strong or double frame** only when the group is structurally important or temporarily prominent.

Do not use borders as a substitute for spacing. Do not use large empty gaps to create hierarchy in dense data views. A section heading, consistent gap, or aligned column is usually enough.

Interactive targets may be visually compact while retaining a comfortable hit area. A control should not become difficult to use because its label is short or its display is character-cell aligned. Focus outlines need clear offset from the control so they remain visible against both the control and the surrounding surface.

### Layout and Information Hierarchy

Pages begin with orientation: a compact title, current context, and any persistent status information. The primary task or data occupies the main region. Supporting navigation, filters, summaries, and logs sit around it according to their importance and frequency of use.

Use grids and sidebars to establish relationships, not to force symmetry. A navigation tree may be narrow; a data table may need most of the width. On narrower screens, regions stack in a predictable reading order. Preserve all content and actions; allow horizontal scrolling for genuinely tabular or code content rather than shrinking it until it becomes unreadable.

In data-heavy views, align labels and values, make the header row distinct, and keep status columns consistent. Short labels should be scannable. Timestamps and secondary values should be visually quieter but not disappear. Logs and code preserve whitespace and may scroll within a bounded region.

### States and Interaction Signals

Every interactive component defines the states it supports. The visual language should make them recognizable across components and themes.

| State | Visual direction |
|---|---|
| Default | Uses the normal surface, line, and text roles for its component family. |
| Hover | Uses a restrained surface or text emphasis; it must not be the only way to discover an action. |
| Focus-visible | Uses the accent as a clear outline or boundary, with visible separation from the component. |
| Active or pressed | Uses a deliberate surface or border change that reads as temporary activation. |
| Selected | Uses the strong accent surface and accent text or border, plus a semantic selection attribute. |
| Current navigation | Uses a clear current-page text or surface cue; expose `aria-current` where appropriate. |
| Expanded or open | Shows an obvious relationship between the control and its revealed content. |
| Disabled | Uses muted emphasis and disabled semantics while keeping the control legible. |
| Loading | Uses a concise status label and accent progress indicator when progress is meaningful; respects reduced motion. |
| Success, warning, danger | Uses the matching semantic token and readable text or another non-color cue. |
| Empty | Explains what is absent and, when useful, gives the next available action. |
| Invalid | Uses the danger role on the field boundary or message and identifies the correction near the affected control. |

Keyboard behavior follows the native element whenever possible. Custom composite controls document their keys, focus entry, movement, activation, exit, and dismissal. Do not add application-wide shortcuts to a component that has no clear ownership of those keys.

Motion is sparse and informational. It may confirm a state change or draw attention to active work, but it does not carry essential meaning. Honor reduced-motion preferences by removing or simplifying nonessential animation.

### Responsive Behavior

The interface remains a TUI at every width. Narrow screens do not turn into a generic mobile-card design; they reflow the same hierarchy with less simultaneous content. Sidebars may move above the main region, grids may reduce their columns, and wide tables or code blocks may scroll inside their own boundary.

At each supported width, preserve the title, current context, primary action, content order, readable type, and keyboard path. Avoid clipping controls or using viewport-specific fixed widths that assume a particular desktop screenshot. A component preview should demonstrate a deterministic default state, while separate interaction evidence covers open or selected states.

### Motion, Glyphs, and Icons

Text, box-drawing characters, simple indicators, and keyboard hints are preferred over decorative icon systems. Glyphs should have stable meaning and remain distinguishable in the chosen monospace font. If a glyph may be unfamiliar or missing, accompany it with a text label or provide a fallback.

Animation uses a small number of frames and a restrained cadence. Spinners and loaders indicate ongoing work; progress bars indicate measured progress. Do not animate a state that has already completed, and do not use motion to compensate for an unclear label.

### Component Categories

The system is organized by responsibility. A component belongs in the smallest category that explains its job, and composition is preferred over a large component that owns an entire page.

| Category | Responsibility | Examples in the current library |
|---|---|---|
| Primitives and framing | Reusable line, frame, grid, view, and surface foundations | `Card`, `CardDouble`, `Divider`, `Separator`, `Grid`, `View` |
| Typography and content | Reading hierarchy, inline code, preformatted output, and labels | `Heading`, `Text`, `Label`, `Code`, `CodeBlock`, `Pre`, `Mark` |
| Actions and status | User actions, compact status, alerts, progress, and activity | `Button`, `ActionButton`, `ActionBar`, `Badge`, `Alert`, `Message`, `Progress`, `Loader`, `Spinner` |
| Forms | Native value entry and selection | `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `Switch`, `Slider`, `Range`, `ComboBox`, `DatePicker` |
| Layout and navigation | Page regions, navigation landmarks, and hierarchical movement | `Grid`, `SidebarLayout`, `Navigation`, `Menu`, `BreadCrumbs`, `Tabs`, `Accordion`, `TreeView` |
| Overlays | Temporary content that needs focus, dismissal, or anchored placement | `Dialog`, `Drawer`, `Popover`, `Tooltip` |
| Data display | Structured, hierarchical, or preformatted information | `Table`, `TreeView`, `CodeBlock`, `Pre` |
| Themes and tokens | Shared palette roles and state styling | Nine named themes and the semantic `tui-*` variables |
| Reference compositions | Complete examples that demonstrate regions and workflows | The component catalog and the Night Shift Operations Console |

Categories may overlap at the composition level. The purpose of the table is to help contributors find the right pattern, not to constrain a component to one visual context.

## Design Token Contract

Components should consume the semantic variables already exposed by the package. New tokens are introduced only when a recurring visual role cannot be expressed by the current contract.

| Token family | Examples | Scope |
|---|---|---|
| Color | `--tui-bg`, `--tui-panel`, `--tui-raised`, `--tui-line`, `--tui-fg`, `--tui-muted`, `--tui-accent`, `--tui-success`, `--tui-warning`, `--tui-danger` | Theme-level roles, inherited by components |
| Typography | `--tui-font-mono` | Theme-level font choice |
| Character layout | `ch`, `lh`, component-specific character-unit custom properties | Spacing, grids, viewports, and framing |
| State | Focus, selected, disabled, invalid, and outcome roles derived from the semantic palette | Shared interaction language |

Do not place a palette hex value directly in a component when a semantic token exists. A one-off custom property is acceptable for a component's geometry, such as a column count or sidebar width, but it should not become a second competing theme system.

## Composition Example

The following sketch shows how the language layers information. It is illustrative rather than a required page template.

```text
┌─ NIGHT SHIFT / OPERATIONS ─────────────────────────────── 09:42 ┐
│ SYSTEM: NOMINAL     REGION: WEST     OPERATOR: M. RIVERA         │
├─ SERVICES ──────────────────────────────────────────────────────┤
│ NAME             STATE       LOAD       LAST EVENT               │
│ api-gateway      ONLINE      [██████░░]  09:41:58                 │
│ worker-03        WARNING     [████░░░░]  09:41:12                 │
├─ EVENTS ────────────────────────────────────────────────────────┤
│ 09:41:12  worker-03 latency above threshold                     │
│ 09:39:04  scheduled maintenance completed                       │
└─────────────────────────────────────────────────────────────────┘
```

The outer frame establishes the workspace. The title and status line orient the user. A single rule separates service data from event history. Column alignment makes the table scannable. A warning is named in text as well as color. The design remains compact because each line contributes to orientation, status, or action.

## Review Questions

When adding or changing a design pattern, review it against these questions:

1. Does its appearance explain its role in the hierarchy?
2. Can the user distinguish its surface from its parent and neighboring content?
3. Are borders and separators describing structure rather than filling empty space?
4. Do its size, spacing, and font follow the shared scale?
5. Are all meaningful states present, visible, and expressed semantically?
6. Does the pattern remain understandable in every supported theme?
7. Does it preserve keyboard operation, visible focus, and reduced-motion behavior?
8. Can it be composed without taking over the layout or inventing a parallel token system?
9. Is the pattern supported by a reference, an interaction need, or a concrete example requirement?

## Out of Scope

- A general-purpose dashboard design system unrelated to terminal interfaces.
- Decorative gradients, glass effects, rounded-card conventions, and large promotional hero layouts as default library patterns.
- A browser shell, terminal emulator, command execution engine, or live infrastructure console.
- Color-only status, animation-only feedback, or component-specific palette values that bypass shared themes.
- Reproducing upstream React components or WebTUI source code in the Astro package.

## Reference Sources

- [WebTUI component system](https://webtui.ironclad.sh/components/)
- [WebTUI ASCII boxes](https://webtui.ironclad.sh/start/ascii-boxes/)
- [WebTUI typography](https://webtui.ironclad.sh/components/typography/)
- [WebTUI theming](https://webtui.ironclad.sh/start/theming/)
- [Tuimorphic component documentation](https://tuimorphic.com/docs)
- [Tuimorphic component reference registry](../references/TUI-COMPONENT-REGISTRY.md)
- [Current component API](../components/API.md)
