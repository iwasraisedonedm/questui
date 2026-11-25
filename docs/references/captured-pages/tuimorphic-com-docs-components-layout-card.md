# Card | Tuimorphic

- URL: https://tuimorphic.com/docs/components/layout/card
- Capture: docs/references/assets/tuimorphic-com-docs-components-layout-card.png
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

# Card

Container component with MS-DOS terminal aesthetics and configurable title positioning.

## Import

```
import { Card } from 'tuimorphic';
```

## Usage

The Card component provides a container with box-shadow borders and configurable title positioning, styled with MS-DOS terminal aesthetics.

A simple card without a title. Use cards to group related content.

```
<Card title="LOGIN">
  <Input label="Username" />
  <Button>Submit</Button>
</Card>
```

## Props

PropTypeDefaultDescription

titleReact.ReactNode-Title displayed in the card header

mode'left' | 'right' | 'center''center'Title alignment mode

childrenReact.ReactNode-Card content

classNamestring-Additional CSS class names

## Variants

### With Title

## SYSTEM STATUS

All systems operational.

Last checked: 2024-01-15 14:32:00 UTC

```
<Card title="SETTINGS">
  <p>Card content with a title</p>
</Card>
```

### Title Alignment

## LEFT ALIGNED

Title aligned to the left with corner decoration.

## CENTER ALIGNED

Title centered (default mode).

## RIGHT ALIGNED

Title aligned to the right with corner decoration.

```
<Card title="LEFT ALIGNED" mode="left">
  <p>Content with left-aligned title</p>
</Card>

<Card title="CENTER ALIGNED" mode="center">
  <p>Content with centered title</p>
</Card>

<Card title="RIGHT ALIGNED" mode="right">
  <p>Content with right-aligned title</p>
</Card>
```

### Without Title

```
<Card>
  <p>A card without a title</p>
</Card>
```

### Form Container

```
<Card title="SETTINGS">
  <Input label="Name" />
  <Input label="Email" />
  <Button>Save</Button>
</Card>
```

Previous

DatePicker

Next

CardDouble

### On this page

ImportUsagePropsVariantsWith TitleTitle AlignmentWithout TitleForm Container
