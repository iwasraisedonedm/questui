# Afterglow → TUI Components

Reviewed [Afterglow](https://afterglow.thebuilder.dk/), its public sitemap, gallery, nested docs and individual registry pages. Reference source pinned at [`fd9dc9c`](https://github.com/thebuilder/afterglow/tree/fd9dc9c8139e3682cc8ca1c904aeb491d47c916f) (MIT). The public sitemap lists 74 pages: 65 individual registry pages, five guides and four entry pages. The registry itself has 66 entries; the theme is covered by the theming guide. Variant headings and demos inform the mapping; this is not React/Base UI API or motion parity. Nothing from Afterglow was copied or installed.

## Guide and page equivalents

| Afterglow | In TUI Components |
| --- | --- |
| [Home](https://afterglow.thebuilder.dk/) and [Components](https://afterglow.thebuilder.dk/components) | [Terminal study](/terminal-study/) and the existing [component directory](/components/browse/). |
| [Getting started](https://afterglow.thebuilder.dk/docs), [Installation](https://afterglow.thebuilder.dk/docs/installation) and [Troubleshooting](https://afterglow.thebuilder.dk/docs/troubleshooting) | [Consumer workflow](../components/CONSUMER-WORKFLOW.md) for pinning, theme imports, install plans and update conflicts. |
| [Typeset](https://afterglow.thebuilder.dk/typeset) | [Typeset register](/terminal-study/#typeset). Native radios compare profiles with no script. `TypographyBlock variant="prose"` is opt in. The original default is unchanged. |
| [Theming](https://afterglow.thebuilder.dk/docs/theming) | [Semantic surface register](/terminal-study/#theming), existing theme picker, and [canonical tokens](../../design/TOKENS.md). Tokyo Night Night and Day remain the review modes. |
| [Motion](https://afterglow.thebuilder.dk/docs/motion) | [Motion specimens](/terminal-study/#motion). Explicit one-shot signal and square ripple. Static content remains present; reduced motion and forced colors skip the effect. No global entrance, CRT shutdown, perpetual flicker, or rollover filter. |
| [Operator dashboard](https://afterglow.thebuilder.dk/operator-dashboard) | [Recorded operator session](/blocks/operator-session/). Three connected panes and no live integrations. |

For installed prose, use `variant="prose"` around semantic HTML. Set the optional inherited `--tui-prose-measure`, `--tui-prose-size`, `--tui-prose-leading`, and `--tui-prose-flow` properties on the wrapper or a containing element. The defaults reference canonical typography and spacing roles. Short chrome continues to use the existing type recipes, not prose styles. The operator install ID is `block/operator-session`; it takes caller-owned snapshot data. Animated previews in the existing illustration renderer are explicitly enabled with `previewMotion`; it only applies to straight signal and square-ring scenes and never to decorative figures.

## Registry crosswalk

Each entry maps to an existing supported pattern, an opt-in enhancement, or the new operator composition. Good visual references do not require duplicate exports.

| Afterglow | Canonical Astro adaptation | Boundary |
| --- | --- | --- |
| [Terminal Theme](https://afterglow.thebuilder.dk/docs/theming) | [/terminal-study/#theming](/terminal-study/#theming), [/design-system/](/design-system/) | Use semantic surface roles and the two Tokyo Night review modes. Keep all existing consumer palettes; do not import the phosphor ramp or global CRT effects. |
| [Accordion](https://afterglow.thebuilder.dk/c/accordion) | [Accordion](/components/browse/layout-navigation/#usage-accordion) | Use current expansion, native labels and documented keyboard behavior. |
| [Alert](https://afterglow.thebuilder.dk/c/alert) | [Alert](/components/browse/actions-status/#usage-alert) | Use canonical linework and status tones. |
| [Alert Dialog](https://afterglow.thebuilder.dk/c/alert-dialog) | [Dialog](/components/browse/overlays-data/#usage-dialog) | Use the documented native confirmation pattern with an explicit safe cancel; no blinking destructive action. |
| [Avatar](https://afterglow.thebuilder.dk/c/avatar) | [Avatar](/components/browse/actions-status/#usage-avatar) | Reuse square initials and image fallbacks. |
| [Badge](https://afterglow.thebuilder.dk/c/badge) | [Badge](/components/browse/actions-status/#usage-badge) | Status text remains readable without hue. |
| [Breadcrumb](https://afterglow.thebuilder.dk/c/breadcrumb) | [BreadCrumbs](/components/browse/layout-navigation/#usage-bread-crumbs) | Use the existing path and current-page semantics. |
| [Button](https://afterglow.thebuilder.dk/c/button) | [Button](/components/browse/actions-status/#usage-button) | Keep existing button sizes, action hierarchy, and focus outline. |
| [Calendar](https://afterglow.thebuilder.dk/c/calendar) | [Calendar](/components/browse/calendar-scheduling/#usage-calendar) | Use the existing native-accessible calendar and range-calendar when needed. |
| [Card](https://afterglow.thebuilder.dk/c/card) | [Card](/components/browse/layout-navigation/#usage-card) | Keep one perimeter; compose a real link or button instead of a layered clickable card with nested controls. |
| [Chart](https://afterglow.thebuilder.dk/c/chart) | [LineChart](/components/browse/data-visualization/#usage-line-chart), [BarChart](/components/browse/data-visualization/#usage-bar-chart), [DonutChart](/components/browse/data-visualization/#usage-donut-chart) | Use native SVG chart components and their exact-value alternatives; no Recharts. |
| [Checkbox](https://afterglow.thebuilder.dk/c/checkbox) | [Checkbox](/components/browse/forms/#usage-checkbox) | Keep native form semantics and visible states. |
| [Code Block](https://afterglow.thebuilder.dk/c/code-block) | [CodeBlock](/components/browse/typography-content/#usage-code-block), [CodeSnippet](/components/browse/editorial/#usage-code-snippet) | Use existing syntax and copy paths; no new highlighter dependency. |
| [Collapsible](https://afterglow.thebuilder.dk/c/collapsible) | [Accordion](/components/browse/layout-navigation/#usage-accordion), [/terminal-study/#motion](/terminal-study/#motion) | Use a native details disclosure for a standalone expandable section. |
| [Combobox](https://afterglow.thebuilder.dk/c/combobox) | [ComboBox](/components/browse/forms/#usage-combo-box), [TagInput](/components/browse/forms/#usage-tag-input), [InputGroup](/components/browse/forms/#usage-input-group) | Use the editable single-select and compose tags for multiple values. No claim these reproduce all Base UI custom-render and popup modes. |
| [Command](https://afterglow.thebuilder.dk/c/command) | [CommandPalette](/components/browse/layout-navigation/#usage-command-palette) | Use the existing command palette and scoped keyboard interface. |
| [Context Menu](https://afterglow.thebuilder.dk/c/context-menu) | [ContextMenu](/components/browse/navigation-expansion/#usage-context-menu) | Use existing implementation and keep a keyboard-visible route to the actions. |
| [Dialog](https://afterglow.thebuilder.dk/c/dialog) | [Dialog](/components/browse/overlays-data/#usage-dialog) | Use native dismissal and focus restoration; no global enter/exit sweep. |
| [Dropdown Menu](https://afterglow.thebuilder.dk/c/dropdown-menu) | [Menu](/components/browse/layout-navigation/#usage-menu) | Use supported menu actions; do not imitate a Base UI submenu API. |
| [Empty](https://afterglow.thebuilder.dk/c/empty) | [EmptyState](/components/browse/advanced-data/#usage-empty-state) | Use explicit empty descriptions and a real recovery action when available. |
| [Hover Card](https://afterglow.thebuilder.dk/c/hover-card) | [PreviewCard](/components/browse/overlays-data/#usage-preview-card), [Popover](/components/browse/overlays-data/#usage-popover) | Use an explicit focusable preview; do not make details hover-only. |
| [Input](https://afterglow.thebuilder.dk/c/input) | [Input](/components/browse/forms/#usage-input) | Keep native input semantics and independent focus outline. |
| [Input Group](https://afterglow.thebuilder.dk/c/input-group) | [InputGroup](/components/browse/forms/#usage-input-group) | Compose labels and add-ons in the existing shared field surface. |
| [Input OTP](https://afterglow.thebuilder.dk/c/input-otp) | [OTPInput](/components/browse/forms/#usage-otp-input) | Use the existing accessible input, not one independent field per glyph. |
| [Kbd](https://afterglow.thebuilder.dk/c/kbd) | [KeyChord](/components/browse/typography-content/#usage-key-chord), [Code](/components/browse/typography-content/#usage-code) | Native keyboard markup is presentation only. |
| [Label](https://afterglow.thebuilder.dk/c/label) | [Label](/components/browse/typography-content/#usage-label) | Use the actual label association. |
| [Pagination](https://afterglow.thebuilder.dk/c/pagination) | [Pagination](/components/browse/layout-navigation/#usage-pagination) | Use links and current-page marking. |
| [Popover](https://afterglow.thebuilder.dk/c/popover) | [Popover](/components/browse/overlays-data/#usage-popover) | Reuse the canonical disclosure and nonmodal focus behavior. |
| [Progress](https://afterglow.thebuilder.dk/c/progress) | [Progress](/components/browse/actions-status/#usage-progress), [MultiProgress](/components/browse/actions-status/#usage-multi-progress) | Use native determinate/indeterminate behavior or documented segmented progress; never invent measured values. |
| [Radio Group](https://afterglow.thebuilder.dk/c/radio-group) | [Radio](/components/browse/forms/#usage-radio) | Use native fieldset and legend for a radio group. |
| [Resizable](https://afterglow.thebuilder.dk/c/resizable) | [ResizablePane](/components/browse/layout-navigation/#usage-resizable-pane) | Keep the range-based keyboard-operable pane control. |
| [Scroll Area](https://afterglow.thebuilder.dk/c/scroll-area) | [ScrollView](/components/browse/layout-navigation/#usage-scroll-view) | Use native overflow and named scroll regions. |
| [Select](https://afterglow.thebuilder.dk/c/select) | [Select](/components/browse/forms/#usage-select) | Keep the documented native/select behavior. |
| [Separator](https://afterglow.thebuilder.dk/c/separator) | [Separator](/components/browse/layout-navigation/#usage-separator) | Use a semantic separator or a decorative connector when there is no semantic break. |
| [Sheet](https://afterglow.thebuilder.dk/c/sheet) | [Drawer](/components/browse/overlays-data/#usage-drawer) | Keep the accessible drawer and relevant orientations. |
| [Skeleton](https://afterglow.thebuilder.dk/c/skeleton) | [Skeleton](/components/browse/actions-status/#usage-skeleton) | Use only during a real pending state. |
| [Slider](https://afterglow.thebuilder.dk/c/slider) | [Slider](/components/browse/forms/#usage-slider) | Use existing range and dial examples where applicable, not new arbitrary geometry. |
| [Spinner](https://afterglow.thebuilder.dk/c/spinner) | [Spinner](/components/browse/actions-status/#usage-spinner) | Use the existing indicator with reduced motion; no perpetual decoration. |
| [Switch](https://afterglow.thebuilder.dk/c/switch) | [Switch](/components/browse/forms/#usage-switch) | Use the existing native input and label. |
| [Table](https://afterglow.thebuilder.dk/c/table) | [Table](/components/browse/overlays-data/#usage-table), [SortableTable](/components/browse/advanced-data/#usage-sortable-table) | Keep native table markup and exact values. |
| [Tabs](https://afterglow.thebuilder.dk/c/tabs) | [Tabs](/components/browse/layout-navigation/#usage-tabs), [SegmentedControl](/components/browse/forms/#usage-segmented-control) | Use tabs for panels and a segmented control only for a selection. |
| [Textarea](https://afterglow.thebuilder.dk/c/textarea) | [Textarea](/components/browse/forms/#usage-textarea) | Keep the native multiline field and documented growth controls. |
| [Toast](https://afterglow.thebuilder.dk/c/toast) | [Toast](/components/browse/actions-status/#usage-toast), [ToastStack](/components/browse/actions-status/#usage-toast-stack) | Use existing polite feedback without simulated network success. |
| [Toggle](https://afterglow.thebuilder.dk/c/toggle) | [Toggle](/components/browse/forms/#usage-toggle) | Use the current pressed-state control. |
| [Toggle Group](https://afterglow.thebuilder.dk/c/toggle-group) | [SegmentedControl](/components/browse/forms/#usage-segmented-control), [Toggle](/components/browse/forms/#usage-toggle) | Compose supported multiple pressed states from native buttons; do not treat them as radio unless exclusive. |
| [Tooltip](https://afterglow.thebuilder.dk/c/tooltip) | [Tooltip](/components/browse/overlays-data/#usage-tooltip) | A tooltip is descriptive, not a container for actions. |
| [Alarm Button](https://afterglow.thebuilder.dk/c/alarm-button) | [Button](/components/browse/actions-status/#usage-button), [Badge](/components/browse/actions-status/#usage-badge) | Translate urgency to a label and warning tone. Do not add periodic flashing. |
| [Boot Log](https://afterglow.thebuilder.dk/c/boot-log) | [/blocks/operator-session/](/blocks/operator-session/), [TerminalOutput](/components/browse/developer-tooling/#usage-terminal-output) | Show complete captured checks and output immediately. No timed hiding or fake self-test. |
| [Caret](https://afterglow.thebuilder.dk/c/caret) | [CursorBlink](/components/browse/motion/#usage-cursor-blink) | Use the existing optional cursor or a static marker; leave actual text input cursors native. |
| [Connector](https://afterglow.thebuilder.dk/c/connector) | [ConnectorLine](/components/browse/design-primitives/#usage-connector-line) | Reuse logical direction and shared rules. |
| [Eyebrow](https://afterglow.thebuilder.dk/c/eyebrow) | [Heading](/components/browse/typography-content/#usage-heading), [/terminal-study/#typeset](/terminal-study/#typeset) | Use existing label and heading roles; no parallel text primitive. |
| [LED](https://afterglow.thebuilder.dk/c/led) | [ActivityIndicator](/components/browse/actions-status/#usage-activity-indicator), [StatusBar](/components/browse/advanced-layouts/#usage-status-bar) | Keep the status label alongside the square mark. |
| [Prompt](https://afterglow.thebuilder.dk/c/prompt) | [PromptLine](/components/browse/typography-content/#usage-prompt-line), [PromptInput](/components/browse/advanced-ai/#usage-prompt-input) | Use the static shell line or a native form with caller-owned behavior. |
| [Scanlines](https://afterglow.thebuilder.dk/c/scanlines) | [Scanlines](/components/browse/design-primitives/#usage-scanlines) | Keep the existing opt-in decorative layer; no page-wide effect. |
| [Screen](https://afterglow.thebuilder.dk/c/screen) | [Box](/components/browse/layout-navigation/#usage-box), [TerminalWindow](/components/browse/design-primitives/#usage-terminal-window), [Scanlines](/components/browse/design-primitives/#usage-scanlines) | Compose the existing frame and optional texture. No default glow, blur, clipped content, or raster roll. |
| [Shell](https://afterglow.thebuilder.dk/c/shell) | [Shell](/components/browse/advanced-layouts/#usage-shell), [TerminalOutput](/components/browse/developer-tooling/#usage-terminal-output), [/blocks/operator-session/](/blocks/operator-session/) | Provide shell layout and recorded, keyboard-readable command transcripts. There is no arbitrary command execution. |
| [Terminal Window](https://afterglow.thebuilder.dk/c/terminal-window) | [TerminalWindow](/components/browse/design-primitives/#usage-terminal-window), [ResizablePane](/components/browse/layout-navigation/#usage-resizable-pane), [WindowFrame](/components/browse/application-compositions/#usage-window-frame) | Use terminal-specific square chrome, native disclosures or documented resizing. Do not copy macOS/Windows branding. |
| [Date Picker](https://afterglow.thebuilder.dk/c/date-picker) | [DatePicker](/components/browse/forms/#usage-date-picker) | Use the existing anchored date picker, not a new calendar stack. |
| [Operator Dashboard](https://afterglow.thebuilder.dk/c/operator-dashboard) | [/blocks/operator-session/](/blocks/operator-session/) | Install the recorded operator block; it shows boot, volumes, recovery, and inspection without making host changes. |
| [Terminal Preset](https://afterglow.thebuilder.dk/c/terminal) | [/terminal-study/](/terminal-study/), [/starters/](/starters/) | Use the existing copy-and-own registry or starter. No Next.js/shadcn provider is needed. |
| [Use Copied](https://afterglow.thebuilder.dk/c/use-copied) | [Clipboard](/components/browse/developer-tooling/#usage-clipboard), [CodeBlock](/components/browse/typography-content/#usage-code-block) | Use the documented local clipboard behavior and fallback; no React hook. |
| [Use Reduced Motion](https://afterglow.thebuilder.dk/c/use-reduced-motion) | [/terminal-study/#motion](/terminal-study/#motion) | CSS media queries gate the new effects. Native disclosure and final imagery do not depend on a React hook. |
| [Typewriter](https://afterglow.thebuilder.dk/c/typewriter) | [Typewriter](/components/browse/motion/#usage-typewriter) | Use the existing explicit text-motion component and its finished text fallback. |
| [Scramble](https://afterglow.thebuilder.dk/c/scramble) | [TextScramble](/components/browse/motion/#usage-text-scramble) | Reuse the existing optional text effect with readable text. |
| [Grain](https://afterglow.thebuilder.dk/c/grain) | [AsciiNoise](/components/browse/terminal-graphics/#usage-ascii-noise) | Use existing optional static texture; no canvas loop, shader, or background CPU cost. |
| [Glitch](https://afterglow.thebuilder.dk/c/glitch) | [TextGlitch](/components/browse/motion/#usage-text-glitch) | Use existing optional text-only motion; no cloned interactive subtrees or channel flashes. |
