# Tooltip | Tuimorphic

- URL: https://tuimorphic.com/docs/components/overlays/tooltip
- Capture: docs/references/assets/tuimorphic-com-docs-components-overlays-tooltip.png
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

# Tooltip

Contextual information displayed on hover with configurable positioning.

## Import

```
import { Tooltip } from 'tuimorphic';
```

## Basic Usage

Hover me

```
<Tooltip content="Save your work">
  <Button>Save</Button>
</Tooltip>
```

## Props

PropTypeDefaultDescription

contentReact.ReactNode-Tooltip content (required)

childrenReact.ReactElement-Element that triggers the tooltip (required)

side'top' | 'bottom' | 'left' | 'right''top'Preferred side to render

delaynumber200Delay before showing (ms)

classNamestring-Additional CSS class names for the popup

## Variants

### Position Variants

TopBottomLeftRight

```
<Tooltip content="Above" side="top">
  <Button>Top</Button>
</Tooltip>

<Tooltip content="Below" side="bottom">
  <Button>Bottom</Button>
</Tooltip>

<Tooltip content="To the left" side="left">
  <Button>Left</Button>
</Tooltip>

<Tooltip content="To the right" side="right">
  <Button>Right</Button>
</Tooltip>
```

### Custom Delay

No delayDefault500ms delay

```
<Tooltip content="Quick tooltip" delay={0}>
  <Button>Instant</Button>
</Tooltip>

<Tooltip content="Slow tooltip" delay={500}>
  <Button>Delayed</Button>
</Tooltip>
```

### Rich Content

```
<Tooltip content={<><strong>Tip:</strong> Press Ctrl+S to save</>}>
  <Button>Save</Button>
</Tooltip>
```

### With Icons

```
<Tooltip content="More options">
  <Button>...</Button>
</Tooltip>

<Tooltip content="Settings">
  <Button>Gear Icon</Button>
</Tooltip>
```

### On Various Elements

```
<Tooltip content="Click to learn more">
  <a href="/docs">Documentation</a>
</Tooltip>

<Tooltip content="Current status: Active">
  <Badge variant="success">Online</Badge>
</Tooltip>
```

Previous

Popover

Next

Alert

### On this page

ImportBasic UsagePropsVariantsPosition VariantsCustom DelayRich ContentWith IconsOn Various Elements
