'use strict';
const byId = id => document.getElementById(id);
const slider = byId('frame');
const frameButtons = [84, 103];
function drawFrame(frame) {
  const p = observations[frame - 46];
  if (!p || p.frame !== frame) return;
  slider.value = frame;
  byId('outline').setAttribute('points', p.outline);
  byId('axis').setAttribute('points', p.path);
  byId('chord').setAttribute('points', p.ends);
  byId('center').setAttribute('cx', p.x);
  byId('center').setAttribute('cy', p.y);
  byId('current').textContent = 'Frame ' + frame;
  byId('value').textContent = p.ratio.toFixed(3);
  const description = 'Frame ' + frame + ', chord-to-arc ratio ' + p.ratio.toFixed(3);
  byId('worm').setAttribute('aria-label', 'Synthetic outline and midline. ' + description);
  slider.setAttribute('aria-valuetext', description);
  const x = (frame - 46) * 5;
  byId('cursor').setAttribute('d', 'M' + x + ' 0V84');
  byId('sample').style.left = (x / 440 * 100) + '%';
  byId('sample').style.top = (((1 - p.ratio) * 720 + 6) / 84 * 100) + '%';
  frameButtons.forEach(n => byId('f' + n).setAttribute('aria-pressed', String(n === frame)));
}
frameButtons.forEach(n => byId('f' + n).addEventListener('click', () => drawFrame(n)));
slider.addEventListener('input', () => drawFrame(slider.valueAsNumber));
drawFrame(103);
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
