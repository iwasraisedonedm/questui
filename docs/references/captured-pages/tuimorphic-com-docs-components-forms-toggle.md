# Toggle | Tuimorphic

- URL: https://tuimorphic.com/docs/components/forms/toggle
- Capture: docs/references/assets/tuimorphic-com-docs-components-forms-toggle.png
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

# Toggle

Terminal-style switch component with ON/OFF display.

## Import

```
import { Toggle } from 'tuimorphic';
```

## Basic Usage

```
<Toggle label="Enable feature" />
```

## Props

PropTypeDefaultDescription

checkedboolean—Whether the toggle is on (controlled)

defaultCheckedbooleanfalseDefault checked state (uncontrolled)

onCheckedChange(checked: boolean) => void—Callback when state changes

labelstring—Label text displayed next to toggle

disabledbooleanfalseWhether the toggle is disabled

namestring—Name attribute for forms

classNamestring—Additional CSS class names

refReact.Ref<HTMLButtonElement>—Forwarded ref to the button element

## With Label

Enable notifications

```
<Toggle label="Enable notifications" />
```

## Disabled States

Disabled offDisabled on

```
<Toggle label="Disabled off" disabled />
<Toggle label="Disabled on" disabled checked />
```

## Controlled Toggle

Dark mode

Status: Disabled

```
const [enabled, setEnabled] = useState(false);

<Toggle
  label="Dark mode"
  checked={enabled}
  onCheckedChange={setEnabled}
/>
```

## Settings Panel Example

```
const [notifications, setNotifications] = useState(true);
const [sound, setSound] = useState(true);
const [autoSave, setAutoSave] = useState(false);
const [analytics, setAnalytics] = useState(false);

<div>
  <Toggle
    label="Push notifications"
    checked={notifications}
    onCheckedChange={setNotifications}
  />
  <Toggle
    label="Sound effects"
    checked={sound}
    onCheckedChange={setSound}
  />
  <Toggle
    label="Auto-save drafts"
    checked={autoSave}
    onCheckedChange={setAutoSave}
  />
  <Toggle
    label="Usage analytics"
    checked={analytics}
    onCheckedChange={setAnalytics}
  />
</div>
```

## Interactive Example

This example shows how toggles can interact with each other:

```
const [airplaneMode, setAirplaneMode] = useState(false);
const [wifi, setWifi] = useState(true);
const [bluetooth, setBluetooth] = useState(false);

const handleAirplaneModeChange = (checked: boolean) => {
  setAirplaneMode(checked);
  if (checked) {
    setWifi(false);
    setBluetooth(false);
  }
};

<Toggle
  label="Airplane mode"
  checked={airplaneMode}
  onCheckedChange={handleAirplaneModeChange}
/>
<Toggle
  label="Wi-Fi"
  checked={wifi}
  onCheckedChange={setWifi}
  disabled={airplaneMode}
/>
<Toggle
  label="Bluetooth"
  checked={bluetooth}
  onCheckedChange={setBluetooth}
  disabled={airplaneMode}
/>
```

## Keyboard Navigation

KeyAction

SpaceToggle state

EnterToggle state

TabMove focus to next element

## Accessibility

- Built on Base UI's accessible switch primitive

- Proper ARIA attributes for screen readers

- Keyboard accessible

- Label properly associated with toggle

## Styling

VariableDescription

--theme-borderToggle border color

--theme-buttonToggle track background when on

--theme-textLabel color

--theme-focused-borderBorder color when focused

## Related Components

- Checkbox - For boolean selections with checkmark

- Radio - For single selection from multiple options

Previous

Radio

Next

Slider

### On this page

ImportBasic UsagePropsWith LabelDisabled StatesControlled ToggleSettings Panel ExampleInteractive ExampleKeyboard NavigationAccessibilityStylingRelated Components
