# Popover | Tuimorphic

- URL: https://tuimorphic.com/docs/components/overlays/popover
- Capture: docs/references/assets/tuimorphic-com-docs-components-overlays-popover.png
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

# Popover

Transient overlay content with positioning and optional title/description.

## Import

```
import { Popover, PopoverTitle, PopoverDescription, PopoverClose } from 'tuimorphic';
```

## Basic Usage

Show Info

```
<Popover trigger={<Button>Open</Button>}>
  <p>Popover content goes here</p>
</Popover>
```

## Props

### Popover

PropTypeDefaultDescription

triggerReact.ReactElement-Element that triggers the popover to open

childrenReact.ReactNode-Popover content

side'top' | 'bottom' | 'left' | 'right''bottom'Placement relative to trigger

align'start' | 'center' | 'end''center'Alignment along the side

sideOffsetnumber4Distance from the trigger element in pixels

openboolean-Whether the popover is open (controlled)

defaultOpenboolean-Default open state (uncontrolled)

onOpenChange(open: boolean) => void-Callback when open state changes

classNamestring-Additional CSS class names for the popup

## Variants

### Positions

TopBottomLeftRight

```
<Popover trigger={<Button>Top</Button>} side="top">
  <p>Above the trigger</p>
</Popover>

<Popover trigger={<Button>Right</Button>} side="right">
  <p>Right of the trigger</p>
</Popover>

<Popover trigger={<Button>Left</Button>} side="left">
  <p>Left of the trigger</p>
</Popover>
```

### With Form

Subscribe

```
<Popover
  trigger={<Button>Info</Button>}
  side="bottom"
  align="start"
  sideOffset={8}
>
  <PopoverTitle>Information</PopoverTitle>
  <PopoverDescription>
    Additional details about this item.
  </PopoverDescription>
</Popover>
```

### With Close Button

```
<Popover trigger={<Button>Settings</Button>}>
  <PopoverTitle>Settings</PopoverTitle>
  <PopoverDescription>Configure your preferences.</PopoverDescription>
  <PopoverClose>[X]</PopoverClose>
</Popover>
```

### Controlled

```
const [open, setOpen] = useState(false);

<Popover
  open={open}
  onOpenChange={setOpen}
  trigger={<Button>Toggle</Button>}
>
  <p>Controlled popover content</p>
  <PopoverClose>Close</PopoverClose>
</Popover>
```

## Compound Components

For advanced usage:

```
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverPortal,
  PopoverPositioner,
  PopoverPopup,
  PopoverArrow,
} from 'tuimorphic';
```

Previous

Drawer

Next

Tooltip

### On this page

ImportBasic UsagePropsPopoverVariantsPositionsWith FormWith Close ButtonControlledCompound Components
