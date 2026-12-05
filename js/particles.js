/* ========================================
   Hero particles
   A field of small round dots drifting along a slow flow field behind the
   hero. On load they first gather into the name, hold while the real heading
   fades in over them, then let go into the flow. The cursor pushes them
   aside; a press sends out a ripple. Dots passing behind the hero text are
   drawn much fainter so they never compete with the words.
   ======================================== */

(function () {
  'use strict';

  var canvas = document.getElementById('hero-particles');
  if (!canvas || !canvas.getContext) return;

  var hero = canvas.parentElement;
  var title = hero.querySelector('.hero-name');
  var textBlock = hero.querySelector('.hero-text');
  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Three depth layers: far ones are smaller, fainter and slower.
  // `size` is the dot's diameter in px.
  var LAYERS = [
    { size: 1.8, speed: 0.4 },
    { size: 2.8, speed: 0.62 },
    { size: 4, speed: 0.9 },
  ];
  var ALPHA = { light: [0.2, 0.34, 0.5], dark: [0.3, 0.5, 0.75] };
  var ACCENT_SHARE = 0.22;      // fraction of particles drawn in the accent colour
  // Dots are faded by where they are relative to the hero text: behind it,
  // in a feathered band around it, or out in the open.
  var ZONE_ALPHA = [0.14, 0.5, 1];
  var CLEAR_PAD = 14;           // px the faint zone extends past the text
  var CLEAR_FEATHER = 44;       // px width of the half-faded band around it
  var POINTER_RADIUS = 150;
  var RIPPLE_RADIUS = 260;
  var GATHER_MS = 1100;         // flying in to form the name
  var HOLD_MS = 800;            // sitting under the heading while it fades in

  var W = 0, H = 0;
  var particles = [];
  var pointer = { x: 0, y: 0, on: false };
  var clear = null;             // the text's box in canvas coordinates
  var clearAge = 0;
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
    measureClear();
    if (reduceMotion.matches) draw();
  }

  // Where the hero text sits. Re-measured now and then, since a language
  // switch or a late font changes its size without resizing the hero.
  function measureClear() {
    clearAge = 0;
    if (!textBlock) { clear = null; return; }
    var c = canvas.getBoundingClientRect();
    var r = textBlock.getBoundingClientRect();
    clear = {
      left: r.left - c.left - CLEAR_PAD,
      right: r.right - c.left + CLEAR_PAD,
      top: r.top - c.top - CLEAR_PAD,
      bottom: r.bottom - c.top + CLEAR_PAD,
    };
  }

  function zoneOf(p) {
    if (p.held || !clear) return 2;
    var dx = Math.max(clear.left - p.x, 0, p.x - clear.right);
    var dy = Math.max(clear.top - p.y, 0, p.y - clear.bottom);
    if (dx === 0 && dy === 0) return 0;
    return dx * dx + dy * dy < CLEAR_FEATHER * CLEAR_FEATHER ? 1 : 2;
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

  // Flow velocity at a point: three slowly moving waves, each pushing along
  // its own crests. A field built this way has no sinks, so the dots stay
  // evenly spread instead of bunching into streams.
  var WAVES = [
    { kx: 0.0034, ky: 0.0012, w: 0.00012 },
    { kx: -0.0011, ky: 0.0036, w: -0.00015 },
    { kx: 0.0023, ky: -0.0027, w: 0.00008 },
  ];
  WAVES.forEach(function (wave) {
    var n = Math.sqrt(wave.kx * wave.kx + wave.ky * wave.ky);
    wave.dx = wave.ky / n;
    wave.dy = -wave.kx / n;
  });
  var flowX = 0, flowY = 0;

  function flow(x, y, t) {
    flowX = 0;
    flowY = 0;
    for (var i = 0; i < WAVES.length; i++) {
      var wave = WAVES[i];
      var c = Math.cos(wave.kx * x + wave.ky * y + wave.w * t);
      flowX += wave.dx * c;
      flowY += wave.dy * c;
    }
  }

  function step(now, k) {
    if (phase === 'gather' && now - phaseStart > GATHER_MS) {
      phase = 'hold';
      phaseStart = now;
    } else if (phase === 'hold' && now - phaseStart > HOLD_MS) {
      release();
    }
    var pull = phase === 'hold' ? 0.2 : 0.075;
    var r2 = POINTER_RADIUS * POINTER_RADIUS;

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
      flow(p.x, p.y, now);
      var ease = 0.05 * k;
      p.vx += (flowX * 0.7 * layer.speed + 0.1 - p.vx) * ease;
      p.vy += (flowY * 0.7 * layer.speed - p.vy) * ease;

      if (pointer.on) {
        var dx = p.x - pointer.x;
        var dy = p.y - pointer.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < r2 && d2 > 0.01) {
          var d = Math.sqrt(d2);
          var f = 1 - d / POINTER_RADIUS;
          f = f * f * k;
          // Mostly pushed outward, with some swirl around the cursor.
          p.vx += (dx / d) * f * 1.5 - (dy / d) * f * 0.9;
          p.vy += (dy / d) * f * 1.5 + (dx / d) * f * 0.9;
        }
      }

      p.x += p.vx * k;
      p.y += p.vy * k;

      if (p.x < -24) p.x = W + 24; else if (p.x > W + 24) p.x = -24;
      if (p.y < -24) p.y = H + 24; else if (p.y > H + 24) p.y = -24;
    }
  }

  function ripple(x, y) {
    particles.forEach(function (p) {
      if (p.held) return;
      var dx = p.x - x;
      var dy = p.y - y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d > RIPPLE_RADIUS || d < 0.01) return;
      var f = (1 - d / RIPPLE_RADIUS) * 7;
      p.vx += (dx / d) * f;
      p.vy += (dy / d) * f;
    });
  }

  /* ---------- drawing ---------- */

  // One path per (zone, layer, colour), so the whole field is a fixed
  // handful of strokes. Each particle is a zero-length stroke with round
  // caps, which draws a dot.
  function draw() {
    if (++clearAge > 45) measureClear();
    ctx.clearRect(0, 0, W, H);
    var i;
    for (i = 0; i < particles.length; i++) particles[i].zone = zoneOf(particles[i]);

    for (var z = 0; z < ZONE_ALPHA.length; z++) {
      for (var l = 0; l < LAYERS.length; l++) {
        for (var c = 0; c < 2; c++) {
          var accent = c === 1;
          var any = false;
          ctx.beginPath();
          for (i = 0; i < particles.length; i++) {
            var p = particles[i];
            if (p.zone !== z || p.layer !== l || p.accent !== accent) continue;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + 0.01, p.y);
            any = true;
          }
          if (!any) continue;
          var alpha = Math.min(palette.alpha[l] + (accent ? 0.25 : 0), 0.9) * ZONE_ALPHA[z];
          ctx.strokeStyle = 'rgba(' + (accent ? palette.accent : palette.ink) + ',' + alpha.toFixed(3) + ')';
          ctx.lineWidth = LAYERS[l].size;
          ctx.stroke();
        }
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

  function toLocal(e) {
    var r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // Mouse and pen only: a finger scrolling the page should not stir the field.
  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var pt = toLocal(e);
    pointer.x = pt.x;
    pointer.y = pt.y;
    pointer.on = true;
  });
  hero.addEventListener('pointerleave', function () { pointer.on = false; });
  hero.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch') return;
    var pt = toLocal(e);
    ripple(pt.x, pt.y);
  });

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
