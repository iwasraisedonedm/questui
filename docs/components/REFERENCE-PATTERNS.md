# Reference patterns

Open `/reference-patterns/` in the docs site to try the components. The previews show original Astro compositions using quesTUI’s semantic tokens, square frames and native controls. Check the production recipe for usable variants; a preview is not an installation method.

The gallery contains 600 matched versions: 155 from 9ui and 445 from UIAble. The [source ledger](reference-coverage.csv) records distinct upstream IDs, preview anchors, individual screenshots and applicable registry files. Additional non-matched studies are not included in that count. Entries not inspected and built remain pending.

The 9ui inventory is pinned to `ae5f53d181b0fd0a63198b8f52adfd621f317361`. UIAble examples were matched to named public render records. Samples use local data and do not perform account changes, send messages or call outside services.

## Verification and handoff

Run `pnpm build` and open the Astro docs preview. Compare the `/reference-patterns.json` endpoint with the ledger, confirm each affected screenshot and registry URL, and check changed keyboard interactions and responsive layouts. Preserve existing demo anchors.

Deliver updates through a checked pull request to the canonical GitHub repository. Commit the production implementation, supporting assets and one rendered screenshot per converted source ID at the ledger's repository paths. A ZIP does not substitute for committed assets.

## Production variant gate

A source match, screenshot, or link to a base primitive alone is not a
production variant. Count a variant as production only when consumers can
reproduce its exact appearance and behavior using a documented package API or
a registry-owned composition, without importing the docs app or relying on
sample data, gallery anchors, or simulated outcomes. Use real inputs and leave
domain actions to the consumer. Verify a standalone consumer before changing
the count. Gallery previews and screenshots stay available for discovery.

The reference index exposes the exact install recipe in `production`, or
`null` when the entry is not installable. Count source-matched variants once,
not as new standalone exports.

