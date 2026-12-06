# T6. Testing, security and quality

## Traceability: acceptance criteria → tests → result

| AC | Requirement | Test | Result |
|---|---|---|---|
| AC-01 | FR-01 | T-15, M-01, screenshot `docs/img/hero-light-en.png` | Pass |
| AC-02 | FR-02, NFR-02 | T-02, T-03, T-04, T-05, T-06 | Pass |
| AC-03 | FR-02 | T-06 (stored choice), M-02 | Pass |
| AC-04 | FR-03 | T-02..T-04 (no empty labels), M-03 | Pass |
| AC-05 | FR-04 | T-02..T-04, M-03 | Pass |
| AC-06 | FR-05, NFR-05 | T-08 | Pass |
| AC-07 | FR-08 | T-08, T-16 | Pass |
| AC-08 | NFR-04 | T-14 | Pass |
| AC-09 | NFR-01 | T-07 (5 widths), M-04 (iPhone Safari) | Pass |
| AC-10 | NFR-03 | T-10 | Pass |
| AC-11 | NFR-03 | T-10 | Pass |
| AC-12 | NFR-03 | T-09 (axe-core kk and en) | Pass after fixes D1, D2, D4 |
| AC-13 | FR-10, NFR-08 | T-12, M-05 | Pass |
| AC-14 | FR-11 | T-11, D-03 | Pass |

## Automated tests (`tests/site.test.mjs`, Playwright 1.x + axe-core 4)

Run on 6 Dec 2026 against a local server; Chrome 14x headless. Final run: **23/23 passed** (`tests/results.json`).

| ID | Area | What is checked | Evidence (final run) |
|---|---|---|---|
| T-01 | Navigation | All 19 header, mobile-menu and footer anchors point to existing sections | 19 links, 0 broken |
| T-02 | Language kk | `<html lang="kk">`, Kazakh title and description, no empty `data-i18n` node, no JS errors | title "Радмир Асимжанов · ҚБТУ студенті, Ақпараттық жүйелер" |
| T-03 | Language ru | same for Russian | pass |
| T-04 | Language en | same for English | pass |
| T-05 | Kazakh characters | Kazakh-specific letters (ә ғ қ ң ө ұ ү һ і) are rendered; titles differ per language | 836 letters |
| T-06 | Language switching | Switching from the menu keeps the same section on screen, stores the choice, updates `?lang=` | section "projects" kept, `?lang=kk` |
| T-07 | Responsive | No horizontal overflow at 360, 390, 768, 1024, 1440 px | 0 px at all widths |
| T-08 | Links | 29 external links, all `target="_blank"` links have `rel="noopener"`; Telegram, mailto and GitHub present | 0 unsafe |
| T-09 | Accessibility | axe-core WCAG 2.1 A/AA in kk and en | 0 violations |
| T-10 | Keyboard | first Tab = "Skip to content"; language menu opens with Enter; every image has `alt` | pass |
| T-11 | Error handling | 404 page uses Geist, shows Kazakh text for a Kazakh visitor, links home | pass |
| T-12 | Graceful failure | With WebGL disabled the avatar shows a static picture and no JS error occurs | pass |
| T-13 | Motion | `prefers-reduced-motion` is honoured | pass |
| T-14 | Privacy | No phone, student ID, GPA, ENT, home address in any language | none found |
| T-15 | Performance | First load 1.28 MB in 19 requests, DOMContentLoaded 260 ms (local) | pass |
| T-16 | Keyboard contact | Enter on the Telegram link opens Telegram (the runaway game is only for mouse and touch) | pass (added after the agentic review) |
| T-17 | Phone address bar | On a phone, a height-only resize (address bar shows or hides at the page end) does not re-measure the pinned scenes; the idle language curtain is `visibility:hidden` | pass (added after the friend test) |
| T-18 | Touch | Double-tap zoom is off (`touch-action: manipulation`); a touch that starts on the avatar face is not turned into page scrolling | pass (added after the friend test) |

Other automated checks:

* **HTML validation** (html-validate 9, rendered DOM of each language): 4 errors at first (aria-label on a `div`, a `figure` inside a heading `span`, two `crossorigin=""` style notes). Fixed the first two; the `crossorigin` notes are a serialisation artefact of the rendered DOM, the source uses bare `crossorigin`.
* **Syntax**: `node --check` on all scripts.
* **Avatar frames**: script measured the bounding box of all 22 frames: identical to the pixel (x 152 to 610, y 70 to 651), so frames cannot jump.

## Defects found and corrected

