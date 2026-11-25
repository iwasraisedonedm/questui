# WebTUI

- URL: https://webtui.ironclad.sh/components/spinner
- Capture: docs/references/assets/webtui-ironclad-sh-components-spinner.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-spinner-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-spinner-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-spinner-view-04.png` (main scroll offset 1975 px)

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

# Spinner

Displays a spinner

1

2
<span is-="spinner"></span>

3
<span is-="spinner" variant-="dots"></span>

4
<span is-="spinner" variant-="arrows"></span>

5
<span is-="spinner" variant-="cross"></span>

6
<span is-="spinner" variant-="square"></span>

7
<span is-="spinner" variant-="pie"></span>

8
<span is-="spinner" variant-="half"></span>

9
<span is-="spinner" variant-="bar-vertical"></span>

10
<span is-="spinner" variant-="bar-horizontal"></span>

11
<span is-="spinner" variant-="cursor"></span>

12

 Example

 HTML

󰏘 Theme 

Dark

Light

## Import

```
@import '@webtui/css/components/spinner.css';
```

## Usage

```
<span is-="spinner"></span>
```

## Examples

### Variants

1
<span>

2
<span is-="spinner"></span>

3
Default (Line)

4
</span>

5
<span>

6
<span is-="spinner" variant-="dots"></span>

7
Dots

8
</span>

9
<span>

10
<span is-="spinner" variant-="arrows"></span>

11
Arrows

12
</span>

13
<span>

14
<span is-="spinner" variant-="cross"></span>

15
Cross

16
</span>

17
<span>

18
<span is-="spinner" variant-="square"></span>

19
Square

20
</span>

21
<span>

22
<span is-="spinner" variant-="pie"></span>

23
Pie

24
</span>

25
<span>

26
<span is-="spinner" variant-="half"></span>

27
Half

28
</span>

29
<span>

30
<span is-="spinner" variant-="bar-vertical"></span>

31
Bar Vertical

32
</span>

33
<span>

34
<span is-="spinner" variant-="bar-horizontal"></span>

35
Bar Horizontal

36
</span>

37
<span>

38
<span is-="spinner" variant-="cursor"></span>

39
Cursor

40
</span>

1

2
body {

3
display: flex;

4
flex-direction: column;

5
}

6

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Speed

1

2
<span>

3
<span is-="spinner" speed-="slow"></span>

4
Slow

5
</span>

6
<span>

7
<span is-="spinner" speed-="medium"></span>

8
Medium

9
</span>

10
<span>

11
<span is-="spinner" speed-="fast"></span>

12
Fast

13
</span>

14

1

2
body {

3
display: flex;

4
flex-direction: column;

5
}

6

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Direction

1

2
<span>

3
<span is-="spinner" variant-="dots"></span>

4
Default

5
</span>

6
<span>

7
<span is-="spinner" variant-="dots" direction-="reverse"></span>

8
Reverse

9
</span>

10

1

2
body {

3
display: flex;

4
flex-direction: column;

5
}

6

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Reference

### Properties

- --spinner-chars: The characters to use for the spinner

- --spinner-steps: The number of steps to animate the spinner. Must be equal to the length of --spinner-chars

- --spinner-duration: The duration of the spinner animation

```
.my-spinner {
    --spinner-chars: '◐◓◑◒';
    --spinner-steps: 4;
    --spinner-duration: 1s;
}
```

### Extending

To extend the Spinner stylesheet, define a CSS rule on the components layer

```
@layer components {
    [is-='spinner'] {
        &[variant-='numbers'] {
            --spinner-chars: '0123456789';
            --spinner-steps: 10;
        }
    }
}
```

### Scope

```
[is-='spinner'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Separator

Next
<C-n>
→

components/
Switch

 Menu

 Docs
