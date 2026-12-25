/* ========================================
   Hero particles
   ======================================== */

(function () {
  'use strict';

  var canvas = document.getElementById('hero-particles');
  if (!canvas || !canvas.getContext) return;

  var hero = canvas.parentElement;
  var textBlock = hero.querySelector('.hero-text');
  var portrait = hero.querySelector('.hero-photo');
  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var POINTER_RADIUS = 150;
  var RIPPLE_RADIUS = 260;
  var W = 0, H = 0;
  var particles = [];
  var pointer = { x: 0, y: 0, on: false };
  var onScreen = true;
  var frame = 0;
  var lastTime = 0;
  var age = 0;
  var pulse = null;
  var dark, bounds, photo, navHeight, spread;
  var arms;
  var SAMPLES = 256;
  var CLEARANCE = 22; // larger than the widest dust sprite radius
  var sizes = [0.95, 1.38, 2.1];
  var speeds = [0.045, 0.09, 0.155];
  var buckets = Array.from({ length: 3 * 8 }, function () { return []; });
  var dust = document.createElement('canvas');
  var glint = document.createElement('canvas');

  function makeParticle(index) {
    // Stagger the rare bright stars so they do not clump at random.
    var flare = index % 800 === 0;
    var pair = Math.floor(index / 1600);
    var depth = Math.random();
    var scatter = Math.random() + Math.random() + Math.random() - 1.5;
    return {
      arm: flare ? (index / 800) % 2 : Math.random() < 0.56 ? 0 : 1,
      u: flare ? (0.42 + pair * 0.618 + Math.random() * 0.05) % 1 : Math.random(),
      lane: scatter * (Math.random() < 0.49 ? 0.12 : 1.15),
      strand: Math.random() < 0.57 ? 0 : Math.random() < 0.5 ? 1 : 2,
      phase: Math.random() * 2 * Math.PI,
      layer: flare ? 2 : depth < 0.8 ? 0 : depth < 0.976 ? 1 : 2,
      flare: flare,
      mist: Math.random() < 0.15,
      x: 0, y: 0, vx: 0, vy: 0,
    };
  }

  // The curves bend around the two columns by day and the central portrait
  // at night. The control points beyond the viewport keep the wrap invisible.
  function makeArm(x0, y0, x1, y1, x2, y2, x3, y3) {
    var points = [];
    for (var i = 0; i <= SAMPLES; i++) {
      var u = i / SAMPLES;
      var v = 1 - u;
      var x = W * (v * v * v * x0 + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3);
      var y = H * (v * v * v * y0 + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3);
      var dx = W * (v * v * (x1 - x0) + 2 * v * u * (x2 - x1) + u * u * (x3 - x2));
      var dy = H * (v * v * (y1 - y0) + 2 * v * u * (y2 - y1) + u * u * (y3 - y2));
      var length = Math.sqrt(dx * dx + dy * dy);
      points.push({ x: x, y: y, nx: -dy / length, ny: dx / length, strands: [0, 0, 0] });
    }
    return points;
  }

  function measureLayout() {
    var c = canvas.getBoundingClientRect();
    bounds = Array.from(textBlock.children, function (row) {
      var left = row.getBoundingClientRect().left - c.left;
      var top = row.offsetParent.offsetTop + row.offsetTop;
      var right = left + Math.max(row.offsetWidth, row.scrollWidth);
      if (row.classList.contains('hero-actions')) {
        left = row.firstElementChild.getBoundingClientRect().left - c.left;
        right = row.lastElementChild.getBoundingClientRect().right - c.left;
      }
      return { left: left, top: top, right: right, bottom: top + row.offsetHeight };
    });
    // Ignore the photo's entrance translation when reserving its final position.
    photo = {
      x: portrait.offsetParent.offsetLeft + portrait.offsetLeft + portrait.offsetWidth / 2,
      y: portrait.offsetParent.offsetTop + portrait.offsetTop + portrait.offsetHeight / 2,
      radius: portrait.offsetWidth / 2,
    };
    spread = Math.min(W * 0.18, H * 0.18, 200);
    if (W <= 768 || (dark && W < 960)) {
      var top = (photo.y - photo.radius + navHeight) / (2 * H);
      arms = [
        makeArm(-0.18, 0.56, 0.14, top - 0.11, 0.58, top - 0.08, 1.15, top + 0.23),
        makeArm(1.29, 0.58, 0.94, 0.91, 0.6, 0.89, -0.2, 0.96),
      ];
    } else if (dark) {
      arms = [
        makeArm(-0.12, 0.92, 0.15, 0.19, 0.32, 0.18, 0.91, 0.01),
        makeArm(1.13, 0.04, 0.89, 0.81, 0.69, 0.98, 0.08, 0.91),
      ];
    } else {
      arms = [
        makeArm(-0.13, 0.54, 0.31, 0.005, 0.62, 0.11, 1.15, 0.28),
        makeArm(1.14, 0.29, 0.86, 0.96, 0.45, 0.86, -0.16, 0.78),
      ];
    }
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth;
    H = hero.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    dark = document.documentElement.dataset.theme === 'dark';
    navHeight = parseFloat(getComputedStyle(hero).getPropertyValue('--nav-h'));
    measureLayout();
    var count = Math.min(34000, Math.round(W * 22));
    while (particles.length < count) particles.push(makeParticle(particles.length));
    particles.length = count;
    if (dark) makeGlint();
    updateArms();
    particles.forEach(function (p) { place(p, 0); });
    draw();
  }

  // Fade by distance after displacement, so even a wave cannot push a star
  // onto the text. The minimum gap includes the full radius of a glint.
  function visibility(p) {
    var px = p.x - photo.x, py = p.y - photo.y;
    var gap = Math.sqrt(px * px + py * py) - photo.radius;
    var feather = spread * 0.48;
    for (var i = 0; i < bounds.length; i++) {
      var row = bounds[i];
      var dy = Math.max(row.top - p.y, 0, p.y - row.bottom);
      if (dy > feather + CLEARANCE) continue;
      var dx = Math.max(row.left - p.x, 0, p.x - row.right);
      gap = Math.min(gap, Math.sqrt(dx * dx + dy * dy));
    }
    var a = Math.min(1, (gap - CLEARANCE) / feather, (p.y - navHeight) / 38);
    return a <= 0 ? 0 : a * a * (3 - 2 * a);
  }

  // Sample the moving filaments once per frame, then interpolate between
  // samples. Nearby stars share a current but travel at different speeds.
  function updateArms() {
    var t = age * 0.003;
    arms.forEach(function (arm, index) {
      for (var i = 0; i <= SAMPLES; i++) {
        var q = arm[i];
        var u = i / SAMPLES + index * 0.38;
        var drift = 0.095 * Math.sin(u * 11 - t) + 0.045 * Math.cos(u * 23 + t);
        q.strands[0] = drift;
        q.strands[1] = drift + 0.55 * Math.sin(u * 9 + t * 0.4) + 0.12;
        q.strands[2] = drift + 0.22 * Math.cos(u * 17 - t * 0.7) - 0.2;
        q.width = 0.68 + 0.22 * Math.sin(17 * u - t) + 0.14 * Math.cos(33 * u + t);
        var taper = Math.min(1, i / 32, (SAMPLES - i) / 32);
        q.light = taper * (0.87 + 0.21 * Math.sin(15 * u + t) + 0.12 * Math.cos(39 * u - t));
      }
    });
  }

  function place(p, ease, drag) {
    var u = (p.u + age * speeds[p.layer] / (W + H)) % 1;
    var s = u * SAMPLES;
    var i = Math.floor(s);
    var f = s - i;
    var arm = arms[p.arm];
    var a = arm[i], b = arm[i + 1];
    var lane = a.strands[p.strand] * (1 - f) + b.strands[p.strand] * f;
    var offset = spread * (lane + p.lane * (a.width * (1 - f) + b.width * f));
    var x = a.x + (b.x - a.x) * f + offset * (a.nx + (b.nx - a.nx) * f);
    var y = a.y + (b.y - a.y) * f + offset * (a.ny + (b.ny - a.ny) * f);
    p.light = (a.light + (b.light - a.light) * f) * Math.max(0.12, 1 - 0.75 * Math.abs(p.lane));
    if (!ease || Math.abs(p.x - x) > W * 0.8) {
      p.x = x;
      p.y = y;
      p.vx = p.vy = 0;
      return;
    }
    p.vx *= drag;
    p.vy *= drag;
    p.x += (x - p.x) * ease;
    p.y += (y - p.y) * ease;
  }

  function step(k) {
    age += k;
    updateArms();
    var r2 = POINTER_RADIUS * POINTER_RADIUS;
    var ease = 1 - Math.pow(0.89, k);
    var drag = Math.pow(0.88, k);
    if (pulse && age - pulse.start > 65) pulse = null;
    if (!dark) return easePointer(k);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      place(p, ease, drag);
      if (pulse) pushWave(p, k);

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
    }
  }

  function ripple(x, y) {
    pulse = { x: x, y: y, start: age };
  }

  // Propagate a single soft front so a press below the ribbon reaches it too.
  function pushWave(p, k) {
    var dx = p.x - pulse.x;
    var dy = p.y - pulse.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    var distance = Math.abs(d - (age - pulse.start) * 16);
    if (distance > 70 || d < 0.01) return;
    var force = (1 + Math.cos(Math.PI * distance / 70)) * k / (1 + d / RIPPLE_RADIUS);
    p.vx += dx / d * force;
    p.vy += dy / d * force;
  }

  // A small cached diffraction pattern for the brightest nearby stars.
  function makeGlint() {
    glint.width = glint.height = 64;
    var g = glint.getContext('2d');
    var rgb = dark ? '255,255,255' : '16,16,17';
    var glow = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, 'rgba(' + rgb + ',1)');
    glow.addColorStop(0.13, 'rgba(' + rgb + ',0.5)');
    glow.addColorStop(0.38, 'rgba(' + rgb + ',0.12)');
    glow.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, 64, 64);
    dust.width = dust.height = 64;
    dust.getContext('2d').drawImage(glint, 0, 0);
    g.fillStyle = 'rgb(' + rgb + ')';
    g.translate(32, 32);
    for (var i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(-2.4, 0);
      g.lineTo(0, 27);
      g.lineTo(2.4, 0);
      g.fill();
      g.rotate(Math.PI / 2);
    }
  }

  // Daylight uses continuous silver threads. Their offsets are deterministic
  // so a visit to the light theme never advances the night sky's random seed.
  var silverPointer = { x: 0, y: 0, weight: 0 };

  function easePointer(k) {
    var ease = 1 - Math.pow(0.82, k);
    var focus = silverPointer;
    if (pointer.on) {
      var follow = focus.weight < 0.01 ? 1 : ease;
      focus.x += (pointer.x - focus.x) * follow;
      focus.y += (pointer.y - focus.y) * follow;
    }
    focus.weight += ((pointer.on ? 1 : 0) - focus.weight) * ease;
  }

  function bendThread(point) {
    if (reduceMotion.matches) return;
    var dx = point.x - silverPointer.x;
    var dy = point.y - silverPointer.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    if (d < POINTER_RADIUS) {
      var push = silverPointer.weight * Math.pow(1 - d / POINTER_RADIUS, 2) * 2;
      point.x += (dx - dy * 0.32) * push;
      point.y += (dy + dx * 0.32) * push;
    }
    if (!pulse) return;
    dx = point.x - pulse.x;
    dy = point.y - pulse.y;
    d = Math.sqrt(dx * dx + dy * dy);
    var front = Math.abs(d - (age - pulse.start) * 16);
    if (front < 100) {
      var wave = 14 * (1 + Math.cos(Math.PI * front / 100)) / (1 + d / RIPPLE_RADIUS);
      point.x += dx * wave / (d + 20);
      point.y += dy * wave / (d + 20);
    }
  }

  function drawPearl(x, y, angle, strength) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = strength;
    var reflection = ctx.createLinearGradient(-18, 0, 18, 0);
    reflection.addColorStop(0, 'rgba(151, 166, 183, 0)');
    reflection.addColorStop(0.5, '#889eb4');
    reflection.addColorStop(1, 'rgba(151, 166, 183, 0)');
    ctx.fillStyle = reflection;
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 1.65, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#a4b4c3';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, 2.3, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawSilverArm(arm, index) {
    var t = age * 0.003;
    var p = { x: 0, y: 0 };
    var count = W < 600 ? 28 : 40;
    var pearls = [];
    for (var j = 0; j < count; j++) {
      var phase = j * 2.4 + index;
      var strand = j % 5 === 1 ? 1 : j % 5 === 2 ? 2 : 0;
      var lane = Math.sin(phase) * Math.pow((j + 1) / count, 1.4);
      var weight = (1 - 0.76 * Math.abs(lane)) * (strand ? 0.67 : 1);
      var strength = 0;
      var highlight = (0.24 + phase * 0.113 + t * 0.026) % 1 * SAMPLES;
      var previousX, previousY;
      ctx.strokeStyle = j % 3 ? '#a7b1bd' : '#8998aa';
      ctx.lineWidth = j % 7 ? 0.92 : 1.65;
      for (var i = 0; i <= SAMPLES; i++) {
        var q = arm[i];
        var u = i / SAMPLES;
        var twist = 0.38 * Math.sin(10 * u + t + index) + 0.14 * Math.sin(19 * u - t + phase);
        var offset = q.strands[strand] * 0.62 + lane * (0.22 + twist);
        p.x = q.x + q.nx * spread * offset;
        p.y = q.y + q.ny * spread * offset;
        if (index && W <= 768) p.y += H * 0.06 * Math.sin(Math.PI * u * 2);
        bendThread(p);
        if (j < count / 3 && i === Math.ceil(highlight) && i > 0) {
          var f = i - highlight;
          var x = p.x + (previousX - p.x) * f;
          var y = p.y + (previousY - p.y) * f;
          var brightness = visibility(p) * q.light * (0.72 + 0.26 * Math.cos(phase + 4 * t));
          pearls.push([x, y, Math.atan2(p.y - previousY, p.x - previousX), Math.min(1, brightness)]);
        }
        previousX = p.x;
        previousY = p.y;
        var glimmer = 0.72 + 0.28 * Math.cos(19 * u - 2 * t + phase);
        var next = Math.round(12 * visibility(p) * weight * q.light * glimmer);
        if (strength) ctx.lineTo(p.x, p.y);
        if (next !== strength || i === SAMPLES) {
          if (strength) {
            ctx.globalAlpha = strength * 0.041;
            ctx.stroke();
          }
          strength = next;
          if (strength) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
          }
        }
      }
    }
    pearls.forEach(function (pearl) { drawPearl.apply(null, pearl); });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!dark) return arms.forEach(drawSilverArm);
    var ink = dark ? '#fff' : '#101011';
    var alpha = dark ? [0.58, 0.84, 1] : [0.37, 0.58, 0.88];
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (p.x < -CLEARANCE || p.x > W + CLEARANCE || p.y > H + CLEARANCE) continue;
      var brightness = visibility(p) * p.light;
      if (p.layer === 2) brightness *= 0.86 + 0.27 * Math.sin(p.phase + age * 0.04);
      var level = Math.min(8, Math.round(8 * brightness));
      if (!level) continue;
      buckets[p.layer * 8 + level - 1].push(p);
      if (p.mist) {
        var size = 11 + 1.6 * p.phase;
        ctx.globalAlpha = brightness * (dark ? 0.125 : 0.034);
        ctx.drawImage(dust, p.x - size, p.y - size, size * 2, size * 2);
      }
      if (p.flare) {
        var r = (8 + 1.8 * p.phase) * Math.min(1, brightness + 0.4);
        ctx.globalAlpha = Math.min(1, brightness) * (dark ? 1 : 0.58);
        ctx.drawImage(glint, p.x - r, p.y - r, r * 2, r * 2);
      }
    }
    ctx.strokeStyle = ink;
    buckets.forEach(function (batch, index) {
      if (!batch.length) return;
      var layer = Math.floor(index / 8);
      ctx.beginPath();
      for (var j = 0; j < batch.length; j++) {
        var p = batch[j];
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + 0.01, p.y);
      }
      ctx.globalAlpha = alpha[layer] * (index % 8 + 1) / 8;
      ctx.lineWidth = sizes[layer];
      ctx.stroke();
      batch.length = 0;
    });
  }

  function loop(now) {
    frame = 0;
    if (!onScreen || document.hidden) return;
    var k = Math.max(0, Math.min((now - lastTime) / 16.67, 3));   // 1 = one 60 Hz frame
    lastTime = now;
    step(k);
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
    if (e.pointerType === 'touch' || reduceMotion.matches) return;
    var pt = toLocal(e);
    ripple(pt.x, pt.y);
  });

  new IntersectionObserver(function (entries) {
    onScreen = entries[0].isIntersecting;
    wake();
  }).observe(hero);
  document.addEventListener('visibilitychange', wake);

  new MutationObserver(resize).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme', 'data-lang'],
  });

  reduceMotion.addEventListener('change', function () {
    if (reduceMotion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      pulse = null;
      resize();
    } else {
      wake();
    }
  });

  if ('ResizeObserver' in window) {
    var layoutObserver = new ResizeObserver(resize);
    layoutObserver.observe(hero);
    layoutObserver.observe(textBlock);
    layoutObserver.observe(portrait);
  } else {
    window.addEventListener('resize', resize);
  }

  resize();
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
