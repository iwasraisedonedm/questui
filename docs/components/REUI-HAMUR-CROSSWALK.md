# ReUI and Hamur coverage map

Reviewed against the public [ReUI component index](https://reui.io/components) and [Hamur UI component index](https://hamur.dev/ui/components) on 2026-11-29. Every linked component family in the two indexes is represented: 87 ReUI entries, 118 Hamur entries, and 142 distinct names after matching shared names. Multiple names can share one canonical export. ReUI's advertised example count includes layout, framework, and styling variants, not that many distinct primitives. This map does not claim parity for every example or every upstream API.

Reuse existing Astro components first. These references inform capabilities, not the visual system or the implementation. The [TUI design contract](../../CONCEPT.md), single theme entry, square frames, and native semantics still apply. No React, Hamur runtime, or third-party component source is added.

| Reference family | Listed by | Canonical TUI support | Decision |
| --- | --- | --- | --- |
| accordion | ReUI and Hamur | `Accordion` | Reuse. One native disclosure, or a group sharing a name. |
| alert | ReUI and Hamur | `Alert` | Reuse. |
| alert-dialog | ReUI and Hamur | `Dialog` | Reuse. Use the alert variant. |
| angle-slider | Hamur | `Slider` | Extended. 0–359 with a degree suffix via native slider; not a rotary input. |
| aspect-ratio | ReUI and Hamur | `AspectRatio` | Reuse. |
| attachment | ReUI and Hamur | `AttachmentList` / `FilePreview` | Reuse. |
| autocomplete | ReUI | `Autocomplete` / `ComboBox` | Reuse. Free text versus a selected value. |
| avatar | ReUI and Hamur | `Avatar` | Reuse. |
| badge | ReUI and Hamur | `Badge` | Reuse. |
| breadcrumb | ReUI and Hamur | `BreadCrumbs` | Reuse. |
| bubble | ReUI | `Message` / `ChatMessage` | Reuse. |
| button | ReUI and Hamur | `Button` | Reuse. |
| button-group | ReUI and Hamur | `ButtonGroup` | Reuse. |
| calendar | ReUI and Hamur | `Calendar` / `MonthView` | Reuse. |
| card | ReUI and Hamur | `Card` / `CardDouble` | Reuse. |
| carousel | ReUI and Hamur | `Carousel` | Reuse. |
| cascader | ReUI and Hamur | `Cascader` | Added. Progressive levels and a native full-path fallback. |
| chart | ReUI and Hamur | `BarChart` / `LineChart` / `AreaChart` / `PieChart` / `RadarChart` | Reuse. |
| checkbox | ReUI and Hamur | `Checkbox` | Reuse. |
| checkbox-group | Hamur | `CheckboxGroup` | Reuse. |
| clipboard | Hamur | `Clipboard` | Added. Copy plain text with manual fallback. |
| code-block | ReUI | `CodeBlock` / `CodeSnippet` | Reuse. |
| collapsible | ReUI and Hamur | `Accordion` | Reuse. One native disclosure, or a group sharing a name. |
| color-picker | ReUI and Hamur | `ColorPicker` | Reuse. |
| color-swatch | Hamur | `ColorSwatch` | Added. Labeled single swatch. |
| color-swatch-picker | Hamur | `PaletteField` | Added. Named palette radios. |
| combobox | ReUI and Hamur | `ComboBox` / `MultiSelect` | Reuse. |
| command | ReUI and Hamur | `CommandPalette` | Reuse. |
| context-menu | ReUI and Hamur | `ContextMenu` | Reuse. |
| currency-input | Hamur | `CurrencyInput` | Reuse. |
| data-grid | ReUI | `DataGrid` / `SortableTable` / `FilterableTable` | Reuse. Editing, grouping, sorting, filtering, sizing, pinning and selection already exist. VirtualList is separate; row/column drag and infinite loading are not claimed. |
| data-table | Hamur | `DataGrid` / `SortableTable` / `FilterableTable` | Reuse. Editing, grouping, sorting, filtering, sizing, pinning and selection already exist. VirtualList is separate; row/column drag and infinite loading are not claimed. |
| date-field | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |
| date-picker | Hamur | `DatePicker` | Reuse. |
| date-range-picker | Hamur | `DateRangePicker` | Reuse. Paired native date fields with range checks, not a shared drag-to-select grid. |
| date-selector | ReUI | `DatePicker` | Reuse. |
| date-time-field | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |
| dialog | ReUI and Hamur | `Dialog` | Reuse. |
| drawer | ReUI and Hamur | `Drawer` | Reuse. |
| dropdown-menu | ReUI and Hamur | `Menu` | Reuse. |
| editable | Hamur | `EditableField` | Added. Native named edit and submit. |
| emoji-picker | ReUI | `EmojiPicker` | Reuse. |
| empty | ReUI and Hamur | `EmptyState` | Reuse. |
| event-calendar | ReUI | `ScheduleBoard` / `Calendar` / `Agenda` | Added. Day, week, month and agenda with route-controlled views and caller-managed events. No automatic recurrence or drag-to-reschedule. |
| field | ReUI and Hamur | `FormField` / `FormGroup` | Reuse. |
| file-type | ReUI | `FilePreview` / `IconTile` | Compose. Use caller-provided type text; no MIME guessing. |
| file-upload | ReUI and Hamur | `FileUpload` / `Dropzone` | Reuse. |
| filters | ReUI | `FilterPanel` | Added. Native GET filter form; URL and validation remain host-owned. |
| floating-panel | Hamur | `Popover` | Extended. Anchored non-modal resize mode; no freeform dragging. |
| focus-trap | Hamur | `Dialog` / `Drawer` | Compose. Use native modal containment rather than a standalone focus trap. |
| form | Hamur | `FormField` / `FormGroup` / `Questionnaire` | Compose. Native form owns submission. |
| frame | ReUI | `SectionFrame` / `FieldsetFrame` / `WindowFrame` / `CardDouble` | Compose. Use the existing frame hierarchy; do not add another border system. |
| gantt | ReUI | `GanttChart` | Extended. Timeline with optional caller-supplied dependency text and task links. Drag, working-day scheduling, and rescheduling are not built in. |
| grid-list | Hamur | `GridList` | Added. Responsive native list with item links. |
| hover-card | ReUI and Hamur | `PreviewCard` | Reuse. |
| icon-stack | ReUI | `IconTile` / `Stack` | Compose. Use a connected arrangement of existing tiles rather than overlapping unreadable glyphs. |
| icon-tile | ReUI | `IconTile` | Added. |
| image-cropper | Hamur | `ImageCropper` | Added. Coordinates and preview only; host validates and applies the crop. |
| input | ReUI and Hamur | `Input` | Reuse. |
| input-group | ReUI and Hamur | `InputGroup` | Reuse. |
| input-otp | ReUI and Hamur | `OTPInput` | Reuse. |
| item | ReUI and Hamur | `ActionListItem` / `DataList` | Reuse. |
| kanban | ReUI | `KanbanBoard` | Added. Drag or native selector to move; host owns persistence. |
| kbd | ReUI and Hamur | `KeyChord` | Reuse. |
| label | ReUI and Hamur | `Label` | Reuse. |
| listbox | Hamur | `MultiSelect` / `Select` | Reuse. Native listbox; use Select with a size for single selection. |
| marker | ReUI | `Mark` / `Badge` / `PresenceIndicator` | Reuse. |
| marquee | Hamur | `Marquee` | Added. Optional text motion with visible pause and static fallback. |
| masked-input | Hamur | `MaskedInput` | Reuse. |
| media-player | Hamur | `AudioPlayer` / `VideoPlayer` | Reuse. Native controls and caption or transcript slots. |
| mention-input | Hamur | `MentionInput` | Added. Choose a caller-provided handle; no directory lookup. |
| menubar | ReUI and Hamur | `MenuBar` | Reuse. |
| message | ReUI | `Message` / `ChatMessage` | Reuse. |
| message-scroller | ReUI | `MessageScroller` | Reuse. |
| meter | Hamur | `Meter` | Reuse. |
| meter-group | Hamur | `MeterGroup` | Added. Meter and progress modes. |
| month-calendar | Hamur | `PeriodCalendar` | Added. Native option grid or range; use WeekView for a day-by-day week schedule. |
| month-field | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |
| month-picker | Hamur | `PeriodCalendar` | Added. Native option grid or range; use WeekView for a day-by-day week schedule. |
| month-range-calendar | Hamur | `PeriodCalendar` | Added. Native option grid or range; use WeekView for a day-by-day week schedule. |
| month-range-picker | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |
| native-select | ReUI and Hamur | `Select` | Reuse. |
| navigation-menu | ReUI and Hamur | `Navigation` / `MegaMenu` | Reuse. |
| number-field | ReUI and Hamur | `NumberInput` | Reuse. |
| pagination | ReUI and Hamur | `Pagination` | Reuse. |
| password-input | Hamur | `PasswordInput` | Reuse. |
| phone-input | ReUI | `PhoneInput` | Reuse. |
| popover | ReUI and Hamur | `Popover` | Reuse. |
| progress | ReUI and Hamur | `Progress` | Reuse. |
| progress-group | Hamur | `MeterGroup` | Added. Meter and progress modes. |
| qr-code | Hamur | `QrCode` | Added. Validates the matrix shape and renders it with a text fallback; caller encodes the value. |
| questionnaire | ReUI | `Questionnaire` | Reuse. |
| radio-group | ReUI and Hamur | `Radio` | Reuse. |
| range-calendar | Hamur | `DateRangePicker` | Reuse. Paired native date fields with range checks, not a shared drag-to-select grid. |
| rating | ReUI and Hamur | `Rating` | Reuse. |
| rating-display | Hamur | `RatingDisplay` | Added. |
| resizable | ReUI and Hamur | `ResizablePane` | Reuse. |
| scheduler | Hamur | `ScheduleBoard` / `Calendar` / `Agenda` | Added. Day, week, month and agenda with route-controlled views and caller-managed events. No automatic recurrence or drag-to-reschedule. |
| scroll-area | ReUI and Hamur | `ScrollView` | Reuse. |
| scrollspy | ReUI | `ScrollSpy` | Added. |
| search-field | Hamur | `SearchInput` | Reuse. |
| segment-group | Hamur | `SegmentedControl` | Reuse. |
| select | ReUI and Hamur | `Select` | Reuse. |
| separator | ReUI and Hamur | `Separator` | Reuse. |
| sheet | ReUI and Hamur | `Drawer` | Reuse. |
| sidebar | ReUI and Hamur | `Sidebar` / `SidebarLayout` | Reuse. |
| signature-pad | ReUI and Hamur | `SignaturePad` | Added. Typed alternative and pointer strokes; not identity verification. |
| skeleton | ReUI and Hamur | `Skeleton` | Reuse. |
| slider | ReUI and Hamur | `Slider` | Reuse. |
| sonner | ReUI and Hamur | `ToastStack` | Reuse. |
| sortable | ReUI | `ReorderList` | Added. Drag and keyboard buttons. No nested cross-list reorder engine. |
| sortable-list | Hamur | `ReorderList` | Added. Drag and keyboard buttons. No nested cross-list reorder engine. |
| spinner | ReUI and Hamur | `Spinner` | Reuse. |
| stepper | ReUI and Hamur | `Stepper` / `Questionnaire` | Reuse. Stepper shows progress; Questionnaire handles staged form input. |
| switch | ReUI and Hamur | `Switch` | Reuse. |
| table | ReUI and Hamur | `Table` | Reuse. |
| tabs | ReUI and Hamur | `Tabs` | Reuse. |
| tag-group | Hamur | `TagGroup` | Added. Optional native form removal intent. |
| tags-input | Hamur | `TagInput` | Reuse. |
| textarea | ReUI and Hamur | `Textarea` | Reuse. |
| textarea-autosize | Hamur | `Textarea` | Extended. Opt-in autosize; browsers without field-sizing keep native resize. |
| time-field | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |
| time-picker | ReUI | `TimePicker` | Reuse. |
| timeline | ReUI | `Timeline` / `IncidentTimeline` | Reuse. |
| timer | Hamur | `Timer` | Added. Elapsed or countdown with pause and reset. |
| toast | Hamur | `Toast` | Reuse. |
| toggle | ReUI and Hamur | `Toggle` | Reuse. |
| toggle-group | ReUI and Hamur | `SegmentedControl` | Reuse. |
| toolbar | Hamur | `Toolbar` | Reuse. |
| tooltip | ReUI and Hamur | `Tooltip` | Reuse. |
| tour | Hamur | `Tour` | Added. Non-modal step navigation, not an element spotlight overlay. |
| trace | ReUI | `AgentTrace` / `ToolCall` / `ToolResult` / `SequenceViewer` | Reuse. |
| transfer-list | Hamur | `TransferList` | Reuse. |
| tree | ReUI and Hamur | `TreeView` / `DirectoryTree` | Reuse. |
| tree-select | Hamur | `TreeSelect` | Reuse. |
| week-calendar | Hamur | `PeriodCalendar` | Added. Native option grid or range; use WeekView for a day-by-day week schedule. |
| week-picker | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |
| year-calendar | Hamur | `PeriodCalendar` | Added. Native option grid or range; use WeekView for a day-by-day week schedule. |
| year-field | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |
| year-picker | Hamur | `PeriodCalendar` | Added. Native option grid or range; use WeekView for a day-by-day week schedule. |
| year-range-calendar | Hamur | `PeriodCalendar` | Added. Native option grid or range; use WeekView for a day-by-day week schedule. |
| year-range-picker | Hamur | `PeriodField` | Added. Native input or input pair; year uses numbers. Host verifies ordering. |


## Building blocks from these primitives

- **Operations board:** use `FilterPanel` for caller-owned queries, `KanbanBoard` for stage changes, and `ReorderList` when ordering within a single queue matters.
- **Planning:** use `ScheduleBoard` for view navigation; pair `PeriodCalendar` with native `PeriodField` input when it helps; use `GanttChart` for dates, dependencies and task links. The scheduling engine, time zones and actual changes stay with the application.
- **Review intake:** compose `Cascader`, `EditableField`, and `MentionInput` in the appropriate native forms. Use `SignaturePad` only when the host actually needs a recorded mark and can explain how it is handled.

See the [component API](API.md), [consumer workflow](CONSUMER-WORKFLOW.md), and the [previous crosswalk](REFERENCE-COMPONENT-CROSSWALK.md) for import and implementation details.
