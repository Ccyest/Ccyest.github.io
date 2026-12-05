/* ========================================
   Hero particles
   A field of small particles drifting along a slow flow field behind the
   hero. On load they first gather into the name, hold while the real heading
   fades in over them, then let go into the flow. Purely ambient: they do
   not react to the mouse.
   ======================================== */

(function () {
  'use strict';

  var canvas = document.getElementById('hero-particles');
  if (!canvas || !canvas.getContext) return;

  var hero = canvas.parentElement;
  var title = hero.querySelector('.hero-name');
  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Three depth layers: far ones are smaller, fainter and slower.
  var LAYERS = [
    { size: 1.1, speed: 0.4, tail: 3 },
    { size: 1.7, speed: 0.62, tail: 4 },
    { size: 2.4, speed: 0.9, tail: 5 },
  ];
  var ALPHA = { light: [0.2, 0.34, 0.5], dark: [0.3, 0.5, 0.75] };
  var MAX_TAIL = 16;            // px; keeps fast particles as short comets, not long lines
  var ACCENT_SHARE = 0.22;      // fraction of particles drawn in the accent colour
  var GATHER_MS = 1100;         // flying in to form the name
  var HOLD_MS = 800;            // sitting under the heading while it fades in

  var W = 0, H = 0;
  var particles = [];
  var palette = { ink: '29,29,31', accent: '0,113,227', alpha: ALPHA.light };
  var phase = 'flow';           // 'gather' -> 'hold' -> 'flow'
  var phaseStart = 0;
  var onScreen = true;
  var frame = 0;
  var lastTime = 0;

  /* ---------- setup ---------- */

  function hexToRgb(hex) {
    hex = hex.trim().replace('#', '');
    if (hex.length === 3) hex = hex.replace(/./g, '$&$&');
    var n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
  }

  function readPalette() {
    var cs = getComputedStyle(document.documentElement);
    palette.ink = hexToRgb(cs.getPropertyValue('--text-primary'));
    palette.accent = hexToRgb(cs.getPropertyValue('--accent'));
    palette.alpha = document.documentElement.getAttribute('data-theme') === 'dark' ? ALPHA.dark : ALPHA.light;
  }

  function makeParticle() {
    var r = Math.random();
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: 0,
      vy: 0,
      layer: r < 0.45 ? 0 : r < 0.8 ? 1 : 2,
      accent: Math.random() < ACCENT_SHARE,
      held: false,              // true while it has a place in the name
      tx: 0,
      ty: 0,
    };
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth;
    H = hero.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';

    var want = Math.max(320, Math.min(2400, Math.round((W * H) / 560)));
    while (particles.length < want) particles.push(makeParticle());
    particles.length = want;
    if (reduceMotion.matches) draw();
  }

  /* ---------- the name, as points ---------- */

  // Draw the heading off-screen with its own font and read back where the
  // ink is, so particles can stand exactly where the letters will appear.
  function titlePoints() {
    if (!title) return [];
    var cs = getComputedStyle(title);
    var fontSize = parseFloat(cs.fontSize);
    var lineH = parseFloat(cs.lineHeight) || fontSize * 1.1;
    if (title.offsetHeight > lineH * 1.6) return [];   // wrapped onto two lines

    // offsetLeft/Top ignore the heading's entrance transform.
    var left = 0, top = 0;
    for (var el = title; el && el !== hero; el = el.offsetParent) {
      left += el.offsetLeft;
      top += el.offsetTop;
    }

    var pad = 16;
    var off = document.createElement('canvas');
    off.width = title.offsetWidth + pad * 2;
    off.height = Math.ceil(lineH) + pad * 2;
    var o = off.getContext('2d', { willReadFrequently: true });
    o.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    if ('letterSpacing' in o) o.letterSpacing = cs.letterSpacing;

    var text = title.textContent.trim();
    var m = o.measureText(text);
    var ascent = m.fontBoundingBoxAscent || fontSize * 0.92;
    var descent = m.fontBoundingBoxDescent || fontSize * 0.24;
    var baseline = pad + (lineH - (ascent + descent)) / 2 + ascent;
    var centred = cs.textAlign === 'center';
    o.textAlign = centred ? 'center' : 'left';
    o.fillText(text, centred ? off.width / 2 : pad, baseline);

    var step = fontSize > 50 ? 3 : 2;
    var data = o.getImageData(0, 0, off.width, off.height).data;
    var points = [];
    for (var y = 0; y < off.height; y += step) {
      for (var x = 0; x < off.width; x += step) {
        if (data[(y * off.width + x) * 4 + 3] > 128) {
          points.push({ x: left - pad + x, y: top - pad + y });
        }
      }
    }
    return points;
  }

  function startIntro() {
    if (reduceMotion.matches || window.scrollY > H * 0.5) return;
    var points = titlePoints();
    if (points.length === 0) return;

    // Leave at least a third of the particles drifting freely.
    var seats = Math.min(points.length, Math.floor(particles.length * 0.66));
    var stride = points.length / seats;
    for (var i = 0; i < seats; i++) {
      var p = particles[i];
      var pt = points[Math.floor(i * stride)];
      p.held = true;
      p.tx = pt.x;
      p.ty = pt.y;
    }
    // The real heading waits (see .hero.is-assembling) until they arrive.
    hero.classList.add('is-assembling');
    phase = 'gather';
    phaseStart = performance.now();
  }

  function release() {
    particles.forEach(function (p) {
      if (!p.held) return;
      p.held = false;
      var a = Math.random() * Math.PI * 2;
      var kick = 1.2 + Math.random() * 3.2;
      p.vx = Math.cos(a) * kick;
      p.vy = Math.sin(a) * kick;
    });
    hero.classList.remove('is-assembling');
    phase = 'flow';
  }

  /* ---------- motion ---------- */

  // Direction of the flow at a point; three slow waves summed.
  function flowAngle(x, y, t) {
    return (
      Math.sin(x * 0.0019 + t * 0.00012) +
      Math.cos(y * 0.0024 - t * 0.00015) +
      Math.sin((x + y) * 0.0011 + t * 0.00008)
    ) * 1.25;
  }

  function step(now, k) {
    if (phase === 'gather' && now - phaseStart > GATHER_MS) {
      phase = 'hold';
      phaseStart = now;
    } else if (phase === 'hold' && now - phaseStart > HOLD_MS) {
      release();
    }
    var pull = phase === 'hold' ? 0.2 : 0.075;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      if (p.held) {
        p.vx = (p.tx - p.x) * pull;
        p.vy = (p.ty - p.y) * pull;
        p.x += p.vx * k;
        p.y += p.vy * k;
        continue;
      }

      var layer = LAYERS[p.layer];
      var a = flowAngle(p.x, p.y, now);
      var ease = 0.05 * k;
      p.vx += (Math.cos(a) * layer.speed + 0.1 - p.vx) * ease;
      p.vy += (Math.sin(a) * layer.speed - p.vy) * ease;

      p.x += p.vx * k;
      p.y += p.vy * k;

      if (p.x < -24) p.x = W + 24; else if (p.x > W + 24) p.x = -24;
      if (p.y < -24) p.y = H + 24; else if (p.y > H + 24) p.y = -24;
    }
  }

  /* ---------- drawing ---------- */

  // One path per (layer, colour) so the whole field is six strokes.
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var l = 0; l < LAYERS.length; l++) {
      var layer = LAYERS[l];
      for (var c = 0; c < 2; c++) {
        var accent = c === 1;
        ctx.beginPath();
        for (var i = 0; i < particles.length; i++) {
          var p = particles[i];
          if (p.layer !== l || p.accent !== accent) continue;
          // A short tail along its velocity; a dot when it is still.
          var speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          var tail = speed * layer.tail > MAX_TAIL ? MAX_TAIL / speed : layer.tail;
          ctx.moveTo(p.x - p.vx * tail, p.y - p.vy * tail);
          ctx.lineTo(p.x + 0.01, p.y);
        }
        var alpha = palette.alpha[l] + (accent ? 0.25 : 0);
        ctx.strokeStyle = 'rgba(' + (accent ? palette.accent : palette.ink) + ',' + Math.min(alpha, 0.9) + ')';
        ctx.lineWidth = layer.size;
        ctx.stroke();
      }
    }
  }

  function loop(now) {
    frame = 0;
    if (!onScreen || document.hidden) return;
    var k = Math.min((now - lastTime) / 16.67, 3) || 1;   // 1 = one 60 Hz frame
    lastTime = now;
    step(now, k);
    draw();
    frame = requestAnimationFrame(loop);
  }

  function wake() {
    if (frame || reduceMotion.matches || !onScreen || document.hidden) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(loop);
  }

  /* ---------- wiring ---------- */

  new IntersectionObserver(function (entries) {
    onScreen = entries[0].isIntersecting;
    wake();
  }).observe(hero);
  document.addEventListener('visibilitychange', wake);

  new MutationObserver(function () {
    readPalette();
    if (reduceMotion.matches) draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if ('ResizeObserver' in window) {
    new ResizeObserver(function () {
      if (hero.clientWidth !== W || hero.clientHeight !== H) resize();
    }).observe(hero);
  } else {
    window.addEventListener('resize', resize);
  }

  readPalette();
  resize();
  startIntro();
  wake();
})();

