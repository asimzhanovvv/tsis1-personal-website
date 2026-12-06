<div align="center">

# Radmir Assimzhanov · personal website

**Kazakh · Russian · English** personal site of a third-year Information Systems student at KBTU,<br>
with scroll-driven motion and a living 3D avatar that follows your cursor.

[![Live site](https://img.shields.io/badge/live-HTTPS-9a0f27?style=for-the-badge)](https://radmir-assimzhanov.freedev.app)
![Languages](https://img.shields.io/badge/languages-kk%20%7C%20ru%20%7C%20en-0b0b0c?style=for-the-badge)
![Stack](https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20vanilla%20JS-0b0b0c?style=for-the-badge)
![Tests](https://img.shields.io/badge/automated%20checks-23%2F23-2ea043?style=for-the-badge)

<img src="docs/img/hero-light-en.png" alt="Home screen in English, light theme, with the 3D avatar on the right" width="100%">

</div>

## What is inside

| | |
|---|---|
| **Three languages** | Every label, button, page title and meta description exists in Kazakh, Russian and English. The language menu works on every section, keeps you on the section you were reading and remembers your choice. |
| **Living avatar** | 22 pixel-aligned frames of a 3D cartoon head (gaze in 8 directions, blinks, 11 expressions) drawn on a soft WebGL mesh. It follows the cursor, reacts to hover and taps, can be pulled like dough and plays small scenes when the page is idle. Falls back to a static picture without WebGL. |
| **Motion** | Pinned scroll scenes, a horizontal project rail, a terminal that types, a Telegram-style channel, a button that runs away twice. `prefers-reduced-motion` is respected. |
| **Light and dark** | Light by default, animated circular switch, choice stored locally. |
| **Privacy first** | No phone number, address, grades or IDs. Contact goes through Telegram, university email and GitHub. A short privacy statement is in the footer. |
| **No build step** | Plain static files, so the site runs on InfinityFree shared hosting as is. |

<table>
<tr>
<td width="62%"><img src="docs/img/hero-dark-ru.png" alt="Dark theme in Russian"></td>
<td width="38%"><img src="docs/img/mobile-kk.png" alt="Phone layout in Kazakh"></td>
</tr>
</table>

## Sections

`Home` → `About` → `Education (KBTU, school, languages)` → `Projects` → `Achievements` → `Skills and completed subjects` → `Hobbies and extracurricular` → `Future plans` → `Contact and privacy`

## Project structure

```
index.html              single page, semantic landmarks, skip link
400/403/404/500.html    self-contained error pages (own fonts and colours, localised)
.htaccess               HTTPS redirect, error documents, security headers
assets/
  css/style.css         base layout and components
  css/style-v4.css      current design layer (tokens, theme, responsive rules)
  js/content.js         all texts in kk / ru / en (content is separate from code)
  js/content-v4.js      content overrides for the current version
  js/main-v4.js         rendering, language switch, theme, scroll scenes
  js/avatar.js          WebGL living avatar
  img/avatar/           frame atlases (768 px for desktop, 448 px for phones)
  fonts/                self-hosted Geist, Geist Mono, Unbounded (OFL)
docs/                   requirements, design, UML (Mermaid), tests, privacy
tests/site.test.mjs     automated checks (Playwright + axe-core)
```

## Run locally

```bash
python3 -m http.server 8000        # then open http://localhost:8000
```

## Automated checks

```bash
npm i playwright axe-core
node tests/site.test.mjs http://localhost:8000/
```

23 checks: navigation anchors, three languages (lang attribute, title, description, no empty labels), Kazakh letters, in-place language switching, no horizontal overflow at 360 to 1440 px, safe external links, axe-core WCAG 2.1 AA, keyboard use, localised 404 page, WebGL fallback, reduced motion, a privacy scan, a page-weight budget, keyboard access to the Telegram link, and phone behaviour (no layout jump when the address bar moves, no page zoom, avatar drag on touch). Results are written to `tests/results.json`.

## Deploy

Upload the repository contents (without `docs/` and `tests/`) to `htdocs/` on InfinityFree through the File Manager, enable the free SSL certificate, and open the HTTPS address. `.htaccess` forces HTTPS.

## Documentation

* [Requirements, user stories and backlog](docs/requirements.md)
* [Design, architecture and UML](docs/design.md)
* [Testing and traceability](docs/testing.md)
* [Content inventory and privacy](docs/privacy.md)
* [Third-party components and licences](docs/THIRD_PARTY.md)
* [Instructions for AI agents](AGENTS.md)

## Licence

Code: [MIT](LICENSE). Personal photos, the avatar and texts belong to Radmir Assimzhanov and are not covered by the code licence. Fonts and other third-party files keep their own licences, see [THIRD_PARTY.md](docs/THIRD_PARTY.md).
