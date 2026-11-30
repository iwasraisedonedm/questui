# Component Interaction Matrix

This matrix records the interaction contract currently implemented by each public export. It distinguishes browser-native behavior from behavior supplied by the package. Aliases share one implementation and are listed together. Its review notes distinguish automated/browser evidence from behavior that still needs assistive-technology or broader browser coverage.

## Actions and Status

| Export | Role and behavior | Keyboard and focus | State and review notes |
|---|---|---|---|
| `Button` | Renders a native `<button>` or an `<a>` when `href` is supplied. | Native Space/Enter for buttons; Enter for links; visible focus outline. | Native disabled state applies to buttons. Review disabled-link expectations and variant contrast. |
| `ActionButton` | Native button with optional icon and printed `hotkey` hint. | Native button keys and visible focus outline. | `hotkey` is a displayed hint; it does not register a shortcut. Review hint wording and disabled rendering. |
| `ActionBar` | Labeled navigation landmark grouping actions. | Child links/buttons use native keyboard behavior; no toolbar arrow-key model. | Verify the landmark name and focus order when consumers supply custom content. |
| `Badge` | Static status/category text. | Not focusable by default. | Tone is presentational; status meaning must also be text. |
| `Alert` | Static `status` or assertive `alert` region selected by tone. | Not focusable by default. | Verify announcements and that multiple alerts do not produce noisy updates. |
| `Message` | Static message with author/time context. | Not focusable by default. | Verify reading order and whether metadata is announced usefully. |
| `Progress` | Native `<progress>` with a label. | Native element behavior; not a tab stop. | Determinate or indeterminate according to `value`; verify value changes are announced by the consuming application. |
| `Loader` | Labeled status region; bar variant contains native progress. | Not a tab stop. | Verify text alternatives, status announcement frequency, and reduced motion for animated blocks. |
| `Spinner` | Labeled status region with a decorative glyph/spinner. | Not a tab stop. | Glyph is hidden from assistive technology; motion stops under reduced-motion preference. |

## Forms

| Export | Role and behavior | Keyboard and focus | State and review notes |
|---|---|---|---|
| `Input` | Native input with forwarded native attributes. | Native input editing and focus behavior; visible focus outline. | Native required, disabled, validation, and form-value behavior. Review invalid border contrast and error messaging supplied by consumers. |
| `Textarea` | Native resizable textarea. | Native editing and focus behavior; visible focus outline. | Native required, disabled, validation, and form-value behavior. |
| `Select` | Native select with optional visible label. | Native platform selection keys and focus behavior. | Native options, disabled options, and form submission. |
| `Checkbox` | Native checkbox with a label. | Native Space toggle and focus behavior. | Native checked/disabled/form-value behavior; verify rich slot labeling. |
| `Radio` | Native radio group rendered from option data. | Native arrow-key selection within a named group. | Native required/disabled/value behavior; verify fieldset legend and horizontal layout do not change the keyboard model. |
| `Toggle`, `Switch` | One native checkbox implementation with switch semantics. | Native Space toggle and visible focus treatment on the track. | Native checked/disabled/form-value behavior; labels are required. |
| `Slider`, `Range` | One native range input implementation with a synchronized `<output>`. | Native range keys and focus behavior. | Native min/max/step/value behavior; the output follows input and refreshes after reset of its owning form, including external form association. Review pointer, keyboard, and reset states. |
| `ComboBox` | Custom editable combobox with listbox options and a hidden submitted value. | Arrow Up/Down moves between enabled options; Home/End selects an enabled endpoint; Enter commits; Escape restores the last committed value and closes; Tab and outside click close; focus stays in the input. | Filters labels and descriptions; disabled options remain visible but are excluded from active/selection; empty results are visible and announced; invalid uncommitted text sets native custom validity; form reset restores the initial value. Browser tests cover empty, disabled, selection, Escape, Tab, and reset cases. |
| `DatePicker` | Native date input plus an optional calendar dialog whose grid uses row and cell semantics. | Trigger opens and focuses the selected/current-month date; arrow keys move by day/week while respecting bounds; Home/End move to the first/last enabled date in the current week row; Escape closes and returns focus; month buttons are disabled at bounds. | Native date value/min/max/required/disabled; selecting a day dispatches input/change and returns focus. An impossible min/max range is announced with no selectable dates. Form reset refreshes and closes the calendar. Browser tests cover inclusive bounds, keyboard edges, impossible ranges, and reset. |

## Layout, Navigation, and Content

