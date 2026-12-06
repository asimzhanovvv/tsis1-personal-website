/* Site content in three languages. Layout lives in index.html / style.css,
   behaviour in main.js. Edit text here only.
   Media: put files under assets/video and assets/img. A missing file shows a neat fallback. */

window.SITE = {
  links: {
    github: "https://github.com/asimzhanovvv",
    telegram: "https://t.me/kenzorh",
    email: "r_assimzhanov@kbtu.kz"
  },

  /* Optional portrait: set to "assets/img/me.jpg" once the photo is added */
  photo: null,
  /* Photo for the Telegram window in the "Where I am heading" story, e.g. "assets/img/durov-pose.jpg" */
  durovPhoto: null,

  projects: [
    { id: "reqcheck", name: "ReqCheck", year: "2026", hue: 226, video: "assets/video/reqcheck.mp4", poster: "assets/video/reqcheck.jpg",
      stack: ["Python", "LLM agent", "OpenRouter", "ISO 29148"],
      code: "https://github.com/asimzhanovvv/reqcheck-agent" },
    { id: "quat", name: "QUAT gym", year: "2026", hue: 355, video: "assets/video/quat.mp4", poster: "assets/video/quat.jpg",
      stack: ["Django", "Python", "PWA", "OpenRouter"],
      live: "https://quatgym.pythonanywhere.com",
      code: "https://github.com/asimzhanovvv/gym-booking-system" },
    { id: "garmi", name: "Garmi", year: "2026", hue: 22,
      video: "https://garmi-ai.netlify.app/media/promo.mp4", poster: "assets/img/shots/garmi.jpg",
      stack: ["JavaScript", "Side Panel API", "OpenRouter"],
      live: "https://garmi-ai.netlify.app/",
      store: "https://microsoftedge.microsoft.com/addons/detail/gegnncbfghcobenkfijnegabpldbolka" },
    { id: "oin", name: "OYIN", year: "2026", hue: 20, video: "assets/video/oyin.mp4", poster: "assets/video/oyin.jpg",
      stack: ["E-commerce", "Kaspi Pay", "Catalog"],
      live: "https://djai-oyinaber.netlify.app/" },
    { id: "shtab", name: "WTab", year: "2026", hue: 75, video: "assets/video/wtab.mp4", poster: "assets/video/wtab.jpg",
      stack: ["TMDB API", "Rooms", "Sync playback"],
      live: "https://wtab.vercel.app/" },
    { id: "ailong", name: "Ailong Cargo", year: "2026", hue: 212, video: "assets/video/ailong.mp4", poster: "assets/video/ailong.jpg",
      stack: ["Client ID", "Tracking", "Staff panel"],
      live: "https://ailong-cargo.netlify.app/" },
    { id: "cyberlingo", name: "Cyberlingo", year: "2026", hue: 200, video: "assets/video/cyberlingo.mp4", poster: "assets/video/cyberlingo.jpg",
      stack: ["React", "TypeScript", "Vite", "Supabase"],
      live: "https://cyberlingo-six.vercel.app/",
      code: "https://github.com/asimzhanovvv/Cyberlingo" },
    { id: "n0ne", name: "n0ne", year: "2026", hue: 160, video: "assets/video/n0ne.mp4", poster: "assets/video/n0ne.jpg",
      stack: ["Angular", "Django REST", "JWT", "OpenRouter"],
      code: "https://github.com/asimzhanovvv/n0ne" }
  ],

  more: ["ownfood", "finance", "tanda", "raxat", "catalog", "sidepanel", "netstudy"],

  companies: [
    { name: "Kolesa Group", domain: "kolesa.kz", url: "https://kolesa.group/" },
    { name: "Kaspi.kz", domain: "kaspi.kz", url: "https://kaspi.kz/" },
    { name: "Yandex Qazaqstan", domain: "yandex.kz", url: "https://yandex.kz/" },
    { name: "Freedom", domain: "ffin.kz", url: "https://ffin.kz/" },
    { name: "Kcell", domain: "kcell.kz", url: "https://www.kcell.kz/" },
    { name: "Tele2", domain: "tele2.kz", url: "https://tele2.kz/" },
    { name: "Altel", domain: "altel.kz", url: "https://altel.kz/" }
  ],

  /* Tech stack: brand color for the small marker */
  stack: [
    { g: "lang", items: [["JavaScript","#f7df1e"],["TypeScript","#3178c6"],["Python","#3776ab"],["Java","#e76f00"],["C++","#00599c"],["SQL","#336791"],["HTML / CSS","#e34f26"]] },
    { g: "fw", items: [["React","#61dafb"],["Angular","#dd0031"],["Django + DRF","#0c8a5a"],["Node.js","#5fa04e"],["Vite","#9b6cff"],["PWA","#5a0fc8"]] },
    { g: "tools", items: [["Git & GitHub","#f05032"],["Figma","#a259ff"],["Supabase","#3ecf8e"],["OpenRouter","#6467f2"],["Claude Code","#d97757"],["Vercel / Netlify","#888888"]] }
  ],
  github: "asimzhanovvv",

  i18n: {
    /* ============================== ENGLISH ============================== */
    en: {
      langName: "English",
      meta: {
        title: "Radmir Assimzhanov · Information Systems student at KBTU",
        description: "Personal website of Radmir Assimzhanov, a third-year Information Systems student at KBTU who builds web products and AI agents."
      },
      ui: {
        theme: "Theme", themes: { system: "System", light: "Light", dark: "Dark" },
        skip: "Skip to content", menu: "Menu", close: "Close", language: "Language",
        code: "Code", live: "Live site", top: "Back to top", scroll: "Scroll",
        play: "Watch", back: "Back", soon: "Video coming soon",
        status: "Open to internships", seeWork: "See my work", write: "Write to me",
        caught: "Okay, okay. Click me", local: "Almaty time"
      },
      nav: { about: "About", education: "Education", projects: "Projects",
             studies: "Studies", life: "Life", contact: "Contact" },
      hero: {
        lead: "I build", rotate: ["web products", "AI agents", "interfaces people like", "tools for real teams"],
        eyebrow: "KBTU · Information Systems · 3rd year",
        first: "Radmir", last: "Assimzhanov",
        sub: "I build web products that feel good to use, and lately, AI agents that do real work."
      },
      statement: "I'm a third-year Information Systems student at KBTU. I like taking an idea from a rough sketch to something people can install on their phone. Mostly frontend, more and more AI, always with attention to detail.",
      facts: [
        { n: 3, s: "rd", label: "year at KBTU" },
        { n: 10, s: "+", label: "public repositories" },
        { n: 15, s: "", label: "projects on this page" },
        { n: 1, s: "", label: "extension in the Edge store" }
      ],
      term: {
        title: "radmir@kbtu: ~", hint: "click a tab",
        tabs: {
          whoami: ["name     Radmir Assimzhanov", "study    KBTU · Information Systems · year 3", "based    Almaty, Kazakhstan", "focus    frontend + AI agents", "status   open to internships ●"],
          stack: ["frontend  React · Angular · TypeScript · HTML/CSS", "backend   Django · DRF · Node.js · SQLite", "ai        OpenRouter · LLM agents · RAG · MCP", "tools     Git · Figma · Bolt · Claude Code", "video     Premiere Pro · After Effects · DaVinci"],
          projects: ["ReqCheck     hackathon   ai-agent      ✓", "QUAT gym     team        web + pwa     ✓", "Garmi        published   extension     ✓", "OYIN         freelance   e-commerce    ✓", "WTab         personal    sync-watch    ✓", "+ 10 more  →  scroll down"]
        }
      },
      info: {
        kicker: "In numbers", shout: ["BUILD", "SHIP", "REPEAT"],
        ring: { v: 59, l: "of my bachelor's degree done", sub: "Sep 2024 → Jun 2028" },
        barsTitle: "Out of 15 projects on this page",
        bars: [ { n: 6, l: "have AI inside" }, { n: 3, l: "install as an app (PWA)" }, { n: 3, l: "were built in a team" }, { n: 2, l: "are browser extensions" } ]
      },
      education: {
        kicker: "Education", title: "Where I learn",
        items: [
          { period: "2024 to now", title: "Kazakh-British Technical University (KBTU)",
            place: "Almaty · Bachelor's degree", major: "Major: Information Systems",
            text: "Third year. Courses in software engineering, web development, networks, information systems and UX. Expected graduation: 2028." },
          { period: "Before 2024", title: "[School name: to be added]",
            place: "[City]", major: "High school",
            text: "[Short line about school: profile, olympiads or anything worth mentioning.]" }
        ],
        langsTitle: "Languages",
        langs: [
          { name: "Russian", level: "Native", v: 100 },
          { name: "English", level: "B2", v: 72 },
          { name: "Kazakh", level: "B1", v: 55 }
        ]
      },
      projects: {
        kicker: "Selected work", title: "Things I've built",
        sub: "Hover a card (or tap Watch) to play a short demo. Arrows open the live site or the code.",
        items: {
          reqcheck: { tag: "Hackathon · AI agent", title: "An AI analyst for requirements documents",
            text: "Built for the BCC-HUB × MNU Agent Challenge 2026 with a KBTU team. The agent splits a requirements document into items, checks them against ISO/IEC/IEEE 29148 and IEEE 830, finds conflicts and gaps, asks the author closed questions and writes a report." },
          quat: { tag: "Team project · Web app", title: "Gym booking with a QR pass and an AI trainer",
            text: "A team of five. Booking without overbooking, a waiting list, a QR pass that changes every 30 seconds and an AI trainer that rebuilds workouts. I owned the frontend: the whole design and every page. Covered by 92 automated tests." },
          garmi: { tag: "Browser extension · Edge Add-ons", title: "An AI assistant right next to every page",
            text: "Passed Microsoft's review and is live on Edge Add-ons. Chat in the side panel, a floating window or a tab, plus quick actions on selected text. Hundreds of models through OpenRouter." },
          oin: { tag: "Freelance · Online store", title: "A football store for a friend",
            text: "Online store for my friend's football shop OYIN in Almaty: club kits, boots, balls and gear, search by club and size, cart, Kaspi Pay checkout and courier delivery. Designed and built end to end." },
          shtab: { tag: "Personal project", title: "Movies, series and anime with friends, in sync",
            text: "A TMDB catalog of movies, series, anime and dramas with rooms for watching together: pause, seek and episode stay the same for everyone. The design is the part I'm proudest of." },
          ailong: { tag: "Client project · Logistics", title: "A full web platform for a cargo company",
            text: "Web app for the Ailong cargo network, China to Kazakhstan: client sign-up and personal parcel ID, tracking, and a staff panel for the warehouse team. Built for phones first." },
          cyberlingo: { tag: "Study tool · PWA", title: "Duolingo-style trainer for cybersecurity",
            text: "A trainer for Cisco Cybersecurity Essentials: a map of modules, theory islands and drills for every term. Works offline; a script turns the course export into app content." },
          n0ne: { tag: "Team project · Full stack", title: "One workspace for many AI models",
            text: "A team of three. Chat with several models through OpenRouter, saved history and workspaces, JWT login and a REST API between Angular and Django." },
          ownfood: { tag: "Personal project · AI", title: "Calories from a photo of your food",
            text: "Take a photo of your meal and AI estimates its calories through the OpenRouter API, so tracking food takes seconds instead of typing." }
        },
        moreTitle: "Also built",
        more: {
          ownfood: { name: "OwnFood", text: "Calorie tracker: take a photo of your meal and AI estimates the calories through OpenRouter." },
          finance: { name: "Finance", text: "iPhone Shortcut that logs every Apple Pay payment, plus a statistics page with on-device AI tips." },
          wwchat: { name: "WWchat", text: "Browser extension with an AI chat that works with OpenRouter and local models through Ollama." },
          tanda: { name: "Tanda", text: "Ordering app for a B2B catering company: weekly menus, two ordering modes, PWA, three languages. In progress." },
          raxat: { name: "Raxat Menu", text: "Telegram Mini App with a menu and online orders for a cafe." },
          catalog: { name: "Supplier catalog", text: "A parser plus a marketplace-style site that gathers suppliers' assortment into one searchable catalog." },
          sidepanel: { name: "Sidepanel Apps", text: "Extension that opens any site in a mobile view in the browser side panel." },
          netstudy: { name: "NetStudy Hub", text: "A study hub for the Computer Networks course with notes and practice." }
        }
      },
      achievements: {
        kicker: "Achievements", title: "Moments I'm proud of",
        items: [
          { k: "2026", title: "BCC-HUB × MNU Agent Challenge", text: "Took part with a KBTU team and built ReqCheck, an AI agent that reviews requirements." },
          { k: "Edge", title: "Garmi is in the store", text: "My extension passed Microsoft's review and is live on Microsoft Edge Add-ons." },
          { k: "OYIN", title: "First real client", text: "Built and launched an online store website for a friend's brand." },
          { k: "B2B", title: "A platform for a real cargo company", text: "Built Ailong, a web platform for a China to Kazakhstan cargo network: clients, parcel IDs and a warehouse panel." }
        ]
      },
      studies: {
        kicker: "Studies", title: "Courses and skills",
        sub: "A selection of courses and what I actually did in them.",
        items: [
          { code: "WEB", name: "Web Development", text: "HTML, CSS, JavaScript, Angular and Django REST. Final project: the n0ne AI workspace." },
          { code: "OOP", name: "Object-Oriented Programming (Java)", text: "Classes, inheritance, interfaces and design patterns. Team console project UniSpace." },
          { code: "NET", name: "Computer Networks", text: "Cisco curriculum: VLSM and IPv6, VLANs, router-on-a-stick, NAT, static routing and OSPF in Packet Tracer." },
          { code: "UX", name: "Ethical UX Design", text: "Accessibility audits, behavioural design, content strategy and data protection." },
          { code: "BIS", name: "Business Information Systems", text: "Requirements, roles and data in a real system. Team project: QUAT gym." },
          { code: "EC", name: "E-commerce", text: "Digital business models and going online, through a case presented as a team." },
          { code: "SEC", name: "Cybersecurity Essentials", text: "Cisco NetAcad course on threats and defence. I turned it into the Cyberlingo trainer." },
          { code: "ENG", name: "Developing Soft Skills in English", text: "Teamwork, presentations and professional communication in English." },
          { code: "SE", name: "Software Engineering (current)", text: "Requirements, design, testing and AI-assisted development: agents, RAG, MCP. This site is part of it." },
          { code: "ML", name: "Introduction to Machine Learning (current)", text: "Elective on core machine learning models and how to evaluate them." }
        ]
      },
      life: {
        kicker: "Beyond code", title: "Hobbies and activities",
        items: [
          { t: "Cars and detailing", d: "I love cars and detailing, and I keep thinking about how to automate this business: bookings, reminders, before-and-after reports." },
          { t: "Video editing", d: "Learning Premiere Pro, After Effects and DaVinci Resolve. I want to do this seriously." },
          { t: "Gym", d: "Regular training. The same discipline helps me finish long projects." },
          { t: "Games", d: "CS2 and open-world racing games." },
          { t: "Anime", d: "Long-time fan, which is how WTab started." },
          { t: "Automation", d: "iOS Shortcuts for everyday life and an Obsidian second brain for my courses." }
        ],
        extraTitle: "Extracurricular",
        extra: [
          "Hackathons, including BCC-HUB × MNU Agent Challenge 2026",
          "Freelance: online store website for a friend's brand OYIN",
          "Self-study: OOP course on Udemy and a Java development course by Alisher, for which I built my own study interface",
          "Study tools for classmates: quiz apps for networks, OOP and Kazakh"
        ]
      },
      future: {
        kicker: "Next", title: "Where I'm heading",
        steps: [
          { k: "Now", t: "Internship", d: "Looking for a team where I can ship real features in frontend or AI agents." },
          { k: "2028", t: "Graduate from KBTU", d: "Bachelor's in Information Systems." },
          { k: "Then", t: "Work in my field", d: "Product engineer: strong frontend, AI where it truly helps." },
          { k: "Later", t: "My own products", d: "Build a digital business of my own." }
        ],
        teamsTitle: "Teams I'd love to join",
        notebook: ["KBTU · Information Systems", "Bachelor's degree", "Graduation: June 2028"],
        diploma: { org: "KBTU", deg: "Bachelor of Information Systems", year: "Class of 2028" },
        job: { role: "Product engineer", stack: "frontend · AI agents", status: "shipping" },
        tg: { name: "Assimzhanov Labs", sub: "48.3K subscribers", m1: "We launched our first product today. 10,000 users in the first 24 hours.", m2: "Thank you to everyone who believed in it from day one.", photo: "Photo coming soon", views: "126K", time: "21:04", comment: "Leave a comment" }
      },
      stackUI: { title: "Tech stack", groups: { lang: "Languages", fw: "Frameworks", tools: "Tools" } },
      gh: { title: "GitHub", repos: "repositories", followers: "followers", recent: "Recently updated", open: "Open profile", langs: "Languages in my repos", offline: "Live data loads on the published site." },
      contact: {
        kicker: "Contact", title: "Let's talk",
        sub: "The easiest way to reach me is Telegram. For study or work questions, use my university email.",
        privacyTitle: "Privacy",
        privacy: "This site shows only what I chose to publish: no phone number, home address, grades or documents. No cookies, trackers or analytics. Your language choice is stored only in your browser. Company logos load from Google's favicon service, the GitHub card from the public GitHub API, and the Garmi demo from its own site."
      },
      footer: { made: "Designed and vibe-coded by Radmir, 2026." }
    },

    /* ============================== RUSSIAN ============================== */
    ru: {
      langName: "Русский",
      meta: {
        title: "Радмир Асимжанов · студент КБТУ, Информационные системы",
        description: "Личный сайт Радмира Асимжанова, студента третьего курса КБТУ по направлению «Информационные системы», который делает веб-продукты и ИИ-агентов."
      },
      ui: {
        theme: "Тема", themes: { system: "Как в системе", light: "Светлая", dark: "Тёмная" },
        skip: "Перейти к содержимому", menu: "Меню", close: "Закрыть", language: "Язык",
        code: "Код", live: "Сайт", top: "Наверх", scroll: "Листайте",
        play: "Смотреть", back: "Назад", soon: "Видео скоро будет",
        status: "Открыт к стажировкам", seeWork: "Мои проекты", write: "Написать",
        caught: "Ладно, ладно. Жми", local: "Время в Алматы"
      },
      nav: { about: "Обо мне", education: "Образование", projects: "Проекты",
             studies: "Учёба", life: "Жизнь", contact: "Контакты" },
      hero: {
        lead: "Делаю", rotate: ["веб-продукты", "ИИ-агентов", "интерфейсы, которые нравятся", "инструменты для команд"],
        eyebrow: "КБТУ · Информационные системы · 3 курс",
        first: "Радмир", last: "Асимжанов",
        sub: "Делаю веб-продукты, которыми приятно пользоваться, а в последнее время ещё и ИИ-агентов, которые выполняют реальную работу."
      },
      statement: "Я студент третьего курса КБТУ по направлению «Информационные системы». Люблю доводить идею от наброска до приложения, которое можно поставить на телефон. В основном фронтенд, всё больше ИИ и всегда внимание к деталям.",
      facts: [
        { n: 3, s: "", label: "курс в КБТУ" },
        { n: 10, s: "+", label: "публичных репозиториев" },
        { n: 15, s: "", label: "проектов на этой странице" },
        { n: 1, s: "", label: "расширение в магазине Edge" }
      ],
      term: {
        title: "radmir@kbtu: ~", hint: "переключайте вкладки",
        tabs: {
          whoami: ["имя      Радмир Асимжанов", "учёба    КБТУ · Информационные системы · 3 курс", "город    Алматы, Казахстан", "фокус    фронтенд + ИИ-агенты", "статус   открыт к стажировкам ●"],
          stack: ["frontend  React · Angular · TypeScript · HTML/CSS", "backend   Django · DRF · Node.js · SQLite", "ai        OpenRouter · LLM-агенты · RAG · MCP", "tools     Git · Figma · Bolt · Claude Code", "video     Premiere Pro · After Effects · DaVinci"],
          projects: ["ReqCheck     хакатон     ии-агент      ✓", "QUAT gym     команда     веб + pwa     ✓", "Garmi        в магазине  расширение    ✓", "OYIN         фриланс     магазин       ✓", "WTab         личный      кино вдвоём   ✓", "+ ещё 10  →  листайте ниже"]
        }
      },
      info: {
        kicker: "В цифрах", shout: ["ПРИДУМАЛ", "СДЕЛАЛ", "ЗАПУСТИЛ"],
        ring: { v: 59, l: "бакалавриата уже позади", sub: "сен 2024 → июн 2028" },
        barsTitle: "Из 15 проектов на этой странице",
        bars: [ { n: 6, l: "работают с ИИ" }, { n: 3, l: "ставятся как приложение (PWA)" }, { n: 3, l: "сделаны в команде" }, { n: 2, l: "расширения для браузера" } ]
      },
      education: {
        kicker: "Образование", title: "Где я учусь",
        items: [
          { period: "2024 – сейчас", title: "Казахстанско-Британский технический университет (КБТУ)",
            place: "Алматы · бакалавриат", major: "Специальность: Информационные системы",
            text: "Третий курс. Программная инженерия, веб-разработка, сети, информационные системы и UX. Ожидаемый выпуск: 2028." },
          { period: "До 2024", title: "[Название школы: добавить]",
            place: "[Город]", major: "Средняя школа",
            text: "[Короткая строка о школе: профиль, олимпиады или что-то стоящее упоминания.]" }
        ],
        langsTitle: "Языки",
        langs: [
          { name: "Русский", level: "Родной", v: 100 },
          { name: "Английский", level: "B2", v: 72 },
          { name: "Казахский", level: "B1", v: 55 }
        ]
      },
      projects: {
        kicker: "Избранное", title: "Что я сделал",
        sub: "Наведите на карточку (или нажмите «Смотреть»), чтобы запустить короткое демо. Стрелки ведут на сайт или код.",
        items: {
          reqcheck: { tag: "Хакатон · ИИ-агент", title: "ИИ-аналитик для документов с требованиями",
            text: "Сделан для BCC-HUB × MNU Agent Challenge 2026 командой из КБТУ. Агент разбивает документ на отдельные требования, проверяет их по ISO/IEC/IEEE 29148 и IEEE 830, находит противоречия и пробелы, задаёт автору закрытые вопросы и пишет отчёт." },
          quat: { tag: "Командный проект · Веб-приложение", title: "Запись в зал с QR-пропуском и ИИ-тренером",
            text: "Команда из пяти человек. Запись без овербукинга, лист ожидания, QR-пропуск, который меняется каждые 30 секунд, и ИИ-тренер. На мне был фронтенд: весь дизайн и все страницы. Покрыт 92 автотестами." },
          garmi: { tag: "Расширение · Edge Add-ons", title: "ИИ-ассистент рядом с каждой страницей",
            text: "Прошёл модерацию Microsoft и опубликован в Edge Add-ons. Чат в боковой панели, плавающем окне или вкладке и быстрые действия над выделенным текстом. Сотни моделей через OpenRouter." },
          oin: { tag: "Фриланс · Онлайн-магазин", title: "Футбольный магазин для друга",
            text: "Интернет-магазин футбольного магазина друга OYIN в Алматы: формы клубов, бутсы, мячи и экипировка, поиск по клубу и размеру, корзина, оплата через Kaspi и доставка курьером. Дизайн и разработка целиком мои." },
          shtab: { tag: "Личный проект", title: "Кино, сериалы и аниме с друзьями, синхронно",
            text: "Каталог фильмов, сериалов, аниме и дорам на TMDB с комнатами для совместного просмотра: пауза, перемотка и серия совпадают у всех. Дизайном здесь горжусь больше всего." },
          ailong: { tag: "Клиентский проект · Логистика", title: "Полноценная веб-платформа для карго-компании",
            text: "Веб-приложение для карго-сети Ailong, Китай → Казахстан: регистрация клиента и личный ID для посылок, отслеживание и панель работника для склада. В первую очередь для телефона." },
          cyberlingo: { tag: "Учебный тренажёр · PWA", title: "Тренажёр по кибербезопасности в духе Duolingo",
            text: "Тренажёр по курсу Cisco Cybersecurity Essentials: карта модулей, островки теории и зубрёжка каждого термина. Работает офлайн, а скрипт превращает выгрузку курса в контент." },
          n0ne: { tag: "Командный проект · Full stack", title: "Одно рабочее пространство для разных ИИ-моделей",
            text: "Команда из трёх человек. Чат с несколькими моделями через OpenRouter, история и рабочие пространства, вход по JWT и REST API между Angular и Django." },
          ownfood: { tag: "Личный проект · ИИ", title: "Калории по фото еды",
            text: "Фотографируешь блюдо, и ИИ через OpenRouter API оценивает калорийность, так что учёт питания занимает секунды вместо ручного ввода." }
        },
        moreTitle: "Ещё сделал",
        more: {
          ownfood: { name: "OwnFood", text: "Трекер калорий: фотографируешь блюдо, и ИИ через OpenRouter оценивает калорийность." },
          finance: { name: "Финансы", text: "Шорткат на iPhone, который записывает каждую оплату Apple Pay, и страница статистики с ИИ-советами на устройстве." },
          wwchat: { name: "WWchat", text: "Расширение с ИИ-чатом, которое работает с OpenRouter и локальными моделями через Ollama." },
          tanda: { name: "Tanda", text: "Приложение заказов для B2B-кейтеринга: меню на неделю, два режима заказа, PWA, три языка. В работе." },
          raxat: { name: "Raxat Menu", text: "Telegram Mini App с меню и онлайн-заказами для кафе." },
          catalog: { name: "Каталог поставщиков", text: "Парсер и сайт в стиле маркетплейса, который собирает ассортимент поставщиков в один каталог с поиском." },
          sidepanel: { name: "Sidepanel Apps", text: "Расширение, которое открывает любой сайт в мобильном виде в боковой панели браузера." },
          netstudy: { name: "NetStudy Hub", text: "Учебный хаб по курсу «Компьютерные сети» с конспектами и практикой." }
        }
      },
      achievements: {
        kicker: "Достижения", title: "Чем я горжусь",
        items: [
          { k: "2026", title: "BCC-HUB × MNU Agent Challenge", text: "Участвовал с командой КБТУ и сделал ReqCheck, ИИ-агента для проверки требований." },
          { k: "Edge", title: "Garmi в магазине", text: "Моё расширение прошло модерацию Microsoft и доступно в Microsoft Edge Add-ons." },
          { k: "OYIN", title: "Первый реальный заказ", text: "Сделал и запустил сайт онлайн-магазина для бренда друга." },
          { k: "B2B", title: "Платформа для настоящей карго-компании", text: "Сделал Ailong, веб-платформу для карго-сети Китай → Казахстан: клиенты, ID посылок и панель склада." }
        ]
      },
      studies: {
        kicker: "Учёба", title: "Курсы и навыки",
        sub: "Часть курсов и то, чем я в них действительно занимался.",
        items: [
          { code: "WEB", name: "Веб-разработка", text: "HTML, CSS, JavaScript, Angular и Django REST. Финальный проект: ИИ-пространство n0ne." },
          { code: "OOP", name: "ООП (Java)", text: "Классы, наследование, интерфейсы и паттерны. Командный консольный проект UniSpace." },
          { code: "NET", name: "Компьютерные сети", text: "Программа Cisco: VLSM и IPv6, VLAN, router-on-a-stick, NAT, статическая маршрутизация и OSPF в Packet Tracer." },
          { code: "UX", name: "Ethical UX Design", text: "Аудиты доступности, поведенческий дизайн, контент-стратегия и защита данных." },
          { code: "BIS", name: "Бизнес-информационные системы", text: "Требования, роли и данные в реальной системе. Командный проект: QUAT gym." },
          { code: "EC", name: "Электронная коммерция", text: "Цифровые бизнес-модели и переход в онлайн на примере кейса, который мы защищали командой." },
          { code: "SEC", name: "Cybersecurity Essentials", text: "Курс Cisco NetAcad об угрозах и защите. Превратил его в тренажёр Cyberlingo." },
          { code: "ENG", name: "Developing Soft Skills in English", text: "Командная работа, презентации и профессиональное общение на английском." },
          { code: "SE", name: "Программная инженерия (сейчас)", text: "Требования, проектирование, тестирование и разработка с ИИ: агенты, RAG, MCP. Этот сайт часть курса." },
          { code: "ML", name: "Введение в машинное обучение (сейчас)", text: "Элективный курс об основных моделях машинного обучения и их оценке." }
        ]
      },
      life: {
        kicker: "Кроме кода", title: "Хобби и активности",
        items: [
          { t: "Машины и детейлинг", d: "Люблю машины и детейлинг и всё время думаю, как автоматизировать этот бизнес: запись, напоминания, отчёты «до и после»." },
          { t: "Монтаж", d: "Учусь в Premiere Pro, After Effects и DaVinci Resolve. Хочу заниматься этим всерьёз." },
          { t: "Зал", d: "Регулярные тренировки. Та же дисциплина помогает доводить длинные проекты." },
          { t: "Игры", d: "CS2 и гонки с открытым миром." },
          { t: "Аниме", d: "Давний фанат, с этого и начался проект WTab." },
          { t: "Автоматизация", d: "Шорткаты iOS для повседневных дел и «второй мозг» в Obsidian для учёбы." }
        ],
        extraTitle: "Внеучебная деятельность",
        extra: [
          "Участие в хакатонах, в том числе BCC-HUB × MNU Agent Challenge 2026",
          "Фриланс: сайт онлайн-магазина для бренда друга OYIN",
          "Самообучение: курс по ООП на Udemy и курс по Java-разработке от Алишера, под который я собрал свой учебный интерфейс",
          "Учебные тренажёры для однокурсников: квизы по сетям, ООП и казахскому"
        ]
      },
      future: {
        kicker: "Дальше", title: "Куда я иду",
        steps: [
          { k: "Сейчас", t: "Стажировка", d: "Ищу команду, где смогу выпускать настоящие фичи во фронтенде или ИИ-агентах." },
          { k: "2028", t: "Выпуск из КБТУ", d: "Бакалавр по направлению «Информационные системы»." },
          { k: "Затем", t: "Работа по профессии", d: "Продуктовый инженер: сильный фронтенд и ИИ там, где он правда помогает." },
          { k: "Потом", t: "Свои продукты", d: "Собственный цифровой бизнес." }
        ],
        teamsTitle: "Команды, в которые хочу попасть",
        notebook: ["КБТУ · Информационные системы", "Бакалавриат", "Выпуск: июнь 2028"],
        diploma: { org: "КБТУ", deg: "Бакалавр · Информационные системы", year: "Выпуск 2028" },
        job: { role: "Продуктовый инженер", stack: "frontend · ИИ-агенты", status: "в работе" },
        tg: { name: "Assimzhanov Labs", sub: "48,3 тыс. подписчиков", m1: "Сегодня запустили наш первый продукт. 10 000 пользователей за первые сутки.", m2: "Спасибо всем, кто верил в него с первого дня.", photo: "Здесь будет фото", views: "126 тыс.", time: "21:04", comment: "Оставить комментарий" }
      },
      stackUI: { title: "Технический стек", groups: { lang: "Языки", fw: "Фреймворки", tools: "Инструменты" } },
      gh: { title: "GitHub", repos: "репозиториев", followers: "подписчиков", recent: "Недавно обновлённые", open: "Открыть профиль", langs: "Языки в моих репозиториях", offline: "Живые данные подгружаются на опубликованном сайте." },
      contact: {
        kicker: "Контакты", title: "Давайте общаться",
        sub: "Быстрее всего со мной связаться в Telegram. По учёбе и работе пишите на университетскую почту.",
        privacyTitle: "Конфиденциальность",
        privacy: "На сайте только то, что я сам решил опубликовать: без номера телефона, домашнего адреса, оценок и документов. Никаких cookie, трекеров и аналитики. Выбранный язык хранится только в вашем браузере. Логотипы компаний загружаются через сервис иконок Google, карточка GitHub через открытый GitHub API, а демо Garmi с его собственного сайта."
      },
      footer: { made: "Дизайн и вайб-кодинг: Радмир, 2026." }
    },

    /* ============================== KAZAKH ============================== */
    kk: {
      langName: "Қазақша",
      meta: {
        title: "Радмир Асимжанов · ҚБТУ студенті, Ақпараттық жүйелер",
        description: "ҚБТУ-дың «Ақпараттық жүйелер» мамандығының үшінші курс студенті Радмир Асимжановтың жеке сайты. Веб-өнімдер мен ЖИ-агенттер жасайды."
      },
      ui: {
        theme: "Тақырып", themes: { system: "Жүйедегідей", light: "Жарық", dark: "Қараңғы" },
        skip: "Мазмұнға өту", menu: "Мәзір", close: "Жабу", language: "Тіл",
        code: "Код", live: "Сайт", top: "Жоғарыға", scroll: "Төмен айналдырыңыз",
        play: "Көру", back: "Артқа", soon: "Бейне жақында қосылады",
        status: "Тағылымдамаға ашықпын", seeWork: "Жобаларым", write: "Жазу",
        caught: "Жарайды, жарайды. Бас", local: "Алматы уақыты"
      },
      nav: { about: "Мен туралы", education: "Білім", projects: "Жобалар",
             studies: "Оқу", life: "Өмір", contact: "Байланыс" },
      hero: {
        lead: "Жасаймын:", rotate: ["веб-өнімдер", "ЖИ-агенттер", "ұнайтын интерфейстер", "командаларға құралдар"],
        eyebrow: "ҚБТУ · Ақпараттық жүйелер · 3-курс",
        first: "Радмир", last: "Асимжанов",
        sub: "Қолдануға ыңғайлы веб-өнімдер жасаймын, соңғы кезде нақты жұмыс атқаратын ЖИ-агенттерді де."
      },
      statement: "Мен ҚБТУ-дың «Ақпараттық жүйелер» мамандығының үшінші курс студентімін. Идеяны алғашқы эскизден телефонға орнатуға болатын қосымшаға дейін жеткізгенді ұнатамын. Негізінен фронтенд, барған сайын көбірек ЖИ және әрдайым ұсақ-түйекке назар.",
      facts: [
        { n: 3, s: "", label: "ҚБТУ-дағы курс" },
        { n: 10, s: "+", label: "ашық репозиторий" },
        { n: 15, s: "", label: "осы беттегі жоба" },
        { n: 1, s: "", label: "Edge дүкеніндегі кеңейтім" }
      ],
      term: {
        title: "radmir@kbtu: ~", hint: "қойындыларды ауыстырыңыз",
        tabs: {
          whoami: ["аты      Радмир Асимжанов", "оқу      ҚБТУ · Ақпараттық жүйелер · 3-курс", "қала     Алматы, Қазақстан", "фокус    фронтенд + ЖИ-агенттер", "күйі     тағылымдамаға ашық ●"],
          stack: ["frontend  React · Angular · TypeScript · HTML/CSS", "backend   Django · DRF · Node.js · SQLite", "ai        OpenRouter · LLM-агенттер · RAG · MCP", "tools     Git · Figma · Bolt · Claude Code", "video     Premiere Pro · After Effects · DaVinci"],
          projects: ["ReqCheck     хакатон     ЖИ-агент      ✓", "QUAT gym     команда     веб + pwa     ✓", "Garmi        дүкенде     кеңейтім      ✓", "OYIN         фриланс     дүкен         ✓", "WTab         жеке        бірге көру    ✓", "+ тағы 10  →  төмен айналдырыңыз"]
        }
      },
      info: {
        kicker: "Сандармен", shout: ["ОЙЛАДЫМ", "ЖАСАДЫМ", "ІСКЕ ҚОСТЫМ"],
        ring: { v: 59, l: "бакалавриаттың артта қалған бөлігі", sub: "қыр 2024 → мау 2028" },
        barsTitle: "Осы беттегі 15 жобаның ішінде",
        bars: [ { n: 6, l: "ЖИ-мен жұмыс істейді" }, { n: 3, l: "қосымша ретінде орнатылады (PWA)" }, { n: 3, l: "командамен жасалған" }, { n: 2, l: "браузер кеңейтімі" } ]
      },
      education: {
        kicker: "Білім", title: "Қайда оқимын",
        items: [
          { period: "2024 – қазір", title: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
            place: "Алматы · бакалавриат", major: "Мамандық: Ақпараттық жүйелер",
            text: "Үшінші курс. Бағдарламалық инженерия, веб-әзірлеу, желілер, ақпараттық жүйелер және UX. Күтілетін бітіру жылы: 2028." },
          { period: "2024 жылға дейін", title: "[Мектеп атауы: қосу керек]",
            place: "[Қала]", major: "Орта мектеп",
            text: "[Мектеп туралы қысқа жол: бейіні, олимпиадалар немесе айтуға тұрарлық нәрсе.]" }
        ],
        langsTitle: "Тілдер",
        langs: [
          { name: "Орыс тілі", level: "Ана тілі", v: 100 },
          { name: "Ағылшын тілі", level: "B2", v: 72 },
          { name: "Қазақ тілі", level: "B1", v: 55 }
        ]
      },
      projects: {
        kicker: "Таңдаулы жұмыстар", title: "Мен жасаған дүниелер",
        sub: "Қысқа демоны қосу үшін карточканың үстіне апарыңыз (немесе «Көру» батырмасын басыңыз). Көрсеткілер сайтқа немесе кодқа апарады.",
        items: {
          reqcheck: { tag: "Хакатон · ЖИ-агент", title: "Талаптар құжатына арналған ЖИ-талдаушы",
            text: "BCC-HUB × MNU Agent Challenge 2026 үшін ҚБТУ командасымен жасалды. Агент құжатты жеке талаптарға бөледі, оларды ISO/IEC/IEEE 29148 және IEEE 830 бойынша тексереді, қайшылықтар мен олқылықтарды табады, авторға жабық сұрақтар қойып, есеп жазады." },
          quat: { tag: "Командалық жоба · Веб-қосымша", title: "QR-рұқсатнамасы мен ЖИ-жаттықтырушысы бар спортзалға жазылу",
            text: "Бес адамдық команда. Артық жазылусыз тіркелу, күту тізімі, әр 30 секунд сайын өзгеретін QR-рұқсатнама және ЖИ-жаттықтырушы. Фронтенд менің жауапкершілігімде болды: бүкіл дизайн және барлық беттер. 92 автотестпен тексерілген." },
          garmi: { tag: "Кеңейтім · Edge Add-ons", title: "Әр беттің жанындағы ЖИ-көмекші",
            text: "Microsoft модерациясынан өтіп, Edge Add-ons-та жарияланды. Бүйірлік панельде, қалқымалы терезеде немесе қойындыда чат және белгіленген мәтінге жылдам әрекеттер. OpenRouter арқылы жүздеген модель." },
          oin: { tag: "Фриланс · Онлайн-дүкен", title: "Досыма арналған футбол дүкені",
            text: "Досымның Алматыдағы OYIN футбол дүкеніне арналған интернет-дүкен: клуб формалары, бутсылар, доптар мен жабдықтар, клуб пен өлшем бойынша іздеу, себет, Kaspi арқылы төлем және курьерлік жеткізу. Дизайны мен әзірлеуі толығымен менікі." },
          shtab: { tag: "Жеке жоба", title: "Кино, сериал және анимені достармен синхронды көру",
            text: "TMDB негізіндегі фильмдер, сериалдар, аниме және дорамалар каталогы, бірге көруге арналған бөлмелер: кідірту, айналдыру және серия барлығында бірдей. Мұнда дизайнын бәрінен де жоғары бағалаймын." },
          ailong: { tag: "Клиенттік жоба · Логистика", title: "Карго компаниясына арналған толыққанды веб-платформа",
            text: "Ailong карго желісіне арналған веб-қосымша, Қытай → Қазақстан: клиентті тіркеу және сәлемдемеге жеке ID, бақылау және қойма қызметкерлеріне арналған панель. Ең алдымен телефонға арналған." },
          cyberlingo: { tag: "Оқу құралы · PWA", title: "Duolingo стиліндегі киберқауіпсіздік жаттықтырғышы",
            text: "Cisco Cybersecurity Essentials курсы бойынша жаттықтырғыш: модульдер картасы, теория аралдары және әр терминді бекіту. Офлайн жұмыс істейді, ал скрипт курс экспортын мазмұнға айналдырады." },
          n0ne: { tag: "Командалық жоба · Full stack", title: "Түрлі ЖИ-модельдерге арналған бір жұмыс кеңістігі",
            text: "Үш адамдық команда. OpenRouter арқылы бірнеше модельмен чат, тарих пен жұмыс кеңістіктері, JWT арқылы кіру және Angular мен Django арасындағы REST API." },
          ownfood: { tag: "Жеке жоба · ЖИ", title: "Тамақтың фотосы бойынша калория",
            text: "Тағамды суретке түсіресіз, ал ЖИ OpenRouter API арқылы оның калориясын бағалайды, сондықтан тамақты есепке алу қолмен енгізудің орнына бірнеше секунд алады." }
        },
        moreTitle: "Тағы жасағаным",
        more: {
          ownfood: { name: "OwnFood", text: "Калория трекері: тағамды суретке түсіресіз, ал ЖИ OpenRouter арқылы калориясын бағалайды." },
          finance: { name: "Қаржы", text: "Әр Apple Pay төлемін жазып алатын iPhone шорткаты және құрылғыдағы ЖИ кеңестері бар статистика беті." },
          wwchat: { name: "WWchat", text: "OpenRouter және Ollama арқылы жергілікті модельдермен жұмыс істейтін ЖИ-чаты бар кеңейтім." },
          tanda: { name: "Tanda", text: "B2B кейтеринг компаниясына арналған тапсырыс қосымшасы: апталық мәзір, екі тапсырыс режимі, PWA, үш тіл. Әзірленуде." },
          raxat: { name: "Raxat Menu", text: "Кафеге арналған мәзір мен онлайн тапсырысы бар Telegram Mini App." },
          catalog: { name: "Жеткізушілер каталогы", text: "Жеткізушілердің ассортиментін іздеуі бар бір каталогқа жинайтын парсер және маркетплейс стиліндегі сайт." },
          sidepanel: { name: "Sidepanel Apps", text: "Кез келген сайтты браузердің бүйірлік панелінде мобильді түрде ашатын кеңейтім." },
          netstudy: { name: "NetStudy Hub", text: "«Компьютерлік желілер» курсы бойынша конспектілер мен практикасы бар оқу хабы." }
        }
      },
      achievements: {
        kicker: "Жетістіктер", title: "Мақтан тұтатын сәттерім",
        items: [
          { k: "2026", title: "BCC-HUB × MNU Agent Challenge", text: "ҚБТУ командасымен қатысып, талаптарды тексеретін ReqCheck ЖИ-агентін жасадым." },
          { k: "Edge", title: "Garmi дүкенде", text: "Менің кеңейтімім Microsoft модерациясынан өтіп, Microsoft Edge Add-ons-та қолжетімді." },
          { k: "OYIN", title: "Алғашқы нақты тапсырыс", text: "Досымның брендіне онлайн-дүкен сайтын жасап, іске қостым." },
          { k: "B2B", title: "Нақты карго компаниясына платформа", text: "Ailong веб-платформасын жасадым, Қытай → Қазақстан карго желісі: клиенттер, сәлемдеме ID-і және қойма панелі." }
        ]
      },
      studies: {
        kicker: "Оқу", title: "Курстар мен дағдылар",
        sub: "Курстардың бір бөлігі және оларда нақты не істегенім.",
        items: [
          { code: "WEB", name: "Веб-әзірлеу", text: "HTML, CSS, JavaScript, Angular және Django REST. Қорытынды жоба: n0ne ЖИ-кеңістігі." },
          { code: "OOP", name: "ОБП (Java)", text: "Кластар, мұрагерлік, интерфейстер және үлгілер. UniSpace командалық консольдық жобасы." },
          { code: "NET", name: "Компьютерлік желілер", text: "Cisco бағдарламасы: VLSM және IPv6, VLAN, router-on-a-stick, NAT, статикалық маршруттау және Packet Tracer-дегі OSPF." },
          { code: "UX", name: "Ethical UX Design", text: "Қолжетімділік аудиті, мінез-құлық дизайны, контент-стратегия және деректерді қорғау." },
          { code: "BIS", name: "Бизнес-ақпараттық жүйелер", text: "Нақты жүйедегі талаптар, рөлдер және деректер. Командалық жоба: QUAT gym." },
          { code: "EC", name: "Электрондық коммерция", text: "Цифрлық бизнес-модельдер және онлайнға көшу, команда болып қорғаған кейс мысалында." },
          { code: "SEC", name: "Cybersecurity Essentials", text: "Қауіптер мен қорғаныс туралы Cisco NetAcad курсы. Оны Cyberlingo жаттықтырғышына айналдырдым." },
          { code: "ENG", name: "Developing Soft Skills in English", text: "Ағылшын тілінде командалық жұмыс, презентациялар және кәсіби қарым-қатынас." },
          { code: "SE", name: "Бағдарламалық инженерия (қазір)", text: "Талаптар, жобалау, тестілеу және ЖИ көмегімен әзірлеу: агенттер, RAG, MCP. Бұл сайт осы курстың бөлігі." },
          { code: "ML", name: "Машиналық оқытуға кіріспе (қазір)", text: "Машиналық оқытудың негізгі модельдері және оларды бағалау туралы элективті курс." }
        ]
      },
      life: {
        kicker: "Кодтан тыс", title: "Хоббилер мен белсенділік",
        items: [
          { t: "Көліктер және детейлинг", d: "Көліктер мен детейлингті жақсы көремін және осы бизнесті қалай автоматтандыруға болатынын ойлаймын: жазылу, еске салу, «дейін және кейін» есептері." },
          { t: "Монтаж", d: "Premiere Pro, After Effects және DaVinci Resolve бағдарламаларын үйреніп жүрмін. Мұнымен шындап айналысқым келеді." },
          { t: "Спортзал", d: "Тұрақты жаттығулар. Дәл сол тәртіп ұзақ жобаларды аяқтауға көмектеседі." },
          { t: "Ойындар", d: "CS2 және ашық әлемдегі жарыс ойындары." },
          { t: "Аниме", d: "Ежелгі жанкүйермін, WTab жобасы да осыдан басталды." },
          { t: "Автоматтандыру", d: "Күнделікті істерге арналған iOS шорткаттары және оқуға арналған Obsidian «екінші миы»." }
        ],
        extraTitle: "Сабақтан тыс іс-шаралар",
        extra: [
          "Хакатондарға қатысу, соның ішінде BCC-HUB × MNU Agent Challenge 2026",
          "Фриланс: досымның OYIN брендіне онлайн-дүкен сайты",
          "Өздігінен оқу: Udemy-дегі ОБП курсы және Алишердің Java-әзірлеу курсы, ол үшін өзіме жеке оқу интерфейсін жасадым",
          "Курстастарыма арналған оқу құралдары: желілер, ОБП және қазақ тілі бойынша квиздер"
        ]
      },
      future: {
        kicker: "Алда", title: "Қайда бет алдым",
        steps: [
          { k: "Қазір", t: "Тағылымдама", d: "Фронтендте немесе ЖИ-агенттерде нақты функциялар шығаратын команда іздеймін." },
          { k: "2028", t: "ҚБТУ-ды бітіру", d: "«Ақпараттық жүйелер» бакалавры." },
          { k: "Содан кейін", t: "Мамандық бойынша жұмыс", d: "Өнім инженері: мықты фронтенд және шынымен көмектесетін жерде ЖИ." },
          { k: "Кейін", t: "Өз өнімдерім", d: "Өз цифрлық бизнесім." }
        ],
        teamsTitle: "Қосылғым келетін командалар",
        notebook: ["ҚБТУ · Ақпараттық жүйелер", "Бакалавриат", "Бітіру: 2028 маусым"],
        diploma: { org: "ҚБТУ", deg: "Бакалавр · Ақпараттық жүйелер", year: "2028 түлегі" },
        job: { role: "Өнім инженері", stack: "frontend · ЖИ-агенттер", status: "жұмыста" },
        tg: { name: "Assimzhanov Labs", sub: "48,3 мың жазылушы", m1: "Бүгін алғашқы өнімімізді іске қостық. Алғашқы тәулікте 10 000 қолданушы.", m2: "Бірінші күннен сенгендердің барлығына рақмет.", photo: "Мұнда фото болады", views: "126 мың", time: "21:04", comment: "Пікір қалдыру" }
      },
      stackUI: { title: "Техникалық стек", groups: { lang: "Тілдер", fw: "Фреймворктер", tools: "Құралдар" } },
      gh: { title: "GitHub", repos: "репозиторий", followers: "жазылушы", recent: "Жақында жаңартылған", open: "Профильді ашу", langs: "Репозиторийлердегі тілдер", offline: "Нақты деректер жарияланған сайтта жүктеледі." },
      contact: {
        kicker: "Байланыс", title: "Хабарласайық",
        sub: "Маған ең жылдам Telegram арқылы жазуға болады. Оқу мен жұмыс сұрақтары бойынша университет поштасына жазыңыз.",
        privacyTitle: "Құпиялық",
        privacy: "Сайтта тек мен өзім жариялауды шешкен ақпарат бар: телефон нөмірі, үй мекенжайы, бағалар және құжаттар жоқ. Cookie, трекер немесе аналитика қолданылмайды. Таңдалған тіл тек сіздің браузеріңізде сақталады. Компания логотиптері Google белгішелер сервисі арқылы, GitHub карточкасы ашық GitHub API арқылы, ал Garmi демосы өз сайтынан жүктеледі."
      },
      footer: { made: "Дизайн және вайб-кодинг: Радмир, 2026." }
    }
  }
};
