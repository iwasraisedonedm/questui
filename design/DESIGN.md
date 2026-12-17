# Universal TUI design contract v2.1 — implementation specification

The [accessibility contract](ACCESSIBILITY.md) governs pattern selection, keyboard, focus, names and states for all components and compositions. Appearance and semantic roles are independent.

Normative. MUST/SHALL denotes a requirement for new or migrated work; SHOULD is the default with a documented reason for deviation. Existing debt is tracked by OpenSpec, not silently certified. CONCEPT.md defines the identity; this file defines the implementation. The package is an Astro component library for Tailwind CSS v4. Static output is the verified baseline and requires no server adapter. On-demand rendering is a consumer deployment choice, not a prerequisite or a verified support claim. See [Supported Environments](../docs/design/SUPPORTED-ENVIRONMENTS.md).

## 01 / Visual grammar

Prefer the visual density of an instrument panel, not promotional web design. A page has one principal frame or coherent workspace, an orientation strip, task regions, and a restrained status/footer strip. Use compact text labels and rules, not card shadows, colored badges everywhere, giant headings or oversized whitespace. No default radius, blur, gradients, glass, floating pills, decorative emoji or fake terminal chrome. Keep the same identity on mobile; stack panes rather than restyling them as generic cards.

```text
┌─ OPS / WORKSPACE ──────────────────────────┐
│ region: west   mode: local   [●] READY     │
├─ RESOURCES ────┬─ SERVICE / INSPECT ───────┤
│ ▸ production   │ name      api-gateway     │
│   ├ api         │ state     [OK]            │
│   └ cache       │ load      [######....]    │
├─────────────────┴──────────────────────────┤
│ Enter inspect   / filter          03 nodes │
└────────────────────────────────────────────┘
```

This is a schematic, not literal markup. Native DOM controls and CSS geometry produce the actual surface. Use top-to-bottom reading order and logical properties (including RTL).

## 02 / Cell geometry

Rockaway uses character advance × line box and separates geometry from the painter. Adopt the invariant, not its React renderer. Define x = 1ch and y = 1lh in the local mono context; use 1.5em fallback when lh is unsupported. At present these are opt-in through data-tui-cells and --tui-cell-x/y; rem-based foundations remain supported. Never assume 1ch equals 8px or a Unicode character equals one column. Font loading, zoom, script, variable fonts and grapheme width affect measurement.

| Count | Horizontal use | Vertical use |
|---|---|---|
| 0 | connected seam | connected seam |
| 0.5 | tight icon/text | internal label or data inset |
| 1 | field or panel inset | ordinary row/group rhythm |
| 2 | paired groups | major section separation |
| 3–4 | exceptional page separation | exceptional major separation |

Preferred new chrome uses integral cell counts; half cells may pad controls; general prose uses the rem scale. Avoid arbitrary pixel padding except stroke thickness, native platform geometry and measured dimensions. Use min-inline-size:0, intrinsic grid tracks and content-driven block size. CSS layout owns geometry; no hand-built strings of spaces for layout. For fixed ASCII previews only, measure grapheme advances and supply a plain-text fallback. Do not force a row count on wrapping labels, code, localized text or zoomed content.

Target alignment profiles (not yet shipped as a checker): relaxed = semantic frames and intrinsic layouts; aligned = designated chrome edges align to the declared local cell grid; strict = explicitly marked fixed-cell surfaces only, with integer geometry and continuity tests. Scope profile to the workspace, not each child. A child may declare a nonempty exception reason, never downgrade the whole workspace. The host viewport itself need not be a whole number of cells. Accessible reflow supersedes strictness.

## 03 / Typography

Use --tui-font-mono throughout chrome. Default stack remains system monospace; consumers may substitute verified bitmap-inspired fonts, with legible fallback and coverage for text and symbols. No distributed font dependency is required. Do not assume that ligatures, emoji or fallback glyphs are single-cell; disable discretionary ligatures in strict code/ASCII alignment where necessary. Preserve real text selection and search.

| Role | Existing token | Target appearance |
|---|---|---|
| Micro metadata, timestamps, key hints | type-xs (.75rem) | 12px at default root; normal weight |
| Compact labels, rows, control text | type-sm (.875rem) | 14px; default chrome voice |
| Reading/body | type-base (1rem) | 16px; long-form reading |
| Widget title | type-sm or xs | 600 weight, short uppercase optional |
| Section title | type-sm or base | weight + rule, not oversized |
| Page title | type-base–xl | stronger weight; larger only editorial |
| Data value | type-sm/base | tabular numbers, end-aligned |
| Hero/large measurement | type-2xl–4xl | explicit exception; never routine chrome |

