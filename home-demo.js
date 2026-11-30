(function () {
  'use strict';

  const demo = document.getElementById('terminal-demo');
  const frame = demo.querySelector('iframe');
  const controls = demo.querySelector('.demo-switches');
  const groups = controls.querySelectorAll('[data-label-en]');
  const root = document.documentElement;
  let device = matchMedia('(max-width: 640px)').matches ? 'mobile' : 'desktop';
  let view = 'split';

  function sync() {
    demo.dataset.device = device;
    frame.title = root.lang === 'zh' ? 'oh-my-term 终端交互演示' : 'Interactive oh-my-term terminal demo';
    groups.forEach(group => group.setAttribute('aria-label', root.lang === 'zh' ? group.dataset.labelZh : group.dataset.labelEn));
    controls.querySelectorAll('[data-demo-device]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.demoDevice === device));
    });
    controls.querySelectorAll('[data-demo-view]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.demoView === view));
    });
    frame.contentWindow.__setDemo?.(device, view, root.dataset.theme, root.lang);
  }

  function select(button) {
    if (!button) return;
    const nextDevice = button.dataset.demoDevice || device;
    const nextView = button.dataset.demoView || view;
    if (nextDevice === device && nextView === view) return;
    device = nextDevice;
    view = nextView;
    sync();
  }

  controls.addEventListener('pointerover', event => {
    if (event.pointerType === 'mouse') select(event.target.closest('button'));
  });
  controls.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') select(event.target.closest('button'));
  });
  controls.addEventListener('click', event => {
    if (event.detail === 0) select(event.target.closest('button'));
  });
  frame.addEventListener('load', sync);
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
  document.querySelector('[data-demo-preset]').addEventListener('click', event => {
    device = event.currentTarget.dataset.demoPreset;
    sync();
  });
  controls.hidden = false;
  sync();
})();
