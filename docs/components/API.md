# Component API

The package exports Astro components from `tui-components`. Components render semantic HTML on the server; import the shared stylesheet once from the application's global CSS:

```css
@import 'tailwindcss';
@import 'tui-components/styles.css';
```

Most components accept the attributes for their rendered HTML element. Unless listed below, use `class` and native attributes such as `id`, `name`, `value`, `required`, `disabled`, `aria-*`, and `data-*` as appropriate.

Keyboard, focus, state, and follow-up review notes for all exports are tracked in the [component interaction matrix](INTERACTION-MATRIX.md).

## Typography and content

| Component | Component props | Content |
|---|---|---|
| `Heading` | `level` (`1`–`6`, default `2`) | Default slot; renders the matching heading element. |
| `Text` | `tone`: `default`, `muted`, `accent` | Default slot; paragraph element. |
| `Label` | `required` (default `false`) | Default slot; associate with a control using native `for`. |
| `Code` | `kbd` (default `false`) | Default slot; inline `<code>` or semantic `<kbd>` when `kbd` is true. |
| `TypographyBlock` | None | Default slot; styles semantic long-form HTML while preserving native headings, paragraphs, lists, links, and blockquotes. |
| `CodeBlock` | `language`, `filename`, `code`, `lines`, `copy` | Default slot or `code` string. `lines` renders line numbers for the `code` prop; `copy` adds a keyboard-accessible clipboard button with live success/failure feedback. |
| `Pre` | `size`: `sm`, `md`, `lg` (default `md`) | Default slot. |
| `Mark` | `tone`: `accent`, `warning`, `success` (default `accent`) | Default slot; native `<mark>`. |

## Actions and status

| Component | Component props | Content |
|---|---|---|
| `Button` | `variant`: `primary`, `secondary`, `outline`, `quiet`, `danger`; `size`: `sm`, `md`, `lg`; `href`, `target`, `rel` | Default slot; renders a button or link according to `href`. |
| `ActionButton` | `variant`: `primary`, `secondary`; `hotkey` (printed hint only) | Default slot; optional named `icon` slot. The hint does not register a keyboard shortcut. |
| `ActionBar` | `label` (default `Actions`), `align`: `start`, `center`, `end`, `between` | Default slot. |
| `Badge` | `tone`: `neutral`, `accent`, `success`, `warning`, `danger` | Default slot. |
| `Avatar` | `initials`, optional `src`, `alt`, `size`: `sm`, `md`, `lg`, `href` | Initials fallback when no image is provided or the image fails. Provide a meaningful `alt` with `src`; otherwise initials label the image. A link is optional. |
| `Alert` | `tone`: `info`, `success`, `warning`, `danger` | Default slot; exposes status/alert semantics. |
| `Message` | `author`, `time`, `tone`: `default`, `system`, `accent` | Default slot. |
| `Progress` | `value`, `max` (default `100`), `label` (default `Progress`) | Native `<progress>`. Omit `value` for indeterminate progress. |
| `Loader` | `label` (default `Loading`), `variant`: `bar`, `blocks`, `value` | No required content. |
| `Spinner` | `label` (default `Loading`), `size`: `sm`, `md`, `lg`, `variant`: `circle`, `dots`, `arrows`, `cross`, `square`, `pie`, `half`, `vertical-bars` | Terminal glyph variants stop animating when reduced motion is enabled. |

## Forms

| Component | Component props | Content |
|---|---|---|
| `Input` | `size`: `sm`, `md`, `lg` (default `md`) | Native input attributes; use a separate `Label` or `aria-label`. |
| `Textarea` | `size`: `sm`, `md`, `lg` (default `md`), `rows` (default `4`) | Native textarea attributes. |
| `Select` | `label` | Default slot contains native `<option>` elements; other select attributes are forwarded. |
| `Checkbox` | `label` (optional) | Native checkbox; default slot can provide rich label content. |
| `Radio` | `name`, `options` (`{ value, label, disabled? }[]`), `value`, `legend`, `required`, `disabled`, `orientation`: `vertical`, `horizontal` | Options render as one native radio group. |
| `Toggle` | `label`, `onLabel` (default `ON`), `offLabel` (default `OFF`) | Native checkbox with switch semantics and native form value. |
| `Switch` | Same props as `Toggle` | Equivalent exported name for switch-style controls. |
| `Slider` | `label`, `value` (default `50`), `min` (default `0`), `max` (default `100`), `step` (default `1`), `showValue` (default `true`) | Native range input; the displayed output follows input changes. |
| `Range` | Same props as `Slider` | Equivalent exported name matching WebTUI's range control. |
| `ComboBox` | `options` (`{ value, label, description? }[]`), `id`, `name`, `label`, `placeholder`, `value`, `disabled`, `required` | Filterable listbox searches labels and descriptions. Arrow keys/Home/End move the active option, Enter selects, and Escape closes. The selected option value is submitted with `name`. |
| `DatePicker` | `label`, `min`, `max`, `value`, `required`, `disabled`, `id`, `name`, plus native input attributes | Native date input plus an optional DOS-style calendar. Calendar supports previous/next month, date bounds, arrow keys, Home/End, Escape, and form change events. |

