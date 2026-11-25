# WebTUI

- URL: https://webtui.ironclad.sh/components/badge
- Capture: docs/references/assets/webtui-ironclad-sh-components-badge.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-badge-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-badge-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-badge-view-04.png` (main scroll offset 2622 px)

- Scrolled example view 5: `docs/references/assets/webtui-ironclad-sh-components-badge-view-05.png` (main scroll offset 2845 px)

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

# Badge

Displays a badge

1

2
<span is-="badge">Badge</span>

3

 Example

 HTML

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/badge.css';
```

## Usage

```
<span is-="badge">badge</span>
```

## Examples

### Variants

Use the variant- attribute to change the color of a badge

```
<span is-="badge" variant-="foreground1">foreground1</span>
<span is-="badge" variant-="background2">background2</span>
```

1

2
<span is-="badge" variant-="background0">background0</span>

3
<span is-="badge" variant-="background1">background1</span>

4
<span is-="badge" variant-="background2">background2</span>

5
<span is-="badge" variant-="background3">background3</span>

6
<span is-="badge" variant-="foreground0">foreground0</span>

7
<span is-="badge" variant-="foreground1">foreground1</span>

8
<span is-="badge" variant-="foreground2">foreground2</span>

9

 Example

 HTML

󰏘 Theme 

Dark

Light

Available variants match the base theme colors

### Caps

Use the cap- attribute to customize badges’ end cap styles

```
<span is-="badge">square</span>
<span is-="badge" cap-="round">round</span>
<span is-="badge" cap-="triangle">triangle</span>
```

1

2
<span is-="badge" cap-="square">square</span>

3
<span is-="badge" cap-="round">round</span>

4
<span is-="badge" cap-="triangle">triangle</span>

5
<span is-="badge" cap-="ribbon">ribbon</span>

6
<span is-="badge" cap-="slant-top">slant-top</span>

7
<span is-="badge" cap-="slant-bottom">slant-bottom</span>

8

 Example

 HTML

󰏘 Theme 

Dark

Light

Pass two values separated by a space to customize the start and end cap styles

1

2
<span is-="badge" cap-="square round">square round</span>

3
<span is-="badge" cap-="round ribbon">round ribbon</span>

4
<span is-="badge" cap-="ribbon triangle">ribbon triangle</span>

5
<span is-="badge" cap-="triangle slant-top">triangle slant-top</span>

6
<span is-="badge" cap-="slant-top slant-bottom">slant-top slant-bottom</span>

7
<span is-="badge" cap-="slant-bottom square">slant-bottom square</span>

8

 Example

 HTML

󰏘 Theme 

Dark

Light

## Reference

### Properties

Use the following custom CSS properties to style badges

- --badge-color: The color of the badge

- --badge-text: The text color of the badge

```
#my-custom-badge {
    --badge-color: #ffffff;
    --badge-text: #000000;
}
```

Using background-color directly will color behind the badge instead of coloring the badge shape

1
<span is-="badge" cap-="slant-top">badge</span>

1

2
span[is-='badge'] {

3
--badge-color: var(--foreground0);

4
--badge-text: var(--background0);

5
background-color: grey;

6
}

7

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Extending

To extend the Badge stylesheet, define a CSS rule on the components layer

```
@layer components {
    [is-~='badge'] {
        &[variant-='red'] {
            --badge-color: red;
            --badge-text: white;
        }

        /* ... */
    }
}
```

### Scope

- All elements with the is-~="badge" selector

```
[is-~='badge'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Accordion

Next
<C-n>
→

components/
Button

 Menu

 Docs
