# CardDouble | Tuimorphic

- URL: https://tuimorphic.com/docs/components/layout/card-double
- Capture: docs/references/assets/tuimorphic-com-docs-components-layout-card-double.png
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

# CardDouble

Double-line bordered container with corner labels for nested layouts.

## Import

```
import { CardDouble, CardDoubleInner } from 'tuimorphic';
```

## Basic Usage

## SYSTEM INFO

System status: OK

Last checked: 2024-01-15 14:32:00 UTC

```
<CardDouble title="SYSTEM INFO">
  <p>System status: OK</p>
  <p>Last checked: 2024-01-15 14:32:00 UTC</p>
</CardDouble>
```

## Props

PropTypeDefaultDescription

titlestring—Title displayed in the card header

leftCornerstring—Left corner label text

rightCornerstring—Right corner label text

children*React.ReactNode—Card content

classNamestring—Additional CSS class names

### CardDoubleInner Props

PropTypeDefaultDescription

titlestring—Title displayed in the inner card header

children*React.ReactNode—Inner card content

classNamestring—Additional CSS class names

## Variants

### With Corner Labels

Use corner labels to add window-style decorations:

[1]

## MAIN WINDOW

[X]

Double-bordered container with corner labels.

Perfect for terminal-style dialogs and windows.

```
<CardDouble title="MAIN WINDOW" leftCorner="[1]" rightCorner="[X]">
  <p>Double-bordered container with corner labels.</p>
  <p>Perfect for terminal-style dialogs and windows.</p>
</CardDouble>
```

### Nested Cards

Use CardDoubleInner for multi-level nesting:

## APPLICATION

### SETTINGS

Theme: Dark

Font: Unifont

### STATUS

Connection: Active

Uptime: 12:34:56

```
<CardDouble title="APPLICATION">
  <CardDoubleInner title="SETTINGS">
    <p>Theme: Dark</p>
    <p>Font: Unifont</p>
  </CardDoubleInner>
  <CardDoubleInner title="STATUS">
    <p>Connection: Active</p>
    <p>Uptime: 12:34:56</p>
  </CardDoubleInner>
</CardDouble>
```

### Multiple Cards

Use multiple CardDouble components for dashboards:

[OK]

## SERVER 01

CPU: 45% | MEM: 2.1GB | NET: 12Mbps

[OK]

## SERVER 02

CPU: 62% | MEM: 3.4GB | NET: 8Mbps

[!!]

## SERVER 03

[!]

CPU: 92% | MEM: 7.8GB | NET: 2Mbps

```
<CardDouble title="SERVER 01" leftCorner="[OK]">
  <p>CPU: 45% | MEM: 2.1GB | NET: 12Mbps</p>
</CardDouble>
<CardDouble title="SERVER 02" leftCorner="[OK]">
  <p>CPU: 62% | MEM: 3.4GB | NET: 8Mbps</p>
</CardDouble>
<CardDouble title="SERVER 03" leftCorner="[!!]" rightCorner="[!]">
  <p>CPU: 92% | MEM: 7.8GB | NET: 2Mbps</p>
</CardDouble>
```

## Accessibility

- Uses semantic <article> elements for proper document structure

- Header titles use appropriate heading levels (<h2>, <h3>)

- Corner labels are marked with aria-hidden when empty

## Styling

CardDouble uses CSS custom properties for theming:

VariableDescription

--theme-borderBorder color for double-line borders

--theme-backgroundCard background color

--theme-foregroundText color

Previous

Card

Next

Grid

### On this page

ImportBasic UsagePropsCardDoubleInner PropsVariantsWith Corner LabelsNested CardsMultiple CardsAccessibilityStyling
