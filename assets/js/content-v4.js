/* v2 content: patches window.SITE from content.js. Edit v2 text here. */
(function () {
  var S = window.SITE;
  function merge(a, b) {
    Object.keys(b).forEach(function (k) {
      var v = b[k];
      if (v && typeof v === "object" && !Array.isArray(v) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) merge(a[k], v);
      else a[k] = v;
    });
    return a;
  }

  /* Music player: put the track at assets/audio/track.mp3 and set src.
     lyrics: optional [[seconds, "line"], ...] for synced lines. */
  S.music = { src: null, cover: null, title: "Track title", artist: "Artist", lyrics: null };

  S.emoji = {
    fire: "assets/img/emoji/1f525.png", heart: "assets/img/emoji/2764-fe0f.png", clap: "assets/img/emoji/1f44f.png",
    rocket: "assets/img/emoji/1f680.png", mind: "assets/img/emoji/1f92f.png", salute: "assets/img/emoji/1fae1.png",
    love: "assets/img/emoji/1f60d.png", like: "assets/img/emoji/1f44d.png", trophy: "assets/img/emoji/1f3c6.png",
    eye: "assets/img/emoji/1f441-fe0f.png"
  };
  S.reactions = [["fire", 412300], ["heart", 298100], ["clap", 187400], ["rocket", 96200], ["mind", 54800], ["salute", 41200], ["love", 23900]];

  merge(S.i18n.en, {
    ui: { caught: "Okay. Click me.", status: "Open to internships" },
    nav: { studies: "Skills", life: "Hobbies" },
    hero: { city: "Almaty, Kazakhstan", focus: "Frontend + AI agents" },
    education: {
      title: "Where I study",
      progress: { title: "Bachelor's journey", now: "Year 3 of 4", years: ["2024", "2025", "2026", "2027", "2028"], start: "Sep 2024", end: "Jun 2028", done: "done" },
      chips: ["Software engineering", "Web development", "Networks", "Information systems", "UX"]
    },
    projects: {
      moreTitle: "Other builds",
      more: {
        ownfood: { name: "OwnFood", text: "Calorie tracker: snap a photo of a meal and AI estimates the calories." },
        finance: { name: "Ledger", text: "An iPhone shortcut that logs every Apple Pay payment, plus a stats page with on-device AI tips." },
        tanda: { name: "Tanda", text: "Ordering app for B2B catering: weekly menu, two ordering modes, PWA, three languages. In progress." },
        raxat: { name: "Raxat Menu", text: "Telegram Mini App with a menu and online orders for a cafe." },
        catalog: { name: "SupplyHub", text: "A parser and marketplace-style site that gathers supplier catalogs into one searchable storefront." },
        sidepanel: { name: "Sidepanel Apps", text: "Extension that opens any site in its mobile layout inside the browser side panel." },
        netstudy: { name: "NetStudy Hub", text: "A study hub for computer networks with notes and practice." }
      }
    },
    achievements: {
      kicker: "Achievements", title: "What I'm proud of",
      items: [
        { k: "2026", tag: "Hackathon", title: "BCC-HUB × MNU Agent Challenge", text: "Built ReqCheck with a KBTU team: an AI agent that reviews software requirements against ISO 29148." },
        { k: "Edge", tag: "Published", title: "Garmi in the store", text: "My extension passed Microsoft review and is live in Edge Add-ons." },
        { k: "OYIN", tag: "First client", title: "A real order", text: "Designed and launched an online store for a friend's brand." },
        { k: "B2B", tag: "Logistics", title: "A platform for a real cargo company", text: "Ailong: clients, parcel IDs and a warehouse panel for the China → Kazakhstan route." }
      ]
    },
    studies: {
      kicker: "Skills", title: "Skills and capabilities",
      sub: "What I can actually do with my hands.",
      items: [
        { code: "WEB", name: "Web development", text: "HTML, CSS, JavaScript, Angular and Django REST: from layout to API." },
        { code: "OOP", name: "OOP and Java", text: "Classes, interfaces, patterns and clean structure in Java." },
        { code: "NET", name: "Computer networks", text: "VLSM, IPv6, VLAN, NAT, static routing and OSPF." },
        { code: "UX", name: "Ethical UX Design", text: "Accessibility, behavioural design, content strategy and privacy." },
        { code: "BIS", name: "Business information systems", text: "Requirements, roles and data in real business systems." },
        { code: "EC", name: "E-commerce", text: "Digital business models, online sales and payments." },
        { code: "SEC", name: "Cybersecurity", text: "Threats, network and data protection, everyday security hygiene." },
        { code: "ENG", name: "English at work", text: "Presentations, teamwork and professional writing in English." },
        { code: "AI", name: "Software engineering with AI", text: "Requirements, design, testing and building with AI: agents, RAG, MCP." },
        { code: "ML", name: "Machine learning", text: "Core machine learning models and how to evaluate them." }
      ]
    },
    life: {
      kicker: "Beyond code", title: "What I love",
      items: [
        { id: "car", t: "Cars and motorsport", d: "The 911 GT3 RS is my ideal car. Formula 1, Charles Leclerc and a lot of time thinking about detailing.", chips: ["911 GT3 RS", "F1", "Leclerc #16"] },
        { id: "music", t: "Music", d: "Always on. Press play." },
        { id: "game", t: "Games", d: "CS2, open-world racing and anything with a crosshair.", hint: "Hover to play. Click to shoot.", hintTouch: "Tap to play. Tap to shoot.", score: "Score" },
        { id: "edit", t: "Video editing", d: "Premiere Pro, After Effects and DaVinci Resolve." },
        { id: "film", t: "Movies and series", d: "Watching with friends. That's how WTab started." }
      ],
      music: { soon: "Audio coming soon", playing: "Now playing" },
      extraTitle: "Outside the classroom",
      extra: [
        "Hackathons, including the BCC-HUB × MNU Agent Challenge 2026",
        "Freelance: an online store for my friend's brand OYIN",
        "Self-study: an OOP course on Udemy and Alisher's Java course, with my own study interface",
        "Study tools for classmates: quizzes on networks, OOP and Kazakh"
      ]
    },
    future: {
      kicker: "Plans", title: "Plans for the future",
      calendar: { month: "June", lines: ["KBTU", "Information Systems", "Bachelor · Graduation"], start: "September" },
      tg: { name: "Radmir Assimzhanov", sub: "12.4M subscribers", m1: "Today our product crossed 100 million users.", m2: "Thank you to everyone who believed in it from day one. This is only the beginning.", photo: "Photo coming soon", views: "8.7M", time: "21:04", comment: "Leave a comment", mute: "Mute", channel: "channel" }
    },
    contact: { title: "Let's talk" },
    footer: { made: "Designed and vibe-coded by Radmir.", copy: "© 2026 Radmir Assimzhanov", links: "Links", nav: "Sections" }
  });

  merge(S.i18n.ru, {
    ui: { caught: "Ладно, жми.", status: "Открыт к стажировкам" },
    nav: { studies: "Навыки", life: "Хобби" },
    hero: { city: "Алматы, Казахстан", focus: "Фронтенд + ИИ-агенты" },
    education: {
      title: "Где я учусь",
      progress: { title: "Путь бакалавриата", now: "3 курс из 4", years: ["2024", "2025", "2026", "2027", "2028"], start: "Сен 2024", end: "Июн 2028", done: "пройдено" },
      chips: ["Программная инженерия", "Веб-разработка", "Сети", "Информационные системы", "UX"]
    },
    projects: {
      moreTitle: "Другие проекты",
      more: {
        ownfood: { name: "OwnFood", text: "Трекер калорий: фотографируешь блюдо, и ИИ оценивает калорийность." },
        finance: { name: "Ledger", text: "Шорткат на iPhone, который записывает каждую оплату Apple Pay, и страница статистики с ИИ-советами." },
        tanda: { name: "Tanda", text: "Приложение заказов для B2B-кейтеринга: меню на неделю, два режима заказа, PWA, три языка. В работе." },
        raxat: { name: "Raxat Menu", text: "Telegram Mini App с меню и онлайн-заказами для кафе." },
        catalog: { name: "SupplyHub", text: "Парсер и витрина в стиле маркетплейса: ассортимент поставщиков в одном каталоге с поиском." },
        sidepanel: { name: "Sidepanel Apps", text: "Расширение, которое открывает любой сайт в мобильном виде в боковой панели браузера." },
        netstudy: { name: "NetStudy Hub", text: "Хаб по компьютерным сетям с конспектами и практикой." }
      }
    },
    achievements: {
      kicker: "Достижения", title: "Чем я горжусь",
      items: [
        { k: "2026", tag: "Хакатон", title: "BCC-HUB × MNU Agent Challenge", text: "С командой КБТУ сделал ReqCheck, ИИ-агента, который проверяет требования по ISO 29148." },
        { k: "Edge", tag: "Публикация", title: "Garmi в магазине", text: "Расширение прошло модерацию Microsoft и доступно в Edge Add-ons." },
        { k: "OYIN", tag: "Первый клиент", title: "Настоящий заказ", text: "Спроектировал и запустил онлайн-магазин для бренда друга." },
        { k: "B2B", tag: "Логистика", title: "Платформа для реальной карго-компании", text: "Ailong: клиенты, ID посылок и панель склада для маршрута Китай → Казахстан." }
      ]
    },
    studies: {
      kicker: "Навыки", title: "Скиллы и возможности",
      sub: "То, что я реально умею делать руками.",
      items: [
        { code: "WEB", name: "Веб-разработка", text: "HTML, CSS, JavaScript, Angular и Django REST: от вёрстки до API." },
        { code: "OOP", name: "ООП и Java", text: "Классы, интерфейсы, паттерны и чистая структура кода на Java." },
        { code: "NET", name: "Компьютерные сети", text: "VLSM, IPv6, VLAN, NAT, статическая маршрутизация и OSPF." },
        { code: "UX", name: "Ethical UX Design", text: "Доступность, поведенческий дизайн, контент-стратегия и приватность." },
        { code: "BIS", name: "Бизнес-информационные системы", text: "Требования, роли и данные в реальных бизнес-системах." },
        { code: "EC", name: "Электронная коммерция", text: "Цифровые бизнес-модели, онлайн-продажи и платежи." },
        { code: "SEC", name: "Кибербезопасность", text: "Угрозы, защита сетей и данных, базовая гигиена безопасности." },
        { code: "ENG", name: "Английский для работы", text: "Презентации, командная работа и деловая переписка на английском." },
        { code: "AI", name: "Разработка с ИИ", text: "Требования, проектирование, тесты и разработка с ИИ: агенты, RAG, MCP." },
        { code: "ML", name: "Машинное обучение", text: "Основные модели машинного обучения и оценка их качества." }
      ]
    },
    life: {
      kicker: "Кроме кода", title: "Что я люблю",
      items: [
        { id: "car", t: "Машины и автоспорт", d: "Porsche 911 GT3 RS как идеал, Формула-1, Шарль Леклер и много мыслей о детейлинге.", chips: ["911 GT3 RS", "F1", "Leclerc #16"] },
        { id: "music", t: "Музыка", d: "Играет всегда. Нажмите play." },
        { id: "game", t: "Игры", d: "CS2, гонки с открытым миром и всё, где есть прицел.", hint: "Наведите, чтобы играть. Клик, чтобы стрелять.", hintTouch: "Тапните, чтобы играть и стрелять.", score: "Счёт" },
        { id: "edit", t: "Монтаж", d: "Premiere Pro, After Effects и DaVinci Resolve." },
        { id: "film", t: "Кино и сериалы", d: "Смотрю с друзьями. Так и появился WTab." }
      ],
      music: { soon: "Аудио скоро добавлю", playing: "Сейчас играет" },
      extraTitle: "Вне учёбы",
      extra: [
        "Хакатоны, в том числе BCC-HUB × MNU Agent Challenge 2026",
        "Фриланс: интернет-магазин для бренда друга OYIN",
        "Самообучение: курс по ООП на Udemy и курс по Java от Алишера, под который я собрал свой интерфейс",
        "Тренажёры для однокурсников: квизы по сетям, ООП и казахскому"
      ]
    },
    future: {
      kicker: "Планы", title: "Планы на будущее",
      calendar: { month: "Июнь", lines: ["КБТУ", "Информационные системы", "Бакалавриат · выпуск"], start: "Сентябрь" },
      tg: { name: "Radmir Assimzhanov", sub: "12,4 млн подписчиков", m1: "Сегодня наш продукт перешагнул отметку в 100 миллионов пользователей.", m2: "Спасибо всем, кто верил в него с первого дня. Это только начало.", photo: "Фото скоро будет", views: "8,7 млн", time: "21:04", comment: "Оставить комментарий", mute: "Выключить звук", channel: "канал" }
    },
    contact: { title: "Давайте общаться" },
    footer: { made: "Дизайн и вайб-кодинг: Радмир.", copy: "© 2026 Радмир Асимжанов", links: "Ссылки", nav: "Разделы" }
  });

  merge(S.i18n.kk, {
    ui: { caught: "Жарайды, бас.", status: "Тағылымдамаға ашықпын" },
    nav: { studies: "Дағдылар", life: "Хобби" },
    hero: { city: "Алматы, Қазақстан", focus: "Фронтенд + ЖИ-агенттер" },
    education: {
      title: "Қайда оқимын",
      progress: { title: "Бакалавриат жолы", now: "4 курстың 3-і", years: ["2024", "2025", "2026", "2027", "2028"], start: "Қыр 2024", end: "Мау 2028", done: "өтілді" },
      chips: ["Бағдарламалық инженерия", "Веб-әзірлеу", "Желілер", "Ақпараттық жүйелер", "UX"]
    },
    projects: {
      moreTitle: "Басқа жобалар",
      more: {
        ownfood: { name: "OwnFood", text: "Калория трекері: тағамды суретке түсіресің, ЖИ калориясын бағалайды." },
        finance: { name: "Ledger", text: "Әр Apple Pay төлемін жазатын iPhone шорткаты және ЖИ кеңестері бар статистика беті." },
        tanda: { name: "Tanda", text: "B2B кейтерингке арналған тапсырыс қосымшасы: апталық мәзір, екі режим, PWA, үш тіл. Әзірленуде." },
        raxat: { name: "Raxat Menu", text: "Кафеге арналған мәзір мен онлайн тапсырыстары бар Telegram Mini App." },
        catalog: { name: "SupplyHub", text: "Жеткізушілердің ассортиментін іздеуі бар бір каталогқа жинайтын парсер мен витрина." },
        sidepanel: { name: "Sidepanel Apps", text: "Кез келген сайтты браузердің бүйір панелінде мобильді түрде ашатын кеңейтім." },
        netstudy: { name: "NetStudy Hub", text: "Конспектілер мен практикасы бар компьютерлік желілер хабы." }
      }
    },
    achievements: {
      kicker: "Жетістіктер", title: "Немен мақтанамын",
      items: [
        { k: "2026", tag: "Хакатон", title: "BCC-HUB × MNU Agent Challenge", text: "ҚБТУ командасымен ReqCheck жасадым: талаптарды ISO 29148 бойынша тексеретін ЖИ-агент." },
        { k: "Edge", tag: "Жарияланым", title: "Garmi дүкенде", text: "Кеңейтім Microsoft модерациясынан өтіп, Edge Add-ons дүкенінде қолжетімді." },
        { k: "OYIN", tag: "Алғашқы клиент", title: "Нақты тапсырыс", text: "Досымның брендіне онлайн-дүкен жобалап, іске қостым." },
        { k: "B2B", tag: "Логистика", title: "Нақты карго-компанияға платформа", text: "Ailong: клиенттер, сәлемдеме ID және Қытай → Қазақстан бағытына қойма панелі." }
      ]
    },
    studies: {
      kicker: "Дағдылар", title: "Дағдылар мен мүмкіндіктер",
      sub: "Қолмен нақты жасай алатыным.",
      items: [
        { code: "WEB", name: "Веб-әзірлеу", text: "HTML, CSS, JavaScript, Angular және Django REST: беттен API-ға дейін." },
        { code: "OOP", name: "ООП және Java", text: "Java тіліндегі кластар, интерфейстер, паттерндер және таза құрылым." },
        { code: "NET", name: "Компьютерлік желілер", text: "VLSM, IPv6, VLAN, NAT, статикалық маршруттау және OSPF." },
        { code: "UX", name: "Ethical UX Design", text: "Қолжетімділік, мінез-құлық дизайны, контент-стратегия және құпиялылық." },
        { code: "BIS", name: "Бизнес-ақпараттық жүйелер", text: "Нақты бизнес-жүйелердегі талаптар, рөлдер және деректер." },
        { code: "EC", name: "Электрондық коммерция", text: "Цифрлық бизнес-модельдер, онлайн сауда және төлемдер." },
        { code: "SEC", name: "Киберқауіпсіздік", text: "Қауіптер, желі мен деректерді қорғау, қауіпсіздік гигиенасы." },
        { code: "ENG", name: "Жұмысқа арналған ағылшын", text: "Ағылшынша презентациялар, командалық жұмыс және іскерлік хат алмасу." },
        { code: "AI", name: "ЖИ-мен әзірлеу", text: "Талаптар, жобалау, тест және ЖИ-мен әзірлеу: агенттер, RAG, MCP." },
        { code: "ML", name: "Машиналық оқыту", text: "Машиналық оқытудың негізгі модельдері және оларды бағалау." }
      ]
    },
    life: {
      kicker: "Кодтан тыс", title: "Не ұнайды",
      items: [
        { id: "car", t: "Көліктер және автоспорт", d: "Porsche 911 GT3 RS мен үшін идеал. Формула-1, Шарль Леклер және детейлинг туралы көп ой.", chips: ["911 GT3 RS", "F1", "Leclerc #16"] },
        { id: "music", t: "Музыка", d: "Әрдайым ойнап тұрады. Play басыңыз." },
        { id: "game", t: "Ойындар", d: "CS2, ашық әлемдегі жарыстар және көздеуіші бар бәрі.", hint: "Ойнау үшін меңзеңіз. Ату үшін басыңыз.", hintTouch: "Ойнау және ату үшін түртіңіз.", score: "Ұпай" },
        { id: "edit", t: "Монтаж", d: "Premiere Pro, After Effects және DaVinci Resolve." },
        { id: "film", t: "Кино және сериалдар", d: "Достарыммен көремін. WTab осылай пайда болды." }
      ],
      music: { soon: "Аудио жақында қосылады", playing: "Қазір ойнап тұр" },
      extraTitle: "Оқудан тыс",
      extra: [
        "Хакатондар, соның ішінде BCC-HUB × MNU Agent Challenge 2026",
        "Фриланс: досымның OYIN брендіне интернет-дүкен",
        "Өздігінен оқу: Udemy-дегі ООП курсы және Алишердің Java курсы, оған өз интерфейсімді жасадым",
        "Курстастарға тренажёрлар: желілер, ООП және қазақ тілі бойынша квиздер"
      ]
    },
    future: {
      kicker: "Жоспарлар", title: "Болашаққа жоспарлар",
      calendar: { month: "Маусым", lines: ["ҚБТУ", "Ақпараттық жүйелер", "Бакалавриат · бітіру"], start: "Қыркүйек" },
      tg: { name: "Radmir Assimzhanov", sub: "12,4 млн жазылушы", m1: "Бүгін біздің өнім 100 миллион пайдаланушыдан асты.", m2: "Бірінші күннен сенгендердің бәріне рахмет. Бұл әлі басы ғана.", photo: "Фото жақында болады", views: "8,7 млн", time: "21:04", comment: "Пікір қалдыру", mute: "Дыбысты өшіру", channel: "арна" }
    },
    contact: { title: "Хабарласайық" },
    footer: { made: "Дизайн және вайб-кодинг: Радмир.", copy: "© 2026 Радмир Асимжанов", links: "Сілтемелер", nav: "Бөлімдер" }
  });
})();

