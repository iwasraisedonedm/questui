# Tuile → quesTUI

This crosswalk tracks all 117 named widget rows in [Tuile’s pinned source index](https://github.com/Osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/reference/widget-index.md). Its heading says 116; the table includes an additional MentionPicker entry. The target is a recognizable browser-native adaptation for each widget, not duplication of Rust APIs, a terminal renderer, or new exports for patterns we can compose.

Browse the [complete widget gallery](/blocks/tuile-library/) for the upstream widget families and three composed desks. Every preview links back to the gallery and exposes its own specimen screenshot and installer.

## Batch 1: Operations Console

[Open the complete console](/blocks/tuile-operations-console/). Its twelve independent recipes use quesTUI's existing semantic tokens, square frames and browser-native interactions. Each has its own preview, source installer and [captured specimen](../../apps/docs/public/catalog-visuals/blocks/block-tuile-operations-console.webp). The visual reference is Tuile’s [Monitor showcase](https://github.com/Osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/screenshots/monitor.png); the existing quesTUI frame, token roles and native components remain authoritative. The preview, install resource, and visual capture represent this recipe; they don’t imply every upstream option is supported.

Use `pnpm tui add block/tuile-operations-console --target <project> --registry apps/docs/dist/r --diff` from a built pinned provider checkout. Replace the console's inputs with caller-owned data. The preview uses fixtures, and never executes an operation, saves a decision, or sends a prompt. Consumers listen for `tui-tool-decision` and own authorization and persistence; a prompt only posts when the host supplies a same-origin path. Filter and read state are local.

## Batch 2: AI Composer

[Open the AI Composer](/blocks/tuile-composer-desk/) or install one of its nine widgets. The [pinned Tuile composer chapter](https://github.com/Osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/widgets/ai.md#composer) is the reference for the question and plan panes, searchable choices, attachment strip, message queue, draft and compact status line.

The source installer ships the shared composition and dependencies, not the examples. The caller supplies commands and mention IDs, attachments, messages, mode and metrics, question choices, plan states and draft text. Search and keyboard navigation are scoped to each native disclosure; they do not intercept editor shortcuts. Selection inserts text locally and never runs a command. Selection, removal and answering emit a cancelable `tui-composer-intent` event with `{intent,value}`; the host owns execution, persistence, answer submission and validation. Missing metrics stay absent and a reported zero is displayed. DOM-only removals reset on reload unless the host persists them.

Install the desk with `pnpm tui add block/tuile-composer-desk --target <project> --registry apps/docs/dist/r --diff`. The composer desk only drafts locally; the first batch's separate PromptComposer recipe is the form-endpoint adaptation.

## Batch 3: Library-wide recipes

All remaining 96 widget names have their own registry entry and preview. Their source reuses canonical Astro controls and same-theme dependencies when there is a suitable match; widget-specific recipes handle areas such as ASCII wordmarks, hierarchical tool calls, color scales, grouped settings, context and cost meters, safe Markdown, and agent lanes. Fixtures are docs-only. The registry ships the real source files, not a gallery link or sample data.

The scope is browser-native web adaptation, not an upstream API port, exhaustive parity across every Rust option, or copied terminal assets. Browser-native scrollbars, controls and focus take precedence over terminal key bindings. Browser shell/tool/stream widgets only render caller-supplied state. The compact Markdown recipe covers headings, paragraphs, unordered lists, emphasis, inline code and fenced code; it deliberately does not interpret raw HTML or URLs. The ASCII titles use an original small Latin letter/digit glyph set and retain accessible text. Host routes, systems, persistence and provider calls are not installed by these recipes.

Use the component props and any extra recipe fields in the linked registry JSON. A preview can supply several sample states; for production, supply your own values and theme. Individual screenshot links appear in the UI catalog.

## Visual fidelity pass

- **ActivityGraph** uses a compact 7×52 contribution-style grid with semantic levels and a separately disclosed exact-value table. Missing values remain distinct. The grid can be scrolled without panning the page.
- **AgentLanes** uses one shared timeline and state-colored tracks, stacking overlapping intervals without obscuring them. Exact bounds, ongoing intervals and states remain available in a native disclosure.
- **AI Composer** keeps explicit Commands and Mentions buttons beside the draft. They move focus into their scoped pickers without taking over normal typing, and selection returns focus to the local draft. Visible focus follows the selected palette.

- **Context Map and Token Meter** use a one-line stacked strip with a text legend. Context Map accepts a caller-supplied capacity and distinguishes unused space, overage and missing counts. Token Meter shows reported zero counts and expects disjoint categories; it does not infer provider totals or billing. Multi-sample layouts keep the existing chart.
- **Monitor desk** follows the upstream [Monitor showcase](https://github.com/Osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/screenshots/monitor.png): component rail, full-width CPU meters, then paired memory, process, network and storage panes. At small widths the panes stack. [Preview the Monitor](/blocks/tuile-monitor-desk/) or inspect `block/tuile-monitor-desk`; fixtures are not installed and the host supplies the snapshot.

Widget refinements preserve the registry slugs and existing caller data shapes; the visuals use quesTUI’s Tokyo Night roles instead of upstream assets.

## Full widget inventory

| Tuile widget | Upstream module | quesTUI status |
| --- | --- | --- |
| Accordion | `collapsible` | [Installable adaptation](/blocks/tuile-accordion/) |
| ActivityGraph | `charts` | [Installable adaptation](/blocks/tuile-activity-graph/) |
| AgentLanes | `ai_agents` | [Installable adaptation](/blocks/tuile-agent-lanes/) |
| AgentTree | `ai_agents` | [Installable adaptation](/blocks/tuile-agent-tree/) |
| AppHeader | `header` | [Installable adaptation](/blocks/tuile-app-header/) |
| Approval | `ai` | [Installable adaptation](/blocks/tuile-approval/) |
| AttachmentChips | `ai_compose` | [Installable adaptation](/blocks/tuile-attachment-chips/) |
| Badge | `text` | [Installable adaptation](/blocks/tuile-badge/) |
| Banner | `notify` | [Installable adaptation](/blocks/tuile-banner/) |
| BarGraph | `charts` | [Installable adaptation](/blocks/tuile-bar-graph/) |
| BigMenu | `bigtext` | [Installable adaptation](/blocks/tuile-big-menu/) |
| BigText | `bigtext` | [Installable adaptation](/blocks/tuile-big-text/) |
| BigTitle | `bigtext` | [Installable adaptation](/blocks/tuile-big-title/) |
| Blinker | `spinner` | [Installable adaptation](/blocks/tuile-blinker/) |
| Breadcrumbs | `breadcrumbs` | [Installable adaptation](/blocks/tuile-breadcrumbs/) |
| Button | `button` | [Installable adaptation](/blocks/tuile-button/) |
| Calendar | `calendar` | [Installable adaptation](/blocks/tuile-calendar/) |
| Callout | `toast` | [Installable adaptation](/blocks/tuile-callout/) |
| Catalog | `catalog` | [Installable adaptation](/blocks/tuile-catalog/) |
| ChangeSet | `ai_tools` | [Installable adaptation](/blocks/tuile-change-set/) |
| ChatView | `ai` | [Installable adaptation](/blocks/tuile-chat-view/) |
| CheckList | `toggle` | [Installable adaptation](/blocks/tuile-check-list/) |
| Checkbox | `toggle` | [Installable adaptation](/blocks/tuile-checkbox/) |
| CodeBlock | `ai_tools` | [Installable adaptation](/blocks/tuile-code-block/) |
| Collapsible | `collapsible` | [Installable adaptation](/blocks/tuile-collapsible/) |
| ColorPicker | `color` | [Installable adaptation](/blocks/tuile-color-picker/) |
| Combobox | `select` | [Installable adaptation](/blocks/tuile-combobox/) |
| CommandPalette | `palette` | [Installable adaptation](/blocks/tuile-command-palette/) |
| CompactionBanner | `ai_agents` | [Installable adaptation](/blocks/tuile-compaction-banner/) |
| ContextGauge | `ai` | [Installable adaptation](/blocks/tuile-context-gauge/) |
| ContextMap | `ai_agents` | [Installable adaptation](/blocks/tuile-context-map/) |
| ContextMenu | `menu` | [Installable adaptation](/blocks/tuile-context-menu/) |
| CostMeter | `ai_agents` | [Installable adaptation](/blocks/tuile-cost-meter/) |
| DataTable | `table` | [Installable adaptation](/blocks/tuile-data-table/) |
| DatePicker | `calendar` | [Installable adaptation](/blocks/tuile-date-picker/) |
| DiffView | `ai` | [Installable adaptation](/blocks/tuile-diff-view/) |
| Digits | `digits` | [Installable adaptation](/blocks/tuile-digits/) |
| EditPreview | `ai_tools` | [Installable adaptation](/blocks/tuile-edit-preview/) |
| ElapsedTimer | `ai_agents` | [Installable adaptation](/blocks/tuile-elapsed-timer/) |
| GradientBar | `color` | [Installable adaptation](/blocks/tuile-gradient-bar/) |
| HarnessStatus | `ai_compose` | [Installable adaptation](/blocks/tuile-harness-status/) |
| Heatmap | `charts` | [Installable adaptation](/blocks/tuile-heatmap/) |
| InlineAlert | `notify` | [Installable adaptation](/blocks/tuile-inline-alert/) |
| Input | `input` | [Installable adaptation](/blocks/tuile-input/) |
| JsonTree | `ai_tools` | [Installable adaptation](/blocks/tuile-json-tree/) |
| KeyCap | `text` | [Installable adaptation](/blocks/tuile-key-cap/) |
| KeyFooter | `footer` | [Installable adaptation](/blocks/tuile-key-footer/) |
| Label | `text` | [Installable adaptation](/blocks/tuile-label/) |
| LineGraph | `charts` | [Installable adaptation](/blocks/tuile-line-graph/) |
| Link | `text` | [Installable adaptation](/blocks/tuile-link/) |
| ListView | `list` | [Installable adaptation](/blocks/tuile-list-view/) |
| LoadingIndicator | `spinner` | [Installable adaptation](/blocks/tuile-loading-indicator/) |
| LoadingOverlay | `loading` | [Installable adaptation](/blocks/tuile-loading-overlay/) |
| Loader | `loading` | [Installable adaptation](/blocks/tuile-loader/) |
| LogView | `log` | [Installable adaptation](/blocks/tuile-log-view/) |
| Markdown | `markdown` | [Installable adaptation](/blocks/tuile-markdown/) |
| MarkupLabel | `text` | [Installable adaptation](/blocks/tuile-markup-label/) |
| Marquee | `spinner` | [Installable adaptation](/blocks/tuile-marquee/) |
| MenuBar | `menu` | [Installable adaptation](/blocks/tuile-menu-bar/) |
| MessageQueue | `ai_compose` | [Installable adaptation](/blocks/tuile-message-queue/) |
| Meter | `charts` | [Installable adaptation](/blocks/tuile-meter/) |
| Modal | `modal` | [Installable adaptation](/blocks/tuile-modal/) |
| ModeBadge | `ai_compose` | [Installable adaptation](/blocks/tuile-mode-badge/) |
| ModelPicker | `ai_agents` | [Installable adaptation](/blocks/tuile-model-picker/) |
| MultiSelect | `select` | [Installable adaptation](/blocks/tuile-multi-select/) |
| NotificationCenter | `notify` | [Installable adaptation](/blocks/tuile-notification-center/) |
| OptionList | `options` | [Installable adaptation](/blocks/tuile-option-list/) |
| Paginator | `breadcrumbs` | [Installable adaptation](/blocks/tuile-paginator/) |
| Panel | `panel` | [Installable adaptation](/blocks/tuile-panel/) |
| Pill | `text` | [Installable adaptation](/blocks/tuile-pill/) |
| PlanView | `ai_compose` | [Installable adaptation](/blocks/tuile-plan-view/) |
| ProgressBar | `progress` | [Installable adaptation](/blocks/tuile-progress-bar/) |
| PromptComposer | `ai` | [Installable adaptation](/blocks/tuile-prompt-composer/) |
| QuestionCard | `ai_compose` | [Installable adaptation](/blocks/tuile-question-card/) |
| RadialGauge | `charts` | [Installable adaptation](/blocks/tuile-radial-gauge/) |
| RadioGroup | `toggle` | [Installable adaptation](/blocks/tuile-radio-group/) |
| RangeSlider | `slider` | [Installable adaptation](/blocks/tuile-range-slider/) |
| RateGraph | `ai_agents` | [Installable adaptation](/blocks/tuile-rate-graph/) |
| Rating | `slider` | [Installable adaptation](/blocks/tuile-rating/) |
| RetryNotice | `ai_tools` | [Installable adaptation](/blocks/tuile-retry-notice/) |
| Rule | `text` | [Installable adaptation](/blocks/tuile-rule/) |
| ScatterPlot | `charts` | [Installable adaptation](/blocks/tuile-scatter-plot/) |
| Scrollbar | `scrollbar` | [Installable adaptation](/blocks/tuile-scrollbar/) |
| ScrollView | `scroll` | [Installable adaptation](/blocks/tuile-scroll-view/) |
| Segmented | `toggle` | [Installable adaptation](/blocks/tuile-segmented/) |
| Select | `select` | [Installable adaptation](/blocks/tuile-select/) |
| SessionList | `ai_agents` | [Installable adaptation](/blocks/tuile-session-list/) |
| ShellBlock | `ai_tools` | [Installable adaptation](/blocks/tuile-shell-block/) |
| Skeleton | `loading` | [Installable adaptation](/blocks/tuile-skeleton/) |
| SlashMenu | `ai_compose` | [Installable adaptation](/blocks/tuile-slash-menu/) |
| Slider | `slider` | [Installable adaptation](/blocks/tuile-slider/) |
| SparkChart | `charts` | [Installable adaptation](/blocks/tuile-spark-chart/) |
| Spinner | `spinner` | [Installable adaptation](/blocks/tuile-spinner/) |
| Split | `split` | [Installable adaptation](/blocks/tuile-split/) |
| StatCard | `text` | [Installable adaptation](/blocks/tuile-stat-card/) |
| StatusLine | `text` | [Installable adaptation](/blocks/tuile-status-line/) |
| StepProgress | `progress` | [Installable adaptation](/blocks/tuile-step-progress/) |
| Stepper | `slider` | [Installable adaptation](/blocks/tuile-stepper/) |
| Steps | `steps` | [Installable adaptation](/blocks/tuile-steps/) |
| StreamText | `ai` | [Installable adaptation](/blocks/tuile-stream-text/) |
| Suggestions | `ai_compose` | [Installable adaptation](/blocks/tuile-suggestions/) |
| Swatches | `color` | [Installable adaptation](/blocks/tuile-swatches/) |
| Switch | `toggle` | [Installable adaptation](/blocks/tuile-switch/) |
| TabBar | `tabs` | [Installable adaptation](/blocks/tuile-tab-bar/) |
| TextArea | `textarea` | [Installable adaptation](/blocks/tuile-text-area/) |
| ThemePalette | `color` | [Installable adaptation](/blocks/tuile-theme-palette/) |
| Thinking | `ai` | [Installable adaptation](/blocks/tuile-thinking/) |
| ToastStack | `toast` | [Installable adaptation](/blocks/tuile-toast-stack/) |
| TokenHeat | `ai` | [Installable adaptation](/blocks/tuile-token-heat/) |
| TokenMeter | `ai_agents` | [Installable adaptation](/blocks/tuile-token-meter/) |
| ToolCall | `ai` | [Installable adaptation](/blocks/tuile-tool-call/) |
| ToolTimeline | `ai_tools` | [Installable adaptation](/blocks/tuile-tool-timeline/) |
| Tooltip | `tooltip` | [Installable adaptation](/blocks/tuile-tooltip/) |
| TreeView | `tree` | [Installable adaptation](/blocks/tuile-tree-view/) |
| TurnStats | `ai_agents` | [Installable adaptation](/blocks/tuile-turn-stats/) |
| TypingIndicator | `ai` | [Installable adaptation](/blocks/tuile-typing-indicator/) |
| MentionPicker | `ai_compose` | [Installable adaptation](/blocks/tuile-mention-picker/) |
