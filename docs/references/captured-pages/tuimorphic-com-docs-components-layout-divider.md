# Divider | Tuimorphic

- URL: https://tuimorphic.com/docs/components/layout/divider
- Capture: docs/references/assets/tuimorphic-com-docs-components-layout-divider.png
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

# Divider

Visual separator for content sections with horizontal or vertical orientation.

## Import

```
import { Divider } from 'tuimorphic';
```

## Usage

The Divider component separates content sections with a simple line in either horizontal or vertical orientation.

Content above the divider.

Content below the divider.

```
<Divider />
```

## Props

PropTypeDefaultDescription

orientation'horizontal' | 'vertical''horizontal'Orientation of the divider

classNamestring-Additional CSS class names

## Variants

### Horizontal

Content above the divider.

Content below the divider.

```
<p>Content above</p>
<Divider />
<p>Content below</p>
```

### Vertical

Left content

Right content

```
<div style={{ display: 'flex', alignItems: 'center', height: '50px' }}>
  <span>Left</span>
  <Divider orientation="vertical" />
  <span>Right</span>
</div>
```

### In Card Layout

## USER PROFILE

Name: John Doe

Role: Administrator

Email: john@example.com

Status: Active

```
<Card title="Settings">
  <p>General settings</p>
  <Divider />
  <p>Advanced settings</p>
</Card>
```

Previous

Grid

Next

Accordion

### On this page

ImportUsagePropsVariantsHorizontalVerticalIn Card Layout
