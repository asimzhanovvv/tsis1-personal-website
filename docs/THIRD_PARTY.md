# Third-party components and licences

| Component | Where | Source | Licence / status |
|---|---|---|---|
| Geist, Geist Mono | `assets/fonts/geist-*` | Vercel, via Fontsource | SIL Open Font License 1.1 (`assets/fonts/OFL-LICENSE-geist.txt`) |
| Unbounded | `assets/fonts/unbounded-*` | NL Design / Google Fonts, via Fontsource | SIL Open Font License 1.1 (`assets/fonts/OFL-LICENSE-unbounded.txt`) |
| Apple emoji images (10 reactions) | `assets/img/emoji/*.png` | `emoji-datasource-apple` (iamcal/emoji-data) | Images (c) Apple Inc. Used for small decorative reactions only; not licensed for redistribution. Planned replacement: Twemoji (CC-BY 4.0). Listed as a risk in the report. |
| Company logos (Kolesa, BCC, project logos) | `assets/img/logos/` and favicons fetched from `google.com/s2/favicons` | Owners' public sites | Trademarks of their owners, used only to name the companies or projects (nominative use). Own project logos (QUAT, OYIN, Ailong, Cyberlingo, n0ne, WTab) were made by the author or his teams. |
| Living-avatar engine idea | `assets/js/avatar.js` | Inspired by a motionsites.ai "living portrait" template prompt | Rewritten for this site (atlas texture, sleep mode, page-wide gaze, own frames). |
| Avatar frames | `assets/img/avatar/` | Generated with Higgsfield (Nano Banana 2.1 for the base, Seedream 5.5 for edits) from the author's own photos | Owned by the author. |
| Project videos and posters | `assets/video/` | Author's own projects | Owned by the author or his project teams. Team projects are labelled as team work; team consent to be confirmed by the author (open item in the privacy review). |
| Photos | `assets/img/me.jpg`, `me-2.jpg`, `tg-post.jpg` | Author's own photos | Owned by the author and published by him; the author is the subject of each photo. |
| GitHub profile data | runtime call to `api.github.com` | GitHub public API | Public data of the author's own account; a static fallback is shown when the API fails. |

Dev-only tools (not deployed): Playwright (Apache-2.0), axe-core (MPL-2.0), html-validate (MIT), Mermaid CLI (MIT).
