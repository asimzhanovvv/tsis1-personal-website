# T1. Requirements baseline and Agile plan

## Audience, goals, scope

| Item | Decision |
|---|---|
| Target audience | (1) Teachers and teaching assistants of the SE course; (2) internship recruiters and team leads in Kazakhstan (Kolesa, Kaspi, Yandex Qazaqstan, Freedom, Kcell); (3) classmates and possible teammates. |
| User goals | Learn quickly who Radmir is and what he studies; see real projects with links; check skills and completed subjects; find a safe way to contact him; read everything in their own language. |
| Scope (in) | One responsive page with Home, About, Education, Projects, Achievements, Skills and subjects, Hobbies and extracurricular, Future plans, Contact and privacy; three languages; light and dark theme; scroll animations; living avatar; custom error pages. |
| Constraints | InfinityFree free hosting (static files, shared server, no build step); free subdomain with HTTPS; individual work; deadline 6 Dec 2026 23:59; no paid vibe-coding subscription; no private data. |
| Exclusions | No login or restricted area (nothing private is published, so authentication is not needed); no contact form or database (contact through links avoids storing personal data); no grades, ENT score, phone number, address or ID documents. |
| Risks | R1 oversharing private data; R2 untranslated or wrong Kazakh text; R3 heavy animations hurt phones; R4 copyright of reused images and fonts; R5 InfinityFree limits (no Node, files cached, ads on free plan errors); R6 AI-generated false claims; R7 deadline. Mitigations are in the report, section 2. |

## Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The home screen shows the name, status, a one-line introduction, calls to action and a clear language selector. |
| FR-02 | The visitor can switch between Kazakh, Russian and English from every section; the choice is kept on reload. |
| FR-03 | The Education section shows KBTU, the major (Information Systems), years of study and the previous school (School No. 3 named after Abai, Talgar). |
| FR-04 | The Skills section lists completed subjects with short accurate descriptions. |
| FR-05 | The Projects section shows each project with role, stack, description and links only when safe to publish. |
| FR-06 | The site shows achievements, hobbies and extracurricular activities. |
| FR-07 | The site shows future study and career plans. |
| FR-08 | The Contact section offers Telegram, university email and GitHub, plus a short privacy statement. |
| FR-09 | The visitor can switch between light and dark themes; the choice is kept. |
| FR-10 | The hero avatar follows the cursor and reacts to hover, tap and drag; without WebGL a static picture is shown. |
| FR-11 | Unknown addresses and server errors show branded, localised 400/403/404/500 pages with a link home. |

## Non-functional requirements

| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Responsiveness | Layout works from 360 px phones to 1440 px desktops. | No horizontal overflow at 360, 390, 768, 1024, 1440 px (T-07). |
| NFR-02 | Usability | Main sections are reachable in one click from the menu; the visitor stays on the same section after a language change. | T-01, T-06, user test. |
| NFR-03 | Accessibility | WCAG 2.1 AA: semantic landmarks, skip link, alt text, keyboard use, colour contrast. | axe-core: 0 serious or critical violations (T-09, T-10). |
| NFR-04 | Privacy | No phone, address, grades, ENT score, student ID or documents in any language. | Automated scan T-14 and manual review. |
| NFR-05 | Security | HTTPS only, no secrets in the repository, external links use `rel="noopener noreferrer"`, security headers set. | T-08, deployed checks D-01 to D-03. |
| NFR-06 | Performance | First load under 4 MB and DOMContentLoaded under 2.5 s on a local server; animations stop when off screen. | T-15. |
| NFR-07 | Maintainability | Content separated from code (`content*.js`), no build step, README and AGENTS.md describe commands and conventions. | Review. |
| NFR-08 | Dependability | Graceful failure: page works without WebGL, without the GitHub API and without JavaScript-loaded images. | T-12. |

## User stories and acceptance criteria

