# ActionButton | Tuimorphic

- URL: https://tuimorphic.com/docs/components/actions/action-button
- Capture: docs/references/assets/tuimorphic-com-docs-components-actions-action-button.png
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

# ActionButton

Terminal-style action button with hotkey display, inspired by classic file managers.

## Import

```
import { ActionButton } from 'tuimorphic';
```

## Basic Usage

Action

```
<ActionButton>Action</ActionButton>
```

## Props

PropTypeDefaultDescription

variant'primary' | 'secondary''primary'Visual style variant

hotkeystring—Hotkey label displayed before the action text (e.g., "F1", "^S")

disabledbooleanfalseWhether the button is disabled

children*React.ReactNode—Action label text

classNamestring—Additional CSS class names

onClick(event: MouseEvent) => void—Click event handler

refReact.Ref<HTMLButtonElement>—Forwarded ref to the button element

## Variants

### All Variants

PrimarySecondary

```
<ActionButton variant="primary">Primary</ActionButton>
<ActionButton variant="secondary">Secondary</ActionButton>
```

Primary - Default style for standard actions.

Secondary - Subdued style for less prominent actions.

## States

### Default States

DefaultDisabled

```
<ActionButton>Default</ActionButton>
<ActionButton disabled>Disabled</ActionButton>
```

### All Variants Disabled

PrimarySecondary

```
<ActionButton variant="primary" disabled>Primary</ActionButton>
<ActionButton variant="secondary" disabled>Secondary</ActionButton>
```

## With Hotkeys

Display keyboard shortcuts using the hotkey prop:

SSaveOOpenQQuit

```
<ActionButton hotkey="S">Save</ActionButton>
<ActionButton hotkey="O">Open</ActionButton>
<ActionButton hotkey="Q" variant="secondary">Quit</ActionButton>
```

### Hotkey Conventions

FormatExampleUsage

F1-F12hotkey="F1"Function keys

^Xhotkey="^S"Ctrl+Key (caret notation)

A-Zhotkey="S"Single letter shortcuts

1-9hotkey="1"Number keys

## Interactive Example

NNewSSaveDDelete

Click an action

```
const [message, setMessage] = useState('Click an action');

<ActionButton hotkey="N" onClick={() => setMessage('New file created')}>
  New
</ActionButton>
<ActionButton hotkey="S" onClick={() => setMessage('File saved')}>
  Save
</ActionButton>
<ActionButton hotkey="D" variant="secondary" onClick={() => setMessage('Item deleted')}>
  Delete
</ActionButton>
```

## Custom Sizes

SmallDefaultLarge

```
<ActionButton style={{ fontSize: '10px' }}>Small</ActionButton>
<ActionButton>Default</ActionButton>
<ActionButton style={{ fontSize: '16px' }}>Large</ActionButton>
```

## Accessibility

- Built on Base UI's accessible button primitive

- Hotkeys are displayed visually but not automatically bound

- Use a keyboard event listener to implement actual hotkey functionality

- Supports keyboard navigation with Enter/Space

- Clear focus states for keyboard users

## Usage with ActionBar

ActionButton is designed to be used inside ActionBar for toolbar-style layouts:

```
import { ActionBar, ActionButton } from 'tuimorphic';

<ActionBar>
  <ActionButton hotkey="F1">Help</ActionButton>
  <ActionButton hotkey="F2">Rename</ActionButton>
  <ActionButton hotkey="F8" variant="secondary">Delete</ActionButton>
</ActionBar>
```

## Styling

VariableDescription

--theme-buttonPrimary button background

--theme-button-textPrimary button text

--theme-button-backgroundSecondary button background

--theme-focused-borderFocus outline color

## Related Components

- ActionBar - Container for action buttons

- Button - Standard button component

Previous

Button

Next

ActionBar

### On this page

ImportBasic UsagePropsVariantsAll VariantsStatesDefault StatesAll Variants DisabledWith HotkeysHotkey ConventionsInteractive ExampleCustom SizesAccessibilityUsage with ActionBarStylingRelated Components
