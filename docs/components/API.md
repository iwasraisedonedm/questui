# Component API

The package exports Astro components from `@questicles/questui`. Components render semantic HTML on the server; import the shared stylesheet once from the application's global CSS:

```css
@import 'tailwindcss';
@import '@questicles/questui/styles.css';
```

Most components accept the attributes for their rendered HTML element. Unless listed below, use `class` and native attributes such as `id`, `name`, `value`, `required`, `disabled`, `aria-*`, and `data-*` as appropriate.

Keyboard, focus, state, and follow-up review notes for all exports are tracked in the [component interaction matrix](INTERACTION-MATRIX.md).

## Typography and content

| Component | Component props | Content |
|---|---|---|
| `Heading` | `level` (`1`–`6`, default `2`) | Default slot; renders the matching heading element. |
| `Text` | `tone`: `default`, `muted`, `accent` | Default slot; paragraph element. |
| `Label` | `required` (default `false`) | Default slot; associate with a control using native `for`. |
| `Code` | `kbd` (default `false`) | Default slot; inline `<code>` or semantic `<kbd>` when `kbd` is true. |
| `TypographyBlock` | `variant?: "plain" \| "prose"` | The default `plain` preserves existing styling. `prose` applies tokenized typography to semantic HTML. Override `--tui-prose-measure`, `--tui-prose-size`, `--tui-prose-leading`, and `--tui-prose-flow` on a wrapper. |
| `CodeBlock` | `language`, `filename`, `code`, `lines`, `copy` | Default slot or `code` string. `lines` renders line numbers for the `code` prop; `copy` adds a keyboard-accessible clipboard button with live success/failure feedback. Clicking the button label or nested content invokes the same action. |
| `Pre` | `size`: `sm`, `md`, `lg` (default `md`) | Default slot. |
| `Mark` | `tone`: `accent`, `warning`, `success` (default `accent`) | Default slot; native `<mark>`. |

## Actions and status

| Component | Component props | Content |
|---|---|---|
| `Button` | `variant`: `primary`, `secondary`, `outline`, `quiet`, `danger`, `link`; `size`: `xs`, `sm`, `md`, `lg`; `href`, `target`, `rel`, `iconOnly`, `pending`, `attention` | Default slot; renders a button or link according to `href`. `iconOnly` makes the button square; provide an accessible name. `variant="link"` changes appearance, not native semantics. A native button with `pending` is busy and disabled; `attention` renders a nonanimated corner indicator. |
| `ActionButton` | `variant`: `primary`, `secondary`; `hotkey` (printed hint only) | Default slot; optional named `icon` slot. The hint does not register a keyboard shortcut. |
| `ActionBar` | `label` (default `Actions`), `align`: `start`, `center`, `end`, `between` | Default slot. |
| `Badge` | `tone`: `neutral`, `accent`, `success`, `warning`, `danger`; `treatment="paired"` uses `signalTone` and `pairedTone` for adjacent decorative cells. | Default slot, with visible text for meaning. |
| `Avatar` | `initials`, optional `src`, `alt`, `size`: `sm`, `md`, `lg`, `href` | Initials fallback when no image is provided or the image fails. A linked fallback is named by its visible initials; a linked image uses its `alt` text. Provide a meaningful `alt` with `src`. |
| `Alert` | `tone`: `info`, `success`, `warning`, `danger` | Default slot; exposes status/alert semantics. |
| `Message` | `author`, `time`, `tone`: `default`, `system`, `accent` | Default slot. |
| `Progress` | `value`, `max` (default `100`), `label` (default `Progress`) | Native `<progress>`. Omit `value` for indeterminate progress. |
| `Loader` | `label` (default `Loading`), `variant`: `bar`, `blocks`, `value` | No required content. |
| `Spinner` | `label` (default `Loading`), `size`: `sm`, `md`, `lg`, `variant`: `circle`, `dots`, `arrows`, `cross`, `square`, `pie`, `half`, `vertical-bars` | Terminal glyph variants stop animating when reduced motion is enabled. |

## Forms

| Component | Component props | Content |
|---|---|---|
| `Input` | `size`: `sm`, `md`, `lg` (default `md`) | Native input attributes; use a separate `Label` or `aria-label`. |
| `Textarea` | `size`: `sm`, `md`, `lg` (default `md`), `rows` (default `4`) | Native textarea attributes. `value` is emitted as native initial text. `autosize` enables CSS field sizing where supported; rows and manual resize remain the fallback. |
| `Select` | `label` | Default slot contains native `<option>` elements; other select attributes are forwarded. Set visibleRows from 2 to 20 for a visible native list, optionally with multiple. |
| `Checkbox` | `label` (optional) | Native checkbox; default slot can provide rich label content. |
| `Radio` | `name`, `options` (`{ value, label, description?, disabled? }[]`), `value`, `legend`, `required`, `disabled`, `orientation`: `vertical`, `horizontal`, `description`, `indicator`: `start`, `end` | Options render as one native radio group. Group description is optional and announced with the fieldset. The indicator can sit at inline end in an option card. |
| `Toggle` | `label`, `onLabel` (default `ON`), `offLabel` (default `OFF`) | Native checkbox with switch semantics and native form value. |
| `Switch` | Same props as `Toggle` | Equivalent exported name for switch-style controls. |
| `Slider` | `label`, `value` (default `50`), `min` (default `0`), `max` (default `100`), `step` (default `1`), `showValue` (default `true`) | Native range input; the displayed output follows input changes and form reset, including controls associated with a form by the `form` attribute. Supply a `unit` suffix such as ° for angle values; display updates without changing the submitted number. |
| `Range` | Same props as `Slider` | Equivalent exported name matching WebTUI's range control. |
| `ComboBox` | `options` (`{ value, label, description?, disabled? }[]`), `id`, `name`, `label`, `placeholder`, `value`, `disabled`, `required` | Filterable listbox searches labels and descriptions. Disabled options remain visible but cannot become active or be selected. Arrow keys/Home/End move between enabled options, Enter commits, Escape restores the last committed value, Tab and outside click close, and a live status reports empty results. The selected option value is submitted with `name`; form reset restores the initial selection. |
| `Calendar` (compact) | `mode="compact"`, `date`, `label`, `selection`, `name`, `values`, `today`, `showOutsideDays`, `caption`, `weekNumbers`, `firstDay`, `min`, `max`, `presets` | Month display or native single/multiple date fields. Dropdown captions navigate up to five years either side of the opening year (further limited by min/max); presets take caller-owned `{ label, date }` entries. Off-screen selections stay in the form. The initial grid works without script. |
| `DatePicker` | `label`, `min`, `max`, `value`, `required`, `disabled`, `id`, `name`, plus native input attributes | Native date input plus an optional DOS-style calendar. Calendar supports previous/next month within bounds, date selection, arrow keys, week-bounded Home/End, Escape with focus return, and input/change events. An impossible `min`/`max` range is announced and disables all dates. Form reset refreshes and closes the calendar. |

## Layout and navigation

| Component | Component props | Content |
|---|---|---|
| `Card` | `title` | Default body slot and optional `footer` slot for independent actions or status. |
| `CardDouble` | `title`, `eyebrow` | Default slot. |
| `Grid` | `columns` (positive integer or `auto`, default `2`), `gap` (default `1`), optional `rowGap`, `columnGap` | Default slot. Gaps use character units and clamp to zero; separate gap props override `gap`. |
| `GridItem` | `span` (optional positive integer column count) | Default slot; child for `Grid`. |
| `Box` | `variant`: `square`, `rounded`, `double`; `shear`: `none`, `top`, `bottom`, `both` | Default slot; theme-aware composable frame. |
| `Divider` | `label`, `vertical` (default `false`), `character` (default `─`) | Decorative separator with an optional label. |
| `Separator` | `label` | Native horizontal rule or labelled separator. |
| `Accordion` | `title`, `name` (to group exclusive disclosures), `open` | Default slot; native `<details>` disclosure. The optional `trigger` slot takes decorative or plain text content, not a nested control; `label` supplies its accessible name. |
| `Tabs` | `tabs` (`{ id, label, content, disabled? }[]`), `label` (default `Tabs`) | First enabled tab is selected initially; when all are disabled, no tab is falsely marked selected and the first panel remains visible. Optional named slots match each tab `id`; otherwise uses its text `content`. Arrow Left/Right and Home/End move and activate enabled tabs. |
| `SidebarLayout` | `sidebarWidth` (default `16rem`) | `sidebar` named slot plus default main content slot. |
| `Navigation` | `items` (`{ href, label, current? }[]`), `label`, `orientation`: `horizontal`, `vertical` | Renders a labelled navigation landmark. |
| `Menu` | `label` (default `Open menu`), `items` (`{ href, label, disabled? }[]`) | Native disclosure with links or `{ label, submit: { name, value, form? } }` entries. Optional `divided` adds a boundary before an item; `tone="danger"` highlights a destructive choice. Named `trigger` slot renders custom summary content. Escape closes and returns focus; disabled actions cannot submit. Default slot follows the item list. |
| `BreadCrumbs` | `items` (`{ href?, label, current? }[]`), `label`, `separator` (default `/`) | Renders an ordered breadcrumb navigation landmark. |
| `View` | Optional `label`, `columns` in `ch`, `rows` in `lh`, `tabindex` | Default slot; sets character-cell dimensions. `label` (or `aria-label`/`aria-labelledby`) names a scroll region and enables keyboard focus by default; without a name it does not add a tab stop. Override `tabindex` when needed. |