| Export | Role and behavior | Keyboard and focus | State and review notes |
|---|---|---|---|
| `Box` | Generic framed `<div>` with square, rounded, double, and sheared visual variants. | No interaction or focus behavior by default. | Content and interactive descendants remain consumer-owned. |
| `Card`, `CardDouble` | Static section-like content surfaces with optional headings. | No interaction or focus behavior by default. | Verify heading hierarchy when titles are included and composition when nested. |
| `Grid` | CSS grid container; numeric or auto-fit columns and configurable gaps. | No interaction or focus behavior by default. | DOM order remains reading/focus order; verify narrow reflow does not create visual/reading-order mismatch. |
| `GridItem` | Grid child with optional column span. | No interaction or focus behavior by default. | Preserve document order; validate span use in responsive layouts. |
| `Divider` | Decorative glyph divider with optional label; exposes separator semantics. | Not focusable. | Verify vertical orientation and decorative glyph are hidden from assistive technology. |
| `Separator` | Native horizontal rule or labeled separator. | Not focusable. | Verify horizontal semantic orientation and label behavior. |
| `Accordion` | Native `<details>` disclosure, optionally grouped by native `name`. | Native summary Enter/Space toggling and visible focus ring. | Native `open` state; verify grouped exclusivity and accessible summary names. |
| `Tabs` | Tablist, tab buttons, and associated tab panels with single selection. | Arrow Left/Right and Home/End move and activate enabled tabs; roving tab stop. | First enabled tab is selected initially. When all tabs are disabled, no tab is marked selected and the first panel remains visible. Browser tests cover both states and keyboard activation. |
| `SidebarLayout` | Aside and main-content layout slots. | Consumer controls use their native keyboard behavior. | Verify landmark labels and visual reflow preserve DOM order. |
| `Navigation` | Labeled navigation landmark with links and optional current-page state. | Native link keyboard behavior and visible focus. | `aria-current="page"` marks the current link. |
| `Menu` | Native `<details>` disclosure containing links and non-interactive disabled item text. | Native summary Enter/Space and visible focus ring; enabled links use native Enter behavior; Escape closes and returns focus to the summary. | Disabled entries no longer contain a link; verify with pointer and keyboard review. |
| `BreadCrumbs` | Labeled breadcrumb navigation with ordered list and current-page item. | Native link keyboard behavior and visible focus. | Current page is text with `aria-current="page"`; verify empty/single-item data and accessible separator treatment. |
| `View` | Fixed character-cell viewport with overflow scrolling. | Focusable by default with a visible focus ring; native scrolling keys apply. Consumers can override `tabindex`. | Browser test confirms an overflowing view accepts keyboard focus and scrolls horizontally. |
| `TypographyBlock` | Semantic long-form content wrapper. | Links and embedded controls retain native keyboard behavior. | Headings, paragraphs, lists, code, and blockquotes remain consumer-provided native elements. |
| `Code` | Inline `<code>`, or semantic `<kbd>` when `kbd` is enabled. | Not focusable by default. | Representation only; does not bind keyboard shortcuts. |
| `CodeBlock` | Preformatted code; optional copy button. | Copy button is a native button with visible keyboard focus; clicks on its visible label or child content invoke the action. | Clipboard success/failure updates an adjacent polite status region; the visible button label changes temporarily. Browser checks cover granted and denied clipboard access. |
| `Heading`, `Text`, `Label`, `Mark`, `Pre` | Semantic content elements and styling primitives. | No focus behavior unless consumer content includes interactive elements. | Preserve heading level, label association, marked text, and preformatted whitespace semantics. |
| `Avatar` | Static initials/image identity marker; optional link. | Native link behavior and visible focus when `href` is supplied. | Image `alt` names a linked image; a linked initials fallback is named by the visible initials. An axe label-in-name finding was corrected and is covered across all themes. |

## Overlays and Data Display

| Export | Role and behavior | Keyboard and focus | State and review notes |
|---|---|---|---|
| `Dialog` | Native modal `<dialog>` opened by a native trigger button. | Trigger/close button have visible focus rings; browser provides modal focus containment and Escape behavior; close form uses native dialog submission. | Backdrop click closes when the pointer lands outside the dialog box and returns focus. Browser checks confirm Escape, backdrop dismissal, and a fixed title while the body scrolls. |
| `Drawer` | Native modal `<dialog>` styled as a left/right/bottom panel. | Trigger/close button have visible focus rings; same native modal keyboard and focus behavior as `Dialog`. | Browser checks cover all placements, title/body scroll separation, native close, and focus return. Backdrop dismissal shares the dialog implementation. |
| `Popover` | Native `<details>` disclosure with a positioned content region. | Native summary Enter/Space with visible focus ring; content controls remain in document tab order; Escape closes and returns focus to the summary. | Outside pointer input closes without moving focus away from the clicked destination. Both dismissal paths are browser-checked. |
| `Tooltip` | Focusable trigger wrapper with an associated tooltip description. | Plain text trigger can receive keyboard focus; for interactive descendants the wrapper is removed from sequential focus and the description is associated to those controls. | CSS reveals on hover/focus-within; reduced motion removes transition. Touch activation and interactive child focus were checked in Chromium. |
| `Table` | Semantic table with optional caption and compact styling. | Native reading/navigation behavior from browser and assistive technology. | No custom grid keyboard model; verify caption, headers, and narrow-screen access. |
| `TreeView` | Tree/treeitem roles over nested details and lists. | Arrow Up/Down, Home/End, Right expand/enter, Left collapse/parent; roving focus with visible focus ring. | Disclosure updates preserve the focused visible item as the roving tab stop. Browser checks cover expand, child entry, parent return, collapse, and focus retention. |

