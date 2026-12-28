/* ============================================================
   Rakesh Mohan — Portfolio · future.js
   Futuristic interaction layer for the homepage ONLY.
   - micro-atom field canvas (nuclei + link lines + orbiting electrons)
   - hero banner starfield (twinkling neon stars in depth layers
     + soft radar rings — replaces horizontal lines / scan beam)
   - custom cursor (dot + lagging calibration ring)
   - card 3D tilt + cursor spotlight
   - scroll progress beam
   All effects are decorative; no content is touched.
   Respects prefers-reduced-motion and coarse pointers.
   ============================================================ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ---------------------------------------------------------
     1 · MICRO-ATOM FIELD
     Nuclei drifting on a hidden depth axis, linked by faint
     lines when close; a few atoms carry orbiting electrons.
     The field breathes away from the cursor very gently.
     --------------------------------------------------------- */
  function initAtoms() {
    var canvas = document.getElementById('fx-atoms');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 0, H = 0, DPR = 1, parts = [], raf = null;
    var mouse = { x: -9999, y: -9999 };

    var CYAN = [0, 229, 255];
    var VIOLET = [139, 92, 246];

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      seed();
    }

    function seed() {
      var target = Math.min(90, Math.max(34, Math.floor((W * H) / 26000)));
      parts = [];
      for (var i = 0; i < target; i++) {
        var depth = 0.35 + Math.random() * 0.65;          /* z for size/speed */
        parts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.22 * depth,
          vy: (Math.random() - 0.5) * 0.22 * depth,
          z: depth,
          r: 0.8 + depth * 1.7,
          tint: Math.random() < 0.72 ? CYAN : VIOLET,
          orb: Math.random() < 0.14,                       /* some atoms carry electrons */
          orbA: Math.random() * Math.PI * 2,
          orbS: 0.004 + Math.random() * 0.006,
          orbD: 9 + depth * 9
        });
      }
    }

    function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

    function step() {
      ctx.clearRect(0, 0, W, H);
      var link = 118, i, j, p, q, dx, dy, d;

      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.x += p.vx; p.y += p.vy;

        /* gentle cursor repulsion */
        dx = p.x - mouse.x; dy = p.y - mouse.y;
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130 && d > 0.01) {
          p.x += (dx / d) * 0.55 * (1 - d / 130);
          p.y += (dy / d) * 0.55 * (1 - d / 130);
        }

        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;

        /* nucleus */
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(p.tint, 0.14 + p.z * 0.30);
        ctx.fill();

        /* orbiting electron for marked atoms */
        if (p.orb) {
          p.orbA += p.orbS;
          var ox = Math.cos(p.orbA) * p.orbD;
          var oy = Math.sin(p.orbA) * p.orbD * 0.42;      /* elliptical orbit */
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.orbD, p.orbD * 0.42, 0, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(p.tint, 0.10);
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(p.x + ox, p.y + oy, 1.3, 0, Math.PI * 2);
          ctx.fillStyle = rgba(p.tint, 0.85);
          ctx.fill();
        }
      }

      /* link lines */
      for (i = 0; i < parts.length; i++) {
        for (j = i + 1; j < parts.length; j++) {
          p = parts[i]; q = parts[j];
          dx = p.x - q.x; dy = p.y - q.y;
          d = Math.sqrt(dx * dx + dy * dy);
          if (d < link) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = rgba(CYAN, (1 - d / link) * 0.11);
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(step);
    }

    window.addEventListener('resize', function () {
      if (!reduce) { resize(); }
    });

    if (finePointer) {
      window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      window.addEventListener('pointerleave', function () { mouse.x = -9999; mouse.y = -9999; });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = null; }
      else if (!reduce && !raf) raf = requestAnimationFrame(step);
    });

    resize();
    if (reduce) { step(); cancelAnimationFrame(raf); raf = null; }  /* one static frame */
    else raf = requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------
     2 · HERO STARFIELD — moving tech elements inside the hero
     banner (replaces the old horizontal ruled lines / scan beam):
     a drifting field of twinkling neon stars in depth layers —
     distant ones far less opacity — plus soft radar pulse rings
     from the centre. Pauses when off-screen or hidden.
     --------------------------------------------------------- */
  function initHeroFX() {
    var canvas = document.getElementById('fx-hero');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var track = canvas.parentElement;
    if (!track) return;

    var W = 0, H = 0, DPR = 1, raf = null, running = false, frame = 0;
    var par = { x: 0, y: 0 };                    /* pointer parallax -1..1 */
    /* light-neon palette: electric cyan, mint, lavender, rose, ice */
    var CYAN = [0, 229, 255], MINT = [124, 255, 201], LAV = [186, 158, 255], ROSE = [255, 138, 216], ICE = [222, 240, 255];
    var NEON = [CYAN, MINT, LAV, ROSE, ICE];
    var stars = [], rings = [];
    var ringNext = 90;

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = track.clientWidth; H = track.clientHeight;
      canvas.width = Math.max(1, Math.round(W * DPR));
      canvas.height = Math.max(1, Math.round(H * DPR));
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      seed();
    }

    function seed() {
      stars = [];
      var n = Math.max(70, Math.min(160, Math.floor(W / 9)));
      for (var i = 0; i < n; i++) {
        var z = Math.random();                     /* depth: 0 far .. 1 near */
        var dim = Math.random() < 0.34 ? 0.16 : 1; /* some far, much less opacity */
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          /* drift fast enough to be clearly visible: near stars ~25-40 px/s */
          vx: (Math.random() - 0.5) * 1.1 * (0.25 + z),
          vy: (Math.random() - 0.5) * 0.75 * (0.25 + z),
          z: z, dim: dim,
          r: 0.55 + z * 1.75,
          tint: Math.random() < 0.6 ? NEON[(Math.random() * NEON.length) | 0] : ICE,
          tw: Math.random() * Math.PI * 2,
          twS: 0.012 + Math.random() * 0.034
        });
      }
      rings = [];
    }

    function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

    function drawStatic(t) {
      var i, s;
      ctx.clearRect(0, 0, W, H);
      /* one calm radar ring, frozen */
      ctx.beginPath(); ctx.arc(W / 2, H / 2, H * 0.34, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(CYAN, 0.08); ctx.lineWidth = 1; ctx.stroke();
      for (i = 0; i < stars.length; i++) {
        s = stars[i];
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(s.tint, s.dim * (0.12 + 0.5 * s.z));
        ctx.fill();
      }
    }

    function step() {
      frame++;
      var i, s, k;
      ctx.clearRect(0, 0, W, H);

      /* soft radar pulse rings from the banner centre */
      if (frame > ringNext) {
        ringNext = frame + 150 + Math.random() * 90;
        rings.push({ r: 8, a: 0.13, tint: NEON[(Math.random() * NEON.length) | 0] });
      }
      for (i = rings.length - 1; i >= 0; i--) {
        k = rings[i];
        k.r += 0.95; k.a *= 0.988;
        ctx.beginPath(); ctx.arc(W / 2, H / 2, k.r, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(k.tint, k.a);
        ctx.lineWidth = 1; ctx.stroke();
        if (k.a < 0.008 || k.r > Math.max(W, H)) rings.splice(i, 1);
      }

      /* twinkling neon stars, drifting slowly; distant ones far
         dimmer; near stars get a soft glow; parallax by depth */
      for (i = 0; i < stars.length; i++) {
        s = stars[i];
        s.x += s.vx; s.y += s.vy; s.tw += s.twS;
        if (s.x < -6) s.x = W + 6; else if (s.x > W + 6) s.x = -6;
        if (s.y < -6) s.y = H + 6; else if (s.y > H + 6) s.y = -6;
        var px = s.x + par.x * (2 + 7 * s.z);
        var py = s.y + par.y * (2 + 5 * s.z);
        var tw = 0.3 + 0.7 * Math.sin(s.tw);        /* deep, visible twinkle */
        ctx.beginPath(); ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(s.tint, s.dim * (0.12 + 0.58 * Math.pow(s.z, 1.4)) * tw);
        if (s.z > 0.72) {
          ctx.shadowColor = rgba(s.tint, 0.8);
          ctx.shadowBlur = 5 * s.z;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      raf = requestAnimationFrame(step);
    }

    function start() {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(step);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    }

    window.addEventListener('resize', resize);
    if (window.ResizeObserver) {
      new ResizeObserver(function () { resize(); }).observe(track);
    }
    if (finePointer) {
      track.addEventListener('pointermove', function (e) {
        var r = track.getBoundingClientRect();
        par.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        par.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      }, { passive: true });
      track.addEventListener('pointerleave', function () { par.x = 0; par.y = 0; });
    }

    /* run only while the banner is on screen and the tab visible */
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { en.isIntersecting ? start() : stop(); });
      }, { threshold: 0.05 }).observe(track);
    } else { start(); }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (window.IntersectionObserver) start();
    });

    resize();
    if (reduce) { drawStatic(0); }                     /* one calm frame */
  }

  /* ---------------------------------------------------------
     3 · FUTURISTIC CURSOR — dot + lagging ring
     --------------------------------------------------------- */
  function initCursor() {
    if (!finePointer || reduce) return;
    var dot = document.getElementById('fx-cursor-dot');
    var ring = document.getElementById('fx-cursor-ring');
    if (!dot || !ring) return;

    document.documentElement.classList.add('fx-cursor-on');

    var x = -100, y = -100, rx = -100, ry = -100, raf = null;

    function loop() {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      dot.classList.add('fx-visible'); ring.classList.add('fx-visible');
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      dot.classList.remove('fx-visible'); ring.classList.remove('fx-visible');
    });
    document.addEventListener('mouseenter', function () {
      dot.classList.add('fx-visible'); ring.classList.add('fx-visible');
    });

    /* ring reacts to interactive targets */
    var HOVER = 'a, button, .card__tile, .acc__btn, .nav-cta, .footer__linkedin, .card__viewmore';
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest && e.target.closest(HOVER)) ring.classList.add('fx-hover');
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest && e.target.closest(HOVER)) ring.classList.remove('fx-hover');
    });
    window.addEventListener('pointerdown', function () { ring.classList.add('is-pressed'); });
    window.addEventListener('pointerup', function () { ring.classList.remove('is-pressed'); });

    raf = requestAnimationFrame(loop);
  }

  /* ---------------------------------------------------------
     4 · CARD TILT + SPOTLIGHT  (cards are rendered from JSON,
     so bind once they exist and watch for late renders)
     --------------------------------------------------------- */
  function initTilt() {
    if (!finePointer || reduce) return;

    function bindCard(card) {
      if (card.dataset.fxTilt) return;
      card.dataset.fxTilt = '1';
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        var ry = (px - 0.5) * 6;    /* ±3deg */
        var rxA = (0.5 - py) * 6;
        card.style.transform = 'perspective(900px) rotateX(' + rxA.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    }

    function scan(root) {
      (root || document).querySelectorAll('.card').forEach(bindCard);
    }

    scan();
    var grid = document.getElementById('cards-grid');
    if (grid && window.MutationObserver) {
      var mo = new MutationObserver(function () { scan(grid); });
      mo.observe(grid, { childList: true });
    }
  }

  /* ---------------------------------------------------------
     5 · SCROLL PROGRESS BEAM
     --------------------------------------------------------- */
  function initProgress() {
    var bar = document.querySelector('.fx-progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(1, window.pageYOffset / docH) : 0;
      bar.style.width = (pct * 100).toFixed(2) + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initAtoms();
    initHeroFX();
    initCursor();
    initTilt();
    initProgress();
  });
})();
