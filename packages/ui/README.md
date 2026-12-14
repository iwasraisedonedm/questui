# questui

Astro components for terminal-inspired interfaces. Astro renders these components to HTML at build time for static sites. No server adapter or client UI framework is required. On-demand rendering is optional and outside the verified support matrix.

## Install

Install a verified package archive from an authorized provider checkout pinned to the commit you reviewed:

```sh
pnpm install --frozen-lockfile
pnpm --filter questui build
mkdir -p /tmp/questui-artifacts
pnpm --dir packages/ui pack --pack-destination /tmp/questui-artifacts
```

Then, in the Astro consumer:

```sh
pnpm add /tmp/questui-artifacts/questui-0.2.0.tgz
```

The package currently declares Astro `>=7.4.13 <8`; the packed-consumer build is verified with Astro 7.4.13, Tailwind CSS 4.3.5, and `@tailwindcss/vite` 4.3.5. See the dated [supported environments matrix](../../docs/design/SUPPORTED-ENVIRONMENTS.md) for Node, browser, and rendering-mode limits.

Enable Tailwind CSS v4 in `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
```

Import the prebuilt component styles once from your global stylesheet:

```css
@import 'tailwindcss';
@import 'questui/styles.css';
```

The package stylesheet includes the Tailwind utilities used by the components and the terminal theme tokens. Import it after Tailwind in the consuming app.

### Essentials: smaller CSS for four components

If your site only uses **Box, Button, Badge and DatePicker** from this library, replace the full import with:

```css
@import 'tailwindcss';
@import 'questui/styles-essentials.css';
```

Import just one package stylesheet, not both. Essentials ships the same theme and design contract, plus styles and utilities for those four components. Astro component imports stay the same. Let your app's Tailwind build handle your own utility classes; you do not need to scan the package. If you add any other TUI component, use the full `styles.css` import. The documentation site uses the full stylesheet.

Contributors: keep rules for these four components in the annotated ranges in `src/components.css`, inside the component layer. Keep new supported states in the packed CSS comparison. Rules shared with other components stay in their original place and can be included without copying declarations.

## Use

