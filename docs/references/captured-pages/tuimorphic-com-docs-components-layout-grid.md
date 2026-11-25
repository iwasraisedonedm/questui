# Grid | Tuimorphic

- URL: https://tuimorphic.com/docs/components/layout/grid
- Capture: docs/references/assets/tuimorphic-com-docs-components-layout-grid.png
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

# Grid

Flexible CSS Grid layout with monospace-aligned character-width spacing.

## Import

```
import { Grid, GridItem } from 'tuimorphic';
```

## Usage

The Grid component uses CSS Grid with character-width (ch) based gaps for proper TUI alignment.

Item 1

Item 2

Item 3

Item 4

Item 5

Item 6

```
<Grid columns={3} gap={2}>
  <GridItem>Item 1</GridItem>
  <GridItem>Item 2</GridItem>
  <GridItem>Item 3</GridItem>
</Grid>
```

## Props

### Grid

PropTypeDefaultDescription

childrenReact.ReactNode-Grid content (typically GridItem elements)

columnsnumber | 'auto''auto'Number of columns, or 'auto' for auto-fit responsive columns

gapnumber2Gap between items in ch units

rowGapnumber-Gap between rows in ch units (overrides gap)

columnGapnumber-Gap between columns in ch units (overrides gap)

classNamestring-Additional CSS class name

### GridItem

PropTypeDefaultDescription

childrenReact.ReactNode-Grid item content

spannumber-Number of columns to span

classNamestring-Additional CSS class name

## Variants

### Basic

Item 1

Item 2

Item 3

Item 4

Item 5

Item 6

```
<Grid columns={3} gap={2}>
  <GridItem>Item 1</GridItem>
  <GridItem>Item 2</GridItem>
  <GridItem>Item 3</GridItem>
  <GridItem>Item 4</GridItem>
  <GridItem>Item 5</GridItem>
  <GridItem>Item 6</GridItem>
</Grid>
```

### With Spanning

Span 2

Normal

Normal

Normal

Span 3

Full Width (Span 4)

```
<Grid columns={4} gap={2}>
  <GridItem span={2}>Wide Item</GridItem>
  <GridItem>Normal Item</GridItem>
  <GridItem>Normal Item</GridItem>
  <GridItem span={4}>Full Width Item</GridItem>
</Grid>
```

### Auto-fit Responsive

Auto 1

Auto 2

Auto 3

Auto 4

Auto 5

```
<Grid columns="auto" gap={4}>
  <GridItem>Responsive Item 1</GridItem>
  <GridItem>Responsive Item 2</GridItem>
  <GridItem>Responsive Item 3</GridItem>
</Grid>
```

### Custom Row/Column Gaps

Row gap: 4ch

Column gap: 8ch

Different gaps

For layout

```
<Grid columns={3} rowGap={4} columnGap={2}>
  <GridItem>Item 1</GridItem>
  <GridItem>Item 2</GridItem>
  <GridItem>Item 3</GridItem>
</Grid>
```

Previous

CardDouble

Next

Divider

### On this page

ImportUsagePropsGridGridItemVariantsBasicWith SpanningAuto-fit ResponsiveCustom Row/Column Gaps
