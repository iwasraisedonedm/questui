# Alert | Tuimorphic

- URL: https://tuimorphic.com/docs/components/feedback/alert
- Capture: docs/references/assets/tuimorphic-com-docs-components-feedback-alert.png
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

# Alert

Display important messages with terminal styling and variant-based color coding.

## Import

```
import { Alert } from 'tuimorphic';
```

## Usage

The Alert component displays important messages with solid single-line borders and variant-based color coding for different severity levels.

This is a default alert message.

```
<Alert>Default alert message</Alert>
```

## Props

PropTypeDefaultDescription

variant'default' | 'success' | 'warning' | 'error' | 'info''default'Visual variant indicating alert severity

titleReact.ReactNode-Optional title displayed in the alert header

childrenReact.ReactNode-Alert message content

dismissiblebooleanfalseWhether to show a dismiss button

onDismiss() => void-Callback when the alert is dismissed

classNamestring-Additional CSS class names

## Variants

### Severity Variants

Default alert message

Success! Operation completed.

Warning: Please review before continuing.

Error: Something went wrong.

Info: Here is some useful information.

```
<Alert variant="default">Default alert message</Alert>
<Alert variant="success">Operation completed successfully.</Alert>
<Alert variant="warning">Please review before proceeding.</Alert>
<Alert variant="error">An error occurred.</Alert>
<Alert variant="info">Here is some helpful information.</Alert>
```

### With Title

✓Success

Your changes have been saved successfully.

✗Error

Failed to connect to the server. Please try again.

⚠Warning

Your session will expire in 5 minutes.

```
<Alert variant="success" title="Success">
  Operation completed successfully.
</Alert>

<Alert variant="error" title="Error">
  An error occurred while processing your request.
</Alert>
```

### Dismissible

✓Success[X]

Click the X to dismiss this alert.

⚠Warning[X]

This warning can also be dismissed.

✗Error[X]

Errors can be dismissed too.

```
const [visible, setVisible] = useState(true);

{visible && (
  <Alert
    variant="warning"
    title="Warning"
    dismissible
    onDismiss={() => setVisible(false)}
  >
    This alert can be dismissed.
  </Alert>
)}
```

Previous

Tooltip

Next

Message

### On this page

ImportUsagePropsVariantsSeverity VariantsWith TitleDismissible
