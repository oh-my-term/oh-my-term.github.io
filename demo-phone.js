/* Connect the product soft keyboard to the offline terminal preview. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = root.lang;
  var sent = [];
  var floatingKeyboard = false;
  var workspace = new window.DemoWorkspace();

  window.__setDemo = function (device, view, theme, nextLang) {
    if (device !== root.dataset.device || view !== root.dataset.view) {
      root.dataset.device = device;
      root.dataset.view = view;
      root.dataset.nativeInput = 'false';
      workspace.modeChanged();
      for (var session of workspace.sessions.values()) if (session.screen) session.screen.terminal.textarea.inputMode = device === 'mobile' ? 'none' : 'text';
    }
    if (theme && theme !== root.dataset.theme) {
      root.dataset.theme = theme;
      document.body.classList.toggle('theme-light', theme === 'light');
      for (var session of workspace.sessions.values()) session.screen?.theme(theme);
    }
    if (nextLang && nextLang !== lang) window.__setLang(nextLang);
  };

  /* ---------- i18n bridge (softkey/snippets/sym keys from omta) ---------- */
  var dict = window.OMT_KB_I18N || {};
  function t(key, vars) {
    var entry = dict[key];
    var s = entry ? (entry[lang] != null ? entry[lang] : entry.en) : key;
    if (vars) for (var k in vars) s = s.replace('{' + k + '}', vars[k]);
    return s;
  }
  function tHtml(key, vars) {
    var d = document.createElement('div');
    d.textContent = t(key, vars);
    return d.innerHTML;
  }
  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label')));
    });
    if (window.__omtKb) {
      try {
        window.__omtKb.renderQwerty();
        window.__omtKb.renderSymTabs();
        window.__omtKb.renderSymGrid();
      } catch (e) {}
    }
  }
  globalThis.__omtI18n = {
    omtModuleT: function (_host, key, vars) { return t(key, vars); },
    omtModuleTHtml: function (_host, key, vars) { return tHtml(key, vars); }
  };
  window.__setLang = function (next) {
    lang = next;
    document.documentElement.lang = next;
    document.documentElement.classList.toggle('lang-zh', next === 'zh');
    document.documentElement.classList.toggle('lang-en', next === 'en');
    document.title = next === 'zh' ? 'oh-my-term 终端演示' : 'oh-my-term terminal demo';
    var labels = { demoSessionSearch: ['搜索会话', 'Search sessions'], demoDeviceSearch: ['搜索设备', 'Search devices'],
      demoNewDeviceSearch: ['搜索设备', 'Search devices'] };
    for (var id in labels) document.getElementById(id).placeholder = labels[id][next === 'zh' ? 0 : 1];
    applyI18n();
    workspace.render();
  };

  /* ---------- host contract ---------- */
  var host = {
    isMobile: function () { return root.dataset.device === 'mobile'; },
    canSend: function () { return workspace.visible.length > 0; },
    send: function (seq) { sent.push(seq); workspace.send(seq); },
    requestFit: function () { for (var id of workspace.visible) workspace.sessions.get(id).screen?.resize(); },
    syncGeometry: function () {},
    inputSuppressed: function () { return false; },
    forEachTextarea: function (visit) {
      for (var id of workspace.visible) {
        var screen = workspace.sessions.get(id).screen;
        if (screen) visit(screen.terminal.textarea);
      }
    },
    focusTerminal: function () {},
    normalFloatingKeyboardMode: function () { return root.dataset.view === 'normal' ? floatingKeyboard : null; },
    isFloatingKeyboard: function () { return root.dataset.view === 'normal' && floatingKeyboard; },
    toggleNormalFloatingKeyboard: function () { setFloatingKeyboard(!floatingKeyboard); },
    keyboardExpansionChanged: function (expanded) { if (expanded) root.dataset.nativeInput = 'false'; },
    switchToNativeKeyboard: function () {
      window.__omtKb.collapseSoftKeyboard();
      root.dataset.nativeInput = 'true';
      var session = workspace.activeSession;
      if (session?.screen) {
        session.screen.terminal.textarea.inputMode = 'text';
        session.screen.terminal.focus();
      }
    },
    readClipboardText: function () { return ''; },
    t: t,
    tHtml: tHtml
  };

  function setFloatingKeyboard(enabled) {
    floatingKeyboard = enabled;
    root.dataset.floatingKeyboard = String(enabled);
    document.querySelector('[data-act="set-normal-floating-keyboard"]').checked = enabled;
  }

  /* Host-side data-act delegation for the static DOM keys — mirrors the
     reference implementation in the kb-harness page. */
  function installKbActs(kb) {
    var ACTS = {
      click: {
        'soft-key': function (el) { kb.sendSoftKey(el.getAttribute('data-arg-key')); },
        'toggle-modifier': function (el) { kb.toggleModifier(el.getAttribute('data-arg-mod')); },
        'toggle-snippet-panel': function () { kb.toggleSnippetPanel(); },
        'toggle-clipboard-panel': function () { kb.toggleClipboardPanel(); },
        'expand-soft-keyboard': function () { kb.expandKeyAction(); },
        'collapse-soft-keyboard': function () { kb.collapseSoftKeyboard(); },
        'toggle-settings-panel': function () { kb.toggleSettingsPanel(); },
        'toggle-symbol-layer': function () { kb.toggleSymbolLayer(); },
        'set-lp-delay': function (el) { kb.setLpDelay(Number(el.getAttribute('data-arg-ms'))); },
        'set-scrub-speed': function (el) { kb.setScrubGain(Number(el.getAttribute('data-arg-scale'))); },
        'set-scrub-slop': function (el) { kb.setSlopGain(Number(el.getAttribute('data-arg-gain'))); },
        'start-add-snippet': function () { kb.startAddSnippet(); },
        'toggle-sort-mode': function () { kb.toggleSortMode(); },
        'insert-snippet-char': function (el) { kb.insertSnippetChar({ nl: '\n', tab: '\t', esc: '\x1b' }[el.getAttribute('data-arg-char')]); },
        'save-snippet': function () { kb.saveSnippet(); },
        'cancel-snippet-form': function () { kb.cancelSnippetForm(); },
        'snippet-send': function (el) { kb.sendSnippet(Number(el.getAttribute('data-arg-id'))); },
        'snippet-pin': function (el) { kb.pinSnippet(Number(el.getAttribute('data-arg-id'))); },
        'snippet-edit': function (el) { kb.startEditSnippet(Number(el.getAttribute('data-arg-id'))); },
        'snippet-delete': function (el) { kb.deleteSnippet(Number(el.getAttribute('data-arg-id'))); }
      },
      change: {
        'set-flick-gesture': function (el) { kb.setFlickGesture(el.checked); },
        'set-haptic': function (el) { kb.setHaptic(el.checked); },
        'set-expand-native': function (el) { kb.setExpandNative(el.checked); },
        'set-normal-floating-keyboard': function (el) { setFloatingKeyboard(el.checked); }
      },
      contextmenu: {
        'snippet-handle': function (el, ev) { ev.preventDefault(); ev.stopPropagation(); }
      }
    };
    var dispatch = function (ev) {
      var target = ev.target;
      if (!target || typeof target.closest !== 'function') return;
      var el = target.closest('[data-act]');
      if (!el) return;
      var table = ACTS[ev.type];
      var act = el.getAttribute('data-act');
      var handler = table && Object.prototype.hasOwnProperty.call(table, act) ? table[act] : null;
      if (handler) handler(el, ev);
    };
    document.addEventListener('click', dispatch);
    document.addEventListener('change', dispatch);
    document.addEventListener('contextmenu', dispatch);
  }

  /* Desktop visitors drive a touch-bound component with a mouse: synthesize
     TouchEvents from pointer events for keys bound via the touch path.
     - pointer capture on the keyboard root so releases outside still arrive
     - pointercancel maps to touchcancel (component clears holds on cancel)
     - only the browser's own trusted compat-click is suppressed afterwards;
       the component's internal btn.click() commits (isTrusted=false) pass */
  function installTouchShim(root) {
    var active = null, lastSynth = 0;
    function mkTouch(e, target) {
      return new Touch({
        identifier: 7, target: target,
        clientX: e.clientX, clientY: e.clientY,
        pageX: e.pageX, pageY: e.pageY,
        screenX: e.screenX, screenY: e.screenY,
        radiusX: 2, radiusY: 2, rotationAngle: 0, force: 1
      });
    }
    function dispatch(type, e, target, touches) {
      var tc = mkTouch(e, target);
      target.dispatchEvent(new TouchEvent(type, {
        touches: touches, targetTouches: touches, changedTouches: [tc],
        bubbles: true, cancelable: true, composed: true
      }));
    }
    root.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      var key = e.target.closest('.kb-key, .sym-tab');
      if (!key || !key._kbBound) return;
      try { root.setPointerCapture(e.pointerId); } catch (err) {}
      active = key;
      dispatch('touchstart', e, key, [mkTouch(e, key)]);
      e.preventDefault();
    });
    root.addEventListener('pointermove', function (e) {
      if (!active || e.pointerType !== 'mouse') return;
      dispatch('touchmove', e, active, [mkTouch(e, active)]);
    });
    function finish(e, type) {
      if (!active || e.pointerType !== 'mouse') return;
      dispatch(type, e, active, []);
      active = null;
      lastSynth = Date.now();
    }
    root.addEventListener('pointerup', function (e) { finish(e, 'touchend'); });
    root.addEventListener('pointercancel', function (e) { finish(e, 'touchcancel'); });
    root.addEventListener('click', function (e) {
      if (e.isTrusted && Date.now() - lastSynth < 800 && e.target.closest('.kb-key, .sym-tab')) {
        e.preventDefault(); e.stopPropagation();
      }
    }, true);
  }

  function init() {
    if (!window.__omtSoftKeyboard || !document.getElementById('softKeyboard')) return;
    try {
      var component = window.__omtSoftKeyboard;
      var kb = new component.SoftKeyboard(host, component.lookupPinyin);
      kb.setup({ floating: true });
      document.getElementById('softKeyboard').style.display = 'block';
      window.__omtKb = kb;
      kb.rememberClipboardText('cargo test');
      installKbActs(kb);
      installTouchShim(document.getElementById('softKeyboard'));
      window.__setLang(lang);
      if (reduceMotion && kb.setFlickGesture) kb.setFlickGesture(false);
      /* lead with the full layout: it is the product's signature view */
      if (!location.hash.includes('collapsed')) kb.expandSoftKeyboard();
    } catch (err) {
      if (window.console) console.warn('soft keyboard unavailable:', err);
    }
    window.__demo = {
      ready: true,
      kb: window.__omtKb || null,
      sent: sent,
      screen: function (id) {
        var s = workspace.sessions.get(id) || workspace.activeSession;
        return s ? s.screen : null;
      },
      lang: function () { return lang; }
    };
  }

  var keyboardToggle = document.getElementById('demoKeyboardToggle');
  keyboardToggle.addEventListener('click', function () {
    var hidden = root.dataset.keyboardHidden !== 'true';
    root.dataset.keyboardHidden = String(hidden);
    keyboardToggle.setAttribute('aria-pressed', String(!hidden));
  });
  document.body.classList.toggle('theme-light', root.dataset.theme === 'light');
  init();
})();
