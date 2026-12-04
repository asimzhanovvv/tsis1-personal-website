/* Behaviour for the personal site. No dependencies.
   Content comes from content.js (window.SITE). */
(function () {
  "use strict";

  var SITE = window.SITE;
  var root = document.documentElement;
  var LANGS = ["kk", "ru", "en"];
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (e) { return e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2; };
  var pad2 = function (n) { return String(n).padStart(2, "0"); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  var get = function (o, p) { return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* blocked */ } }
  };
  var current = null, T = null;
  var TOTAL = SITE.projects.length + SITE.more.length;

  var ICON = {
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    live: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    store: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1.5 11a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    gh: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>'
  };
  var LANG_COLORS = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219", HTML: "#e34c26", CSS: "#563d7c", "C++": "#f34b7d", Other: "#8b8b94" };

  /* ================= Theme ================= */
  var THEME_ORDER = ["system", "light", "dark"];
  var sysQ = matchMedia("(prefers-color-scheme: light)");
  function applyTheme(mode) {
    var t = mode === "system" ? (sysQ.matches ? "light" : "dark") : mode;
    root.dataset.theme = t; root.dataset.mode = mode;
    var mc = $('meta[name="theme-color"]'); if (mc) mc.content = t === "light" ? "#f7f2ee" : "#100c0d";
    if (T) $("#themeTip").textContent = T.ui.theme + ": " + T.ui.themes[mode];
  }
  function initTheme() {
    var btn = $("#themeBtn");
    btn.addEventListener("click", function () {
      var m = THEME_ORDER[(THEME_ORDER.indexOf(root.dataset.mode || "system") + 1) % 3];
      store.set("theme", m); applyTheme(m);
      btn.classList.add("show"); clearTimeout(btn._t); btn._t = setTimeout(function () { btn.classList.remove("show"); }, 1200);
    });
    var onSys = function () { if ((root.dataset.mode || "system") === "system") applyTheme("system"); };
    if (sysQ.addEventListener) sysQ.addEventListener("change", onSys); else if (sysQ.addListener) sysQ.addListener(onSys);
  }

  /* ================= Language ================= */
  function detectLang() {
    var p = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(p) > -1) return p;
    var s = store.get("lang"); if (LANGS.indexOf(s) > -1) return s;
    var n = (navigator.language || "").slice(0, 2).toLowerCase();
    return n === "kk" ? "kk" : n === "en" ? "en" : "ru";
  }

  function splitHero() {
    $$("[data-split]").forEach(function (el) {
      var text = get(T, el.getAttribute("data-split")) || "";
      el.setAttribute("aria-label", text);
      el.innerHTML = Array.from(text).map(function (ch, i) {
        return '<span class="mask" aria-hidden="true"><span class="ch" style="--i:' + i + '">' + esc(ch) + "</span></span>";
      }).join("");
    });
  }

  var HOT = /^(KBTU|КБТУ|ҚБТУ|AI|ИИ|ЖИ|frontend|фронтенд|detail|деталям|ұсақ-түйекке)/i;
  function splitWords() {
    var el = $("#statementText"), text = T.statement;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(/\s+/).map(function (w) {
      return '<span class="w' + (HOT.test(w.replace(/[«».,]/g, "")) ? " hot" : "") + '" aria-hidden="true">' + esc(w) + "</span>";
    }).join(" ");
  }

  /* Hero rotator */
  var rot = { i: 0, timer: null };
  function rotate(first) {
    var el = $("#rotator"); if (!el) return;
    var words = T.hero.rotate, w = words[rot.i % words.length];
    el.innerHTML = reduce ? esc(w) : Array.from(w).map(function (c, i) { return '<span class="rc" style="--i:' + i + '">' + (c === " " ? "&nbsp;" : esc(c)) + "</span>"; }).join("");
    if (!first) rot.i++;
    clearTimeout(rot.timer);
    if (!reduce) rot.timer = setTimeout(function () { rot.i++; rotate(true); }, 2600);
  }

  /* ================= Render ================= */
  function projectCard(p, i) {
    var x = T.projects.items[p.id], links = "";
    if (p.live) links += '<a class="icon-link" href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(T.ui.live + ": " + p.name) + '">' + ICON.live + "</a>";
    if (p.store) links += '<a class="icon-link" href="' + esc(p.store) + '" target="_blank" rel="noopener noreferrer" aria-label="Edge Add-ons: ' + esc(p.name) + '">' + ICON.store + "</a>";
    if (p.code) links += '<a class="icon-link" href="' + esc(p.code) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(T.ui.code + ": " + p.name) + '">' + ICON.code + "</a>";
    var play = p.video ? '<button class="play" type="button" data-play aria-label="' + esc(T.ui.play + ": " + p.name) + '">' +
      '<svg class="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg><svg class="i-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>' + esc(T.ui.play) + "</button>" : "";
    return '<li class="pcard" style="--h:' + p.hue + '" data-video="' + esc(p.video || "") + '">' +
      '<div class="pcard__media"><img class="poster" src="' + esc(p.poster) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' + play + "</div>" +
      '<div class="pcard__body"><div class="pcard__top"><span class="pcard__tag"><i></i>' + esc(x.tag) + "</span><span>" + pad2(i + 1) + "/" + pad2(SITE.projects.length) + "</span></div>" +
      '<h3 class="pcard__name">' + esc(p.name) + '</h3><p class="pcard__title">' + esc(x.title) + '</p><p class="pcard__text">' + esc(x.text) + "</p>" +
      '<div class="pcard__foot"><div class="pcard__stack">' + p.stack.map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") +
      '</div><div class="pcard__links">' + links + "</div></div></div></li>";
  }

  var LIFE_VIZ = [
    '<div class="viz viz--car"><div class="speedo"><svg viewBox="0 0 200 115"><path class="arc" d="M25 100a75 75 0 0 1 150 0"/><path class="val" d="M25 100a75 75 0 0 1 150 0"/><line class="needle" x1="100" y1="100" x2="100" y2="38"/><text x="18" y="114">0</text><text x="166" y="114">240</text></svg></div></div>',
    '<div class="viz"><div class="tl"><i></i><i></i><i></i></div></div>',
    '<div class="viz"><div class="dumbbell"><svg viewBox="0 0 120 50"><rect class="plate" x="6" y="6" width="14" height="38" rx="4"/><rect x="20" y="12" width="9" height="26" rx="3"/><rect x="29" y="21" width="62" height="8" rx="4"/><rect x="91" y="12" width="9" height="26" rx="3"/><rect class="plate" x="100" y="6" width="14" height="38" rx="4"/></svg></div></div>',
    '<div class="viz"><span class="cross"></span></div>',
    '<div class="viz"><div class="petals">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<i style="--i:' + i + '"></i>'; }).join("") + "</div></div>",
    '<div class="viz"><div class="flow"><b></b><em></em><b></b><em></em><b></b></div></div>'
  ];

  function render() {
    $("#facts").innerHTML = T.facts.map(function (f) {
      return '<li class="reveal"><div class="fact__n"><span data-count="' + f.n + '">0</span>' + (f.s ? "<sup>" + esc(f.s) + "</sup>" : "") + '</div><p class="fact__l">' + esc(f.label) + "</p></li>";
    }).join("");

    $("#shout").innerHTML = T.info.shout.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
    $("#bars").innerHTML = T.info.bars.map(function (b) {
      return '<li class="bar"><div class="bar__row"><span>' + esc(b.l) + "</span><b>" + b.n + "<small>/" + TOTAL + '</small></b></div><div class="bar__track"><div class="bar__fill" style="--w:' + (b.n / TOTAL * 100).toFixed(1) + '%"></div></div></li>';
    }).join("");
    renderGitHub();

    $("#eduList").innerHTML = T.education.items.map(function (e) {
      return '<li class="tl-item reveal"><p class="tl-period">' + esc(e.period) + '</p><h3 class="tl-title">' + esc(e.title) + '</h3><div class="tl-meta"><span class="chip">' + esc(e.major) + '</span><span class="chip">' + esc(e.place) + '</span></div><p class="tl-text">' + esc(e.text) + "</p></li>";
    }).join("");
    $("#langs").innerHTML = T.education.langs.map(function (l) {
      return '<li><div class="lang-row"><b>' + esc(l.name) + "</b><span>" + esc(l.level) + '</span></div><div class="lang-bar"><i style="--v:' + l.v + '%"></i></div></li>';
    }).join("");

    $("#projTrack").innerHTML = SITE.projects.map(projectCard).join("");
    $("#moreList").innerHTML = SITE.more.map(function (id, i) {
      var m = T.projects.more[id];
      return '<li class="more__item reveal"><span class="more__i">' + pad2(i + SITE.projects.length + 1) + '</span><h4 class="more__name">' + esc(m.name) + '</h4><p class="more__text">' + esc(m.text) + "</p></li>";
    }).join("");

    $("#achList").innerHTML = T.achievements.items.map(function (a) {
      return '<li class="ach"><p class="ach__k">' + esc(a.k) + '</p><h3 class="ach__t">' + esc(a.title) + '</h3><p class="ach__d">' + esc(a.text) + "</p></li>";
    }).join("");

    var names = T.studies.items.map(function (s) { return s.name.replace(/\s*\(.*\)$/, ""); }), half = Math.ceil(names.length / 2);
    var row = function (a) { var h = a.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join(""); return h + h; };
    $("#marquee1").innerHTML = row(names.slice(0, half));
    $("#marquee2").innerHTML = row(names.slice(half));
    $("#studyGrid").innerHTML = T.studies.items.map(function (s, i) {
      return '<li class="study reveal"><div class="study__top"><span class="study__code">' + esc(s.code) + '</span><span class="study__i">' + pad2(i + 1) + '</span></div><h3 class="study__n">' + esc(s.name) + '</h3><p class="study__d">' + esc(s.text) + "</p></li>";
    }).join("");

    $("#lifeGrid").innerHTML = T.life.items.map(function (l, i) {
      return "<li>" + (LIFE_VIZ[i] || "") + '<h3 class="bento__t">' + esc(l.t) + '</h3><p class="bento__d">' + esc(l.d) + "</p></li>";
    }).join("");
    $("#extraList").innerHTML = T.life.extra.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("");

    // Future story
    $("#steps").innerHTML = T.future.steps.map(function (s, i) {
      return '<li class="step" data-i="' + i + '"><span class="step__n">' + pad2(i + 1) + "</span><div><b><small>" + esc(s.k) + "</small>" + esc(s.t) + "</b><p>" + esc(s.d) + "</p></div></li>";
    }).join("");
    $("#teams").innerHTML = SITE.companies.map(function (c, i) {
      var ang = i * 2.4, dist = 220 + (i % 3) * 60;
      return '<li class="team" style="--i:' + i + ";--sx:" + Math.round(Math.cos(ang) * dist) + "px;--sy:" + Math.round(Math.sin(ang) * dist * .7) + "px;--sr:" + ((i % 2 ? 1 : -1) * (12 + i * 3)) + 'deg"><a href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer"><span class="team__logo"><img src="https://www.google.com/s2/favicons?domain=' + encodeURIComponent(c.domain) + '&amp;sz=64" alt="" loading="lazy" data-fallback="' + esc(c.name.charAt(0)) + '"></span>' + esc(c.name) + '<span class="team__go">↗</span></a></li>';
    }).join("");
    $$("#teams img").forEach(function (img) { img.addEventListener("error", function () { img.replaceWith(document.createTextNode(img.dataset.fallback)); }); });
    $("#dipOrg").textContent = T.future.diploma.org;
    $("#nbLines").innerHTML = T.future.notebook.map(function (l, i, a) { return '<li style="--i:' + i + '"' + (i === a.length - 1 ? ' class="done"' : "") + ">" + esc(l) + "</li>"; }).join("");
    var tg = T.future.tg;
    $("#tgName").textContent = tg.name; $("#tgSub").textContent = tg.sub;
    $("#tgM1").textContent = tg.m1; $("#tgM2").textContent = tg.m2;
    $("#tgViews").textContent = tg.views; $("#tgTime").textContent = tg.time; $("#tgComment").textContent = tg.comment;
    $("#tgReacts").innerHTML = [["🔥", "12.4K"], ["❤️", "8.1K"], ["🚀", "5.7K"], ["👏", "3.2K"], ["🤯", "1.9K"]].map(function (r, i) { return '<span style="--i:' + i + '">' + r[0] + " " + r[1] + "</span>"; }).join("");
    var ph = $("#tgPhoto"), ava = $("#tgAva");
    if (SITE.durovPhoto) { ph.innerHTML = '<img src="' + esc(SITE.durovPhoto) + '" alt="">'; ava.innerHTML = '<img src="' + esc(SITE.durovPhoto) + '" alt="">'; }
    else { ph.textContent = T.future.tg.photo; ava.textContent = "A"; }
    codeTyped = false;
  }

  /* GitHub mini window: live data from the public API, static fallback */
  var ghData = null;
  function renderGitHub() {
    var box = $("#gh"), u = SITE.github, g = T.gh;
    var d = ghData || { login: u, name: "Radmir Assimzhanov", avatar: "https://github.com/" + u + ".png?size=120", repos: 11, followers: null,
      list: [{ n: "smart-campus-team-workflow", l: "TypeScript" }, { n: "gym-booking-system", l: "Python" }, { n: "reqcheck-agent", l: "Python" }, { n: "finance", l: "HTML" }, { n: "Cyberlingo", l: "TypeScript" }],
      langs: { TypeScript: 3, Python: 3, HTML: 2, JavaScript: 2, Java: 1 }, offline: true };
    var tot = Object.keys(d.langs).reduce(function (a, k) { return a + d.langs[k]; }, 0) || 1;
    var keys = Object.keys(d.langs).sort(function (a, b) { return d.langs[b] - d.langs[a]; });
    box.innerHTML = '<div class="gh__bar">' + ICON.gh + "<span>github.com/" + esc(d.login) + '</span><a href="https://github.com/' + esc(d.login) + '" target="_blank" rel="noopener noreferrer">' + esc(g.open) + " ↗</a></div>" +
      '<div class="gh__me"><img src="' + esc(d.avatar) + '" alt="" loading="lazy"><div><b>' + esc(d.name || d.login) + "</b><span>@" + esc(d.login) + "</span></div></div>" +
      '<div class="gh__stats"><span><b>' + d.repos + "</b> " + esc(g.repos) + "</span>" + (d.followers != null ? "<span><b>" + d.followers + "</b> " + esc(g.followers) + "</span>" : "") + "</div>" +
      '<div class="gh__langs" title="' + esc(g.langs) + '">' + keys.map(function (k) { return '<i style="width:' + (d.langs[k] / tot * 100) + "%;background:" + (LANG_COLORS[k] || LANG_COLORS.Other) + '"></i>'; }).join("") + "</div>" +
      '<div class="gh__legend">' + keys.slice(0, 5).map(function (k) { return '<span style="--c:' + (LANG_COLORS[k] || LANG_COLORS.Other) + '">' + esc(k) + "</span>"; }).join("") + "</div>" +
      '<div class="gh__list"><p>' + esc(g.recent) + "</p>" + d.list.map(function (r) {
        return '<a href="https://github.com/' + esc(d.login) + "/" + esc(r.n) + '" target="_blank" rel="noopener noreferrer"><b>' + esc(r.n) + "</b><span>" + esc(r.l || "") + "</span></a>";
      }).join("") + "</div>" + (d.offline ? '<p class="gh__note">' + esc(g.offline) + "</p>" : "");
  }
  function loadGitHub() {
    if (!window.fetch || location.protocol === "file:") return;
    var u = SITE.github, api = "https://api.github.com/users/" + u;
    Promise.all([fetch(api).then(function (r) { if (!r.ok) throw 0; return r.json(); }), fetch(api + "/repos?sort=pushed&per_page=100").then(function (r) { if (!r.ok) throw 0; return r.json(); })])
      .then(function (res) {
        var me = res[0], repos = res[1].filter(function (r) { return !r.fork; }), langs = {};
        repos.forEach(function (r) { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
        ghData = { login: me.login, name: me.name, avatar: me.avatar_url, repos: me.public_repos, followers: me.followers, langs: langs,
          list: repos.slice(0, 5).map(function (r) { return { n: r.name, l: r.language }; }) };
        renderGitHub();
      }).catch(function () { /* keep the static fallback */ });
  }

  function setLang(lang, animate) {
    T = SITE.i18n[lang] || SITE.i18n.ru;
    var apply = function () {
      current = lang; root.lang = lang;
      document.title = T.meta.title;
      var md = $('meta[name="description"]'); if (md) md.content = T.meta.description;
      $$("[data-i18n]").forEach(function (el) { var v = get(T, el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
      $$("[data-i18n-attr]").forEach(function (el) {
        el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) { var kv = pair.split(":"), v = get(T, kv[1]); if (v) el.setAttribute(kv[0], v); });
      });
      splitHero(); splitWords(); render(); rotate(true); italicize();
      $("#langCode").textContent = lang.toUpperCase();
      $$("#langMenu [data-lang]").forEach(function (li) { li.setAttribute("aria-selected", li.dataset.lang === lang ? "true" : "false"); });
      applyTheme(root.dataset.mode || "system");
      store.set("lang", lang);
      try { var url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url.pathname + url.search + url.hash); } catch (e) { /* file:// */ }
      afterRender();
      var hint = $("#tgHint"); if (hint.classList.contains("show")) hint.textContent = T.ui.caught;
    };
    if (!animate || reduce) return apply();
    // Curtain wipe with the new language name, then visible text rises in
    var fx = $("#langfx"), txt = $("#langfxText");
    txt.innerHTML = Array.from(T.langName).map(function (c, i) { return '<i style="--i:' + i + '">' + (c === " " ? "&nbsp;" : esc(c)) + "</i>"; }).join("");
    fx.classList.remove("out"); void fx.offsetWidth; fx.classList.add("in");
    setTimeout(function () {
      apply();
      var vis = $$("main h1, main h2, main h3, main p, main li, .nav a, .brand").filter(function (e) { var r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width; }).slice(0, 40);
      vis.forEach(function (e, i) { e.style.setProperty("--i", i); e.classList.remove("relang"); void e.offsetWidth; e.classList.add("relang"); });
      setTimeout(function () { vis.forEach(function (e) { e.classList.remove("relang"); }); }, 2200);
      fx.classList.add("out"); fx.classList.remove("in");
      setTimeout(function () { fx.classList.remove("out"); }, 600);
    }, 650);
  }

  /* Last word of big headings in italic serif */
  function italicize() {
    $$(".h2, .contact__title").forEach(function (h) {
      var t = h.textContent.trim(), i = t.lastIndexOf(" ");
      if (i < 0) return;
      h.innerHTML = esc(t.slice(0, i)) + ' <em class="it">' + esc(t.slice(i + 1)) + "</em>";
    });
  }

  /* Hero letters get heavier near the cursor (variable font weight) */
  function initHeroWeight() {
    if (!fine || reduce) return;
    var hero = E.hero, raf = 0, mx = 0, my = 0;
    hero.addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        $$(".hero__line .ch").forEach(function (c) {
          var b = c.getBoundingClientRect(), d = Math.hypot(mx - (b.left + b.width / 2), my - (b.top + b.height / 2));
          var f = Math.max(0, 1 - d / 240);
          c.style.setProperty("--w", Math.round(800 - 500 * f * f));
        });
      });
    });
    hero.addEventListener("pointerleave", function () { $$(".hero__line .ch").forEach(function (c) { c.style.removeProperty("--w"); }); });
  }

  /* Small ripple wherever you click */
  function initRipple() {
    if (reduce) return;
    addEventListener("pointerdown", function (e) {
      var r = document.createElement("span"); r.className = "ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
      document.body.appendChild(r); setTimeout(function () { r.remove(); }, 750);
    }, { passive: true });
  }

  /* ================= Project previews ================= */
  function setPlaying(card, on) {
    if (!card || !card.dataset.video) return;
    var media = $(".pcard__media", card), v = $("video", media);
    if (on) $$(".pcard.playing").forEach(function (c) { if (c !== card) setPlaying(c, false); });
    if (on && !v) {
      v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
      v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
      v.addEventListener("error", function () { card.classList.remove("playing"); v.remove(); var b = $("[data-play]", card); if (b) b.remove(); card.dataset.video = ""; });
      v.src = card.dataset.video;
      media.insertBefore(v, media.children[1]);
    }
    card.classList.toggle("playing", on);
    if (v) { if (on) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); }
  }
  function initCards() {
    var track = $("#projTrack");
    track.addEventListener("click", function (e) {
      var b = e.target.closest("[data-play]"); if (!b) return;
      var c = b.closest(".pcard"); setPlaying(c, !c.classList.contains("playing"));
    });
    if (fine) {
      var hoverT = null;
      track.addEventListener("mouseover", function (e) {
        var c = e.target.closest(".pcard"); if (!c || c.contains(e.relatedTarget)) return;
        clearTimeout(hoverT); hoverT = setTimeout(function () { setPlaying(c, true); }, 180);
      });
      track.addEventListener("mouseout", function (e) {
        var c = e.target.closest(".pcard"); if (!c || c.contains(e.relatedTarget)) return;
        clearTimeout(hoverT); setPlaying(c, false);
      });
    }
  }

  /* ================= Terminal ================= */
  var TERM = { tab: "whoami", auto: true, token: 0, started: false, timer: null };
  var TERM_CMD = { whoami: "whoami", stack: "ls ~/stack", projects: "ls ~/projects --best" };
  function termShow(tab, instant) {
    var out = $("#termOut"); if (!out) return;
    TERM.tab = tab; var my = ++TERM.token; clearTimeout(TERM.timer);
    $$("#term [role=tab]").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.tab === tab ? "true" : "false"); });
    var lines = T.term.tabs[tab];
    var fmt = function (l) { var m = l.match(/^(\S+)(\s+)(.*)$/); return m ? '<span class="k">' + esc(m[1]) + "</span>" + m[2] + esc(m[3]) : esc(l); };
    var head = '<span class="prompt">~ $</span> <span class="cmd">', cmd = TERM_CMD[tab];
    if (instant || reduce) { out.innerHTML = head + cmd + "</span>\n" + lines.map(fmt).join("\n") + '\n<span class="prompt">~ $</span> <span class="caret"></span>'; return; }
    var i = 0;
    (function typeCmd() {
      if (my !== TERM.token) return;
      out.innerHTML = head + esc(cmd.slice(0, i)) + '</span><span class="caret"></span>';
      if (i++ < cmd.length) return setTimeout(typeCmd, 38);
      var n = 0;
      (function next() {
        if (my !== TERM.token) return;
        out.innerHTML = head + esc(cmd) + "</span>\n" + lines.slice(0, n).map(fmt).join("\n") + (n < lines.length ? "" : '\n<span class="prompt">~ $</span> <span class="caret"></span>');
        if (n++ < lines.length) return setTimeout(next, 100);
        if (TERM.auto) TERM.timer = setTimeout(function () { var o = ["whoami", "stack", "projects"]; termShow(o[(o.indexOf(TERM.tab) + 1) % 3]); }, 4200);
      })();
    })();
  }
  function initTerm() {
    var term = $("#term");
    $$("[role=tab]", term).forEach(function (b, i, all) {
      b.addEventListener("click", function () { TERM.auto = false; termShow(b.dataset.tab); });
      b.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var n = all[(i + (e.key === "ArrowRight" ? 1 : all.length - 1)) % all.length]; n.focus(); TERM.auto = false; termShow(n.dataset.tab);
      });
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en, io) {
      if (en[0].isIntersecting && !TERM.started) { TERM.started = true; termShow(TERM.tab); io.disconnect(); }
    }, { threshold: .4 }).observe(term);
  }

  /* ================= Menus ================= */
  function initLangMenu() {
    var wrap = $("#lang"), btn = $("#langBtn"), opts = $$("#langMenu [data-lang]");
    var open = function () { wrap.classList.add("open"); btn.setAttribute("aria-expanded", "true"); var s = opts.filter(function (o) { return o.getAttribute("aria-selected") === "true"; })[0] || opts[0]; setTimeout(function () { s.focus(); }, 30); };
    var close = function (f) { wrap.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); if (f) btn.focus(); };
    var choose = function (o) { close(true); if (o.dataset.lang !== current) setLang(o.dataset.lang, true); };
    btn.addEventListener("click", function () { wrap.classList.contains("open") ? close() : open(); });
    btn.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); } });
    opts.forEach(function (o, i) {
      o.addEventListener("click", function () { choose(o); });
      o.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); opts[(i + opts.length - 1) % opts.length].focus(); }
        else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(o); }
        else if (e.key === "Escape" || e.key === "Tab") close(e.key === "Escape");
      });
    });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
  }
  function initMobileMenu() {
    var burger = $("#burger"), menu = $("#mobileMenu");
    var set = function (on) {
      burger.setAttribute("aria-expanded", on ? "true" : "false");
      burger.setAttribute("aria-label", on ? T.ui.close : T.ui.menu);
      if (on) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add("open"); }); }
      else { menu.classList.remove("open"); setTimeout(function () { if (!menu.classList.contains("open")) menu.hidden = true; }, 650); }
      document.body.style.overflow = on ? "hidden" : "";
    };
    burger.addEventListener("click", function () { set(burger.getAttribute("aria-expanded") !== "true"); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("open")) { set(false); burger.focus(); } });
  }

  /* ================= Reveal + counters ================= */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: .15, rootMargin: "0px 0px -8% 0px" }) : null;
  function countUp(el) {
    var end = +el.dataset.count;
    if (reduce) { el.textContent = end; return; }
    var t0 = performance.now();
    (function step(now) { var k = clamp((now - t0) / 1300, 0, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  function observeReveals() {
    var els = $$(".reveal:not(.in), .bento li:not(.in), .split:not(.in)");
    if (!io) { els.forEach(function (e) { e.classList.add("in"); }); $$("[data-count]").forEach(countUp); return; }
    els.forEach(function (e) { io.observe(e); });
  }
  function initActiveNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = $$(".nav a");
    var o = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "education", "projects", "studies", "life", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) o.observe(s); });
  }

  /* ================= Scroll scenes ================= */
  var S = { y: 0, lastY: 0, vh: innerHeight };
  var E = {};
  var desktop = function () { return innerWidth > 820; };
  function progress(el) { var r = el.getBoundingClientRect(), t = r.height - S.vh; return t <= 0 ? 0 : clamp(-r.top / t, 0, 1); }
  function enter(el, end) { var r = el.getBoundingClientRect(); return clamp((S.vh - r.top) / (S.vh * (1 - (end || .35))), 0, 1); }

  function layout() {
    S.vh = innerHeight;
    if (reduce || !desktop()) { E.projects.style.height = ""; return; }
    var dist = Math.max(0, E.track.scrollWidth - innerWidth);
    E.projects.dataset.dist = dist;
    E.projects.style.height = (dist + S.vh * 1.25) + "px";
  }

  var stage = -1, codeTyped = false;
  function setStage(s) {
    if (s === stage) return; stage = s;
    $$(".scene", E.future).forEach(function (sc) { var i = +sc.dataset.s; sc.classList.toggle("on", i === s); sc.classList.toggle("past", i < s); });
    $$(".step", E.future).forEach(function (st) { st.classList.toggle("on", +st.dataset.i <= s); st.classList.toggle("cur", +st.dataset.i === s); });
    if (s === 2 && !codeTyped) typeCode();
  }
  function typeCode() {
    codeTyped = true;
    var job = T.future.job;
    var html = '<span class="kw">const</span> me = {\n  role: <span class="st">"' + esc(job.role) + '"</span>,\n  focus: <span class="st">"' + esc(job.stack) + '"</span>,\n  status: <span class="st">"' + esc(job.status) + '"</span>,\n};\n\n<span class="cm">// ship, learn, repeat</span>\n<span class="kw">while</span> (me.curious) {\n  <span class="fn">build</span>(); <span class="fn">ship</span>(); <span class="fn">learn</span>();\n}';
    var el = $("#code");
    if (reduce) { el.innerHTML = html; return; }
    // reveal character by character while keeping tags intact
    var parts = html.split(/(<[^>]+>)/), out = "", pi = 0, ci = 0;
    (function step() {
      if (pi >= parts.length) return;
      var p = parts[pi];
      if (p.charAt(0) === "<") { out += p; pi++; return step(); }
      if (ci < p.length) { out += p.charAt(ci++); el.innerHTML = out + '<span class="caret" style="display:inline-block;width:.55em;height:1em;background:var(--accent);vertical-align:-.15em"></span>'; setTimeout(step, 14); }
      else { pi++; ci = 0; step(); }
    })();
  }

  function update() {
    S.y = scrollY;
    var docH = document.documentElement.scrollHeight - S.vh;
    root.style.setProperty("--sp", docH > 0 ? (S.y / docH).toFixed(4) : 0);
    E.header.classList.toggle("scrolled", S.y > 20);
    if (!document.body.style.overflow) E.header.classList.toggle("hide", S.y > S.lastY && S.y > 300);

    if (!reduce) {
      E.hero.style.setProperty("--hp", clamp(S.y / S.vh, 0, 1).toFixed(3));
      var p = progress(E.statement), n = Math.floor(clamp(p * 1.25, 0, 1) * E.words.length);
      for (var i = 0; i < E.words.length; i++) E.words[i].classList.toggle("on", i < n);

      var sr = E.shout.getBoundingClientRect(), sp = clamp((S.vh - sr.top) / (S.vh + sr.height), 0, 1);
      $$("span", E.shout).forEach(function (s, i) { s.style.setProperty("--sx", ((i % 2 ? 1 : -1) * (.5 - sp) * 36).toFixed(2) + "vw"); });

      var rv = T.info.ring.v, rk = ease(enter(E.ring, .4));
      E.ringBar.setAttribute("stroke-dashoffset", (502.65 * (1 - rv / 100 * rk)).toFixed(2));
      E.ringNum.textContent = Math.round(rv * rk);
      var bp = ease(enter(E.bars, .45));
      $$(".bar__fill", E.bars).forEach(function (b, i) { b.style.setProperty("--bp", clamp(bp * 1.2 - i * .07, 0, 1).toFixed(3)); });

      if (desktop()) {
        var pp = progress(E.projects), e = clamp((pp - .06) / .86, 0, 1);
        E.track.style.setProperty("--tx", (-lerp(e, ease(e), .3) * (+E.projects.dataset.dist || 0)).toFixed(1) + "px");
        E.projects.style.setProperty("--pp", e.toFixed(3));
        var ap = progress(E.achieve);
        E.achieve.style.setProperty("--a1", clamp(ap / .35, 0, 1).toFixed(3));
        E.achieve.style.setProperty("--a2", clamp((ap - .22) / .18, 0, 1).toFixed(3));
        $$(".ach", E.achieve).forEach(function (a, i) { a.classList.toggle("on", ap > .4 + i * .07); });
      }

      var fp = progress(E.future);
      E.future.style.setProperty("--fp", fp.toFixed(3));
      setStage(Math.min(3, Math.floor(fp * 4 * .999 + (fp > 0 ? 0 : 0))));

      var tl = E.timeline.getBoundingClientRect();
      E.timeline.style.setProperty("--tl", clamp((S.vh * .65 - tl.top) / tl.height, 0, 1).toFixed(3));
    }
    S.lastY = S.y;
  }
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); } }

  /* ================= Pointer effects ================= */
  var mouse = { x: -999, y: -999, t: 0 };
  function initCursor() {
    if (!fine || reduce) return;
    document.body.classList.add("has-cursor");
    var c = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring"), r = { x: -100, y: -100 };
    c.classList.add("is-hidden");
    addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; c.classList.remove("is-hidden"); }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { c.classList.add("is-hidden"); });
    addEventListener("pointerdown", function () { c.classList.add("is-down"); });
    addEventListener("pointerup", function () { c.classList.remove("is-down"); });
    document.addEventListener("mouseover", function (e) { c.classList.toggle("is-link", !!e.target.closest("a, button, [role=option], .pcard, .study")); });
    (function loop() {
      r.x = lerp(r.x, mouse.x, .2); r.y = lerp(r.y, mouse.y, .2);
      dot.style.transform = "translate(" + mouse.x + "px," + mouse.y + "px)";
      ring.style.transform = "translate(" + r.x.toFixed(1) + "px," + r.y.toFixed(1) + "px)";
      requestAnimationFrame(loop);
    })();
  }

  /* Hero background: dots light up around the cursor, only inside the hero */
  var bg = { run: false, x: -999, y: -999, t: 0 };
  function kickBg() { if (bg.ctx && !bg.run) { bg.run = true; requestAnimationFrame(bgFrame); } }
  function bgResize() {
    var c = $("#bgfx"), dpr = Math.min(devicePixelRatio || 1, 2);
    bg.w = c.clientWidth; bg.h = c.clientHeight; c.width = bg.w * dpr; c.height = bg.h * dpr; bg.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function bgFrame(now) {
    var ctx = bg.ctx, G = 26, R = 170;
    ctx.clearRect(0, 0, bg.w, bg.h);
    var alpha = clamp(1 - (now - bg.t) / 1200, 0, 1);
    if (alpha <= 0) { bg.run = false; return; }
    var red = root.dataset.theme === "light" ? "155,16,40" : "226,58,84";
    for (var gx = Math.floor((bg.x - R) / G); gx <= Math.ceil((bg.x + R) / G); gx++) for (var gy = Math.floor((bg.y - R) / G); gy <= Math.ceil((bg.y + R) / G); gy++) {
      var x = gx * G + G / 2, y = gy * G + G / 2, d = Math.hypot(x - bg.x, y - bg.y); if (d > R) continue;
      var f = 1 - d / R;
      ctx.fillStyle = "rgba(" + red + "," + (f * .9 * alpha).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(x, y, .9 + f * 2.6, 0, 6.2832); ctx.fill();
    }
    requestAnimationFrame(bgFrame);
  }
  function initBg() {
    if (!fine || reduce) return;
    var c = $("#bgfx"); bg.ctx = c.getContext("2d"); bgResize();
    addEventListener("resize", bgResize);
    E.hero.addEventListener("pointermove", function (e) {
      var r = E.hero.getBoundingClientRect(); bg.x = e.clientX - r.left; bg.y = e.clientY - r.top; bg.t = performance.now(); kickBg();
      E.hero.style.setProperty("--mx", bg.x + "px"); E.hero.style.setProperty("--my", bg.y + "px");
    });
  }

  function initHover() {
    if (!fine || reduce) return;
    // Project cards tilt toward the cursor
    document.addEventListener("pointermove", function (e) {
      var c = e.target.closest && e.target.closest(".pcard"); if (!c) return;
      var b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      c.style.setProperty("--ry", ((x - .5) * 7).toFixed(2) + "deg"); c.style.setProperty("--rx", ((.5 - y) * 5).toFixed(2) + "deg");
      c.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var c = e.target.closest && e.target.closest(".pcard"); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); }
    });
    // Study cards fill with the accent from the point where the cursor enters
    var fill = function (e) {
      var c = e.target.closest(".study"); if (!c || c.contains(e.relatedTarget)) return;
      var b = c.getBoundingClientRect(); c.style.setProperty("--gx", (e.clientX - b.left) + "px"); c.style.setProperty("--gy", (e.clientY - b.top) + "px");
    };
    document.addEventListener("mouseover", fill); document.addEventListener("mouseout", fill);
    $$(".magnet").forEach(function (el) {
      el.addEventListener("mousemove", function (e) { var b = el.getBoundingClientRect(); el.style.transform = "translate(" + (e.clientX - b.left - b.width / 2) * .25 + "px," + (e.clientY - b.top - b.height / 2) * .35 + "px)"; });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* Telegram button: runs away each time you hover it (4 times), then returns home and can be clicked */
  function initRunaway() {
    var btn = $("#lnkTelegram"), slot = $("#tgSlot"), hint = $("#tgHint"), hops = 0, MAX = 4, busy = false, done = false;
    if (reduce) return;
    function home() {
      clearTimeout(btn._back); if (done) return;
      var s = slot.getBoundingClientRect();
      btn.style.transform = "translate(" + s.left + "px," + s.top + "px)";
      setTimeout(function () {
        btn.classList.remove("flying"); btn.style.transform = ""; slot.style.width = ""; slot.style.height = "";
        btn.classList.add("caught"); hint.textContent = T.ui.caught; hint.classList.add("show"); done = true;
      }, 480);
    }
    function jump(e) {
      if (done || busy) return;
      busy = true; setTimeout(function () { busy = false; }, 380);
      var r = btn.getBoundingClientRect();
      if (!btn.classList.contains("flying")) {
        slot.style.width = r.width + "px"; slot.style.height = r.height + "px";
        btn.classList.add("flying"); btn.style.transition = "none";
        btn.style.transform = "translate(" + r.left + "px," + r.top + "px)"; void btn.offsetWidth; btn.style.transition = "";
      }
      clearTimeout(btn._back);
      if (++hops > MAX) return home();
      btn._back = setTimeout(function () { if (!done) { hops = MAX; home(); } }, 2600);
      // jump to the opposite side of the screen from the cursor
      var cx = e ? e.clientX : innerWidth / 2, cy = e ? e.clientY : innerHeight / 2;
      var x = cx < innerWidth / 2 ? innerWidth * (.55 + Math.random() * .3) : innerWidth * (.05 + Math.random() * .3);
      var y = cy < innerHeight / 2 ? innerHeight * (.55 + Math.random() * .25) : innerHeight * (.15 + Math.random() * .25);
      x = clamp(x, 12, innerWidth - r.width - 12); y = clamp(y, 70, innerHeight - r.height - 20);
      btn.style.transform = "translate(" + x.toFixed(0) + "px," + y.toFixed(0) + "px) rotate(" + ((Math.random() - .5) * 14).toFixed(0) + "deg)";
      if (!fine && hops < MAX) setTimeout(function () { jump(null); }, 650);
      if (!fine && hops >= MAX) setTimeout(home, 650);
    }
    if (fine) btn.addEventListener("pointerenter", jump);
    else if ("IntersectionObserver" in window) new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { o.disconnect(); setTimeout(function () { jump(null); }, 500); } }, { threshold: 1 }).observe(slot);
    addEventListener("scroll", function () { if (btn.classList.contains("flying") && !done && fine) { hops = MAX; home(); } }, { passive: true });
  }

  function initClock() {
    var el = $("#clock");
    var tick = function () { try { el.textContent = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Almaty" }).format(new Date()); } catch (e) { el.textContent = ""; } };
    tick(); setInterval(tick, 15000);
  }
  function initPortrait() {
    if (!SITE.photo) return;
    var box = $("#portrait"), img = new Image();
    img.alt = T.hero.first + " " + T.hero.last; img.onload = function () { box.hidden = false; }; img.src = SITE.photo; box.appendChild(img);
  }
  function runLoader(done) {
    var l = $("#loader"), bar = $(".loader__bar");
    if (reduce) { l.classList.add("done"); return done(); }
    var dur = store.get("seenIntro") ? 350 : 900, t0 = performance.now();
    (function step(now) {
      var k = clamp((now - t0) / dur, 0, 1);
      bar.style.setProperty("--lp", (1 - Math.pow(1 - k, 3)).toFixed(3));
      if (k < 1) return requestAnimationFrame(step);
      l.classList.add("done"); store.set("seenIntro", "1"); setTimeout(done, 150);
    })(t0);
  }

  function afterRender() {
    E.words = $$("#statementText .w");
    if (reduce) {
      var v = T.info.ring.v; $(".bigring__bar").setAttribute("stroke-dashoffset", (502.65 * (1 - v / 100)).toFixed(2)); $("#ringNum").textContent = v;
      $$(".bar__fill").forEach(function (b) { b.style.setProperty("--bp", 1); });
      setStage(3); $$(".scene").forEach(function (s) { s.classList.add("on"); });
    }
    if (TERM.started || reduce) termShow(TERM.tab, true); else if ($("#termOut")) termShow(TERM.tab, true);
    stage = -1;
    observeReveals(); layout(); update();
  }

  function init() {
    E.header = $("#header"); E.hero = $(".hero"); E.statement = $(".statement"); E.projects = $(".projects"); E.track = $("#projTrack");
    E.achieve = $(".achieve"); E.future = $(".future"); E.timeline = $(".timeline"); E.shout = $("#shout");
    E.ring = $("#ring"); E.ringBar = $(".bigring__bar"); E.ringNum = $("#ringNum"); E.bars = $("#bars");
    $("#lnkTelegram").href = SITE.links.telegram; $("#heroTg").href = SITE.links.telegram;
    $("#lnkGithub").href = SITE.links.github; $("#lnkEmail").href = "mailto:" + SITE.links.email;

    initTheme(); initLangMenu();
    setLang(detectLang(), false);
    initCards(); initTerm(); initMobileMenu(); initActiveNav();
    initCursor(); initBg(); initHover(); initRunaway(); initHeroWeight(); initRipple(); initClock(); initPortrait();
    loadGitHub();

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", function () { layout(); update(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); update(); });
    // Pause previews that scroll out of view
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { en.forEach(function (e) { if (!e.isIntersecting) $$(".pcard.playing").forEach(function (c) { setPlaying(c, false); }); }); }).observe(E.projects);

    runLoader(function () { root.classList.add("ready"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
