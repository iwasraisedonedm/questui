# BreadCrumbs | Tuimorphic

- URL: https://tuimorphic.com/docs/components/navigation/bread-crumbs
- Capture: docs/references/assets/tuimorphic-com-docs-components-navigation-bread-crumbs.png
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

# BreadCrumbs

Hierarchical navigation paths with linked text segments and chevron separators.

## Import

```
import { BreadCrumbs } from 'tuimorphic';
```

## Basic Usage

- Home❯

- Products❯

- Electronics❯

- Computers

```
<BreadCrumbs
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Widget' }
  ]}
/>
```

## Props

### BreadCrumbs

PropTypeDefaultDescription

itemsBreadCrumbItem[]-Array of breadcrumb items to display (required)

separatorReact.ReactNode'>'Separator element between breadcrumb items

classNamestring-Additional CSS class names

### BreadCrumbItem

PropTypeDefaultDescription

labelstring-Display label for the breadcrumb (required)

hrefstring-URL to navigate to when clicked

onClick() => void-Click handler for custom navigation logic

## Variants

### Basic Navigation

- Home❯

- Products❯

- Electronics❯

- Computers

```
<BreadCrumbs
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Widget' }
  ]}
/>
```

### With Custom Separator

- Root/

- Documents/

- Projects/

- README.md

```
<BreadCrumbs
  items={[
    { label: 'Root', href: '/' },
    { label: 'Section', href: '/section' },
    { label: 'Current' }
  ]}
  separator="/"
/>
```

### With Click Handlers

- Dashboard❯

- Settings❯

- Profile

```
<BreadCrumbs
  items={[
    { label: 'Home', onClick: () => navigate('/') },
    { label: 'Products', onClick: () => navigate('/products') },
    { label: 'Current Page' }
  ]}
/>
```

### Mixed Navigation

```
<BreadCrumbs
  items={[
    { label: 'Home', href: '/', onClick: trackNavigation },
    { label: 'Category', href: '/category' },
    { label: 'Details' }
  ]}
/>
```

Previous

Menu

Next

Dialog

### On this page

ImportBasic UsagePropsBreadCrumbsBreadCrumbItemVariantsBasic NavigationWith Custom SeparatorWith Click HandlersMixed Navigation
