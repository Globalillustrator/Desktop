/* ============================================================
   Rakesh Mohan — Portfolio
   projects.js — individual project page behaviour
   - mobile nav toggle (shared header behaviour)
   - load project JSON data and render JSON-driven pages
   - lightbox for long vertical images
   - prev / next project navigation from projects.json
   - back to portfolio
   ============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     Shared header behaviour (mobile nav)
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
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          nav.classList.remove('is-open');
          toggle.classList.remove('is-open');
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Lightbox
     --------------------------------------------------------- */
  function initLightbox() {
    var lb = document.getElementById('lightbox');
    if (!lb) return;
    var img = lb.querySelector('.lightbox__img');
    var cap = lb.querySelector('.lightbox__caption');

    function open(src, caption) {
      img.src = src;
      cap.textContent = caption || '';
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
      img.src = '';
    }

    // Delegate clicks on any [data-lightbox] image
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-lightbox]');
      if (t) {
        e.preventDefault();
        var src = t.getAttribute('data-lightbox') || t.src;
        var cap = t.getAttribute('data-caption') || t.getAttribute('alt') || '';
        open(src, cap);
      }
    });

    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lightbox__close')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) close();
    });
  }

  /* ---------------------------------------------------------
     JSON-driven project renderer
     A project page declares its id via <body data-project-id="...">
     and a container #project-content[data-json="true"].
     projects.js fetches ../data/projects.json, finds the project,
     and renders its "sections" array into the container.
     Supported section types:
       - image   : { type:"image", src, alt, caption? }
       - gif     : { type:"gif",   src, alt, caption? }
       - html    : { type:"html",  html }   (raw HTML block)
       - embed   : { type:"embed", src, height? }  (iframe)
       - heading : { type:"heading", text }
       - text    : { type:"text", text }
     --------------------------------------------------------- */
  function renderSection(sec) {
    switch (sec.type) {
      case 'image':
        return '<figure class="long-stack__item">' +
                 '<img src="' + sec.src + '" alt="' + (sec.alt || '') + '" ' +
                       'data-lightbox="' + sec.src + '" data-caption="' + (sec.caption || sec.alt || '') + '" loading="lazy">' +
                 (sec.caption ? '<figcaption>' + sec.caption + '</figcaption>' : '') +
               '</figure>';
      case 'gif':
        return '<figure class="media-gif">' +
                 '<img src="' + sec.src + '" alt="' + (sec.alt || 'Animated GIF') + '" loading="lazy">' +
                 (sec.caption ? '<figcaption>' + sec.caption + '</figcaption>' : '') +
               '</figure>';
      case 'html':
        return '<div class="case-custom">' + sec.html + '</div>';
      case 'embed':
        return '<div class="embed-frame"><iframe src="' + sec.src + '" height="' +
                 (sec.height || 480) + '" title="' + (sec.title || 'Embedded content') +
                 '"></iframe></div>';
      case 'heading':
        return '<h2 class="case-section__title">' + sec.text + '</h2>';
      case 'text':
        return '<p class="case-section__text">' + sec.text + '</p>';
      default:
        return '';
    }
  }

  function initJsonProject() {
    var body = document.body;
    var id = body.getAttribute('data-project-id');
    var container = document.getElementById('project-content');
    if (!id || !container || container.getAttribute('data-json') !== 'true') return;

    fetch('../data/projects.json')
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var projects = (data && data.projects) ? data.projects : [];
        var idx = -1;
        for (var i = 0; i < projects.length; i++) {
          if (projects[i].id === id) { idx = i; break; }
        }
        if (idx === -1) {
          container.innerHTML = '<p class="json-note">Project <code>' + id + '</code> not found in <code>data/projects.json</code>.</p>';
          return;
        }
        var p = projects[idx];

        // Fill hero header if placeholders exist
        var titleEl = document.querySelector('[data-fill="title"]');
        if (titleEl) titleEl.textContent = p.title;
        var subEl = document.querySelector('[data-fill="subtitle"]');
        if (subEl) subEl.textContent = p.subtitle;
        var catEl = document.querySelector('[data-fill="category"]');
        if (catEl) catEl.textContent = p.category;
        var sumEl = document.querySelector('[data-fill="summary"]');
        if (sumEl) sumEl.textContent = p.summary || p.description;
        document.title = p.title + ' — Rakesh Mohan';

        // Render sections
        var sections = p.sections || [];
        if (sections.length === 0) {
          container.innerHTML =
            '<div class="json-note">No <code>sections</code> defined for this project yet. ' +
            'Add entries to <code>data/projects.json</code> using types: <code>image</code>, ' +
            '<code>gif</code>, <code>html</code>, <code>embed</code>, <code>heading</code>, <code>text</code>.</div>';
        } else {
          container.innerHTML = sections.map(renderSection).join('\n');
        }

        // Prev / next
        renderPrevNext(projects, idx);
      })
      .catch(function (err) {
        console.warn('Could not load projects.json:', err);
        container.innerHTML =
          '<p class="json-note">Project data could not be loaded from <code>../data/projects.json</code>. ' +
          'Serve via a local HTTP server or deploy to GitHub Pages / Netlify.</p>';
      });
  }

  function renderPrevNext(projects, idx) {
    var prevEl = document.getElementById('prev-project');
    var nextEl = document.getElementById('next-project');
    var n = projects.length;
    if (n < 2) return;
    var prev = projects[(idx - 1 + n) % n];
    var next = projects[(idx + 1) % n];
    if (prevEl) {
      prevEl.href = prev.page;
      var pn = prevEl.querySelector('.project-nav__name');
      if (pn) pn.textContent = (prev.title === 'Varahi' && prev.subtitle) ? prev.subtitle : prev.title;
    }
    if (nextEl) {
      nextEl.href = next.page;
      var nn = nextEl.querySelector('.project-nav__name');
      if (nn) nn.textContent = (next.title === 'Varahi' && next.subtitle) ? next.subtitle : next.title;
    }
  }

  /* For custom HTML pages (mora, fego), wire up prev/next from
     the body data-project-id as well, without rendering content. */
  function initCustomPrevNext() {
    var body = document.body;
    var id = body.getAttribute('data-project-id');
    var prevEl = document.getElementById('prev-project');
    var nextEl = document.getElementById('next-project');
    if (!id || (!prevEl && !nextEl)) return;
    // Only run if not already handled by JSON renderer
    if (document.getElementById('project-content') &&
        document.getElementById('project-content').getAttribute('data-json') === 'true') return;

    fetch('../data/projects.json')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var projects = (data && data.projects) ? data.projects : [];
        var idx = -1;
        for (var i = 0; i < projects.length; i++) {
          if (projects[i].id === id) { idx = i; break; }
        }
        if (idx === -1) return;
        renderPrevNext(projects, idx);
      })
      .catch(function () { /* silently ignore on custom pages */ });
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

    fetch(pathPrefix + 'data/projects.json')
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var projects = (data && data.projects) ? data.projects : [];
        var html = projects.map(function (p) {
          var label = p.title;
          var sub = p.subtitle || '';
          return '<a href="' + p.page + '">' +
                   '<span class="np-name">' + label + '</span>' +
                   '<span class="np-sub">' + sub + '</span>' +
                 '</a>';
        }).join('');
        panel.innerHTML = html;
      })
      .catch(function () {});

    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      dropdown.classList.toggle('is-open');
    });
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('is-open');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initLightbox();
    initJsonProject();
    initCustomPrevNext();
    initCompetenciesDropdown('../');
  });
})();