## Audit Priorities and Evidence

The matrix is source-derived; completed browser checks below supplement it. The accessibility audit is recorded in [`../design/ACCESSIBILITY-AUDIT.md`](../design/ACCESSIBILITY-AUDIT.md). Remaining limitations include Chromium-only automated checks and the absence of assistive-technology testing; no component contract is silently waived.

1. Disabled `Menu` entries were confirmed non-links; Escape closes and returns focus.
2. `Tabs` was checked with first-disabled, first-enabled, and all-disabled states.
3. Tooltip touch focus and interactive descendants were checked; redundant wrapper focus was removed.
4. `Dialog`, all `Drawer` placements, `Popover`, and `DatePicker` dismissal/focus behavior were checked; modal title rows remain visible during body scrolling.
5. `ComboBox`, `DatePicker`, `Slider`/`Range`, `TreeView`, and `View` have success and boundary coverage for selection, bounds, disabled states, empty results, reset, focus, and overflow.
6. `Alert`, `Loader`, `Progress`, and clipboard feedback expose named status/progress semantics; clipboard success and rejection states were checked.
7. Axe WCAG 2.2 AA checks, focus-ring checks, token availability, and 24 CSS pixel target checks pass in all nine themes. Reduced-motion checks cover spinner, block loader, tooltip transition, and drawer motion.

This matrix is the Phase 3 inventory for the production-readiness OpenSpec change. Update it when public keyboard or state behavior changes, and keep API guidance synchronized with the implemented contract.

## Developer and AI batch (runtime evidence pending)

Static data components preserve document order; Log is keyboard-scrollable. JsonView, ToolCall and ThinkingBlock use native details/summary. KeyboardShortcuts displays hints only. ChatMessage/ChatThread and TokenUsage render caller-owned state without network or model access.

## Structural batch 03 (source-derived, browser evidence pending)

| Export | Semantics and interaction |
|---|---|
| `FieldsetFrame` | Native fieldset/legend; disabled descendants use native form behavior. |
| `SectionFrame` | Native section with configurable heading level; child actions remain native. |
| `PanelGroup`, `CharacterGrid` | Static layout with source-order reading and focus. |
| `CrosshairDivider` | Decorative glyph hidden from assistive technology; optional text is readable. |
| `ResizablePane` | Native range input with keyboard and pointer sizing; output reflects percentage; control hidden when panels stack. |

## Batch 05 layout primitives

Static layouts preserve DOM order; Spacer is decorative, ScrollView is a named native focusable scroll region. No new client script.

## Batch 06 typography

All eight exports are static. KeyChord uses native kbd; AsciiArt has an accessible image description; PromptLine never executes commands; TruncatedText retains complete text in the DOM. No shortcut handlers or extra tab stops.

## Batch 07 advanced inputs

All fields use native editing, focus, form submission and constraint validation. PasswordInput has a native toggle button with explicit pressed state; PathInput uses native datalist; OTPInput remains a single text field to support paste and autofill. MaskedInput does not intercept or transform typing.

## Batch 08 selection controls

CheckboxGroup and SegmentedControl use native grouped inputs; MultiSelect uses native multiple select; TreeSelect uses native radio navigation with path names; ColorPicker uses the platform chooser. TagInput supports Enter/Add, removal and reset; TransferList uses native multi-select navigation, explicit transfer buttons and form reset. No custom global shortcuts.

## Batch 09 navigation

CommandPalette uses native dialog focus containment, token filtering, arrow movement, Enter from search, and Escape with opener focus return. Its opt-in Ctrl+K or Command+K chord leaves editing fields and open dialogs alone. ShortcutMenu uses native disclosure and scoped Escape. Pagination, Stepper, Sidebar, NavigationRail and History preserve ordinary link behavior and DOM order. Application owns routing and state.