The docs site includes a [180 diagram atlas](https://questui-git-main-questiclessss.vercel.app/widgets/monochrome-atlas/) with 36 plates and copyable Astro usage.

```astro
---
import { Button, Card } from 'questui';
import 'questui/styles.css';
---

<main data-tui-theme="dark">
  <Card title="System status">
    <p>All services operational.</p>
    <Button>Open console</Button>
  </Card>
</main>
```

### Button treatments

Use `treatment="solid"`, `"light"`, `"outline"`, or `"icon"` with a semantic
`tone` (`primary`, `secondary`, `info`, `danger`, `warning`, `success`, or
`inverse`). Omitting `treatment` preserves the existing `variant` API. Use
`href` for navigation; use a native button for an action. Supply a visible label
or, for an icon-only control, `aria-label` and a decorative glyph:

```astro
---
import { Button } from 'questui';
---
<Button treatment="outline" tone="warning">Review risk</Button>
<Button href="/reports/" treatment="icon" tone="info" aria-label="Reports">
  <span aria-hidden="true">→</span>
</Button>
```

The same API is available from the `Button` package export.

### Notice, badge, and progress treatments

`Alert` uses `treatment="light"`, `"outline"`, `"solid"`, or `"rail"`. Provide
a decorative `icon` through its named slot when needed. An optional `action`
slot accepts a real link or control supplied by the application. Set
`announcement="off"` on persistent notices. Opt in to `"polite"` for updates
or `"assertive"` only for urgent changes. Omitting the new props keeps the
existing alert behavior.

`Badge` uses `treatment="light"`, `"outline"`, `"solid"`, or `"marked"` with a
square leading rule. It also accepts `size="xs"`, `"sm"`, `"md"`, or `"lg"`.
Both components use `signalTone` for treatment color: `primary`, `secondary`,
`info`, `danger`, `warning`, `success`, or `inverse`. Existing `tone` values
still work without a treatment.

`Progress` uses the same seven values via `tone`, with optional `size="sm"`,
`"md"`, or `"lg"`. Supply a descriptive label and actual measured value;
omit the value when completion is unknown.

```astro
---
import { Alert, Badge, Progress } from 'questui';
---
<Alert treatment="rail" signalTone="warning" announcement="off">
  <span slot="icon">!</span>
  <strong>Storage is nearly full</strong>
  <p>Move old exports before running another backup.</p>
</Alert>
<Badge treatment="marked" signalTone="success">Ready</Badge>
<Progress label="Files uploaded" value={34} max={50} tone="success" />
```

The same APIs are available from the `Alert`, `Badge`, and `Progress` package exports.

### Compact headings and loading modes

`Heading` accepts `scale="compact"` and an optional `visualLevel` from 1 to
6. Set `level` to the real section depth, independently of size.

`Spinner` accepts opt-in modes `bars-scale`, `wave-helix`, `dots-pulse`,
`segmented-aperture`, `capsule-track`, `growing`, and `border`. Supply the
actual operation as `label`, and set `showLabel` to render it visibly. The
mode's accent is decorative and the animation stops after a finite cycle.
Reduced motion and forced colors keep a static indicator.

```astro
<Heading level={2} scale="compact" visualLevel={4}>Archive jobs</Heading>
<Spinner mode="bars-scale" label="Indexing new documents" showLabel />
```

Both APIs are available from the `Heading` and `Spinner` package exports.

### Native form choices

Give a `Checkbox` a stable `id` when passing a `hint`. The hint is linked
with `aria-describedby`; any caller-provided description IDs are retained.
Pass `aria-invalid={true}` only after actual validation. A `Switch` supports
`hideLabel` when the visible label is redundant. Still provide its descriptive
`label`. The underlying inputs submit their real values in native forms.

For a `Radio` group, supply a stable field name, legend, and options, each
with its own value and label. Use `appearance="card"` or `"list"` to show
optional per-choice `description` text. Link validation copy by supplying a
stable group `id` and the actual `error`. Horizontal groups retain native
radio keys, and only the selected value is submitted.

### Native input and textarea compositions

Use `FormField appearance="flow"` with a real label and matching `forId` and
control `id`. The control remains responsible for form submission and native
attributes. Set `required` on the control as well as the visual label, and
supply real help or validation copy. `description` and `error` produce IDs
ending in `-description` and `-error` respectively.

```astro
<FormField appearance="flow" label="Delivery notes" forId="delivery" description="Include access details.">
  <Textarea id="delivery" name="delivery" size="sm" rows={3} aria-describedby="delivery-description" />
</FormField>
```

## Shared design system

Use data-tui-contract on the application scope and compose with the existing frame, widget, density and state recipes. The [implementation guide](../../design/DESIGN.md#20--design-system-coverage-and-authoring) covers the design families, custom palette validation and legacy exceptions. The canonical manifest and CSS exports are unchanged.

For exact numeric data, BarChart accepts optional unit and showScale attributes. Without them its output retains the earlier numeric-only contract. Keep missing observations separate from measured zero and supply the text or table equivalent.

### Advanced opt-ins

DataGrid accepts groupBy with a known column key, and bulkSelect to offer visible-row selection. Grouped sorting preserves group boundaries; selecting visible rows keeps prior hidden selections. TerminalOutput accepts searchable to filter captured lines by literal text and level. Neither option mutates the supplied data, sends requests or runs terminal commands. DataGrid additionally accepts resizableColumns and pinFirstColumn; widths are local to the instance, and sticky cells remain inside the named scroll region. ResizablePane accepts persistKey for explicit per-instance restoration. A valid key stores only the percent in same-origin browser storage; reset removes that key and restores initial width. No key means no storage access.

`Tabs` accepts `appearance="boxed"` for connected borders and an underlined selection. The default is `"underline"`. Set `disabled` per tab. Give tabs stable IDs that match named slots; without JavaScript, enabled panels remain readable as headed sections.

OTPInput offers optional `mirror="joined"`, `mirror="split"` and `mirror="outlined"` previews. One editable input owns autocomplete, paste, native validation and the submitted value. The optional hint slot belongs before the field; use aria-describedby to link it. When setting a value from client code, dispatch an input event to update the mirror. The mirror is decorative and omitted when scripting is unavailable. Use a named field, a POST form and host-side verification for real codes. Never embed reusable credentials in the install examples.

Slider accepts orientation vertical for a bottom-to-top native range, and tone success, warning or danger for a semantic accent. Always provide a visible label; use text and numeric values rather than relying on color alone.

Use ActionList with appearance plain and individually composed list items when a layout needs a frame around each item instead of around the whole group. Give the group an aria-label and keep its list role if custom styles suppress list markers.

Alert can show an optional dismissLabel button without creating a modal or automatically hiding the notice. Set dismissFocusId to an appropriate focus destination outside the Alert, or handle its bubbling tui-alert-dismiss event to move focus after dismissal. The notice remains readable without JavaScript. Action content belongs in the named action slot and works with real caller handlers.

Checkbox accepts tone and controlSize for native color and box size; meaningful state still needs a real label and value. CheckboxGroup accepts selectAllLabel to add an optional native master and framedOptions for a framed choice region. Pass unique option values, a form name and the initial values. The unnamed master reflects only enabled options, leaves disabled values untouched, and matches native form reset. Without JavaScript each choice still works independently. If host code changes a choice programmatically, dispatch a change event to sync the master.

Use `layout="table"` for selectable rows with a caption and column headers. For a checklist, use `layout="tasks"` and supply task values and initial completion. Optional `clearCompleted` renders a native submit button with the action name and value you provide. Your app handles that action and verifies each submitted task ID before modifying data.

BreadCrumbs accepts a named overflow slot and zero-based overflowAfter index to insert a native disclosure between visible ancestors. Provide actual hierarchy links, label the disclosure and mark the current page separately. ScrollView takes a named axis, row budget and region label and leaves scrolling to the browser.

InputGroup supports stackAfter to put the after slot on a full-width row without changing keyboard order. Use a named, labeled native field. To right-align a disclosure in the after slot, pass class tui-input-group-menu to Menu and supply real links. Domain actions and data submission remain caller-owned.

ComboBox uses a native select without JavaScript. Pass autoHighlight=false to wait for arrow navigation before highlighting, clearLabel for an optional clear button, and emptyMessage for dataset-specific empty results. When the host returns a validation error, pass error to describe it next to the field and remove it on revalidation. Input text is not a committed value.

EmptyState supports background, card, and outline appearances, a large media size, and an optional heading level that matches the host outline. Its media slot replaces the decorative fallback glyph. Put caller-owned links and real forms in actions. Provide accessible text for meaningful media; hide decorative media from assistive technology.

DatePicker supports inline or popup calendars, split or end-aligned navigation, and optional outside days. Set min, max, and unavailableDates from caller data, and supply a name for native form submission. Always revalidate unavailable dates at the receiving endpoint. Without JavaScript the native date input remains.

For short flat `Select` lists with two to eight `richOptions`, pass `pickerAlignment="selected"` to center the selected row opposite the trigger where space allows. `alignmentControl` optionally names a checkbox or Switch by DOM ID. The preference affects placement only; unsupported browsers, no-script visits and short viewports still use an ordinary picker and the same native field.

`Calendar mode="compact" presentation="dialog"` keeps a named native date field. Render it outside the host form and pass its ID using `form`. Use `caption="dropdown" captionYears="bounded"` with both date limits for a year menu spanning up to 150 years. For English relative date entry, pass the host's ISO `phraseReference`; allowed phrases are today, tomorrow, yesterday, next week (+7 days), in 0–999 days/weeks, and strict YYYY-MM-DD. Without JavaScript users can still use the native ISO date field. Validate dates on the host.

RangeCalendar can opt into in-place month navigation through interactiveNavigation. Host previousHref and nextHref override the matching navigation button. Named date fields remain usable without script. Validate range order and availability on the server; configured unavailable dates restrict endpoints rather than every day inside the range.

ComboBox option.group creates named groups in both the enhanced list and native select. Opt in to inlineCompletion for selected prefix completion with explicit commit, and controlAppearance=framed for the grouped field treatment. The visible completion alone is never submitted.

Switch accepts outline and square appearances, controlSize, semantic tone, and opt-in stretch motion. Use a stable label and real native checkbox name/value/checked props. Motion respects reduced-motion and forced-colors preferences.

SegmentedControl supports outline and filled-icon treatments, an optional vertical stack or separated layout, and per-option sizes. Supply real labels even when the visual option is a glyph. Use a single string in single mode or an array for multiple selected values.

Progress accepts showValue, striped or gradient fill, and ordered steps. Use actual measurements, omit value when indeterminate, and update the native value/max properties as work proceeds. Omit max for step progress when each step counts equally.

CommandPalette supports inline or modal navigation, optional command groups and descriptions, filtering, and a compact scrollable results region. Supply actual navigation URLs. Modal mode provides links without scripts; enable the global opener on at most one visible palette per page. Row shortcut text does not register a shortcut.

InputGroup slots can contain action buttons, a Label linked to the actual field, or supplemental help. Keep labels and persistent descriptions on the named fields. Use native submit buttons for actions that send values and a real multipart form when files are sent.

SeriesChart can show grouped bars on a shared zero baseline. RadarChart supports a named second series from comparisonValue per axis. DonutChart mode=independent compares each ring to a caller-supplied max rather than to the sum. Keep labels and numeric data meaningful.

Slider can add an exact numeric input with numberLabel and accessible rating labels through valueLabels. The native slider remains the submitted field. The rating scale remains readable without scripts.

Select supports clearLabel with an explicit selectable empty option, and richOptions with ordinary readable labels and optional images, glyphs or status cues. Native text works without customizable select support. MultiSelect removableTags reflects and changes actual native selections.

### Range with two endpoints

Range keeps its existing single-slider API. Set `mode="band"` to set two values on one rail. Supply two distinct field names, endpoint labels if needed, initial `values`, bounds and a numeric step. Prices can include caller-supplied presets and equal-width distribution buckets. Without JavaScript or in forced colors the inputs remain individually visible. Always validate bounds and endpoint ordering on your server.

```astro
<Range mode="band" label="Budget" names={['priceMin','priceMax']} values={[50,250]}
  min={0} max={500} step={5} unit=" USD"
  presets={[{label:'Any price',values:[0,500]}]} />
```

### Textarea with a character limit

Pass `maxlength` and `showCount` to display a running count that follows the browser’s length rule (UTF-16 code units). Without JavaScript the limit is still visible and enforced. Set `limitText` to localize the persistent limit description. For submission, put the named Textarea and a submit Button in a form pointing to your own endpoint.

### Timeline variants

Supply events in reading order, using `dateTime` for a machine-readable timestamp when the visible `date` is formatted for people. Set `layout="horizontal"` for a shared, keyboard-scrollable rail or `collapsible` for independently expandable details. `showStatus` adds a labeled badge; `stateLabel` can override its text. An event action is either a real link or a native submit button bound to a caller-owned form. The caller updates the event after the real result.

### Separator compositions

The default rule API is unchanged. For link groups, use `presentation="menu"` with a navigation label and real destinations. For a metric strip, use `presentation="stats"` with actual labels and numeric or formatted values. Dividers in both layouts are decorative, and the layouts work without JavaScript.

For related links or actions, give ButtonGroup a meaningful label. Set orientation="vertical" to stack the controls, and give icon-only Buttons individual accessible names. For a split action, put the main Button next to Menu with a separate disclosure label and real alternative links. The native disclosure and links work without JavaScript.

QuantityInput presentation="connected" puts the native number field between its step buttons. Pass a field name, current value and valid min/max/step. Only the native field submits a value; the step buttons load as optional JavaScript enhancements. For reaction rows, let the host form submit the record and render the actual pressed state; use a link for comments.

NumberInput supports optional split, end or stacked step buttons. Set scrub with a step-button layout to enable the optional pointer grip; the same value remains adjustable through native typing and arrow keys. Only the named number input submits a value.

Badge dismiss takes a label, submit name/value, and optional form ID. The host form owns the removal and its resulting state. Tooltip accepts optional non-interactive content in its content slot, including KeyChord; describe an actual key and register any application shortcut separately.

Rich command menus use typed `actions` (Menu or ContextMenu) or `actionGroups` (MenuBar). Links and named native submits work without script. Other commands and checked options emit `questui:menu-action`; the host owns the resulting changes.

## Components

The package exports these Astro components:

- **Actions and status:** `ActionBar`, `ActionButton`, `Alert`, `Avatar`, `Badge`, `Button`, `Loader`, `Message`, `Progress`, `Spinner`, `Banner`, `MultiProgress`, `ProgressCircle`, `Skeleton`, `Marker`, `StatusMessage`, `Toast`, `NotificationCenter`, `ActivityIndicator`
- **Forms:** `Checkbox`, `ComboBox`, `DatePicker`, `Input`, `Radio`, `Range`, `Select`, `Slider`, `Switch`, `Textarea`, `Toggle`, `EmailInput`, `NumberInput`, `PasswordInput`, `MaskedInput`, `SearchInput`, `PathInput`, `OTPInput`, `TimePicker`, `CheckboxGroup`, `MultiSelect`, `TreeSelect`, `TagInput`, `ColorPicker`, `ColorField`, `ColorChannels`, `SegmentedControl`, `TransferList`
- **Layout and navigation:** `Accordion`, `BreadCrumbs`, `Box`, `Card`, `CardDouble`, `Divider`, `Grid`, `GridItem`, `AspectRatio`, `Center`, `Columns`, `Stack`, `Spacer`, `ScrollView`, `Inset`, `FieldsetFrame`, `SectionFrame`, `PanelGroup`, `CrosshairDivider`, `CharacterGrid`, `ResizablePane`, `Menu`, `Navigation`, `Separator`, `SidebarLayout`, `Tabs`, `View`, `CommandPalette`, `Pagination`, `Stepper`, `Sidebar`, `NavigationRail`, `History`, `ShortcutMenu`
- **Overlays and data display:** `Dialog`, `Drawer`, `Popover`, `Table`, `Tooltip`, `TreeView`, `TreeTable`
- **Typography and content:** `Code`, `CodeBlock`, `Heading`, `Label`, `Mark`, `Pre`, `Text`, `TypographyBlock`, `BigText`, `Digits`, `GradientText`, `KeyChord`, `Tag`, `AsciiArt`, `PromptLine`, `TruncatedText`

- **Data and developer utilities:** `KeyValue`, `Definition`, `KeyboardShortcuts`, `GitStatus`, `Log`, `JsonView`, `DiffView`
- **AI and agent interfaces:** `ToolCall`, `TokenUsage`, `ChatMessage`, `ChatThread`, `ThinkingBlock`

- **Data visualization:** `BarChart`, `LineChart`, `Sparkline`, `Histogram`, `Heatmap`, `Gauge`, `DonutChart`, `ScatterPlot`, `TimeSeries`, `Meter`

- **Developer tooling:** `DirectoryTree`, `FileExplorer`, `TerminalOutput`, `CommandHistory`, `ProcessList`, `NetworkStatus`, `EnvironmentVariables`, `FileChange`

- **Advanced AI interfaces:** `ToolApproval`, `ModelSelector`, `ContextMeter`, `StreamingText`, `AgentStatus`, `AgentTrace`, `ToolResult`, `PromptInput`
- **Advanced data display:** `DataGrid`, `SortableTable`, `FilterableTable`, `VirtualList`, `DataInspector`, `DataList`, `MetricCard`, `ResourceMonitor`, `EmptyState`

- **Calendar & scheduling:** `Calendar`, `RangeCalendar`, `MonthView`, `WeekView`, `DayView`, `Agenda`, `DateRangePicker`, `TimeRangePicker`, `EventCard`
- **Cards & containers:** `FeatureCard`, `StatCard`, `MediaCard`, `ProfileCard`, `PricingCard`, `ArticleCard`, `ProductCard`, `CardGroup`
- **Advanced layouts:** `Masonry`, `BentoGrid`, `DashboardGrid`, `Container`, `Section`, `Shell`, `SplitLayout`, `StickyPanel`, `Toolbar`, `StatusBar`

- **Advanced charts:** `AreaChart`, `StackedBarChart`, `PieChart`, `RadarChart`, `BubbleChart`, `WaterfallChart`, `FunnelChart`, `CandlestickChart`, `Treemap`, `MarketDepth`, `SankeyChart`, `ScenarioFan`, `SeriesChart`
- **Graphics & diagrams:** `Flowchart`, `OrgChart`, `NetworkGraph`, `DependencyGraph`, `NodeDiagram`, `ArchitectureDiagram`, `Timeline`, `GanttChart`
- **Design primitives:** `DotPattern`, `GridPattern`, `Scanlines`, `CornerFrame`, `BorderBeam`, `TerminalWindow`, `AsciiLogo`, `PixelIcon`, `ConnectorLine`

- **Media:** `Image`, `ImageGallery`, `Carousel`, `Lightbox`, `VideoPlayer`, `AudioPlayer`, `FilePreview`, `MediaFrame`
- **Advanced forms:** `FormField`, `FormGroup`, `FormError`, `StagedForm`, `FileUpload`, `Dropzone`, `Rating`, `QuantityInput`, `CurrencyInput`, `Autocomplete`
- **Website sections:** `Hero`, `FeatureGrid`, `PricingTable`, `Testimonials`, `FAQ`, `CTA`, `LogoCloud`, `Footer`, `Header`
- **Navigation:** `MegaMenu`, `MobileNav`, `BottomNav`, `PageNavigation`, `AnchorNav`, `TableOfContents`, `SkipLink`, `BackToTop`, `ActionList`, `ActionListItem`, `MenuBar`, `ContextMenu`
- **Commerce:** `ProductGrid`, `CartItem`, `CartSummary`, `OrderSummary`, `CheckoutForm`, `PriceDisplay`, `InventoryIndicator`, `ProductVariants`, `OrderStatus`, `DiscountCode`, `ShippingOptions`, `AddressForm`
- **Billing & finance:** `Invoice`, `Receipt`, `Statement`, `Ledger`, `TransactionList`, `BalanceSheet`, `PaymentMethod`, `BillingDetails`, `SubscriptionCard`, `FinancialSummary`, `MarketTicket`
- **Editorial:** `Article`, `Blockquote`, `Callout`, `Footnote`, `AuthorCard`, `ArticleMetadata`, `ContentNavigation`, `Citation`, `CodeSnippet`, `Figure`, `DefinitionList`, `ReadingProgress`, `ArticleHeader`, `RelatedArticles`, `Changelog`

- **Application compositions:** `DashboardShell`, `IDELayout`, `MonitoringConsole`, `AgentWorkspace`, `OperationsPanel`, `AdminLayout`, `WindowFrame`, `WindowManager`, `TaskBar`, `DesktopGrid`, `WorkspaceSwitcher`, `InspectorPanel`
- **Terminal graphics:** `AsciiCanvas`, `AsciiImage`, `AsciiVideo`, `AsciiNoise`, `AsciiWave`, `AsciiGlobe`, `CharacterRain`, `CharacterMatrix`, `BrailleCanvas`, `BrailleChart`, `DitheredImage`, `PixelCanvas`, `PixelGrid`, `WireframeGraphic`, `CharacterMap`
- **Telemetry & science:** `SignalMonitor`, `Oscilloscope`, `RadarDisplay`, `Spectrogram`, `SpectrumAnalyzer`, `TelemetryPanel`, `FrequencyDisplay`, `CoordinateDisplay`, `SegmentDisplay`, `SequenceViewer`, `DataMatrix`, `PolarPlot`
- **Communication:** `MessageComposer`, `ConversationList`, `ContactList`, `ThreadPanel`, `ChannelList`, `PresenceIndicator`, `TypingIndicator`, `MessageActions`, `ReactionBar`, `MentionList`, `ActivityFeed`, `AttachmentList`
- **Authentication & administration:** `LoginForm`, `RegistrationForm`, `PasswordResetForm`, `VerificationForm`, `AccountMenu`, `UserDirectory`, `RoleBadge`, `PermissionMatrix`, `SessionList`, `ApiKeyList`, `AuditTrail`, `SettingsGroup`
- **Monitoring & developer utilities:** `ServiceTopology`, `HealthMatrix`, `IncidentTimeline`, `LatencyMonitor`, `UptimeGrid`, `EditorFrame`, `LineNumbers`, `Minimap`, `GitGraph`, `DebugPanel`, `BreakpointList`, `SearchResults`

- **Text motion:** `Typewriter`, `TextScramble`, `CharacterReveal`, `TextGlitch`, `AnimatedCounter`, `CursorBlink`, `Reveal`

`EmojiPicker layout="grid"` uses host-provided emoji names, glyphs, keywords and groups. Choose inline presentation or `presentation="popover"`. Set `navigation="combobox"` to keep focus in the search field while moving the active grid suggestion; `triggerAppearance="square-glyph"` previews the chosen glyph. The chosen glyph is the real named select value; the native select works without scripts. There is no downloaded emoji dataset, network request or automatic form submission.

The command palette supports optional descriptions, collaborator portraits and searchable text statuses. A command link can open a host-owned invitation review, but the palette never sends one.

Use `Toolbar navigation="roving"` for a labeled horizontal command row of buttons, links or independent checkboxes. Keep editable controls, radio groups and popup contents outside the command row. The default `navigation="native"` retains native tab order.

**Reusable compositions:** `ButtonGroup`, `InputGroup`, `PhoneInput`, `EmojiPicker`, `Questionnaire`, `PreviewCard`, `MessageScroller`, `ToastStack`. See the [reference capability crosswalk](../../docs/components/REFERENCE-COMPONENT-CROSSWALK.md) for canonical names and composition recipes.

**Extended catalog:** `ColorSwatch`, `Cascader`, `FilterPanel`, `ReorderList`, `KanbanBoard`, `IconTile`, `PaletteField`, `Clipboard`, `PeriodField`, `PeriodCalendar`, `ScheduleBoard`, `Timer`, `Tour`, `GridList`, `MeterGroup`, `RatingDisplay`, `EditableField`, `MentionInput`, `SignaturePad`, `ImageCropper`, `ImageCompare`, `QrCode`, `Marquee`, `TagGroup`, `ScrollSpy`. See the [ReUI and Hamur coverage map](../../docs/components/REUI-HAMUR-CROSSWALK.md).

## Themes

The stylesheet supports `dark`, `light`, `amber`, `catppuccin`, `everforest`, `everforest-light`, `gruvbox`, `gruvbox-light`, `nord`, `nord-light`, `arc-dark`, `arc-light`, `osmium`, `vitesse`, `tokyo-night-dark`, `tokyo-night-light`, `tokyo-night-moon`, `tokyo-night-storm`, `catppuccin-latte`, `catppuccin-frappe`, `catppuccin-macchiato`, `rose-pine`, `rose-pine-moon`, `rose-pine-dawn`, and `catppuccin-mocha`. Apply one with `data-tui-theme` on a wrapper to scope the theme.

### Customize your own look

Nord Dark is the default stylesheet palette. Its canvas, panel, and raised surfaces use the Polar Night 0, Nord 1, and Nord 2 slate steps. Choose a sitewide palette in the documentation or set `data-tui-theme` on your app or a wrapper. Consumer apps own theme preference persistence. The legacy `dark` and `catppuccin` IDs remain available.

| Family | Presets |
| --- | --- |
| [Tokyo Night](https://github.com/folke/tokyonight.nvim) | Night (`tokyo-night-dark`), Storm, Moon, Day (`tokyo-night-light`) |
| [Catppuccin](https://catppuccin.com/palette/) | Mocha, Macchiato, Frappé, Latte |
| [Rosé Pine](https://rosepinetheme.com/palette/) | Main (`rose-pine`), Moon, Dawn |
| Nord | Dark (`nord`), Light (`nord-light`) |
| Arc | Dark (`arc-dark`), Light (`arc-light`) |
| Everforest | Dark (`everforest`), Light (`everforest-light`) |
| Gruvbox | Dark (`gruvbox`), Light (`gruvbox-light`) |

These are web UI adaptations: background identity follows the upstream palettes, with semantic text and boundary colors adjusted for contrast where needed. The site palette choice persists across routes, and copied component examples include the active theme scope. Existing CSS variable overrides remain supported.

- **Whole app or section:** Change the CSS variables on your own wrapper. Tailwind's `*-terminal-*` utilities and component rules follow the same tokens. Keep related colors readable against the surfaces you change.
- **One component:** Use each component's [documented props, classes and slots](../../docs/components/API.md). Add your own CSS when you need to override a visual rule.
- **Markup or behavior:** Compose exported components in your application and own application-specific Astro source locally.

For example, put this in your app stylesheet after the TUI imports, and add `class="project-theme"` to the themed wrapper:

```css
.project-theme[data-tui-theme="tokyo-night-dark"] {
  --tui-accent: #8db0ff;
}
```

## Contributor guidance

See [Contributing](../../CONTRIBUTING.md) and the [component authoring guide](../../docs/components/AUTHORING-GUIDE.md) for setup, source, API, preview, and verification workflows. The [TUI design language](../../docs/design/TUI-DESIGN-LANGUAGE.md) describes the shared visual system.

## Universal design contract

Import the package styles once. Scope the interface with data-tui-contract, data-tui-theme and data-tui-density (compact, standard or comfortable). Shared tokens are exported at questui/design-tokens.json. See the repository CONCEPT.md and design/DESIGN.md. Existing API is preserved; legacy visual migration is tracked separately.

### App-controlled pressed buttons

On a native `Button`, use `pressedStyle="accent"` with `aria-pressed` to style the state. Keep the accessible label stable and set the state after the host's actual action. The component does not commit domain changes or register input handlers.
