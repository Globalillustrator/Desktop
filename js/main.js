/* ============================================================
   Rakesh Mohan — Portfolio
   main.js — homepage behaviour
   - mobile navigation toggle
   - accordion (Profile / Expertise / Selected Projects)
   - smooth-scroll for in-page nav (+ accordion integration)
   - hero carousel (auto + dot navigation)
   - render project cards from data/projects.json
   ============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     Mobile navigation
     --------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close on link click (mobile)
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          nav.classList.remove('is-open');
          toggle.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------------------------------------------------
     Accordion — Profile / Expertise / Selected Projects
     Full-width horizontal rows. Only one section open at a
     time. The entire header row is clickable. Navigation
     anchors expand their target section.
     --------------------------------------------------------- */
  var accSections = [];

  function accPanel(sec) { return sec.querySelector('.acc__panel'); }
  function accBtn(sec) { return sec.querySelector('.acc__btn'); }

  function accOpen(sec) {
    var panel = accPanel(sec), btn = accBtn(sec);
    if (!panel || !btn || sec.classList.contains('is-open')) return;
    sec.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    panel.style.maxHeight = panel.scrollHeight + 'px';
  }

  function accClose(sec) {
    var panel = accPanel(sec), btn = accBtn(sec);
    if (!panel || !btn || !sec.classList.contains('is-open')) return;
    panel.style.maxHeight = panel.scrollHeight + 'px';
    void panel.offsetHeight; /* pin current height, force reflow */
    sec.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    panel.style.maxHeight = '0px';
  }

  function accOpenExclusively(sec) {
    accSections.forEach(function (s) { if (s !== sec) accClose(s); });
    accOpen(sec);
  }

  function ensureRowVisible(sec) {
    var btn = accBtn(sec);
    var header = document.querySelector('.site-header');
    if (!btn) return;
    var limit = (header ? header.offsetHeight : 0) + 12;
    var top = btn.getBoundingClientRect().top;
    if (top < limit) {
      window.scrollTo({ top: window.pageYOffset + (top - limit), behavior: 'smooth' });
    }
  }

  function initAccordion() {
    accSections = Array.prototype.slice.call(document.querySelectorAll('.acc'));
    if (accSections.length === 0) return;

    accSections.forEach(function (sec) {
      var panel = accPanel(sec);
      var btn = accBtn(sec);
      if (!panel || !btn) return;

      btn.addEventListener('click', function () {
        if (sec.classList.contains('is-open')) accClose(sec);
        else accOpenExclusively(sec);
        /* When a tall panel above collapses, this row can slip
           under the sticky header — bring it back into view. */
        window.setTimeout(function () { ensureRowVisible(sec); }, 560);
      });

      /* Once fully open, release the height so content can reflow */
      panel.addEventListener('transitionend', function (e) {
        if (e.propertyName === 'max-height' && sec.classList.contains('is-open')) {
          panel.style.maxHeight = 'none';
        }
      });
    });

    /* Initial state — all sections closed on first load.
       If the URL hash points at an accordion section (e.g. a
       "Back to Portfolio" link from a project page), open only
       that one section instead. */
    var hashTarget = null;
    if (location.hash && location.hash.length > 1) {
      var t = document.querySelector(location.hash);
      if (t && t.classList && t.classList.contains('acc')) hashTarget = t;
    }

    accSections.forEach(function (s) {
      var panel = accPanel(s);
      var btn = accBtn(s);
      if (!panel || !btn) return;
      if (s === hashTarget) {
        s.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = 'none';
      } else {
        s.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = '0px';
      }
    });

    /* If the hash is set after load (e.g. by a tool or an edited
       URL), still expand the targeted accordion section. */
    window.addEventListener('hashchange', function () {
      if (!location.hash || location.hash.length < 2) return;
      var t = document.querySelector(location.hash);
      if (t && t.classList && t.classList.contains('acc')) accOpenExclusively(t);
    });
  }

  /* ---------------------------------------------------------
     Smooth scroll for in-page anchors
     Anchors that target an accordion section expand it first.
     --------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();

        /* Accordion sections: expand (exclusively) before scrolling */
        if (target.classList.contains('acc')) accOpenExclusively(target);

        var headerH = document.querySelector('.site-header');
        var offset = headerH ? headerH.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset + 1;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ---------------------------------------------------------
     Hero carousel
     --------------------------------------------------------- */
  function initHero() {
    var hero = document.querySelector('.hero__track');
    if (!hero) return;
    var slides = Array.prototype.slice.call(hero.querySelectorAll('.hero__slide'));
    var dots = Array.prototype.slice.call(hero.querySelectorAll('.hero__dot'));
    if (slides.length === 0) return;

    var current = 0;
    var timer = null;
    var INTERVAL = 5000;

    function show(idx) {
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
      current = idx;
    }
    function next() { show((current + 1) % slides.length); }
    function start() { stop(); timer = setInterval(next, INTERVAL); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { show(i); start(); });
    });

    // Pause on hover, resume on leave
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);

    // Pause when tab hidden
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    show(0);
    start();
  }

  /* ---------------------------------------------------------
     Render project cards from projects.json
     --------------------------------------------------------- */
  function renderCards(projects) {
    var grid = document.getElementById('cards-grid');
    if (!grid) return;

    /* Icon-tile glyphs (app-icon style) for the project cards.
       MORA / SETU / VARAHI use the updated logo files. */
    var glyphs = {
      'mora': '<img class="card__glyph-img card__glyph-img--mora" src="assets/logos/mora.svg" alt="" aria-hidden="true" loading="lazy">',
      'setu': '<img class="card__glyph-img card__glyph-img--setu" src="assets/logos/setu.svg" alt="" aria-hidden="true" loading="lazy">',
      'varahi-brand': '<img class="card__glyph-img card__glyph-img--varahi" src="assets/logos/varahi.svg" alt="" aria-hidden="true" loading="lazy">',
      'project-08': '浪人'
    };

    var html = projects.map(function (p, i) {
      var num = (i + 1 < 10 ? '0' : '') + (i + 1);
      var glyph = glyphs[p.id] || p.title.charAt(0);
      var glyphClass = 'card__glyph';
      if (p.id === 'project-08') glyphClass += ' card__glyph--kanji';
      return '' +
        '<article class="card" data-id="' + p.id + '">' +
          '<a class="card__tile" href="projects/' + p.page + '" aria-label="' + p.title + ' — view project">' +
            '<span class="' + glyphClass + '">' + glyph + '</span>' +
          '</a>' +
          '<h3 class="card__title">' + num + ' &mdash; ' + p.title + '</h3>' +
          '<p class="card__subtitle">' + p.category + '</p>' +
          '<p class="card__about-label">About</p>' +
          '<p class="card__desc">' + p.description + '</p>' +
          '<a class="card__viewmore" href="projects/' + p.page + '">' +
            'View More' +
            '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</a>' +
        '</article>';
    }).join('');

    grid.innerHTML = html;
  }

  function initCards() {
    var grid = document.getElementById('cards-grid');
    if (!grid) return;

    // Path to JSON relative to the page (index.html at site root)
    var jsonPath = 'data/projects.json';
    fetch(jsonPath)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        var projects = (data && data.projects) ? data.projects : [];
        if (projects.length === 0) {
          grid.innerHTML = '<p class="json-note">No projects found in <code>data/projects.json</code>.</p>';
          return;
        }
        renderCards(projects);

        /* The panel height of the Selected Projects accordion is
           released after the cards render, re-measure if needed */
        var sec = grid.closest('.acc');
        if (sec && sec.classList.contains('is-open')) {
          var panel = accPanel(sec);
          if (panel) panel.style.maxHeight = 'none';
        }
      })
      .catch(function (err) {
        console.warn('Could not load projects.json:', err);
        // Fallback: keep server-rendered cards if any (none by default).
        grid.innerHTML =
          '<p class="json-note">Projects could not be loaded from <code>data/projects.json</code>. ' +
          'When served over file:// some browsers block fetch. Use a local server or deploy to GitHub Pages / Netlify.</p>';
      });
  }

  /* ---------------------------------------------------------
     Active nav state based on scroll position
     --------------------------------------------------------- */
  function initScrollSpy() {
    var links = document.querySelectorAll('.nav a[href^="#"]');
    var sections = [];
    links.forEach(function (a) {
      var id = a.getAttribute('href');
      if (id.length > 1) {
        var sec = document.querySelector(id);
        if (sec) sections.push({ link: a, el: sec });
      }
    });
    if (sections.length === 0) return;

    function update() {
      var headerH = document.querySelector('.site-header');
      var offset = headerH ? headerH.offsetHeight + 20 : 20;
      var pos = window.pageYOffset + offset;
      var current = null;
      sections.forEach(function (s) {
        if (s.el.offsetTop <= pos) current = s;
      });
      links.forEach(function (l) { l.classList.remove('is-active'); });
      if (current) current.link.classList.add('is-active');
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initAccordion();
    initSmoothScroll();
    initHero();
    initCards();
    initScrollSpy();
  });
})();
