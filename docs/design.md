# T3. Software design

## Sitemap

One page with anchored sections plus four error pages. Source: [`uml/sitemap.mmd`](uml/sitemap.mmd).

```mermaid
flowchart TB
  H["/ (index.html)"] --> A[#top Home]
  H --> B[#about About + numbers + terminal]
  H --> E[#education KBTU, school, languages]
  H --> P[#projects 8 projects + other projects]
  H --> AC[#achievements]
  H --> SK[#studies Skills and subjects]
  H --> L[#life Hobbies + extracurricular]
  H --> F[#future Plans]
  H --> C[#contact Contact + privacy footer]
  H -.-> X["/404.html, /403.html, /400.html, /500.html"]
```

## Wireframes

| Desktop | Phone |
|---|---|
| ![Desktop wireframe](img/wireframe-desktop.png) | ![Phone wireframe](img/wireframe-mobile.png) |

## UML

**Use-case diagram** ([`uml/usecase.mmd`](uml/usecase.mmd))

```mermaid
flowchart LR
  V((Visitor)):::actor
  R((Recruiter)):::actor
  T((Teacher)):::actor
  subgraph Site[Personal website]
    UC1([Read introduction])
    UC2([Switch language kk / ru / en])
    UC3([Switch light / dark theme])
    UC4([Browse education and subjects])
    UC5([Open a project link])
    UC6([Play with the avatar])
    UC7([Contact via Telegram / email / GitHub])
    UC8([Read privacy statement])
  end
  V --- UC1 & UC2 & UC3 & UC6 & UC8
  R --- UC1 & UC5 & UC7
  T --- UC4 & UC2 & UC8
  UC5 -. extends .-> UC7
  classDef actor fill:#9a0f27,color:#fff,stroke:#9a0f27
```

**Sequence diagram: language switch** ([`uml/sequence-language-switch.mmd`](uml/sequence-language-switch.mmd))

```mermaid
sequenceDiagram
  autonumber
  actor V as Visitor
  participant M as Language menu (index.html)
  participant J as main-v4.js setLang()
  participant C as content.js / content-v4.js (SITE.i18n)
  participant S as localStorage
  participant D as DOM
  V->>M: opens menu, picks "KK"
  M->>J: setLang("kk", animate)
  J->>D: remember section at top of viewport (anchor)
  J->>C: read SITE.i18n.kk
  C-->>J: texts, labels, meta
  J->>D: set html lang, title, meta description
  J->>D: fill every [data-i18n] node, re-render lists
  J->>S: save lang = "kk"
  J->>D: update URL ?lang=kk (history.replaceState)
  J->>D: scroll back to the same section (anchor)
  D-->>V: same section, now in Kazakh
```

**Component diagram** ([`uml/components.mmd`](uml/components.mmd))

```mermaid
flowchart TB
  subgraph Browser
    HTML[index.html<br/>semantic markup, data-i18n keys]
    subgraph CSS
      S1[style.css<br/>base layout]
      S2[style-v4.css<br/>tokens, themes, responsive]
    end
    subgraph JS
      C1[content.js + content-v4.js<br/>SITE: i18n kk/ru/en, projects, links]
      M[main-v4.js<br/>render, setLang, theme, scroll scenes]
      A[avatar.js<br/>WebGL sheet, gaze, expressions]
    end
    LS[(localStorage<br/>lang, theme)]
    ATL[[img/avatar atlas-768 / atlas-448]]
  end
  subgraph Hosting[InfinityFree, Apache]
    HT[.htaccess<br/>HTTPS redirect, headers, ErrorDocument]
    ERR[400 / 403 / 404 / 500.html]
  end
  GH[(api.github.com<br/>public profile)]
  HTML --> CSS
  HTML --> JS
  C1 --> M
  M --> LS
  M --> GH
  A --> ATL
  HT --> ERR
  HT --> HTML
```

## Architecture

* **Static single page.** `index.html` holds semantic markup (`header`, `nav`, `main`, `section`, `footer`, skip link). Every visible string is a `data-i18n` key or is rendered from data.
* **Content layer.** `content.js` defines `window.SITE` with `i18n.kk`, `i18n.ru`, `i18n.en` (UI labels, sections, meta) and data (projects, subjects, hobbies, links). `content-v4.js` patches it for the current version. Texts never live in HTML or in rendering code.
* **Rendering layer.** `main-v4.js` (one IIFE) renders lists from `SITE`, applies a language, the theme and all scroll scenes. `avatar.js` is independent and only reads the DOM.
* **Presentation.** `style.css` (base) and `style-v4.css` (design tokens, light and dark themes, responsive rules).
* **Hosting.** Apache on InfinityFree. `.htaccess` forces HTTPS, sets `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and maps 400/403/404/500 to self-contained pages.

## Navigation

A sticky glass header with links to every section (a burger menu on phones), a "Skip to content" link, scroll cues, a back-to-top link in the footer. Active section is highlighted while scrolling.

## Language switching

1. Initial language: `?lang=` URL parameter, then `localStorage.lang`, then the browser language (`kk`, `en`, otherwise `ru`).
2. `setLang(lang)` remembers the section at the top of the screen, sets `<html lang>`, `document.title` and `meta description`, fills every `[data-i18n]` node and `[data-i18n-attr]` attribute, re-renders the data-driven lists, stores the choice and writes `?lang=` into the URL with `history.replaceState`, then scrolls back to the same section.
3. A short curtain animation hides the text swap.
4. Error pages read the same `localStorage.lang` key.

## Storage

Only `localStorage` keys `lang` and `theme` (no cookies, no personal data, no server storage). The site works if storage is blocked (wrapped in `try/catch`).

## Design decisions and trade-offs

| ID | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Vanilla HTML/CSS/JS, no framework or build step | React or Vue SPA with Vite | + uploads as is to InfinityFree, tiny runtime, full control of scroll animations. − no components or types; mitigated by content/code separation and AGENTS.md conventions. |
| DD-02 | All texts in one JS content object with `data-i18n` keys | Three separate HTML pages per language | + one layout, switching without reload, impossible to forget a page. − text is not in the initial HTML (search engines see Russian first); acceptable for a portfolio. |
| DD-03 | Living avatar as 22 whole frames in one atlas on a WebGL mesh | CSS sprite swap; real-time 3D model; video | + photo-quality 3D look, reacts instantly, one 0.9 MB request. − frames had to be generated pixel-aligned; WebGL needed, so a static fallback was added. |
| DD-04 | Links for contact instead of a form | PHP mail form on InfinityFree | + no personal data stored, no spam handling, no server code to secure. − visitor needs Telegram or email. |

## Reuse

Reused components and their licences are listed in [THIRD_PARTY.md](THIRD_PARTY.md): Geist and Unbounded fonts (OFL), a living-portrait idea from a motionsites.ai template prompt (rewritten), company logos (nominative use), Apple emoji images (copyright risk, planned Twemoji replacement).
