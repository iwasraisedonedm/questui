# CodeBlock | Tuimorphic

- URL: https://tuimorphic.com/docs/components/data-display/code-block
- Capture: docs/references/assets/tuimorphic-com-docs-components-data-display-code-block.png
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

# CodeBlock

Multi-line code display with line numbers and copy-to-clipboard functionality.

## Import

```
import { CodeBlock } from 'tuimorphic';
```

## Basic Usage

12345

```
function greet(name: string) {
  console.log(`Hello, ${name}!`);
}

greet('World');
```

```
<CodeBlock
  code="const x = 1;\nconst y = 2;"
  language="typescript"
/>
```

## Props

PropTypeDefaultDescription

codestring-The code string to display (required)

languagestring-Programming language for semantic purposes

showLineNumbersbooleantrueWhether to show line numbers on the left side

startLineNumbernumber1Starting line number

showCopyButtonbooleanfalseWhether to show the copy button

onCopy(code: string) => void-Callback fired when code is copied

classNamestring-Additional CSS class names

## Variants

### Basic Code Block

12345

```
function greet(name: string) {
  console.log(`Hello, ${name}!`);
}

greet('World');
```

```
<CodeBlock
  code="const greeting = 'Hello, World!';\nconsole.log(greeting);"
  language="javascript"
/>
```

### With Language Label

TYPESCRIPTCOPY

123456789

```
import { Button } from 'tuimorphic';

export function App() {
  return (
    <Button variant="primary">
      Click me
    </Button>
  );
}
```

```
<CodeBlock
  code={`interface User {\n  name: string;\n  age: number;\n}`}
  language="typescript"
  showCopyButton
/>
```

### Without Line Numbers

BASHCOPY

```
npm install tuimorphic
pnpm add tuimorphic
yarn add tuimorphic
```

```
<CodeBlock
  code="npm install tuimorphic"
  showLineNumbers={false}
/>
```

### Custom Start Line

TYPESCRIPTCOPY

42434445464748

```
  const handleSubmit = async (data: FormData) => {
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: data,
    });
    return response.json();
  };
```

```
<CodeBlock
  code={`  if (condition) {\n    doSomething();\n  }`}
  language="javascript"
  startLineNumber={42}
/>
```

### With Copy Button

```
<CodeBlock
  code={`function add(a, b) {\n  return a + b;\n}`}
  language="javascript"
  showCopyButton
  onCopy={(code) => console.log('Copied:', code)}
/>
```

### Multi-language Examples

```
// TypeScript
<CodeBlock
  code={`interface User {\n  name: string;\n  age: number;\n}`}
  language="typescript"
  showCopyButton
/>

// Shell
<CodeBlock
  code="npm install tuimorphic\nnpm run dev"
  language="shell"
  showLineNumbers={false}
/>
```

Previous

Table

Next

TreeView

### On this page

ImportBasic UsagePropsVariantsBasic Code BlockWith Language LabelWithout Line NumbersCustom Start LineWith Copy ButtonMulti-language Examples
