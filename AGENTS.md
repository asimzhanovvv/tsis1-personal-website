# AGENTS.md

Instructions for AI coding agents working on this repository.

## Scope

Static personal website of Radmir Assimzhanov (KBTU, Information Systems) for Software Engineering TSIS #01.
One page in three languages (Kazakh `kk`, Russian `ru`, English `en`), hosted on InfinityFree shared hosting.
No backend, no database, no build step, no login.

## Map

| Path | Purpose |
|---|---|
| `index.html` | Markup only. Text nodes are filled from `data-i18n` keys. |
| `assets/js/content.js`, `content-v4.js` | All visible text in three languages, project data, links. Edit content here, never in HTML. |
| `assets/js/main-v4.js` | Rendering, language switch, theme, scroll scenes, runaway button. |
| `assets/js/avatar.js` | WebGL living avatar. Frame order is fixed in `NAMES`; the atlas grid is 5 x 5. |
| `assets/css/style.css`, `style-v4.css` | Styles. `style-v4.css` holds tokens (`--bg`, `--text`, `--accent`, ...) and overrides. |
| `400.html` ... `500.html` | Self-contained error pages, generated once; keep fonts and colours inline. |
| `tests/site.test.mjs` | Automated checks. |
| `docs/` | Requirements, design, UML, tests, privacy. Not deployed. |

## Commands

```bash
python3 -m http.server 8000                       # serve locally
node tests/site.test.mjs http://localhost:8000/   # run checks (needs playwright + axe-core)
node --check assets/js/main-v4.js assets/js/avatar.js
```

Safe: the three commands above, reading any file, editing files inside this repository.
Ask first: adding a dependency or external script, changing `.htaccess`, deleting files, deploying.
Forbidden: committing secrets or passwords, publishing phone number, home address, grades, student ID or documents, uploading to hosting without the owner.

## Conventions

* Vanilla HTML, CSS and ES5-compatible JavaScript inside one IIFE per file. No frameworks.
* Every new text needs `kk`, `ru` and `en` values. No machine translation without review.
* No em dashes in visible text.
* Custom-styled scrollbars and menus; no default system dropdowns.
* Keep motion optional: respect `prefers-reduced-motion`.
* Images: give `width`, `height` and `alt` (empty `alt` only for decoration).
* Colours come from tokens; text must reach WCAG AA contrast.

## Acceptance criteria (summary)

The full list is in `docs/requirements.md` (AC-01 ... AC-14). A change is done when:

1. `node tests/site.test.mjs` passes 20/20.
2. All three languages show the change, with no empty labels.
3. No horizontal scroll at 360, 390, 768, 1024 and 1440 px.
4. No new console errors; the page works without WebGL.
5. The diff contains no private data.

## Review gate

An agent may propose changes and run checks, but the owner reviews every diff before commit and deploy.