| Package API | Installed reference variants |
| --- | ---: |
| `Button` tone and treatment | 28 |
| `Alert` tone, treatment, and optional icon slot | 30 |
| `Badge` tone and treatment | 28 |
| `Progress` tone | 7 |
| `Heading` compact visual levels | 6 |
| `Spinner` caller-labeled loading modes | 7 |
| Native Button and static Alert recipes | 18 |
| Native Checkbox and Switch recipes | 11 |
| 9ui Badge, Meter, AspectRatio and SegmentedControl recipes | 9 |
| Native FormField compositions with Input and Textarea | 16 |
| Native Radio, CheckboxGroup, and Select recipes | 13 |
| Native InputGroup addon compositions | 14 |
| Native Avatar portraits, fallbacks, sizes, and group compositions | 14 |
| AspectRatio, Separator, and Skeleton compositions | 9 |
| Native data-driven chart recipes | 5 |
| KeyChord compositions, native Accordion, and Timeline | 10 |
| Measured Progress and pending Spinner compositions | 10 |
| Native labels, table, date field, and content surfaces | 10 |
| App-controlled pressed Button recipes | 9 |
| Semantic TypographyBlock and compact table recipes | 11 |
| Native structured fields and grouped input compositions | 14 |
| Badge compositions and named native selects | 14 |
| Loading layouts, native Switch recipes, and connected ButtonGroup actions | 14 |
| Tab appearances and native select / slider choices | 9 |
| Single-field OTP with installable decorative mirrors | 11 |
| Native phone, range, and pending Spinner recipes | 11 |
| ActionList entity and item compositions | 15 |
| Inline notices with native dismissal and caller actions | 12 |
| Native checkbox collections, sizes, tones, and select-all groups | 5 |
| Native breadcrumb trails and scroll regions | 4 |
| Native input layouts, validation, search and form compositions | 8 |
| Editable ComboBox selection, highlight, clear and error recipes | 7 |
| EmptyState media, surfaces, search, and native file recipes | 8 |
| Button sizes, icons, link actions, pending, unread and copy | 9 |
| Connected conversation commands, task popover, and real clipboard actions | 3 |
| Choice cards, verification, and responsive profile fields | 3 |
| Compact display and selection calendars | 6 |
| Native date selections, inline calendars, and named time controls | 11 |
| Date range calendars and native paired date inputs | 3 |
| Grouped and inline-completion ComboBox recipes | 3 |
| Native Switch appearance, sizes, tones, and motion | 5 |
| Native toggle group outlines, icons, sizes, spacing, orientation, and disabled options | 6 |
| Native measured Progress, visible values, fills, and steps | 7 |
| Command palettes with live link results, dialogs, groups, bounded scroll, developer routes, scoped shortcuts and category/sort controls | 10 |
| InputGroup copy, messages, integrated labels, submit intents and help | 6 |
| Grouped bar, comparative radar, and independently scaled radial bars | 3 |
| Native Slider rating and exact-value companion | 2 |
| Rich native Select options, clear actions, and removable selection tags | 6 |
| Shared-track native Range and price distribution | 3 |
| Native Textarea submission, count and feedback | 3 |
| Selectable tables and task checklists | 2 |
| Native collapsible, horizontal and status timelines | 3 |
| Separator link groups and responsive metric strips | 2 |
| ButtonGroup icon actions, stacked navigation, and split disclosure | 3 |
| Connected QuantityInput field and ButtonGroup reaction row | 2 |
| NumberInput with step buttons and scrub grip | 1 |
| Form-owned dismissible badge and keyboard hint tooltip | 2 |
| Native share popover with a selectable clipboard field | 1 |
| Directional tooltip with four placements | 1 |
| Compact page navigation with labeled directions and an ellipsis | 1 |
| Invite card with member list, named form, and share link | 1 |
| Profile form with two named fields, hints, and errors | 1 |
| Feedback sheet and four-sided native modal placements | 2 |
| Bottom feedback drawer with clearable star rating and review | 1 |
| Free-text Autocomplete: suggestions, groups, result caps, highlight, inline completion and fuzzy matching | 6 |
| Range calendar with caller-owned daily details and month/year caption | 1 |
| Native appointment calendar dialog with confirmed draft and date-field fallback | 1 |
| Persian Solar Hijri calendar with native ISO date field | 1 |
| Event markers with borders, dividers, icons, native actions and status | 7 |
| Bounded, looped, two-up, thumbnail, and vertical scroll carousels | 5 |
| Scoped theme switches: animated treatments and direct light/dark shortcuts | 2 |
| ComboBox popup search, detailed options, and operator portraits | 4 |
| Searchable MultiSelect with removable chips and optional checkbox indicators | 3 |
| Searchable MultiSelect with native dialog confirmation for new labels | 1 |
| Inline and end-aligned ToastStack: status, action, promise and semantic color | 8 |
| ResizablePane vertical, nested two-axis, and marked-grip compositions | 3 |
| Nested ButtonGroup composers with native attachments and alternate drafts | 2 |
| ButtonGroup formatting row with named font and style controls | 1 |
| SegmentedControl tool palette with optional motion and font-weight samples | 2 |
| Portrait account disclosure and linked avatar row with keyboard name hints | 2 |
| Native color swatches and nine independent radio field configurations | 2 |
| Button interaction wipes, square border trace, and social links with separators | 4 |
| Button generation, sync feedback and scoped theme toggle | 3 |
| Replayable Typewriter heading and paired-signal Badges | 2 |
| PhoneInput regional format, readouts, validation, and native form recipes | 6 |
| Scrollable, nested, and safe destructive Dialog compositions | 3 |
| OTP entry feedback and cancellable Spinner empty state | 2 |
| Caller-driven asynchronous Autocomplete | 1 |
| Virtualized Autocomplete with full-source filtering | 1 |
| Site disclosures, linked tooltip, controlled pin and animated reactions | 4 |
| Date-of-birth picker with bounded month/year navigation and relative phrase date entry | 2 |
| Native Select with selected-row alignment | 1 |
| Searchable emoji grids, inline and in a popover | 2 |
| Avatar autocomplete combobox with a grouped grid popup | 1 |
| Composed brief and file-explorer toolbars | 2 |
| Collaborative command palette with role and status | 1 |
| Application menu with context, menubar, and media controls | 3 |
| **Total** | **598 of 600** |

Source matches without an install recipe are not production variants. Continue with
typed props or registry-owned compositions, rather than exposing gallery
components or merely renaming their install links.


### Avatar composition

The Avatar recipes take caller-owned image URLs, names and initials.
When no portrait is available, use the named `fallback` slot for a decorative
placeholder and an accessible name on Avatar. For groups, use one `Avatar`
per list item. For an overflow disclosure, put remaining people in native
`details`; the summary shows the real number of additional people. Use
`Badge` next to Avatar for caller-owned status or unread counts.


