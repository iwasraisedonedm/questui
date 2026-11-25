# WebTUI

- URL: https://webtui.ironclad.sh/components/popover
- Capture: docs/references/assets/webtui-ironclad-sh-components-popover.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-popover-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-popover-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-popover-view-04.png` (main scroll offset 2622 px)

- Scrolled example view 5: `docs/references/assets/webtui-ironclad-sh-components-popover-view-05.png` (main scroll offset 3496 px)

- Scrolled example view 6: `docs/references/assets/webtui-ironclad-sh-components-popover-view-06.png` (main scroll offset 3942 px)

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

# Popover

Creates a popover component powered by the Details and Summary elements

1

2
<details is-="popover">

3
<summary>Click Me</summary>

4
<div>Popover content</div>

5
</details>

6

1

2
div {

3
background-color: var(--background1);

4
padding: 1lh 1ch;

5
}

6

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/popover.css';
```

## Usage

```
<details is-="popover">
    <summary>Popover</summary>
    <div>Popover content</div>
</details>
```

## Examples

### Positioning

Use the position- property to control the position of the popover

```
<details is-="popover"
    >">
    <summary>Popover</summary>
    <div position-="bottom baseline-left">Popover content</div>
</details>
```

1

2
<div class="row">

3
<details is-="popover">

4
<summary>BR ↘</summary>

5
<div class="popover-content" position-="bottom right">Popover content</div>

6
</details>

7
<details is-="popover">

8
<summary>BL ↙</summary>

9
<div class="popover-content" position-="bottom left">Popover content</div>

10
</details>

11
</div>

12
<div class="row">

13
<details is-="popover">

14
<summary position-="top right">TR ↗</summary>

15
<div class="popover-content">Popover content</div>

16
</details>

17
<details is-="popover">

18
<summary position-="top left">TL ↖</summary>

19
<div class="popover-content">Popover content</div>

20
</details>

21
</div>

22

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
justify-content: center;

7
height: 100vh;

8
}

9
.row {

10
display: flex;

11
gap: 1ch;

12
aling-items: center;

13
justify-content: center;

14
}

15
summary {

16
background-color: var(--background1);

17
}

18
.popover-content {

19
background-color: var(--background1);

20
white-space: nowrap;

21
padding: 1lh 1ch;

22
}

23

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

Use baseline-* values to position the content relative to the edges of the popover

1

2
<div class="row">

3
<details is-="popover">

4
<summary>Bottom Baseline-Right</summary>

5
<div class="popover-content" position-="bottom baseline-right">Popover content</div>

6
</details>

7
<details is-="popover">

8
<summary>Bottom Baseline-Left</summary>

9
<div class="popover-content" position-="bottom baseline-left">Popover content</div>

10
</details>

11
</div>

12
<div class="row">

13
<details is-="popover">

14
<summary>Right Baseline-Top</summary>

15
<div class="popover-content" position-="right baseline-top">Popover content</div>

16
</details>

17
<details is-="popover">

18
<summary>Left Baseline-Bottom</summary>

19
<div class="popover-content" position-="left baseline-bottom">Popover content</div>

20
</details>

21
</div>

22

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
.row {

8
display: flex;

9
gap: 1ch;

10
}

11
summary {

12
background-color: var(--background1);

13
}

14
.popover-content {

15
background-color: var(--background1);

16
white-space: nowrap;

17
padding: 1lh 1ch;

18
}

19

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

The image below shows the values and positions that can be used in the position- property

### Backdrop

1
<details is-="popover">

2
<summary>Click Me</summary>

3
<div class="popover-content">Popover content</div>

4
</details>

5
<p>This appears behind the backdrop</p>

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
[is-='popover'] {

8
--popover-backdrop-color: rgba(0, 0, 0, 0.5);

9
}

10
.popover-content {

11
background-color: var(--background1);

12
white-space: nowrap;

13
padding: 1lh 1ch;

14
}

15

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Caveats

Elements using the box- utility that appear after the popover in the html markup will appear above the popover content no matter what z-index you provide

```
<style>
    .column {
        display: flex;
        flex-direction: column;
    }
</style>

<div class="column">
    <details is-="popover">
        <summary>Popover</summary>
        <div>Popover content</div>
    </details>
    <div box-="square">
        Will appear above the open popover since defined after it in the html
    </div>
</div>
```

As a workaround, you can set the flex-direction to row-reverse or column-reverse on the parent element of the popover

```
<style>
    .column-reverse {
        display: flex;
        flex-direction: column-reverse;
    }
</style>

<div class="column-reverse">
    <div box-="square">
        Will appear behind the open popover since defined before it in the html
    </div>
    <details is-="popover">
        <summary>Popover</summary>
        <div>Popover content</div>
    </details>
</div>
```

## Reference

### Properties

- --popover-backdrop-color: The background color of the backdrop (transparent by default)

- --popover-offset-x: The horizontal offset of the popover

- --popover-offset-y: The vertical offset of the popover

```
#my-custom-popover {
    --popover-backdrop-color: rgba(0, 0, 0, 0.5);
    --popover-offset-x: 1ch;
    --popover-offset-y: 1lh;
}
```

### Extending

To extend the Popover stylesheet, define a CSS rule on the components layer

```
@layer components {
    details[is-~='popover'] {
        &[variant-='inverted'] {
            /* ... */
        }

        /* ... */
    }
}
```

### Scope

```
details[is-~='popover'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Mark

Next
<C-n>
→

components/
Pre

 Menu

 Docs
