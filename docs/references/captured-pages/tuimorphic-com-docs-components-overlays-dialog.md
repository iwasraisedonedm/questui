# Dialog | Tuimorphic

- URL: https://tuimorphic.com/docs/components/overlays/dialog
- Capture: docs/references/assets/tuimorphic-com-docs-components-overlays-dialog.png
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

# Dialog

Modal dialog for focused interactions with backdrop overlay.

## Import

```
import { Dialog } from 'tuimorphic';
```

## Basic Usage

Open Dialog

```
<Dialog
  trigger={<Button>Open Dialog</Button>}
  title="Confirm Action"
>
  <p>Are you sure you want to proceed?</p>
</Dialog>
```

## Props

PropTypeDefaultDescription

openboolean-Whether the dialog is open (controlled)

defaultOpenboolean-Default open state (uncontrolled)

onOpenChange(open: boolean) => void-Callback when open state changes

titleReact.ReactNode-Dialog title

childrenReact.ReactNode-Dialog content

triggerReact.ReactElement-Trigger element

classNamestring-Additional CSS class names

## Variants

### With Content

Open Form Dialog

```
<Dialog
  trigger={<Button>Open</Button>}
  title="Dialog Title"
>
  <p>Dialog content goes here.</p>
</Dialog>
```

### Controlled

Open ControlledStatus: Closed

```
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open Dialog</Button>

<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Controlled Dialog"
>
  <p>This dialog is controlled externally.</p>
  <Button onClick={() => setOpen(false)}>Close</Button>
</Dialog>
```

### Confirmation Dialog

```
<Dialog
  trigger={<Button variant="secondary">Delete Item</Button>}
  title="Confirm Deletion"
>
  <p>Are you sure you want to delete this item? This action cannot be undone.</p>
  <div style={{ display: 'flex', gap: '1ch', marginTop: '2ch' }}>
    <Button variant="secondary">Cancel</Button>
    <Button variant="primary">Delete</Button>
  </div>
</Dialog>
```

## Compound Components

For advanced usage, use the exported sub-components:

```
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogBackdrop,
  DialogPopup,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'tuimorphic';

<DialogRoot>
  <DialogTrigger render={<Button>Open</Button>} />
  <DialogPortal>
    <DialogBackdrop />
    <DialogPopup>
      <DialogTitle>Custom Dialog</DialogTitle>
      <DialogDescription>
        Full control over dialog structure.
      </DialogDescription>
      <DialogClose>[X]</DialogClose>
    </DialogPopup>
  </DialogPortal>
</DialogRoot>
```

Previous

BreadCrumbs

Next

Drawer

### On this page

ImportBasic UsagePropsVariantsWith ContentControlledConfirmation DialogCompound Components
