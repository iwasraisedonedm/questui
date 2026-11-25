# WebTUI

- URL: https://webtui.ironclad.sh/components/separator
- Capture: docs/references/assets/webtui-ironclad-sh-components-separator.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

- Scrolled example view 2: `docs/references/assets/webtui-ironclad-sh-components-separator-view-02.png` (main scroll offset 874 px)

- Scrolled example view 3: `docs/references/assets/webtui-ironclad-sh-components-separator-view-03.png` (main scroll offset 1748 px)

- Scrolled example view 4: `docs/references/assets/webtui-ironclad-sh-components-separator-view-04.png` (main scroll offset 2622 px)

- Scrolled example view 5: `docs/references/assets/webtui-ironclad-sh-components-separator-view-05.png` (main scroll offset 3496 px)

- Scrolled example view 6: `docs/references/assets/webtui-ironclad-sh-components-separator-view-06.png` (main scroll offset 3577 px)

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

# Separator

A horizontal or vertical separator

1
<p>The quick brown fox obliterates</p>

2
<div is-="separator"></div>

3
<p>the lazy dog</p>

4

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

## Import

```
@import '@webtui/css/components/separator.css';
```

## Usage

```
<!-- Horizontal -->
<div is-="separator"></div>
<div is-="separator" direction-="horizontal"></div>
<div is-="separator" direction-="x"></div>

<!-- Vertical -->
<div is-="separator" direction-="vertical"></div>
<div is-="separator" direction-="y"></div>

<!-- Color Variant -->
<div is-="separator" variant-="background1"></div>
<div is-="separator" variant-="foreground1"></div>
```

If direction- is not specified, separators are horizontal by default.

## Examples

### Variants

1
<span>foreground0:</span>

2
<div is-="separator" variant-="foreground0"></div>

3
<span>foreground1:</span>

4
<div is-="separator" variant-="foreground1"></div>

5
<span>foreground2:</span>

6
<div is-="separator" variant-="foreground2"></div>

7
<span>background0:</span>

8
<div is-="separator" variant-="background0"></div>

9
<span>background1:</span>

10
<div is-="separator" variant-="background1"></div>

11
<span>background2:</span>

12
<div is-="separator" variant-="background2"></div>

13
<span>background3:</span>

14
<div is-="separator" variant-="background3"></div>

15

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

Available variants match the base theme colors

### Vertical

1
<p>The lazy brown<br/>dog licks</p>

2
<div is-="separator" direction-="vertical"></div>

3
<p>the yucky<br/>fox</p>

4

1

2
body {

3
display: flex;

4
flex-direction: row;

5
}

6

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Caps

Use the cap- attribute to control how the ends of the separator behave

#### Bisecting Caps

cap-="bisect" extends the edges of the separator by 0.5ch making it ideal to use alongside the box- utility

1

2
<div class="column">

3
<div box-="square" class="column">

4
<p>Default</p>

5
<div is-="separator"></div>

6
<p>Separator</p>

7
</div>

8
<div box-="square" class="column">

9
<p>Bisecting</p>

10
<div is-="separator" cap-="bisect"></div>

11
<p>Separator</p>

12
</div>

13
</div>

14
<div class="column">

15
<div box-="square" class="row">

16
<p>Default</p>

17
<div is-="separator" direction-="y"></div>

18
<p>Separator</p>

19
</div>

20
<div box-="square" class="row">

21
<p>Bisecting</p>

22
<div is-="separator" direction-="y" cap-="bisect"></div>

23
<p>Separator</p>

24
</div>

25
</div>

26

1

2
body,

3
.row {

4
display: flex;

5
flex-direction: row;

6
flex: 1;

7
}

8
.column {

9
display: flex;

10
flex-direction: column;

11
flex: 1;

12
}

13

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

#### Edge Caps

cap-="edge" clips off the edges of the separator by 0.5ch making it ideal for corners

1

2
<div class="column">

3
<span>bisect</span>

4
<div is-="separator" cap-="bisect" direction-="y"></div>

5
<div is-="separator" cap-="edge"></div>

6
<span>edge</span>

7
</div>

8
<div class="column">

9
<span>bisect</span>

10
<div is-="separator" cap-="bisect" direction-="y"></div>

11
<div is-="separator"></div>

12
<span>default</span>

13
</div>

14
<div class="column">

15
<span>bisect</span>

16
<div is-="separator" cap-="bisect" direction-="y"></div>

17
<div is-="separator" cap-="bisect"></div>

18
<span>bisect</span>

19
</div>

20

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
.column {

8
display: flex;

9
flex-direction: column;

10
}

11
div[direction-='y'] {

12
height: 2lh;

13
}

14

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

#### Start and End Caps

You can specify two values for the cap- attribute to control the start and end of the separator

```
<div is-="separator" cap-="edge bisect"></div>
<div is-="separator" cap-="default edge"></div>
<div is-="separator" cap-="bisect default"></div>
```

1

2
<div box-="square" class="column">

3
<div class="column">

4
<span>edge bisect</span>

5
<div is-="separator" cap-="edge bisect"></div>

6
</div>

7
<div class="column">

8
<span>default edge</span>

9
<div is-="separator" cap-="default edge"></div>

10
</div>

11
<div class="column">

12
<span>bisect default</span>

13
<div is-="separator" cap-="bisect default"></div>

14
</div>

15
</div>

16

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
.column {

8
display: flex;

9
flex-direction: column;

10
}

11
div[direction-='y'] {

12
height: 2lh;

13
}

14

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

## Reference

### Properties

Use the following custom CSS properties to style separators

- --separator-width: The width of the separator line

- --separator-color: The color of the separator line

- --separator-background: The background color of the separator behind the line

1
<p>The quick green dog</p>

2
<div is-="separator"></div>

3
<p>eats the lazy fox</p>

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
div[is-='separator'] {

7
--separator-width: 1px;

8
--separator-color: orange;

9
--separator-background: #444;

10
}

11

 Example

 HTML

 CSS

󰏘 Theme 

Dark

Light

### Extending

To extend the Separator stylesheet, define a CSS rule on the components layer

```
@layer components {
    [is-~='separator'] {
        /* ... */
    }
}
```

### Scope

- All elements with the is-~="separator" selector

```
[is-~='separator'] {
    /* ... */
}
```

←
<C-p>
Previous

components/
Range

Next
<C-n>
→

components/
Spinner

 Menu

 Docs
