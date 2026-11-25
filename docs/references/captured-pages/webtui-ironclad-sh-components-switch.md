# WebTUI

- URL: https://webtui.ironclad.sh/components/switch
- Capture: docs/references/assets/webtui-ironclad-sh-components-switch.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-switch-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-switch-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-switch-view-04.png` (main scroll offset 2492 px)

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

# Switch

Displays a switch

1
<label>

2
<input type="checkbox" is-="switch" />

3
Switch

4
</label>

 Example

 HTML

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/switch.css';
```

## Usage

```
<label>
    <input type="checkbox" is-="switch" />
    Switch
</label>
```

## Examples

### Checked/Unchecked

Use the checked attribute to set the initial value of the switch checkbox

1

2
<label>

3
<input type="checkbox" is-="switch" />

4
Unchecked

5
</label>

6
<label>

7
<input type="checkbox" is-="switch" checked />

8
Checked

9
</label>

10

 Example

 HTML

󰏘 Theme 

Dark

Light

### Disabled

Use the disabled attribute to disable the switch

1

2
<label>

3
<input type="checkbox" is-="switch" disabled />

4
Disabled

5
</label>

6
<label>

7
<input type="checkbox" is-="switch" checked disabled />

8
Checked Disabled

9
</label>

10

 Example

 HTML

󰏘 Theme 

Dark

Light

### Size

Use the size- attribute to set the size of the switch

1

2
<label>

3
<input type="checkbox" is-="switch" size-="small" />

4
Small

5
</label>

6
<label>

7
<input type="checkbox" is-="switch" />

8
Default

9
</label>

10

 Example

 HTML

󰏘 Theme 

Dark

Light

### Bar Size

Set the bar- attribute to thin or line to set the size of the switch bar

1

2
<label>

3
<input type="checkbox" is-="switch" />

4
Default

5
</label>

6
<label>

7
<input type="checkbox" is-="switch" bar-="thin" />

8
Thin Bar

9
</label>

10
<label>

11
<input type="checkbox" is-="switch" bar-="line" />

12
Line Bar

13
</label>

14

 Example

 HTML

󰏘 Theme 

Dark

Light

## Reference

### Properties

- --switch-thumb-color: The color of the switch thumb

- --switch-track-color: The color of the switch track

```
#my-switch-input {
    --switch-thumb-color: var(--foreground0);
    --switch-track-color: var(--background1);
}
```

### Extending

To extend the Checkbox stylesheet, define a CSS rule on the components layer

```
@layer components {
    input[type='checkbox'][is-='switch'] {
        /* ... */
    }
}
```

### Scope

- All native <input type="checkbox"> elements with is-="switch"

```
input[type='checkbox'][is-='switch'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Spinner

Next
<C-n>
→

components/
Table

 Menu

 Docs