/* ========================================
   Folder sparks
   Short-lived particles for the blog folders: a puff out of the folder's
   mouth as it opens, and dust drawn back into it as it closes. They live on
   one fixed canvas that only runs while something is in the air.
   Positions are kept in page coordinates so a scroll mid-flight does not
   drag them along with the viewport.
   ======================================== */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canvas = null;
  var ctx = null;
  var W = 0, H = 0;
  var sparks = [];
  var frame = 0;
  var lastTime = 0;

  var GRAVITY = 0.17;           // px per 60 Hz frame, squared
  var DRAG = 0.962;
  var INK_SHARE = 0.2;          // the rest take the folder's colour
  var MAX_TAIL = 18;            // px

  function hexToRgb(hex) {
    hex = hex.trim().replace('#', '');
    if (hex.length === 3) hex = hex.replace(/./g, '$&$&');
    var n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
  }

  function inkRgb() {
    return hexToRgb(getComputedStyle(document.documentElement).getPropertyValue('--text-primary'));
  }

  function fit() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
  }

  function ready() {
    if (reduceMotion.matches) return false;
    if (!canvas) {
      canvas = document.createElement('canvas');
      if (!canvas.getContext) return false;
      canvas.className = 'spark-layer';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      fit();
      window.addEventListener('resize', fit);
    }
    return true;
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  // A puff thrown up and out of (x, y), then falling. Viewport coordinates.
  function burst(x, y, color, count) {
    if (!ready()) return;
    var rgb = hexToRgb(color);
    var ink = inkRgb();
    var now = performance.now();
    for (var i = 0; i < count; i++) {
      var a = -Math.PI / 2 + rand(-1.2, 1.2);
      var v = rand(2.2, 8.5);
      sparks.push({
        kind: 'burst',
        x: x + window.scrollX + rand(-14, 14),
        y: y + window.scrollY + rand(-3, 3),
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        born: now + rand(0, 150),
        life: rand(650, 1250),
        size: rand(1, 2.6),
        rgb: Math.random() < INK_SHARE ? ink : rgb,
      });
    }
    wake();
  }

  // Dust starting inside each of `rects` and drawn into (x, y).
  function gather(rects, x, y, color, perRect) {
    if (!ready()) return;
    var rgb = hexToRgb(color);
    var ink = inkRgb();
    var now = performance.now();
    rects.forEach(function (r) {
      for (var i = 0; i < perRect; i++) {
        var sx = rand(r.left, r.right) + window.scrollX;
        var sy = rand(r.top, r.bottom) + window.scrollY;
        sparks.push({
          kind: 'gather',
          x: sx, y: sy,
          sx: sx, sy: sy,
          tx: x + window.scrollX + rand(-10, 10),
          ty: y + window.scrollY + rand(-4, 4),
          bend: rand(-0.22, 0.22),      // sideways bow of its path
          born: now + rand(0, 90),
          life: rand(260, 480),
          size: rand(1, 2.4),
          rgb: Math.random() < INK_SHARE ? ink : rgb,
        });
      }
    });
    wake();
  }

  function tick(now) {
    var k = Math.min((now - lastTime) / 16.67, 3) || 1;
    lastTime = now;
    var ox = window.scrollX;
    var oy = window.scrollY;
    ctx.clearRect(0, 0, W, H);

    var alive = [];
    for (var i = 0; i < sparks.length; i++) {
      var s = sparks[i];
      var age = (now - s.born) / s.life;
      if (age >= 1) continue;
      alive.push(s);
      if (age < 0) continue;

      var x0, y0, alpha;
      if (s.kind === 'burst') {
        x0 = s.x - s.vx * 2.2;
        y0 = s.y - s.vy * 2.2;
        s.vy += GRAVITY * k;
        s.vx *= Math.pow(DRAG, k);
        s.vy *= Math.pow(DRAG, k);
        s.x += s.vx * k;
        s.y += s.vy * k;
        alpha = age < 0.55 ? 0.95 : 0.95 * (1 - (age - 0.55) / 0.45);
      } else {
        // Ease in: slow to leave, quick to arrive, along a bowed path.
        var e = age * age;
        var bow = Math.sin(e * Math.PI) * s.bend;
        var nx = s.sx + (s.tx - s.sx) * e - (s.ty - s.sy) * bow;
        var ny = s.sy + (s.ty - s.sy) * e + (s.tx - s.sx) * bow;
        // Tail back along this frame's move, capped so the fast final
        // stretch stays a short comet rather than a long line.
        var mx = nx - s.x;
        var my = ny - s.y;
        var moved = Math.sqrt(mx * mx + my * my);
        var keep = moved > MAX_TAIL ? MAX_TAIL / moved : 1;
        x0 = nx - mx * keep;
        y0 = ny - my * keep;
        s.x = nx;
        s.y = ny;
        alpha = Math.min(1, age * 5) * 0.9;
      }

      ctx.beginPath();
      ctx.moveTo(x0 - ox, y0 - oy);
      ctx.lineTo(s.x - ox + 0.01, s.y - oy);
      ctx.strokeStyle = 'rgba(' + s.rgb + ',' + alpha.toFixed(3) + ')';
      ctx.lineWidth = s.size;
      ctx.stroke();
    }

    sparks = alive;
    frame = sparks.length ? requestAnimationFrame(tick) : 0;
    if (!frame) ctx.clearRect(0, 0, W, H);
  }

  function wake() {
    if (frame || !sparks.length) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  window.Sparks = { burst: burst, gather: gather };
})();

