# Progress | Tuimorphic

- URL: https://tuimorphic.com/docs/components/feedback/progress
- Capture: docs/references/assets/tuimorphic-com-docs-components-feedback-progress.png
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

# Progress

Progress bar with terminal-style character display.

## Import

```
import { Progress } from 'tuimorphic';
```

## Usage

The Progress component displays a progress bar with customizable fill and empty characters.

[██████████░░░░░░░░░░]

```
<Progress value={50} />
```

## Props

PropTypeDefaultDescription

valuenumber-Current progress value (0-100) (required)

maxnumber100Maximum value

fillCharstring'█'Character used for filled portion

emptyCharstring'░'Character used for empty portion

widthnumber20Width in characters

showLabelbooleanfalseWhether to show percentage label

classNamestring-Additional CSS class names

## Variants

### Basic

```
<Progress value={50} />
```

### With Label

[█████░░░░░░░░░░░░░░░]

25%

[██████████░░░░░░░░░░]

50%

[███████████████░░░░░]

75%

[████████████████████]

100%

```
<Progress value={75} showLabel />
```

### Animated

[██░░░░░░░░░░░░░░░░░░]

12%

### Custom Characters

[============--------]

[############........]

[************________]

[>>>>>>>>>>>> ]

```
<Progress value={30} fillChar="=" emptyChar="-" />
<Progress value={60} fillChar="#" emptyChar="." />
```

### Different Widths

```
<Progress value={50} width={10} />
<Progress value={50} width={20} />
<Progress value={50} width={30} />
```

### Progress Steps

```
<Progress value={0} showLabel />
<Progress value={25} showLabel />
<Progress value={50} showLabel />
<Progress value={75} showLabel />
<Progress value={100} showLabel />
```

### With Custom Max

```
<Progress value={5} max={10} showLabel />
```

Previous

Badge

Next

Loader

### On this page

ImportUsagePropsVariantsBasicWith LabelAnimatedCustom CharactersDifferent WidthsProgress StepsWith Custom Max
