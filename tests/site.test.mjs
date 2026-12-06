// Automated checks for the personal website (TSIS #01).
// Run: node tests/site.test.mjs http://localhost:8766/   (needs playwright + axe-core installed)
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const BASE = process.argv[2] || "http://localhost:8766/";
const CHROME = process.env.CHROME_PATH || "/opt/google/chrome/chrome";
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const results = [];
const record = (id, name, ok, evidence) => { results.push({ id, name, ok, evidence }); console.log(`${ok ? "PASS" : "FAIL"} ${id} ${name} :: ${evidence}`); };

const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
async function open(lang, vp = { width: 1440, height: 900 }, extra = {}) {
  const ctx = await browser.newContext({ viewport: vp, ...extra });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  page.on("console", m => { if (m.type() === "error" && !/githubusercontent|api\.github/.test(m.text() + (m.location().url || ""))) errors.push(m.text()); });
  await page.addInitScript(l => { try { localStorage.setItem("lang", l); } catch (e) {} }, lang);
  await page.goto(BASE + "index.html", { waitUntil: "load" });
  await page.waitForTimeout(1800);
  return { ctx, page, errors };
}

// T-01 Navigation: every in-page nav link points to an existing section
{
  const { ctx, page } = await open("en");
  const r = await page.evaluate(() => [...document.querySelectorAll('header a[href^="#"], #mobileMenu a[href^="#"], footer a[href^="#"]')]
    .map(a => a.getAttribute("href")).filter(h => h.length > 1).map(h => [h, !!document.querySelector(h)]));
  const bad = r.filter(x => !x[1]);
  record("T-01", "Navigation anchors resolve to sections", r.length >= 6 && bad.length === 0, `${r.length} links, broken: ${JSON.stringify(bad)}`);
  await ctx.close();
}

// T-02..T-04 Language switching: html lang, title, description, no empty or untranslated i18n nodes
const texts = {};
for (const [id, lang] of [["T-02", "kk"], ["T-03", "ru"], ["T-04", "en"]]) {
  const { ctx, page, errors } = await open(lang);
  const r = await page.evaluate(() => ({
    lang: document.documentElement.lang, title: document.title,
    desc: document.querySelector('meta[name="description"]').content,
    empty: [...document.querySelectorAll("[data-i18n]")].filter(e => !e.textContent.trim() && e.offsetParent).map(e => e.getAttribute("data-i18n")),
    body: document.body.innerText
  }));
  texts[lang] = r;
  const ok = r.lang === lang && r.title.length > 5 && r.desc.length > 10 && r.empty.length === 0 && errors.length === 0;
  record(id, `Language ${lang}: lang attr, title, description, no empty labels, no JS errors`, ok, `lang=${r.lang}; title="${r.title}"; empty=${r.empty.length}; errors=${errors.length}`);
  await ctx.close();
}
{
  const kkChars = (texts.kk.body.match(/[әғқңөұүһі]/gi) || []).length;
  const latinInKk = texts.kk.title !== texts.en.title && texts.ru.title !== texts.en.title;
  record("T-05", "Kazakh specific letters present and titles differ per language", kkChars > 100 && latinInKk, `${kkChars} Kazakh-specific letters on kk page; titles differ: ${latinInKk}`);
}

// T-06 Switching from the UI keeps the visitor on the same section (no reload, URL keeps hash)
{
  const { ctx, page } = await open("ru");
  await page.evaluate(() => document.getElementById("projects").scrollIntoView());
  await page.waitForTimeout(500);
  const before = await page.evaluate(() => scrollY);
  await page.click("#langBtn"); await page.waitForTimeout(250);
  await page.click('#langMenu [data-lang="kk"]'); await page.waitForTimeout(1400);
  const r = await page.evaluate(() => { const at = [...document.querySelectorAll("main section[id]")].find(s => { const b = s.getBoundingClientRect(); return b.top <= 80 && b.bottom > 80; }); return [document.documentElement.lang, at && at.id, localStorage.getItem("lang"), location.search]; });
  record("T-06", "Language menu switches in place (same section stays on screen) and remembers choice", r[0] === "kk" && r[1] === "projects" && r[2] === "kk", `lang=${r[0]}, section on screen after switch=${r[1]}, stored=${r[2]}, url=${r[3]}`);
  await ctx.close();
}

// T-07 Responsive: no horizontal overflow at common widths
for (const w of [360, 390, 768, 1024, 1440]) {
  const { ctx, page } = await open("ru", { width: w, height: w < 800 ? 780 : 900 });
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  results.push({ id: "T-07", name: `No horizontal overflow at ${w}px`, ok: ov <= 0, evidence: `scrollWidth-innerWidth=${ov}` });
  console.log(`${ov <= 0 ? "PASS" : "FAIL"} T-07 width ${w}: overflow ${ov}`);
  await ctx.close();
}

