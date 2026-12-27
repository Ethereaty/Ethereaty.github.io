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
const launch = byId('nutus-showcase');
const movie = byId('nutus-video');
if (typeof film.showModal === 'function') {
  const hash = '#nutus-showcase';
  const filmLink = () => {
    if (location.hash === '#nutus-preview') {
      try { history.replaceState(null, '', hash); } catch { return true; }
    }
    return location.hash === hash;
  };
  launch.setAttribute('aria-haspopup','dialog');
  launch.setAttribute('aria-controls',film.id);
  function openFilm(play) {
    if (!movie.hasAttribute('src')) {
      movie.poster = 'media/Nutus-Showcase.jpg';
      movie.preload = 'metadata';
      movie.cuesForReading = [
        [0.666, 3.33, "Watch this flatworm bend."],
        [3.33, 6.326, "How far does the center of its body move?"],
        [6.75, 9.42, "Watch again in slow motion."],
        [9.42, 13.21, "This time, follow the little white dot."],
        [13.678, 17.07, "The pink outline follows the edge of the body."],
        [17.07, 20.308, "The gold line runs down the middle."],
        [21.346, 25.386, "The dashed line connects the same two ends in a straight line."],
        [26.657, 30.0, "Divide the straight distance by the length along the curve."],
        [30.0, 33.337, "The ratio drops as the body bends."],
        [33.687, 37.405, "In about a second, that ratio falls from almost"],
        [37.405, 40.297, "one to about zero point seven three."],
        [40.661, 42.27, "Pause at the bend."],
        [42.27, 47.331, "Check that the line follows the body, especially near the tips."],
        [47.636, 50.16, "The center moved about fifteen pixels."],
        [50.16, 54.366, "That small shift alone tells us very little about the bend."]
      ];
      movie.src = launch.href;
      if (typeof attachFilmControls === 'function') attachFilmControls(movie);
    }
    if (!film.open) {
      film.showModal();
      film.scrollTop = 0;
    }
    if (play) movie.play().catch(() => {});
  }
  launch.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    try { history.replaceState(null, '', hash); } catch { /* Direct file links still work. */ }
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
    if (filmLink()) {
      try { history.replaceState(null, '', '#nutus'); } catch { location.hash = 'nutus'; }
      byId('nutus').scrollIntoView();
    }
    launch.focus({preventScroll:true});
  });
  window.addEventListener('hashchange', () => {
    if (filmLink()) openFilm(false);
    else if (film.open) film.close();
  });
  if (filmLink()) openFilm(false);
}
