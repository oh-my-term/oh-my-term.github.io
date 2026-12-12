(function () {
  'use strict';

  const tabs = [...document.querySelectorAll('#dlTabs [data-tab]')];
  const panes = [...document.querySelectorAll('[data-pane]')];
  const sources = [...document.querySelectorAll('#srcOpts [data-src]')];
  const downloads = [...document.querySelectorAll('[data-dl]')];
  const version = document.getElementById('dlVer');
  const mirrors = {
    github: {
      label: 'GitHub',
      api: 'https://api.github.com/repos/oh-my-term/release-omtn/releases/latest',
      root: 'https://github.com/oh-my-term/release-omtn/releases',
    },
    gitee: {
      label: 'Gitee',
      api: 'https://gitee.com/api/v5/repos/oh-my-term/release-omtn/releases/latest',
      root: 'https://gitee.com/oh-my-term/release-omtn/releases',
    },
  };
  const extensions = {
    'windows-amd64': '.zip',
    'macos-arm64': '.app.tar.gz',
    'linux-amd64': '',
    'linux-arm64': '',
  };
  const pending = new Set();
  const releases = new Map();
  let mode = 'auto';
  let platform;
  let selectedByUser = false;
  try {
    const saved = localStorage.getItem('omt-dl-src');
    if (sources.some(button => button.dataset.src === saved)) mode = saved;
  } catch {}

  function label(id, zh, en) {
    document.getElementById(id + 'Zh').textContent = zh;
    document.getElementById(id + 'En').textContent = en;
  }

  function render() {
    const mobile = platform === 'ios' || platform === 'android';
    document.querySelectorAll('[data-desktop-only]').forEach(el => { el.hidden = mobile; });
    if (mobile) {
      version.hidden = true;
      return;
    }

    for (const button of sources) {
      const selected = button.dataset.src === mode;
      button.classList.toggle('on', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    const keys = downloads.map(a => a.dataset.dl).filter(key => key.startsWith(platform + '-'));
    const choices = mode === 'auto' ? Object.keys(mirrors) : [mode];
    for (const id of choices) {
      if (!releases.has(id) && !pending.has(id)) loadRelease(id);
    }

    // Map insertion order keeps the first valid response, even if the other mirror is slow.
    const ready = [...releases.keys()].filter(id => choices.includes(id) && releases.get(id));
    const hasBuild = id => keys.every(key => releases.get(id).files[key]);
    const id = ready.find(hasBuild) || ready.find(id => keys.some(key => releases.get(id).files[key])) || choices[0];
    const mirror = mirrors[id];
    const release = releases.get(id);
    const page = mirror.root + (id === 'github' ? '/latest' : '');
    for (const link of downloads) {
      const file = release?.files[link.dataset.dl];
      link.href = file ? mirror.root + '/download/' + encodeURIComponent(release.tag) + '/' + file : page;
    }
    document.querySelectorAll('[data-dl-page]').forEach(a => { a.href = mirror.root; });
    version.textContent = release?.tag || '';
    version.hidden = !release;
    if (release && hasBuild(id)) {
      label('srcHint', '下载源为 ' + mirror.label, 'Downloads from ' + mirror.label);
    } else if (choices.some(id => pending.has(id))) {
      label('srcHint', '正在查找安装包…', 'Checking available builds…');
    } else {
      label('srcHint', '未找到全部安装包，可切换下载源或打开发布页。', 'Some builds are unavailable. Try another source or the releases page.');
    }
  }

  async function loadRelease(id) {
    pending.add(id);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(mirrors[id].api, { signal: controller.signal });
      if (!response.ok) throw new Error(response.status);
      const { tag_name: tag, assets, attach_files } = await response.json();
      const filesInRelease = attach_files?.length ? attach_files : assets;
      if (!/^v\d+(?:\.\d+)+(?:-[\w.-]+)?$/.test(tag) || !Array.isArray(filesInRelease)) throw new Error('Invalid release');
      const names = new Set(filesInRelease.map(asset => asset.name));
      const files = {};
      for (const [key, extension] of Object.entries(extensions)) {
        const name = `omtn-desktop-${key}-${tag}${extension}`;
        if (names.has(name)) files[key] = name;
      }
      releases.set(id, { tag, files });
    } catch {
      releases.set(id, null);
    } finally {
      clearTimeout(timer);
      pending.delete(id);
      render();
    }
  }

  for (const button of sources) {
    button.addEventListener('click', () => {
      mode = button.dataset.src;
      try { localStorage.setItem('omt-dl-src', mode); } catch {}
      for (const [id, result] of releases) if (!result && (mode === 'auto' || mode === id)) releases.delete(id);
      render();
    });
  }

  function select(name) {
    platform = name;
    for (const tab of tabs) {
      const active = tab.dataset.tab === name;
      tab.classList.toggle('on', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    for (const pane of panes) pane.hidden = pane.dataset.pane !== name;
    render();
  }

  tabs.forEach((tab, i) => {
    const name = tab.dataset.tab;
    tab.id = 'dl-tab-' + name;
    tab.setAttribute('aria-controls', 'dl-panel-' + name);
    const pane = panes.find(pane => pane.dataset.pane === name);
    pane.id = 'dl-panel-' + name;
    pane.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => {
      selectedByUser = true;
      select(name);
    });
    tab.addEventListener('keydown', event => {
      const move = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in move)) return;
      event.preventDefault();
      const next = tabs[(move[event.key] + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });

  const ua = navigator.userAgent;
  const desktopRequested = new URLSearchParams(location.search).get('platform') === 'desktop';
  const mobile = /Android/i.test(ua) ? 'android' :
    /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : null;
  if (mobile) {
    select(desktopRequested ? 'windows' : mobile);
    return;
  }

  function detect(os, arch) {
    if (!os || selectedByUser) return;
    select(os);
    const system = tabs.find(tab => tab.dataset.tab === os).textContent + (arch ? ' · ' + arch : '');
    const supported = !arch || Object.keys(extensions).includes(os + '-' + (arch === 'x86_64' ? 'amd64' : arch));
    label('dlDetect', '当前设备 ' + system + (supported ? '' : '，请在发布页检查架构。'),
      'Detected ' + system + (supported ? '' : '. Check architecture support on the releases page.'));
    document.getElementById('dlDetect').hidden = false;
  }
  const os = /Macintosh|Mac OS X/i.test(ua) ? 'macos' : /Windows/i.test(ua) ? 'windows' : /Linux|X11/i.test(ua) ? 'linux' : null;
  const arch = /arm64|aarch64/i.test(ua) ? 'arm64' : /x86_64|amd64|WOW64|Win64/i.test(ua) ? 'x86_64' : null;
  if (os) detect(os, arch);
  else select('windows');
  if (navigator.userAgentData?.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['architecture', 'bitness']).then(data => {
      if (!data.architecture || data.bitness !== '64') return;
      const names = { arm: 'arm64', x86: 'x86_64' };
      detect(os, names[data.architecture] || data.architecture);
    }).catch(() => {});
  }
})();
