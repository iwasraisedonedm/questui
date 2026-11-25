# ComboBox | Tuimorphic

- URL: https://tuimorphic.com/docs/components/forms/combo-box
- Capture: docs/references/assets/tuimorphic-com-docs-components-forms-combo-box.png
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

# ComboBox

Autocomplete input combining text entry with dropdown selection and filtering.

## Import

```
import { ComboBox } from 'tuimorphic';
```

## Basic Usage

▼

```
<ComboBox
  placeholder="Search countries..."
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
  ]}
/>
```

## Props

PropTypeDefaultDescription

options*ComboBoxOption[]—Options to display in the dropdown

valuestring—Selected value (controlled)

defaultValuestring''Default selected value (uncontrolled)

onValueChange(value: string) => void—Callback when value changes

placeholderstring'Search...'Placeholder text

labelstring—Label text

disabledbooleanfalseWhether the combobox is disabled

classNamestring—Additional CSS class names

refReact.Ref<HTMLInputElement>—Forwarded ref to the input element

### ComboBoxOption Type

```
interface ComboBoxOption {
  value: string;
  label: string;
  description?: string;
}
```

## With Label

Country

▼

```
<ComboBox
  label="Country"
  placeholder="Search countries..."
  options={countries}
/>
```

## With Descriptions

Options can include descriptions that are also searchable:

Framework

▼

```
<ComboBox
  label="Country"
  placeholder="Search by name or region..."
  options={[
    { value: 'us', label: 'United States', description: 'North America' },
    { value: 'uk', label: 'United Kingdom', description: 'Europe' },
    { value: 'jp', label: 'Japan', description: 'Asia' },
  ]}
/>
```

## States

Enabled

▼

Disabled

▼

```
<ComboBox label="Enabled" placeholder="Search..." options={options} />
<ComboBox label="Disabled" placeholder="Search..." options={options} disabled />
```

## Default Value

Country

▼

```
<ComboBox
  label="Framework"
  defaultValue="React"
  options={frameworks}
/>
```

## Controlled ComboBox

Country

▼

Value: (empty)

```
const [value, setValue] = useState('');

<ComboBox
  label="Framework"
  placeholder="Search frameworks..."
  options={frameworks}
  value={value}
  onValueChange={setValue}
/>
```

## Interactive Example

Country

▼

Framework

▼

Country: (none)

Framework: (none)

```
const [country, setCountry] = useState('');
const [framework, setFramework] = useState('');

<ComboBox
  label="Country"
  placeholder="Search countries..."
  options={countries}
  value={country}
  onValueChange={setCountry}
/>
<ComboBox
  label="Favorite Framework"
  placeholder="Search frameworks..."
  options={frameworks}
  value={framework}
  onValueChange={setFramework}
/>
```

## Long Option List

Works well with many options:

Long List

▼

```
<ComboBox
  label="Country"
  placeholder="Type to filter 40+ countries..."
  options={allCountries}
/>
```

## Features

- Autocomplete filtering: Type to filter options

- Highlight matching text: Matching portions are highlighted

- Keyboard navigation: Full keyboard support

- Descriptions: Optional description field for each option

- Click or type: Open dropdown by clicking arrow or typing

## Keyboard Navigation

KeyAction

Arrow DownOpen dropdown / highlight next option

Arrow UpHighlight previous option

EnterSelect highlighted option

EscapeClose dropdown

TabClose dropdown and move focus

## Accessibility

- Proper ARIA combobox attributes

- Screen reader support

- Full keyboard navigation

- Focus management

## Styling

VariableDescription

--theme-borderInput and dropdown border

--theme-backgroundInput and dropdown background

--theme-textText color

--theme-buttonHighlighted option background

## Related Components

- Select - For non-searchable dropdowns

- Input - For free-form text entry

Previous

Slider

Next

DatePicker

### On this page

ImportBasic UsagePropsComboBoxOption TypeWith LabelWith DescriptionsStatesDefault ValueControlled ComboBoxInteractive ExampleLong Option ListFeaturesKeyboard NavigationAccessibilityStylingRelated Components