### Empty state composition

Render EmptyState only when caller data requires it. The media slot replaces
the decorative glyph and accepts named portraits or a decorative illustration.
Use headingLevel to fit the host document outline. The actions slot contains
real links or forms: a named GET search sends the query to your search route,
clear returns to the unfiltered result set, and an explicitly labeled native
file field is usable without script. Only promise an upload if the caller
supplies a multipart endpoint and submit action.


### Date selection composition

DatePicker uses a labeled native date input as the submitted value. Inline
presentation keeps the enhanced grid visible; outside days and right-aligned
navigation are configurable. Keep real date bounds and availability in the
caller. Disabled dates cannot be chosen in the grid. A manually entered
blocked date is rejected when scripting is available; always repeat validation
on the server, especially for native fallback requests. Named TimePicker
fields carry wall-clock times separately from ISO calendar dates.


### Essential button recipes

Use link styling for a native Button action or a genuine href; appearance
does not choose the element's semantics. Text and icon-only Buttons share
the same size scale, from xs through lg. Name icon-only controls. Bind
pending to real host work, show progress text, and omit duplicate status
announcements from decorative spinners. Bind attention to actual unread
state and expose that state in the notification button's name. For a copy
icon, provide the actual value and an accessible action label; the check
appears only when the browser confirms the write.

### Connected disclosures and clipboard actions

Use a named native disclosure next to a separate primary action. A Menu
may contain real links and submit items from a caller-owned form. Supply
the record ID and any anti-CSRF fields in that POST form. Keep destructive
commands behind a separate confirmation screen. A task Popover can hold its
own labeled form; opening or dismissing it never submits. Use
`popupAlign="group-start"` to anchor either disclosure to the group.

Clipboard's `layout="paired"` connects Copy and Paste around a single
separator and one editable text field. Writes and reads require a user
gesture, browser support, and permissions. The input remains usable with
ordinary device Copy and Paste if programmatic access fails.

### Choice cards, verification, and responsive fields

Give radio cards one group legend, an optional group description and a stable
value per option. The label covers the card and keyboard behavior is native.
For verification, one named six-digit input accepts pasting and autocomplete.
Show the host's actual expiration time. Submit verification and resend in
separate POST forms so that requesting a new code never sends the old input.
The host determines code validity and expiration. A responsive FormField
stacks caption, help and control in narrow panes, then uses side-by-side
columns above 24rem of field width. Attach the helper and error IDs to the
control and give Cancel a real navigation destination.

### Compact month calendars

Opt into `Calendar mode="compact"` for a month display or a single/multiple
selection grid. Display dates are not controls. Selection uses a named native
radio or checkbox; multiple values are repeated fields. The initial month is
usable without script. With script, month navigation preserves selections,
including those no longer visible. Supply real ISO dates, an actual form action,
and validate the request server-side. The dropdown caption navigates without
changing a value; labeled presets select an explicit caller-provided date.
Use `caption="dropdown" captionYears="bounded"` with both limits for a
full year range of up to 150 years (otherwise the menu shows nearby years).
For birth dates, the host sets the true maximum and may use `autocomplete="bday"`.
`phraseReference` activates optional English input: today, tomorrow, yesterday,
next week (seven days later), in N days/weeks (0–999), or a strict ISO date.
Supply the reference as the host's calendar date, not a timestamp. Invalid
phrases cannot retain or submit an old date; manually editing the native field
or confirming the calendar clears the phrase. Arrow Down opens the chooser.
For dialog layouts, place Calendar outside the host form and pass its ID with
`form`, so the draft form isn't nested. Host validation remains required.
Week numbers use Sunday weeks by default, or ISO numbering with `firstDay={1}`.

### Date range composition

RangeCalendar accepts an initial month, caller-provided date constraints,
and separate native start and end field names. Opt into month navigation to
choose endpoints across months. Existing host-provided month links take
precedence for their respective directions. DateRangePicker exposes a
paired-field layout without the inline grid. Native controls remain usable
without script; always validate ordering, bounds, and business availability
on the server. Unavailable days in RangeCalendar are disallowed endpoints;
whether a range may span an unavailable day is up to the host.


### Grouped and inline ComboBox composition

