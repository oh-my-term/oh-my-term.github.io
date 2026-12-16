(() => {
  const tabs = document.querySelectorAll('.sessions button');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    for (const item of tabs) {
      item.setAttribute('aria-pressed', String(item === tab));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== tab;
    }
  }));

  const review = document.querySelector('.review');
  review.addEventListener('click', event => {
    const button = event.target.closest('[data-choice]');
    if (!button) return;
    const choice = button.dataset.choice;
    const reset = choice === 'reset';
    review.querySelector('.pending').hidden = !reset;
    review.querySelector('.result').hidden = reset;
    review.querySelectorAll('.result p').forEach(p => { p.hidden = p.id !== choice; });
    document.querySelector('.sessions i').hidden = !reset;
    review.querySelector(reset ? '.pending button' : '.result button').focus({preventScroll: true});
  });
})();
