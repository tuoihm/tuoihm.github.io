/* ============================================================
   Hoang Minh Tuoi — tuoihm.github.io
   Progressive-enhancement vanilla JS: theme toggle, mobile nav,
   scroll-spy on landing page, and project category filters.
   ============================================================ */

(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- theme ---------- */

  var themeBtn   = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');

  function paintTheme(theme) {
    root.dataset.theme = theme;
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(theme === 'light'));

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0d0e12' : '#f5f3ee');
  }

  paintTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      paintTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- mobile nav ---------- */

  var navToggle = document.getElementById('nav-toggle');
  var nav       = document.getElementById('nav');

  function closeNav() {
    if (!nav) return;
    nav.classList.remove('is-open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ---------- scrollspy (home page only) ---------- */

  var links = Array.prototype.slice.call(document.querySelectorAll('a[data-nav]'));
  var sections = links
    .map(function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return null;
      return document.querySelector(href);
    })
    .filter(Boolean);

  if (sections.length) {
    var ticking = false;

    function syncSpy() {
      ticking = false;

      var line = window.innerHeight * 0.3;
      var atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      var current = atBottom ? sections[sections.length - 1] : sections[0];

      if (!atBottom) {
        for (var i = 0; i < sections.length; i++) {
          if (sections[i].getBoundingClientRect().top <= line) current = sections[i];
        }
      }

      links.forEach(function (a) {
        a.classList.toggle('is-current', a.getAttribute('href') === '#' + current.id);
      });
    }

    function requestSpy() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(syncSpy);
    }

    addEventListener('scroll', requestSpy, { passive: true });
    addEventListener('resize', requestSpy);
    syncSpy();
  }

  /* ---------- project filters ---------- */

  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#project-grid .card'));
  var empty = document.getElementById('grid-empty');

  if (chips.length && cards.length) {
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', String(chip.classList.contains('is-active')));

      chip.addEventListener('click', function () {
        var want = chip.dataset.filter;
        var shown = 0;

        chips.forEach(function (c) {
          var active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', String(active));
        });

        cards.forEach(function (card) {
          var match = want === 'all' || card.dataset.cat === want;
          card.hidden = !match;
          if (match) shown++;
        });

        if (empty) empty.hidden = shown > 0;
      });
    });
  }
})();
