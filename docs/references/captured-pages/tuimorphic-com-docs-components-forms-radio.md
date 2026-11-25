# Radio | Tuimorphic

- URL: https://tuimorphic.com/docs/components/forms/radio
- Capture: docs/references/assets/tuimorphic-com-docs-components-forms-radio.png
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

# Radio

Terminal-style radio button group for single selection from multiple options.

## Import

```
import { RadioGroup, Radio } from 'tuimorphic';
```

## Basic Usage

Option AOption BOption C

```
<RadioGroup defaultValue="option1">
  <Radio value="option1" label="Option 1" />
  <Radio value="option2" label="Option 2" />
  <Radio value="option3" label="Option 3" />
</RadioGroup>
```

## Props

### RadioGroup Props

PropTypeDefaultDescription

valuestring—Selected value (controlled)

defaultValuestring—Default selected value (uncontrolled)

onValueChange(value: string) => void—Callback when value changes

namestring—Name attribute for forms

disabledbooleanfalseWhether the entire group is disabled

children*React.ReactNode—Radio components

classNamestring—Additional CSS class names

refReact.Ref<HTMLDivElement>—Forwarded ref to the container

### Radio Props

PropTypeDefaultDescription

value*string—Value of this radio option

labelstring—Label text displayed next to radio

disabledbooleanfalseWhether this option is disabled

classNamestring—Additional CSS class names

refReact.Ref<HTMLButtonElement>—Forwarded ref to the button

## Horizontal Layout

SmallMediumLarge

```
<RadioGroup defaultValue="medium" className="flex gap-4">
  <Radio value="small" label="Small" />
  <Radio value="medium" label="Medium" />
  <Radio value="large" label="Large" />
</RadioGroup>
```

## Disabled Options

Enabled optionDisabled optionAnother enabled

```
<RadioGroup defaultValue="enabled">
  <Radio value="enabled" label="Enabled option" />
  <Radio value="disabled" label="Disabled option" disabled />
  <Radio value="another" label="Another enabled" />
</RadioGroup>
```

## Controlled RadioGroup

First optionSecond optionThird option

Selected: option1

```
const [value, setValue] = useState('medium');

<RadioGroup value={value} onValueChange={setValue}>
  <Radio value="small" label="Small" />
  <Radio value="medium" label="Medium" />
  <Radio value="large" label="Large" />
</RadioGroup>
```

## Pricing Plans Example

```
const [plan, setPlan] = useState('pro');

const plans = [
  { value: 'free', label: 'Free', price: '$0/month' },
  { value: 'basic', label: 'Basic', price: '$9/month' },
  { value: 'pro', label: 'Pro', price: '$29/month' },
  { value: 'enterprise', label: 'Enterprise', price: '$99/month' },
];

<RadioGroup value={plan} onValueChange={setPlan}>
  {plans.map((p) => (
    <Radio key={p.value} value={p.value} label={`${p.label} - ${p.price}`} />
  ))}
</RadioGroup>
```

## Visual Design

The radio uses a terminal-style indicator:

- Unselected: ( )

- Selected: (*)

## Keyboard Navigation

KeyAction

Arrow Down / Arrow RightSelect next option

Arrow Up / Arrow LeftSelect previous option

TabMove focus to/from radio group

## Accessibility

- Built on Base UI's accessible radio primitive

- Proper ARIA attributes for screen readers

- Keyboard navigable within group

- Labels properly associated with radio buttons

## Styling

VariableDescription

--theme-borderRadio border color

--theme-textIndicator and label color

--theme-focused-borderBorder color when focused

## Related Components

- Checkbox - For multiple selections

- Select - For longer option lists

- Toggle - For on/off switches

Previous

Checkbox

Next

Toggle

### On this page

ImportBasic UsagePropsRadioGroup PropsRadio PropsHorizontal LayoutDisabled OptionsControlled RadioGroupPricing Plans ExampleVisual DesignKeyboard NavigationAccessibilityStylingRelated Components
