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
  function applyTheme(mode) {
    var t = mode === "dark" ? "dark" : "light";
    root.dataset.theme = t; root.dataset.mode = t;
    var mc = $('meta[name="theme-color"]'); if (mc) mc.content = t === "light" ? "#f5f5f3" : "#0a0a0b";
    if (T) { $("#themeTip").textContent = T.ui.theme + ": " + T.ui.themes[t]; $("#themeBtn").setAttribute("aria-pressed", t === "dark" ? "true" : "false"); }
  }
  function initTheme() {
    var btn = $("#themeBtn");
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      store.set("theme", next);
      var b = btn.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
      var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      if (!document.startViewTransition || reduce) { applyTheme(next); }
      else {
        root.classList.add("vt");
        var vt = document.startViewTransition(function () { applyTheme(next); });
        vt.ready.then(function () {
          root.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] },
            { duration: 750, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" });
        });
        vt.finished.then(function () { root.classList.remove("vt"); });
      }
      btn.classList.add("show"); clearTimeout(btn._t); btn._t = setTimeout(function () { btn.classList.remove("show"); }, 1200);
    });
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
      el.removeAttribute("aria-label");
      el.innerHTML = '<span class="sr-only">' + esc(text) + "</span>" + Array.from(text).map(function (ch, i) {
        return '<span class="mask" aria-hidden="true"><span class="ch" style="--i:' + i + '">' + esc(ch) + "</span></span>";
      }).join("");
    });
  }

  var HOT = /^(KBTU|КБТУ|ҚБТУ|AI|ИИ|ЖИ|frontend|фронтенд|detail|деталям|ұсақ-түйекке)/i;
  function splitWords() {
    var el = $("#statementText"), text = T.statement;
    el.removeAttribute("aria-label");
    el.innerHTML = '<span class="sr-only">' + esc(text) + "</span>" + text.split(/\s+/).map(function (w) {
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
      '<div class="pcard__media"><img class="poster" src="' + esc(p.poster) + '" alt="' + esc(p.name) + '" width="640" height="400" loading="lazy" decoding="async">' + play + "</div>" +
      '<div class="pcard__body"><div class="pcard__top"><span class="pcard__tag"><i></i>' + esc(x.tag) + "</span><span>" + pad2(i + 1) + "/" + pad2(SITE.projects.length) + "</span></div>" +
      '<h3 class="pcard__name">' + esc(p.name) + '</h3><p class="pcard__title">' + esc(x.title) + '</p><p class="pcard__text">' + esc(x.text) + "</p>" +
      '<div class="pcard__foot"><div class="pcard__stack">' + p.stack.map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") +
      '</div><div class="pcard__links">' + links + "</div></div></div></li>";
  }

  /* ================= v2: achievements icons ================= */
  var ACH_IC = [
    '<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4.5a2.5 2.5 0 0 0 2.6 4M17 6h2.5a2.5 2.5 0 0 1-2.6 4"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M10 4.5a2 2 0 0 1 4 0V6h4a1 1 0 0 1 1 1v4h-1.5a2 2 0 0 0 0 4H19v4a1 1 0 0 1-1 1h-4v-1.5a2 2 0 0 0-4 0V20H6a1 1 0 0 1-1-1v-4h1.5a2 2 0 0 0 0-4H5V7a1 1 0 0 1 1-1h4z"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 8h16l-1.5 11a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M2 7h12v9H2zM14 10h4l3.5 3.5V16H14"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>'
  ];

  /* ================= v4: hobbies as a typographic list ================= */
  function lifeCard(l, i) {
    var music = l.id === "music";
    return '<li class="hl__row reveal" data-id="' + esc(l.id) + '" style="--i:' + i + '">' +
      '<span class="hl__n">' + pad2(i + 1) + "</span>" +
      '<h3 class="hl__t"><span class="hl__word">' + esc(l.t) + "</span></h3>" +
      '<p class="hl__d">' + esc(l.d) + "</p>" +
      '<span class="hl__tags">' + (l.tags || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") +
      (music ? '<button type="button" class="hl__play" id="hlPlay" aria-label="Play"><svg class="i-play" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg><svg class="i-pause" viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg><span class="hl__eq"><i></i><i></i><i></i><i></i></span></button>' : "") + "</span>" +
      "</li>";
  }
  var life = { audio: null };
  function initLife() {
    var list = $("#lifeGrid"), fl = $("#hlFloat"), photos = SITE.hobbyPhotos || {};
    // Hover photo that follows the cursor (only rows that have a photo)
    if (fine && !reduce && fl) {
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      var loop = function () { cx = lerp(cx, tx, .16); cy = lerp(cy, ty, .16); fl.style.transform = "translate(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px)"; raf = fl.classList.contains("on") ? requestAnimationFrame(loop) : 0; };
      $$(".hl__row", list).forEach(function (row) {
        var src = photos[row.dataset.id];
        row.addEventListener("pointerenter", function (e) {
          if (!src) return;
          fl.innerHTML = '<img src="' + esc(src) + '" alt="">'; tx = cx = e.clientX; ty = cy = e.clientY;
          fl.classList.add("on"); if (!raf) raf = requestAnimationFrame(loop);
        });
        row.addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; });
        row.addEventListener("pointerleave", function () { fl.classList.remove("on"); });
      });
    }
    // Touch: the row in the middle of the screen gets the inverted look
    // Music row: real track if configured
    var b = $("#hlPlay"), M = SITE.music || {};
    if (!b) return;
    if (life.audio) { life.audio.pause(); life.audio = null; }
    if (!M.src) { b.remove(); return; }
    var a = new Audio(); a.preload = "none"; a.src = M.src; life.audio = a;
    var row = b.closest(".hl__row");
    var set = function (on) { row.classList.toggle("is-playing", on); b.setAttribute("aria-label", on ? "Pause" : "Play"); };
    b.addEventListener("click", function () { if (a.paused) { var pr = a.play(); if (pr && pr.catch) pr.catch(function () { set(false); }); set(true); } else { a.pause(); set(false); } });
    a.addEventListener("ended", function () { set(false); });
  }

  /* ================= v4: graduation poster card with a rolling year ================= */
  function renderCalendar() {
    var C = T.future.calendar, ys = ["2024", "2025", "2026", "2027", "2028"];
    var col = ["4", "5", "6", "7", "8"].map(function (d) { return "<i>" + d + "</i>"; }).join("");
    $("#cal").innerHTML =
      '<div class="gc__top"><span>' + esc(C.lines[0]) + " · " + esc(C.lines[1]) + '</span><span class="gc__badge">' + esc(C.lines[2]) + "</span></div>" +
      '<div class="gc__year"><span class="sr-only">2028</span><span aria-hidden="true">202</span><span class="gc__roll" aria-hidden="true"><span class="gc__col">' + col + "</span></span></div>" +
      '<div class="gc__track"><span class="gc__fill"></span><span class="gc__dot"></span></div>' +
      '<ol class="gc__years">' + ys.map(function (y, k) { return '<li style="--k:' + k + '"' + (k === 4 ? ' class="end"' : "") + "><b>" + y + "</b>" + (k === 4 ? "<span>" + esc(C.month) + "</span>" : "") + "</li>"; }).join("") + "</ol>";
  }

  /* ================= v2: Telegram client ================= */
  function fmtK(n) { return n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1e4 ? Math.round(n / 1e3) + "K" : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(n); }
  var tgState = { counts: null, mine: -1 };
  function renderTg() {
    var g = T.future.tg, E2 = SITE.emoji;
    if (!tgState.counts) tgState.counts = SITE.reactions.map(function (r) { return r[1]; });
    var avs = SITE.tgAvatar || SITE.durovPhoto, ava = avs ? '<img src="' + esc(avs) + '" alt="" width="38" height="38" loading="lazy" decoding="async">' : "R";
    var verified = '<svg class="tgc__ver" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.6 2 3.3-.2.9 3.2 2.8 1.8-1.1 3.1 1.1 3.1-2.8 1.8-.9 3.2-3.3-.2-2.6 2-2.6-2-3.3.2-.9-3.2-2.8-1.8 1.1-3.1-1.1-3.1 2.8-1.8.9-3.2 3.3.2z"/><path class="ck" d="m8 12.3 2.7 2.7L16.3 9.4"/></svg>';
    $("#tgc").innerHTML = '<div class="tgc__win">' +
      '<div class="tgc__bar"><span class="tgc__dots"><i></i><i></i><i></i></span><span>Telegram</span></div>' +
      '<div class="tgc__head"><svg class="tgc__ic" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><span class="tgc__ava">' + ava + '</span><div class="tgc__who"><b>' + esc(g.name) + verified + "</b><span>" + esc(g.sub) + '</span></div><svg class="tgc__ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg><svg class="tgc__ic" viewBox="0 0 24 24"><circle cx="12" cy="5.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="18.5" r="1.2"/></svg></div>' +
      '<div class="tgc__chat"><div class="tgc__post">' +
        '<div class="tgc__photo">' + (SITE.durovPhoto ? '<img src="' + esc(SITE.durovPhoto) + '" alt="" width="920" height="484" loading="lazy" decoding="async">' : "<span>" + esc(g.photo) + "</span>") + "</div>" +
        '<div class="tgc__text"><p>' + esc(g.m1) + "</p><p>" + esc(g.m2) + '</p><div class="tgc__meta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' + esc(g.views) + "<span>" + esc(g.time) + "</span></div></div>" +
        '<div class="tgc__reacts">' + SITE.reactions.map(function (r, i) { return '<button type="button" class="tgc__r' + (tgState.mine === i ? " mine" : "") + '" data-r="' + i + '" style="--i:' + i + '"><img src="' + E2[r[0]] + '" alt="' + esc(r[0]) + '" width="20" height="20" loading="lazy" decoding="async"><b>' + fmtK(tgState.counts[i]) + "</b></button>"; }).join("") + "</div>" +
        '<div class="tgc__comment"><span>' + esc(g.comment) + '</span><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></div>' +
      '</div><div class="tgc__fly" aria-hidden="true"></div></div>' +
      '<div class="tgc__foot">' + esc(g.mute) + "</div></div>";
    $$("#tgc .tgc__r").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.dataset.r, prev = tgState.mine;
        if (prev > -1) { tgState.counts[prev]--; var pb = $('#tgc .tgc__r[data-r="' + prev + '"]'); pb.classList.remove("mine"); $("b", pb).textContent = fmtK(tgState.counts[prev]); }
        if (prev !== i) { tgState.mine = i; tgState.counts[i]++; b.classList.add("mine"); $("b", b).textContent = fmtK(tgState.counts[i]); for (var k = 0; k < 6; k++) flyEmoji(i, b, k * 70); }
        else tgState.mine = -1;
        b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
      });
    });
  }
  function flyEmoji(i, from, delay) {
    var box = $("#tgc .tgc__fly"); if (!box || reduce) return;
    setTimeout(function () {
      var r = from.getBoundingClientRect(), br = box.getBoundingClientRect(), img = document.createElement("img");
      img.src = SITE.emoji[SITE.reactions[i][0]]; img.alt = ""; img.width = img.height = 28;
      img.style.left = (r.left - br.left + r.width * .3 + (Math.random() - .5) * 30) + "px"; img.style.top = (r.top - br.top) + "px";
      img.style.setProperty("--dx", ((Math.random() - .5) * 120).toFixed(0) + "px"); img.style.setProperty("--rot", ((Math.random() - .5) * 60).toFixed(0) + "deg");
      box.appendChild(img); setTimeout(function () { img.remove(); }, 1500);
    }, delay || 0);
  }
  var tgLive = {
    on: false, t: null,
    start: function () {
      tgLive.on = true; if (tgLive.t || reduce) return;
      tgLive.t = setInterval(function () {
        var btns = $$("#tgc .tgc__r"); if (!btns.length) return;
        var i = Math.floor(Math.pow(Math.random(), 1.6) * btns.length);
        tgState.counts[i] += 80 + Math.floor(Math.random() * 900);
        $("b", btns[i]).textContent = fmtK(tgState.counts[i]);
        flyEmoji(i, btns[i]);
      }, 520);
    },
    stop: function () { tgLive.on = false; clearInterval(tgLive.t); tgLive.t = null; }
  };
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
    $("#eduChips").innerHTML = T.education.chips.map(function (c, i) { return '<li style="--i:' + i + '">' + esc(c) + "</li>"; }).join("");
    var P = T.education.progress;
    $("#degYears").innerHTML = "<li>" + esc(P.start) + "</li><li>" + esc(P.end) + "</li>";
    $(".degree__track").innerHTML = Array.apply(null, Array(8)).map(function (_, k) { return '<i style="--k:' + k + '"></i>'; }).join("");
    $("#langs").innerHTML = T.education.langs.map(function (l) {
      return '<li><div class="lang-row"><b>' + esc(l.name) + "</b><span>" + esc(l.level) + '</span></div><div class="lang-bar"><i style="--v:' + l.v + '%"></i></div></li>';
    }).join("");

    $("#projTrack").innerHTML = SITE.projects.map(projectCard).join("");
    $("#moreList").innerHTML = SITE.more.map(function (id, i) {
      var m = T.projects.more[id];
      return '<li class="more__item reveal"><span class="more__i">' + pad2(i + SITE.projects.length + 1) + '</span><h4 class="more__name">' + esc(m.name) + '</h4><p class="more__text">' + esc(m.text) + "</p></li>";
    }).join("");

    $("#achList").innerHTML = T.achievements.items.map(function (a, i) {
      return '<li class="ach ach--' + i + '"><span class="ach__ic" aria-hidden="true">' + ACH_IC[i % ACH_IC.length] + '</span><span class="ach__tag">' + esc(a.tag || "") + '</span><p class="ach__k">' + esc(a.k) + '</p><div><h3 class="ach__t">' + esc(a.title) + '</h3><p class="ach__d">' + esc(a.text) + "</p></div></li>";
    }).join("");

    var names = T.studies.items.map(function (s) { return s.name.replace(/\s*\(.*\)$/, ""); }), half = Math.ceil(names.length / 2);
    var row = function (a) { var h = a.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join(""); return h + h; };
    $("#marquee1").innerHTML = row(names.slice(0, half));
    $("#marquee2").innerHTML = row(names.slice(half));
    $("#studyGrid").innerHTML = T.studies.items.map(function (s, i) {
      return '<li class="study reveal"><div class="study__top"><span class="study__code">' + esc(s.code) + '</span><span class="study__i">' + pad2(i + 1) + '</span></div><h3 class="study__n">' + esc(s.name) + '</h3><p class="study__d">' + esc(s.text) + "</p></li>";
    }).join("");

    $("#lifeGrid").innerHTML = T.life.items.map(lifeCard).join("");
    $("#extraList").innerHTML = T.life.extra.map(function (e, i) { return '<li class="extra__item reveal" style="--i:' + i + '"><span class="extra__n">' + pad2(i + 1) + "</span><p>" + esc(e) + "</p></li>"; }).join("");
    initLife();

    // Future story
    $("#steps").innerHTML = T.future.steps.map(function (s, i) {
      return '<li class="step" data-i="' + i + '"><span class="step__n">' + pad2(i + 1) + "</span><div><b><small>" + esc(s.k) + "</small>" + esc(s.t) + "</b><p>" + esc(s.d) + "</p></div></li>";
    }).join("");
    $("#teams").innerHTML = SITE.companies.map(function (c, i) {
      var ang = i * 2.4, dist = 220 + (i % 3) * 60;
      return '<li class="team" style="--i:' + i + ";--sx:" + Math.round(Math.cos(ang) * dist) + "px;--sy:" + Math.round(Math.sin(ang) * dist * .7) + "px;--sr:" + ((i % 2 ? 1 : -1) * (12 + i * 3)) + 'deg"><a href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer"><span class="team__logo"><img src="' + (c.logo ? esc(c.logo) : "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(c.domain) + "&amp;sz=64") + '" alt="" width="32" height="32" loading="lazy" decoding="async" data-fallback="' + esc(c.name.charAt(0)) + '"></span>' + esc(c.name) + '<span class="team__go">↗</span></a></li>';
    }).join("");
    $$("#teams img").forEach(function (img) { img.addEventListener("error", function () { img.replaceWith(document.createTextNode(img.dataset.fallback)); }); });
    renderCalendar(); renderTg(); sceneHeads();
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
      '<div class="gh__me"><img src="' + esc(d.avatar) + '" alt="" width="64" height="64" loading="lazy" decoding="async"><div><b>' + esc(d.name || d.login) + "</b><span>@" + esc(d.login) + "</span></div></div>" +
      '<div class="gh__stats"><span><b>' + esc(+d.repos || 0) + "</b> " + esc(g.repos) + "</span>" + (d.followers != null ? "<span><b>" + esc(+d.followers || 0) + "</b> " + esc(g.followers) + "</span>" : "") + "</div>" +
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
        ghData = { login: me.login, name: me.name, avatar: /^https:\/\/avatars\.githubusercontent\.com\//.test(me.avatar_url || "") ? me.avatar_url : "https://github.com/" + u + ".png?size=120", repos: me.public_repos, followers: me.followers, langs: langs,
          list: repos.slice(0, 5).map(function (r) { return { n: r.name, l: r.language }; }) };
        renderGitHub();
      }).catch(function () { /* keep the static fallback */ });
  }

  function setLang(lang, animate) {
    T = SITE.i18n[lang] || SITE.i18n.ru;
    var apply = function () {
      /* remember which section the visitor is reading, so a re-render does not move them */
      var secs = $$("main section[id]"), anchor = null, off = 0;
      for (var si = 0; si < secs.length; si++) { var rr = secs[si].getBoundingClientRect(); if (rr.top <= 80 && rr.bottom > 80) { anchor = secs[si]; off = 80 - rr.top; break; } }
      current = lang; root.lang = lang;
      document.title = T.meta.title;
      var md = $('meta[name="description"]'); if (md) md.content = T.meta.description;
      $$("[data-i18n]").forEach(function (el) { var v = get(T, el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
      $$("[data-i18n-attr]").forEach(function (el) {
        el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) { var kv = pair.split(":"), v = get(T, kv[1]); if (v) el.setAttribute(kv[0], v); });
      });
      splitHero(); splitWords(); render(); rotate(true); italicize();
      $("#langCode").textContent = lang.toUpperCase(); $("#langBtn").setAttribute("aria-label", lang.toUpperCase() + " · " + T.ui.language);
      $$("#langMenu [data-lang]").forEach(function (li) { li.setAttribute("aria-selected", li.dataset.lang === lang ? "true" : "false"); });
      applyTheme(root.dataset.theme);
      store.set("lang", lang);
      try { var url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url.pathname + url.search + url.hash); } catch (e) { /* file:// */ }
      afterRender();
      if (anchor) {
        var keep = function () { var top = anchor.getBoundingClientRect().top + scrollY; window.scrollTo({ top: Math.max(0, top - 80 + Math.min(off, anchor.offsetHeight - 1)), behavior: "instant" }); };
        keep(); requestAnimationFrame(function () { keep(); requestAnimationFrame(keep); });
      }
      if (S.inited) initPortrait();
      var hint = $("#tgHint"); if (hint.classList.contains("show")) hint.textContent = T.ui.caught;
      if (tgLive.on) tgLive.start();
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
    var choose = function (o, kb) { close(!!kb); if (o.dataset.lang !== current) setLang(o.dataset.lang, true); };
    btn.addEventListener("click", function () { wrap.classList.contains("open") ? close() : open(); });
    btn.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); } });
    opts.forEach(function (o, i) {
      o.addEventListener("click", function () { choose(o, false); });
      o.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); opts[(i + opts.length - 1) % opts.length].focus(); }
        else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(o, true); }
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
    if (E.skillsPin) {
      if (desktop() || reduce) { E.skillsPin.style.height = ""; E.studyGrid.style.transform = ""; }
      else { E.skillsPin.style.height = ""; E.studyGrid.style.transform = ""; }
    }
    // Phones: projects and skills are plain swipe carousels (no pinned scroll), so scrolling up and down never stalls
    if (!desktop()) { E.projects.style.removeProperty("height"); E.projects.dataset.dist = 0; return; }
    if (reduce) { E.projects.style.height = ""; return; }
    var dist = Math.max(0, E.track.scrollWidth - innerWidth);
    E.projects.dataset.dist = dist;
    E.projects.style.setProperty("height", (dist + S.vh * (desktop() ? 1.25 : 1.1)) + "px", "important");
  }

  var stage = -1, codeTyped = false;
  function setStage(s) {
    if (s === stage) return; stage = s;
    $$(".scene", E.future).forEach(function (sc) { var i = +sc.dataset.s; sc.classList.toggle("on", i === s); sc.classList.toggle("past", i < s); });
    $$(".step", E.future).forEach(function (st) { st.classList.toggle("on", +st.dataset.i <= s); st.classList.toggle("cur", +st.dataset.i === s); });
    if (s === 2 && !codeTyped) typeCode();
    if (s === 3) tgLive.start(); else tgLive.stop();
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

    if (!reduce) {
      var hp = clamp(S.y / S.vh, 0, 1);
      if (hp !== S.hp) { S.hp = hp; heroLines(hp); }
      var p = progress(E.statement), n = Math.floor(clamp(p * 1.25, 0, 1) * E.words.length);
      for (var i = 0; i < E.words.length; i++) E.words[i].classList.toggle("on", i < n);

      var sr = E.shout.getBoundingClientRect(), sp = clamp((S.vh - sr.top) / (S.vh + sr.height), 0, 1);
      $$("span", E.shout).forEach(function (s, i) { s.style.setProperty("--sx", ((i % 2 ? 1 : -1) * (.5 - sp) * 36).toFixed(2) + "vw"); });

      var rv = T.info.ring.v, rk = ease(enter(E.ring, .4));
      E.ringBar.setAttribute("stroke-dashoffset", (502.65 * (1 - rv / 100 * rk)).toFixed(2));
      E.ringNum.textContent = Math.round(rv * rk);
      var bp = ease(enter(E.bars, .45));
      $$(".bar__fill", E.bars).forEach(function (b, i) { b.style.setProperty("--bp", clamp(bp * 1.2 - i * .07, 0, 1).toFixed(3)); });

      var pp = progress(E.projects), e = clamp((pp - .06) / .86, 0, 1);
      E.track.style.setProperty("--tx", (-lerp(e, ease(e), .3) * (+E.projects.dataset.dist || 0)).toFixed(1) + "px");
      if (desktop()) E.projects.style.setProperty("--pp", e.toFixed(3));
      if (!fine) { autoPlay(); centreRow(); skillsScroll(); }
      if (desktop()) {
        var ap = progress(E.achieve);
        E.achieve.style.setProperty("--a1", clamp(ap / .35, 0, 1).toFixed(3));
        E.achieve.style.setProperty("--a2", clamp((ap - .22) / .18, 0, 1).toFixed(3));
        $$(".ach", E.achieve).forEach(function (a, i) { a.classList.toggle("on", ap > .4 + i * .07); });
      }

      var fp = progress(E.future);
      E.future.style.setProperty("--fp", fp.toFixed(3));
      E.statement.classList.toggle("cue-off", p > .92);
      E.projects.classList.toggle("cue-off", e > .94);
      var fr = E.future.getBoundingClientRect();
      if (desktop()) setStage(fr.top > S.vh * .35 ? -1 : Math.min(3, Math.floor(fp * 4 * .999)));
      var dk = ease(enter(E.degree, .45)), dv = T.info.ring.v;
      E.degree.style.setProperty("--dp", (dv / 100 * dk).toFixed(4)); E.degPct.textContent = Math.round(dv * dk);

      var tl = E.timeline.getBoundingClientRect();
      E.timeline.style.setProperty("--tl", clamp((S.vh * .65 - tl.top) / tl.height, 0, 1).toFixed(3));
    }
    S.lastY = S.y;
  }
  /* Touch: the card closest to the screen centre plays its preview */
  var apIdx = -1;
  function autoPlay() {
    var r = E.projects.getBoundingClientRect(), cards = $$(".pcard", E.track), best = -1, bd = 1e9;
    if (r.top > S.vh * .3 || r.bottom < S.vh * .7) { if (apIdx > -1) { setPlaying(cards[apIdx], false); apIdx = -1; } return; }
    cards.forEach(function (c, i) { var b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - innerWidth / 2); if (d < bd) { bd = d; best = i; } });
    if (best !== apIdx && bd < innerWidth * .3) { apIdx = best; setPlaying(cards[best], true); }
  }
  function heroLines(hp) {
    var a = $(".hero__line--a"), b = $(".hero__line--b"), k = innerWidth * (desktop() ? .26 : .2);
    if (a) a.style.transform = "translate3d(" + (-hp * k).toFixed(1) + "px,0,0)";
    if (b) b.style.transform = "translate3d(" + (hp * k).toFixed(1) + "px,0,0)";
  }
  /* Touch: skills carousel moves sideways while you scroll down */
  function skillsScroll() {
    return; /* phones use native swipe now, see initSkillSwipe */
    var pin = E.skillsPin; if (!pin || desktop() || reduce) return;
    var dist = +pin.dataset.dist || 0, r = pin.getBoundingClientRect();
    var t = clamp(-r.top / Math.max(1, r.height - S.vh), 0, 1);
    E.studyGrid.style.transform = "translate3d(" + (-t * dist).toFixed(1) + "px,0,0)";
    pin.classList.toggle("cue-off", t > .95);
    var cards = $$(".study", E.studyGrid), best = null, bd = 1e9;
    cards.forEach(function (c) { var b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - innerWidth / 2); if (d < bd) { bd = d; best = c; } });
    cards.forEach(function (c) { c.classList.toggle("active", c === best); });
  }
  /* Touch: one hobby row at a time, the one nearest the screen centre */
  function centreRow() {
    var rows = $$("#lifeGrid .hl__row"), best = null, bd = S.vh * .22;
    rows.forEach(function (r) { var b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - S.vh / 2); if (d < bd) { bd = d; best = r; } });
    rows.forEach(function (r) { r.classList.toggle("active", r === best); });
  }
  /* Touch: the skill card in the middle of the carousel fills with the accent */
  /* Phones: plans become a simple sequence, each scene plays when it scrolls in */
  function initPlansFlow() {
    if (desktop() || reduce || !("IntersectionObserver" in window)) return;
    E.future.classList.add("plans-flow");
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        var s = +e.target.dataset.s;
        if (e.isIntersecting) {
          e.target.classList.add("on");
          if (s === 2 && !codeTyped) typeCode();
          if (s === 3) tgLive.start();
        } else if (s === 3) tgLive.stop();
      });
    }, { threshold: .25 });
    $$(".scene", E.future).forEach(function (sc) { io.observe(sc); });
  }
  function sceneHeads() {
    $$(".scene", E.future).forEach(function (sc) {
      var st = T.future.steps[+sc.dataset.s]; if (!st) return;
      var h = $(".scene__head", sc); if (!h) { h = document.createElement("div"); h.className = "scene__head"; sc.insertBefore(h, sc.firstChild); }
      h.innerHTML = "<small>" + esc(st.k) + "</small><b>" + esc(st.t) + "</b><p>" + esc(st.d) + "</p>";
    });
  }
  function initSkillSwipe() {
    if (fine) return;
    var g = $("#studyGrid"), raf = 0;
    var pick = function () {
      raf = 0;
      var cards = $$(".study", g), gr = g.getBoundingClientRect(), mid = gr.left + gr.width / 2, best = null, bd = 1e9;
      cards.forEach(function (c) { var b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = c; } });
      cards.forEach(function (c) { c.classList.toggle("active", c === best); });
    };
    g.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(pick); }, { passive: true });
    var tr = E.track, rafP = 0;
    tr.addEventListener("scroll", function () {
      if (rafP) return;
      rafP = requestAnimationFrame(function () { rafP = 0; var m = tr.scrollWidth - tr.clientWidth; E.projects.style.setProperty("--pp", (m > 0 ? tr.scrollLeft / m : 0).toFixed(3)); autoPlay(); });
    }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { if (en[0].isIntersecting) pick(); }, { threshold: .5 }).observe(g);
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
    var red = root.dataset.theme === "light" ? "154,15,39" : "226,46,68";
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

  /* Telegram button: escapes 4 times (hover or tap), then comes back and lets you click */
  function initRunaway() {
    var btn = $("#lnkTelegram"), slot = $("#tgSlot"), hint = $("#tgHint"), sec = $("#contact"), hops = 0, MAX = 2, caught = false, lock = false;
    if (reduce) return;
    function home() {
      caught = true; btn.classList.add("returning");
      btn.style.transform = "";
      setTimeout(function () {
        btn.classList.remove("returning"); btn.classList.add("caught");
        hint.textContent = T.ui.caught; hint.classList.add("show");
      }, 520);
    }
    function escape(px, py) {
      if (caught || lock) return;
      lock = true; setTimeout(function () { lock = false; }, 260);
      hops++;
      var h = slot.getBoundingClientRect(), s = sec.getBoundingClientRect(), bw = h.width, bh = h.height;
      var L = Math.max(s.left, 0) + 16, R = Math.min(s.right, innerWidth) - bw - 16;
      var Tp = Math.max(s.top, 84) + 10, B = Math.min(s.bottom, innerHeight) - bh - 16;
      var ph = $("#photo2"), em = $("#lnkEmail"), pr = ph ? ph.getBoundingClientRect() : null, er = em ? em.getBoundingClientRect() : null;
      if (pr) Tp = Math.max(Tp, pr.top);
      if (er) B = Math.min(B, er.top - bh - 14);
      if (B < Tp) { Tp = Math.max(84, B - 200); }
      if (B < Tp) { Tp = Math.max(84, h.top - 160); B = Math.min(innerHeight - bh - 16, h.top + 160); }
      var best = null, ok = [];
      for (var k = 0; k < 30; k++) {
        var x = L + Math.random() * Math.max(0, R - L), y = Tp + Math.random() * Math.max(0, B - Tp);
        var d = Math.hypot(x + bw / 2 - px, y + bh / 2 - py), c = { x: x, y: y, d: d };
        if (!best || d > best.d) best = c;
        if (d > Math.min(170, innerWidth * .3)) ok.push(c);
      }
      if (ok.length) best = ok[Math.floor(Math.random() * ok.length)];
      btn.classList.add("flying");
      btn.style.transform = "translate(" + (best.x - h.left).toFixed(0) + "px," + (best.y - h.top).toFixed(0) + "px) rotate(" + ((Math.random() - .5) * 16).toFixed(0) + "deg)";
      if (hops >= MAX) setTimeout(home, 950);
    }
    btn.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") escape(e.clientX, e.clientY); });
    btn.addEventListener("pointerdown", function (e) { if (!caught) { e.preventDefault(); escape(e.clientX, e.clientY); } });
    /* keyboard activation (detail === 0) always opens Telegram: the game is only for mouse and touch */
    btn.addEventListener("click", function (e) { if (!caught && e.detail !== 0) { e.preventDefault(); escape(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2); } });
  }
  function photoSlot(box, src, label) {
    if (!box) return;
    var ph = function () { box.classList.add("is-empty"); box.innerHTML = '<span class="ph__in"><b>RA</b><small>' + esc(label) + "</small></span>"; };
    if (!src) return ph();
    var img = new Image(); img.alt = T.hero.first + " " + T.hero.last; img.decoding = "async"; img.width = img.height = box.id === "portrait" ? 480 : 300;
    img.onload = function () { box.classList.remove("is-empty"); box.innerHTML = ""; box.appendChild(img); };
    img.onerror = ph; img.src = src;
  }
  function initPortrait() {
    if (!E.portrait) { E.portrait = $("#portrait"); E.portrait.addEventListener("click", function () { E.portrait.classList.toggle("zoom"); }); }
    /* the hero photo is replaced by the living avatar; the figure stays out of the heading */
    if (!E.portrait.dataset.done) { E.portrait.dataset.done = 1; photoSlot(E.portrait, SITE.photo, T.ui.photo); }
    photoSlot($("#photo2"), SITE.photo2, T.ui.photo);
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
    $("#fTg").href = SITE.links.telegram; $("#fGh").href = SITE.links.github; $("#fMail").href = "mailto:" + SITE.links.email;
    E.degree = $("#degree"); E.degPct = $("#degPct"); E.skillsPin = $("#skillsPin"); E.studyGrid = $("#studyGrid");

    initTheme(); initLangMenu();
    setLang(detectLang(), false);
    initCards(); initTerm(); initSkillSwipe(); initPlansFlow(); initMobileMenu(); initActiveNav();
    initCursor(); initBg(); initHover(); initRunaway(); initHeroWeight(); initRipple(); initPortrait(); S.inited = true;
    loadGitHub();

    addEventListener("scroll", onScroll, { passive: true });
    // Phones fire resize when the address bar shows or hides near the page end.
    // Re-measuring the pinned scenes then changes the page height and the
    // footer jumps up and down, so only width changes trigger a new layout.
    var lastW = innerWidth;
    addEventListener("resize", function () { if (!desktop() && innerWidth === lastW) return; lastW = innerWidth; layout(); update(); });
    // iOS Safari ignores touch-action for pinch, so block its gesture events.
    ["gesturestart", "gesturechange"].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); update(); });
    // Pause previews that scroll out of view
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { en.forEach(function (e) { if (!e.isIntersecting) $$(".pcard.playing").forEach(function (c) { setPlaying(c, false); }); }); }).observe(E.projects);

    runLoader(function () { root.classList.add("ready"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
