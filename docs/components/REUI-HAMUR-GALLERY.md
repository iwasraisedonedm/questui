# ReUI and Hamur reference gallery

Open the docs site at `/reference-variants/` to browse the 1,265 ReUI and
131 Hamur source examples. The [gallery source](../../apps/docs/src/pages/reference-variants/index.astro)
and [source index](../../apps/docs/src/lib/catalog/reference-variants.mjs)
live in this repository. Individual WebP screenshots are in
[the gallery assets folder](../../apps/docs/public/catalog-visuals/reference-variants).
The built `/reference-variants.json` index gives each example's source,
preview anchor, screenshot path and component registry links.

The gallery contains 28 additional quesTUI studies, excluded from the 1,396
upstream matches. The registry links identify reusable components; they
are not proof of an independent installable recipe for every screenshot.
Entries with an **Install this variant** link have their own registry payload,
including the declared preset and its source closure. The first installed
family is ReUI's eight aspect-ratio frames. Supply your own accessible
media through the default slot; the artwork in the gallery is just a preview.
Each exact recipe has an **Install command** in the gallery. Build the
registry from this repository first, then run the command with the path to
your Astro project. Omit `--apply` to preview the file changes.
For the separate 9ui/UIAble production recipe effort, see
[Reference patterns](REFERENCE-PATTERNS.md).

For new or visually changed variants, commit the source, stable preview
anchor, source mapping, and an individual screenshot together. Link the
preview and screenshot from the gallery index.

The six ReUI separator recipes accept slot content, link destinations and
descriptions, labeled rules, value rows, or a caller-provided summary total.
They work without JavaScript. Summary values are supplied by the application,
not calculated or sent by the component.

## ReUI data grids and filters

Ten source-matched recipes use quesTUI's native `DataGrid` and `FilterPanel`:
row selection, sorting, resizing, pinning, column visibility, inline editing,
removable filters, date windows, table filtering, and a disclosure filter builder.
Each gallery entry offers its exact source closure and an individual screenshot.
Pass real columns and rows. For bulk actions supply `selectionAction`; the native
POST submits repeated IDs under `selectionName`. Handle `tui-grid-edit` in your
host to save edits; the component itself does not persist anything.
Filters can submit native GET requests to `filterAction` with named values;
set `localFilters` for a bounded dataset already visible to the browser.
Validate date bounds and action ownership again in the host.

## Delivery Workbench

The original quesTUI [Delivery Workbench](/delivery-workbench/grid/) applies
ideas from ReUI's grid, board, calendar and planning surfaces to one caller-owned
set of work items. It is a quesTUI study, not a matched upstream install. Grid,
Board, Schedule and Dependencies each offer a single Astro install file, the
shared theme, and a screenshot in the repository.

For a host page, read `view`, `q`, `status` and `item` from the URL and pass them
to the workbench. Provide `statusAction` only if a real POST endpoint is
available. The form sends `item`, `status`, optional `revision`, and view/filter
context; use the `mutation-fields` slot for host-owned hidden fields.
Authenticate requests, verify permissions and allowed stage changes, validate
the revision, persist the change, then redirect to the updated view. Without an
endpoint, the workbench remains read-only. The schedule shows dated milestones
and explicitly unscheduled work; the dependencies layout reports caller-supplied
prerequisites without inferring or scheduling them.

## Hamur forms and fields

Nine matched Hamur references now have original single-file Astro recipes:
inline and multiline editable fields, username validation, labeled email and
currency fields, clearable date/date-time/time fields, and an autosizing
textarea. Each uses the shared theme and has its own screenshot and copy link.
Standalone inputs use a native `name` and optional `form` association.
Editable and username forms POST to the host `action`; pass hidden host fields
in the `fields` slot and render the returned validation message with `error`.
The hosted gallery does not simulate acceptance or store entered values.
Date-time values remain local wall time; assign and validate the time zone in the host.

## Hamur choices and tags

Twelve matched choices now have exact single-file Astro recipes: checkbox,
checkbox group, radio group, segmented controls, framed and native selects,
two listbox presentations, two tag groups, and two tag-entry recipes. The
multi-choice list uses genuine checkboxes, not a simulated ARIA listbox.
Pass the actual field name and options and optionally associate each control with
a host form via `form`. Multiple values submit under the same field name.
Without JavaScript, native choices work, and tag inputs are ordinary editable fields.
The host should discard blank tags and validate and deduplicate all submitted values.

## Hamur search and hierarchical pickers

The framework combobox, location cascader, folder picker, and clearable search
field have matching single-file recipes and screenshots. The location picker
submits the leaf's caller-owned value and shows the chosen path. The folder
picker filters a native radio group without changing the stored selection.
The interactive controls enhance native selection or search rather than
replacing form submission or assuming a backend.

## Hamur month, ISO week, and year controls

Twelve period recipes cover clearable fields, inline and popup calendars, and
month/year intervals. The shared native source keeps form values in
`YYYY-MM`, ISO `YYYY-Www`, or numeric year format. Range variants submit two
named values and reject a reversed interval when script is available. Without
JavaScript, the named native inputs remain usable; the host must validate
bounds and ordering independently. Every recipe has its own captured gallery
screenshot and copyable single-file Astro payload alongside the shared theme.

