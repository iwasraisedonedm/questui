# WebTUI

- URL: https://webtui.ironclad.sh/components/input
- Capture: docs/references/assets/webtui-ironclad-sh-components-input.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-input-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-input-view-03.png` (main scroll offset 1584 px)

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

# Input

Displays an input

1
<input placeholder="Type something" />

 Example

 HTML

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/input.css';
```

## Usage

```
<input />
```

## Examples

### Sizing

1

2
<input size-="small" placeholder="Small" />

3
<input placeholder="Default" />

4
<input size-="large" placeholder="Large" />

5

1

2
body {

3
display: flex;

4
flex-direction: column;

5
gap: 1lh;

6
}

7

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Box Borders

The box- utility cannot be used directly on <input> elements because inputs don’t support pseudo-elements

Instead, wrap an <input> with a <label box-="*"> or use a contenteditable element

1
<label box-="round" shear-="top">

2
<div class="row">

3
<span is-="badge" variant-="background0">Username</span>

4
</div>

5
<input placeholder="johndoe123" />

6
</label>

7
<div contenteditable box-="round">

8
content editable div

9
</div>

1

2
input {

3
background-color: var(--background0);

4
}

5
body {

6
display: flex;

7
flex-direction: column;

8
gap: 1lh;

9
}

10
.row {

11
display: flex;

12
}

13

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Reference

### Extending

To extend the Input stylesheet, define a CSS rule on the components layer

```
@layer components {
    input,
    [is-~='input'] {
        &[size-='thicc'] {
            height: 3lh;
            padding: 1lh 8ch;
        }

        /* ... */
    }
}
```

### Scope

- All elements with the is-~="input" selector

- All <input> elements that are not of type button, submit, reset, checkbox, or radio

```
input,
[is-~='input'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Dialog

Next
<C-n>
→

components/
Mark

 Menu

 Docs
