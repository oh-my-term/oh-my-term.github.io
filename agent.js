// Keep the mixed Split View in sync without resetting its layout or approval state.
const preview = document.querySelector('.studio');
const root = document.documentElement;
function syncPreview() {
  preview.title = root.lang === 'zh' ? preview.dataset.ariaZh : preview.dataset.ariaEn;
  preview.contentWindow.__setDemo?.('desktop', 'split', root.dataset.theme, root.lang);
}
preview.addEventListener('load', syncPreview);
new MutationObserver(syncPreview).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
syncPreview();

const moments = document.querySelectorAll('.timeline button');
const route = document.querySelector('.route');
moments.forEach((button, index) => {
  button.addEventListener('click', () => {
    route.dataset.moment = index;
    for (const moment of moments) {
      moment.setAttribute('aria-pressed', String(moment === button));
      document.getElementById(moment.getAttribute('aria-controls')).hidden = moment !== button;
    }
  });
});