| # | Found by | Defect | Correction |
|---|---|---|---|
| D1 | axe-core (T-09) | `aria-label` on a plain `span` and `p` (hero name, statement) is prohibited, 3 nodes | Real text moved into a `.sr-only` span, animated letters stay `aria-hidden` |
| D2 | axe-core (T-09) | 48 low-contrast nodes (muted marquee words 2.2:1, inactive plan steps 2.3:1) | `--mute2` darkened, inactive steps opacity raised; remaining reveal words excluded with a reason (they are faded only before the scroll reveal and have an `.sr-only` copy) |
| D3 | T-06 | Changing language re-rendered pinned scenes and moved the visitor about 2000 px to another section | `setLang` remembers the section at the top and restores it after re-render |
| D4 | axe-core | Language button name "Language" did not contain its visible text "EN" | Accessible name is now "EN · Language" in each language |
| D5 | html-validate | Hero photo `figure` was moved inside the heading `span` | Photo replaced by the avatar, figure no longer moved |
| D6 | owner, iPhone | "Scroll down" cue overlapped the avatar and the project cards | Hero cue hidden on short phones, project cue reduced to an arrow below the cards |
| D7 | owner | Contact photo did not load: a detached image with `loading="lazy"` never starts | Lazy loading removed for that image |
| D8 | owner | Error pages showed Times New Roman: absolute CSS paths failed outside the web root | Error pages made self-contained with inline styles and font fallbacks |
| D9 | owner | Avatar lagged and lost the cursor: 22 separate images from a remote proxy, physics running every frame, gaze computed relative to the head image | One local atlas, physics sleeps when still, gaze computed from screen distance, stuck "hearts" state limited to 5 s |
| D11 | Agentic review | Runaway Telegram button also cancelled keyboard activation | Keyboard clicks (`detail === 0`) are never blocked; test T-16 |
| D12 | Agentic review | Terminal panel was an `aria-live` region updated every 38 ms | `aria-live="off"` |
| D13 | Agentic review | GitHub numbers inserted unescaped; avatar URL not checked; headers missing on error responses | `esc()` on numbers, avatar host whitelist, `Header always set`, HSTS, Permissions-Policy |
| D14 | Friend test M-06 (Viktor), iPhone | Footer jumped up and down at the end of the page | Safari's address bar fires `resize` near the end; the pinned scenes were re-measured from `innerHeight`, the page height changed and the cycle repeated. Phones now re-measure only when the width changes; test T-17 |
| D15 | Friend test M-06 (Viktor), iPhone | A red strip appeared at the bottom after scrolling back up | iOS Safari tints its toolbar from fixed elements at the screen edge; the red language curtain was only clipped, not hidden. It is now `visibility:hidden` when idle; test T-17 |
| D16 | Friend test M-06 (Viktor), iPhone | Double tap on buttons zoomed the page | `touch-action: manipulation` on the page and iOS `gesturestart` blocked; test T-18. Trade-off: pinch zoom is off, text stays at 16 px or more and the layout is checked down to 360 px |
| D17 | Friend test M-06 (Viktor), iPhone | Pulling the avatar up or down scrolled the page instead | A non-passive `touchstart` cancels scrolling only when the touch starts on the face (transparent corners still scroll); test T-18 |
| D18 | Owner, iPhone, live site | Fixes for D16 and D17 seemed to do nothing on the phone | InfinityFree sends `max-age=2592000`, so Safari kept the old JS; CSS and JS links now end in `?v=4`. Also: iOS honours only `touch-action: manipulation`, so double-tap zoom uses it; every tap now sets the avatar's gaze point |
| D19 | Friend test M-06 (Viktor), iPhone, live site | Scrolling up through Projects and Skills stalled: both were pinned scenes that moved sideways while you scrolled down | On phones both are now native swipe carousels with snap; the next card peeks in so visitors see there is more |
| D20 | Friend test M-06 (Viktor), iPhone | The runaway Telegram button sometimes landed on the Email or GitHub button, so a tap opened the wrong link | Hops are limited to the area between the contact photo and the top of the Email button |
| D10 | T-14 (false positive) | Privacy regex for "ЕНТ" matched inside the word "СТУДЕНТ" | Regex limited to whole words |

## Manual user testing

| ID | Tester | Device | Task | Result |
|---|---|---|---|---|
| M-01 | Owner | Windows laptop, Claude desktop browser and Chrome | Read the hero, switch theme | Pass |
| M-02 | Owner | iPhone, Safari | Switch kk / ru / en, reload | Pass |
| M-03 | Owner | iPhone, Safari | Find education and subjects | Pass |
| M-04 | Owner | iPhone, Safari (Netlify preview) | Scroll whole page | Found D6, fixed |
| M-05 | Owner | Laptop | Move cursor, tap, pull the avatar | Found D9, fixed |
| M-06 | Viktor (friend, non-developer) | iPhone, Safari | Switch 3 languages, find school, open a project, find contact, play with avatar | Found D14 to D17, D19 and D20, all fixed |

## Deployed-site checks (InfinityFree)

| ID | Check | Result |
|---|---|---|
| D-01 | `http://` redirects to `https://`, certificate valid | Pass: http request ended on https; HSTS max-age=31536000, nosniff header present |
| D-02 | All three languages, assets, fonts and avatar load from the public URL; Kazakh letters render | Pass: kk page, 839 Kazakh letters, WebGL avatar live |
| D-03 | `/no-such-page` returns the custom 404 page | Pass: custom page in Geist, in the stored language |
| D-04 | Phone layout on the public URL | Pass on iPhone after D14 to D20; host caches files 30 days, so asset URLs carry a version query (D18) |

## Security and dependability review

* **HTTPS**: forced by `.htaccess`; free InfinityFree certificate.
* **Input validation**: the site has no forms and no server code; the only external data (GitHub API JSON) is escaped with `esc()` before insertion.
* **Secrets**: none in the repository (checked with `grep -rniE "token|password|secret|api_key"`: only a local animation counter named `TERM.token`, no credentials).
* **Headers**: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, directory listing disabled.
* **Authentication**: not used; nothing private is published.
* **Graceful failure**: works without WebGL (T-12), without the GitHub API (static fallback card), with storage blocked (`try/catch`), with reduced motion.
* **Backup**: source on GitHub, a copy on the owner's laptop (`Desktop/SE/TSIS1`) and a release archive.