At default 16px root these sizes are examples, not a forced pixel size. No essential text below xs. Do not shrink font with density or viewport. Use rhythm-tight 1.25 for compact single-line labels, normal 1.5 for UI, prose 1.75 for longer content. Reserve one label/value hierarchy before enlarging type; headings retain semantic levels independent of size. Tracking is minimal (avoid wide tracked caps that consume cells). Truncation only with accessible full value or explicit disclosure. Use tabular-nums for data, timestamps, durations, counters and numeric comparisons.

## 04 / Density and target sizing

Existing compact/standard/comfortable names and tokens remain stable. Root font scaling is honored.

| Density | Gap | Pad | Default control min |
|---|---|---|---|
| compact | .5rem | .5rem | 2rem (32px) |
| standard | .75rem | .75rem | 2.5rem (40px) |
| comfortable | 1rem | 1rem | 3rem (48px) |

Compact is preferred for desktop reference workbenches; standard remains package default. Coarse pointers should use comfortable targets or equivalent 44px preferred hit areas. Never reduce adjacent targets below applicable WCAG 2.2 AA 24px target-size rules. A visual one-cell checkbox may have a larger label hit area. Explicit size variants retain precedence when compatible with accessibility. No fixed control height if text can wrap. Nested density inherits and may be overridden deliberately. A density change shall preserve selection, value, scroll where feasible and keyboard focus.

## 05 / Borders, edges and junctions

Geometry tokens: radius 0px, border 1px, emphasis 2px. Structural lines use line; actionable idle boundaries use control-line; focus uses accent and visible outline. No default rounding. Box retains the legacy `variant="rounded"` value and CSS hook but stock tokens intentionally render it square. Card remains the single-frame widget; CardDouble retains its decorative frame and existing title, eyebrow and content API. Use the explicit workspace-frame recipe for new titled application shells.

| Frame style | Intent | Implementation target |
|---|---|---|
| none | text and unframed inline controls | no redundant perimeter |
| single | standard surface | 1px solid |
| heavy | focused or exceptional surface | 2px emphasis, reserved geometry or outline |
| double | small exceptional frame or overlay | explicit 3px double, not default |
| workspace | deliberately framed outer workbench | 6px total double (2px + 2px gap + 2px); at most one per composition |
| region | primary task inside a framed workspace | 1.5px solid; internal rows/widgets return to 1px |
| dashed | pending/placeholder boundary | quiet dashed rule; text explains state |
| ASCII | fixed-cell illustration/export | + - vertical bar; explicit mode |

Do not implement borders with repeated box-drawing text in fluid DOM. Use CSS borders, rules or data-driven decorative geometry. For connected layout one owner per edge: group owns outside; neighboring panels share a leading seam or a one-pixel gap painted by group. Do not add both. On stacking switch inline seam to block seam, not both. Preserve focus with visible outline and stacking context; no clipping or negative margin tricks. In connected Grid, PanelGroup and CardGroup cells, direct widgets, boxes, double cards and ordinary frames yield their perimeter to the group; box corner accents and sheared rails do not overpaint its joins. Independent frames retain their own rails and intentional gaps.

Future fixed-cell junction engine, if justified by a real composition: model each cell as N/E/S/W weights none/light/heavy/double. Merge independently with max weight; require commutative, associative, idempotent merge. Resolve glyph after topology; unsupported mixtures fall back deterministically double→heavy→light, never holes. Paint geometry from center to edges rather than relying on font ink; backgrounds cover full cells. Corner glyphs, T intersections and crosses are decorative, aria-hidden. ASCII may use letters as a deliberate fallback but never replaces interactive labels. No claim this engine currently exists. Prefer simple CSS for normal rectangular DOM; do not add an engine merely for visual novelty.

### Worked composition: 6 / 1.5 / 1