/* v4 patches */
(function () {
  var S = window.SITE;
  /* Photos: drop files at these paths. A missing file shows a neat placeholder. */
  S.photo = "assets/img/me.jpg";
  S.photo2 = "assets/img/me-2.jpg";
  /* Optional photo that follows the cursor over a hobby row, e.g. car: "assets/img/hobby-car.jpg" */
  S.hobbyPhotos = { car: null, music: null, edit: null, game: null, film: null };
  var L = {
    en: { photo: "Photo soon", themes: { light: "Light", dark: "Dark" }, items: [
      { id: "car", t: "Cars", d: "Porsche 911 GT3 RS, Formula 1 and Charles Leclerc. Detailing is a separate love.", tags: ["911 GT3 RS", "F1", "Leclerc #16"] },
      { id: "music", t: "Music", d: "Always on, especially while I code.", tags: [] },
      { id: "edit", t: "Video editing", d: "Cutting videos in Premiere Pro, After Effects and DaVinci Resolve.", tags: ["Premiere", "After Effects", "DaVinci"] },
      { id: "game", t: "Games", d: "CS2 and open-world racing.", tags: ["CS2", "Racing"] },
      { id: "film", t: "Movies and series", d: "Watching with friends. That's how WTab started.", tags: ["WTab"] } ] },
    ru: { photo: "Фото скоро", themes: { light: "Светлая", dark: "Тёмная" }, items: [
      { id: "car", t: "Машины", d: "Porsche 911 GT3 RS, Формула-1 и Шарль Леклер. Детейлинг как отдельная любовь.", tags: ["911 GT3 RS", "F1", "Leclerc #16"] },
      { id: "music", t: "Музыка", d: "Играет всегда, особенно когда пишу код.", tags: [] },
      { id: "edit", t: "Монтаж", d: "Собираю видео в Premiere Pro, After Effects и DaVinci Resolve.", tags: ["Premiere", "After Effects", "DaVinci"] },
      { id: "game", t: "Игры", d: "CS2 и гонки с открытым миром.", tags: ["CS2", "Racing"] },
      { id: "film", t: "Кино и сериалы", d: "Смотрю с друзьями, отсюда и вырос WTab.", tags: ["WTab"] } ] },
    kk: { photo: "Фото жақында", themes: { light: "Ашық", dark: "Қараңғы" }, items: [
      { id: "car", t: "Көліктер", d: "Porsche 911 GT3 RS, Формула-1 және Шарль Леклер. Детейлинг бөлек махаббат.", tags: ["911 GT3 RS", "F1", "Leclerc #16"] },
      { id: "music", t: "Музыка", d: "Әрдайым ойнап тұрады, әсіресе код жазғанда.", tags: [] },
      { id: "edit", t: "Монтаж", d: "Premiere Pro, After Effects және DaVinci Resolve-та видео жинаймын.", tags: ["Premiere", "After Effects", "DaVinci"] },
      { id: "game", t: "Ойындар", d: "CS2 және ашық әлемдегі жарыстар.", tags: ["CS2", "Racing"] },
      { id: "film", t: "Кино және сериалдар", d: "Достарыммен көремін, WTab осыдан шықты.", tags: ["WTab"] } ] }
  };
  Object.keys(L).forEach(function (k) {
    var T = S.i18n[k];
    T.ui.photo = L[k].photo; T.ui.themes = L[k].themes;
    T.life.items = L[k].items;
    T.future.tg.views = "8.7M";
  });
})();

