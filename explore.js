'use strict';
const byId = id => document.getElementById(id);
const explanations = {
  position: 'The white dot marks the center of the silhouette. It tells you where the animal is, but gives no measure of the bend.',
  outline: 'The dark rim follows the body boundary. Comparing outlines in successive frames can reveal movement around a nearly stationary center.',
  midline: 'The line follows the body from end to end. Compare the distance along it with the straight distance between its tips to describe the bend.'
};
const views = document.querySelectorAll('[data-view]');
views.forEach(button => button.addEventListener('click', () => {
  const name = button.dataset.view;
  views.forEach(item => {
    const active = item === button;
    item.setAttribute('aria-pressed', String(active));
    byId('layer-' + item.dataset.view).style.display = active ? 'inline' : 'none';
  });
  byId('worm').setAttribute('aria-label', 'Flatworm illustration. ' + explanations[name]);
  byId('worm').classList.toggle('show-midline', name === 'midline');
  byId('reading').textContent = explanations[name];
}));
for (const key of ['a', 'b']) {
  byId('run-' + key).addEventListener('click', e => {
    for (const run of ['a', 'b']) {
      byId('tree-' + run).hidden = run !== key;
      byId('run-' + run).setAttribute('aria-pressed', String(run === key));
    }
    const panel = byId('tree-' + key);
    byId('ver').textContent = e.currentTarget.textContent;
    byId('change').textContent = panel.querySelector('p').textContent + '. ' +
      panel.querySelector('svg').getAttribute('aria-label');
  });
}
