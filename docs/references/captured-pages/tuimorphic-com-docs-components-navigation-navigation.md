# Navigation | Tuimorphic

- URL: https://tuimorphic.com/docs/components/navigation/navigation
- Capture: docs/references/assets/tuimorphic-com-docs-components-navigation-navigation.png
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

# Navigation

Top-level navigation bar with logo, nav items, and action elements.

## Import

```
import { Navigation } from 'tuimorphic';
```

## Basic Usage

ACME

- Home

- About

- Products

- Contact

```
<Navigation
  logo={<span>ACME</span>}
  items={[
    { label: 'Home', href: '/', isActive: true },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]}
/>
```

## Props

PropTypeDefaultDescription

logoReact.ReactNode-Logo or brand element displayed on the left

itemsNavItem[][]Navigation items displayed center-left

actionsReact.ReactNode-Action elements (search, user menu, etc.) displayed on the right

showBorderbooleantrueWhether to show bottom border separator

classNamestring-Additional CSS class names

### NavItem

PropTypeDescription

labelstringDisplay label for the navigation item

hrefstringURL for anchor-based navigation

onClick() => voidClick handler for programmatic navigation

isActivebooleanWhether this item represents the current page

## Variants

### Basic

ACME

- Home

- About

- Products

- Contact

```
<Navigation
  logo={<span>ACME</span>}
  items={[
    { label: 'Home', href: '/', isActive: true },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]}
/>
```

### With Actions

APP

- Dashboard

- Analytics

- Settings

LoginSign Up

```
<Navigation
  logo={<span>APP</span>}
  items={[
    { label: 'Dashboard', href: '/dashboard', isActive: true },
    { label: 'Settings', href: '/settings' },
  ]}
  actions={
    <>
      <Button variant="secondary">Login</Button>
      <Button variant="primary">Sign Up</Button>
    </>
  }
/>
```

### With Click Handlers

SPA

- Home

- Products

- Services

```
<Navigation
  logo={<Logo />}
  items={[
    { label: 'Home', onClick: () => navigate('/'), isActive: true },
    { label: 'Products', onClick: () => navigate('/products') },
  ]}
/>
```

### Without Border

MINIMAL

- Features

- Pricing

- Docs

```
<Navigation
  logo={<span>BRAND</span>}
  items={navItems}
  showBorder={false}
/>
```

Previous

SidebarLayout

Next

Menu

### On this page

ImportBasic UsagePropsNavItemVariantsBasicWith ActionsWith Click HandlersWithout Border
