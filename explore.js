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

const film = byId('film-dialog');
const launch = byId('nutus-preview');
const movie = byId('nutus-video');
if (typeof film.showModal === 'function') {
  const hash = '#nutus-preview';
  launch.setAttribute('aria-haspopup','dialog');
  launch.setAttribute('aria-controls',film.id);
  function openFilm(play) {
    if (!movie.hasAttribute('src')) {
      movie.poster = 'media/Nutus-Preview.jpg';
      movie.preload = 'metadata';
      movie.cuesForReading = [[1.199,4.589,"What can a single dot tell you about a flatworm?"],[5.561,8.31,"It tells you where the center is."],[8.31,10.42,"What about the bend?"],[10.561,12.18,"Trace the outline."],[12.18,15.42,"Then follow the midline from end to end."],[16.09,19.74,"Position and posture from the same recording."]];
      movie.src = launch.href;
      if (typeof attachFilmControls === 'function') attachFilmControls(movie);
    }
    if (!film.open) film.showModal();
    if (play) movie.play().catch(() => {});
  }
  launch.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    openFilm(true);
  });
  byId('close-film').addEventListener('click', () => film.close());
  film.addEventListener('click', e => {
    if (e.target !== film) return;
    const r = film.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) film.close();
  });
  film.addEventListener('close', () => {
    movie.pause();
    if (movie.readyState) movie.currentTime = 0;
    byId('film-transcript').open = false;
    if (location.hash === hash) {
      try { history.replaceState(null, '', '#nutus'); } catch { location.hash = 'nutus'; }
      byId('nutus').scrollIntoView();
    }
    launch.focus({preventScroll:true});
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === hash) openFilm(false);
    else if (film.open) film.close();
  });
  if (location.hash === hash) openFilm(false);
}
