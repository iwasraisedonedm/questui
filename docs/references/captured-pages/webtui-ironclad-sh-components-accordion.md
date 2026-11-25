# WebTUI

- URL: https://webtui.ironclad.sh/components/accordion
- Capture: docs/references/assets/webtui-ironclad-sh-components-accordion.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-accordion-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-accordion-view-03.png` (main scroll offset 1218 px)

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

# Accordion

Displays an accordion

1

2
<details is-="accordion">

3
<summary>Open me</summary>

4
<p>Accordion content</p>

5
</details>

6

 Example

 HTML

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/accordion.css';
```

## Usage

```
<details is-="accordion">
    <summary>Summary title</summary>
    <p>Accordion content</p>
</details>
```

## Examples

### Nesting

1

2
<details is-="accordion">

3
<summary>Parent</summary>

4
<details is-="accordion">

5
<summary>Favorite Child</summary>

6
<details is-="accordion">

7
<summary>Grandchild</summary>

8
<p>Grandchild content</p>

9
</details>

10
</details>

11
<details is-="accordion">

12
<summary>Normal Child</summary>

13
<p>Normal Child content</p>

14
</details>

15
</details>

16

 Example

 HTML

󰏘 Theme 

Dark

Light

## Reference

### Extending

To extend the Badge stylesheet, define a CSS rule on the components layer

```
@layer components {
    details[is-~='accordion'] {
        &[variant-='directory'] {
            summary::before {
                content: '> ';
            }

            &[open] summary::before {
                content: 'v ';
            }
        }

        /* ... */
    }
}
```

### Scope

- All <details> elements with the is-~="accordion" selector

```
details[is-~='accordion'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Typography

Next
<C-n>
→

components/
Badge

 Menu

 Docs
