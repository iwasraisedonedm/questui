# Installation | Tuimorphic

- URL: https://tuimorphic.com/docs/installation
- Capture: docs/references/assets/tuimorphic-com-docs-installation.png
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

On this pageInstallation

# Installation

How to install and set up Tuimorphic in your project

## Installation

Install Tuimorphic using your preferred package manager:

```
npm install tuimorphic
```

```
pnpm add tuimorphic
```

```
yarn add tuimorphic
```

## Requirements

Tuimorphic requires the following peer dependencies:

- React 18.0.0 or higher (React 19 supported)

- React DOM 18.0.0 or higher

## Setup

### Import Styles

Import the Tuimorphic styles in your application's entry point:

app/layout.tsx

```
import 'tuimorphic/styles.css';
```

Or in a client-side app:

src/main.tsx

```
import 'tuimorphic/styles.css';
import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')!).render(<App />);
```

### Configure Theming

Tuimorphic uses CSS classes on the <body> element to control themes:

app/layout.tsx

```
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="theme-dark">
        {children}
      </body>
    </html>
  );
}
```

### Font (Optional)

Tuimorphic ships with GNU Unifont for the authentic terminal aesthetic. The font is automatically loaded from the package's CSS. If you prefer a different monospace font, you can override the --font-mono CSS variable:

```
:root {
  --font-mono: 'JetBrains Mono', monospace;
}
```

## TypeScript

Tuimorphic is written in TypeScript and exports all types. Import types alongside components:

```
import { Button, type ButtonProps } from 'tuimorphic';
```

## Next Steps

- Browse the component documentation to see all available components

- Learn about theming to customize the look and feel

Previous

Getting Started

Next

Theming

### On this page

InstallationRequirementsSetupImport StylesConfigure ThemingFont (Optional)TypeScriptNext Steps
