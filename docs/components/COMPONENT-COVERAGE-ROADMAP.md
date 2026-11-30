# Component Coverage Roadmap

## Purpose

This roadmap records what the library already exports, which reusable patterns are still missing from its WebTUI and Tuimorphic reference set, and which broader terminal-interface ideas need their own evidence review. It gives component work a finite, traceable scope while leaving room to grow the library from real use.

The design direction for all entries is defined in [TUI Design Language](../design/TUI-DESIGN-LANGUAGE.md). The current API and reference evidence live in [Component API](API.md) and the [Terminal UI component reference registry](../references/TUI-COMPONENT-REGISTRY.md).

## Scope and Status Definitions

The core coverage target is the union of reusable components and component-level primitives documented by WebTUI and Tuimorphic, as recorded in the repository's source-backed reference registry. This includes visual utilities when they are important foundations for composing terminal surfaces.

| Status | Meaning |
|---|---|
| Present | A package export exists and has an API entry and component-catalog preview. This says nothing by itself about production readiness or behavioral completeness. |
| Planned | The reference set demonstrates a distinct reusable component or capability that the package does not yet expose. |
| Implemented; review pending | The API, export, documentation, preview, and capture exist; the relevant reference, state, theme, and responsive review is not complete. |
| Evaluate | A pattern may be useful, but the current reference set does not establish a stable, reusable package contract. |
| Compose | The behavior can be built from existing components and should remain a composition unless repeated use proves a separate export is valuable. |

## Current Public Components

The package now exports 49 Astro components. Each has a documented API and an isolated catalog preview.

