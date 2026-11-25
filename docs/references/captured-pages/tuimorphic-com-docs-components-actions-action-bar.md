# ActionBar | Tuimorphic

- URL: https://tuimorphic.com/docs/components/actions/action-bar
- Capture: docs/references/assets/tuimorphic-com-docs-components-actions-action-bar.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

## Rendered page text

Tuimorphic

Tuimorphic

Search

⌘K

DocumentationGitHubnpm

Getting StartedInstallationTheming

Components

Actions

ButtonActionButtonActionBar

Form Controls

InputTextAreaSelectCheckboxRadioToggleSliderComboBoxDatePicker

Layout

CardCardDoubleGridDividerAccordionTabsSidebarLayout

Navigation

NavigationMenuBreadCrumbs

Overlays

DialogDrawerPopoverTooltip

Feedback

AlertMessageBadgeProgressLoader

Data Display

TableCodeBlockTreeView

Typography

HeadingTextLabelCode

Misc

Avatar

On this pageImport

# ActionBar

Container for ActionButtons, creating toolbar layouts inspired by classic file managers.

## Import

```
import { ActionBar, ActionButton } from 'tuimorphic';
```

## Basic Usage

NNewOOpenSSave

```
<ActionBar>
  <ActionButton hotkey="N">New</ActionButton>
  <ActionButton hotkey="O">Open</ActionButton>
  <ActionButton hotkey="S">Save</ActionButton>
</ActionBar>
```

## Props

PropTypeDefaultDescription

position'top' | 'bottom''top'Visual position styling (affects border placement)

children*React.ReactNode—ActionButton components or other elements

classNamestring—Additional CSS class names

styleReact.CSSProperties—Inline styles

refReact.Ref<HTMLDivElement>—Forwarded ref to the container element

## Positions

Position: top (default)

1Action 12Action 2

Position: bottom

1Action 12Action 2

```
<ActionBar position="top">
  <ActionButton hotkey="1">Action 1</ActionButton>
  <ActionButton hotkey="2">Action 2</ActionButton>
</ActionBar>

<ActionBar position="bottom">
  <ActionButton hotkey="1">Action 1</ActionButton>
  <ActionButton hotkey="2">Action 2</ActionButton>
</ActionBar>
```

The position prop affects border styling to visually anchor the bar to the top or bottom of a container.

## With Danger Actions

EEditCCopyDDelete

```
<ActionBar>
  <ActionButton hotkey="E">Edit</ActionButton>
  <ActionButton hotkey="C">Copy</ActionButton>
  <ActionButton hotkey="D" variant="secondary">Delete</ActionButton>
</ActionBar>
```

## File Manager Style

Classic Norton Commander / Midnight Commander inspired layout:

F1HelpF2RenameF3ViewF4EditF5CopyF6MoveF7MkdirF8Delete

Status: Ready

```
<ActionBar>
  <ActionButton hotkey="F1">Help</ActionButton>
  <ActionButton hotkey="F2">Rename</ActionButton>
  <ActionButton hotkey="F3">View</ActionButton>
  <ActionButton hotkey="F4">Edit</ActionButton>
  <ActionButton hotkey="F5">Copy</ActionButton>
  <ActionButton hotkey="F6">Move</ActionButton>
  <ActionButton hotkey="F7">Mkdir</ActionButton>
  <ActionButton hotkey="F8" variant="secondary">Delete</ActionButton>
</ActionBar>
```

## Editor Style

Nano/Pico editor inspired layout with control key notation:

^SSave^OOpen^XCut^CCopy^VPaste^QQuit

```
<ActionBar>
  <ActionButton hotkey="^S">Save</ActionButton>
  <ActionButton hotkey="^O">Open</ActionButton>
  <ActionButton hotkey="^X">Cut</ActionButton>
  <ActionButton hotkey="^C">Copy</ActionButton>
  <ActionButton hotkey="^V">Paste</ActionButton>
  <ActionButton hotkey="^Q" variant="secondary">Quit</ActionButton>
</ActionBar>
```

## Mixed Variants

YYesNNoCCancel

```
<ActionBar>
  <ActionButton variant="primary" hotkey="Y">Yes</ActionButton>
  <ActionButton variant="secondary" hotkey="N">No</ActionButton>
  <ActionButton variant="secondary" hotkey="C">Cancel</ActionButton>
</ActionBar>
```

## Full Width with Spacer

Use flexbox to space groups of actions:

NNewOOpen

SSaveQQuit

```
<ActionBar style={{ width: '100%', justifyContent: 'space-between' }}>
  <div className="flex gap-2">
    <ActionButton hotkey="N">New</ActionButton>
    <ActionButton hotkey="O">Open</ActionButton>
  </div>
  <div className="flex gap-2">
    <ActionButton hotkey="S">Save</ActionButton>
    <ActionButton hotkey="Q" variant="secondary">Quit</ActionButton>
  </div>
</ActionBar>
```

## Layout Patterns

### Fixed Bottom Bar

```
<div style={{ position: 'relative', height: '300px' }}>
  <div style={{ padding: '1rem' }}>
    {/* Content */}
  </div>
  <ActionBar
    position="bottom"
    style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}
  >
    <ActionButton hotkey="S">Save</ActionButton>
    <ActionButton hotkey="C">Cancel</ActionButton>
  </ActionBar>
</div>
```

### In a Dialog

```
import { Dialog, ActionBar, ActionButton } from 'tuimorphic';

<Dialog title="Confirm Delete">
  <p>Are you sure you want to delete this file?</p>
  <ActionBar position="bottom">
    <ActionButton variant="primary" hotkey="Y">Yes, Delete</ActionButton>
    <ActionButton variant="secondary" hotkey="N">Cancel</ActionButton>
  </ActionBar>
</Dialog>
```

## Accessibility

- ActionBar is a semantic div container

- ActionButtons inside receive proper focus management

- Tab navigation moves between action buttons

- Works with screen readers

## Styling

VariableDescription

--theme-borderBorder color

--theme-backgroundBackground color

## Related Components

- ActionButton - Buttons used inside ActionBar

- Button - Standard button component

Previous

ActionButton

Next

Input

### On this page

ImportBasic UsagePropsPositionsWith Danger ActionsFile Manager StyleEditor StyleMixed VariantsFull Width with SpacerLayout PatternsFixed Bottom BarIn a DialogAccessibilityStylingRelated Components