## Batch 10 feedback and status

Banner, MultiProgress, ProgressCircle, Skeleton, StatusMessage and ActivityIndicator render supplied state. Toast dismisses with a cancelable event; NotificationCenter uses native disclosure, local read state and bubbling read events. Motion is optional/reduced-motion-aware; no global queue or server persistence.

## Batch 11 data visualization

Static server-rendered charts, native meter and accessible exact data tables/legends. Native disclosure exposes tabular data without custom keyboard handling. No live fetching, animation or chart runtime.

## Batch 12A

DirectoryTree uses native disclosure, FileExplorer uses links, CommandHistory uses a scoped filter and clipboard action, TerminalOutput has keyboard-scrollable text. All other components render supplied data without privileged access.

## Batch 12B/C

ToolApproval dispatches a cancelable intent event and disables repeat decisions; model and prompt controls use native form semantics. StreamingText reflects application state, not a transport. DataGrid/SortableTable/FilterableTable use native table semantics, explicit sort buttons and scoped search. DataGrid also offers optional text and number editors with a single open edit, cancelable validation, and a distinct local edit event. VirtualList windows fixed-height noninteractive rows; full HTML remains initial fallback. DataInspector uses disclosure and bounded recursion. Remaining components render supplied snapshots.

## Batch 13

Calendar, MonthView, WeekView, DayView and Agenda render supplied civil dates and navigable links. DateRangePicker and TimeRangePicker use native controls with scoped cross-field validation. Cards and layouts use native semantics, slots and CSS. Toolbar uses normal tab order, not ARIA toolbar roving focus.

## Batch 14

Charts and diagrams are SSR SVG/CSS with native disclosure data alternatives and keyboard-scrollable diagram regions. No chart pointer-only interaction is required. Decorative layers have no pointer interaction. BorderBeam uses CSS motion with a reduced-motion fallback.

## Batch 15 interaction contracts

Native links, form controls, details/summary, scroll snap, dialog and popover are primary. Dropzone and QuantityInput dispatch native control changes; CodeSnippet reports clipboard result; ReadingProgress detaches listeners. Server actions and payment processing are caller-owned. No autoplay. Verify keyboard navigation, focus, modal dismissal, form submission and responsive overflow in runtime gates.

## Batch 16 interaction contracts

Native navigation, disclosure, form controls and submit intents. AsciiVideo uses a native range input with scoped custom element frame scrubbing; PixelGrid uses native checkboxes. Static instrumentation includes readable numeric data. Caller owns authentication, authorization, service health, message processing, and debugger state. No continuous animation introduced.

## Text motion

- Typewriter: static SSR content by default; explicit replay, reduced motion, disconnect cleanup and final text restoration. Browser tests pending.
- TextScramble: static SSR content by default; explicit replay, reduced motion, disconnect cleanup and final text restoration. Browser tests pending.
- CharacterReveal: static SSR content by default; explicit replay, reduced motion, disconnect cleanup and final text restoration. Browser tests pending.
- TextGlitch: static SSR content by default; explicit replay, reduced motion, disconnect cleanup and final text restoration. Browser tests pending.
- AnimatedCounter: static SSR content by default; explicit replay, reduced motion, disconnect cleanup and final text restoration. Browser tests pending.
- CursorBlink: static SSR content by default; explicit replay, reduced motion, disconnect cleanup and final text restoration. Browser tests pending.
- Reveal: static SSR by default; opt-in finite CSS effect, bypass on focus, reduced motion and forced colors. Runtime checks pending.


## Reference catalog additions

| Interface | Keyboard and state |
| --- | --- |
| `ButtonGroup`, `InputGroup`, `PhoneInput` | Native Tab order and form behavior; input addons have their own names. Phone mode optionally submits two distinct values. |
| `EmojiPicker` | Native select by default; searchable mode uses the existing ComboBox bindings. |
| `Dialog variant="alert"` | Initial focus on Cancel. Escape cancels; no click-through backdrop dismissal. Confirming only runs the caller's action. |
| `SegmentedControl multiple` | Tab through checkboxes, Space toggles, checked options submit repeated values. Single mode preserves native arrow navigation. |
| `PreviewCard` | Native summary Enter/Space or touch activation; mouse preview stays open while interacting with its content. Escape dismisses. |
| `MessageScroller` | Scroll region owns keyboard scrolling; a jump action appears away from the bottom. Following new content does not move keyboard focus. |
| `ToastStack` | New notices are announced without stealing focus; dismissing a focused notice restores its invoker when possible. |
| `Questionnaire` | Previous/Next preserves values; validation blocks leaving an incomplete required step. Without scripts, all questions remain visible. |