| Category | Present exports |
|---|---|
| Typography and content | `Heading`, `Text`, `Label`, `Code`, `CodeBlock`, `Pre`, `Mark`, `TypographyBlock` |
| Actions and status | `Button`, `ActionButton`, `ActionBar`, `Badge`, `Alert`, `Message`, `Progress`, `Loader`, `Spinner`, `Avatar` |
| Forms | `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `Switch`, `Slider`, `Range`, `ComboBox`, `DatePicker` |
| Layout and navigation | `Card`, `CardDouble`, `Box`, `Grid`, `GridItem`, `Divider`, `Separator`, `Accordion`, `Tabs`, `SidebarLayout`, `Navigation`, `Menu`, `BreadCrumbs`, `View` |
| Overlays and data display | `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Table`, `TreeView` |

`Toggle` and `Switch` are compatible names for the same switch-style control. `Slider` and `Range` are compatible names for the same native range control. They remain aliases for consumer convenience; future changes should not create independent implementations for each alias.

## Prioritized Production Gaps

The source-backed reference set is complete for the accepted component additions above. Remaining work audits and verifies the complete public API before considering broader exports:

| Gap | Evidence and decision | Implementation phase |
|---|---|---|
| Baseline and acceptance measures | The merged package has 49 exports, nine themes, matching API/catalog inventories, and a static Astro example. Clean consumer installation, custom interaction checks, and release evidence are not yet established. | OpenSpec Phase 0; baseline recorded in [`PRODUCTION-READINESS-BASELINE.md`](../design/PRODUCTION-READINESS-BASELINE.md). |
| Interaction boundary behavior | The interaction matrix identifies remaining dismissal, focus, empty-result, disabled-option, min/max, form-reset, live-region, and reduced-motion review for existing exports. Fix only observed gaps and record repeatable evidence. | OpenSpec Phase 3.2–3.5. |
| Clean package consumption | The package exports Astro source and generated styles, but the current monorepo build does not prove they resolve from an installed package tarball. | OpenSpec Phase 5.1–5.3. |
| Contributor and CI path | The repository has authoring guidance and a least-privilege CI workflow; behavior and packed-consumer checks still need to be integrated and their contribution commands kept current. | OpenSpec Phase 5.4–5.5. |
| Release readiness | Versioning, packed-artifact inspection, compatibility claims, rollback, ownership, and release evidence need a maintainer checklist. | OpenSpec Phase 6.1–6.4. |

Ideas such as `Toast`, `CommandPalette`, and an ASCII-font renderer remain **Evaluate** items with no implementation phase until their reusable contracts and maintenance cost are supported by reference or repeated workflow evidence. Application-specific compositions remain native compositions unless multiple examples establish a stable shared API.

## Core Reference-Backed Additions

These are accepted gaps because the target references explicitly show a separate composable component, utility, or API capability.

| Component or capability | Status | Reference evidence | Intended contract |
|---|---|---|---|
| `Box` | Present | [WebTUI ASCII Boxes](https://webtui.ironclad.sh/start/ascii-boxes/) and the [Box utility source](https://github.com/webtui/webtui/blob/master/packages/css/src/utils/box.css) | A composable frame primitive with square, rounded, and double borders; optional top or bottom shearing; theme-token border color; native attributes and slots. All variants and themes have preview evidence. |
| `TypographyBlock` | Present | [WebTUI Typography](https://webtui.ironclad.sh/components/typography/) documents a block styling pattern for headings, prose, lists, links, code, and blockquotes. | A semantic wrapper for long-form or mixed HTML content that applies the shared terminal type rhythm without replacing the underlying HTML elements. Native content examples and all-theme token resolution are reviewed. |
| `Avatar` | Present | [Tuimorphic Avatar](https://tuimorphic.com/docs/components/misc/avatar) documents image, initials, size, link, and image-failure fallback states. | A small identity display with accessible image text, initials fallback, three shared size roles, and an optional link. Image, fallback, sizes, link name, focus ring, and themes are reviewed. Grouping remains native composition. |
| `GridItem` | Present | [Tuimorphic Grid](https://tuimorphic.com/docs/components/layout/grid) documents a companion item with a column-span prop. | A grid child with an optional positive column span and forwarded native attributes. The spanning and peer-cell composition is previewed and reviewed. |
| `Code` keyboard-key mode | Present | [Tuimorphic Code](https://tuimorphic.com/docs/components/typography/code) documents a `kbd` mode for keyboard shortcuts. | The `kbd` boolean mode renders semantic `<kbd>` content with the same inline terminal treatment. Default `<code>`, opt-in `<kbd>`, and theme colors are reviewed. |
| `Grid` sizing and gaps | Present | [Tuimorphic Grid](https://tuimorphic.com/docs/components/layout/grid) documents auto-fit columns, independent row and column gaps, and `GridItem` spans. | Auto-fit, `rowGap`, and `columnGap` are exercised in the reference app and span composition while existing numeric columns and single-gap behavior remain compatible. |

### Addition Order

1. Define the public and visual contracts for the frame and typography primitives in the design-language guide.
2. Implement `Box` and `TypographyBlock` because they establish reusable visual foundations.
3. Implement `GridItem` and the `Grid` enhancements as one layout change.
4. Implement `Avatar` and the `Code` keyboard-key mode as focused content components.
5. Add all accepted components to exports, API documentation, the isolated catalog, screenshot capture, and registry verification.
6. Review each default screenshot and the relevant non-default states against the source evidence. Completed for the accepted additions; component-wide interaction coverage continues in Phase 3.

Each addition stays Astro-native, keeps the existing public API compatible, consumes shared theme tokens, and receives a usage example before it is called complete.

## Broader Terminal-Interface Candidates

These ideas are useful to explore after the core reference-backed set. They are not rejected; they need clear reuse boundaries and source or workflow evidence before they become package exports.

| Candidate | Current disposition | Why it needs an evidence pass |
|---|---|---|
| `EmptyState` | Compose; no export yet | The console uses concise native messages for both empty service and event filters. Neither needs an icon, action slot, or behavior that the current content primitives do not provide. |
| `Field` or `FormField` | Compose; no export yet | The service search and theme/severity selectors show that native labels and existing controls already provide the needed names and relationships; error/help composition needs broader form evidence. |
| `KeyValueList` or `DescriptionList` | Evaluate after more use | The selected-service panel proves a semantic `<dl>` works, but its four values are one application-specific layout. Keep the native list until another composition establishes shared density and responsive options. |
| `LogViewer` or `EventFeed` | Compose; no export yet | The example uses `Message` for timestamped events and `View` plus `Pre` for read-only logs. These have different semantics and do not yet share a stable filtering or virtualization contract. |
| `Toast` or transient notification | Evaluate | `Alert` covers persistent feedback. A transient message needs a separate timing, announcement, dismissal, and reduced-motion contract. |
| `CommandPalette` | Evaluate | A global keyboard command surface is valuable in some applications but needs application-level command registration and shortcut ownership beyond a visual component. |
| `TerminalStatusBar` or shell header | Compose; no export yet | The console's system line is product-specific metadata whose labels and regions vary; the composition guide records the pattern without freezing a public API. |
| ASCII-font renderer | Separate research | The [captured OpenTUI reference](https://opentui.com/docs/components/ascii-font) is outside the core WebTUI/Tuimorphic pair. A text-to-ASCII renderer has different data, font, fallback, and output-size concerns from a visual component. |

The operations-console example should compose these patterns where useful and record which ones recur. A repeated, stable composition can move from Evaluate to Planned through an OpenSpec change with an explicit API, accessibility behavior, and maintenance cost.

## Existing Components to Audit

The presence of an export does not mean every state or extension point is finished. The production-readiness roadmap audits the complete current set in these families:

- **Surface and layout:** nesting, framing, responsive reflow, consumer content, and custom-class behavior.
- **Typography and content:** semantic heading order, long text wrapping, links, lists, keyboard hints, and preformatted output.
- **Actions and status:** native semantics, disabled behavior, focus visibility, state announcements, and target sizing.
- **Forms:** label association, validation, help text, form submission, disabled options, and native-value behavior.
- **Navigation and composites:** keyboard model, current item, focus movement, expanded state, and dismissal.
- **Overlays:** focus entry and return, Escape, backdrop behavior, scroll handling, and reduced motion.
- **Data display:** captions, empty data, long values, row hierarchy, and narrow-screen access.
- **Themes:** foreground, background, line, focus, and semantic status behavior across all nine themes.

These audits refine existing contracts. They do not require an export-count increase when the current component already serves the use case well.

## Completion Criteria for a Component

A component or accepted component-level capability is complete only when all of the following apply:

1. Its purpose and category are clear, and the source or workflow evidence is recorded.
2. Its Astro API, semantic element, forwarded attributes, slots, states, and styling hooks are documented.
3. It uses the shared TUI design language and semantic theme tokens.
4. It has an individual default preview and screenshot; meaningful interaction states have separate evidence.
5. Keyboard, pointer, assistive-technology, disabled, and responsive behavior are covered where relevant.
6. Package exports, README inventory, registry routes, catalog, screenshots, and verification checks agree.
7. It composes with existing components without duplicating an alias or imposing application-specific data ownership.

## OpenSpec Relationship

This map is the component inventory for the production-readiness roadmap. Changes to Planned or Evaluate entries should update the roadmap's relevant OpenSpec requirements, design decisions, and phase checklist before implementation. Archive or remove a candidate only with a recorded rationale; do not silently drop a component or leave an implementation without its coverage evidence.

## Modern structural expansion — batch 01

Source implementation started; capture and verification pending. Extend existing `Box` (line, density, surface, title), `Grid` (connected panel junctions), and `View` (framed, bounded viewport) instead of duplicating exports. References: WebTUI frame/character spacing, TUIMorphic compositional grid, and textfox continuous linework. Next candidates: native fieldset frame, responsive split pane, labeled rules and keyboard-accessible resizable pane; evaluate independent contracts before exporting.

## Modern structural expansion — batch 02

Source and live examples extend Box with corner ticks, Divider with full rules, Separator with vertical/line/alignment modes, and SidebarLayout with static split-pane position, density and nested landmark control. Native fieldset and interactive resizing remain separate candidates. Build, browser and screenshot evidence pending.

## Termcn expansion track

Reference: [termcn documentation index](https://www.termcn.dev/llms.txt). Batch 04 adds twelve source exports for developer data and AI state; screenshots and runtime review pending. Further planned batches: native layout utilities; typed form controls; selection/navigation; feedback/progress; terminal charts; file review and approval; advanced virtualized and command interfaces. Existing controls should be extended rather than duplicated. Browser filesystem and PTY access are not implied.

## Modern structural expansion — batch 03

Six independent source exports and live previews added: `FieldsetFrame`, `SectionFrame`, `PanelGroup`, `CrosshairDivider`, `CharacterGrid`, `ResizablePane`. Runtime, theme review and screenshot capture pending. ResizablePane uses a native range rather than a draggable separator to preserve built-in keyboard behavior.

## Batch 05 — layout primitives

Seven source exports added: `AspectRatio`, `Center`, `Columns`, `Stack`, `Spacer`, `ScrollView`, `Inset`. Adjustable split layouts reuse ResizablePane. Runtime and capture verification pending.

## Batch 06 — typography and content

Eight source exports: `BigText`, `Digits`, `GradientText`, `KeyChord`, `Tag`, `AsciiArt`, `PromptLine`, `TruncatedText`. KeyChord complements Code kbd and KeyboardShortcuts; Tag is unframed metadata rather than a Badge alias. GradientText is optional rather than default visual grammar. Runtime and capture evidence pending.

## Batch 07 — advanced inputs

Eight source exports added: `EmailInput`, `NumberInput`, `PasswordInput`, `MaskedInput`, `SearchInput`, `PathInput`, `OTPInput`, `TimePicker`. Use native input types and validation; only PasswordInput adds a reveal handler. MaskedInput is a format-guided validator, not a live mask engine. Runtime and capture verification pending.

## Batch 08 — selection controls

Seven exports added: `CheckboxGroup`, `MultiSelect`, `TreeSelect`, `TagInput`, `ColorPicker`, `SegmentedControl`, `TransferList`. TreeSelect uses a flat indented native radio hierarchy rather than a custom interactive tree. TagInput and TransferList enhance native form controls. Runtime and capture verification pending.

## Batch 09 — navigation

Seven exports: `CommandPalette`, `Pagination`, `Stepper`, `Sidebar`, `NavigationRail`, `History`, `ShortcutMenu`. CommandPalette is link-driven and does not execute shell commands; shortcut hints do not install global handlers. Sidebar complements SidebarLayout. Runtime and capture evidence pending.

## Batch 10 — web feedback and status

Eight source exports: `Banner`, `MultiProgress`, `ProgressCircle`, `Skeleton`, `StatusMessage`, `Toast`, `NotificationCenter`, `ActivityIndicator`. Astro frontend components using Tailwind CSS v4 semantic utilities and shared component CSS. Browser-native progress and disclosure; scoped client scripts only for dismiss/read interactions. Runtime and actual capture evidence pending.

## Batch 11 — data visualization

Ten source exports added: `BarChart`, `LineChart`, `Sparkline`, `Histogram`, `Heatmap`, `Gauge`, `DonutChart`, `ScatterPlot`, `TimeSeries`, `Meter`. Browser-native responsive charts with exact data alternatives and no chart runtime. Runtime, contrast and actual screenshot evidence pending.

## Batch 12A — developer tooling

| `DirectoryTree` | Recursive native disclosure directory tree; caller supplies file names and optional links. |
| `FileExplorer` | Link-based directory listing with path, file kind, size and current state; no filesystem access. |
| `TerminalOutput` | Escaped, selectable output lines with textual severity and keyboard-scrollable region; does not run commands. |
| `CommandHistory` | Local text filtering and user-initiated clipboard copying with status feedback; no execution. |
| `ProcessList` | Semantic responsive process table using supplied snapshots; no process control. |
| `NetworkStatus` | Endpoint state and latency snapshots; no probing or background monitoring. |
| `EnvironmentVariables` | Configuration display with explicitly marked secrets omitted from rendered HTML; callers must never pass sensitive values to untrusted client props. |
| `FileChange` | File change summary with explicit state, optional prior path and diff counts. |

Batch 12B AI interfaces and 12C advanced data remain next. Astro web UI, Tailwind v4, no terminal runtime. Expanded subsequent coverage includes calendars, cards, containers, grids, advanced charts, graphics, diagrams, media, forms, website sections, commerce and motion.

## Batch 12B/C — source scope complete

17 exports added; Batch 12 totals 25 components and library inventory reaches 147. Screenshot matching and capture are deferred by owner request; runtime checks remain required before production certification.

## Comprehensive frontend coverage — next batches

| Area | Planned component families |
|---|---|
| Calendar and scheduling | Calendar, MonthView, WeekView, DayView, Agenda, DateRangePicker, TimeRangePicker, EventCard |
| Cards and containers | FeatureCard, StatCard, MediaCard, ProfileCard, PricingCard, ArticleCard, ProductCard, CardGroup |
| Advanced layout | Masonry, BentoGrid, DashboardGrid, Container, Section, Shell, SplitLayout, StickyPanel, Toolbar, StatusBar |
| Advanced visualization | AreaChart, StackedBarChart, PieChart, RadarChart, BubbleChart, WaterfallChart, FunnelChart, CandlestickChart, Treemap |
| Graphics and diagrams | Flowchart, OrgChart, NetworkGraph, Timeline, GanttChart, DependencyGraph, NodeDiagram, ArchitectureDiagram |
| Design primitives | DotPattern, GridPattern, Scanlines, CornerFrame, BorderBeam, TerminalWindow, AsciiLogo, PixelIcon, ConnectorLine |
| Media | Image, ImageGallery, Carousel, Lightbox, VideoPlayer, AudioPlayer, FilePreview, MediaFrame |
| Advanced forms | FormField, FormGroup, FormError, FileUpload, Dropzone, Rating, QuantityInput, CurrencyInput, Autocomplete |
| Website sections | Hero, FeatureGrid, PricingTable, Testimonials, FAQ, CTA, LogoCloud, Footer, Header |
| Utilities and compositions | Clipboard, Clock, Timer, Stopwatch, QRCode, SearchResults, HelpPanel, CommandHelp, DashboardShell, IDELayout, MonitoringConsole, AgentWorkspace, OperationsPanel, AdminLayout |
| Motion, commerce, editorial | Reveal, Marquee, Typewriter, TextScramble, AnimatedCounter, TransitionPanel, StaggerGroup, ProductGrid, CartItem, OrderSummary, CheckoutForm, PriceDisplay, InventoryIndicator, Article, Blockquote, Callout, TableOfContents, Footnote, AuthorCard, ArticleMetadata, ContentNavigation |

Goal: comprehensive reusable Astro frontend coverage, not a fixed count. Prefer distinct functionality over aliases. Tailwind v4 theme tokens and modern WebTUI/TUIMorphic/termcn/textfox-inspired visual grammar remain mandatory. Deliver complete source batches, merge to main, and defer screenshots until the later capture pass.

## Batch 13 — source scope complete

26 exports added across scheduling, cards and layouts; inventory 173. Next: advanced visualization, graphics, diagrams and design primitives. Screenshot matching deferred; runtime gates remain open.

## Batch 14 — source scope complete

26 exports added: 9 charts, 8 diagrams, 9 design primitives. Inventory 199. Next consolidated batch: media, advanced forms and website sections (25 exports). Screenshot capture deferred; runtime gates remain open.

## Batch 15 — 75 source components

274 exports. Media (8), advanced forms (9), website sections (9), navigation (12), commerce (12), billing and finance (10), editorial (15). Future batches target 75 distinct components across application compositions, terminal graphics, scientific visualization, communications, administration and specialized patterns; animation expansion follows structural coverage. No screenshot generation until the dedicated visual pass. Runtime verification remains open.

## Batch 16 — 75 source components

349 exports. Application compositions (12), terminal graphics (15), telemetry and science (12), communication (12), authentication and administration (12), monitoring and developer utilities (12). Static graphics are implemented before motion. Future batches expand specialized web patterns, scientific graphics, settings, workflow, utilities and dedicated animations. Screenshot capture deferred; runtime gates open.

### Reference component coverage

The [9ui and UIAble crosswalk](REFERENCE-COMPONENT-CROSSWALK.md) identifies the canonical primitives to use for the requested component families. Use those entries to assemble ready-to-import blocks rather than adding aliases or recreating their controls.