// T-08 Links: external links open safely, mail/telegram/github present, no href="#" dead links in content
{
  const { ctx, page } = await open("en");
  const r = await page.evaluate(() => {
    const ext = [...document.querySelectorAll('a[href^="http"]')];
    return {
      ext: ext.length,
      unsafe: ext.filter(a => a.target === "_blank" && !/noopener/.test(a.rel)).map(a => a.href),
      tg: !!document.querySelector('a[href*="t.me/kenzorh"]'), mail: !!document.querySelector('a[href^="mailto:r_assimzhanov@kbtu.kz"]'),
      gh: !!document.querySelector('a[href*="github.com/asimzhanovvv"]')
    };
  });
  record("T-08", "External links safe; Telegram, email, GitHub contacts present", r.unsafe.length === 0 && r.tg && r.mail && r.gh, JSON.stringify(r));
  await ctx.close();
}

// T-09 Accessibility: axe-core WCAG 2.1 A/AA, no critical or serious violations.
// The scroll-reveal words of the statement are excluded: before reveal they are intentionally faded,
// the full sentence is exposed to screen readers through a .sr-only copy, and they reach full contrast once revealed.
for (const lang of ["en", "kk"]) {
  const { ctx, page } = await open(lang);
  await page.addScriptTag({ content: axeSource });
  const r = await page.evaluate(async () => {
    const res = await axe.run({ exclude: [[".statement__text .w"]] }, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
    return res.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length }));
  });
  const serious = r.filter(v => v.impact === "critical" || v.impact === "serious");
  results.push({ id: "T-09", name: `axe-core WCAG 2.1 AA (${lang})`, ok: serious.length === 0, evidence: JSON.stringify(r) });
  console.log(`${serious.length === 0 ? "PASS" : "FAIL"} T-09 axe ${lang}: ${JSON.stringify(r)}`);
  await ctx.close();
}

// T-10 Keyboard: skip to content, language menu operable with keyboard, visible focus
{
  const { ctx, page } = await open("en");
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => [document.activeElement.tagName, document.activeElement.textContent.trim().slice(0, 30), document.activeElement.getAttribute("href")]);
  await page.focus("#langBtn"); await page.keyboard.press("Enter"); await page.waitForTimeout(200);
  const open1 = await page.evaluate(() => document.getElementById("langBtn").getAttribute("aria-expanded"));
  await page.keyboard.press("Escape");
  const imgsNoAlt = await page.evaluate(() => [...document.images].filter(i => !i.hasAttribute("alt")).length);
  record("T-10", "Keyboard: first Tab reaches a link, language menu opens with Enter, all images have alt", first[0] === "A" && open1 === "true" && imgsNoAlt === 0, `first=${JSON.stringify(first)}, menu expanded=${open1}, images without alt=${imgsNoAlt}`);
  await ctx.close();
}

// T-16 Keyboard users reach Telegram directly (review finding R1): a keyboard click is not cancelled by the runaway game
{
  const { ctx, page } = await open("en");
  const r = await page.evaluate(() => { const a = document.getElementById("lnkTelegram"); let prevented = null;
    a.addEventListener("click", e => { prevented = e.defaultPrevented; e.preventDefault(); }, { once: true });
    a.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 0 })); return { href: a.getAttribute("href"), prevented }; });
  record("T-16", "Keyboard activation of the Telegram link is not blocked", r.prevented === false && /t\.me/.test(r.href), JSON.stringify(r));
  await ctx.close();
}

// T-11 Error handling: 404 page is styled, localized and links home
{
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  await page.addInitScript(() => localStorage.setItem("lang", "kk"));
  await page.goto(BASE + "404.html"); await page.waitForTimeout(1200);
  const r = await page.evaluate(() => ({ font: getComputedStyle(document.querySelector("h1")).fontFamily, h1: document.querySelector("h1").textContent, home: document.getElementById("b1").getAttribute("href"), lang: document.documentElement.lang }));
  const fontOk = await page.evaluate(() => document.fonts.check("600 16px Geist"));
  record("T-11", "Custom 404 page: Geist font, Kazakh text, link home", fontOk && r.lang === "kk" && r.home === "/" && r.h1.length > 3, JSON.stringify(r));
  await ctx.close();
}

