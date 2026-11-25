# WebTUI

- URL: https://webtui.ironclad.sh/start/ascii-boxes
- Capture: docs/references/assets/webtui-ironclad-sh-start-ascii-boxes.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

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

# ASCII Boxes

The box- utility utilizes CSS ::before and ::after pseudo-elements to mimic a boxes drawn with ASCII Box-drawing characters

1
<div box-="square" shear-="both">

2
<div class="header">

3
<span is-="badge" variant-="background0">top-left</span>

4
<span is-="badge" variant-="background0">top-right</span>

5
</div>

6
<div id="content">

7
<p>Lorem ipsum dolor sit amet sit dolor ipsum lorem idk i dont speak french</p>

8
<div id="buttons">

9
<button box-="round">Cancel</button>

10
<button box-="round">Ok</button>

11
</div>

12
</div>

13
<div class="header">

14
<span is-="badge" variant-="background0">bottom-left</span>

15
<span is-="badge" variant-="background0">bottom-right</span>

16
</div>

17
</div>

1

2
.header {

3
display: flex;

4
justify-content: space-between;

5
}

6
#content {

7
padding: 0lh 1ch;

8
padding-top: 1lh;

9
display: flex;

10
flex-direction: column;

11
gap: 1lh;

12
}

13
#buttons {

14
display: flex;

15
justify-content: flex-end;

16
}

17

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/utils/box.css';
```

## Usage

```
<div box-="square">Hi Mom</div>
```

Important: The box- utility is suffixed with a -

Using box="..." will not work

## Examples

### Border Types

1

2
<div box-="square">Square</div>

3
<div box-="round">Round</div>

4
<div box-="double">Double</div>

5
<div box-="double round">Double + Round</div>

6

 Example

 HTML

󰏘 Theme 

Dark

Light

### Shearing

Shearing off top/bottom padding allows overlaying content over the top and/or bottom edges of the box

1

2
<!-- Shear off the top edge's padding -->

3
<div box-="square" shear-="top">

4
<div class="header">

5
<span>Left</span>

6
<span>Right</span>

7
</div>

8
Caption on Top

9
</div>

10

11
<!-- Shear off the bottom edge's padding -->

12

13
<div box-="square" shear-="bottom">

14
Caption on Bottom

15
<div class="header">

16
<span>Left</span>

17
<span>Right</span>

18
</div>

19
</div>

20

21
<!-- Shear off the padding of both top & bottom edges -->

22

23
<div box-="square" shear-="both">

24
<div class="header">

25
<span>Left</span>

26
<span>Right</span>

27
</div>

28
Caption on Top and Bottom

29
<div class="header">

30
<span>Left</span>

31
<span>Right</span>

32
</div>

33
</div>

34

1

2
.header {

3
display: flex;

4
justify-content: space-between;

5
}

6
span {

7
background-color: var(--background0);

8
padding: 0 1ch;

9
}

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Reference

### Properties

- --box-border-color: The border color of the box

- --box-rounded-radius: The border radius of round boxes

- --box-border-width: The border width for square and round boxes

- --box-double-border-width: The width of boxes with double borders

```
#my-box {
    --box-border-color: cyan;
    --box-rounded-radius: 8px;
    --box-border-width: 1px;
    --box-double-border-width: 1px;
}
```

### Extending

To extend the Box stylesheet, define a CSS rule on the utils layer

```
@layer utils {
    [box-~='square'],
    [box-~='round'],
    [box-~='double'] {
        /* ... */
    }
}
```

←
<C-p>
Previous

start/
Installation

Next
<C-n>
→

start/
Changelog

 Menu

 Docs
