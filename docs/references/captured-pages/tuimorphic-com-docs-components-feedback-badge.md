# Badge | Tuimorphic

- URL: https://tuimorphic.com/docs/components/feedback/badge
- Capture: docs/references/assets/tuimorphic-com-docs-components-feedback-badge.png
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

# Badge

Status indicators and labels with variant-based styling.

## Import

```
import { Badge } from 'tuimorphic';
```

## Usage

The Badge component displays status indicators and labels with terminal aesthetics.

Default

```
<Badge>Default</Badge>
```

## Props

PropTypeDefaultDescription

variant'default' | 'success' | 'warning' | 'error' | 'info''default'Visual variant

childrenReact.ReactNode-Badge content

classNamestring-Additional CSS class names

## Variants

### Status Variants

DefaultSuccessWarningErrorInfo

```
<Badge variant="default">Default</Badge>
<Badge variant="success">Online</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Offline</Badge>
<Badge variant="info">New</Badge>
```

### Common Use Cases

```
// Status indicators
<Badge variant="success">Active</Badge>
<Badge variant="error">Inactive</Badge>

// Labels
<Badge variant="info">Beta</Badge>
<Badge variant="warning">Deprecated</Badge>

// Counts
<Badge variant="default">42</Badge>
```

Previous

Message

Next

Progress

### On this page

ImportUsagePropsVariantsStatus VariantsCommon Use Cases
