/* ============================================================
   Rakesh Mohan — Portfolio
   main.js — homepage behaviour
   - mobile navigation toggle
   - smooth-scroll for in-page nav
   - hero carousel (auto + dot navigation)
   - render Competencies cards from data/projects.json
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
     Smooth scroll for in-page anchors
     --------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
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
     Render Competencies cards from projects.json
     --------------------------------------------------------- */
  function renderCards(projects) {
    var grid = document.getElementById('cards-grid');
    if (!grid) return;

    var html = projects.map(function (p) {
      return '' +
        '<article class="card" data-id="' + p.id + '">' +
          '<a class="card__media" href="projects/' + p.page + '" aria-label="' + p.title + ' — view project">' +
            '<img src="' + p.cover + '" alt="' + p.title + ' cover" loading="lazy">' +
          '</a>' +
          '<div class="card__body">' +
            '<p class="card__label">' + p.category + '</p>' +
            '<h3 class="card__title">' + p.title + '</h3>' +
            '<p class="card__subtitle">' + p.subtitle + '</p>' +
            '<p class="card__about-label">About</p>' +
            '<p class="card__desc">' + p.description + '</p>' +
            '<a class="card__viewmore" href="projects/' + p.page + '">' +
              'View More' +
              '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</a>' +
          '</div>' +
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
     Competencies dropdown — populated from projects.json
     --------------------------------------------------------- */
  function initCompetenciesDropdown(pathPrefix) {
    pathPrefix = pathPrefix || '';
    var dropdown = document.getElementById('competencies-dropdown');
    var panel = document.getElementById('competencies-panel');
    var trigger = dropdown ? dropdown.querySelector('.nav-dropdown__trigger') : null;
    if (!dropdown || !panel || !trigger) return;

    // Populate from projects.json
    fetch(pathPrefix + 'data/projects.json')
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var projects = (data && data.projects) ? data.projects : [];
        var html = projects.map(function (p) {
          var label = p.title;
          var sub = p.subtitle || '';
          if (p.title === 'Varahi' && p.subtitle) {
            label = 'Varahi';
            sub = p.subtitle;
          }
          return '<a href="' + pathPrefix + 'projects/' + p.page + '">' +
                   '<span class="np-name">' + label + '</span>' +
                   '<span class="np-sub">' + sub + '</span>' +
                 '</a>';
        }).join('');
        panel.innerHTML = html;
      })
      .catch(function () {});

    // Toggle on click
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      dropdown.classList.toggle('is-open');
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('is-open');
      }
    });
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initSmoothScroll();
    initHero();
    initCards();
    initScrollSpy();
    initCompetenciesDropdown('');
  });
})();