## Hamur daily calendars and date pickers

Four single-file recipes cover an inline calendar, a clearable date popup,
a two-month inline range, and a two-month range popup. The calendars follow
the date-grid keyboard pattern: arrows move by day or week, Home and End
move within the week, and Page Up or Down changes month (hold Shift for a
year). Focus movement does not select a date. Enter or Space chooses a
date, and Escape closes a popup and returns to its trigger. The popup does
not trap Tab.

The host supplies `name`, optionally `endName`, and the date bounds; values
are local calendar dates in `YYYY-MM-DD` format. Date fields work without
JavaScript. The host validates bounds and ordering and owns persistence.

## Hamur form controls

The email, joined search, grouped code, quantity stepper, password reveal,
message, level slider and switch variants use ordinary named form controls.
For joined search, place the recipe in your form or associate it with the
form ID using `form`; the trailing button submits that form. The one-time
code is always one native text input, with two visual groups of three.
Quantity stepping and password visibility enhance editable inputs; neither
replaces form validation. Host code owns all validation and persistence.

## Hamur disclosures and feedback

Ten single-file recipes cover repository disclosure, one-open accordion,
notice, spinner, profile skeleton, actionable empty state, progress, storage
meter, staged progress and segmented capacity. Disclosure rows use native
`details` and work without scripts. Preview navigation is real navigation;
pass your own link and copy instead of simulating a completed action.

Progress takes actual `value` and `max` (omit the value if unknown). Host
code may update the native `progress` value under `sourceId`, and the text
updates with it. For groups, supply named segment values and capacities.
The visible legend describes each segment independently of color. Only
use a live alert for a newly urgent message; static notices do not announce.

## Hamur action and content primitives

The fourteen variants cover paired, treatment, size and joined buttons,
badges, bold toggle, checkbox label, structural rules, 16:9 media, breadcrumbs,
a card, an action row, a key chord and a captioned table. Anchors use caller
destinations; mutation buttons send caller-provided names and values to the
associated native form. Toggle and checkbox submit their value only when
checked. Supply your own image source, alt text, table rows and destinations.
The gallery's landscape is original and lives alongside the screenshots.

## Hamur modal and nonmodal panels

Seven recipes cover confirm/cancel, dialog, bottom drawer, modal focus
containment, dimensions disclosure, profile sheet and all four sheet
positions. Enhanced modal variants use the browser's dialog and focus
containment. Escape closes the modal and restores its trigger; the alert
starts on Cancel. Without JavaScript the same content is available in a
native disclosure. The dimensions popover is nonmodal and never traps Tab.

Supply a real host form action to submit the named fields. Without an
action the panel keeps local draft fields only; closing a panel never
claims the host saved anything. Use the `fields` slot for host form metadata.

## Hamur clipboard, palettes and numeric controls

The clipboard field is read-only and falls back to manual selection if
clipboard access fails. Palette options are named native radios. A
six- or eight-digit hex value draws opaque or translucent swatches; a null
value means no color. The half-step rating and degree dial are keyboard
operable native ranges, with visual feedback when JavaScript is available.
A cleared rating submits zero; host code owns validation and persistence.

## Hamur masked phone and mentions

The phone field accepts a ten-digit US number, displays the remaining
characters as a visual guide, and submits the native field value. Normalize
and validate the submitted phone number in the host, regardless of script
availability. The mention variants keep ordinary text in a textarea and
offer only caller-provided names: `@` for people and optionally `#` for
channels. Down Arrow moves into suggestions; use arrows to choose, Enter to
insert, or Escape to return to editing. The host resolves the saved names.

## Hamur pagination, scroll areas and tabs

Pagination renders the page state and links you supply. The caller
chooses the current page and matching neighboring destinations. Scroll
areas keep native wheel, touch, keyboard, and scrollbar behavior. Tabs
accept account and password content through named slots. With JavaScript,
arrow keys and Home/End switch panels, and Tab moves into the active
content. Without scripts, both sections remain visible and their links
jump to the corresponding panel. Put independently submitted forms in
their own panels rather than wrapping both in one form.

## Hamur file intake

[File Intake Kit](/file-intake/) combines the three source-matched recipes in
one local workflow. The gallery links an individual specimen screenshot and
single-file Astro installer for each recipe:

