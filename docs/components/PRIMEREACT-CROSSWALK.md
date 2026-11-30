# PrimeReact pattern audit

Reviewed the 78 distinct styled-component entries in [PrimeReact’s component index](https://primereact.dev/llms.txt) against the [full documentation](https://primereact.dev/llms-full.txt) and this library’s source and previews. Named matches are behavioral starting points, not claims of API or feature parity. React hooks, providers, frameworks, themes and duplicate styled/primitive entries are not counted. No PrimeReact code or assets are included.

## What changed

- **ImageCompare**: an inspectable visual diff with a native range and two fully visible images without JavaScript. Use matching aspect ratios and framing. Supply informative alt text for both. Pointer interaction uses the standard range, not a separate hover or drag-only target.
- **TreeTable**: a native table with column and row headers. Real buttons expand branches and keep descendant state when a parent closes. All rows remain visible without JavaScript. It deliberately does not claim the ARIA treegrid pattern or keyboard contract.
- **Slider** gets a **dial** appearance. The arc is a visual readout, not a second control. The native range owns the accessible name, keyboard, value and form reset.
- **Select** gets **visibleRows** for the native listbox pattern; use native `multiple` when appropriate.
- **FormField** gets **inset** styling with a persistent label. Directly slot one text-like control. Link helper text and errors with `aria-describedby`, and use `aria-invalid` for a rejected value.

The [Comparison Workbench](/comparison-workbench/) shows all five together. It uses local synthetic data and images. No service is connected.

## Component crosswalk

| PrimeReact | Astro TUI coverage or boundary |
| --- | --- |
| Accordion | Accordion |
| AnimateOnScroll | Reveal for opt-in reveal motion; no parity claim about scroll observers |
| AutoComplete | Autocomplete, ComboBox |
| Avatar | Avatar |
| Badge | Badge |
| Breadcrumb | BreadCrumbs |
| Button | Button |
| ButtonGroup | ButtonGroup |
| Card | Card |
| Carousel | Carousel |
| Checkbox | Checkbox |
| CheckboxGroup | CheckboxGroup |
| Chip | Tag, TagGroup, TagInput |
| Compare | ImageCompare (added): horizontal or vertical reveal with two-image fallback |
| ContextMenu | ContextMenu |
| DataTable | DataGrid, Table, SortableTable, FilterableTable; advanced features depend on the export |
| DataView | GridList accepts tiles or rows; switching, querying and pagination are host-owned |
| DatePicker | DatePicker, DateRangePicker |
| Dialog | Dialog |
| Divider | Divider, Separator |
| Drawer | Drawer |
| Fieldset | FieldsetFrame, FormGroup |
| FileUpload | FileUpload, Dropzone; submission is host-owned |
| FloatLabel | FormField retains a visible label. Animated floating labels are not ported. |
| Fluid | Input and Textarea fill their available lane. Compose with Grid or Stack for groups. |
| FocusTrap | Native modal Dialog and Drawer manage modal focus. No standalone React-equivalent trap. |
| Gallery | ImageGallery, Carousel, Lightbox |
| IconField | InputGroup with a before or after slot; decorative icons are caller-owned. |
| IftaLabel | FormField appearance=inset (added): persistent top-aligned in-field label |
| Inplace | EditableField: native disclosure with caller-owned form handling |
| InputColor | ColorPicker |
| InputGroup | InputGroup |
| InputMask | MaskedInput |
| InputNumber | NumberInput, CurrencyInput |
| InputOtp | OTPInput |
| InputPassword | PasswordInput |
| InputTags | TagInput |
| InputText | Input |
| KeyFilter | Native constraints, inputmode and host validation. No general keystroke blocker that can interfere with IME, paste or navigation. |
| Knob | Slider appearance=dial (added): auxiliary gauge driven by the native slider; no custom circular drag target |
| Label | Label, FormField |
| Listbox | Select visibleRows (added), native multiple, and MultiSelect; no custom typeahead engine |
| Menu | Menu, MenuBar, ContextMenu |
| Message | Message, Alert, StatusMessage |
| MeterGroup | MeterGroup |
| NavigationMenu | Navigation, MegaMenu |
| OrderList | ReorderList |
| OrganizationChart | OrgChart |
| OverlayManager | Native dialog lifecycle plus scoped Popover and menu ownership. No global manager, provider, or programmatic React overlay API. |
| Paginator | Pagination, PageNavigation |
| Panel | PanelGroup, SectionFrame |
| PickList | TransferList |
| Popover | Popover |
| ProgressBar | Progress |
| ProgressSpinner | Spinner, Loader |
| RadioButton | Radio, RadioGroup |
| Rating | Rating, RatingDisplay |
| ScrollArea | ScrollView |
| Select | Select, ComboBox |
| Sidebar | Sidebar, Drawer |
| Skeleton | Skeleton |
| Slider | Slider, Range |
| SpeedDial | Compose Popover panel with ActionList and ActionListItem. No fixed radial action UI. |
| Splitter | ResizablePane, SplitLayout |
| Stepper | Stepper, StagedForm |
| Tabs | Tabs |
| Tag | Tag |
| Terminal | TerminalOutput, TerminalWindow; caller owns command interpretation |
| Textarea | Textarea |
| Timeline | Timeline |
| Toast | Toast, ToastStack |
| ToggleButton | Toggle, ActionButton for externally managed pressed state |
| ToggleButtonGroup | SegmentedControl for exclusive choices; CheckboxGroup for independent choices |
| ToggleSwitch | Switch |
| Toolbar | Toolbar, ActionBar |
| Tooltip | Tooltip |
| Tree | TreeView, DirectoryTree |
| TreeTable | TreeTable (added): readable hierarchical data table with native disclosure buttons. Sorting, selection, editing and treegrid navigation are outside this contract. |

## Integration boundary

Use native controls and the project’s [accessibility contract](../../design/ACCESSIBILITY.md). For clustered actions, prefer a labeled Popover panel with actual links or form buttons. Queries, exports, update requests, file transfers, and command execution remain with the host. The catalog installation and component playgrounds are the supported starting points; this crosswalk is not a compatibility layer.
