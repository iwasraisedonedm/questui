# Tuile → quesTUI

This crosswalk tracks all 117 named widget rows in [Tuile’s pinned source index](https://github.com/Osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/reference/widget-index.md). Its heading says 116; the table includes an additional MentionPicker entry. The target is a recognizable browser-native adaptation for each widget, not duplication of Rust APIs, a terminal renderer, or new exports for patterns we can compose.

## Batch 1: Operations Console

[Open the complete console](/blocks/tuile-operations-console/). Its twelve independent recipes use quesTUI's existing semantic tokens, square frames and browser-native interactions. Each has its own preview, source installer and [captured specimen](../../apps/docs/public/catalog-visuals/blocks/block-tuile-operations-console.webp). The visual reference is Tuile’s [Monitor showcase](https://github.com/Osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/screenshots/monitor.png); the existing quesTUI frame, token roles and native components remain authoritative. A 'not yet audited' entry may already have a suitable primitive; it has not been checked for Tuile visual and interaction coverage.

Use `pnpm tui add block/tuile-operations-console --target <project> --registry apps/docs/dist/r --diff` from a built pinned provider checkout. Replace the console's inputs with caller-owned data. The preview uses fixtures, and never executes an operation, saves a decision, or sends a prompt. Consumers listen for `tui-tool-decision` and own authorization and persistence; a prompt only posts when the host supplies a same-origin path. Filter and read state are local.

## Batch 2: AI Composer

[Open the AI Composer](/blocks/tuile-composer-desk/) or install one of its nine widgets. The [pinned Tuile composer chapter](https://github.com/Osyna/tuile/blob/d64dd452e79a4b163adb42fa79dcdbaa47ce6778/docs/src/widgets/ai.md#composer) is the reference for the question and plan panes, searchable choices, attachment strip, message queue, draft and compact status line.

The source installer ships the shared composition and dependencies, not the examples. The caller supplies commands and mention IDs, attachments, messages, mode and metrics, question choices, plan states and draft text. Search and keyboard navigation are scoped to each native disclosure; they do not intercept editor shortcuts. Selection inserts text locally and never runs a command. Selection, removal and answering emit a cancelable `tui-composer-intent` event with `{intent,value}`; the host owns execution, persistence, answer submission and validation. Missing metrics stay absent and a reported zero is displayed. DOM-only removals reset on reload unless the host persists them.

Install the desk with `pnpm tui add block/tuile-composer-desk --target <project> --registry apps/docs/dist/r --diff`. The composer desk only drafts locally; the first batch's separate PromptComposer recipe is the form-endpoint adaptation.

## Full widget inventory

| Tuile widget | Upstream module | quesTUI status |
| --- | --- | --- |
| Accordion | `collapsible` | Not yet audited |
| ActivityGraph | `charts` | Not yet audited |
| AgentLanes | `ai_agents` | Not yet audited |
| AgentTree | `ai_agents` | [Installable adaptation](/blocks/tuile-agent-tree/) |
| AppHeader | `header` | [Installable adaptation](/blocks/tuile-app-header/) |
| Approval | `ai` | [Installable adaptation](/blocks/tuile-approval/) |
| AttachmentChips | `ai_compose` | [Installable adaptation](/blocks/tuile-attachment-chips/) |
| Badge | `text` | Not yet audited |
| Banner | `notify` | Not yet audited |
| BarGraph | `charts` | Not yet audited |
| BigMenu | `bigtext` | Not yet audited |
| BigText | `bigtext` | Not yet audited |
| BigTitle | `bigtext` | Not yet audited |
| Blinker | `spinner` | Not yet audited |
| Breadcrumbs | `breadcrumbs` | Not yet audited |
| Button | `button` | Not yet audited |
| Calendar | `calendar` | Not yet audited |
| Callout | `toast` | Not yet audited |
| Catalog | `catalog` | Not yet audited |
| ChangeSet | `ai_tools` | Not yet audited |
| ChatView | `ai` | Not yet audited |
| CheckList | `toggle` | Not yet audited |
| Checkbox | `toggle` | Not yet audited |
| CodeBlock | `ai_tools` | Not yet audited |
| Collapsible | `collapsible` | Not yet audited |
| ColorPicker | `color` | Not yet audited |
| Combobox | `select` | Not yet audited |
| CommandPalette | `palette` | [Installable adaptation](/blocks/tuile-command-palette/) |
| CompactionBanner | `ai_agents` | Not yet audited |
| ContextGauge | `ai` | Not yet audited |
| ContextMap | `ai_agents` | Not yet audited |
| ContextMenu | `menu` | Not yet audited |
| CostMeter | `ai_agents` | Not yet audited |
| DataTable | `table` | [Installable adaptation](/blocks/tuile-data-table/) |
| DatePicker | `calendar` | Not yet audited |
| DiffView | `ai` | [Installable adaptation](/blocks/tuile-diff-view/) |
| Digits | `digits` | Not yet audited |
| EditPreview | `ai_tools` | Not yet audited |
| ElapsedTimer | `ai_agents` | Not yet audited |
| GradientBar | `color` | Not yet audited |
| HarnessStatus | `ai_compose` | [Installable adaptation](/blocks/tuile-harness-status/) |
| Heatmap | `charts` | Not yet audited |
| InlineAlert | `notify` | Not yet audited |
| Input | `input` | Not yet audited |
| JsonTree | `ai_tools` | Not yet audited |
| KeyCap | `text` | Not yet audited |
| KeyFooter | `footer` | [Installable adaptation](/blocks/tuile-key-footer/) |
| Label | `text` | Not yet audited |
| LineGraph | `charts` | Not yet audited |
| Link | `text` | Not yet audited |
| ListView | `list` | Not yet audited |
| LoadingIndicator | `spinner` | Not yet audited |
| LoadingOverlay | `loading` | Not yet audited |
| Loader | `loading` | Not yet audited |
| LogView | `log` | [Installable adaptation](/blocks/tuile-log-view/) |
| Markdown | `markdown` | Not yet audited |
| MarkupLabel | `text` | Not yet audited |
| Marquee | `spinner` | Not yet audited |
| MenuBar | `menu` | Not yet audited |
| MessageQueue | `ai_compose` | [Installable adaptation](/blocks/tuile-message-queue/) |
| Meter | `charts` | Not yet audited |
| Modal | `modal` | Not yet audited |
| ModeBadge | `ai_compose` | [Installable adaptation](/blocks/tuile-mode-badge/) |
| ModelPicker | `ai_agents` | Not yet audited |
| MultiSelect | `select` | Not yet audited |
| NotificationCenter | `notify` | [Installable adaptation](/blocks/tuile-notification-center/) |
| OptionList | `options` | Not yet audited |
| Paginator | `breadcrumbs` | Not yet audited |
| Panel | `panel` | [Installable adaptation](/blocks/tuile-panel/) |
| Pill | `text` | Not yet audited |
| PlanView | `ai_compose` | [Installable adaptation](/blocks/tuile-plan-view/) |
| ProgressBar | `progress` | Not yet audited |
| PromptComposer | `ai` | [Installable adaptation](/blocks/tuile-prompt-composer/) |
| QuestionCard | `ai_compose` | [Installable adaptation](/blocks/tuile-question-card/) |
| RadialGauge | `charts` | Not yet audited |
| RadioGroup | `toggle` | Not yet audited |
| RangeSlider | `slider` | Not yet audited |
| RateGraph | `ai_agents` | Not yet audited |
| Rating | `slider` | Not yet audited |
| RetryNotice | `ai_tools` | Not yet audited |
| Rule | `text` | Not yet audited |
| ScatterPlot | `charts` | Not yet audited |
| Scrollbar | `scrollbar` | Not yet audited |
| ScrollView | `scroll` | Not yet audited |
| Segmented | `toggle` | Not yet audited |
| Select | `select` | Not yet audited |
| SessionList | `ai_agents` | Not yet audited |
| ShellBlock | `ai_tools` | Not yet audited |
| Skeleton | `loading` | Not yet audited |
| SlashMenu | `ai_compose` | [Installable adaptation](/blocks/tuile-slash-menu/) |
| Slider | `slider` | Not yet audited |
| SparkChart | `charts` | Not yet audited |
| Spinner | `spinner` | Not yet audited |
| Split | `split` | [Installable adaptation](/blocks/tuile-split/) |
| StatCard | `text` | Not yet audited |
| StatusLine | `text` | Not yet audited |
| StepProgress | `progress` | Not yet audited |
| Stepper | `slider` | Not yet audited |
| Steps | `steps` | Not yet audited |
| StreamText | `ai` | Not yet audited |
| Suggestions | `ai_compose` | [Installable adaptation](/blocks/tuile-suggestions/) |
| Swatches | `color` | Not yet audited |
| Switch | `toggle` | Not yet audited |
| TabBar | `tabs` | Not yet audited |
| TextArea | `textarea` | Not yet audited |
| ThemePalette | `color` | Not yet audited |
| Thinking | `ai` | Not yet audited |
| ToastStack | `toast` | Not yet audited |
| TokenHeat | `ai` | Not yet audited |
| TokenMeter | `ai_agents` | Not yet audited |
| ToolCall | `ai` | Not yet audited |
| ToolTimeline | `ai_tools` | Not yet audited |
| Tooltip | `tooltip` | Not yet audited |
| TreeView | `tree` | Not yet audited |
| TurnStats | `ai_agents` | Not yet audited |
| TypingIndicator | `ai` | Not yet audited |
| MentionPicker | `ai_compose` | [Installable adaptation](/blocks/tuile-mention-picker/) |