/* ========================================
   Research diagram flow
   Dots travelling between the two nodes of the research diagram, each on
   its own slightly bowed path so together they read as a stream.
   ======================================== */

(function () {
  'use strict';

  var flow = document.getElementById('diagram-flow');
  if (!flow || !flow.ownerSVGElement) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var NS = 'http://www.w3.org/2000/svg';
  var COUNT = 22;
  var A = 70, B = 330, Y = 80;     // node positions in the SVG's own units

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    return node;
  }

  for (var i = 0; i < COUNT; i++) {
    var forward = i % 3 !== 0;                       // two in three run left to right
    var bow = (Math.random() * 2 - 1) * 34;
    var from = forward ? A : B;
    var to = forward ? B : A;
    var dur = (3 + Math.random() * 3).toFixed(2) + 's';
    var begin = '-' + (Math.random() * 6).toFixed(2) + 's';

    var dot = el('circle', {
      r: (0.9 + Math.random() * 1.2).toFixed(2),
      'class': forward ? 'flow-dot' : 'flow-dot flow-dot--back',
      opacity: 0,
    });
    dot.appendChild(el('animateMotion', {
      path: 'M' + from + ',' + Y + ' Q200,' + (Y + bow).toFixed(1) + ' ' + to + ',' + Y,
      dur: dur, begin: begin, repeatCount: 'indefinite',
    }));
    dot.appendChild(el('animate', {
      attributeName: 'opacity', values: '0;0.9;0.9;0', keyTimes: '0;0.15;0.85;1',
      dur: dur, begin: begin, repeatCount: 'indefinite',
    }));
    flow.appendChild(dot);
  }
})();