Use this hierarchy when an interface needs one unmistakable workbench perimeter, not for every application shell. Apply `tui-frame tui-frame--workspace` to the outer workbench, use a short top-start bracketed heading with `tui-frame-title` to interrupt both rails, `tui-frame tui-frame--region` to its primary task region, and `tui-frame` or a connected widget group to ordinary nested content. Unframed pages continue to use the standard 1px recipes. Connected adjoining panes share one 1px seam; do not put two structural strokes on that edge. The title uses exactly the frame surface behind its text. Place the title first and leave block clearance above the frame. The title stays in flow, so wrapped titles reserve space. Workspace titles sit at logical inline start (left in LTR); titled 1.5px task regions alternate to inline end (right in LTR). Both mirror in RTL. Keep the innermost 1px frame perimeter uninterrupted; use an ordinary in-flow heading or caption where the content needs a label. Untitled workspace and region rails remain continuous. A titled region places a bracketed `tui-frame-title` heading first, with the brackets hidden from assistive technology. The complete workspace border is 6 CSS px per side: two 2px rails separated by a 2px gap. The rails are separate CSS strokes so native double-border rounding cannot narrow the gap. Regions use a 1.5 CSS px solid border and widgets use a 1 CSS px solid border. Browsers can snap fractional strokes to the device pixel grid. Keep the 2px focus outline independent of all structural borders, including on the 1.5px region. The live workbench shows all three levels together. The documentation workspaces and standalone application starters use these shared frame roles; marketing examples, flat pages, and isolated component previews do not acquire a workspace perimeter. Never simulate these layers with text glyphs, shadows, or radius. Use intrinsic layout and let the content reflow; choose the unframed recipe if an embed cannot spare a perimeter.

Titled frames: reserve title space, avoid covering a junction, keep long titles wrapping or truncating with accessible full text. Frame style must not alter semantic hierarchy. Strong outlines use offset or reserved stroke space so hover/focus does not cause layout shift.

## 06 / Surfaces, color and themes

Use existing semantic tokens and Tailwind terminal-* utilities. bg canvas and inset, panel contained region, raised stronger header/overlay, line quiet separator, control-line actionable edge, fg primary, muted supporting, accent active/focus, accent-strong selected fill, success/warning/danger outcomes. Nord is the default: Polar Night 0 (`#2e3440`) is the canvas, Nord 1 (`#3b4252`) is the contained panel, and Nord 2 (`#434c5e`) is the raised surface. Their cool slate steps separate page, panel, and overlay hierarchy without adding shadows. Nord Frost blue marks active and focus states; Snow Storm carries primary and supporting text. All four Tokyo Night styles, four Catppuccin flavors, and three Rosé Pine variants remain available as consumer presets. Existing preset IDs still work, including `dark` for the previous default. Consumer token overrides and registry-owned components are supported, while the canonical examples retain the terminal contract. No component-local hex palette or hard-coded black/white except data depiction explicitly supplied by caller.

**Canonical review baseline.** Review the site and library examples in Nord Dark and Nord Light. Dedicated theme specimens may compare other presets intentionally. Existing supported themes remain consumer options, not competing design directions. When adapting a reference, reuse the shared semantic color, typography, spacing and frame tokens; do not introduce a palette, visual primitive or parallel component for resemblance alone. Match shared edges and spacing between adjacent panes, preserve hierarchy and focus through reflow, and remove superseded examples and guidance in the same change.

ANSI-inspired restraint: neutral canvas and text dominate; one accent establishes orientation; outcome hues only for real outcome. An ANSI-16 import/export bridge is optional future work, not shipped. Theme changes recolor roles without shifting geometry or meaning. Reverse video swaps a region's foreground/background; use only verified contrast pair, never assume white. Use full-box background instead of foreground block glyphs for fills. Prefer linework and surface change to shadow; overlay has one stronger boundary and readable backdrop.

Normal text contrast ≥4.5:1, large text ≥3:1, required non-text boundaries and indicators ≥3:1 against adjacent colors (WCAG applicable exceptions apply). Quiet decorative rules need not be actionable. Test actual token pairs and composited states, including muted text; never certify a palette from hex presence alone. Increased contrast promotes muted text/stronger lines without geometry shift; forced colors honor system roles (Canvas, CanvasText, Highlight, HighlightText, GrayText). Do not disable forced-color adjustment broadly. Print preserves meaningful boundaries without depending on backgrounds.

## 07 / Glyph grammar

