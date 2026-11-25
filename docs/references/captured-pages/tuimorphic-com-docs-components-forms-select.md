# Select | Tuimorphic

- URL: https://tuimorphic.com/docs/components/forms/select
- Capture: docs/references/assets/tuimorphic-com-docs-components-forms-select.png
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

# Select

Terminal-style dropdown select component for choosing from a list of options.

## Import

```
import { Select } from 'tuimorphic';
```

## Basic Usage

Select a country▼

```
<Select
  placeholder="Select a country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
  ]}
/>
```

## Props

PropTypeDefaultDescription

options*SelectOption[]—Array of options to display

valuestring—Selected value (controlled)

defaultValuestring—Default selected value (uncontrolled)

onValueChange(value: string) => void—Callback when value changes

placeholderstring'Select...'Placeholder text

labelstring—Label text

disabledbooleanfalseWhether the select is disabled

namestring—Name attribute for forms

classNamestring—Additional CSS class names

### SelectOption Type

```
interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
```

## With Label

CountrySelect a country▼

```
<Select
  label="Country"
  placeholder="Select a country"
  options={countries}
/>
```

## Disabled State

Country (Disabled)Select a country▼

```
<Select
  label="Country (Disabled)"
  placeholder="Select a country"
  options={countries}
  disabled
/>
```

## Disabled Options

Individual options can be disabled:

```
<Select
  label="Select Plan"
  placeholder="Choose a plan"
  options={[
    { value: 'free', label: 'Free Plan' },
    { value: 'basic', label: 'Basic Plan' },
    { value: 'pro', label: 'Pro Plan', disabled: true },
    { value: 'enterprise', label: 'Enterprise Plan', disabled: true },
  ]}
/>
```

## Controlled Select

Favorite CountrySelect a country▼

Selected: (none)

```
const [value, setValue] = useState('');

<Select
  label="Country"
  placeholder="Select a country"
  options={countries}
  value={value}
  onValueChange={setValue}
/>
```

## Features

- Built on Base UI's accessible select primitive

- Keyboard navigation (Arrow keys, Enter, Escape)

- Supports disabled state and disabled options

- Works as controlled or uncontrolled component

## Keyboard Navigation

KeyAction

Space / EnterOpen dropdown / select highlighted option

Arrow DownHighlight next option

Arrow UpHighlight previous option

EscapeClose dropdown

HomeHighlight first option

EndHighlight last option

## Accessibility

- Built on accessible Base UI primitives

- Proper ARIA attributes for screen readers

- Keyboard navigable

- Focus management

## Styling

VariableDescription

--theme-borderSelect border color

--theme-backgroundSelect background

--theme-textSelect text color

--theme-buttonOption hover background

## Related Components

- ComboBox - Searchable select

- RadioGroup - For small option sets

- Input - Text input

Previous

TextArea

Next

Checkbox

### On this page

ImportBasic UsagePropsSelectOption TypeWith LabelDisabled StateDisabled OptionsControlled SelectFeaturesKeyboard NavigationAccessibilityStylingRelated Components
