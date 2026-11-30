/* oh-my-term landing — page-level interactions
   nav state, scroll reveal, language and theme toggles.
   The phone demo (real Soft Keyboard v3) lives in demo-phone.js and runs
   inside the demo-phone.html iframe. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- nav ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    /* safety net: never leave content invisible if the observer misfires */
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }, 1500);
  }

  /* ---------- language toggle ---------- */
  var langToggle = document.getElementById('langToggle');
  var themeToggle = document.getElementById('themeToggle');
  var burger = document.getElementById('navBurger');

  function updateControlLabels(lang) {
    var zh = lang === 'zh';
    if (langToggle) langToggle.setAttribute('aria-label', zh ? '切换到英文' : 'Switch to Chinese');
    if (themeToggle) themeToggle.setAttribute('aria-label', zh ? '切换深色或浅色主题' : 'Toggle light or dark theme');
    if (burger) burger.setAttribute('aria-label', zh ? '菜单' : 'Menu');
  }

  updateControlLabels(document.documentElement.lang);
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var root = document.documentElement;
      var next = root.classList.contains('lang-zh') ? 'en' : 'zh';
      root.classList.remove('lang-zh', 'lang-en');
      root.classList.add('lang-' + next);
      root.lang = next;
      try { localStorage.setItem('omt-lang', next); } catch (e) {}
      updateControlLabels(next);
      document.title = (next === 'zh'
        ? root.getAttribute('data-title-zh')
        : root.getAttribute('data-title-en')) || document.title;
      var frame = document.querySelector('.phone-frame');
      if (frame && frame.contentWindow && frame.contentWindow.__setLang) {
        try { frame.contentWindow.__setLang(next); } catch (e) {}
      }
    });
  }

  /* ---------- theme toggle (light/dark; set pre-paint by the inline head script) ---------- */
  function applyThemeSideEffects(t) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'light' ? '#f6f7f5' : '#08090d');
    /* architecture iframes take their theme from the URL query */
    Array.prototype.forEach.call(document.querySelectorAll('iframe.arch-live'), function (f) {
      f.src = f.src.replace(/([?&]theme=)(dark|light)/, '$1' + t);
    });
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var root = document.documentElement;
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('omt-theme', next); } catch (e) {}
      applyThemeSideEffects(next);
    });
  }
  /* initial load: the iframe srcs are written dark in HTML; sync them to the
     theme the head script already applied */
  applyThemeSideEffects(document.documentElement.getAttribute('data-theme') || 'dark');

  /* ---------- mobile nav burger ---------- */
  var navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (ev) {
      if (ev.target.closest('a')) {
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function (ev) {
      if (navLinks.classList.contains('open') && !ev.target.closest('.nav')) {
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) {
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();