## Overlays and data display

| Component | Component props | Content and interaction |
|---|---|---|
| `Dialog` | `title`, `trigger` (default `Open dialog`), `id`, `class`, `closeLabel` | Default slot; native modal dialog with focus handling, Escape dismissal, backdrop dismissal, and a close button. The title remains visible while the body scrolls. Set initialFocus to heading to focus the title in a long read-only dialog. Each open starts with a fresh returnValue. Modern browsers can also open the native modal declaratively without library JavaScript. Variant `alert` requires a visible `description`; the labeled Cancel button receives initial focus and backdrop activation does not dismiss. The named `action` slot is caller-owned. |
| `Drawer` | `title`, `description`, `trigger` (default `Open panel`), `id`, `side`: `top`, `left`, `right`, `bottom`, `class` | Default slot; native modal dialog styled as a drawer. Each placement keeps its title fixed while its body scrolls; native close and backdrop dismissal return focus to the trigger. |
| `Popover` | `label`, `placement`: `start`, `end` | Default slot; native `<details>` disclosure. Escape closes and returns focus to the summary; outside pointer input closes without stealing the newly selected focus. `panel` allows native resizing of the anchored disclosure. It intentionally does not drag freely. |
| `Tooltip` | `content`, `placement`: `top`, `bottom`, `left`, `right` | Default slot holds a short label or control; the tooltip appears on hover or focus. A plain-text trigger receives one keyboard focus stop; when the slot contains focusable controls, the wrapper stop is removed and the tooltip description is associated with those controls. Left and right can flip or wrap when space is limited. Keep tooltip content noninteractive. |
| `Table` | `caption`, `compact` | Default slot contains semantic table sections/rows; optional named `caption` slot. |
| `TreeView` | `label` (default `Tree`) | Default slot supports nested `<details><summary>` and lists. Up/Down moves through visible nodes, Home/End moves to the first/last, Right expands or enters, and Left collapses or returns to the parent. Disclosure changes preserve the focused visible item as the roving tab stop. |
| `TreeTable` | Native hierarchical read-only table with disclosure buttons. Props: label, columns, nodes, branchHeading and emptyLabel. Node expanded sets initial state; all rows remain readable without JS. |

## Themes

