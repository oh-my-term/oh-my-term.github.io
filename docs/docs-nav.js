/* A document tree with an outline under each chapter. */
(function () {
  'use strict';

  var home = { href: '../docs.html', zh: '文档首页', en: 'Docs home' };
  var chapters = [
    { id: 'start', href: '../getting-started.html', zh: '快速上手', en: 'Get started' },
    { id: 'omtn', href: 'omtn.html', zh: '客户端手册', en: 'Client manual' },
    { id: 'overview', href: 'overview.html', zh: '项目总览', en: 'Overview' },
    { id: 'omts', href: 'omts.html', zh: '自建服务端 omts', en: 'Self-host omts' },
    { id: 'omtc', href: 'omtc.html', zh: '设备端 omtc', en: 'Device agent omtc' },
    { id: 'admin', href: 'admin.html', zh: '管理员手册', en: 'Admin manual' }
  ];

  function setLabel(el, zh, en) {
    [['zh', zh], ['en', en]].forEach(function (label) {
      var span = document.createElement('span');
      span.className = 'l-' + label[0];
      span.textContent = label[1];
      el.appendChild(span);
    });
  }

  function link(href, zh, en) {
    var a = document.createElement('a');
    a.href = href;
    setLabel(a, zh, en);
    return a;
  }

  function branch() {
    var list = document.createElement('ul');
    list.className = 'doc-nav-children';
    return list;
  }

  var page = document.body.getAttribute('data-doc');
  var side = document.getElementById('docSide');
  var nav = document.getElementById('docNav');
  var pager = document.getElementById('docPager');
  var index = chapters.findIndex(function (chapter) { return chapter.id === page; });
  var sections = [];

  function addOutline(source, list, prefix) {
    var parent = null;
    var children = null;
    source.querySelectorAll('.doc-sec > h2, .doc-sec > h3[id], .gs-sec .gs-step').forEach(function (heading) {
      var zh = heading.querySelector('.l-zh');
      var en = heading.querySelector('.l-en');
      var target = heading.id ? heading : heading.closest('section[id]');
      if (!target || !zh || !en) return;

      var row = document.createElement('li');
      var item = link(prefix + '#' + target.id, zh.textContent.trim(), en.textContent.trim());
      row.appendChild(item);
      if (heading.tagName === 'H3' && parent) {
        if (!children) {
          children = branch();
          parent.appendChild(children);
        }
        children.appendChild(row);
      } else {
        list.appendChild(row);
        parent = row;
        children = null;
      }
      if (source === document) sections.push({ target: target, link: item });
    });
  }

  var root = document.createElement('ul');
  chapters.forEach(function (chapter) {
    var current = chapter.id === page;
    var row = document.createElement('li');
    var header = document.createElement('div');
    header.className = 'doc-nav-row';

    var chapterLink = link(chapter.href, chapter.zh, chapter.en);
    chapterLink.id = 'doc-nav-' + chapter.id + '-link';
    if (current) chapterLink.setAttribute('aria-current', 'page');

    var list = branch();
    list.id = 'doc-nav-' + chapter.id + '-sections';
    list.hidden = !current;
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'doc-nav-toggle';
    toggle.setAttribute('aria-labelledby', chapterLink.id);
    toggle.setAttribute('aria-controls', list.id);
    toggle.setAttribute('aria-expanded', String(current));
    header.append(toggle, chapterLink);
    row.append(header, list);
    root.appendChild(row);

    var loaded = current;
    var loading = false;
    if (current) addOutline(document, list, '');

    toggle.addEventListener('click', async function () {
      list.hidden = !list.hidden;
      toggle.setAttribute('aria-expanded', String(!list.hidden));
      if (list.hidden || loaded || loading) return;

      var status = document.createElement('li');
      status.className = 'doc-nav-status';
      status.setAttribute('role', 'status');
      setLabel(status, '正在加载目录…', 'Loading sections…');
      list.replaceChildren(status);
      loading = true;
      try {
        var response = await fetch(chapter.href);
        if (!response.ok) throw new Error(response.status);
        var source = new DOMParser().parseFromString(await response.text(), 'text/html');
        list.replaceChildren();
        addOutline(source, list, chapter.href);
        loaded = true;
      } catch (error) {
        status.replaceChildren();
        setLabel(status, '暂时无法加载，点章名打开文档。', 'Sections unavailable. Open the chapter to read it.');
        list.replaceChildren(status);
      } finally {
        loading = false;
      }
    });
  });
  nav.appendChild(root);

  var active = null;
  var scheduled = false;
  function highlightSection() {
    scheduled = false;
    var current = null;
    var limit = narrow.matches ? 145 : 120;
    var low = 0;
    var high = sections.length;
    while (low < high) {
      var middle = Math.floor((low + high) / 2);
      if (sections[middle].target.getBoundingClientRect().top <= limit) low = middle + 1;
      else high = middle;
    }
    if (low) current = sections[low - 1].link;
    if (sections.length && window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      current = sections[sections.length - 1].link;
    }
    if (current === active) return;
    if (active) active.removeAttribute('aria-current');
    if (current) current.setAttribute('aria-current', 'location');
    active = current;
  }

  function scheduleHighlight() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(highlightSection);
  }
  var narrow = window.matchMedia('(max-width: 860px)');
  window.addEventListener('scroll', scheduleHighlight, { passive: true });
  window.addEventListener('resize', scheduleHighlight);
  window.addEventListener('pageshow', scheduleHighlight);
  document.addEventListener('omt-language-change', scheduleHighlight);
  side.open = !narrow.matches;
  if (narrow.addEventListener) {
    narrow.addEventListener('change', function () { side.open = !narrow.matches; });
  }
  side.hidden = false;
  side.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && narrow.matches && side.open) {
      side.open = false;
      side.querySelector('summary').focus({ preventScroll: true });
    }
  });
  nav.addEventListener('click', function (event) {
    if (narrow.matches && event.target.closest('a[href^="#"]')) side.open = false;
  });

  var prev = chapters[index - 1] || home;
  var next = chapters[index + 1] || home;
  var back = link(prev.href, '← ' + prev.zh, '← ' + prev.en);
  back.className = 'doc-page-nav';
  var forward = link(next.href, next.zh + ' →', next.en + ' →');
  forward.className = 'doc-page-nav next';
  pager.append(back, forward);
  pager.hidden = false;
})();
