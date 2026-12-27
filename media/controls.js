'use strict';
// Use native controls if this script is unavailable.
function attachFilmControls(player) {
  const wrap = player.parentElement;
  const largeText = document.createElement('div');
  largeText.className = 'film-captions';
  largeText.setAttribute('aria-hidden', 'true');
  const refreshCaption = t => {
    const list = player.cuesForReading;
    if (!list) return;
    const cue = list.find(c => t >= c[0] && t < c[1]);
    const text = cue ? cue[2] : '';
    if (text !== largeText.textContent) largeText.textContent = text;
    largeText.classList.toggle('show-credits', t > list[list.length - 1][1] + .04);
  };
  if (player.requestVideoFrameCallback) {
    const frame = (now, data) => {
      refreshCaption(data.mediaTime);
      player.requestVideoFrameCallback(frame);
    };
    player.requestVideoFrameCallback(frame);
  }
  const tools = document.createElement('div');
  tools.className = 'film-controls';
  const glyph = d => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
  const play = glyph('M6 3 L21 12 L6 21Z');
  const pause = glyph('M5 4H10V20H5ZM14 4H19V20H14Z');
  const volume = glyph('M3 9H7L13 4V20L7 15H3ZM16 8V16Q21 12 16 8M17 3Q27 12 17 21L16 19Q23 12 16 5Z');
  const muted = glyph('M2 9H6L12 4V20L6 15H2ZM15 8L18 11 21 8 22.5 9.5 19.5 12 22.5 14.5 21 16 18 13 15 16 13.5 14.5 16.5 12 13.5 9.5Z');
  const expand = glyph('M3 3H10V5H5V10H3ZM14 3H21V10H19V5H14ZM3 14H5V19H10V21H3ZM19 14H21V21H14V19H19Z');
  const reduce = glyph('M3 8H8V3H10V10H3ZM14 3H16V8H21V10H14ZM3 14H10V21H8V16H3ZM14 14H21V16H16V21H14Z');
  const label = (el, text, icon) => {
    if (el.title === text) return;
    el.title = text;
    el.setAttribute('aria-label', text);
    el.innerHTML = icon;
  };
  const button = (name, act) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = name;
    b.addEventListener('click', act);
    return b;
  };
  const toggle = () => {
    if (!player.paused) return player.pause();
    if (player.ended) player.currentTime = 0;
    player.play().catch(() => { if (player.error) player.controls = true; });
  };
  const screen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (wrap.requestFullscreen) await wrap.requestFullscreen();
      else if (player.webkitEnterFullscreen) player.webkitEnterFullscreen();
    } catch { player.controls = true; }
  };
  const playButton = button('film-play', toggle);
  const soundButton = button('film-mute', () => player.muted = !player.muted);
  const fullButton = button('film-full', screen);
  fullButton.hidden = !wrap.requestFullscreen && !player.webkitEnterFullscreen;
  const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2,'0');
  const time = document.createElement('span');
  time.className = 'film-time';
  const seek = document.createElement('input');
  seek.type = 'range';
  seek.min = 0;
  seek.step = .05;
  seek.value = 0;
  seek.setAttribute('aria-label', 'Playback position');
  const speed = document.createElement('select');
  speed.className = 'film-speed';
  speed.setAttribute('aria-label', 'Playback speed');
  for (const rate of [.5, .75, 1, 1.25, 1.5, 2]) speed.add(new Option(rate+'×',rate));
  speed.value = '1';
  speed.addEventListener('change', () => {
    player.defaultPlaybackRate = player.playbackRate = Number(speed.value);
  });
  const sync = () => {
    const d = Number.isFinite(player.duration) ? player.duration : Number(player.dataset.duration || 0);
    const t = Number.isFinite(player.currentTime) ? player.currentTime : 0;
    refreshCaption(t);
    seek.max = d || 1;
    seek.value = t;
    seek.disabled = !player.readyState;
    const value = clock(t) + ' / ' + clock(d);
    if (time.textContent !== value) {
      time.textContent = value;
      seek.setAttribute('aria-valuetext', clock(t) + ' of ' + clock(d));
    }
    label(playButton,player.paused ? 'Play' : 'Pause',player.paused ? play : pause);
    label(soundButton,player.muted ? 'Unmute' : 'Mute',player.muted ? muted : volume);
    const wide = document.fullscreenElement === wrap;
    label(fullButton,wide ? 'Exit full screen' : 'Full screen',wide ? reduce : expand);
  };
  seek.addEventListener('input', () => { if (player.readyState) player.currentTime = Number(seek.value); });
  for (const event of ['play','pause','ended','timeupdate','volumechange','loadedmetadata','durationchange','emptied','seeked','loadstart']) player.addEventListener(event,sync);
  document.addEventListener('fullscreenchange',sync);
  player.addEventListener('click',toggle);
  player.tabIndex = 0;
  player.setAttribute('aria-keyshortcuts','Space ArrowRight ArrowLeft M F');
  player.addEventListener('keydown', e => {
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.key === ' ' || e.key === 'Enter') toggle();
    else if (e.key === 'ArrowRight' && player.readyState) player.currentTime = Math.min(player.duration, player.currentTime + 5);
    else if (e.key === 'ArrowLeft' && player.readyState) player.currentTime = Math.max(0, player.currentTime - 5);
    else if (e.key.toLowerCase() === 'm') player.muted = !player.muted;
    else if (e.key.toLowerCase() === 'f') screen();
    else return;
    e.preventDefault();
  });
  tools.append(playButton,time,seek,soundButton,speed,fullButton);
  sync();
  wrap.append(largeText, tools);
  wrap.classList.add('film-player');
  player.controls = false;
}