Use symbols as secondary marks, not sole meaning. Preferred repertoire: + - | for ASCII, ┌ ┐ └ ┘ ─ │ ├ ┤ ┬ ┴ ┼ for topology, ▸ ▾ for disclosure, [x] [ ] [-] for textual check states, ! for warning, > for cursor, dots/ellipsis for continuation. Use text equivalents where glyph fallback is uncertain. No emoji or decorative icon packs in strict chrome. SVG icons may be used for complex recognizable actions: 1em box, uniform 1.5 stroke, currentColor, no arbitrary colored fills. Decorative symbols aria-hidden; icon-only controls require accessible names. Reserve mark cell across states; avoid changing row width when marks change. Braille and block graphs require accessible numeric data and font-independent geometry when fidelity matters.

## 08 / Shared widget anatomy

```html
<section class="tui-widget" aria-labelledby="jobs-heading">
  <header class="tui-widget-header">
    <h2 id="jobs-heading">Jobs</h2>
    <button type="button">Refresh</button>
  </header>
  <div class="tui-widget-body tui-flow">No queued jobs.</div>
  <footer class="tui-widget-footer">Local fixture</footer>
</section>
```

Existing recipes: tui-surface, tui-surface-raised, tui-flow, tui-inline-flow, tui-contract-control, tui-contract-label, tui-contract-muted, tui-contract-icon, tui-cell-flow, tui-cell-inline, tui-widget, tui-widget-header/body/footer/group. A group contains direct widgets. Existing group stacks below 52rem; choose intrinsic/container-dependent layout when needed for nested regions. Frame contains one task. Header identifies task and optional local actions; body owns content; footer supplies contextual status or actions, omitted when empty. Use semantic headings, region labels, native slots and preserved attributes. Align repeated widget headers, values and footer edges when content permits. Avoid nested redundant frames.

Already migrated in PR #54: SectionFrame, WindowFrame, MetricCard, StatCard, InspectorPanel, OperationsPanel, TelemetryPanel, DebugPanel, Card, DashboardShell, AgentWorkspace, AgentStatus, AgentTrace, ContextMeter, ToolResult, ToolApproval. CardGroup and PanelGroup avoid redundant direct-widget borders. This is source adoption, not visual certification.

## 09 / State vocabulary

State reflects native semantics first; data attributes only when needed for custom styling. No geometry changes for hover, focus, pressed, selected or cursor. Error/help content may add rows.

| State | Semantic source | Visual rule |
|---|---|---|
| idle | native default | neutral outline/foreground |
| hover | :hover | underline or restrained surface |
| focus | :focus-visible | 2px outline + offset; not clipped |
| pressed | :active / aria-pressed | reverse or explicit pressed mark |
| cursor | focused row / active descendant | reserved > mark, distinct from selection |
| selected | aria-selected / checked | accent surface + check/mark |
| current | aria-current | bold + current mark |
| expanded | open / aria-expanded | disclosure mark changes in place |
| disabled | disabled / aria-disabled with behavior guard | muted plus unavailable cue |
| invalid | aria-invalid + associated description | danger edge + textual correction |
| required | required / aria-required | label mark, semantic requirement |
| readonly | readonly | value remains selectable, no mutation |
| pending | aria-busy / status | reserved activity mark + label |
| success/warning/error | textual status | semantic color + text |
| empty | actual empty content | concise explanation, available action |

Never use aria-selected on arbitrary elements without a supporting role. Do not remove focus or label while loading. Distinguish status from tone variants; danger action is not an error outcome. Reserve state mark and border geometry; do not move adjacent controls.

## 10 / Widget behavior and ownership

Tuile separates configuration and durable state and distinguishes ignored, consumed, changed, submitted events. Browser adaptation: props/slots configure rendering; native control values or scoped client state hold local editing; input/change report value updates; explicit activation or submit requests commitment; unclaimed keys pass through. Do not invent a global event bus. Existing public event contracts remain stable. Cancelable custom events document payload, cancellation and caller ownership. A request is not a completed operation; caller confirms actual result.

Native Enter/Space activation, Tab/Shift+Tab traversal, Escape dismissal, arrows/Home/End in documented composites, PageUp/Down where relevant. Never capture editing keys from unrelated fields, contenteditable or composition input. Keyboard shortcuts must be scoped, disclosed and conflict-aware. No focus trap except modal. Disabled controls do not activate; stale hidden targets do not receive actions. Custom elements release listeners on disconnect. Keep state per instance. No backend, authentication or secret ownership in generic widget.