## Layout and navigation

| Component | Component props | Content |
|---|---|---|
| `Card` | `title` | Default slot. |
| `CardDouble` | `title`, `eyebrow` | Default slot. |
| `Grid` | `columns` (positive integer or `auto`, default `2`), `gap` (default `1`), optional `rowGap`, `columnGap` | Default slot. Gaps use character units and clamp to zero; separate gap props override `gap`. |
| `GridItem` | `span` (optional positive integer column count) | Default slot; child for `Grid`. |
| `Box` | `variant`: `square`, `rounded`, `double`; `shear`: `none`, `top`, `bottom`, `both` | Default slot; theme-aware composable frame. |
| `Divider` | `label`, `vertical` (default `false`), `character` (default `─`) | Decorative separator with an optional label. |
| `Separator` | `label` | Native horizontal rule or labelled separator. |
| `Accordion` | `title`, `name` (to group exclusive disclosures), `open` | Default slot; native `<details>` disclosure. |
| `Tabs` | `tabs` (`{ id, label, content, disabled? }[]`), `label` (default `Tabs`) | First enabled tab is selected initially; if all tabs are disabled, the first panel remains visible. Optional named slots match each tab `id`; otherwise uses its text `content`. Arrow Left/Right and Home/End move and activate enabled tabs. |
| `SidebarLayout` | `sidebarWidth` (default `16rem`) | `sidebar` named slot plus default main content slot. |
| `Navigation` | `items` (`{ href, label, current? }[]`), `label`, `orientation`: `horizontal`, `vertical` | Renders a labelled navigation landmark. |
| `Menu` | `label` (default `Open menu`), `items` (`{ href, label, disabled? }[]`) | Native disclosure containing links; Escape closes the menu and returns focus to the summary. Disabled items render as non-interactive text. Default slot follows the item list for custom content. |
| `BreadCrumbs` | `items` (`{ href?, label, current? }[]`), `label`, `separator` (default `/`) | Renders an ordered breadcrumb navigation landmark. |
| `View` | `columns` in `ch`, `rows` in `lh`, `tabindex` (defaults to `0`) | Default slot; sets character-cell dimensions and can receive keyboard focus for scrolling. Set `tabindex={-1}` to remove it from sequential focus. |

## Overlays and data display

| Component | Component props | Content and interaction |
|---|---|---|
| `Dialog` | `title`, `trigger` (default `Open dialog`), `id`, `class`, `closeLabel` | Default slot; native modal dialog with focus handling, Escape dismissal, backdrop dismissal, and a close button. |
| `Drawer` | `title`, `trigger` (default `Open panel`), `id`, `side`: `left`, `right`, `bottom`, `class` | Default slot; native modal dialog styled as a drawer. |
| `Popover` | `label`, `placement`: `start`, `end` | Default slot; native `<details>` disclosure. Escape closes and returns focus to the summary. |
| `Tooltip` | `content`, `placement`: `top`, `bottom` | Default slot should be a short, non-interactive label; shows on hover and keyboard focus. Avoid placing focusable controls inside the trigger. |
| `Table` | `caption`, `compact` | Default slot contains semantic table sections/rows; optional named `caption` slot. |
| `TreeView` | `label` (default `Tree`) | Default slot supports nested `<details><summary>` and lists. Up/Down moves through visible nodes, Home/End moves to the first/last, Right expands or enters, and Left collapses or returns to the parent. |

## Themes

Set `data-tui-theme` on a wrapper. Available names are `dark`, `light`, `amber`, `catppuccin`, `everforest`, `gruvbox`, `nord`, `osmium`, and `vitesse`. Components inherit CSS variables, so a theme can also be scoped to a subtree.