Nord is the default. Set `data-tui-theme` on a wrapper for any [supported preset](../../packages/ui/README.md#themes); scoped overrides and the legacy `dark` and `catppuccin` IDs remain supported.

## Modern structural modes (batch 01)

| Component | Additional props | Contract |
|---|---|---|
| `Box` | `line`: `quiet` (default), `strong`, `dashed`; `density`: `standard` (default), `compact`; `surface`: `panel` (default), `transparent`; `frameTitle` | Optional visible title and compact theme-aware frame. Native HTML `title` is forwarded independently. Dashed line overrides double frame style; strong line preserves double framing. Use explicit heading or label semantics in the content when needed. Existing variants remain compatible. |
| `Grid` | `connected` (default `false`) | One-pixel shared rules and panel-colored direct children; overrides visual gaps when enabled. Combine with `GridItem` spans or auto-fit columns. |
| `View` | `framed` (default `false`) | Opt-in square border and compact inset; retains native scrolling and keyboard focus; width is constrained to its parent. |

## Modern structural modes (batch 02)

| Component | Additional props | Contract |
|---|---|---|
| `Box` | `corners` (default false) | Decorative square corner ticks, hidden from assistive technology. |
| `Divider` | `full` (default false) | Stretchable single-pixel rule with optional label; preserves character mode by default. |
| `Separator` | `vertical`, `line` (quiet, strong, dashed), `align` (start, center, end) | Native horizontal rule when unlabelled; otherwise semantic separator with orientation. Alignment applies to horizontal labels. |
| `SidebarLayout` | `side` (start, end), `density` (standard, compact), `mainTag` (main, div) | Static split-pane composition; use mainTag=div inside existing main landmarks. Sidebar precedes content in DOM and stacks first on narrow screens. |

## Termcn-inspired developer and AI primitives

| Export | API |
|---|---|
| `KeyValue` | items supplies key/value records; native definition-list semantics. |
| `Definition` | items supplies terms and descriptions; descriptions wrap. |
| `KeyboardShortcuts` | Displays shortcut hints only; does not bind keys. |
| `GitStatus` | Consumer supplies repository state; no Git execution. |
| `Log` | Static entries, labelled keyboard-scrollable region; streaming is consumer-owned. |
| `JsonView` | Accepts JSON-serializable data; native disclosure for the whole document, not per-node collapse. |
| `DiffView` | Receives precomputed diff lines; no diff algorithm or editing. |
| `ToolCall` | Displays supplied tool state, arguments and result; never invokes tools. |
| `TokenUsage` | Caller supplies counts and optional cost label; context meter uses provided limit. |
| `ChatMessage` | Slot renders message content; streaming flag is informational, no network behavior. |
| `ChatThread` | Named static conversation group; message order is consumer-owned. |
| `ThinkingBlock` | Native disclosure for supplied summary text; no access to hidden model reasoning. |

## Modern structural primitives (batch 03)

| Component | Contract |
|---|---|
| `FieldsetFrame` | legend is required; density controls spacing. Native disabled and form attributes apply. |
| `SectionFrame` | heading is required; headingLevel defaults to 3. Named actions and footer slots are optional. |
| `PanelGroup` | orientation selects horizontal or vertical grouping; horizontal panels wrap at narrow container sizes. Each direct child is a panel. |
| `CrosshairDivider` | mark defaults to +; unlabeled decoration is hidden from assistive technology. |
| `CharacterGrid` | cellWidth defaults to 12ch; gap defaults to 1ch. Cells wrap without stretching and preserve DOM order. |
| `ResizablePane` | label is required. initial, min and max are percentage values. A native range resizes the primary slot. Set draggable for an unmarked seam or withHandle for a visible grip. Inline panes stack in narrow containers. See [ResizablePane compositions](#resizablepane-compositions). |

### ResizablePane compositions

Use `label` to name the native range controlling the primary region. Its keyboard, tap and click behavior work without dragging. `axis="block"` adjusts height; `axis="inline"` adjusts width and stacks when its own container is narrow. `draggable` enables an unmarked pointer seam, and `withHandle` enables the marked grip. Pointer drag changes the same clamped value as the range. Use `initial`, `min` and `max` for percentage bounds.

Place host content in the `primary` slot and the second region in the default slot. A second ResizablePane in the default slot can use a different axis, label and optional `persistKey` with its own bounds. Omit the key when changes should not survive a reload. Without scripting both regions stay readable and the enhanced controls remain hidden.

## Layout primitives — batch 05

| Export | API |
|---|---|
| `AspectRatio` | Positive width-to-height ratio; default 1. Content can scroll within the proportional frame. |
| `Center` | Centers children on both axes; inline enables inline-grid. |
| `Columns` | Auto-fit equal-width tracks with minimum character width; narrow containers reflow. |
| `Stack` | Flex layout with line-height or character-based gaps, optional wrapping. |
| `Spacer` | Decorative flex spacer; optional fixed size measured in ch or lh. |
| `ScrollView` | Named focusable scroll region with bounded height and selectable overflow axes. |
| `Inset` | Recessed terminal surface with optional border and compact spacing. |

## Typography and content — batch 06

| Export | API |
|---|---|
| `BigText` | Large monospaced display text; size sm, md or lg; plain text remains readable and wraps. |
| `Digits` | Tabular numeric display; pads integer magnitude with zeroes, preserves other strings; optional visible label. |
| `GradientText` | Opt-in text gradient using semantic theme roles; solid text fallback and forced-colors support. |
| `KeyChord` | Inline semantic keyboard chord; displays keys only and never registers keyboard shortcuts. |
| `Tag` | Inline metadata label with decorative prefix, distinct from framed Badge; not a button. |
| `AsciiArt` | Whitespace-preserving ASCII diagram with required accessible description and optional visible caption. |
| `PromptLine` | Static command display with prompt and optional directory; never executes commands. |
| `TruncatedText` | Single-line CSS ellipsis; complete original text remains in DOM and title; maxChars is a width measure, not a string slice. |

## Advanced inputs — batch 07

All require a visible label, forward native input attributes and consumer classes to the input, and support sm/md/lg density. Native form submission and validation are retained.

| Export | API |
|---|---|
| `EmailInput` | Native email field with browser format validation, email autocomplete and optional multiple addresses. |
| `NumberInput` | Native numeric field with min/max/step constraints and optional visual unit; provide unit in label when meaningful. |
| `PasswordInput` | Native password field with optional accessible show/hide button; preserves value and does not log or transmit it. |
| `MaskedInput` | Format-guided native input with caller-supplied HTML pattern and accessible format hint; validates rather than automatically rewriting text. |
| `SearchInput` | Native search field; browser-provided editing and clear behavior, with search keyboard hint. Search execution is caller-owned. |
| `PathInput` | Text path input with optional native datalist suggestions; no local filesystem access or path execution. |
| `OTPInput` | Single native numeric-code text field; supports paste, leading zeroes and one-time-code autocomplete; exact-length digit validation by default. Optional entryFeedback adds the joined cell mirror (or uses the supplied mirror), a remaining-count readout, and a polite completion message; it does not verify identity or send the code. |
| `TimePicker` | Native time input with min/max/step; default minute precision. Value uses 24-hour HH:mm format, display follows browser locale. |

## Selection controls — batch 08

| Export | API |
|---|---|
| `CheckboxGroup` | Native fieldset with repeated-name checkbox values, disabled options and group, horizontal or vertical layout. |
| `MultiSelect` | Native multiple select with repeated submitted values, selected defaults, option disabling and native keyboard behavior. |
| `TreeSelect` | Indented hierarchy of native single-choice radios. Branches are static labels; selectable nodes have values and full-path accessible names. No collapsing or ARIA tree widget. |
| `TagInput` | Editable unique trimmed tags, Enter/Add and named removal buttons, repeated hidden form values, limit and duplicate feedback, form reset. No comma splitting. |
| `ColorPicker` | Native color picker with six-digit hexadecimal initial value and native form semantics. Platform-specific chooser UI. |
| `ColorField` | Exact text field for six hex digits with a leading #. Native pattern and helper text; takes standard form attributes, label, value and hint. |
| `ColorChannels` | Native HSL sliders with optional channels, plane or wheel visual feedback. A name prefix submits name_hue, name_saturation, and name_lightness; no client framework required. |
| `SegmentedControl` | Connected radio choices with native arrow navigation, focus, form submission and disabled states. Pass `multiple` with a string array in `value` to use checkboxes and repeated form values. Without it, the radio API is unchanged. |
| `TransferList` | Two native multiple-selection lists with explicit Add/Remove buttons, disabled-option filtering, assigned values submitted as repeated hidden fields, status and reset. |

## Navigation — batch 09

| Export | API |
|---|---|
| `CommandPalette` | Native modal link launcher with token search, arrow navigation, focus return and optional Ctrl+K / Command+K. See [CommandPalette keyboard behavior](#commandpalette-keyboard-behavior). |
| `Pagination` | Compact link-based page navigation with current page, bounded neighboring links, ellipses and disabled endpoints. Application provides URL generation and data. Set `showLastPage={false}` to omit a separate last-page shortcut outside the active window, and `showDirectionLabels` for visible Previous and Next labels. |
| `Stepper` | Ordered workflow indicator with visible state text, current-step semantics and optional links. Horizontal or vertical composition; application owns state transitions. |
| `Sidebar` | Standalone aside with optional framed heading and footer slots; composes inside SidebarLayout. No drawer, collapse or routing behavior. |
| `NavigationRail` | Compact vertical navigation with optional glyph-only mode, accessible link names and current-page state. |
| `History` | Chronological history from caller-supplied entries; optional time and link; does not inspect browser history. |
| `ShortcutMenu` | Native disclosure action links with keyboard hints, noninteractive disabled entries and Escape focus return. Hints do not register shortcuts. |

## Feedback and status — batch 10

| Export | API |
|---|---|
| `Banner` | Persistent web announcement with optional heading and actions slot, semantic tone and forwarded aside attributes. No automatic live announcement. |
| `MultiProgress` | Concurrent native progress bars with task labels, clamped determinate values and indeterminate tasks. Caller supplies updates. |
| `ProgressCircle` | Determinate SVG progress ring with textual percentage, accessible progressbar values, bounded numeric input and three sizes. No animation required. |
| `Skeleton` | Decorative line placeholders with accessible loading label, bounded line count and optional reduced-motion-aware animation. |
| `Marker` | Event note, labeled divider, native action or live status with an optional decorative icon. |
| `StatusMessage` | Compact inline feedback with explicit visible status label. Optional live announcement; danger uses alert only when requested. |
| `Toast` | Dismissible inline notification with optional live announcement and cancelable tui-dismiss event. Host application owns positioning, queueing and focus restoration; no auto-expiry. |
| `NotificationCenter` | Native notification disclosure with local read/unread management, count, mark-all and per-item controls, and read events. Persistence and server synchronization are consumer-owned. |
| `ActivityIndicator` | Compact process-state indicator with explicit text, square glyph and optional live status. Active animation respects reduced motion. |

## Data visualization — batch 11

`AreaChart`, `BarChart`, `LineChart`, `PieChart`, `RadarChart` and `Sparkline` accept optional `texture: "solid" | "dither"`. The default `solid` keeps the existing appearance. `dither` uses square fills or sample markers with the same values, coordinates and accessible data alternatives. Area, bar, pie and radar also support `hatched` and `stepped` fills. Line and sparkline accept `strokeStyle: "solid" | "dashed"`. All defaults remain unchanged. See the [chart variations](/terminal-patterns/charts/).

All render on the server with Tailwind v4 theme roles, responsive SVG or HTML and no client chart dependency. Caller supplies data; data tables or exact visible values are included. Designed for bounded dashboard datasets, not large-data virtualization.

| Export | API |
|---|---|
| `BarChart` | Horizontal/vertical signed bars with shared zero baseline, finite values and expandable exact data table. |
| `LineChart` | Ordered category trend with finite values, constant/single-point handling and exact data table. |
| `Sparkline` | Compact trend strip with exact ordered data values; no client chart runtime. |
| `Histogram` | Equal-width bins over finite samples; last bin includes maximum, constant data uses one bin; exact counts in table. |
| `Heatmap` | Keyboard-scrollable semantic matrix with contrast-safe intensity shading, exact values and missing-value markers. |
| `Gauge` | Bounded semicircular utilization gauge with accessible meter semantics and visible value/endpoints. |
| `DonutChart` | Nonnegative proportional segments, visible legend and exact values; zero-total empty state, repeated palette for large datasets. |
| `ScatterPlot` | Finite XY points with independent scales, constant-axis handling, visible domain summary and exact data table. |
| `TimeSeries` | Chronologically sorted timestamp-proportional trend; numeric times are epoch milliseconds; invalid records omitted, UTC data table. |
| `Meter` | Native meter for bounded measurements with optional low/high/optimum thresholds and explicit displayed value. |

## Batch 12A — developer tooling

| Export | API |
|---|---|
| `DirectoryTree` | Recursive native disclosure directory tree; caller supplies file names and optional links. Set mode to navigation and supply currentHref for a named disclosure nav that opens the current branch. |
| `FileExplorer` | Link-based directory listing with path, file kind, size and current state; no filesystem access. |
| `TerminalOutput` | Escaped, selectable output lines with textual severity and keyboard-scrollable region; does not run commands. |
| `CommandHistory` | Local text filtering and user-initiated clipboard copying with status feedback; no execution. |
| `ProcessList` | Semantic responsive process table using supplied snapshots; no process control. |
| `NetworkStatus` | Endpoint state and latency snapshots; no probing or background monitoring. |
| `EnvironmentVariables` | Configuration display with explicitly marked secret values replaced by a redaction label in rendered HTML; callers must never pass sensitive values to untrusted client props. |
| `FileChange` | File change summary with explicit state, optional prior path and diff counts. |

## Batch 12B/C — AI interfaces and advanced data

| Export | API |
|---|---|
| `ToolApproval` | Explicit approve/reject intent with request ID and cancelable tui-tool-decision event. No tool is executed and no backend authorization is granted by the component. |
| `ModelSelector` | Native model selection with caller-supplied catalog, provider labels, disabled options and normal form submission. |
| `ContextMeter` | Token usage against a context limit, warning threshold and explicit over-limit state. |
| `StreamingText` | Escaped text and slot content with externally managed streaming state; caller appends text and updates aria-busy/state. No network transport or artificial typing. |
| `AgentStatus` | Agent identity, explicit lifecycle state and task detail; application owns orchestration. |
| `AgentTrace` | Ordered trace of caller-provided execution events, timestamps and states; does not expose private reasoning. |
| `ToolResult` | Tool outcome with escaped collapsible output, status and duration; no execution or HTML injection. |
| `PromptInput` | Native textarea and submit control for an owning form, with action slot and native validation; no implicit API call. |
| `DataGrid` | Native table with sorting, filtering, selection and opt-in text or number column editors. See [editable DataGrid](#editable-datagrid). |
| `SortableTable` | Semantic table with stable client-side text/numeric sorting and aria-sort. |
| `FilterableTable` | Semantic table with scoped case-insensitive text filtering, empty result count and no data fetching. |
| `VirtualList` | Fixed-height DOM windowing of display-only rows with overscan, scroll/resize handling, full no-JS list and accessible item positions. Initial HTML contains all rows; not data fetching or interactive focus virtualization. |
| `DataInspector` | Nested object/array inspection using native disclosures, depth cap and circular-reference handling. Only pass data authorized for the frontend. |
| `DataList` | Responsive definition list with optional details and linked values. |
| `MetricCard` | Metric card with unit, directional change, independent semantic tone and custom content slot. |
| `ResourceMonitor` | Multiple native bounded resource meters with exact usage, units and over-capacity state; consumer supplies snapshots. |
| `EmptyState` | Reusable empty state with decorative glyph, explanatory text and optional action slot. |

## Batch 13 — scheduling, cards and layouts

| Export | API |
|---|---|
| `Calendar` | Composable month, week or day calendar with caller-owned navigation. Uses explicit ISO civil dates and UTC arithmetic; no implicit timezone or persistence. |
| `RangeCalendar` | Inclusive date range with named native fields and an enhanced month grid. Provide month as YYYY-MM or YYYY-MM-DD, optional start/end, bounds, unavailable endpoints and month links. No booking backend. |
| `MonthView` | Six-week month table with adjacent month days, event counts and date links. Uses explicit ISO civil dates and UTC arithmetic; no implicit timezone or persistence. |
| `WeekView` | Seven-day responsive schedule with per-day event lists. Uses explicit ISO civil dates and UTC arithmetic; no implicit timezone or persistence. |
| `DayView` | Single-day ordered agenda with timed and all-day entries. Uses explicit ISO civil dates and UTC arithmetic; no implicit timezone or persistence. |
| `Agenda` | Grouped chronological event list with optional inclusive date filtering. |
| `DateRangePicker` | Native date inputs, names, bounds, form association and chronological validation. Inclusive civil-date range. |
| `TimeRangePicker` | Native time inputs, names, bounds, form association and chronological validation. Overnight ranges are not supported. |
| `EventCard` | Standalone event summary with date, time, location and optional action slot. |
| `FeatureCard` | Feature presentation with decorative glyph, description, optional link and actions. |
| `StatCard` | Compact statistical display with value, unit, previous comparison and context. |
| `MediaCard` | Media-led card using lazy image or media slot with alt and optional dimensions. |
| `ProfileCard` | Identity card with decorative avatar fallback, role, profile link and actions. |
| `PricingCard` | Pricing plan with feature inclusion, featured state and caller-provided action. |
| `ArticleCard` | Editorial article card with linked heading, metadata, optional image and summary. |
| `ProductCard` | Product display with formatted price, stock state, SKU, optional image and action slot; no purchase logic. |
| `CardGroup` | Auto-fit equal-width card collection with minimum width, gap and connected option. |
| `Masonry` | Responsive CSS multi-column masonry with variable-height children; flow is column-major. |
| `BentoGrid` | Responsive tile grid with opt-in tui-bento-wide, tui-bento-tall and tui-bento-full child classes; source order preserved. |
| `DashboardGrid` | Auto-fit dashboard panel grid with optional full-row panels. |
| `Container` | Centered width-constrained page container with five sizes and optional responsive padding. |
| `Section` | Semantic section with configurable heading rank, description, border and header actions. |
| `Shell` | Application shell with optional header, sidebar and footer; caller owns landmark semantics. |
| `SplitLayout` | Two-pane responsive split with bounded ratio, orientation, gap and connected borders; not draggable. |
| `StickyPanel` | CSS sticky region with top/bottom edge and bounded offset; requires a suitable scrolling ancestor. |
| `Toolbar` | Wrapping action group with start/end slots and native tab order; no ARIA toolbar arrow-key contract. |
| `StatusBar` | Compact application status strip with optional live announcements and trailing content. |

Calendar event dates must be YYYY-MM-DD civil dates; optional times use local HH:mm strings. Consumers supply URLs, time zone conversion, state and data. Range validation is client-side enhancement and must be repeated on the server. Card images and URLs must come from trusted application sources. Layouts use slots and CSS, not a framework runtime.

## Batch 14 — advanced charts, diagrams and design primitives

| Export | API |
|---|---|
| `AreaChart` | Zero-baseline area chart supporting signed values with normalized scaling and a data table. |
| `StackedBarChart` | Nonnegative stacked bars on a shared scale; legend and exact per-series table. |
| `PieChart` | Filled pie slices with normalized nonnegative shares and exact legend/table. |
| `RadarChart` | Multi-axis radar polygon with numbered axes, common maximum and exact data. |
| `BubbleChart` | Scatter plot with area-proportional bubbles and independent X/Y scales. |
| `WaterfallChart` | Signed cumulative changes with floating bars, connectors and running-total table; nonfinite cumulative rows omitted. |
| `FunnelChart` | Centered stage bars on a common maximum, preserving supplied stage order. |
| `CandlestickChart` | OHLC candlesticks with validated ranges, hollow rising bodies and filled falling bodies. Set `volume` with per-sample volume for a zero-based histogram, and `inspect` for a keyboard-operated cursor. Set `wide` to use the available plotting width in an instrument desk. |
| `MarketDepth` | `bids` and `asks`: price/size pairs. Optional `priceUnit`, `sizeUnit`, and `view: "book" \| "chart" \| "both"`. Same-price levels are combined and cumulative sizes start from the best level on each side. |
| `SankeyChart` | `data`: source, target and positive value. Optional `unitLabel`. Two stages, with proportional ribbon widths and exact amounts in a table. |
| `ScenarioFan` | `history`: optional label/value samples; `scenarios`: label and ordered low/base/high numbers. Optional `unitLabel`. Does not calculate projections. |
| `SeriesChart` | `series`: key/label pairs; `data`: labels and per-key values. Optional `unitLabel`, `baseline`, `inspect`. Nulls break the trace; a keyboard slider inspects raw samples when enabled. |
| `MarketTicket` | `label`, `base`, `quote`, `price`; optional `kind: "order" \| "swap" \| "margin"`. Local estimate, with static reference rate when JavaScript is disabled. Never submits, persists or places an order. |
| `Treemap` | Area-proportional binary partition treemap with numbered regions and exact values. Opt into `mode="change"` with signed per-tile changes and optional `unitLabel` for a directional market view. |
| `Flowchart` | Directed flow steps with labeled connections. Responsive scrollable SVG and exact accessible node/edge alternative; not an interactive graph editor. |
| `OrgChart` | Hierarchical organization relationships with role details. Responsive scrollable SVG and exact accessible node/edge alternative; not an interactive graph editor. |
| `NetworkGraph` | Radial relationship graph with undirected links. Responsive scrollable SVG and exact accessible node/edge alternative; not an interactive graph editor. |
| `DependencyGraph` | Directed dependency relationships with bounded level assignment. Responsive scrollable SVG and exact accessible node/edge alternative; not an interactive graph editor. |
| `NodeDiagram` | Caller-positioned nodes and edges with bounded coordinates. Responsive scrollable SVG and exact accessible node/edge alternative; not an interactive graph editor. |
| `ArchitectureDiagram` | Layered system diagram with optional group labels. Responsive scrollable SVG and exact accessible node/edge alternative; not an interactive graph editor. |
| `Timeline` | Ordered milestone timeline with dates, details and explicit state; source order preserved. |
| `GanttChart` | Inclusive civil-date task bars on a common timeline; no scheduling or dependency editing. Tasks can pass href, dependencies, and numeric progress. |
| `DotPattern` | Dot lattice background with adjustable density. Decorative pointer-transparent CSS layer; content stays above it. |
| `GridPattern` | Fine line grid with adjustable cell spacing. Decorative pointer-transparent CSS layer; content stays above it. |
| `Scanlines` | Static horizontal scanline texture with reduced visual intensity. Decorative pointer-transparent CSS layer; content stays above it. |
| `CornerFrame` | Four independent square corner brackets with adjustable size and inset. |
| `BorderBeam` | Animated square perimeter highlight with static reduced-motion fallback. |
| `TerminalWindow` | Terminal-inspired web content frame with title, path and footer slots; not a shell emulator. |
| `AsciiLogo` | Accessible escaped monospace wordmark with optional homepage link. |
| `PixelIcon` | Crisp binary pixel glyph from caller-supplied bitmap rows; labeled or decorative. |
| `ConnectorLine` | Horizontal or vertical connecting rule with optional arrowheads and dashed line; decorative unless labeled. |

Charts accept bounded dashboard datasets, filter invalid values and provide exact data alternatives. Diagram layout is deterministic for supplied inputs; explicit coordinates are available in NodeDiagram. These are server-rendered graphics, not canvas editors or graph layout engines. Decorative primitives are pointer-transparent and BorderBeam respects reduced motion.

## Batch 15 — media, forms, marketing, navigation, commerce, finance, editorial

| Export | Contract |
|---|---|
| `Image` | Responsive image with explicit alternative text and optional caption. |
| `ImageGallery` | Responsive linked image grid with captions; links open original assets. |
| `Carousel` | Native scroll gallery with bounded, looped, vertical and thumbnail navigation. No autoplay. |
| `Lightbox` | Native modal dialog image viewer with Escape and close controls. |
| `VideoPlayer` | Native video controls, optional caption track and transcript slot; caller supplies media. |
| `AudioPlayer` | Native audio playback with transcript slot; caller supplies media. |
| `FilePreview` | File metadata and escaped plain-text preview, never executes file contents. |
| `MediaFrame` | Aspect-ratio media presentation frame with header and caption. |
| `FormField` | Label, description and error IDs; caller connects slotted control aria-describedby and aria-invalid. Set appearance to inset for an always-visible in-field label around a single directly slotted control. Flow appearance accepts `descriptionPosition="before"` to read instructions before the control (default: after). Responsive appearance stacks the label and input until the field reaches 24rem, then places the caption alongside the input. |
| `FormGroup` | Native fieldset and legend with disabled inheritance. |
| `FormError` | Error summary with optional links to invalid controls. |
| `StagedForm` | Validated text, number and select fields with an explicit diff, local apply and discard. |
| `FileUpload` | Native file picker; form encoding and server validation are caller responsibilities. |
| `Dropzone` | Native file input with drag/drop enhancement and selection status; accept is a picker hint, server must validate. |
| `Rating` | Keyboard-native numeric rating radio group. Use `presentation="star"` for decorative star glyphs and `allowClear` for an explicit empty-value option when not required. |
| `QuantityInput` | Native bounded number input with increment and decrement buttons. |
| `CurrencyInput` | Decimal currency amount input with explicit currency code; server should parse decimal amounts exactly. |
| `Autocomplete` | Native datalist by default; optional free-text list/inline enhancement with grouped, limited or fuzzy suggestions. See below. |
| `Hero` | Marketing hero with heading, supporting copy, CTA and custom slot. |
| `FeatureGrid` | Responsive numbered feature cards with links. |
| `PricingTable` | Plan comparison cards with feature lists and optional selection links. |
| `Testimonials` | Structured quotation and attribution grid; caller supplies authentic testimonials. |
| `FAQ` | Native disclosure FAQ with keyboard-accessible summaries. |
| `CTA` | Compact call-to-action section with a genuine navigation link. |
| `LogoCloud` | Partner or technology logo list with text fallbacks. |
| `Footer` | Site footer with navigation, brand and copyright. |
| `Header` | Site header with brand link, responsive wrapping navigation and actions slot. |
| `MegaMenu` | Disclosure-based grouped navigation, not an ARIA application menu. |
| `MobileNav` | Compact disclosure navigation for narrow layouts. |
| `BottomNav` | Compact bottom-oriented navigation; positioning is caller-controlled. |
| `PageNavigation` | Previous and next page navigation with relational link attributes. |
| `AnchorNav` | Inline section jump navigation with caller-defined targets. |
| `TableOfContents` | Indented table of contents with explicit depth. |
| `SkipLink` | Focus-revealed skip link; caller supplies a valid content target. |
| `BackToTop` | Native anchor jump to caller-specified top target. |
| `ActionList` | Semantic list container for slotted actions. |
| `ActionListItem` | List action link or native button; unnamed buttons require caller event handling. |
| `MenuBar` | Desktop-inspired disclosure navigation with native link semantics. |
| `ContextMenu` | Native popover context actions with keyboard-accessible explicit trigger. |
| `ProductGrid` | Responsive product catalog grid with prices and product links. |
| `CartItem` | Single cart line with quantity slot and optional form submit removal. |
| `CartSummary` | Computed cart totals and checkout navigation; illustrative amounts only, server must reprice. |
| `OrderSummary` | Order line summary with item amounts and totals; caller supplies authoritative pricing. |
| `CheckoutForm` | Native POST checkout shell; caller supplies payment provider, CSRF, pricing, terms and backend. Does not collect card data. |
| `PriceDisplay` | Formatted currency with optional previous price and billing unit. |
| `InventoryIndicator` | Textual inventory status with explicit available quantity. |
| `ProductVariants` | Native variant selection with disabled options. |
| `OrderStatus` | Ordered fulfillment status with explicit current step. |
| `DiscountCode` | Discount input and submit intent for caller-owned form and server validation. |
| `ShippingOptions` | Native shipping method radio selection with price and estimate. |
| `AddressForm` | Address fieldset with namespaced controls and browser autocomplete; caller validates jurisdiction-specific fields. |
| `Invoice` | Invoice presentation with computed line totals, due date and payment instruction slot; not accounting authority. |
| `Receipt` | Receipt presentation for caller-confirmed payments; never confirms payment itself. |
| `Statement` | Account statement with opening and closing balances and transaction history. |
| `Ledger` | Signed running-balance ledger in supplied order; not a double-entry accounting engine. |
| `TransactionList` | Compact signed transaction feed with date and status. |
| `BalanceSheet` | Balance sheet presentation with reconciliation difference; caller supplies verified balances. |
| `PaymentMethod` | Masked payment method display; only last four digits rendered. |
| `BillingDetails` | Billing contact and mailing address display; caller supplies only masked tax identifiers. |
| `SubscriptionCard` | Subscription summary with renewal date and management link. |
| `FinancialSummary` | Multiple financial KPIs with formatted currency and caller-provided changes. |
| `Article` | Long-form article shell with header, body and footer. |
| `Blockquote` | Editorial quotation with optional attribution and source link. |
| `Callout` | Static editorial callout with explicit text severity; no unsolicited live announcements. |
| `Footnote` | Addressable footnote with optional return link. |
| `AuthorCard` | Author identity and biography with optional avatar and profile link. |
| `ArticleMetadata` | Publication dates, byline, reading time and tags. |
| `ContentNavigation` | Descriptive ordered content navigation for documentation sections. |
| `Citation` | Inline linked citation using semantic cite element. |
| `CodeSnippet` | Escaped code block with clipboard action and success/failure status; no syntax highlighting dependency. |
| `Figure` | Semantic editorial figure with optional figure number. |
| `DefinitionList` | Semantic glossary list with grouped term and definition pairs. |
| `ReadingProgress` | Scroll-derived reading progress for document or target element ID; cleans up listeners on disconnect. |
| `ArticleHeader` | Editorial heading block with publication information. |
| `RelatedArticles` | Related editorial content with descriptions and dates. |
| `Changelog` | Versioned release notes grouped by date with optional change type. |

Authoritative typed props are in source and the machine-readable batch catalog. All commerce forms are presentation/native form controls; backend processing, authentication, CSRF, file validation and exact monetary arithmetic remain caller responsibilities.

## Batch 16 — application compositions, terminal graphics, telemetry, communication, administration, monitoring

| Export | Contract |
|---|---|
| `DashboardShell` | Dashboard composition with navigation, actions, main and footer slots. |
| `IDELayout` | Editor workspace with explorer, editor, terminal and inspector slots. |
| `MonitoringConsole` | Monitoring layout separating metrics, plots and incident feed. |
| `AgentWorkspace` | Agent workspace with roster, transcript, composer and tool slots. |
| `OperationsPanel` | Operational queue counters plus caller-owned task actions. |
| `AdminLayout` | Administration shell with menu, breadcrumb and resource content. |
| `WindowFrame` | Desktop-inspired titled frame with caller-owned controls; no fake minimize buttons. |
| `WindowManager` | Responsive tiled window workspace, not a draggable window manager. |
| `TaskBar` | Desktop task navigation with active resource indication. |
| `DesktopGrid` | Desktop launcher grid with accessible link labels. |
| `WorkspaceSwitcher` | Disclosure navigation between caller-defined workspaces. |
| `InspectorPanel` | Object property inspector with extensible details slot. |
| `AsciiCanvas` | Character-cell display for caller-provided rows; preserves whitespace. |
| `AsciiImage` | Converts a supplied normalized luminance matrix to ASCII; no remote image decoding. |
| `AsciiVideo` | Manually scrubbed ASCII frame sequence; playback animation deferred. |
| `AsciiNoise` | Deterministic static seeded character noise field. |
| `AsciiWave` | Static sine waveform in character cells; phase is caller-controlled. |
| `AsciiGlobe` | Static projected spherical graticule with longitude offset, not a geographic map. |
| `CharacterRain` | Static cascading character columns; animation deferred. |
| `CharacterMatrix` | Individually bordered character cells for symbolic matrix display. |
| `BrailleCanvas` | Packs binary pixels into Unicode Braille 2×4 cells. |
| `BrailleChart` | High-density dot plot using Unicode Braille and exact data disclosure. |
| `DitheredImage` | Ordered 4×4 Bayer dithering of supplied luminance matrix. |
| `PixelCanvas` | Palette-indexed SVG pixel art, distinct from fixed-size PixelIcon. |
| `PixelGrid` | Editable native checkbox pixel grid submitting selected cell indices. |
| `WireframeGraphic` | Orthographic wireframe projection of supplied 3D vertices and edges. |
| `CharacterMap` | Unicode glyph catalog with code-point labels. |
| `SignalMonitor` | Sample trace with min/max readouts and accessible sample list. |
| `Oscilloscope` | Fixed symmetric amplitude range oscilloscope grid; clipping at display bounds. |
| `RadarDisplay` | Static polar target display with bearing and distance; no tracking or sweep animation. |
| `Spectrogram` | Time-frequency intensity raster from caller-supplied bins; no FFT processing. |
| `SpectrumAnalyzer` | Frequency-bin magnitude bars from precomputed spectrum. |
| `TelemetryPanel` | Multi-metric instrument panel with explicit status and units. |
| `FrequencyDisplay` | Frequency readout with automatic Hz/kHz/MHz/GHz units. |
| `CoordinateDisplay` | Cartesian coordinate readout with optional Z coordinate and precision. |
| `SegmentDisplay` | Seven-segment numeric SVG readout with accessible exact value. |
| `SequenceViewer` | Indexed fixed-width sequence viewer for DNA, protein or symbolic sequences. |
| `DataMatrix` | Labeled rectangular matrix table with missing-cell indication. |
| `PolarPlot` | Connected polar-coordinate samples with common radial maximum. |
| `MessageComposer` | Native message composition controls with optional attachment slot and caller-owned form. |
| `ConversationList` | Conversation navigation with message preview, time and unread count. |
| `ContactList` | Contact directory rows with initials, role and presence. |
| `ThreadPanel` | Threaded discussion container with reply slot. |
| `ChannelList` | Grouped team channel navigation with unread counts. |
| `PresenceIndicator` | Presence status with square indicator and explicit text. |
| `TypingIndicator` | Caller-driven typing announcement; motion deferred. |
| `MessageActions` | Message-specific form submit intents encoded as JSON; caller validates and processes. |
| `ReactionBar` | Reaction counts and server-owned toggle intents. |
| `MentionList` | Mention directory with display names and optional profile links. |
| `ActivityFeed` | Chronological audit/activity feed with actors, actions and dates. |
| `AttachmentList` | Linked attachment list with file type and size. |
| `LoginForm` | Native POST sign-in form; caller handles CSRF, authentication, errors and rate limits. |
| `RegistrationForm` | Account registration form with native fields; caller handles consent, password rules and backend. |
| `PasswordResetForm` | Password-reset request or new-password form; server owns verification token and reset flow. |
| `VerificationForm` | Native numeric verification-code form; server validates expiry, attempts and challenge. |
| `AccountMenu` | Account disclosure menu with navigation and separate sign-out action slot. |
| `UserDirectory` | Administration user directory with role and account status. |
| `RoleBadge` | Compact role and scope marker; does not enforce authorization. |
| `PermissionMatrix` | Read-only or native checkbox permission matrix; server must enforce all changes. |
| `SessionList` | Session inventory with explicit revocation submit intent; backend authorization required. |
| `ApiKeyList` | Masked key inventory; never pass full secrets; revocation and creation remain server-owned. |
| `AuditTrail` | Audit-event table; presentation only, not tamper-evident logging. |
| `SettingsGroup` | Settings section with explanatory text, controls and actions slot. |
| `ServiceTopology` | Service dependency topology with explicit health status and connection alternative. |
| `HealthMatrix` | Service-by-check health matrix with explicit unknown states. |
| `IncidentTimeline` | Incident event chronology with severity and response details. |
| `LatencyMonitor` | Latency trace with nearest-rank percentiles and threshold line. |
| `UptimeGrid` | Discrete period availability grid; percentage excludes unknown periods, not duration-weighted SLA. |
| `EditorFrame` | Read-only editor surface with file metadata and line count. |
| `LineNumbers` | Escaped source view with visual line numbering excluded from accessibility tree. |
| `Minimap` | Read-only code minimap with caller-defined visible range. |
| `GitGraph` | Commit-parent graph from caller-supplied history; not a Git client. |
| `DebugPanel` | Debugger state presentation with stack, variables and caller control slot. |
| `BreakpointList` | Native breakpoint enablement selection; caller integrates debugger. |
| `SearchResults` | Search result list with query, result count, snippets and pagination slot. |

Typed props and usage are in the machine-readable batch catalog. Graphics consume caller-provided values or deterministic generators; animations are deferred. Authentication and administrative actions require secure caller-owned backend enforcement.

## Text motion

| Component | Component props | Content |
|---|---|---|
| `Typewriter` | text (string), active (default false), duration (default 600ms; bounded 100–5000ms) | Sequential character typing with stable text layout. Full final text remains in the accessibility tree; dispatch tui-play on the internal motion element to replay. |
| `TextScramble` | text (string), active (default false), duration (default 600ms; bounded 100–5000ms) | Deterministic character substitution resolving to the supplied text. Full final text remains in the accessibility tree; dispatch tui-play on the internal motion element to replay. |
| `CharacterReveal` | text (string), active (default false), duration (default 600ms; bounded 100–5000ms) | Staggered character opacity reveal. Full final text remains in the accessibility tree; dispatch tui-play on the internal motion element to replay. |
| `TextGlitch` | text (string), active (default false), duration (default 600ms; bounded 100–5000ms) | Brief offset text distortion without flashing. Full final text remains in the accessibility tree; dispatch tui-play on the internal motion element to replay. |
| `AnimatedCounter` | value (number), from (default 0), active (default false), duration (default 600ms; bounded 100–5000ms) | Numeric interpolation from a supplied start to a final value. Full final text remains in the accessibility tree; dispatch tui-play on the internal motion element to replay. |
| `CursorBlink` | text (string), active (default false), duration (default 600ms; bounded 100–5000ms) | Finite terminal cursor blink, opt-in. Full final text remains in the accessibility tree; dispatch tui-play on the internal motion element to replay. |
| `Reveal` | active (false), effect (fade or scan), duration (240ms, bounded 100–1000ms) | Default slot; finite CSS animation; focus and reduced motion bypass animation. |

### Optional native transitions

Meter, Progress, Tabs and Accordion accept `animated` (default false). Tabs and Accordion use a short entry fade while retaining native visibility and keyboard behavior. Meter and Progress request a fill transition where supported by the browser; native values remain correct regardless of animation support. Reduced motion and forced colors disable the effects. No additional client script or dependency is required.


## Editable DataGrid

For sizing and page limits, see the [measured performance envelope](../design/DATA-GRID-PERFORMANCE.md).

Set `columns[].editor` on editable fields. Use `{ type: 'text', required?, maxLength? }` or `{ type: 'number', required?, min?, max?, step? }` (numeric step defaults to `'any'`). Noneditable columns and the active group key stay read-only. Existing tables and server-rendered values are unchanged when no editor is declared or JavaScript is off.

The cell's Edit button opens a single editor. Enter or **Save** validates and replaces the displayed value; Escape or **Cancel** discards the input. An open edit must be resolved before re-filtering or re-sorting. Sorting keeps focus on the same row and column; when a saved value removes the row from the filter, focus returns to the search field. Text is trimmed; an optional cleared value is `null`.

The bubbling `tui-grid-before-edit` event is cancelable for synchronous caller validation. The bubbling `tui-grid-edit` event fires only for a changed, accepted value with `{ rowId, columnKey, previousValue, value }`. There is no fetch, persistence or backend write. To roll back or synchronize a caller-owned, already validated value, use `setCellValue(rowId, columnKey, value)` on the custom element (set the DataGrid `id` to target an instance). This updates the display, active sort and filter without dispatching edit events. It returns false when no eligible cell is found or an edit is open. See the [Infrastructure Console example](../../apps/docs/src/components/flagships/ServiceConfiguration.astro) for staging and apply/discard.


## Button feedback and social links

Use Button `motion="wipe"`, `"trace"` or `"stepped-wipe"` with outline appearance and a real destination or form action. The treatments decorate pointer hover and visible keyboard focus, never replace them. Stepped wipe uses two flat surfaces separated by a hard stop, not a continuous gradient. With reduced motion, state is immediate; forced colors retains native focus and border treatment. Do not use these decorations to indicate progress or success.

Button `feedback="thinking"` adds a one-shot square progress rail while
`aria-busy="true"`; `feedback="status"` uses a static busy treatment.
`outcome="success"` or `"error"` sets the initial appearance; the host may
update `data-button-outcome` after completion. Style supplements explicit
labels and a separate live status region. Keep the native submitter; use
`pending` to disable it or use `aria-disabled` with a host-side submission
guard to maintain keyboard focus. These props do not send requests.


For a social-links row, put equal-size icon-only link Buttons and decorative vertical Separators in a labeled navigation group. Provide meaningful names and real destinations. Use outline for the priority link instead of substituting a role or removing the visible focus indicator.

## Radio colors and independent fieldsets

Use a unique `name` and a useful `legend` per fieldset. `option.tone` accepts neutral, accent, success, warning, danger, info, foreground, or raised. `appearance="swatch"` shows labeled square color samples with a noncolor check, but still uses one native radio group. `option.controlSize` changes the native mark, not the layout's label target. `animated` adds short optional feedback when selecting and respects reduced motion and forced colors. Link group help and persistent server errors through `description` and `error`; clear error after the host corrects it. Submit actual choice values through the host form. Disabled selections never submit.

## Avatar account actions and profile name hints

Use `Menu appearance="portrait"` with a non-interactive decorative Avatar in its `trigger` slot. The menu label names the account, not the image. Use `align="end"` where the trigger sits near the inline end of its header. Supply real destinations; use a host-owned POST form for sign-out, with any confirmation on a real host page when appropriate. The native disclosure and its links work without JavaScript.

In a labeled avatar list, link each named Avatar to its actual profile or detail. Use `Tooltip visualOnly placement="bottom" align="start"` only when the displayed tooltip repeats the link's accessible name. This keeps one Tab stop per item and avoids a duplicated spoken description. For additional, nonessential information, continue using the default described tooltip.

## Tool and weight choices in SegmentedControl

Supply actual tool IDs, names and decorative glyphs, a native field name and the current tool as `value`. Set `appearance="filled-icon"` for icon choices and optionally `slideIndicator` for a scoped decorative underline in single-choice mode. It moves without animation under reduced motion and falls back to the static selection mark without anchor positioning. Read the element's native change event to activate tools in the host, or submit the value in a form. There are no global hotkeys.

Use `appearance="type-sample"` and option `sampleWeight` (300, 400, 500 or 700) to show the weight of each font choice without changing its accessible label. The sample uses the system font to show the weight; the caller chooses and applies the actual document font and weight. Both modes retain native radio focus, arrow keys, disabled state, reset and submission.

## Font and style controls in ButtonGroup

Use a named native Select for fonts, then direct `<label data-group-toggle>` children. Each label contains a native `input type="checkbox"` with a meaningful accessible name and a decorative glyph marked `aria-hidden="true"`. If using an icon alone, give the label a matching `title` as a pointer hint. These are ordinary form controls, not an ARIA toolbar: each is reachable with Tab, the select keeps its native keyboard behavior, and Space toggles checkboxes. Provide defaults from the edited record, a real host form action, and stable field values. Treat omitted checkbox values as false. Apply styles from the host state or use scoped `:has()` rules for live visual updates; the group itself does not change content or persist it.

## Nested composer groups

Set ButtonGroup `layout="cluster"` for distinct nested control groups without a second shared outline. Add `data-group-fill` to the nested group that should grow and wrap. Put your labeled, named, full-width text control in InputGroup and attach a native named file control through a separate labeled disclosure.

For an alternate audio draft, set InputGroup `alternateDraft` and add a labeled, named audio file input in the `alternate` slot and a hidden `type="button"` with `data-input-mode` and a stable accessible name in the `after` slot. On enhancement the switch exposes `aria-pressed` and disables the inactive controls for validation and submission. Draft values survive a mode change; native reset clears values and returns to text. Without JavaScript both drafts are available and the switch is hidden. This is a file choice, not a recorder or an upload. Use a real host multipart form to save the draft and validate allowed types, sizes, and conflicting modes server-side.

## CommandPalette keyboard behavior

The palette takes caller-supplied links. Commands can include a visible `description`, searchable `keywords`, a display-only `shortcut` hint, or `disabled`. A query matches when each space-separated term occurs in the label, description, keywords or hint. Arrow keys move among available results, Enter activates a result (or the first result from search), and Escape closes the modal and returns to the opener. A same-page link can target a focusable element with an ID; for example, `TerminalOutput` accepts `filterId` on its optional search field.

Set `hotkey` on **one visible palette per page** to register Ctrl+K / Command+K. It does not claim keys in native or ARIA text editing controls, IME composition, open dialogs, or events already claimed by another control. The trigger remains available if a browser reserves the chord. Commands take actual caller-supplied links, not shell commands or callbacks. Send users to the host workflow or confirmation page. Use an optional decorative text `marker` for grouped workflow rows.

Set `scopedShortcuts` to opt in to per-command navigation. Use a unique single ASCII letter in `binding`, which is shown and exposed as Alt+Shift+letter. A shortcut only runs while a visible, enabled result in that palette has focus. It does not intercept search typing, other palettes or filtered-out results. Duplicate bindings are not registered. Plain `shortcut` values remain display-only. Links still work with Tab and Enter, including the no-JavaScript fallback.

For the filter-and-sort dialog set `filters`. Categories come from each link's `group`; `All` also includes ungrouped links. Supply `sortOptions: {key,label}[]` and per-command `ranks: Record<string,number>`. Higher finite ranks sort first, equal ranks keep caller order, and missing ranks sort last. For example, use Unix timestamps for Newest or Recently Updated and an actual usage metric for Most Popular. Sorts without ranked data are hidden; Recommended always uses caller order. Category and sorting work independently with text search. They stay selected on reopen while search text clears. Native radio keys are unchanged and the unfiltered links remain available without JavaScript.

## StagedForm

Use `StagedForm` to collect named text, number and select fields and review an explicit before/after diff before changing the local baseline. Supply a label, a unique optional instance `id`, and fields with unique nonempty names. Set initial values with `value`; each field can have `required` and `description`. Text supports `maxLength`; number supports `min`, `max` and `step`; select takes `options: { value, label }[]` with nonempty option values.

Native constraints are checked before review. Values are trimmed text, finite numbers, option values or `null` for an empty field. Use the bubbling `tui-staged-form-validate` event's `detail.setError(name, message)` for synchronous cross-field rules. Invalid controls expose associated error text and the first invalid control gets focus. Only changed fields appear in review; Escape and **Keep editing** preserve the draft. **Discard changes** restores the last applied baseline.

The bubbling, cancelable `tui-staged-form-before-apply` event can veto a proposal without closing review. If accepted, `tui-staged-form-apply` reports immutable `detail.values` and `detail.changes` with `name`, `previousValue` and `value`. The component applies in memory only. It does not send, persist, or authorize changes, and callers must still validate any data on their server. See the [Worker queue example](../../apps/docs/src/components/flagships/WorkerPolicy.astro).

## Catalog gap additions

| Component | API |
| --- | --- |
| `ButtonGroup` | Required label; horizontal or vertical orientation. Pass direct buttons or links; each retains native focus. `popupAlign="group-start"` anchors an adjacent Menu or Popover to the group. |
| `ToastStack` | Dispatch tui-toast on the stack root with detail { message, heading?, tone? }. Notices dismiss explicitly; the application owns outcomes. |
| `InputGroup` | The default slot is the named field; before and after slots accept addons. Give interactive children their own accessible names. |
| `PhoneInput` | Native telephone autofill. When supplied, the callingCode select submits its own named value. No inference by default. Opt in with caller-supplied grouping rules, format or initialValueFormat, showFormats, and formatError; optional formatLabels localizes readout captions. |
| `EmojiPicker` | Native select by default; searchable opts into ComboBox. Options take Unicode value, accessible label, optional keywords and disabled. |
| `Questionnaire` | Questions support text, single choice and multiple choice. JavaScript enables step navigation; without JavaScript the entire form is usable. Use layout="all" for one page with native validation and no step controls. |
| `PreviewCard` | Use the label and default slot. Keyboard and touch use the native summary; Escape dismisses a preview and restores focus when appropriate. |
| `MessageScroller` | Required label; rows sizes the viewport. follow defaults true; live adds an opt-in log role. History loading remains caller-owned. |

## ReUI and Hamur additions

| Component | API |
| --- | --- |
| `Cascader` | Select a leaf through native selectors for each level. Submits a stable leaf value; full-path select works without JavaScript. Use unique sibling labels and leaf values. |
| `FilterPanel` | Named GET filter fields for search, numbers, text, dates, checkboxes, and single or multiple selection. Caller reads query parameters. Use layout="disclosure" to collapse filters behind a native summary. initiallyOpen starts it open. |
| `ReorderList` | Reorder a list with drag or native Up/Down buttons. Repeated form values follow the DOM order; tui-reorder emits the current IDs. |
| `KanbanBoard` | Caller-owned lanes and cards. Drag or use each card’s native selector; tui-card-move emits the latest card and lane. No persistence. Use readOnly for a status snapshot with no move controls, drag handles, or submitted lane values. |
| `IconTile` | Square semantic glyph tile. Use a glyph or SVG slot; provide a meaningful label unless decorative. |
| `PaletteField` | Named native radio palette of labeled six-digit hex colors; visible labels keep color from being the only cue. |
| `Clipboard` | Accessible copy control for plain text. Copy needs the Clipboard API and an explicit gesture; the value remains selectable. Use layout="inline" to put the value and Copy action on one row, or layout="field" for a labeled read-only text input beside Copy. `layout="paired"` connects Copy and Paste around an editable field with optional `name`; paste requires browser permission. `layout="icon"` shows a success glyph after a real clipboard write and exposes a selectable value if unavailable. |
| `PeriodField` | Native date, time, date-time, week, month, or year field. An optional end field submits a distinct value. The caller validates range order. |
| `PeriodCalendar` | Month, ISO week, or year selector using a named native radio grid; optional end select submits separately. Caller validates range order. |
| `ScheduleBoard` | Compose canonical day, week, month, or agenda views. View links, event routing, and calendar state belong to the host. |
| `Timer` | Elapsed or countdown clock. Starts on explicit activation; pause and reset supported. Countdown completion emits tui-timer-end. Set `mode="clock"` for time of day with `timezone`, `showSeconds`, `showDate`, and `hour12`. The wall clock pauses updates in hidden tabs and shows an explicit no-script fallback. |
| `Tour` | Non-modal guided sequence with step controls and optional links. All steps remain readable when JavaScript is disabled. |
| `GridList` | Responsive list of titled items with optional links and detail. Uses native list semantics instead of app-grid keyboard behavior. Use layout="rows" for one compact list with shared horizontal seams. Optional selection mode single or multiple adds native radios or checkboxes for rows with distinct item values; form state remains native. |
| `MeterGroup` | A labeled group of canonical Meter or Progress elements. Each reading has its own accessible label. |
| `RatingDisplay` | Show a clamped numeric rating with an explicit text value and decorative terminal marks. Use Rating for form input. |
| `EditableField` | No-script inline edit disclosure. Native form submits a named field to the caller’s action; caller owns save and errors. |
| `MentionInput` | Insert a caller-supplied mention at the caret or replace a partially typed handle. Form remains a normal textarea. |
| `SignaturePad` | Type a name or draw with a pointer. Drawing data is a bounded stroke-coordinate payload, not identity verification. It stays local until form submission. |
| `ImageCropper` | Preview a crop with keyboard-accessible percentage fields. Caller applies the crop and validates submitted coordinates. |
| `ImageCompare` | Two accessible images with an enhanced native range reveal, horizontal or vertical; before and after each require a src and alt and may have a label. Without scripts both full images remain readable. |
| `QrCode` | Render an externally encoded binary QR matrix with a four-module quiet zone and text fallback. No encoding, redirects, or tracking. |
| `Marquee` | Optional scrolling text strip. Motion is opt-in, reduced-motion is honored, and Pause shows the full static list. |
| `TagGroup` | Render labeled tags. Provide removeName only when a real form needs to receive the requested removal. |
| `ScrollSpy` | Token-styled AnchorNav that tracks same-page sections and sets aria-current=location. Links work without scripts. |
| `ColorSwatch` | Displays a labeled six-digit hex color; decorative is available when accompanying text already conveys the value. |


### Autocomplete

`name` and `label` identify a normal text field. Use `inputId` for a specific control ID, plus `value`, `required`, `placeholder` or `emptyText` as needed. Pass `options` as strings or `{ value, description? }`; pass `groups` as `{ label, options }` arrays. The form submits the actual text, including values not in the suggestions. Use ComboBox when the user must choose from a controlled inventory instead.

- `mode="native"` (default) uses a browser datalist. `mode="list"` adds a keyboard-operable list, and `mode="inline"` also offers a selected suffix while typing. Without scripts both enhanced modes fall back to the datalist and ordinary free-text submission.
- `autoHighlight` marks the first match without changing the typed value. Enter accepts the active option; Escape closes the list without accepting it. Inline mode also accepts a completion with the forward arrow; blur and unaccepted form submission keep the typed text.
- `limit` caps the displayed matches and reports how many are omitted. `match="fuzzy"` searches titles and descriptions, ignores case and accents and matches ordered abbreviations; descriptions stay display-only. No request is made for suggestions.



Set asyncOptions to enable a caller-driven list lookup. Listen for
tui-autocomplete-query and call event.detail.respondWith(promise)
synchronously; resolve to an array of value/description objects. Pass
event.detail.signal to your request and read event.detail.query. Canceled
or stale results never replace the current list. The package makes no
network request of its own. Optional native options and the named free-text
field remain available without JavaScript. asyncOptions can configure
minLength, debounce, pendingText and errorText.

For a large flat caller-owned option list, enable virtualize. The browser
mounts only the visible rows, a short buffer, and the active option when
needed. Search still filters the full source. The input keeps text focus and
retains up to 24 native fallback suggestions without JavaScript. This mode is not
combined with grouped, inline or asynchronous suggestions.

### RangeCalendar daily details

Pass `dayDetails` as ISO-date keys mapped to `{ text, label? }`. For a rate, use the formatted display amount for `text` and the spoken currency and unit for `label` (for example, `{ text: '$120', label: '120 US dollars per day' }`). Details are display-only; they do not affect availability, permitted endpoints, or what the native date fields submit. Treat rates and availability as host data and verify them again on the server. `interactiveNavigation` with `caption="dropdown"` adds bounded month and year selectors while preserving the chosen dates.


### Calendar appointment dialog

`<Calendar mode="compact" presentation="dialog" date="2026-12-01" name="appointment" form="booking" />` pairs a named native date field with a modal date grid. Render it **outside** the host's form and pass that form element's ID, so the modal's draft form stays separate. Optional `value`, `min`, `max` and `required` constrain the native field; use `title`, `label` and `description` for the host's appointment language. Confirm copies the draft to the native field and emits input/change events without submitting the host form. Cancel or Escape discards the draft, and Clear lets the user choose a different date. Without scripting the native field still works.


### Calendar Persian Solar Hijri

`<Calendar mode="compact" calendarSystem="persian" date="2025-06-12" name="visit" />` renders a Saturday-first, RTL Persian Solar Hijri grid. This is Jalali, not the lunar Hijri calendar. Pass Gregorian ISO day keys for `date`, `value`, `min`, `max`, and `today`. The one labeled native date field owns the submitted value and supports `form` and `required`; it still works without script or Persian calendar support. Arrow keys follow RTL visual direction, Page Up or Page Down changes Solar Hijri month, and Enter or Space picks the focused day. Out-of-month dates are muted, read-only context; set `showOutsideDays={false}` to hide them.


### Marker

Use `<Marker>Index refreshed</Marker>` for a compact activity note, `appearance="separator"` to mark a section in a sequence, or `appearance="border"` for a framed row. Supply a decorative, noninteractive `icon` slot; use `layout="stacked"` to place it above the text. For user actions, `as="a"` requires a real `href`, and `as="button"` supports native form attributes and defaults to `type="button"`. Only static markers accept `announce`, which exposes a polite status when the host updates the actual text. Optional `emphasis="sweep"` is a brief decorative highlight without motion under reduced-motion or forced-colors settings.

### Carousel

Import `Carousel` from `@questicles/questui`.
Pass `items: {src, alt, caption?, thumbnail?}[]` and a descriptive `label`.
The default horizontal layout shows a glimpse of the next slide. Use `perView={1}`
for full-width slides or `perView={2}` for adjacent pairs. The vertical track
always shows one slide at a time. `loop` wraps the arrow controls and native
scroll position with at least three single-view slides. `navigation="thumbnails"`
in single-view mode uses bounded direct selection instead. Omit controls with
`navigation="none"`; all images and captions remain natively scrollable without
script. Nothing advances on its own.

This uses the [APG carousel pattern](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
without rotation. Tab reaches the named scroll area and navigation controls; native
arrow keys scroll the track while focused, and Enter or Space activate controls
without moving focus away. A polite status announces the settled position.
Localize the controls and status via `previousLabel`, `nextLabel`, `slidesLabel`,
`thumbnailsLabel`, `emptyLabel`, and `positionLabel(first, last, total)` (one-based).

### Switch theme controls

`Switch` normally renders a named native checkbox with an accessible switch
role. Its `checked`, `disabled`, `name`, and `value` behave like a checkbox.
To control a real palette, set `themeTarget` to the ID of a caller-owned
element with `data-tui-theme`. Paint that element with a theme-backed
surface, such as `bg-terminal-panel`. The switch defaults to
`tokyo-night-light` and `tokyo-night-dark`; override these with `dayTheme`
and `nightTheme`. Use `themeStyle="celestial"` or `themeStyle="stretch"`
for optional motion, or `themeStyle="icons"` for labeled direct Light/Dark
buttons. Localize with `label`, `dayLabel`, `nightLabel`, `onLabel`, and `offLabel`.

```astro
<section id="workbench" data-tui-theme="tokyo-night-light" class="bg-terminal-panel">
  <Switch themeTarget="workbench" themeStyle="icons" label="Dark mode for the workbench" />
</section>
```

The target palette initializes the switch. A host can subsequently change its
`data-tui-theme` to either configured value and connected switches follow it.
For switches owned by a form, render `checked` consistently with the default
palette so native reset returns to the same mode. The component does not
store or alter a site-wide preference on its own; the host owns persistence
and system/default controls. Without JavaScript the palette stays as rendered
by the host; ordinary non-theme switches still work and submit natively.

### ComboBox popup and rich options

Import `ComboBox` from `@questicles/questui`. Use
`placement="popup"` to show the committed option on a trigger and place a
separate search field inside a native nonmodal popover. Type to filter,
navigate with Up/Down, commit with Enter or a click, or press Escape to return
to the trigger without choosing. Closing without choosing retains the last
committed value. The named native select remains available without JavaScript
or where the popover API is unavailable. Render `value` for the initial
choice; form reset restores it.

For inline or popup search, `optionLayout="details"` displays searchable
`description` below each label. `optionLayout="portrait"` also renders a
decorative `image` with an `initials` fallback. Use unique stable `value`
strings for actual records. Labels and descriptions stay readable; portraits
cannot replace text names.

### Searchable MultiSelect

Use `MultiSelect searchable` to filter an independently selectable set of
caller-owned options. Supply `name`, `label`, options with unique stable
`value` strings, and optional initial `values`. Selection remains intact
when a filter hides an option. `optionIndicator="box"` gives list rows
checkbox-shaped indicators; the list uses `aria-selected` with no nested
checkbox controls. Each selected value has its own real remove button.

While the input is focused, Up/Down navigates results and Enter toggles the
active value. Space and Home/End edit the query. Escape dismisses the results,
Tab moves on, and form reset restores initial selections. Read the native
repeated values with `FormData.getAll(name)`. Without JavaScript the field
stays a named native multiple select. As with all form inputs, validate
submitted IDs on the server.


For caller workflows that accept new labels, add `creatable` to
`MultiSelect searchable`. An unmatched nonempty query offers a Create option;
choosing it or pressing Enter opens a native confirmation dialog. Cancel or
Escape leaves the selection unchanged. An existing exact label reuses its
stable option value. A new confirmed label adds a selected option to the named
native select. Its submitted value is the trimmed text, optionally preceded
by `createdValuePrefix` (for example, `"new:"`), with collisions rejected.
The host must validate new text and separately decide whether to persist it.
Form reset removes locally added options. Without JavaScript, the native
multiple select still works for existing options; creation requires script.
Use `createLabels` to localize the dialog labels and conflict message.


### ToastStack actions and promises

Use `ToastStack` for persistent supplemental notices. Set `alignment="end"`
for a compact end-aligned lane or `appearance="tinted"` to tint notice
surfaces. Use the visible message to explain state without relying on color.
Notices are inline, never steal focus when they arrive, and do not expire
automatically. Keep important outcomes and actions available elsewhere.

Dispatch `tui-toast` on the stack element with
`{message, heading?, tone?, action?}`. Optional `action: {label, run,
dismissOnResolve?}` calls a host function only on actual activation. The
stack does not interpret a successful callback as a domain-specific outcome.
If it throws or rejects, the notice stays visible and emits
`tui-toast-action-error` with `detail.error`; the host decides what to show.

For a real pending operation dispatch `tui-toast-task` with
`{task, pending, success, error}`. `task` is the caller’s already-started
promise. Messages can be strings or notice objects; `success` and `error`
may also map the resolved value or rejection to a notice. A single notice
updates on settlement. Dismissing it does not cancel the operation or cause
it to reappear later. Slotted initial notices remain readable without script.


`Typewriter` accepts `caret` for a nonblinking decorative bar. Its `text`
remains the accessible text before, during and after motion. Use `active` to
run on mount or the existing `tui-play` event on the component's motion
element for an explicit replay; use a semantic Heading when it is a title.

PhoneInput accepts optional rule metadata on each callingCode option: groups
(local digit counts), optional trunk (national dialing prefix), and optional
leading (allowed first national digits). Choose national or international
format for complete values on blur or submit, or use initialValueFormat to
affect only the initial render. The phone input and dialing code preserve
their individual native names. An explicit supported international prefix
selects its matching region when the value is committed. Lightweight checks do not verify service,
allocation, or ownership; validate and canonicalize again on the host server.

Navigation can render optional sections of named links with descriptions and
retain standalone items. Mark a link current using the real current route.
Sections use native details disclosures; on narrow screens they stay in the
normal layout. The enhanced keyboard behavior closes the open panel on Escape
without intercepting normal Tab navigation.

For host-controlled toggles, Button pressedStyle="signal" adds a square
pressed rail with one short motion where allowed. The caller owns
aria-pressed, the actual action, stable control names and any counts.
