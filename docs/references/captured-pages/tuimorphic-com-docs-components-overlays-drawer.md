# Drawer | Tuimorphic

- URL: https://tuimorphic.com/docs/components/overlays/drawer
- Capture: docs/references/assets/tuimorphic-com-docs-components-overlays-drawer.png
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

# Drawer

Slide-in panel from screen edges for secondary content and navigation.

## Import

```
import { Drawer } from 'tuimorphic';
```

## Basic Usage

Open Left Drawer

```
<Drawer
  trigger={<Button>Open Menu</Button>}
  title="NAVIGATION"
  side="left"
>
  <nav>Navigation links here</nav>
</Drawer>
```

## Props

PropTypeDefaultDescription

openboolean-Whether the drawer is open (controlled)

defaultOpenboolean-Default open state (uncontrolled)

onOpenChange(open: boolean) => void-Callback when open state changes

side'left' | 'right' | 'top' | 'bottom''left'Side the drawer slides in from

titleReact.ReactNode-Drawer title displayed in the header

descriptionReact.ReactNode-Drawer description (optional subtitle)

childrenReact.ReactNode-Drawer content

triggerReact.ReactElement-Trigger element for uncontrolled usage

classNamestring-Additional CSS class names for the drawer panel

## Variants

### Right Side

Open Right Drawer

```
<Drawer trigger={<Button>Right</Button>} side="right" title="RIGHT">
  <p>Content slides from right</p>
</Drawer>
```

### Bottom Side

Open Bottom Drawer

```
<Drawer trigger={<Button>Bottom</Button>} side="bottom" title="BOTTOM">
  <p>Content slides from bottom</p>
</Drawer>
```

### With Content

Open Menu

```
<Drawer
  trigger={<Button>Open</Button>}
  title="ACCOUNT"
  description="Manage your account settings"
  side="right"
>
  <p>Account content</p>
</Drawer>
```

### Side Variants

```
<Drawer trigger={<Button>Left</Button>} side="left" title="LEFT">
  <p>Content slides from left</p>
</Drawer>

<Drawer trigger={<Button>Right</Button>} side="right" title="RIGHT">
  <p>Content slides from right</p>
</Drawer>

<Drawer trigger={<Button>Top</Button>} side="top" title="TOP">
  <p>Content slides from top</p>
</Drawer>

<Drawer trigger={<Button>Bottom</Button>} side="bottom" title="BOTTOM">
  <p>Content slides from bottom</p>
</Drawer>
```

### Controlled

```
const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>Open Drawer</Button>

<Drawer
  open={isOpen}
  onOpenChange={setIsOpen}
  title="SETTINGS"
  side="right"
>
  <p>Settings content here</p>
</Drawer>
```

## Compound Components

For advanced usage:

```
import {
  DrawerRoot,
  DrawerTrigger,
  DrawerPortal,
  DrawerBackdrop,
  DrawerPanel,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  DrawerContent,
} from 'tuimorphic';
```

Previous

Dialog

Next

Popover

### On this page

ImportBasic UsagePropsVariantsRight SideBottom SideWith ContentSide VariantsControlledCompound Components
