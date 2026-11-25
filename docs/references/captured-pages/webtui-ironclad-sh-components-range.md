# WebTUI

- URL: https://webtui.ironclad.sh/components/range
- Capture: docs/references/assets/webtui-ironclad-sh-components-range.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-range-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-range-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-range-view-04.png` (main scroll offset 2467 px)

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

# Range

A range slider input

1
<input type="range" min="0" max="100" value="50" />

 Example

 HTML

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/range.css';
```

## Usage

```
<input type="range" />
```

## Examples

### Basic Range

1

2
<input type="range" min="0" max="100" value="25" />

3
<input type="range" min="0" max="100" value="50" />

4
<input type="range" min="0" max="100" value="75" />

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

### Track Styles

1

2
<input type="range" min="0" max="100" value="40" />

3
<input type="range" bar-="thick" min="0" max="100" value="50" />

4
<input type="range" bar-="line" min="0" max="100" value="60" />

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

### With Labels

1

2
<label>

3
Volume

4
<input type="range" min="0" max="100" value="25" />

5
</label>

6
<label>

7
Brightness

8
<input type="range" min="0" max="100" value="75" />

9
</label>

10
<label>

11
Warmth

12
<input type="range" min="0" max="100" value="50" disabled />

13
</label>

14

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

### Disabled State

1

2
<label>

3
Enabled

4
<input type="range" min="0" max="100" value="50" />

5
</label>

6

7
<label>

8
Disabled

9
<input type="range" min="0" max="100" value="30" disabled />

10
</label>

11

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

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Reference

### Properties

Use CSS custom properties to customize the range appearance

- --range-track-color: Color of the slider track

- --range-thumb-color: Default color of the slider thumb

- --range-thumb-color-focus: Color of the slider thumb when focused or active

- --range-track-height: Height of the track

```
#my-range {
    --range-track-color: var(--background2);
    --range-thumb-color: var(--foreground2);
    --range-thumb-color-focus: var(--foreground0);
}
```

### Extending

To extend the Range stylesheet, define a CSS rule on the components layer

```
@layer components {
    input[type='range'] {
        &[variant-='accent'] {
            --range-track-color: var(--accent-color);
            --range-thumb-color: var(--accent-foreground);
        }

        /* ... */
    }
}
```

### Scope

- All <input type="range"> elements

```
input[type='range'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Radio

Next
<C-n>
→

components/
Separator

 Menu

 Docs
