# React Aria pattern crosswalk

Reviewed all 60 top-level component and utility pages and all seven example compositions listed in [Adobe’s React Aria Components index](https://react-aria.adobe.com/llms.txt). Repeated hooks, test pages, supporting guides, articles and release notes are separated below. This is a catalog and interaction audit, not a claim of complete Adobe API parity. No React, theme package, copied source or asset is added.

## Components and utilities

| Adobe reference | Astro TUI coverage or deliberate boundary |
| --- | --- |
| [Autocomplete](https://react-aria.adobe.com/Autocomplete.md) | Existing: Autocomplete and ComboBox. |
| [Breadcrumbs](https://react-aria.adobe.com/Breadcrumbs.md) | Existing: BreadCrumbs. |
| [Button](https://react-aria.adobe.com/Button.md) | Existing: native Button and ActionButton. |
| [Calendar](https://react-aria.adobe.com/Calendar.md) | Existing: Calendar/MonthView for date links and display; DatePicker for selecting one date. RangeCalendar for two dates. |
| [Checkbox](https://react-aria.adobe.com/Checkbox.md) | Existing: Checkbox. |
| [CheckboxGroup](https://react-aria.adobe.com/CheckboxGroup.md) | Existing: CheckboxGroup. |
| [ColorArea](https://react-aria.adobe.com/ColorArea.md) | Added: ColorChannels plane; HSL saturation and lightness matrix with exact native fields. Not a general RGB/HSB plane. |
| [ColorField](https://react-aria.adobe.com/ColorField.md) | Added: ColorField, a labeled hex text field with native format validation. |
| [ColorPicker](https://react-aria.adobe.com/ColorPicker.md) | Existing: native ColorPicker; palette and HSL controls can be composed without a shared React context. |
| [ColorSlider](https://react-aria.adobe.com/ColorSlider.md) | Added: native HSL channel sliders in ColorChannels. |
| [ColorSwatch](https://react-aria.adobe.com/ColorSwatch.md) | Existing: ColorSwatch with text and hex value. |
| [ColorSwatchPicker](https://react-aria.adobe.com/ColorSwatchPicker.md) | Existing: PaletteField, a named native radio group. |
| [ColorWheel](https://react-aria.adobe.com/ColorWheel.md) | Added: ColorChannels wheel, a click-to-set hue shortcut with an independent keyboard-operable native slider. |
| [ComboBox](https://react-aria.adobe.com/ComboBox.md) | Existing: ComboBox, with native fallback and documented keyboard behavior. |
| [DateField](https://react-aria.adobe.com/DateField.md) | Existing native date input via DatePicker. Browser segmentation is not replaced with React date segments. |
| [DatePicker](https://react-aria.adobe.com/DatePicker.md) | Existing: DatePicker. |
| [DateRangePicker](https://react-aria.adobe.com/DateRangePicker.md) | Existing: DateRangePicker for a validated native pair; new RangeCalendar for enhanced visual selection. |
| [Disclosure](https://react-aria.adobe.com/Disclosure.md) | Existing: native details and Accordion. |
| [DisclosureGroup](https://react-aria.adobe.com/DisclosureGroup.md) | Existing: multiple Accordions; set the same native details name for exclusive expansion or omit it for independent disclosures. |
| [DropZone](https://react-aria.adobe.com/DropZone.md) | Existing: Dropzone and FileUpload; host validates and submits files. |
| [FileTrigger](https://react-aria.adobe.com/FileTrigger.md) | Existing: FileUpload and native file input; no wrapper pretending to own the OS file dialog. |
| [FocusRing](https://react-aria.adobe.com/FocusRing.md) | Existing: tokenized focus-visible and focus-within, not an extra wrapper. |
| [FocusScope](https://react-aria.adobe.com/FocusScope.md) | Native dialogs handle modality and focus, with tested restoration. Global React scope and custom focus containment are not ported. |
| [Form](https://react-aria.adobe.com/Form.md) | Existing: native form with FormField, FormGroup, FormError and JourneyBlock. Host handles errors, authorization and submission. |
| [GridList](https://react-aria.adobe.com/GridList.md) | Extended: GridList with native checkboxes or radios and independent links. Deliberately keeps list semantics rather than copying nested grid-widget navigation. |
| [Group](https://react-aria.adobe.com/Group.md) | Existing: FormGroup, FieldsetFrame, ButtonGroup and named native groups as appropriate. |
| [Link](https://react-aria.adobe.com/Link.md) | Existing: native anchor and link-mode Button. No SPA routing dependency. |
| [ListBox](https://react-aria.adobe.com/ListBox.md) | Existing: Select visibleRows and MultiSelect; delegates keyboard behavior to the browser. |
| [Menu](https://react-aria.adobe.com/Menu.md) | Existing: Menu, ContextMenu and MenuBar; a navigation disclosure is a different pattern. |
| [Meter](https://react-aria.adobe.com/Meter.md) | Existing: Meter and MeterGroup. |
| [Modal](https://react-aria.adobe.com/Modal.md) | Existing: Dialog and Drawer, built on native dialog. |
| [NavigationTree](https://react-aria.adobe.com/NavigationTree.md) | Extended: DirectoryTree mode=navigation with current links and expanded ancestors. TreeView remains available separately for application tree navigation. |
| [NumberField](https://react-aria.adobe.com/NumberField.md) | Existing: NumberInput, QuantityInput and CurrencyInput. No general localized parser package. |
| [Popover](https://react-aria.adobe.com/Popover.md) | Existing: Popover; content, disclosure state, and Escape ownership are documented. |
| [PortalProvider](https://react-aria.adobe.com/PortalProvider.md) | Native modal top layer or scoped disclosure. No React portal provider. |
| [PreviewTrigger](https://react-aria.adobe.com/PreviewTrigger.md) | Existing: PreviewCard, with explicit disclosure and transient dismissal. |
| [ProgressBar](https://react-aria.adobe.com/ProgressBar.md) | Existing: Progress, MultiProgress and ProgressCircle. |
| [RadioGroup](https://react-aria.adobe.com/RadioGroup.md) | Existing: Radio with a shared name and options in a fieldset. |
| [RangeCalendar](https://react-aria.adobe.com/RangeCalendar.md) | Added: one-month interactive date range grid plus named native date controls. Host links choose other displayed months. No non-Gregorian calendar engine. |
| [SearchField](https://react-aria.adobe.com/SearchField.md) | Existing: SearchInput and host-controlled result collections. |
| [Select](https://react-aria.adobe.com/Select.md) | Existing: Select and ComboBox. |
| [Separator](https://react-aria.adobe.com/Separator.md) | Existing: Separator and Divider. |
| [Sheet](https://react-aria.adobe.com/Sheet.md) | Existing: bottom Drawer. No swipe dependency or gesture-only exit. |
| [Slider](https://react-aria.adobe.com/Slider.md) | Existing: Slider and Range. ColorChannels reuses native range behavior. |
| [SSRProvider](https://react-aria.adobe.com/SSRProvider.md) | Not applicable: Astro renders markup and the browser enhances native controls. No React ID or hydration context. |
| [Switch](https://react-aria.adobe.com/Switch.md) | Existing: Switch and Toggle. |
| [Table](https://react-aria.adobe.com/Table.md) | Existing: Table, DataGrid, SortableTable, FilterableTable and TreeTable; feature sets differ. |
| [Tabs](https://react-aria.adobe.com/Tabs.md) | Existing: Tabs and no-JS ordinary sections. Swipe navigation is not required. |
| [TagGroup](https://react-aria.adobe.com/TagGroup.md) | Existing: TagGroup and TagInput for removable, form-owned tags. |
| [TextField](https://react-aria.adobe.com/TextField.md) | Existing: Input or Textarea with FormField. |
| [TimeField](https://react-aria.adobe.com/TimeField.md) | Existing: native TimePicker and TimeRangePicker. No custom localized time segments. |
| [Toast](https://react-aria.adobe.com/Toast.md) | Existing: Toast and ToastStack; optional status messages have meaning independent of style. |
| [ToggleButton](https://react-aria.adobe.com/ToggleButton.md) | Existing: Toggle or ActionButton with host-owned state. |
| [ToggleButtonGroup](https://react-aria.adobe.com/ToggleButtonGroup.md) | Existing: SegmentedControl for exclusive choice, CheckboxGroup for independent choices. |
| [TokenField](https://react-aria.adobe.com/TokenField.md) | Existing: TagInput for typed, removable tokens; not a rich-text tokenizer. |
| [Toolbar](https://react-aria.adobe.com/Toolbar.md) | Existing: Toolbar and ActionBar with native focusable controls. A named group is not an ARIA roving toolbar. |
| [Tooltip](https://react-aria.adobe.com/Tooltip.md) | Existing: Tooltip; not for interactive content. |
| [Tree](https://react-aria.adobe.com/Tree.md) | Existing: TreeView for supported application trees, DirectoryTree for disclosure content. |
| [Virtualizer](https://react-aria.adobe.com/Virtualizer.md) | Existing: VirtualList, fixed-height display-row windowing with a full no-script list. Interactive rows and remote data use native collections with host pagination. |
| [VisuallyHidden](https://react-aria.adobe.com/VisuallyHidden.md) | Existing: sr-only CSS for content available to assistive tech. Reveal focusable hidden controls when focused, such as SkipLink. |

## Example compositions

| Adobe example | TUI composition |
| --- | --- |
| [Emoji Picker](https://react-aria.adobe.com/examples/emoji-picker.md) | Existing EmojiPicker; scope the picker to its host input and never use an emoji as the only label. |
| [Filterable CRUD Table](https://react-aria.adobe.com/examples/crud.md) | Existing DataGrid for filter, sort, selection and local validation/edit interaction. Host owns create, deletion and persistence. |
| [iOS List View](https://react-aria.adobe.com/examples/ios-list.md) | GridList rows with native selection, Navigation/DirectoryTree, and a labeled menu or button for row actions. Swipe-only actions are not copied. |
| [Kanban Board](https://react-aria.adobe.com/examples/kanban.md) | Existing KanbanBoard and platform kanban blocks; hosts can expose equivalent explicit move commands instead of gesture-only behavior. |
| [Photo Library](https://react-aria.adobe.com/examples/photos.md) | Existing ImageGallery and Lightbox for viewing, optional selectable GridList alongside for selection. No gallery-specific drag/drop engine. |
| [Ripple Button](https://react-aria.adobe.com/examples/ripple-button.md) | Existing button and terminal pressed/focus tokens; decorative ripple is not a separate component. |
| [Swipeable Tabs](https://react-aria.adobe.com/examples/swipeable-tabs.md) | Existing Tabs with keyboard and ordinary no-script content. Native tab selection stays available; no swipe-only action. |

## Layout, theming and supporting guidance

- [Styling](https://react-aria.adobe.com/styling.md), [customization](https://react-aria.adobe.com/customization.md) and [collections](https://react-aria.adobe.com/collections.md): keep state separate from appearance, maintain logical order, and give focus its own visible mark. Each composition uses the canonical 6 / 1.5 / 1 frame hierarchy where applicable, theme roles rather than local palettes, and native controls on narrow layouts. HSL preview colors represent user data, not theme tokens.
- The 71 hooks are implementation references, not 71 extra UI exports. Use native form semantics, CSS focus states, delegated events scoped to the relevant component, Intl where supported, and host-owned list data. The ten internationalized date/number pages cover utilities not shipped by this Astro library; calendar selection here is Gregorian civil dates with locale-formatted labels. Native inputs may format per browser locale.
- Setup, SSR, portal, AI, test, release and blog entries document React integration or product history, not installable layouts here. For sortable or movable items, [Adobe’s drag/drop guidance](https://react-aria.adobe.com/dnd.md) informs the project preference for explicit, usable move actions; keyboard and single-pointer alternatives must be provided where a drag interaction is added.
- The [accessibility contract](../../design/ACCESSIBILITY.md) uses [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) for semantics, [ARIA in HTML](https://www.w3.org/TR/html-aria/) for allowed native roles, [APG](https://www.w3.org/WAI/ARIA/apg/) for interaction guidance, and [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) as the outcome target. Automated checks are limited evidence, not certification.

## Try the compositions

Preview /interaction-workbench/ or install `block/aria-palette-controls`, `block/aria-scheduling-window`, or `block/aria-collection-desk` through the existing registry. The examples do not save changes. Caller data is required for installed blocks. RangeCalendar uses one Tab entry for the enhanced grid, arrows, Home/End and native activation; the two input fields remain usable without JavaScript. Month links and final availability validation are host-owned. ColorChannels provides full keyboard access through labeled sliders; a click on the graphic is a shortcut, not an additional focus stop. DirectoryTree navigation is a native disclosure nav, not an ARIA tree.
