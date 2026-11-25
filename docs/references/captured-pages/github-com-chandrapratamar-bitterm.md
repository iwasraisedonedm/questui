# GitHub - chandrapratamar/BitTerm · GitHub

- URL: https://github.com/chandrapratamar/BitTerm
- Capture: docs/references/assets/github-com-chandrapratamar-bitterm.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

## Rendered page text

Skip to content

## Navigation Menu

Sign in

-

Products

-

Platform

- GitHubRepository hosting, code review, and collaboration

- CopilotAI coding agent for tasks, projects, and automated work

-

Build & Ship

- ActionsCI/CD and automation

- Code QualityQuality analysis, fixes, and enforcement

- CodespacesCloud development environments

-

Secure

- Code SecurityVulnerability detection and remediation

- Secret ProtectionSecret scanning and leak prevention

All Features

-

Developers

-

Learn

- Documentation

- Training

- Certifications

-

Build

- Build with Copilot

- Customize Copilot

- Integrations

-

Explore

- Trending repos

- GitHub Sponsors

- Developer articles

-

Changelog

- ChangelogYour source for the latest features, improvements, and fixes across GitHub products, all in one place.

-

Businesses

-

By Stage

- Enterprises

- Team

- Startups

- Nonprofits

-

By Industry

- Healthcare

- Financial services

- Manufacturing

- Government

- See all industries

-

Evaluate GitHub

- Why GitHub

- Customer Stories

- Business insights

- Trust Center

-

Add-ons

- GitHub Advanced SecurityEnterprise-grade code security

- Copilot for businessEnterprise-grade AI features

- Premium SupportEnterprise-grade 24/7 support

-

Resources

-

Learn & Connect

- Documentation

- Resource center

- Blog

- Events & webinars

- Community Forum

- Customer Stories

- Integrations

-

Support

- Customer support

- Training

- GitHub Status

-

Company

- About

- Partners

- Changelog

-

GitHub Universe

- GitHub UniverseThe event for developers, by developers — talks, workshops, and what’s next for GitHub.

- Pricing

Search/

Sign in

Sign up

Appearance settings

You signed in with another tab or window. Reload to refresh your session.
You signed out in another tab or window. Reload to refresh your session.
You switched accounts on another tab or window. Reload to refresh your session.

Dismiss alert

{{ message }}

- chandrapratamar

- BitTerm

## Repository navigation

-

- Code

- Issues

- Pull requests

- Actions

- Projects

- Security and quality

- Insights

More items

BitTerm

Public

- NotificationsYou must be signed in to change notification settings

- Fork0 (0)

- Star3 (3)You must be signed in to star a repository

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

3 stars

### Watchers

0 watching

### Forks

0 forks

Report repository

main

1 Branch0 Tags

Go to file

Code

Open more actions menu

## Latest commit

chandrapratamar

add WebRTC-only usage note and example torrent link

Jul 21, 2025

580750a · Jul 21, 2025

## History

4 Commits

Open commit details

4 Commits

## Folders and files

NameName

Last commit message

Last commit date

css

css

First

Jul 18, 2025

plugin-nf

plugin-nf

First

Jul 18, 2025

public

public

First

Jul 18, 2025

theme-catppuccin

theme-catppuccin

First

Jul 18, 2025

theme-nord

theme-nord

First

Jul 18, 2025

README.md

README.md

add WebRTC-only usage note and example torrent link

Jul 21, 2025

index.html

index.html

First

Jul 18, 2025

package-lock.json

package-lock.json

First

Jul 18, 2025

package.json

package.json

First

Jul 18, 2025

server.js

server.js

First

Jul 18, 2025

View all files

## Repository files navigation

-

- README

More items

# [bitTerm] - WebTorrent Client

A modern, terminal-styled WebTorrent client built with WebTUI CSS framework. Experience the power of WebTorrent with an authentic terminal user interface (TUI) aesthetic.

Note

This client supports only WebRTC-based torrents.

It connects only to browser/WebRTC-compatible peers via WebRTC trackers.

Traditional BitTorrent clients (using TCP/UDP) are not supported.

✅ Use magnet links or .torrent files that include WebRTC trackers, such as:

wss://tracker.openwebtorrent.com, wss://tracker.btorrent.xyz

🔗 Example torrents: You can find compatible torrents at

https://webtorrent.io/free-torrents

## ✨ Features

- WebTorrent Integration: Full WebTorrent client functionality running entirely in the browser

- WebTUI Styling: Authentic terminal user interface with monospace fonts and character cell units

- Real-time Stats: Live download/upload speeds, progress bars, and peer information

- File Management: Individual file download controls

- Theme Support: Multiple color themes including Catppuccin, Nord, Dark,and Light.

- WebRTC Support: Peer-to-peer connections without server-side torrent handling

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0.0 or higher

- Modern web browser with WebRTC support

### Installation

-

Clone the repository

```
git clone https://github.com/chandrapratamar/BitTerm/
cd BitTerm
```

-

Install dependencies

```
npm install
```

-

Start the development server

```
npm start
```

-

Open your browser
Navigate to http://localhost:3000

## 🎨 Themes

The client supports multiple WebTUI themes:

- Catppuccin Mocha (default)

- Nord

- Dark

- Light

## 📁 Project Structure

```
TOOR/
├── index.html              # Main application file
├── server.js               # Express server for hosting
├── package.json            # Node.js dependencies
├── public/                 # Static assets
│   ├── favicon.ico        # Browser favicon
│   └── favicon.svg        # SVG favicon
├── css/                    # WebTUI CSS framework
├── theme-*/                # Theme directories
│   ├── catppuccin/        # Catppuccin theme
│   ├── nord/              # Nord theme
└── plugin-nf/             # Nerd Fonts plugin

```

## 🔧 Usage

### Adding Torrents

- Magnet Links/Torrent URL: Paste a magnet link/torrent URL into the input field and press Enter

### Managing Downloads

- Download Files: Click the download button (💾) next to individual files

- View Progress: Real-time progress bars show download completion

- Peer Information: See connected peers and transfer speeds

- Remove Torrents: Click the remove button to stop and remove torrents

## 🙏 Acknowledgments

- WebTorrent - Browser-based BitTorrent client

- WebTUI - Terminal user interface CSS framework

Made with ❤️ and WebTUI styling

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

3 stars

### Watchers

0 watching

### Forks

0 forks

Report repository

## Releases

No releases published

## Contributors1 (1)

- chandrapratamarChandra Pratama

## Languages

- HTML97.9%

- JavaScript2.1%

## Footer

© 2026 GitHub, Inc.

### Footer navigation

-
Terms

-
Privacy

-
Security

-
Status

-
Community

-
Docs

-
Contact

-

Manage cookies

-

Do not share my personal information

You can’t perform that action at this time.