For composites, document and test the applicable [W3C keyboard pattern](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/): Tab entry and exit, scoped navigation, unavailable items, focus versus selection, and Escape/return when dismissible. A roving group has one enabled tab stop when it has eligible items, none when it has no eligible items. Update the tab stop with focus; never commit by arrow movement unless the named pattern intentionally selects on focus. DatePicker enters on the selected enabled day, today if eligible, or the first enabled day in the displayed month. Its non-modal calendar does not trap Tab, and Escape returns focus to the trigger.

## 11 / Component-family contracts

| Family | Visual contract | Behavioral contract |
|---|---|---|
| Buttons/actions | square frame or quiet text, compact label, no pill | native button/link, clear disabled/pressed |
| Form fields | visible label, inset canvas, single actionable edge | native input, errors associated, submit distinct from edits |
| Checkbox/radio/switch | compact mark with full label target | native checked/indeterminate semantics |
| Menus/tabs/navigation | contiguous rows, rule or selected mark | correct roles, scoped keys, current distinct from focus |
| Trees | aligned branches, one indentation step, text status | disclose with native/appropriate tree behavior |
| Tables | header rule, aligned columns, numeric end alignment | native table headers, named local overflow, sort state |
| Lists | consistent row rhythm and reserved marks | focus/selection distinct, stable ordering |
| Cards/frames | one perimeter, optional title/footer | semantic content, composable slots |
| Shells/splits | continuous seams, no unnecessary nested borders | reading order preserved, responsive stack |
| Dialogs/popovers | stronger frame, compact chrome | focus entry/return, Escape, clipping avoidance |
| Tooltips | short plain explanation, no critical-only content | keyboard accessible trigger, dismissible |
| Charts/meters | restrained axes, full-box bars, units, semantic legends | real values and text/table alternatives |
| Logs/code | inset area, monospace, local overflow, timestamps | selectable text, no unsolicited autoscroll |
| AI/workbench | framed tool calls, trace rows, status, context use | explicit request/result, approval caller-owned |
| Feedback/loading | concise status and reserved indicator | announced meaningful changes, reduced motion |

Do not add an export when composition already handles the job. New variants require a meaningful difference. Each family documents props, slots, state, minimum usable size, failure/empty behavior and a deterministic preview.

## 12 / Data and visualization

Use aligned units and tabular numeric values, consistent decimal precision, explicit range, zero/baseline where relevant, no fabricated telemetry. Bars use CSS geometry, not glyph strings in fluid layouts. Charts label axes/series and provide accessible values or table; color never sole distinction. Distinguish unknown/NaN/empty from zero; guard finite values and bounds. Do not silently truncate meaningful precision. Prefer sparse grids with only meaningful separators. For long logs preserve whitespace and allow user-controlled scroll; never steal focus on updates. Terminal ASCII art is optional representation, not primary access.

## 13 / Overflow, responsiveness and overlays

Use intrinsic sizing, min-inline-size:0, logical properties and content-driven height. At narrow widths preserve primary task, context and actions; keep prerequisite navigation before the main content and supplementary panes after it, in logical DOM order. Local named scroll regions for tables/code/graphs; native scrollbar remains available unless an accessible equivalent is implemented and tested. No global scrollbar hiding. Long unbroken labels wrap or disclose. Test 320px, 390px, 768px, 1280px and 200% zoom; no unnecessary page overflow. Do not silently remove essential controls. Pane layouts respond to available container width; an absent optional slot reserves no track, gutter, empty landmark or seam. A visible focus outline is not enough if the control is covered: reserve scroll clearance for sticky chrome in its scroll container and verify focused controls are not hidden by overlapping content. Test overlay entry, dismissal and focus return separately.

Overlays inherit trigger theme/density, have visible boundary, stay within viewport, scroll internally if needed. Use native dialog/popover or existing accessible behavior. Modal focus trap only when modal; restore focus to invoking control, nested overlays close inner first. Position anchored overlays without fractional transforms that break linework when feasible; viewport safety wins over grid snapping. No decorative elevation shadows by default. No new overlay runtime.

## 14 / Motion and performance

