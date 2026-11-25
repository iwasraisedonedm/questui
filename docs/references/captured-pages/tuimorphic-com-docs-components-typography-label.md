# Label | Tuimorphic

- URL: https://tuimorphic.com/docs/components/typography/label
- Capture: docs/references/assets/tuimorphic-com-docs-components-typography-label.png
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

# Label

Form field labels with terminal-aesthetic uppercase styling.

## Import

```
import { Label } from 'tuimorphic';
```

## Usage

The Label component provides form field labels with terminal aesthetics and support for required/optional indicators.

Username

```
<Label>USERNAME</Label>
```

## Props

PropTypeDefaultDescription

variant'default' | 'required' | 'optional' | 'disabled''default'Visual variant

size'sm' | 'md' | 'lg''md'Label size

requiredbooleanfalseShow required indicator (*)

optionalbooleanfalseShow optional indicator

childrenReact.ReactNode-Label content

classNamestring-Additional CSS class names

## Variants

### Basic

```
<Label>USERNAME</Label>
```

### Required

Email Address*

```
<Label required>EMAIL ADDRESS</Label>
```

### Optional

Nickname(optional)

```
<Label optional>NICKNAME</Label>
```

### Sizes

Small LabelMedium Label (Default)Large Label

```
<Label size="sm">Small Label</Label>
<Label size="md">Medium Label</Label>
<Label size="lg">Large Label</Label>
```

### Variants

Default LabelRequired LabelOptional LabelDisabled Label

```
<Label variant="default">Default</Label>
<Label variant="required">Required</Label>
<Label variant="optional">Optional</Label>
<Label variant="disabled">Disabled</Label>
```

### With Form Fields

```
<div>
  <Label htmlFor="email" required>EMAIL</Label>
  <Input id="email" type="email" />
</div>

<div>
  <Label htmlFor="bio" optional>BIO</Label>
  <TextArea id="bio" />
</div>
```

Previous

Text

Next

Code

### On this page

ImportUsagePropsVariantsBasicRequiredOptionalSizesVariantsWith Form Fields
