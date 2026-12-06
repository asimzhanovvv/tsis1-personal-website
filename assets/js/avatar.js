/* Living avatar: a 3D cartoon head on a soft WebGL sheet.
   Every gaze, blink and expression is a separate, pixel-aligned picture;
   the code only picks which one to show and lets the skin stretch. */
(function () {
  "use strict";
  var wrap = document.getElementById("avatar");
  if (!wrap) return;
  var canvas = document.getElementById("avatarGl"), fallback = document.getElementById("avatarImg");

  var NAMES = ["rest", "closed", "half", "w", "e", "n", "s", "ne", "nw", "se", "sw", "shock", "winkl", "winkr", "grin", "laugh", "kiss", "angry", "ouch", "hearts", "dizzy", "tongue"];
  var COLS = 5, ROWS = 5, CELL = 1 / COLS;
  var small = innerWidth < 760;
  var BASE = window.AVATAR_BASE || "assets/img/avatar/";
  var ATLAS = BASE + (small ? "atlas-448.webp" : "atlas-768.webp");
  var IDS = {}; NAMES.forEach(function (n, i) { IDS[n] = i; });
  window.AVATAR_IDS = IDS;
  /* desktop: sit on top of the second name line, to the right of the first */
  function place() {
    var lb = document.querySelector(".hero__line--b"), box = wrap.offsetParent;
    if (innerWidth <= 820 || !lb || !box) { wrap.style.removeProperty("--av-top"); return; }
    var size = Math.min(innerWidth * .36, innerHeight * .56, 540);
    var top = lb.getBoundingClientRect().top - box.getBoundingClientRect().top;
    wrap.style.setProperty("--av-s", size + "px");
    wrap.style.setProperty("--av-top", (top - size * .9) + "px");
    if (window.measureAv) window.measureAv();
  }
  place(); addEventListener("resize", place); addEventListener("load", function () { setTimeout(function () { if (window.measureAv) window.measureAv(); }, 50); }); addEventListener("load", place); setTimeout(place, 800);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  if (fallback) {
    fallback.onerror = function () { wrap.classList.add("is-off"); };
    fallback.src = BASE + "rest.webp";
  }

  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gl = canvas && canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!gl) return;

  var RING = ["e", "ne", "n", "nw", "w", "sw", "s", "se"];
  var OVER = 1.7, N = small ? 32 : 40, M = N + 1, SPAN = OVER / N, ORIGIN = .5 - OVER / 2;
  var WOBBLE = 2.3 * 2 * Math.PI, REACH = .085 / SPAN, C = REACH * WOBBLE, GAMMA = 2 * .14 * WOBBLE, NU = .2 * C;

  var VS = "attribute vec2 a,d;attribute float s;varying vec2 vUv;varying float vS;uniform vec2 lean;uniform float overS;" +
    "void main(){vUv=a;vS=s;vec2 p=a+d+lean;gl_Position=vec4(vec2(p.x-.5,.5-p.y)*2./overS,0.,1.);}";
  var FS = "precision highp float;varying vec2 vUv;varying float vS;uniform sampler2D atlas;uniform vec3 offA,offB;uniform float fade;" +
    "void main(){if(vUv.x<0.||vUv.y<0.||vUv.x>1.||vUv.y>1.){gl_FragColor=vec4(0.);return;}" +
    "vec2 q=clamp(vUv,.002,.998);vec4 c=mix(texture2D(atlas,offA.xy+q*offA.z),texture2D(atlas,offB.xy+q*offB.z),fade);if(c.a<.03){gl_FragColor=vec4(0.);return;}gl_FragColor=vec4(c.rgb*vS,c.a);}";
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr); gl.useProgram(pr);
  var U = {};
  ["lean", "atlas", "offA", "offB", "fade", "overS"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  gl.uniform1f(U.overS, OVER); gl.uniform1i(U.atlas, 0);

  /* ---- the sheet: damped wave equation on each node's displacement ---- */
  var count = M * M, ux = new Float32Array(count), uy = new Float32Array(count), vx = new Float32Array(count), vy = new Float32Array(count);
  var rest = new Float32Array(count * 2), dyn = new Float32Array(count * 3).map(function (v, n) { return n % 3 === 2 ? 1 : 0; }), sx = new Float32Array(count), sy = new Float32Array(count);
  var j, i, k;
  for (j = 0, k = 0; j < M; j++) for (i = 0; i < M; i++) { rest[k++] = ORIGIN + i * SPAN; rest[k++] = ORIGIN + j * SPAN; }
  var idx = new Uint16Array(N * N * 6);
  for (j = 0, k = 0; j < N; j++) for (i = 0; i < N; i++) { var a0 = j * M + i, b0 = a0 + 1, c0 = a0 + M, d0 = c0 + 1; idx[k++] = a0; idx[k++] = c0; idx[k++] = b0; idx[k++] = b0; idx[k++] = c0; idx[k++] = d0; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, rest, gl.STATIC_DRAW);
  var aa = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(aa); gl.vertexAttribPointer(aa, 2, gl.FLOAT, false, 0, 0);
  var dynBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf); gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
  var ad = gl.getAttribLocation(pr, "d"), as = gl.getAttribLocation(pr, "s");
  gl.enableVertexAttribArray(ad); gl.vertexAttribPointer(ad, 2, gl.FLOAT, false, 12, 0);
  gl.enableVertexAttribArray(as); gl.vertexAttribPointer(as, 1, gl.FLOAT, false, 12, 8);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);

  var brush = null;
  function takeHold(u, v, radius) {
    radius = radius || .22; var list = [];
    for (var q = 0; q < count; q++) {
      var dx = rest[q * 2] + ux[q] - u, dy = rest[q * 2 + 1] + uy[q] - v, w = Math.exp(-(dx * dx + dy * dy) / (radius * radius));
      if (w > .02) list.push([q, w, ux[q], uy[q]]);
    }
    brush = { u: u, v: v, list: list, px: 0, py: 0 }; kick();
  }
  /* the sheet must never fold: rows and columns are forced back into order every frame */
  var GAP = SPAN * .34, lineA = new Float32Array(M), lineB = new Float32Array(M), lineP = new Float32Array(M);
  var restX = new Float32Array(count), restY = new Float32Array(count);
  for (k = 0; k < count; k++) { restX[k] = rest[k * 2]; restY[k] = rest[k * 2 + 1]; }
  function order(start, stride, field, base) {
    var t, q;
    for (t = 0; t < M; t++) { q = start + t * stride; lineP[t] = base[q] + field[q]; }
    lineA[0] = lineP[0]; for (t = 1; t < M; t++) lineA[t] = Math.max(lineP[t], lineA[t - 1] + GAP);
    lineB[N] = lineP[N]; for (t = N - 1; t >= 0; t--) lineB[t] = Math.min(lineP[t], lineB[t + 1] - GAP);
    for (t = 0; t < M; t++) { q = start + t * stride; field[q] = (lineA[t] + lineB[t]) / 2 - base[q]; }
  }
  function untangle() {
    for (var pass = 0; pass < 2; pass++) {
      for (var r = 0; r < M; r++) order(r * M, 1, sx, restX);
      for (var c = 0; c < M; c++) order(c, M, sy, restY);
    }
  }
  var H = 1 / 120, simLeft = 0, asleep = true, idleFrames = 0;
  function kick() { asleep = false; idleFrames = 0; }
  function step(dt) {
    var c2 = C * C, wo2 = WOBBLE * WOBBLE, r, c, q, l, rr, t, b;
    for (r = 1; r < N; r++) for (c = 1; c < N; c++) {
      q = r * M + c; l = q - 1; rr = q + 1; t = q - M; b = q + M;
      var lx = ux[l] + ux[rr] + ux[t] + ux[b] - 4 * ux[q], ly = uy[l] + uy[rr] + uy[t] + uy[b] - 4 * uy[q];
      var lvx = vx[l] + vx[rr] + vx[t] + vx[b] - 4 * vx[q], lvy = vy[l] + vy[rr] + vy[t] + vy[b] - 4 * vy[q];
      vx[q] += (c2 * lx - wo2 * ux[q] - GAMMA * vx[q] + NU * lvx) * dt;
      vy[q] += (c2 * ly - wo2 * uy[q] - GAMMA * vy[q] + NU * lvy) * dt;
    }
    if (brush) for (var n = 0; n < brush.list.length; n++) {
      var e = brush.list[n], K = 3000 * e[1], D = 90 * e[1];
      vx[e[0]] += ((e[2] + brush.px * e[1] - ux[e[0]]) * K - vx[e[0]] * D) * dt;
      vy[e[0]] += ((e[3] + brush.py * e[1] - uy[e[0]]) * K - vy[e[0]] * D) * dt;
    }
    for (q = 0; q < count; q++) { ux[q] += vx[q] * dt; uy[q] += vy[q] * dt; }
  }
  function poke(u, v, dx, dy, radius) {
    radius = radius || .09; kick();
    for (var q = 0; q < count; q++) {
      var ax = rest[q * 2] - u, ay = rest[q * 2 + 1] - v, w = Math.exp(-(ax * ax + ay * ay) / (radius * radius));
      vx[q] += dx * w; vy[q] += dy * w;
    }
  }

  /* ---- pictures: one atlas, one texture, frames picked by offset ---- */
  var tex = {}, alphaMap = null, atlasTex = null;
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  function hitMap(im) {
    var c = document.createElement("canvas"); c.width = c.height = 128;
    var x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(im, 0, 0, im.width / COLS, im.height / ROWS, 0, 0, 128, 128);
    try { alphaMap = x.getImageData(0, 0, 128, 128).data; } catch (err) { alphaMap = null; }
  }
  function offOf(name) { var i = IDS[name] || 0; return [(i % COLS) * CELL, (i / COLS | 0) / ROWS, CELL]; }

  /* ---- what he does ---- */
  var ACTS = {
    shifty: [["eye:w", 60, 520], ["eye:e", 60, 600], ["eye:w", 60, 400], ["eye:rest", 60, 300]],
    roll: [["eye:w", 70, 200], ["eye:nw", 50, 90], ["eye:n", 50, 160], ["eye:ne", 50, 90], ["eye:e", 50, 260], ["eye:rest", 90, 200], ["half", 120, 500]],
    wink: [["winkr", 90, 520], ["grin", 120, 700]],
    cheeky: [["winkl", 90, 340], ["tongue", 110, 900], ["grin", 120, 620]],
    kiss: [["kiss", 120, 800], ["hearts", 120, 900], ["grin", 140, 500]],
    doze: [["half", 400, 700, { lean: [.006, .006] }], ["closed", 300, 600, { lean: [.012, .012] }], ["half", 200, 360], ["closed", 380, 2400, { lean: [.024, .024], wake: 1 }], ["shock", 50, 650, { jolt: [.5, .5, 0, -.9, .3] }], ["laugh", 110, 700]],
    wow: [["shock", 90, 800, { jolt: [.5, .45, 0, -.5, .3] }], ["grin", 140, 700]],
    dizzy: [["dizzy", 120, 1100, { lean: [.01, -.006] }], ["half", 120, 400], ["grin", 140, 600]],
    laugh: [["laugh", 120, 1200, { jolt: [.5, .7, 0, .4, .3] }], ["grin", 140, 500]]
  };
  var ROTATION = ["shifty", "wink", "roll", "cheeky", "doze", "kiss", "wow", "laugh", "dizzy"];
  var ZONES = {
    hover: { eyeL: "winkl", eyeR: "winkr", mouth: "kiss" },
    tap: { brow: "angry", eyeL: "ouch", eyeR: "ouch", nose: "act:laugh", mouth: "tongue", cheek: "grin", chin: "laugh", hair: "act:wow" }
  };
  function zoneAt(u, v) {
    var a = (u - .5) / .235, b = (v - .62) / .25;
    if (v < .405 || a * a + b * b > 1.05) return "hair";
    if (v < .475) return "brow";
    if (Math.abs(v - .5) < .045 && u > .32 && u < .45) return "eyeL";
    if (Math.abs(v - .5) < .045 && u > .55 && u < .68) return "eyeR";
    if (Math.abs(u - .5) < .07 && v < .65) return "nose";
    if (v > .65 && v < .73 && Math.abs(u - .5) < .1) return "mouth";
    return v > .76 ? "chin" : "cheek";
  }

  var ready = false, tStart = 0, last = performance.now();
  var mx = innerWidth / 2, my = innerHeight / 2, pu = .5, pv = .5, onHead = false, zone = null, zoneSince = 0;
  var lastInput = -1e9, awake = false, pressed = false, downAt = 0, downU = 0, downV = 0, lastX = 0, lastY = 0, speed = 0, shake = 0;
  var moodFace = null, moodUntil = 0, pulls = [];
  var act = null, actI = 0, actT = 0, rotation = [], nextIdle = 30000, wantEyes = null;
  var faceA = "rest", faceB = "rest", fadeT = 0, fadeMs = 1;
  var logical = "rest", logicalMs = 70, eyeNow = "closed", eyeNowMs = 40;
  var nextBlink = 0, blinkStep = -1, blinkT = 0;
  var leanX = 0, leanY = 0, lvX = 0, lvY = 0, wantLean = [0, 0];

  /* two generated diagonals came out too subtle; the strong side glances read better */
  var ALIAS = { sw: "w", nw: "w" };
  var fileOf = function (cell) { return ALIAS[cell] || cell; };
  function setFace(n, ms) { logical = n; logicalMs = ms; }
  function setEye(cell, ms) { if (fileOf(cell) in IDS) { eyeNow = cell; eyeNowMs = ms; } }
  function show(n, ms, now) {
    if (!(n in IDS) || n === faceB) return;
    faceA = (now - fadeT) / fadeMs > .5 ? faceB : faceA; faceB = n; fadeT = now; fadeMs = Math.min(70, Math.max(1, ms));
  }
  function compose(now) {
    if (logical !== "rest") show(logical, logicalMs, now);
    else show(fileOf(eyeNow), eyeNowMs, now);
  }
  function ringFor(dx, dy) { return RING[Math.round(((Math.atan2(-dy, dx) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8]; }

  function startAct(name, now) { endAct(); act = ACTS[name]; actI = -1; actT = now; advance(now); }
  function endAct() { act = null; }
  function advance(now) {
    actI++;
    if (!act || actI >= act.length) { endAct(); wantEyes = null; wantLean = [0, 0]; return; }
    var st = act[actI], name = st[0], fade = st[1], x = st[3]; actT = now;
    if (name.indexOf("eye:") === 0) { setFace("rest", fade); wantEyes = name.slice(4); setEye(wantEyes, fade); }
    else if (name === "half" || name === "closed") { setFace("rest", fade); wantEyes = name; setEye(name, fade); }
    else { wantEyes = null; setFace(name, fade); }
    if (x) { if (x.jolt) poke.apply(null, x.jolt); wantLean = x.lean || [0, 0]; } else wantLean = [0, 0];
  }

  /* ---- input ---- */
  var hb = wrap.getBoundingClientRect();
  function measure() { hb = wrap.getBoundingClientRect(); }
  window.measureAv = measure;
  addEventListener("scroll", measure, { passive: true }); addEventListener("resize", measure); setInterval(measure, 1000);
  function toUv(x, y) { return [(x - hb.left) / hb.width, (y - hb.top) / hb.height]; }
  function solid(u, v) { return alphaMap && u >= 0 && v >= 0 && u < 1 && v < 1 && alphaMap[((v * 128 | 0) * 128 + (u * 128 | 0)) * 4 + 3] > 60; }
  function wake(now) {
    lastInput = now;
    if (!awake) { awake = true; nextBlink = now + 1600; setEye("half", 90); setTimeout(function () { if (awake) setEye("rest", 100); }, 120); }
    nextIdle = 30000 + Math.random() * 15000;
  }

  addEventListener("pointermove", function (e) {
    var now = performance.now(), dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; mx = e.clientX; my = e.clientY;
    var uv = toUv(e.clientX, e.clientY); pu = uv[0]; pv = uv[1];
    if (e.pointerType === "mouse") speed += Math.hypot(dx, dy) * .004;
    wake(now);
    if (act && !pressed) { if (act === ACTS.doze) { actI = act.length - 2; advance(now); } else endAct(); }
    onHead = solid(pu, pv);
    var z = onHead ? zoneAt(pu, pv) : null;
    if (z !== zone) { zone = z; zoneSince = now; }
    wrap.style.cursor = pressed ? "grabbing" : onHead ? "grab" : "";
    if (onHead && !pressed) poke(pu, pv, dx * .00035, dy * .00035, .07);
    if (pressed && brush) {
      var px = pu - brush.u, py = pv - brush.v, L = Math.hypot(px, py), lim = .24;
      if (L > 0) { var kk = lim * (1 - Math.exp(-L / lim)) / L; px *= kk; py *= kk; }
      brush.px = px; brush.py = py;
    }
  }, { passive: true });
  // On touch screens there is no cursor: every tap anywhere on the page becomes the point the eyes follow.
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse") return;
    mx = e.clientX; my = e.clientY; scrollUntil = 0; wake(performance.now());
  }, true);
  document.addEventListener("touchmove", function (e) { if (pressed) e.preventDefault(); }, { passive: false });
  // On touch screens a drag that starts on the face moves the face, not the page.
  wrap.addEventListener("touchstart", function (e) {
    var t = e.touches[0], uv = toUv(t.clientX, t.clientY);
    if (solid(uv[0], uv[1])) e.preventDefault();
  }, { passive: false });
  wrap.addEventListener("pointerdown", function (e) {
    var now = performance.now(), uv = toUv(e.clientX, e.clientY);
    if (!solid(uv[0], uv[1])) return;
    wake(now); endAct(); wantEyes = null; pressed = true; downAt = now; downU = uv[0]; downV = uv[1]; takeHold(uv[0], uv[1]);
    pu = uv[0]; pv = uv[1]; moodFace = null;
    try { wrap.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    e.preventDefault();
  });
  function release() {
    if (!pressed) return;
    var now = performance.now(), L = brush ? Math.hypot(brush.px, brush.py) : 0, z = zoneAt(downU, downV), held = now - downAt;
    pressed = false; brush = null; wrap.style.cursor = onHead ? "grab" : "";
    pulls = pulls.filter(function (t) { return now - t < 14000; });
    if (L < .03 && held < 380) {
      var r = ZONES.tap[z] || "grin";
      if (r.indexOf("act:") === 0) startAct(r.slice(4), now); else { moodFace = r; moodUntil = now + 1100; }
      poke(downU, downV, 0, .5, .06);
      return;
    }
    pulls.push(now);
    var n = pulls.length;
    moodFace = n >= 8 ? "ouch" : n >= 5 ? "angry" : L > .2 ? "dizzy" : L > .08 ? "half" : "grin";
    moodUntil = now + (n >= 5 ? 2600 : 700 + L * 2800);
  }
  addEventListener("pointerup", release); addEventListener("pointercancel", release); addEventListener("blur", release);
  wrap.addEventListener("lostpointercapture", release);
  document.documentElement.addEventListener("pointerleave", function () { zone = null; });
  function bindLove() {
    document.querySelectorAll("#heroTg, .contact a[href*='t.me'], [data-avatar-love]").forEach(function (b) {
      if (b.dataset.avLove) return; b.dataset.avLove = 1;
      b.addEventListener("pointerenter", function () { moodFace = "hearts"; moodUntil = performance.now() + 5000; });
      b.addEventListener("pointerleave", function () { moodFace = "grin"; moodUntil = performance.now() + 700; });
    });
  }
  bindLove(); setTimeout(bindLove, 1500);
  var lastScroll = scrollY, scrollUntil = 0;
  addEventListener("scroll", function () { var n = performance.now(); if (Math.abs(scrollY - lastScroll) > 2) { scrollUntil = n + 500; lastScroll = scrollY; } }, { passive: true });

  var visible = true;
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(canvas);
  function resize() { var r = Math.min(devicePixelRatio || 1, 2), b = canvas.getBoundingClientRect(); canvas.width = Math.max(1, b.width * r); canvas.height = Math.max(1, b.height * r); gl.viewport(0, 0, canvas.width, canvas.height); }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas); else addEventListener("resize", resize);
  resize();

  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(.04, (now - last) / 1000); last = now;
    if (!ready || !visible) return;
    var f = function (r) { return 1 - Math.exp(-dt * r); };
    speed *= Math.exp(-dt * 6); shake += ((speed > 1.5 ? 1 : 0) - shake) * f(speed > 1.5 ? 1.2 : .9);

    if (act) { if (now - actT > act[actI][2]) advance(now); }
    else if (!reduced && !pressed && tStart && now - Math.max(lastInput, tStart) > nextIdle) {
      if (!rotation.length) rotation = ROTATION.slice();
      startAct(rotation.shift(), now); lastInput = now; nextIdle = 30000 + Math.random() * 15000;
      if (!awake) wake(now);
    }

    var want = "rest", pull = brush ? Math.hypot(brush.px, brush.py) : 0;
    if (act) want = null;
    else if (pressed) want = pull > .2 ? "ouch" : pull > .02 || zoneAt(downU, downV) !== "hair" ? "shock" : "rest";
    else if (moodFace && now < moodUntil) want = moodFace;
    else if (shake > .55) want = "dizzy";
    else if (zone && now - zoneSince > 80 && ZONES.hover[zone]) want = ZONES.hover[zone];
    if (want) setFace(want, want === "rest" ? 110 : 90);

    if (logical === "rest") {
      if (wantEyes) setEye(wantEyes, 60);
      else if (!awake) setEye("closed", 200);
      else if (blinkStep >= 0) {
        var s = (now - blinkT) / 62 | 0;
        if (s !== blinkStep) { blinkStep = s; if (s === 0) setEye("half", 20); else if (s === 1) setEye("closed", 20); else if (s === 2) setEye("half", 20); else blinkStep = -1; }
      } else {
        var tx0 = mx - (hb.left + hb.width * .5), ty0 = my - (hb.top + hb.height * .5), near = hb.width * .2;
        if (now < scrollUntil) { tx0 = 0; ty0 = 1; near = 0; }
        setEye(Math.hypot(tx0, ty0) < near ? "rest" : ringFor(tx0, ty0), 50);
        if (now > nextBlink) { blinkStep = 0; blinkT = now; setEye("half", 20); nextBlink = now + 2200 + Math.random() * 3400; }
      }
    }
    compose(now);

    var tx = (pressed ? (brush ? brush.px * .16 : 0) : awake ? Math.max(-1, Math.min(1, (mx / innerWidth - .5) * 2)) * .012 : 0) + wantLean[0] + Math.sin(now * .0009) * .0015;
    var ty = (pressed ? (brush ? brush.py * .16 : 0) : awake ? Math.max(-1, Math.min(1, (my / innerHeight - .5) * 2)) * .008 : 0) + wantLean[1] + Math.sin(now * .0013) * .0022;
    lvX += ((tx - leanX) * 70 - lvX * 8) * dt; lvY += ((ty - leanY) * 70 - lvY * 8) * dt;
    leanX += lvX * dt; leanY += lvY * dt;

    if (!asleep) {
      simLeft += dt;
      var steps = 0;
      while (simLeft >= H && steps < 5) { step(H); simLeft -= H; steps++; }
      if (steps === 5) simLeft = 0;
      var peak = 0;
      for (var z = 0; z < count; z += 7) { var m = Math.abs(ux[z]) + Math.abs(uy[z]) + Math.abs(vx[z]) * .05 + Math.abs(vy[z]) * .05; if (m > peak) peak = m; }
      if (!brush && peak < 4e-5) idleFrames++; else idleFrames = 0;
      if (idleFrames > 20) { asleep = true; ux.fill(0); uy.fill(0); vx.fill(0); vy.fill(0); }
      for (var r = 0; r < M; r++) for (var c = 0; c < M; c++) {
        var q = r * M + c, edge = c === 0 || r === 0 || c === N || r === N;
        sx[q] = edge ? ux[q] : (ux[q] * 4 + ux[q - 1] + ux[q + 1] + ux[q - M] + ux[q + M]) / 8;
        sy[q] = edge ? uy[q] : (uy[q] * 4 + uy[q - 1] + uy[q + 1] + uy[q - M] + uy[q + M]) / 8;
      }
      untangle();
      for (var p = 0, o = 0; p < count; p++) {
        dyn[o++] = sx[p]; dyn[o++] = sy[p];
        var rc = p % M, rw = p / M | 0, shd = 1;
        if (rc > 0 && rc < N && rw > 0 && rw < N) shd = Math.max(.86, Math.min(1.16, 1 - ((sx[p + 1] - sx[p - 1]) + (sy[p + M] - sy[p - M])) * 1.8));
        dyn[o++] = shd;
      }
      if (asleep) for (var t2 = 0; t2 < count; t2++) { dyn[t2 * 3] = 0; dyn[t2 * 3 + 1] = 0; dyn[t2 * 3 + 2] = 1; }
      gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    var oa = offOf(faceA), ob = offOf(faceB);
    gl.uniform3f(U.offA, oa[0], oa[1], oa[2]); gl.uniform3f(U.offB, ob[0], ob[1], ob[2]);
    gl.uniform1f(U.fade, Math.min(1, (now - fadeT) / fadeMs));
    gl.uniform2f(U.lean, leanX, leanY);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  }

  var atlasImg = new Image(); atlasImg.decoding = "async";
  atlasImg.onload = function () {
    var go = function () {
      atlasTex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasImg);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      hitMap(atlasImg);
      ready = true; tStart = performance.now(); wrap.classList.add("is-live"); kick();
      requestAnimationFrame(frame);
    };
    if (atlasImg.decode) atlasImg.decode().then(go, go); else go();
  };
  atlasImg.src = ATLAS;
})();