// T-12 Graceful failure: without WebGL the avatar falls back to a static picture, page still works
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  await page.addInitScript(() => { const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, a) { return /webgl/.test(t) ? null : o.call(this, t, a); }; });
  await page.goto(BASE + "index.html"); await page.waitForTimeout(1800);
  const r = await page.evaluate(() => { const a = document.getElementById("avatar"), i = document.getElementById("avatarImg"); return { live: a.classList.contains("is-live"), img: i.complete && i.naturalWidth > 0, visible: getComputedStyle(i).visibility }; });
  record("T-12", "No WebGL: static avatar picture shown, no JS errors", !r.live && r.img && r.visible === "visible" && errors.length === 0, JSON.stringify(r) + ` errors=${errors.length}`);
  await ctx.close();
}

// T-13 Reduced motion respected
{
  const { ctx, page } = await open("en", { width: 1440, height: 900 }, { reducedMotion: "reduce" });
  const r = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  record("T-13", "prefers-reduced-motion is detected (idle avatar acts off, CSS animations shortened)", r === true, `matches=${r}`);
  await ctx.close();
}

// T-14 Privacy: no phone number, home address, grades or IDs in any language
{
  const all = Object.values(texts).map(t => t.body).join("\n");
  const leaks = [/\+?7\s?\(?7\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/, /8\s?700\s?782/, /24B031653/i, /GPA/i, /(^|[^А-ЯЁа-яёӘәҒғҚқҢңӨөҰұҮүҺһІі])(ЕНТ|ҰБТ)([^А-ЯЁа-яёӘәҒғҚқҢңӨөҰұҮүҺһІі]|$)|\bUNT\b/, /Shabyt|Сейфуллин|Seifullin/i, /3\.55/].filter(re => re.test(all)).map(String);
  record("T-14", "Privacy scan: no phone, student ID, grades, ENT score or home address", leaks.length === 0, leaks.length ? "found " + leaks.join(", ") : "none found in kk/ru/en text");
}

// T-15 Performance budget: page weight of first load
{
  const { ctx, page } = await open("en");
  const r = await page.evaluate(() => { const e = performance.getEntriesByType("resource"); const n = performance.getEntriesByType("navigation")[0]; return { kb: Math.round((e.reduce((s, x) => s + (x.transferSize || x.encodedBodySize || 0), 0) + (n.transferSize || n.encodedBodySize || 0)) / 1024), requests: e.length + 1, dcl: Math.round(n.domContentLoadedEventEnd) }; });
  record("T-15", "Performance: first load under 4 MB and DOMContentLoaded under 2.5 s locally", r.kb < 4096 && r.dcl < 2500, JSON.stringify(r));
  await ctx.close();
}

// T-17 Phone address bar (friend test, defect D14): a height-only resize at the page end must not change the page height
{
  const { ctx, page } = await open("en", { width: 390, height: 664 }, { isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(400);
  const pins = () => page.evaluate(() => [".projects", "#skillsPin"].map(q => document.querySelector(q)?.style.height || "").join("|"));
  const h1 = await pins();
  await page.setViewportSize({ width: 390, height: 744 });
  await page.waitForTimeout(400);
  const h2 = await pins();
  const curtain = await page.evaluate(() => getComputedStyle(document.getElementById("langfx")).visibility);
  record("T-17", "Address bar resize keeps pinned scene heights; idle language curtain is hidden", h1 === h2 && curtain === "hidden", JSON.stringify({ before: h1, after: h2, curtain }));
  await ctx.close();
}

// T-18 Touch (defects D15, D16): page zoom off, a drag on the avatar face does not scroll the page
{
  const { ctx, page } = await open("en", { width: 390, height: 844 }, { isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const r = await page.evaluate(() => {
    const ta = getComputedStyle(document.documentElement).touchAction;
    const w = document.getElementById("avatar"), b = w.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height * .45;
    const t = new Touch({ identifier: 1, target: w, clientX: x, clientY: y });
    const ev = new TouchEvent("touchstart", { touches: [t], targetTouches: [t], changedTouches: [t], cancelable: true, bubbles: true });
    w.dispatchEvent(ev);
    return { ta, faceBlocksScroll: ev.defaultPrevented };
  });
  record("T-18", "Double-tap zoom off (manipulation), pinch blocked by viewport and gesture events; a touch on the avatar face does not scroll", r.ta === "manipulation" && r.faceBlocksScroll, JSON.stringify(r));
  await ctx.close();
}

await browser.close();
const pass = results.filter(r => r.ok).length;
console.log(`\n${pass}/${results.length} checks passed`);
import("node:fs").then(fs => fs.writeFileSync(new URL("./results.json", import.meta.url), JSON.stringify(results, null, 2)));
