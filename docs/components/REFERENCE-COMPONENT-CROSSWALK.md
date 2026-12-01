# Reference component crosswalk

The [9ui catalog](https://www.9ui.dev/docs/components/accordion) and [UIAble catalog](https://uiable.com/components/button-group) are references for capabilities, not source, styling, dependency or API parity. Use the canonical Astro exports below. The TUI catalog does not need a second export just because a reference calls it something else.

## Coverage

| Requested capability | Canonical implementation |
| --- | --- |
| Accordion | `Accordion`; repeat a common `name` for exclusive expansion, omit it for independent expansion. |
| Alert Dialog | `Dialog variant="alert"`; supply description and a caller-owned `action` slot. |
| Alert | `Alert` |
| Aspect Ratio | `AspectRatio` |
| Attachment | `AttachmentList` for linked rows or `FilePreview` for detailed output. |
| Autocomplete | `Autocomplete` for suggestions without restricting input; `ComboBox` for choosing a known value. |
| Avatar | `Avatar` |
| Badge | `Badge` |
| Breadcrumb / Breadcrumbs | `BreadCrumbs` |
| Bubble | `Message` or `ChatMessage`. Use the existing author/speaker and tone treatments rather than rounded speech bubbles. |
| Button | `Button` |
| Button Group | `ButtonGroup`; compose native `Button` children. |
| Calendar | `Calendar` (overview) or `MonthView`, `WeekView`, and `DayView` for more detailed schedules. |
| Card | `Card`; use `CardDouble` for the outer workspace only. |
| Carousel | `Carousel` |
| Chart | Select the semantic chart, such as `BarChart`, `LineChart`, `AreaChart`, or `ScatterPlot`. |
| Checkbox | `Checkbox` |
| Checkbox Group | `CheckboxGroup` |
| Collapsible | One `Accordion` is already a native disclosure; no separate alias. |
| Combobox | `ComboBox` |
| Command | `CommandPalette` |
| Context Menu | `ContextMenu` |
| Coupon | `DiscountCode` for applying a code; `PriceDisplay` for price/discount presentation. Caller owns calculation and redemption. |
| Data Table | `DataGrid` for sorting/filtering/selection; `SortableTable` or `FilterableTable` when only one behavior is needed; `Table` for static data. |
| Date Picker | `DatePicker`; `DateRangePicker` for ranges. |
| Dialog | `Dialog` |
| Drawer | `Drawer` |
| Dropdown Menu | `Menu` for links or slotted actions; use native disclosure keys and Escape. |
| Emoji Picker | `EmojiPicker`; supply labeled Unicode options and optional search keywords. No bundled emoji database. |
| Empty | `EmptyState` |
| Field | `FormField`, with `Label` and `FormError` for standalone pieces. |
| Form | Native `form` with `FormField` and `FormGroup`; use `StagedForm` when staging edits and `Questionnaire` for multi-step intake. |
| Hover Card / Preview Card | `PreviewCard` with mouse preview and explicit keyboard/touch disclosure. |
| Input | `Input` |
| Input Group | `InputGroup` with before/after addons and a named native field. |
| Input OTP | `OTPInput` |
| Item | `ActionListItem` for actionable rows; `DataList` for label/value rows. |
| Kbd | `KeyChord`; pass one key for a single hint. |
| Label | `Label` |
| List Group | `ActionList` / `ActionListItem`; use `DataList` for read-only data. |
| Marker | `Mark` for text highlighting; `Badge` or `PresenceIndicator` for labeled status. |
| Menubar | `MenuBar` |
| Message | `Message` |
| Message Scroller | `MessageScroller`; compose `Message` or `ChatMessage` children. The caller owns pagination and message transport. |
| Meter | `Meter` |
| Native Select | `Select` is native; `ComboBox` is the searchable alternative. |
| Navigation Menu | `Navigation` for single-level links; `MegaMenu` for grouped navigation. |
| Number Field | `NumberInput` |
| Pagination | `Pagination` |
| Phone Input | `PhoneInput`; optionally submit a separate country calling code. Server normalization remains caller-owned. |
| Popover | `Popover` |
| Progress | `Progress` |
| Questionnaire | `Questionnaire`; enhanced step navigation with a complete native form fallback. |
| Radio / Radio Group | `Radio` is the named options group. Provide one option when appropriate, or use a labeled native radio in a caller-owned form. |
| Resizable | `ResizablePane` |
| Scroll Area | `ScrollView` |
| Select | `Select` |
| Separator | `Separator` |
| Sheet | `Drawer` with left, right, or bottom placement. |
| Sidebar | `Sidebar` or `SidebarLayout` |
| Skeleton | `Skeleton` |
| Slider | `Slider` |
| Sonner | `ToastStack` and `Toast` cover dispatch, stacking and dismissal. No Sonner dependency, implicit timers, or promise tracking. |
| Spinner | `Spinner` |
| Switch | `Switch` |
| Table | `Table` |
| Tabs | `Tabs` |
| Textarea | `Textarea` |
| Timeline | `Timeline`; use `IncidentTimeline` for operations events. |
| Toast | `Toast` (individual notice) |
| Toggle | `Toggle` |
| Toggle Group | `SegmentedControl`; native radio controls by default, or `multiple` for native checkboxes and repeated form values. |
| Toolbar | `Toolbar` |
| Tooltip | `Tooltip` for simple text help, not interactive content. |
| Tree View | `TreeView` |
| Typography | `Heading`, `Text`, and `TypographyBlock`. |

## Compose before making a block

Pick exports and data first, then connect them in a genuine workflow. An intake block can combine `Questionnaire`, `PhoneInput`, and field primitives; a log viewer can combine `ButtonGroup`, `MessageScroller`, and `ToastStack`. Blocks should own layout, not duplicate those behaviors. Use the [component API](API.md) to pick stable props and slots, and the [registry workflow](CONSUMER-WORKFLOW.md) to install only the needed parts.

For larger workbenches use the [normative contract](../../CONCEPT.md): 6px double workspace frame (2px / 2px / 2px), 1.5px region and 1px seams. Individual components use square 1px shared rules, semantic tokens, and no decorative radius or shadows.

## Browser specimens from the reference expansion

The [reference patterns page](/reference-patterns/) adds three 9ui disclosure
states (independent, exclusive, unavailable) and the five publicly described
UIAble Button Group patterns (horizontal, vertical, named icon controls,
single selection and split action). It also covers nine button specimens, five
alerts, and two dialog patterns from 9ui. These are 24 live specimens, not
24 new exports. Each has a screenshot and stable preview fragment in
[`reference-patterns.json`](/reference-patterns.json).

The disabled Accordion branch renders a noninteractive status row and no
hidden slot content. A direct-child Menu now joins a ButtonGroup seam while
keeping its native disclosure and link behavior. The UIAble public category
advertises 15 examples; these five do not certify parity for its other ten.

### 9ui Resizable

[Reference](https://www.9ui.dev/docs/components/resizable) · [Canonical registry](/r/resizable-pane.json)

| Pattern | quesTUI preview | Implementation |
| --- | --- | --- |
| Existing inline split | [Horizontal range](/reference-patterns/#panes-inline) | Original default retained; responsive stack. |
| Vertical example | [Block-axis split](/reference-patterns/#panes-block) | One canonical component, opt-in block axis; tracks grow to preserve content minimums. |
| Nested overview | [Nested split](/reference-patterns/#panes-nested) | Independent controls and store keys; each instance owns its range and handle. |
| With handle | [Sidebar grip](/reference-patterns/#panes-handle) | Optional pointer capture on the grip; the labeled native range provides keyboard and single-click/tap alternatives. |

Without script the initial panes are still visible and the inactive controls are not shown. Use distinct `persistKey` values when independently saving nested pane positions.