Existing 100/160/240ms tokens and easing are available. Prefer immediate state changes; short transitions only for clarity, no layout oscillation, no default autoplay. Progress uses real progress; pending indicator may animate only while pending, with static reduced-motion alternative. Avoid constant repaint, expensive filters, per-cell DOM for ordinary frames and global listeners. Astro generates meaningful HTML before JS (at build time for static output); CSS first, scoped enhancements only. No canvas/WebGL for interactive widgets; specialized decorative data canvas requires semantic alternative. Measure performance rather than asserting it.

## 15 / Token governance and implementation

Import @questicles/questui/styles.css once. Scope data-tui-contract, data-tui-theme, data-tui-density; data-tui-cells opts into character rhythm. Existing CSS/JSON groups geometry, space, type, rhythm, control, motion, density, themes, roles remain canonical shipped values. Do not create a duplicate token catalog. [TOKENS.md](TOKENS.md) defines the additive primitive → semantic → component architecture, typography roles, DTCG exchange mapping, Tailwind v4 integration and reference benchmarking protocol. Edit the canonical JSON and regenerate CSS, DTCG and the root token reference; update normative docs and the existing verifier when the rules change. Do not hand-edit generated files. CSS custom properties preserve overrides; do not hard-wire theme values in components. Use existing recipes first. No new runtime dependencies or CI workflows without approval.

## 16 / Conformance

See CONFORMANCE.md. Review new/migrated components against C01–C15, with relevant automated assertions and runtime inspection. Static token/source checks do not certify pixels or behavior. Use pnpm design:check, pnpm check, pnpm build, pnpm test:interactions, pnpm test:consumer and existing catalog gates. Verify actual rendered seams, accessible target geometry, theme contrast, keyboard paths, forced colors and reduced motion. Do not require exhaustive screenshots to continue unrelated source work. Record evidence/limitations in PR and active OpenSpec tasks. Do not publish npm or archive incomplete verification.

## 17 / Reference decisions

Rockaway's verified concept supplies the architectural ideas (weighted edges, cell metrics, decorative chrome, state invariance, declared exceptions, layered continuity checks). Its React Aria runtime, strict renderer, custom scrollbars and ANSI engine are not implemented here. Tuile's verified widget contract supplies ownership, scoped key claims, explicit changed/submitted outcomes and graceful degradation; its Rust rendering/event model is not imported. WebTUI, TUIMorphic, Textfox and Termcn are visual references as listed in CONCEPT.md and the visual guide; no independent source parity is asserted. Both Rockaway and Tuile are MIT repositories; no upstream source copied.

## 18 / Live design workbench

The /design-system/ documentation route renders canonical typography, semantic palette, spacing, frame styles, connected seams and native state examples with every manifest-defined theme and three densities. It consumes the manifest and shared recipes directly. Shared opt-in recipes: tui-type-meta/chrome/label/heading/body/page, tui-frame with workspace/region/heavy/double/dashed variants, tui-rule, tui-data-value, tui-state-mark/reverse, tui-status-strip, tui-cell-inset/stack, tui-action-contract. These supplement existing component APIs; no new public export is needed. Scoped widget bodies default to the shared 14px chrome role and dedicated heading and metadata roles; explicit semantic type or application prose overrides remain available. Rendered verification is separate from source adoption.

## 19 / Core family adoption

Native input and textarea share tui-native-field focus/invalid/disabled rules; choice labels use the density target and maintain native controls. Select, Radio, Toggle/Switch and Label consume the existing shared form selectors. Tabs, Menu, Navigation and Popover use density padding; tab selection reserves the emphasis border. Dialog/Drawer retain native modal semantics and use tokenized title/body spacing. Tables retain native headers/captions and tabular numeric rhythm. Native radio circles, range geometry and platform controls are intentional shape exceptions; do not replace semantics to enforce square geometry. All-disabled tabs leave the first panel available as read-only fallback, never claim a tab is selected, and do not intercept navigation keys. These are source changes, not runtime certification.

## 20 / Design-system coverage and authoring

This section implements **02 / Comprehensive Design System** in the framework expansion roadmap. Use the same conformance rules for components, block compositions, templates and docs. Existing exports migrate by family: compose from the package first, use the additive CSS recipes below where needed, and preserve existing props, slots, attributes, keyboard behavior and token overrides. The live [design-system workbench](../apps/docs/src/pages/design-system.astro) is the reference implementation, not a blanket accessibility certification of all legacy previews.