- [File upload](/reference-variants/#hamur-file-upload-1): native file input
  plus optional drop, thumbnails, removal and type, count and size checks.
  Picker/drop selections replace the previous set. Validated files stay in
  the named input for a host multipart form. The fallback is that same native
  input; type, count, size and file contents must be validated on the server.
- [Attachments](/reference-variants/#hamur-attachment-1): native list with
  optional preview and determinate or indeterminate progress supplied by the
  host. Enable removal to emit the bubbling, cancelable
  `tui-attachment-remove` event with `{ id }`. Cancel it when the host owns
  removal or confirmation. The default action removes only the local row and
  moves focus to a neighboring action or the list heading.
- [Image cropper](/reference-variants/#hamur-image-cropper-1): the canonical
  quesTUI fieldset and its four keyboard-operable percentage inputs. Unlike
  Hamur's full editor, this recipe does not rotate, flip or expose drag
  handles. The host applies the coordinate values and validates bounds.

The demo makes and downloads a PNG from a sample or a locally chosen image.
It performs no upload or persistence and does not pretend to report server
progress. The installable recipes contain no sample assets or upload service.

## Hamur application menus

Five source-matched examples reuse the canonical single-file Astro menu
implementations: [account dropdown](/reference-variants/#hamur-dropdown-menu-1),
[checkbox dropdown](/reference-variants/#hamur-dropdown-menu-2),
[radio dropdown](/reference-variants/#hamur-dropdown-menu-3),
[context menu](/reference-variants/#hamur-context-menu-1), and
[application menubar](/reference-variants/#hamur-menubar-1). Each gallery
entry has its own source install and open-state screenshot.

Pass caller-owned `actions` to Menu or ContextMenu, or `actionGroups` to
MenuBar. Links and submit actions stay native. Command, checkbox, and radio
items emit the bubbling `questui:menu-action` event with
`{ name, value, checked }`; the host owns business effects and persistence.
The demo makes no account or workspace changes.

With JavaScript, the menu button accepts Enter, Space, or an arrow key.
Arrow keys move focus through menu items, Escape closes and returns focus,
and the context target also responds to right-click and Shift+F10. Menubar
left/right arrows move between top-level menus. Without JavaScript, enabled
links and submit actions remain available through native disclosures, while
script-only choices are not offered.

## Hamur help overlays

The [top tooltip](/reference-variants/#hamur-tooltip-1),
[four-sided tooltip set](/reference-variants/#hamur-tooltip-2), and
[profile hover card](/reference-variants/#hamur-hover-card-1) have their own
single-file Astro installers and rendered specimens.

Tooltips contain descriptive text only and keep focus on their trigger.
Mouse hover and keyboard focus reveal the hint; tap or activate the help
button to keep it open, activate again or press Escape to dismiss it.
A preferred side can flip or shift near the usable viewport edge.
Without the native popover enhancement, the labels and descriptions read
inline. Do not put critical instructions only in a tooltip.

The profile card is a native disclosure, not an ARIA tooltip. An enhanced
mouse hover previews it; the summary opens it on touch or with Enter/Space,
leaving its optional link in normal tab order. Escape returns focus when
the card owns it. The native disclosure remains usable without JavaScript.
Profile labels, initials, description, and destination belong to the caller.

## Hamur workspace navigation

The [navigation menu](/reference-variants/#hamur-navigation-menu-1),
[nested sidebar](/reference-variants/#hamur-sidebar-1), and
[formatting toolbar](/reference-variants/#hamur-toolbar-1) have individual
screenshots and single-file Astro installers.

The first two use native navigation links and disclosures instead of ARIA
application menus. Pass `groups` and optional `direct` link props. The
sidebar accepts `expanded` and groups may open initially; `current` marks a
link with `aria-current="page"`. Disclosures work without JavaScript; Escape
closes the nearest open disclosure and restores its summary when enhanced.

For the toolbar, pass `toolGroups`. Commands emit the bubbling, cancelable
`tui-workspace-action` event with `{ id, pressed }`, where `pressed` is
provided only for toggles. The toolbar uses one Tab stop, left and right
arrows with RTL support, Home/End, and skips disabled controls. Command
buttons are disabled without the script, but the optional direct link still
works. The gallery formats a local text sample, not a saved document.

## Hamur source-match closeout

The gallery and its machine-readable index now cover all **131** matched
Hamur examples with dedicated Astro install resources and individual live
specimens. Additional quesTUI studies are outside that count. The last
24 resources install the recipe entry point and the complete native source
closure it uses, with only the shared theme dependency. The catalog uses
an original media clip and generated preview artwork; consumer media
sources and user data remain caller-owned.

This is source-match coverage, not a claim of API, every configuration,
or pixel-for-pixel parity. The selections, compound menus, resizing, command
search and visible form controls follow quesTUI's native interaction model.
The weekly scheduler makes real local changes through day and time fields
rather than duplicating upstream drag mechanics. Its cancelable
`tui-schedule-edit` event gives the host ownership of saved changes. Payment
filtering, sorting, selection and column visibility are browser-native;
pagination, row actions and persistence are left to the host. The media
player uses the browser's controls and captions. The signature pad keeps
typed input, a pointer mark, undo and clear. The supplied QR example encodes
its stated destination and exports a PNG without a logo or remote service.
The tour uses a native modal with keyboard escape; its controlled example
accepts a `tui-tour-set-step` event with `{ index }`, and a host may cancel
`tui-tour-step` requests and apply state itself. The stepper emits
`tui-step-change` and the sortable list emits `tui-order-change` after
a local edit. None of these example controls imply a backend operation,
scheduled appointment, paid order, or submitted signature.

## ReUI scroll areas and ScrollSpy

ReUI's [five scroll areas](/reference-variants/#reui-scroll-area-1) and
[two ScrollSpy layouts](/reference-variants/#reui-scrollspy-1) have exact
install resources and individual rendered specimens.

Scroll areas accept slotted content. The named region is keyboard-focusable
and keeps native scrollbars, local overflow and browser scrolling. The gutter
variant reserves the vertical scrollbar's space where the platform supports
it. The fade variant adds only a decorative cue for undisplayed content
on each overflowing edge; it disappears when that edge is reached and is
not needed to operate the region. The fade is omitted in forced colors.

The two ScrollSpy recipes compose the canonical Astro component with a
named pane, real fragment links and caller-owned `sections`. The active
link follows the pane without moving focus. Normal activation scrolls the
local pane without changing the page URL; without script, the links still
act as native fragments. The installer includes the native dependency.

## ReUI navigation surfaces

All four [Navigation Menu](/reference-variants/#reui-navigation-menu-1),
five [Sidebar](/reference-variants/#reui-sidebar-1), and five
[Menubar](/reference-variants/#reui-menubar-1) examples have an exact
single-file Astro installer and an individual rendered specimen.

Website navigation is ordinary links in native disclosures, with Escape
dismissal and focus return as an enhancement. The grid, decorative marks,
and learn-more link change the presentation, not the link semantics.
Sidebars are named regions: workspace selection and search affect only
their local lists, while metadata, destinations, current location and
loading are caller-owned. Without script, workspace and project links
remain available; documentation disclosures remain native.

Application menubars use the canonical keyboard-operated MenuBar recipe
with source-specific defaults. Native link and submit entries have a
disclosure fallback. Host-provided actions, checkboxes and radios emit
`questui:menu-action`; a local visual selection is not a persisted setting.
The demos do not open, edit, save or delete workspace content.

## ReUI attachments

All six [Attachment examples](/reference-variants/#reui-attachment-1) have
dedicated single-file Astro installers: Assistant Reply, Composer Tray, Image
Strip, Three Sizes, Upload Queue, and File Picker. The reply downloads a real
plain-text report; the image strip includes original telemetry thumbnails and
opens a labeled native modal. Escape closes the modal and restores focus. Without
JavaScript, specimen thumbnail links download the original illustration.

The composer, picker, and queue use native buttons and fields, not composite
roles. The picker keeps the named file input as the form value; image previews
use local object URLs. The `accept` prop is a picker hint, not server validation.
Supply `entries` for real attachment metadata and queue state. Listen for
`tui-attachment-submit`, `-retry`, `-remove`, or `-cancel` to act in the host.
On local remove/cancel, the default behavior hides the corresponding row;
prevent the event's default when the host needs to own the visible update.
The sample queue shows illustrative states and can return the failed sample to
Queued. Nothing sends, uploads, retries a network request, or cancels a server job
without a host handler.

## ReUI File Upload

All ten pinned [File Upload variants](/reference-variants/#reui-file-upload-1)
have dedicated single-file Astro installers: Basic, Avatar, Drag & Drop, Gallery,
Progress List, Table, Product Images, Sortable Images, Preview Cards, and Cover
Image. The named native input remains usable without JavaScript. With enhancement,
drop, removal, and reorder update the same file list a multipart form submits.
A new selection replaces the previous selection. Use Earlier or Later to reorder
without dragging. The product layout uses the first file as its lead photo.

Configure the field with `name`, `label`, `accept`, `maxFiles`, `maxBytes`,
`form`, `required`, or `disabled`. Type, file count, and byte limits are client
feedback; independently validate every upload on the server. Image previews use
local object URLs and never start a transfer. The Progress List displays caller
`transfers` supplied during rendering; its default values are labeled samples,
not simulated upload completion. Keep progress and actual submission in your app.

## ReUI Avatar

All 35 [pinned Avatar recipes](/reference-variants/#reui-avatar-1) install as
standalone Astro source: portraits and fallbacks, sizing and frames, presence
and badges, groups and counts, social proof, hover and focus treatments,
loading, and account or collaboration actions. The built-in portraits are
original vector illustrations with no dependency on upstream image URLs.
Round corners, decorative pills, gradients, and continuous motion are adapted
with square frames, semantic linework, and opt-in motion that respects reduced
motion.

Supply `people` for real names, initials, images, and states. Supply a real
`href` to make a profile action a link, or listen for a cancelable,
bubbling `tui-avatar-action` event (`detail.action` is `profile`, `add`, or
`sign-out`). Provide `links` to make the account disclosure real navigation.
The default profile, settings, teams, and invite views are sample local content;
the sign-out and add actions do not alter a session or send messages.
Avatar tips open on focus or hover, and Escape dismisses them without moving
focus. The account uses native disclosure and ordinary Tab navigation.

## ReUI Button

The 61 [pinned Button recipes](/reference-variants/#reui-button-1) each have an
exact install ID and screenshot. Each installer includes its native Astro recipe,
the canonical quesTUI Button, and the shared theme dependency. Appearance
variants cover size, intent, icon placement, busy, disabled, and invalid
states. Compositions cover counts, disclosure, filtering, clipboard, local theme,
profile and sign-in actions, and optional movement.

Links remain native and accept a real `href`. The copy variants copy real
`copyText` when browser clipboard permission allows it and expose it for manual
copy otherwise. The search shortcut is scoped to its recipe. Escape returns
focus to the disclosure trigger. The local theme toggle does not change the
site palette. Listen for the cancelable `tui-button-action` event to handle
application operations; login samples do not start sessions. In the async
example, a host can synchronously call `event.detail.respondWith(promise)`
during dispatch. Without a host the example validates a sample URL locally, with
no network request or fabricated server result.

## ReUI Button Group

The [first 23 Button Group examples](/reference-variants/#reui-button-group-1)
have exact Astro installers with the canonical Button and ButtonGroup source.
This batch covers paired and split actions, inputs, toggles, pagination,
alignment, image transforms, branch status, filter controls, and tool palettes.
The [remaining 34 compositions](/reference-variants/#reui-button-group-24)
complete the family with native choices, ranges, multiple independent selectors,
view and stage switching, clipboard-adjacent host actions, local media controls,
and an actual text attachment download.

Native buttons use normal tab order. Scope menus are native disclosures with
Escape focus restoration; alignment uses native radio controls. Pagination,
types, search, and transforms update local specimens. Listen for the cancelable
`tui-button-group-action` event to perform application operations. The demo
never runs a Git command, changes the file system, or sends a message.

The advanced compositions use native radios and selects for selection. Grouped
menus remain ordinary disclosures. The media specimen plays three local tones;
no media request leaves the browser. Financial, account, publish, and other
external actions only raise intent events, with current selections in
`detail.selections`.

## ReUI Input

[All 31 Input recipes](/reference-variants/#reui-input-1) ship as dedicated
Astro installers, `variant-reui-input-1` through `variant-reui-input-31`.
Copy one with the gallery’s **Install this variant** action. Each resource
includes the canonical Input and depends on the shared theme.

Field labels, errors, file/date/time/number/color/range inputs, and the contact
form preserve native semantics. The contact form validates locally unless the
caller supplies an explicit POST `action`. The password hints report simple
example rule matches, not security guarantees. Pass `recoveryHref` to link to a
real recovery page and `errors` for caller-owned validation feedback. Search
uses additional inset within a square field rather than reproducing a pill.

## ReUI Input Group

[Input Group 1–17](/reference-variants/#reui-input-group-1) covers idle,
disabled and invalid fields; inline and block addons; native dial-code
selection; local or caller-hosted search; a real clipboard action; help;
pending display; and textarea length. These installers include the complete
native dependency closure and the shared theme.

Pass a real GET `action` for hosted search, or provide `searchItems` to
filter an in-memory example list. The shortcut is scoped to its field and
selects existing text; it never intercepts the browser's global shortcuts.
The audio specimen is a visual composition and never activates a microphone.
The pending recipe consumes host `busy` state; it does not start requests.

[Input Group 18–40](/reference-variants/#reui-input-group-18) completes the
family with prompt composition, file selection, integrated forms, launch
intents, local filtering, validity, password visibility, and real copy.
Supply `rows` to demonstrate local search and filtering against caller data.
Interactive previews emit the bubbling `questui:addon-intent` event on
deliberate activation; forms supply `detail.data` as native FormData.
The recipes never send requests, post comments, transmit files, publish drafts,
change permissions, or call a model. Hosts may listen for an intent and own
validation, confirmation and any actual operation. Read-only connection info
does not claim to verify a remote endpoint.

## ReUI Checkbox and Switch

All [22 Checkbox](/reference-variants/#reui-checkbox-1) and
[14 Switch](/reference-variants/#reui-switch-1) source IDs have dedicated Astro
installers and individual screenshots. They reuse the canonical native
Checkbox and Switch, including their labels, theme tokens, disabled states and
keyboard behavior. Set `name` and `values` to reuse the recipes inside a
host-owned form. Square geometry preserves the terminal contract;
the task checkbox marks completion with a strike instead of relying on shape.

Nested permissions use native fieldsets and scope-local check-all controls.
Parent controls indicate the actual mixed state, change only enabled
descendants, and do not submit values; only named checked leaves submit.
Without enhancement, the leaves remain usable. The sign-out cleanup preview
uses a cancel-first native dialog and updates only its local preference. It
does not delete anything and stays disabled without enhancement. Payment and
sharing examples do not execute external operations.

## ReUI Radio Group and Textarea

All [17 Radio Group](/reference-variants/#reui-radio-group-1) and
[six Textarea](/reference-variants/#reui-textarea-1) examples have dedicated
Astro installers and individual screenshots. Radio groups use native
exclusive selection, native keyboard navigation, accessible names and
descriptions, and scope-local default names. Pass `name` to submit a
stable value in a host form. Payment, pricing, sharing and role choices
illustrate selection only; they never commit an external action.

The multiline recipes preserve native editing and form ownership. Bio
enforces 280 characters natively, keeps an accurate visible count while
enhanced, and grows to fit within a bounded region. Browsers without
`field-sizing` use a local resize fallback. Without JavaScript the
textarea, description and native length limit still work.

## ReUI Stepper

[Stepper 1–18](/reference-variants/#reui-stepper-1) includes numbered
guides, state and progress treatments, vertical layouts, route stops and a
locally browsable timeline. Stages are ordinary buttons in an ordered
navigation list, with `aria-current="step"` marking the active stage.
Direct selection retains button focus; Previous, Next and Finish move
focus to the new heading. Without JavaScript, the canonical Stepper and
all stage details appear in reading order for the linear recipes.

[Stepper 19–44](/reference-variants/#reui-stepper-19) adds framed cards,
top and bottom color bars, breadcrumb and chevron rails, timed checkpoints,
freight and shipment tracks, vertical status lists, and nested task
disclosures. Timed tracks show checkpoints only as they are reached in
the local example. Shipping and truck stages show the matching stop data.
The grouped examples use native disclosures and hash links with all
details available without JavaScript. Previous and Next traverse only
check or task stages; purchase-order follow-up links show local previews
without advancing the order's checks.

Supply `steps`, `initial` and, for an illustrated processing state, a
`loading` stage index. Interactive selections emit the cancelable
`questui:step-change` event with `detail.step` and `detail.previous`.
An integrator may prevent the default, then set `data-current` after
its own checks. A finish panel completes the local walkthrough only.
No backend operation, elapsed progress, delivery or payment is inferred.


## ReUI Select and Native Select

[Select foundations](/reference-variants/#reui-select-1) adapts 15 pinned
examples: simple, icon, grouped and separated lists; long lists; compact
fruit and size controls; plans; labeled, invalid and disabled fields;
an account search/filter pair; a submit form; and custom chevrons with a
separate clear button. All six [Native Select examples](/reference-variants/#reui-native-select-1)
use browser-owned select interactions, labels, real optgroups and native
disabled options.

These recipes deliberately keep a named HTML select as the source of
form values. The submit example confirms a local selection unless an
integrator supplies an `action`. Search filters only the sample rows.
Browsers without customizable select support still get complete text
labels and the original named controls.


[Advanced Select](/reference-variants/#reui-select-11) completes all 33
pinned Select examples. The modal uses the canonical native Dialog. Multiple
choices keep the platform’s listbox controls and submit repeated values under
the same name. The deployment-status variant summarizes selected statuses
with marks and readable names. Item alignment is progressive enhancement;
permissions and team choices are sample values only. Timezone choices are
fixed offsets, not daylight-saving rules, and the font preview uses local
system fonts.


## ReUI Data Grid foundations

Fourteen [native table recipes](/reference-variants/#reui-data-grid-1) cover
pagination, cell borders, density, borderless and striped rows, natural
width, column icons, a sticky header, column controls, a users frame, a
loading preview and three aggregate footers. Sort and page controls are
ordinary buttons, not grid-mode keyboard navigation. Column controls
provide keyboard-operated equivalents for visibility, ordering, sizing
and a single leading pin.

No-script readers see the full table. Loading is an explicit local preview,
not a network request. Adding a sample user affects only the current
example. Totals and summary ranges use all supplied rows, not just the
visible page.


[Data Grid structure](/reference-variants/#reui-data-grid-8) adds seven
source-matched native tables. Expandable profiles and nested order lines
are different disclosures. Rows and columns reorder through native drag
handles where shown or by the adjacent move buttons. Pins use stable
caller row IDs and remain at the top or bottom across pages and sorts.
Tree rows stay with their parent and preserve independent expansion.
No-JavaScript readers get the full data and branches in reading order.
These are native tables with buttons, not ARIA grids or treegrids.


[Data Grid data workflows](/reference-variants/#reui-data-grid-22) complete
all 34 pinned Data Grid recipes. Admin and framed directories can create,
edit, remove and undo sample records in memory. Scroll windows bound their
mounted rows; the matrix also bounds its visible metric columns and uses
logical row and column indexes. The remote stream and server pager are
explicit local fixtures: no request leaves the browser. Reset cancels the
pending load; retry uses the current stream. The server pager debounces
search, resets on sort/filter, and renders only the requested result page.
The order table updates controls, headings, statuses and formatted values
together for English, German and Japanese.


## ReUI Combobox foundations

[Combobox foundations](/reference-variants/#reui-combobox-1) adapts 18
single-choice references with the canonical combobox. These include grouped
offsets, clear and auto-highlight behavior, an actual named form value,
a dialog-hosted picker, and rich local people, status, priority and team
options. The canonical native select remains available without JavaScript.
These are examples only; selecting a status, lead or team changes no
external records.


[Combobox closeout](/reference-variants/#reui-combobox-12) completes all 28
references. The multiple-choice recipes keep the platform's checkbox
keyboard behavior in a searchable disclosure, and submit repeated values
under one field name. A native multiple select remains usable without
scripts. The date recipe writes real local dates; the assignee recipe can
preview an invitation draft without sending it.


## ReUI Autocomplete

[All 12 Autocomplete recipes](/reference-variants/#reui-autocomplete-1)
use the canonical editable text/autocomplete field. Ordinary suggestions
do not require a match; the explicit form example does. Grouped people
match names, roles and departments. The async result example uses an
abortable local fixture, with loading, empty and error states and no
network requests. Without JavaScript, the text input and static datalist
remain available.


## ReUI Badge

[All 25 Badge recipes](/reference-variants/#reui-badge-1) use canonical
quesTUI treatments and semantic signals. The rounded source counter
becomes a square counter and label matrix in the terminal design.
Dismissible and avatar badges provide a real named form action or a local
dismiss/restore demonstration. Linked badges remain links. Initials,
status marks and the flag use local markup without external assets.


## ReUI Empty

[All 20 Empty recipes](/reference-variants/#reui-empty-1) compose the
canonical EmptyState with square terminal graphics and actionable local
examples. Search queries a small fixture; file choices show filenames
without upload; create actions preview drafts. Payment, message, event,
team, integration, and automation examples do not make external changes.
Progressively enhanced controls are hidden when scripts are disabled.


## ReUI Breadcrumb

[All 15 Breadcrumb recipes](/reference-variants/#reui-breadcrumb-1) have
ordinary links and one current-page label. The overflow example is a
native disclosure of links, while the static ellipsis does not imply a
control. Decorated crumbs retain readable labels; the icon-only home link
has a text name. Sample destinations are local fragments by default;
provide explicit destination URLs through the recipe’s items for a host
application. The framed pill reference becomes square terminal chrome.


## ReUI Pagination

[All 15 Pagination recipes](/reference-variants/#reui-pagination-1) work
against local sample records. Numbered and arrow layouts preserve genuine
links and current-page state. Go-to-page bounds, native page and size
selectors, and actual record ranges update together. The page-size choice
keeps the first visible record on the new page. Without scripting, the
native canonical links reveal the matching static sample page.


## ReUI Toggle and Toggle Group

[Toggle](/reference-variants/#reui-toggle-1) includes 14 distinct
pressable controls using native buttons with stable accessible names and
pressed state. Form values live in native checkboxes, which also provide a
no-script fallback. [Toggle Group](/reference-variants/#reui-toggle-group-1)
includes 16 native radio or checkbox groups, preserving built-in keyboard
behavior and independent repeated values. Formatting, filtering, range,
layout, sorting, and price examples update a local specimen only.


## ReUI Icon Tile

[All 17 matched Icon Tile recipes](/reference-variants/#reui-icon-tile-4)
use canonical IconTile with original local glyphs. Filled, framed and
soft semantic treatments remain square. Standalone symbols have names;
decorative symbols in text rows, cards and links do not repeat those
names. The connection mark also has visible status text.


## ReUI Code Block

[All 27 Code Block recipes](/reference-variants/#reui-code-block-1) use
the canonical code surface plus original, local sample files. They
cover exact-source copying, sample stream replay, highlights and steps,
diffs, diagnostics, search, line selection and references, file switching,
wrapping, patch download, folding, and ANSI terminal colors. Actions
apply only to the sample in the browser: they do not run code, edit a
repository, or contact a model. Source stays readable without scripting.


## ReUI Frame

[All 19 Frame recipes](/reference-variants/#reui-frame-1) compose native
section frames, panel seams, densities, spacing, content-only layouts
and a script-free disclosure. Upstream rounding treatments are adapted
as square terminal frame geometry, with different insets and boundary
accents rather than radius tokens. Header and footer text remain semantic.


## ReUI Card

[All 18 Card recipes](/reference-variants/#reui-card-1) use canonical
square Card surfaces, real links and disclosures, original illustrative
media, a keyboard-equivalent media zoom, readable usage and trend
values, and a no-network sign-in example. Layering and caption bands use
square rules rather than shadow-dependent information.

## ReUI Tooltip

[All 16 Tooltip recipes](/reference-variants/#reui-tooltip-1) keep contextual
text available by pointer and keyboard. The notification and upgrade examples
use native disclosures because their contents include links. The disabled action
remains disabled, with a separate focusable explanation.

## ReUI Sonner

[All 21 Sonner recipes](/reference-variants/#reui-sonner-1) build on the
canonical ToastStack. Preview positions are local to the example. Timed demos
pause under a pointer or keyboard focus and offer a persistent alternative.
Actions, upload progress, and promise settlement use only local sample data.

## ReUI Table

[All 17 Table recipes](/reference-variants/#reui-table-1) use native tables
with captions and scoped headings. Named horizontal scroll regions keep wide
tables usable on narrow screens. Links and details work without JavaScript,
and the sample order updates its sum locally when the quantities change.

## ReUI Accordion and Collapsible

[Eleven accordion recipes](/reference-variants/#reui-accordion-1) and
[ten collapsibles](/reference-variants/#reui-collapsible-1) use native
disclosures. This includes single-open sets, nested folders, and forms that
keep their state as sections open and close. No JavaScript is required.

## ReUI Skeleton and Icon Stack

[Ten skeletons](/reference-variants/#reui-skeleton-1) announce a single named
loading state per preview. [Six icon stacks](/reference-variants/#reui-icon-stack-1)
use inline terminal artwork, visible labels, and real local links where needed.

## ReUI File Type

[All 15 File Type recipes](/reference-variants/#reui-file-type-1) share a
pure local filename and MIME resolver. The catalogue, queue, export picker,
and attachment links use sample records only and send no data.

## ReUI native overlays

The [alert dialogs](/reference-variants/#reui-alert-dialog-1), [dialogs](/reference-variants/#reui-dialog-1),
[drawers](/reference-variants/#reui-drawer-1), and [sheets](/reference-variants/#reui-sheet-1)
share the native modal primitives, accessible names, keyboard dismissal, and
focus return. Form and confirmation examples only change local preview state.

## ReUI Popover and Hover Card

[Eleven popovers](/reference-variants/#reui-popover-1) and
[eight hover cards](/reference-variants/#reui-hover-card-1) use native
summary controls and keep keyboard opening available even when pointer hover
is supported. Position previews stay in the viewport; sample inputs are local.

## ReUI menu recipes

[Eighteen dropdown menus](/reference-variants/#reui-dropdown-menu-1) and
[ten context menus](/reference-variants/#reui-context-menu-1) use the canonical
menu system for keyboard navigation, nested items, and local selection state.
Each also exposes a real sample-note link without JavaScript.

## ReUI value controls

The [sliders](/reference-variants/#reui-slider-1), [ratings](/reference-variants/#reui-rating-1),
[number fields](/reference-variants/#reui-number-field-1), and
[sample OTP inputs](/reference-variants/#reui-input-otp-1) use native form
semantics. They do not submit or store data; verification examples ask for
fictional input and intentionally disable one-time-code autofill.

## ReUI Time Picker and Date Selector

[Thirteen time pickers](/reference-variants/#reui-time-picker-1) and
[four date selectors](/reference-variants/#reui-date-selector-1) use native
inputs, scoped validation, and local sample state. Time zone previews format an
explicit UTC reference. Date selectors accept years, quarters, and civil dates.

## ReUI Calendar and Event Calendar

[Thirty calendar patterns](/reference-variants/#reui-calendar-1) and
[five event calendars](/reference-variants/#reui-event-calendar-1) use local
fixture dates and native calendar controls. Event creation and booking are
simulations; the drag example also offers two keyboard slot selections.

## ReUI Filters

The eight remaining [filter editors](/reference-variants/#reui-filters-2)
cover searchable nested paths, a paged local directory, scalar and bounded
controls, draft editing, rule chips, and translated labels with stable values.
They complement the four existing grid filter installers.

## ReUI Field and Command

[Eleven field recipes](/reference-variants/#reui-field-1) use associated labels,
terminal controls, and local form validation. [Eight command palettes](/reference-variants/#reui-command-1)
use the canonical searchable palette with real local sample destinations.

## ReUI Chart

[All 25 charts](/reference-variants/#reui-chart-1) draw local example data
with semantic captions, named values, and data tables or legends. Forecast
values are explicit; animation respects reduced motion.

## ReUI process visuals

[Timeline](/reference-variants/#reui-timeline-1), [Trace](/reference-variants/#reui-trace-1), and [Gantt](/reference-variants/#reui-gantt-4) use local example records. Keyboard controls accompany dragging, and simulated runs make no external changes.

## ReUI Cascader

[All 21 cascaders](/reference-variants/#reui-cascader-1) use local sample options and stable selected values.

## ReUI Color Picker

[All 15 color controls](/reference-variants/#reui-color-picker-1) use native inputs, named channels, local conversion, and real contrast math.

## ReUI Signature Pad

[All 12 signature examples](/reference-variants/#reui-signature-pad-1) use fictional data, local drawing, keyboard text entry, and explicit local exports only.

## ReUI Layout Controls

[Carousels](/reference-variants/#reui-carousel-1), [tabs](/reference-variants/#reui-tabs-1), and [resizable panels](/reference-variants/#reui-resizable-1) support native navigation, keyboard split sizing, and reduced motion.

## ReUI Item and Marker

[Items](/reference-variants/#reui-item-1) and [markers](/reference-variants/#reui-marker-1) pair clear labels with local links and sample actions.

## ReUI Emoji Picker and Phone Input

[Phone](/reference-variants/#reui-phone-input-1) and [emoji](/reference-variants/#reui-emoji-picker-1) controls use fictional examples, named inputs, and local selection.

## ReUI Tree, Sortable, and Kanban

[Trees](/reference-variants/#reui-tree-1), [sortable lists](/reference-variants/#reui-sortable-1), and [boards](/reference-variants/#reui-kanban-1) expose keyboard alternatives to drag. Persistence, where shown, stores only fixture IDs locally.

## ReUI conversation widgets

[Bubbles](/reference-variants/#reui-bubble-1), [messages](/reference-variants/#reui-message-1), and [scrollers](/reference-variants/#reui-message-scroller-1) operate on fictional local content only.

## ReUI Questionnaire

[All seven questionnaire recipes](/reference-variants/#reui-questionnaire-1) use native controls, optional steps, branches, and local validation.
