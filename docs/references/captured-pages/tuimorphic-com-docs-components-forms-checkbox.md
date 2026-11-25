# Checkbox | Tuimorphic

- URL: https://tuimorphic.com/docs/components/forms/checkbox
- Capture: docs/references/assets/tuimorphic-com-docs-components-forms-checkbox.png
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

# Checkbox

Terminal-style checkbox with [X] indicator for boolean selections.

## Import

```
import { Checkbox } from 'tuimorphic';
```

## Basic Usage

```
<Checkbox label="Accept terms and conditions" />
```

## Props

PropTypeDefaultDescription

checkedboolean—Whether the checkbox is checked (controlled)

defaultCheckedbooleanfalseDefault checked state (uncontrolled)

onCheckedChange(checked: boolean) => void—Callback when checked state changes

labelstring—Label text displayed next to checkbox

disabledbooleanfalseWhether the checkbox is disabled

namestring—Name attribute for forms

valuestring—Value attribute for forms

classNamestring—Additional CSS class names

refReact.Ref<HTMLButtonElement>—Forwarded ref to the button element

## With Label

Accept terms and conditions

```
<Checkbox label="Accept terms and conditions" />
```

## Checkbox Group

Option AOption BOption C

```
<div className="space-y-2">
  <Checkbox label="Option A" />
  <Checkbox label="Option B" />
  <Checkbox label="Option C" />
</div>
```

## Disabled States

Disabled unchecked╳Disabled checked

```
<Checkbox label="Disabled unchecked" disabled />
<Checkbox label="Disabled checked" disabled checked />
```

## Controlled Checkbox

Controlled checkbox

State: Unchecked

```
const [checked, setChecked] = useState(false);

<Checkbox
  label="I agree to the terms"
  checked={checked}
  onCheckedChange={setChecked}
/>
```

## Multiple Selections Example

For multiple selections, manage state manually:

```
const [selected, setSelected] = useState<string[]>(['notifications']);

const toggleOption = (option: string) => {
  setSelected((prev) =>
    prev.includes(option)
      ? prev.filter((o) => o !== option)
      : [...prev, option]
  );
};

<fieldset>
  <legend>Notification Preferences</legend>
  <Checkbox
    label="Email notifications"
    checked={selected.includes('email')}
    onCheckedChange={() => toggleOption('email')}
  />
  <Checkbox
    label="Push notifications"
    checked={selected.includes('notifications')}
    onCheckedChange={() => toggleOption('notifications')}
  />
  <Checkbox
    label="SMS notifications"
    checked={selected.includes('sms')}
    onCheckedChange={() => toggleOption('sms')}
  />
</fieldset>
```

## Visual Design

The checkbox uses a terminal-style indicator:

- Unchecked: [ ]

- Checked: [X]

## Keyboard Navigation

KeyAction

SpaceToggle checked state

EnterToggle checked state

TabMove focus to next element

## Accessibility

- Built on Base UI's accessible checkbox primitive

- Proper ARIA attributes for screen readers

- Keyboard accessible

- Label properly associated with checkbox

## Styling

VariableDescription

--theme-borderCheckbox border color

--theme-textIndicator and label color

--theme-focused-borderBorder color when focused

## Related Components

- Radio - For single selection from multiple options

- Toggle - For on/off switches

Previous

Select

Next

Radio

### On this page

ImportBasic UsagePropsWith LabelCheckbox GroupDisabled StatesControlled CheckboxMultiple Selections ExampleVisual DesignKeyboard NavigationAccessibilityStylingRelated Components
