# GitHub - chandrapratamar/ai-terminal · GitHub

- URL: https://github.com/chandrapratamar/ai-terminal
- Capture: docs/references/assets/github-com-chandrapratamar-ai-terminal.png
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

- ai-terminal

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

ai-terminal

Public

- NotificationsYou must be signed in to change notification settings

- Fork0 (0)

- Star5 (5)You must be signed in to star a repository

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

5 stars

### Watchers

0 watching

### Forks

0 forks

Report repository

main

2 Branches0 Tags

Go to file

Code

Open more actions menu

## Latest commit

chandrapratamar

Remove unsupported model 'claude-3-sonnet-20240229' from model option…

Open commit details

Jul 9, 2025

4cab3f8 · Jul 9, 2025

## History

17 Commits

Open commit details

17 Commits

## Folders and files

NameName

Last commit message

Last commit date

app

app

Remove unsupported model 'claude-3-sonnet-20240229' from model option…

Jul 9, 2025

components

components

UI/UX Improvement & Bugs Fixes

Jul 8, 2025

lib

lib

Update storage, units, branding, icons

Jul 7, 2025

styles

styles

UI/UX Improvement & Bugs Fixes

Jul 8, 2025

README.md

README.md

Update storage, units, branding, icons

Jul 7, 2025

next-env.d.ts

next-env.d.ts

Add files via upload

Jun 24, 2025

next.config.mjs

next.config.mjs

Add files via upload

Jun 24, 2025

package-lock.json

package-lock.json

Update storage, units, branding, icons

Jul 7, 2025

package.json

package.json

Update storage, units, branding, icons

Jul 7, 2025

postcss.config.js

postcss.config.js

Add files via upload

Jun 24, 2025

tsconfig.json

tsconfig.json

Add files via upload

Jun 24, 2025

View all files

## Repository files navigation

-

- README

More items

# AI Terminal

A Next.js terminal-inspired chat interface for LLMs with multi-model selection and user-provided API keys, styled using the WebTUI CSS library.

## Features

- Terminal UI: Styled entirely with the WebTUI CSS library for an authentic terminal look and feel.

- Multi-Model Support: Easily switch between OpenAI, Anthropic, and Deepseek models.

- User API Keys: Secure, browser-only storage of your API keys—never sent to any third party.

- IndexedDB Storage: All chat sessions, settings, and theme preferences are stored in your browser using IndexedDB for robust, asynchronous persistence.

## Tech Stack

- Next.js

- React

- TypeScript

- WebTUI CSS

- AI SDK (Vercel)

- idb (IndexedDB wrapper for async browser storage)

## Getting Started

- Clone the repository

- Install dependencies:

```
npm install
```

- Run the development server:

```
npm run dev
```

- Open http://localhost:3000 in your browser

## WebTUI CSS Integration

This project uses the WebTUI CSS library to create a terminal-like UI. WebTUI provides utility classes and styling for building terminal-inspired interfaces:

- Uses box- attribute for styling containers

- Uses is- attribute for styling components

- Uses CSS variables for theming

## Project Structure

- /app - Next.js app router pages and API routes

- /components - React components

- /styles - Global CSS and WebTUI CSS imports

- /lib/db.ts - IndexedDB utility for persistent storage

## API Keys & Storage

To use the chat interface, you'll need to provide your own API keys for:

- OpenAI

- Anthropic

- Deepseek

These keys, along with all chat sessions, settings, and theme preferences, are stored securely in your browser using IndexedDB (via the idb library).

- No data is sent to any server except the respective AI provider's API endpoints.

- No data is stored on the server or in the cloud.

- All persistence is browser-only and SSR-safe (IndexedDB is only accessed in the browser).

## Notes

- If you clear your browser storage, your chat history and settings will be lost.

- The app is fully SSR-safe: all IndexedDB access is guarded to only run in the browser.

## About

No description, website, or topics provided.

### Resources

Readme

Activity

### Stars

5 stars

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

- TypeScript95.4%

- CSS4.2%

- JavaScript0.4%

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