| Story | Acceptance criteria (Given / When / Then) |
|---|---|
| **US-01** As a recruiter I want to understand who Radmir is in a few seconds so that I can decide whether to read further. | **AC-01** Given the home page is opened, when it finishes loading, then the name, study status, one-line introduction and two calls to action are visible without scrolling on desktop and phone. |
| **US-02** As a Kazakh-speaking visitor I want the whole site in Kazakh so that I do not need another language. | **AC-02** Given any section, when I choose "KK" in the language menu, then all labels, buttons, page title and description are in Kazakh and the same section stays on screen. **AC-03** Given I chose a language, when I reload, then the same language is used. |
| **US-03** As a teacher I want to see education and completed subjects so that I can check the required content. | **AC-04** Given the Education section, when I read it, then KBTU, Information Systems, years and the previous school are shown. **AC-05** Given the Skills section, when I read it, then completed subjects have short descriptions. |
| **US-04** As a team lead I want to see real projects so that I can judge practical skills. | **AC-06** Given the Projects section, when I scroll, then every project shows role, stack and description, and links open in a new tab safely. |
| **US-05** As a visitor I want to contact Radmir without seeing his private data so that both sides stay safe. | **AC-07** Given the Contact section, when I look for a contact, then Telegram, university email and GitHub are offered. **AC-08** Given any page text, when it is scanned, then no phone, address, grades or IDs appear. |
| **US-06** As a phone user I want the site to fit my screen so that I can read it on the go. | **AC-09** Given a 360 to 430 px wide screen, when I scroll the whole page, then there is no horizontal scroll and no overlapping text. |
| **US-07** As a keyboard or screen-reader user I want accessible navigation so that I can use the site without a mouse. | **AC-10** Given the first Tab press, then a "Skip to content" link appears. **AC-11** Given the language menu, when I press Enter, then it opens and options can be chosen. **AC-12** Given an automated audit, then there are no serious contrast or ARIA violations. |
| **US-08** As a visitor I want a playful avatar so that the site feels personal. | **AC-13** Given a mouse, when I move it anywhere on the page, then the avatar looks towards it and blinks; when WebGL is unavailable a static picture is shown. |
| **US-09** As a visitor who followed a broken link I want a helpful error page. | **AC-14** Given a missing address, when it opens, then a styled 404 page in my language offers a way home. |

## Prioritised backlog and iterations

| # | Item | Priority | Iteration | Status |
|---|---|---|---|---|
| B1 | Content inventory in three languages (texts, projects, subjects) | Must | 1 | Done |
| B2 | First AI-generated version: one page, i18n engine, theme | Must | 1 | Done (v1, 4 Dec) |
| B3 | Responsive layout and mobile menu | Must | 1 | Done |
| B4 | Redesign: burgundy palette, Geist + Unbounded type, motion scenes | Should | 2 | Done (v4, 5 to 6 Dec) |
| B5 | Projects with posters, videos and safe links | Must | 2 | Done |
| B6 | Custom error pages | Should | 2 | Done |
| B7 | Living avatar | Could | 2 | Done |
| B8 | Accessibility and quality fixes from automated audit | Must | 2 | Done |
| B9 | Deployment on InfinityFree with HTTPS | Must | 2 | Done |
| B10 | Contact form | Won't | - | Excluded: links are enough and avoid storing data |

### Iteration 1 (2 to 4 Dec): first usable version

Goal: requirements, content and a first working page. Output: v1 with dark blue palette, three languages, all required sections.
Checkpoint review (requirements and design, against checkpoints #01 and #02): scope approved as a single page; decided to exclude login and forms; ENT and GPA removed from the plan because grades must not be published.

### Iteration 2 (5 to 6 Dec): redesign, quality and launch

Changes after the prototype review (checkpoint #03): the first palette and type felt generic, so the design moved to a burgundy accent, light theme by default and heavier display type; mobile layouts were rebuilt (horizontal projects and skills, simpler plans); Uyghur added to languages; project order changed.
Changes after the quality review (checkpoint #04): automated audit found 4 defects (ARIA misuse, low contrast, language switch jumping to another section, an invalid `figure` inside a heading), all fixed; avatar performance fixed by moving 22 frames into one atlas.
Launch review (checkpoint #05): deployed to InfinityFree over HTTPS, deployed checks repeated.