(function () {
  var I = window.SITE.i18n;
  I.ru.education.items[1] = { period: "До 2024", title: "Школа №3 имени Абая", place: "Талгар", major: "Среднее образование", text: "Общеобразовательная школа в родном Талгаре." };
  I.en.education.items[1] = { period: "Before 2024", title: "Abai School No. 3", place: "Talgar", major: "Secondary education", text: "General secondary school in my home town of Talgar." };
  I.kk.education.items[1] = { period: "2024 дейін", title: "Абай атындағы №3 мектеп", place: "Талғар", major: "Орта білім", text: "Туған қалам Талғардағы жалпы білім беретін мектеп." };
  I.ru.ui.scroll = "Листайте вниз"; I.en.ui.scroll = "Scroll down"; I.kk.ui.scroll = "Төмен айналдырыңыз";
})();

/* v4.3: hobbies tags, languages, project order, Spring course, logos */
(function () {
  var S = window.SITE, I = S.i18n;
  S.more = ["tanda", "ownfood", "raxat", "sidepanel", "netstudy", "finance", "catalog"];
  S.companies.forEach(function (c) {
    if (c.name === "Kolesa Group") { c.domain = "kolesa.kz"; c.logo = "assets/img/logos/kolesa.png"; }
    if (c.name === "Yandex Qazaqstan") c.domain = "yandex.com";
  });
  var H = {
    ru: { kicker: "Мои хобби", items: [
      { id: "car", t: "Машины", d: "Porsche 911 GT3 RS как идеал, Формула-1 и Шарль Леклер. Люблю разбираться, как устроены машины.", tags: ["Гонки", "Модели машин", "Как устроены машины", "Детейлинг"] },
      { id: "music", t: "Музыка", d: "Играет всегда, особенно когда пишу код.", tags: ["Рэп", "Хип-хоп", "Реггетон", "Джаз", "Lo-fi", "EDM"] },
      { id: "edit", t: "Монтаж", d: "Собираю видео и моушн для своих проектов.", tags: ["Premiere Pro", "After Effects", "DaVinci Resolve", "ArtCraft"] },
      { id: "game", t: "Игры", d: "Больше всего CS2, но прошёл «Ведьмака», вырос на Minecraft и люблю кооп с друзьями, вплоть до настолок.", tags: ["Шутеры", "Песочницы", "Гонки", "RPG", "Кооп", "Настолки"] },
      { id: "film", t: "Кино и сериалы", d: "Боевики, комедии и Marvel. Хорроры не моё. Смотрю с друзьями, так и появился WTab.", tags: ["Боевики", "Комедии", "Фантастика", "Супергерои"] } ],
      extra2: "Самообучение: курс по ООП на Udemy и курс по Spring от Наиля Алишева, под который я собрал свой учебный интерфейс",
      langs: [ { name: "Русский", level: "Свободно", v: 100 }, { name: "Английский", level: "B2", v: 72 }, { name: "Казахский", level: "B1", v: 55 }, { name: "Уйгурский", level: "Разговорный", v: 45 } ] },
    en: { kicker: "My hobbies", items: [
      { id: "car", t: "Cars", d: "The Porsche 911 GT3 RS is my ideal, plus Formula 1 and Charles Leclerc. I love learning how cars work.", tags: ["Racing", "Car models", "How cars work", "Detailing"] },
      { id: "music", t: "Music", d: "Always on, especially while I code.", tags: ["Rap", "Hip-hop", "Reggaeton", "Jazz", "Lo-fi", "EDM"] },
      { id: "edit", t: "Video editing", d: "Cutting videos and motion for my own projects.", tags: ["Premiere Pro", "After Effects", "DaVinci Resolve", "ArtCraft"] },
      { id: "game", t: "Games", d: "Mostly CS2, but I finished The Witcher, grew up on Minecraft and love co-op with friends, board games included.", tags: ["Shooters", "Sandbox", "Racing", "RPG", "Co-op", "Board games"] },
      { id: "film", t: "Movies and series", d: "Action, comedy and Marvel. Horror is not my thing. Watching with friends is how WTab started.", tags: ["Action", "Comedy", "Sci-fi", "Superheroes"] } ],
      extra2: "Self-study: an OOP course on Udemy and Neil Alishev's Spring course, with my own study interface",
      langs: [ { name: "Russian", level: "Fluent", v: 100 }, { name: "English", level: "B2", v: 72 }, { name: "Kazakh", level: "B1", v: 55 }, { name: "Uyghur", level: "Conversational", v: 45 } ] },
    kk: { kicker: "Хоббиім", items: [
      { id: "car", t: "Көліктер", d: "Porsche 911 GT3 RS мен үшін идеал, Формула-1 және Шарль Леклер. Көліктің қалай жасалғанын білген ұнайды.", tags: ["Жарыстар", "Көлік модельдері", "Көлік құрылымы", "Детейлинг"] },
      { id: "music", t: "Музыка", d: "Әрдайым ойнап тұрады, әсіресе код жазғанда.", tags: ["Рэп", "Хип-хоп", "Реггетон", "Джаз", "Lo-fi", "EDM"] },
      { id: "edit", t: "Монтаж", d: "Өз жобаларыма видео мен моушн жасаймын.", tags: ["Premiere Pro", "After Effects", "DaVinci Resolve", "ArtCraft"] },
      { id: "game", t: "Ойындар", d: "Көбіне CS2, бірақ «Ведьмакты» өттім, Minecraft-пен өстім және достармен кооп ойнағанды жақсы көремін, үстел ойындарын да.", tags: ["Шутерлер", "Құмсалғыш", "Жарыстар", "RPG", "Кооп", "Үстел ойындары"] },
      { id: "film", t: "Кино және сериалдар", d: "Экшн, комедия және Marvel. Қорқынышты фильмдер ұнамайды. Достармен көремін, WTab осылай пайда болды.", tags: ["Экшн", "Комедия", "Фантастика", "Суперқаһармандар"] } ],
      extra2: "Өздігінен оқу: Udemy-дегі ООП курсы және Наиль Алишевтің Spring курсы, оған өз оқу интерфейсімді жасадым",
      langs: [ { name: "Орыс тілі", level: "Еркін", v: 100 }, { name: "Ағылшын тілі", level: "B2", v: 72 }, { name: "Қазақ тілі", level: "B1", v: 55 }, { name: "Ұйғыр тілі", level: "Сөйлеу деңгейі", v: 45 } ] }
  };
  Object.keys(H).forEach(function (k) {
    var T = I[k], h = H[k];
    T.life.kicker = h.kicker; T.life.items = h.items; T.life.extra[2] = h.extra2; T.education.langs = h.langs;
  });
})();

/* Telegram post photo and channel avatar */
window.SITE.durovPhoto = "assets/img/tg-post.jpg";
window.SITE.tgAvatar = "assets/img/me-2.jpg";

/* Runaway button: friendlier line after it gives up */
(function () { var I = window.SITE.i18n;
  I.ru.ui.caught = "Ладно, сдаюсь. Жми!"; I.en.ui.caught = "Okay, I give up. Click!"; I.kk.ui.caught = "Жарайды, берілдім. Бас!";
})();
