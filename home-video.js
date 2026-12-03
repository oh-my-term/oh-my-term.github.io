/* The YouTube player's readiness signal probes the visitor's own connection. */
(function () {
  'use strict';

  const root = document.documentElement;
  const section = document.getElementById('product-video');
  const stage = section.querySelector('.promo-video-stage');
  const frame = section.querySelector('.promo-video-frame');
  const controls = section.querySelector('.promo-video-sources');
  const buttons = controls.querySelectorAll('button');
  const status = section.querySelector('.promo-video-status');
  let current;
  let youtubeApi;

  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (!youtubeApi) {
      youtubeApi = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        window.onYouTubeIframeAPIReady = () => resolve(window.YT);
        script.src = 'https://www.youtube.com/iframe_api';
        script.onerror = () => {
          youtubeApi = null;
          script.remove();
          reject(new Error('Could not load the YouTube IFrame API'));
        };
        document.head.append(script);
      });
    }
    return youtubeApi;
  }

  function show(source, fallback = false) {
    const lang = root.lang === 'zh' ? 'zh' : 'en';
    if (current?.source === source && current.lang === lang) return;
    const previous = current;
    const attempt = current = { source, lang, fallback };
    if (previous) {
      clearTimeout(previous.timer);
      try {
        previous.player?.destroy();
      } catch {
        // A third-party player may already have detached its iframe.
      }
    }
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.promoSource === source);
    });
    controls.setAttribute('aria-label', lang === 'zh' ? '视频来源' : 'Video source');
    status.hidden = !fallback;

    const watchUrl = new URL(section.querySelector(`[data-promo-video="${source}"][lang="${lang}"]`).href);
    const videoId = watchUrl.pathname.split('/').filter(Boolean).pop();
    const isYouTube = source === 'youtube';
    const embedUrl = new URL(isYouTube
      ? `https://www.youtube.com/embed/${videoId}`
      : 'https://player.bilibili.com/player.html');
    const params = isYouTube
      ? { enablejsapi: '1', origin: location.origin, playsinline: '1', autoplay: '0', hl: lang }
      : { bvid: videoId, autoplay: '0', danmaku: '0' };
    Object.entries(params).forEach(([key, val]) => embedUrl.searchParams.set(key, val));

    const iframe = document.createElement('iframe');
    iframe.title = lang === 'zh' ? 'Oh My Term 产品演示（中文配音）' : 'Oh My Term product demo (English audio)';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.src = embedUrl.href;
    stage.setAttribute('aria-busy', isYouTube);
    frame.replaceChildren(iframe);

    if (isYouTube) {
      const useBilibili = () => {
        if (current === attempt) show('bilibili', true);
      };
      attempt.timer = setTimeout(useBilibili, 3500);
      loadYouTubeApi().then((api) => {
        if (current !== attempt) return;
        attempt.player = new api.Player(iframe, {
          events: {
            onReady() {
              if (current !== attempt) return;
              clearTimeout(attempt.timer);
              stage.setAttribute('aria-busy', 'false');
            },
            onError: useBilibili,
          },
        });
      }).catch(useBilibili);
    }
  }

  stage.hidden = false;
  controls.hidden = false;

  let observer;
  function start(source) {
    observer?.disconnect();
    show(source);
  }
  buttons.forEach((button) => {
    button.addEventListener('click', () => start(button.dataset.promoSource));
  });

  document.addEventListener('omt-language-change', () => {
    if (current) show(current.source, current.fallback);
  });

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && !current) start('youtube');
    }, { rootMargin: '0px 0px 160px 0px' });
    observer.observe(stage);
  } else {
    start('youtube');
  }
})();
