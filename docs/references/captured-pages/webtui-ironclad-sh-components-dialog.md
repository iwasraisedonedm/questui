# WebTUI

- URL: https://webtui.ironclad.sh/components/dialog
- Capture: docs/references/assets/webtui-ironclad-sh-components-dialog.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-dialog-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-dialog-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-dialog-view-04.png` (main scroll offset 2622 px)

- Scrolled example view 5: `docs/references/assets/webtui-ironclad-sh-components-dialog-view-05.png` (main scroll offset 2971 px)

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

# Dialog

A dialog

1
<dialog id="dialog" popover>

2
<div box-="round" id="content">

3
<p>Are you sure you want to delete this?</p>

4
<div id="buttons">

5
<button box-="round">Cancel</button>

6
<button box-="round">Delete</button>

7
</div>

8
</div>

9
</dialog>

10
<button popovertarget="dialog">Open Dialog</button>

1

2
dialog::backdrop {

3
background-color: rgba(0, 0, 0, 0.5);

4
}

5
#content {

6
display: flex;

7
flex-direction: column;

8
gap: 1lh;

9
padding: 2lh 2ch 1lh 2ch;

10
background-color: var(--background1);

11
}

12
#buttons {

13
display: flex;

14
gap: 1ch;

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
@import '@webtui/css/components/dialog.css';
```

## Usage

```
<dialog>
    <div>Dialog content</div>
</dialog>
```

See the MDN Reference on how to show and hide <dialog> elements

## Examples

### Positioning

Use the position- property to control the position of the dialog

Pass two values into position- to set the horizontal and vertical position anchor

```
<dialog position-="<anchor>"></dialog>
<dialog position-="<x-anchor> <y-anchor>"></dialog>

<dialog position-="center"></dialog>
<dialog position-="start end"></dialog>
```

1
<div class="row">

2
<dialog id="start" position-="start" popover>start</dialog>

3
<button popovertarget="start">start</button>

4

5
<dialog id="center-start" position-="center start" popover>center start</dialog>

6
<button popovertarget="center-start">center start</button>

7

8
<dialog id="end-start" position-="end start" popover>end start</dialog>

9
<button popovertarget="end-start">end start</button>

10

11
</div>

12

13
<div class="row">

14
<dialog id="start-center" position-="start center" popover>start center</dialog>

15
<button popovertarget="start-center">start center</button>

16

17
<dialog id="center" position-="center" popover>center</dialog>

18
<button popovertarget="center">center</button>

19

20
<dialog id="end-center" position-="end center" popover>end center</dialog>

21
<button popovertarget="end-center">end center</button>

22

23
</div>

24

25
<div class="row">

26
<dialog id="start-end" position-="start end" popover>start end</dialog>

27
<button popovertarget="start-end">start end</button>

28

29
<dialog id="center-end" position-="center end" popover>center end</dialog>

30
<button popovertarget="center-end">center end</button>

31

32
<dialog id="end" position-="end" popover>end</dialog>

33
<button popovertarget="end">end</button>

34

35
</div>

1

2
dialog::backdrop {

3
background-color: rgba(0, 0, 0, 0.5);

4
}

5
dialog {

6
padding: 1lh 2ch;

7
background-color: var(--background1);

8
}

9
.row {

10
display: flex;

11
gap: 1ch;

12
}

13

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Container

Use the container- property to control the container sizing behavior

1
<div class="row">

2
<dialog id="auto" container-="auto" popover>auto</dialog>

3
<button popovertarget="auto">auto</button>

4

5
<dialog id="fill" container-="fill" popover>fill</dialog>

6
<button popovertarget="fill">fill</button>

7

8
</div>

1

2
dialog::backdrop {

3
background-color: rgba(0, 0, 0, 0.5);

4
}

5
dialog {

6
padding: 1lh 2ch;

7
background-color: var(--background1);

8
}

9

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Sizing

Use the size- property to control the max size of the dialog

1
<div class="row">

2
<dialog id="small" size-="small" container-="fill" popover>small</dialog>

3
<button popovertarget="small">small</button>

4

5
<dialog id="default" container-="fill" popover>default</dialog>

6
<button popovertarget="default">default</button>

7

8
<dialog id="full" size-="full" container-="fill" popover>full (esc to close)</dialog>

9
<button popovertarget="full">full</button>

10

11
</div>

1

2
dialog::backdrop {

3
background-color: rgba(0, 0, 0, 0.5);

4
}

5
dialog {

6
padding: 1lh 2ch;

7
background-color: var(--background1);

8
}

9

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Offset

Use the --dialog-offset-x and --dialog-offset-y CSS properties to control the offset of the dialog

1
<div class="row">

2
<dialog id="full" size-="full" container-="fill" popover>no offsets (esc to close)</dialog>

3
<button popovertarget="full">no offsets</button>

4

5
<dialog id="offset" size-="full" container-="fill" popover>offsets (esc or click on backdrop to close)</dialog>

6
<button popovertarget="offset">offsets</button>

7

8
</div>

1

2
dialog::backdrop {

3
background-color: rgba(0, 0, 0, 0.5);

4
}

5
dialog {

6
padding: 1lh 2ch;

7
background-color: var(--background1);

8
}

9
#offset {

10
--dialog-offset-x: 2ch;

11
--dialog-offset-y: 2lh;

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

### Properties

- --dialog-offset-x: The horizontal offset of the dialog

- --dialog-offset-y: The vertical offset of the dialog

- --dialog-max-width: The maximum width of the dialog

- --dialog-max-height: The maximum height of the dialog

```
#my-custom-dialog {
    --dialog-offset-x: 1ch;
    --dialog-offset-y: 1lh;
}
```

The --dialog-max-width and --dialog-max-height CSS properties are automatically controlled by the size- variant but can be overridden

### Extending

To extend the Dialog stylesheet, define a CSS rule on the components layer

```
@layer components {
    dialog {
        &[size-='tiny'] {
            /* ... */
        }

        /* ... */
    }
}
```

### Scope

```
dialog {
    /* ... */
}
```

←
<C-p>
Previous

components/
Checkbox

Next
<C-n>
→

components/
Input

 Menu

 Docs
