# Component Interaction Matrix

This matrix records the interaction contract currently implemented by each public export. It distinguishes browser-native behavior from behavior supplied by the package. Aliases share one implementation and are listed together. The matrix is a review plan as well as a reference: an item marked for review still needs rendered keyboard, pointer, disabled, or assistive-technology evidence before the interaction phase is complete.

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
| `ComboBox` | Custom editable combobox with listbox options and a hidden submitted value. | Arrow Up/Down moves the active option; Home/End selects an endpoint; Enter commits; Escape closes; focus stays in the input. | Filters labels and descriptions; outside click closes; invalid uncommitted text sets native custom validity; reset behavior and empty-result handling need focused review. |
| `DatePicker` | Native date input plus an optional calendar dialog whose grid uses row and cell semantics. | Trigger opens and focuses the selected/current-month date; arrow keys move by day/week; Home/End move to the first/last enabled date in the current week row; Escape closes and returns focus; month buttons change month. | Native date value/min/max/required/disabled; choosing a day dispatches input/change and returns focus. Form reset refreshes and closes the calendar. Review month-edge navigation, empty bounds, and dialog announcements. |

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
| `Tabs` | Tablist, tab buttons, and associated tab panels with single selection. | Arrow Left/Right and Home/End move and activate enabled tabs; roving tab stop. | First enabled tab is selected initially. When all tabs are disabled, the first panel remains visible. Review one-tab groups, focus after activation, and panels containing interactive content. |
| `SidebarLayout` | Aside and main-content layout slots. | Consumer controls use their native keyboard behavior. | Verify landmark labels and visual reflow preserve DOM order. |
| `Navigation` | Labeled navigation landmark with links and optional current-page state. | Native link keyboard behavior and visible focus. | `aria-current="page"` marks the current link. |
| `Menu` | Native `<details>` disclosure containing links and non-interactive disabled item text. | Native summary Enter/Space and visible focus ring; enabled links use native Enter behavior; Escape closes and returns focus to the summary. | Disabled entries no longer contain a link; verify with pointer and keyboard review. |
| `BreadCrumbs` | Labeled breadcrumb navigation with ordered list and current-page item. | Native link keyboard behavior and visible focus. | Current page is text with `aria-current="page"`; verify empty/single-item data and accessible separator treatment. |
| `View` | Fixed character-cell viewport with overflow scrolling. | Focusable by default with a visible focus ring; native scrolling keys apply. Consumers can override `tabindex`. | Verify keyboard access to overflowing content on supported browsers. |
| `TypographyBlock` | Semantic long-form content wrapper. | Links and embedded controls retain native keyboard behavior. | Headings, paragraphs, lists, code, and blockquotes remain consumer-provided native elements. |
| `Code` | Inline `<code>`, or semantic `<kbd>` when `kbd` is enabled. | Not focusable by default. | Representation only; does not bind keyboard shortcuts. |
| `CodeBlock` | Preformatted code; optional copy button. | Copy button is a native button with visible keyboard focus. | Clipboard success/failure updates an adjacent polite status region; the visible button label changes temporarily. Review clipboard-denied behavior. |
| `Heading`, `Text`, `Label`, `Mark`, `Pre` | Semantic content elements and styling primitives. | No focus behavior unless consumer content includes interactive elements. | Preserve heading level, label association, marked text, and preformatted whitespace semantics. |
| `Avatar` | Static initials/image identity marker; optional link. | Native link behavior and visible focus when `href` is supplied. | Image failure reveals initials; a supplied `alt` names the image and initials provide the fallback name. Review linked-avatar and fallback announcements. |

## Overlays and Data Display

| Export | Role and behavior | Keyboard and focus | State and review notes |
|---|---|---|---|
| `Dialog` | Native modal `<dialog>` opened by a native trigger button. | Trigger/close button have visible focus rings; browser provides modal focus containment and Escape behavior; close form uses native dialog submission. | Backdrop click closes when the pointer lands outside the dialog box; verify focus return, nested dialogs, and click-through edge cases. |
| `Drawer` | Native modal `<dialog>` styled as a left/right/bottom panel. | Trigger/close button have visible focus rings; same native modal keyboard and focus behavior as `Dialog`. | Backdrop click closes; verify all placements, focus return, and scroll behavior. |
| `Popover` | Native `<details>` disclosure with a positioned content region. | Native summary Enter/Space with visible focus ring; content controls remain in document tab order; Escape closes and returns focus to the summary. | Review outside-click and focus return expectations. |
| `Tooltip` | Focusable trigger wrapper with an associated tooltip description. | Trigger can receive keyboard focus with a visible focus ring; description is associated through `aria-describedby`. | CSS reveals on hover/focus. Keep trigger content non-interactive; review touch behavior and long descriptions. |
| `Table` | Semantic table with optional caption and compact styling. | Native reading/navigation behavior from browser and assistive technology. | No custom grid keyboard model; verify caption, headers, and narrow-screen access. |
| `TreeView` | Tree/treeitem roles over nested details and lists. | Arrow Up/Down, Home/End, Right expand/enter, Left collapse/parent; roving focus with visible focus ring. | Verify leaf nodes, nested list shapes, collapsed descendants, and native summary toggling remain coherent. |

## Audit Priorities

The matrix is source-derived and does not claim a complete accessibility audit. These items require the next review pass:

1. Verify disabled `Menu` entries cannot navigate by pointer or keyboard.
2. Review the corrected initial selection for `Tabs` when the first tab is disabled and when all tabs are disabled.
3. Confirm tooltip behavior for touch and ensure interactive slot content does not create nested focus stops.
4. Review focus entry/return, Escape, backdrop dismissal, and scroll handling for `Dialog`, `Drawer`, `Popover`, and `DatePicker`.
5. Exercise `ComboBox`, `DatePicker`, `Slider`/`Range`, and `TreeView` at boundary states, including empty lists, disabled options, min/max bounds, and form reset.
6. Verify live-region behavior for loader, alert, progress, and clipboard feedback.
7. Check the remaining keyboard focus indicators and disabled/invalid states in all nine themes using rendered examples; the operations console's service-selection ring and degraded-state badge have been reviewed across all themes.

This matrix is the Phase 3 inventory for the production-readiness OpenSpec change. Update it when public keyboard or state behavior changes, and keep API guidance synchronized with the implemented contract.