Give each option a stable submitted value and, when needed, a real group
name. The enhanced list uses named ARIA groups and omits groups with no
matches. The native select keeps the same optgroups. Inline completion
selects only the matching suffix; browsing or leaving the field does not
commit a value. Enter or picking a suggestion commits it. This local
prefix pattern does not claim async, free-text, or multiple selection.


### Native Switch treatments

Apply appearance, tone, controlSize and optional stretch motion to actual
named settings. Use stable labels, and show checked and unchecked states
without relying on color alone. The controls remain native checkboxes
exposed as switches and work without JavaScript. The two separate theme
recipes explicitly target a caller-owned element and change its real
`data-tui-theme` value. Without JavaScript the themed region retains its
server-rendered palette and theme-only controls are not shown.


### Native Toggle Group compositions

Use SegmentedControl for native single or multiple form values. Icon
options still require real labels. Orientation and separation change the
layout without changing the native radio/checkbox behavior. Set a size
per option when a composition actually uses different control sizes.


### Native Progress compositions

Use the actual measurement and maximum; omit value for indeterminate
work. Optional visible percentages and ordered completion steps follow
updates to the native progress value/max. For step progress, omit max to
use the number of steps. Gradient and stripes change appearance only.
Do not use a timer to imply real completion.


### Native command palette composition

Use real destinations for commands. Inline presentation shows links
immediately and enables local filtering after enhancement. The modal
presentation handles focus and has a no-script navigation fallback.
Use groups, descriptions, and keywords from caller data. Only enable
the global opener for one palette per page. Per-row shortcut text is
a hint, not a registered keyboard action.


### InputGroup actions and help

Use a unique field ID, label and name. Copy should read the actual value
and report success only after it is written. Native submit controls send
their own name/value with the containing form. Attachments need a labeled
native file field and a real multipart endpoint. Tooltips supplement
persistent help; disclosures provide longer details without hiding the
field or its label.


### Comparative charts

Grouped SeriesChart bars use a shared scale including zero. Missing
samples stay missing. RadarChart accepts a second measured value per axis
and draws the comparison only when every axis has data. DonutChart’s
independent mode displays one ring per measured value against a common
maximum; it does not convert independent data to shares. The underlying
table or legend lists the actual caller values.


### Interactive native sliders

Give the slider a native form name and real bounds. A numberLabel
adds a separate exact-value input: a valid change updates the slider,
and only the slider is submitted. Rating labels and decorative glyphs
come from the caller. Without JavaScript the native slider and rating
scale remain available.


### Rich native choices

Select richOptions keeps ordinary text names and native values. Browsers
that support customizable select show optional decorative imagery, glyphs
or status marks in both the picker and the selected value. Other browsers
keep the native text picker. A clear action needs a selectable empty option.
Use `pickerAlignment="selected"` with two to eight short rich options. Optionally
pass `alignmentControl` as the ID of a native checkbox or Switch. It changes
picker placement only, not the named field's value. The picker aligns the current
row with the trigger when room permits and clamps to the viewport. Without browser
support, script, or room in a short viewport, the ordinary placement still works.
MultiSelect removableTags mirrors the native form controls and leaves them
usable without script; the tags do not submit a second value.


### Separator compositions

Use `presentation="menu"` with a descriptive label and actual groups of
native links. Set `current` on the current destination. Use
`presentation="stats"` with real labeled metric values. The same component
renders a definition list that switches divider orientation based on its
available width. Both compositions work without JavaScript.

### Icon, stacked, and split ButtonGroup recipes

Give each group a descriptive label. For icon-only controls, hide the glyph
and name the action on the Button itself. Use vertical orientation to stack
related controls in the same DOM order. For a split action, place the primary
Button and a distinctly named native Menu disclosure side by side. Supply actual
alternative destinations, not links that simply point back to the example.

### Quantity and reaction controls

Use QuantityInput with connected presentation, one name, a visible label,
and caller-owned value, limits and step. The enhanced plus/minus controls
step the native field; the field remains submittable without JavaScript.
For a social row, submit a real reaction action and record ID, render the
actual pressed state and count, and link to the actual comments.

### Numeric stepping and scrubbing

Opt in to NumberInput split controls and scrubbing with a named field,
caller-owned value, and real limits. Dragging is optional; native entry,
keyboard stepping and the plus/minus buttons offer the same adjustment.

### Dismissible badges and shortcut hints

