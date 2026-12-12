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
    document.querySelectorAll('[data-aria-zh]').forEach(function (el) {
      el.setAttribute('aria-label', zh ? el.dataset.ariaZh : el.dataset.ariaEn);
    });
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
      document.dispatchEvent(new Event('omt-language-change'));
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

  const navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    navLinks.id = 'site-navigation';
    burger.setAttribute('aria-controls', navLinks.id);

    function setOpen(open) {
      navLinks.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    }

    burger.addEventListener('click', () => {
      const opening = !navLinks.classList.contains('open');
      setOpen(opening);
      if (opening) navLinks.querySelector('a').focus({ preventScroll: true });
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.nav') || event.target.closest('.nav-links a')) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setOpen(false);
        burger.focus();
      }
    });
    nav.addEventListener('focusout', event => {
      if (event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
    });
    const compact = matchMedia('(max-width: 1000px)');
    compact.addEventListener?.('change', () => setOpen(false));
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const previous = document.activeElement;
      const input = document.createElement('textarea');
      input.value = text;
      input.readOnly = true;
      input.style.cssText = 'position:fixed;opacity:0;inset:0';
      document.body.append(input);
      try {
        input.select();
        return document.execCommand('copy');
      } catch {
        return false;
      } finally {
        input.remove();
        previous?.focus({ preventScroll: true });
      }
    }
  }

  function createCopyBtn(pre) {
    const button = document.createElement('button');
    const initial = '<span class="l-zh">复制</span><span class="l-en">Copy</span>';
    button.type = 'button';
    button.className = 'copy-btn';
    button.setAttribute('aria-live', 'polite');
    button.innerHTML = initial;
    let timer;
    button.addEventListener('click', async () => {
      const text = visibleText(pre).trim();
      if (!text) return;
      const copied = await copy(text);
      button.classList.toggle('copied', copied);
      button.innerHTML = copied
        ? '<span class="l-zh">已复制 ✓</span><span class="l-en">Copied ✓</span>'
        : '<span class="l-zh">请手动复制</span><span class="l-en">Copy manually</span>';
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.classList.remove('copied');
        button.innerHTML = initial;
      }, 2400);
    });
    return button;
  }

  function visibleText(el) {
    var clone = el.cloneNode(true);
    var hide = document.documentElement.classList.contains('lang-zh') ? '.l-en' : '.l-zh';
    Array.prototype.forEach.call(clone.querySelectorAll(hide), function (n) { n.remove(); });
    return clone.textContent || '';
  }

  Array.prototype.forEach.call(document.querySelectorAll('.dep-term'), function (box) {
    var bar = box.querySelector('.dep-term-bar');
    var pre = box.querySelector('pre');
    if (bar && pre) bar.appendChild(createCopyBtn(pre));
  });

  Array.prototype.forEach.call(document.querySelectorAll('pre.doc-pre'), function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'doc-pre-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    wrap.appendChild(createCopyBtn(pre));
  });
})();
