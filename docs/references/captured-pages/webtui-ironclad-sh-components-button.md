# WebTUI

- URL: https://webtui.ironclad.sh/components/button
- Capture: docs/references/assets/webtui-ironclad-sh-components-button.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-button-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-button-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-button-view-04.png` (main scroll offset 2622 px)

- Scrolled example view 5: `docs/references/assets/webtui-ironclad-sh-components-button-view-05.png` (main scroll offset 2973 px)

## Rendered page text

</#>WebTUI


Docs


Showcase


Github


Search

 Search
x

components/accordion:

Accordion

components/badge:

Badge

components/button:

Button

components/checkbox:

Checkbox

components/dialog:

Dialog

components/input:

Input

components/mark:

Mark

components/popover:

Popover

components/pre:

Pre

components/progress:

Progress

components/range:

Range

components/radio:

Radio

components/separator:

Separator

components/spinner:

Spinner

components/switch:

Switch

components/table:

Table

components/textarea:

Textarea

components/tooltip:

Tooltip

components/view:

View

components/typography:

Typography

plugins/plugin-nf:

Nerd Font Plugin

plugins/plugin-declarative-layout:

Declarative Layout

plugins/theme-catppuccin:

Catppuccin Theme

plugins/theme-everforest:

Everforest Theme

contributing/style-guide:

Style Guide

contributing/style-guide:
##
CSS Units

contributing/style-guide:
##
Selectors

contributing/style-guide:
##
Documentation

plugins/plugin-dev:

Developing Plugins

plugins/plugin-dev:
###
Style Layers

contributing/contributing:

Contributing

contributing/contributing:
##
Local Development

contributing/contributing:
##
Issues

contributing/contributing:
##
Pull Requests

installation/vite:

Vite

installation/nextjs:

Next.js

installation/astro:

Astro

installation/astro:
##
Scoping

installation/astro:
###
Frontmatter Imports

installation/astro:
###
<style> tag

installation/astro:
###
Full Library Import

plugins/theme-gruvbox:

Gruvbox Theme

plugins/theme-nord:

Nord Theme

plugins/theme-osmium:

Osmium Theme

plugins/theme-vitesse:

Vitesse Theme

start/ascii-boxes:

ASCII Boxes

start/changelog:

Changelog

start/installation:

Installation

start/intro:

Introduction

start/intro:
##
Features

start/plugins:

Plugins

start/plugins:
##
Official Plugins

start/plugins:
###
Themes

start/plugins:
##
Community Plugins

start/theming:

Theming

start/theming:
##
CSS Variables

start/theming:
###
Font Styles

start/theming:
###
Colors

start/theming:
###
Light & Dark

start/theming:
##
Theme Plugins

start/theming:
###
Using Multiple Theme Accents

start/tuis-vs-guis:

TUIs vs GUIs

start/tuis-vs-guis:
##
Monospace Fonts

start/tuis-vs-guis:
##
Character Cells

 Start

Introduction

TUIs vs GUIs

Installation

ASCII Boxes

Changelog

Theming

Plugins

 Installation

Next.js

Vite

Astro

 Components

Typography

Accordion

Badge

Button

Checkbox

Dialog

Input

Mark

Popover

Pre

Progress

Radio

Range

Separator

Spinner

Switch

Table

Textarea

Tooltip

View

󰐱 Plugins

Nerd Font Plugin

Declarative Layout

Catppuccin Theme

Everforest Theme

Gruvbox Theme

Nord Theme

Osmium Theme

Vitesse Theme

Developing Plugins

 Contributing

Contributing

Style Guide



h

j
k

l

/

# Button

Displays a button

1

2
<button>Click Me</button>

3

 Example

 HTML

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/button.css';
```

To add box borders to button, import the Box Utility stylesheet (optional)

```
@import '@webtui/css/utils/box.css';
```

## Usage

```
<button>button</button>
```

Apply is-="button" to any HTML element to style it as a button

```
<div is-="button">div with button style</div>
```

## Examples

### Variants

1

2
<button variant-="background0">background0</button>

3
<button variant-="background1">background1</button>

4
<button variant-="background2">background2</button>

5
<button variant-="background3">background3</button>

6
<button variant-="foreground0">foreground0</button>

7
<button variant-="foreground1">foreground1</button>

8
<button variant-="foreground2">foreground2</button>

9

 Example

 HTML

󰏘 Theme 

Dark

Light

Available variants match the base theme colors

### Box Borders

Requires the Box Utility

1

2
<button box-="round">Round</button>

3
<button box-="square">Square</button>

4
<button box-="double">Double</button>

5

 Example

 HTML

󰏘 Theme 

Dark

Light

### Sizes

1

2
<button>Default</button>

3
<button size-="small">Small</button>

4
<button size-="large">Large</button>

5

 Example

 HTML

󰏘 Theme 

Dark

Light

### disabled

1

2
<button disabled>Disabled</button>

3

 Example

 HTML

󰏘 Theme 

Dark

Light

## Reference

### Properties

- --button-primary: The primary color of the button

- --button-secondary: The secondary color of the button

```
button {
    --button-primary: black;
    --button-secondary: green;
}
```

Buttons automatically switch between --button-primary and --button-secondary based on whether box- is applied or not

### Extending

To extend the Button stylesheet, define a CSS rule on the components layer

```
@layer components {
    button,
    [is-~='button'] {
        &[variant-='red'] {
            --button-primary: red;
            --button-secondary: white;
        }

        /* ... */
    }
}
```

### Scope

```
button,
[is-~='button'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Badge

Next
<C-n>
→

components/
Checkbox

 Menu

 Docs