| System | Implementation and evidence | Exception or migration rule |
|---|---|---|
| Color | Manifest-defined stock palettes; 12 semantic roles; one exact-role checker for stock and custom palettes. Compare 23 opaque role pairs per palette, including normal text, actionable edges and selected surfaces. Use named text outcomes. | Caller-supplied chart colors, translucency and rendered composites need independent testing. Quiet decorative separators are not affordances. |
| Typography | Token-driven metadata, chrome, label, heading, body and page roles. Use tabular numeric readouts; opt into tui-type-prose for extended reading. | Keep chrome mono by default; fallback glyph advances may differ. Do not enforce columns on wrapping or multilingual text. |
| Geometry | Zero visual radius; optional 1ch × 1lh cells and 6px-total double workspace, 1.5px region, 1px nested chrome. | Legacy Box rounded remains accepted and square by stock styling; control-specific geometry and decorative circular loading glyphs keep their documented scopes. |
| Spacing | Three inherited density modes; semantic pad, gap, cell rhythm and control minimums. | Keep native usable targets and unchanged readable type size. A control's explicit size variant keeps its existing contract. |
| Linework | Single, dashed, heavy, legacy double, titled nested frames and connected groups. tui-frame-junction owns the cross rule; use tui-widget-region plus a direct tui-widget-group for one responsive seam. | Keep ordinary widgets at one stroke. Do not use ASCII glyphs, shadows or two neighboring edges to replace structural geometry. |
| Iconography | Use tui-contract-icon (1em, currentColor, one stroke weight) or a reserved tui-state-mark cell. The icon and ASCII/Unicode specimens are paired with text. | Hide decorative marks from assistive technology. An icon-only button needs a real accessible name independent of its glyph. |
| Interaction | Native controls with hover, :focus-visible, active, pressed, selected, disabled, invalid and readonly semantics. The pressed state uses accent-strong without moving geometry; readonly remains focusable. | Use aria-pressed only for an actual toggle. Use aria-selected only on supporting roles; tabs and checkboxes retain their native/correct state semantics. |
| Motion | Native disclosure, static cursor/selection, existing progress and loading primitives; honor reduced motion. | Animation never supplies the only completion, error or selection cue. Do not disable real status feedback to reduce motion. |
| Elevation | tui-surface-inset (canvas), tui-surface (panel), tui-surface-overlay (raised plus control boundary) and native Dialog. | Reserve overlay hierarchy for a real overlay. Decorative shadows are not a depth system; the supported modal scrim is a scoped exception. |
| Responsive | Intrinsic wrapping plus container-fit panes; disconnected linear reading order when narrow; tui-scroll-region for named local overflow. | Only focus a scroll region that is useful to keyboard users; keep labels and tab order. Never hide required work behind horizontal document scroll. |
| Accessibility | Keep native names, descriptions and state text; local focus containment/dismissal; offset focus; forced-color roles and readable fallbacks. | Source checks, automated checks, keyboard tests and assistive-technology checks are distinct. Do not claim universal conformance. |
| Data visualization | Semantic status colors with text; visible units, linear bounds, caption/series labels and exact values. BarChart optionally exposes unit and showScale; legend keys retain text and measures retain tabular alignment. | Filter nonfinite observations without rewriting them as zero. Explain missing data at the caller layer and retain actual zero. The graphic is supplementary to the accessible table. |

### Custom palette workflow

1. In the workbench choose a stock theme and use **Load selected preset**. Edit every required role using opaque #RGB or #RRGGBB; no raw CSS, arbitrary properties, aliases or alpha are accepted by the preview form.
2. **Validate and preview** preserves the last passing preview if any pair fails. Read the textual failure report and adjust the indicated pair. Only passing drafts expose the normalized role JSON. Theme editing is sandboxed to the preview and does not persist preferences or edit files.
3. For maintained custom themes, scope all 12 overrides to a dedicated data-tui-theme selector in the consuming app, supply the appropriate native color-scheme, and load it after the package. The stock preset set is unchanged. For a revision to a stock preset, edit the canonical JSON and use the existing generator and strict check; do not patch generated assets.
4. Verify theme composition with representative text, overlays and states, including forced colors and keyboard focus. Static contrast thresholds use [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Use [container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) for pane fit and the [native dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) for modal semantics rather than inventing both.
