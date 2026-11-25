# WebTUI

- URL: https://webtui.ironclad.sh/
- Capture: docs/references/assets/webtui-ironclad-sh.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

## Rendered page text

4
2
0



Tokio Drift
 Tokio Drift
 ZODIVK

-1:25

[

]

Next up



In the End

 Hybrid Theory (Bonus Edition)

 Linkin Park

3:36



Legends Never Die

 Legends Never Die

 League of Legends

3:55



Six Feet Under

 Ghost Code

 Smash Into Pieces

2:58



Centuries

 American Beauty/American Psycho

 Fall Out Boy

3:48



Survivor

 Survivor

 State of Mine

3:11



Afterglow

 Ghost Code

 Smash Into Pieces

3:39

 ~/projects/my-app

-  .git

-  .github

-
 ◌ .next

-
 ◌ dist

-
 ◌ node_modules

-
 app

-
 components

-
 ui

-
 Accordion.tsx

-
 Button.tsx

-
 Dialog.tsx

-
 Popover.tsx

-
 Tabs.tsx

-
 Tooltip.tsx

-
 Button.tsx

-
 favicon.ico

-
 globals.css

-
 layout.tsx

-
 page.tsx

-
 public

-
 logo-256x256.png

-
 logo-128x128.png

-
 logo-64x64.png

-
 logo-16x16.png

-
 logo.svg

-  next.config.ts

-  tsconfig.json

| |
⣀⡾⠋⠉⠉⠙⢷⣄
⡾ / ⢷
⣇ | ⢹
⢿ | ⡾
⠙⢷⣄⣀⣀⣀⡾⠋
| |

Mon Jun 9
2:31 PM CST

Settings

Developer Mode

Show Inspector

Theme

Dark

Light

System

Save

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

#
 Terminal UIs
for the
 Web

WebTUI is a modular CSS library that brings
the beauty of Terminal UIs
to the browser

Get Started
Showcase

NORMAL
 master

index.astro

utf-8
Top
1:1



index.html


1
<button variant-="foreground0">

2
Click

3
</button>

4

5
<label>

6
<input type="checkbox" is-="switch" />

7
Hello there

8
</label>

9

10
<span is-="badge" variant-="yellow">

11
Warning

12
</span>

##
Semantic Approach

HTML tags and attributes determine the behavior and
appearance of different components

The dash at the end of each attribute name (-),
makes WebTUI compatible with frameworks like React



style.css


1
@import "@webtui/css/base.css";

2

3
/* Utils */

4
@import "@webtui/css/utils/box.css";

5

6
/* Components */

7
@import "@webtui/css/components/typography.css";

8
@import "@webtui/css/components/button.css";

9
@import "@webtui/css/components/badge.css";

10

##
Pure, Modular CSS

WebTUI is built with Pure CSS and does not require
any JavaScript

Import and use only what you need

##
 Easily Themable

0/4

Install beautiful pre-built color themes or create your own



index.html


1
<style>

2
@import "@webtui/theme-catppuccin";

3
</style>

4

5
<html data-webtui-theme="catppuccin-mocha"></html>



index.html


1
<style>

2
@import "@webtui/theme-catppuccin";

3
</style>

4

5
<html data-webtui-theme="catppuccin-latte"></html>



index.html


1
<style>

2
@import "@webtui/theme-nord";

3
</style>

4

5
<html data-webtui-theme="nord"></html>



index.html


1
<style>

2
@import "@webtui/theme-gruvbox";

3
</style>

4

5
<html data-webtui-theme="gruvbox-dark-hard"></html>



index.html


1
<style>

2
@import "@webtui/theme-vitesse";

3
</style>

4

5
<html data-webtui-theme="vitesse-dark-soft"></html>






StackOverflow



Github





http://stackoverflow.com/questions/123456

How to determine if a number is odd in Javascript


341




Can anyone point me to some code to determine if
a number in JavaScript is even or odd?

javascript

##
 Gallery

0/2

Awesome projects built with WebTUI

Life Control

-
 lifecontrol.mwyndham.dev 

-

 Source 

-

Calendar

AI

Justin Gu

-
 justin.run 

-

Personal Website

BitTerm

-
 bitterm-eight.vercel.app 

-

 Source 

-

WebTorrent Client

friends.dorm.social

-
 friends.dorm.social 

-

 Source 

-

community

 Sponsors

WebTUI can be supported via Github Sponsors

Thanks to all our generous supporters, including:

Corporate Sponsors

Goated Individuals

(Nothing's here yet)

󱙳 Fin.

Get Started

View Showcase

Star on Github 

</#>WebTUI

Modular CSS Library that brings the beauty of Terminal UIs to the
browser

Home
Documentation
Showcase
Github 
Chat & Support 

© IroncladDev  2025-2026



j
k

/
