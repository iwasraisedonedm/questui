# Textfox workspace

[Open the workspace](https://questui-git-main-questiclessss.vercel.app/textfox/browser-workspace/). Original Astro and Tailwind v4, with shared quesTUI primitives and tokens. The pinned [Textfox Firefox theme](https://github.com/adriankarlen/textfox/tree/79f83918e21b4f310b7de811ae12757eab6a561d/chrome) informs the layout, not the runtime. No upstream assets, Firefox userChrome CSS, external page loading, browser shortcuts, or browser preferences are touched.

| Surface | Delivered behavior | Rendered state |
| --- | --- | --- |
| Sidebar and vertical tabs | Create or close local tabs, select with Up/Down and Home/End, and return focus to the neighbor on close. The narrow sidebar collapses without resetting a tab. | [Two tabs](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/tabs.webp) |
| Toolbar and address bar | Load fixed local routes. Each tab has independent back/forward history, and a new navigation discards only its forward history. Invalid addresses leave history unchanged. | [Local navigation](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/tabs.webp) |
| Find bar | Search the active panel's text, see the current and total matches, cycle both ways with wrapping, and return focus to Find on Escape. | [Active match](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/find.webp) |
| Menu | Open registered workspace commands with a native disclosure. Escape and actions return focus to the summary when appropriate. | [Menu open](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/menu.webp) |
| New tab | Launch local pages from a compact dashboard. | [New-tab dashboard](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/browser-workspace.webp) |
| Settings | Change tab density and bookmark visibility across open workspace tabs. Preferences reset on reload. | [Preferences](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/settings.webp) |
| About | Read the workspace's provenance and local-only scope. | [About](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/about.webp) |

[Narrow Day-theme preview](https://questui-git-main-questiclessss.vercel.app/catalog-visuals/textfox/mobile.webp).

The install recipe contains the workspace and fixture page helper plus the existing quesTUI Sidebar, Toolbar, and theme dependencies. It needs no runtime package, external service, or stored browser data.