Pass the action label and native submit name/value in Badge dismiss. Use a
real caller form and render the authoritative updated state. Tooltip can
render non-interactive KeyChord content in its named content slot. Provide
a real trigger action and describe only keys that work in that context.


### Button generation, sync, and scoped theme recipes

Submit actual host work through a native Button. Keep focus during scripted
work, prevent duplicate submissions, and report the result through a status
region. The generation preview summarizes the published catalog data locally;
it does not contact an AI service. The sync preview reports a successful load
only after receiving a valid catalog response. The theme recipe uses a native
icon Button with a stable accessible name; it changes the target scene's
actual palette and does not affect the rest of the document.


### Typewriter heading and paired-signal badge recipes

Use Typewriter in a real Heading when an optional one-shot presentation fits
the content. Keep the full caller text readable without scripting or animation.
The caret is square, decorative and nonblinking. Paired Badges keep the
meaning in their visible labels and replace continuous gradients with two
adjacent semantic cells on a flat surface. Forced colors retains the badge and
text without the decorative cells.

### PhoneInput regional formats and host forms

Supply labeled dialing options and the explicit digit groups supported by the
app. The format prop sets the display format of committed values; initialValueFormat
can instead format the initial value on the server without enforcing later
edits. The showFormats prop adds noninteractive national, international, and dialing
code readouts. The formatError prop opts into local format checks after interaction.
None verifies a subscriber or contacts a carrier. Both fields retain native
submission and work without JavaScript; the host validates and normalizes
submitted data on its server. The catalog's local callback check sends no
phone data.

### Native dialog recipes

Read-only dialogs can focus the title first and offer a keyboard-scrollable
content region and explicit Done. Nested dialogs have distinct titles and
openers. Saving uses the host's real editable values; Cancel and Escape only
close the current dialog. For a destructive alert, label the object and
effect, focus Cancel first, and put the explicit host POST in the action slot.
Confirming the catalog specimen affects only its local draft.

### Entry feedback and cancellable loading recipes

Use OTPInput entry feedback to show typed cells and remaining characters
without mistaking entry for verification. The host receives the same native
field and verifies the code. For pending work, put a decorative Spinner in
EmptyState media and a native Cancel action in its actions slot. Tie both to
the actual caller request; canceling a client request does not promise to
undo server work.

### Emoji grid

Use `EmojiPicker layout="grid"` with host-owned glyph values, readable names,
optional category groups and search keywords. Choose inline display or
`presentation="popover"`. The arrow keys move focus through the visual grid
without changing its value; select a glyph to update the native named field.
The popover closes on selection and returns focus to the trigger. Keep the
host's regular form submission and server validation. The labeled select
works without JavaScript or when the browser lacks the Popover API.

For the avatar autocomplete, use `navigation="combobox"` and
`triggerAppearance="square-glyph"` in the popover composition. Search stays
focused while spatial arrow movement changes the current grid suggestion.
Only activation changes the committed glyph.

### Toolbars

Use `Toolbar navigation="roving"` for command buttons, command links and
independent checkboxes. The enabled command group has one tab stop, directional
arrow movement, and Home/End. Keep editable fields, radio groups, and open
menu or popover contents outside that group so their native keys still work.
The brief composition applies actual modes, a format and a saved template.
The explorer uses real links, filename search, a layout setting, shareable
URL, and host-owned file commands. Local catalog drafts do not write files.

### Collaboration commands

CommandPalette accepts an optional dialog description, a portrait and a
text-based status on each command. Invite-member rows link to the caller's
review destinations. Search includes the actual name, role, status and
keywords. Keep invitations, permissions and onboarding delivery behind a
separate, deliberate host action. Native links remain available without
JavaScript.

### Application menus

For rich command menus use `actions` on Menu or ContextMenu and
`actionGroups` on MenuBar. Supply labeled links, named form submits,
explicit host actions, checkbox and radio choices, or nested submenus.
Radio choices with the same name are mutually exclusive within a menu
surface. `questui:menu-action` bubbles with `{name, value, checked}` for
host-owned actions and checked state. Links and native submits retain
ordinary semantics and have a non-script disclosure fallback. Directions
navigate scoped items, Escape restores the opener, and shown accelerator
labels do not take over browser shortcuts. The three audio cues used in
the playback preview are original sine-wave signals; their WAV files are
tracked in `apps/docs/public/catalog-visuals/menu-audio/`.
