const slides = [...document.querySelectorAll('main section')];
const steps = [...document.querySelectorAll('nav a')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hover = matchMedia('(any-hover: hover)');
const sound = document.querySelector('.sound');
const hint = sound.querySelector('span');
const credits = document.querySelector('dialog');
const scores = [...document.querySelectorAll('article')].map(card => ({
  card, button: card.querySelector('button'), audio: card.querySelector('audio'),
  passage: card.querySelector('[data-passage]').dataset.passage
}));
const excerpt = document.querySelector('.excerpt');
const toccata = excerpt.querySelector('.screen');
let recital = null;
let playing = null;
let enabled = true;
let needsClick = false;
let hasPlayed = false;

function updateHint() {
  sound.setAttribute('aria-pressed', String(enabled && !needsClick));
  i18n.set(hint, playing?.passage || (!enabled ? 'sound off · tap to enable' :
    needsClick ? 'click to enable sound' : hover.matches ? 'hover to listen' : 'tap a score to listen'));
}
function stopScore() {
  if (!playing) return;
  if (playing.audio) playing.audio.pause();
  else {
    recital?.pauseVideo();
    excerpt.hidden = true;
  }
  playing.button.setAttribute('aria-pressed', 'false');
  playing = null;
  updateHint();
}
function playAndante() {
  if (!recital || excerpt.hidden) return;
  const {video, start} = toccata.dataset;
  recital.setVolume(56);
  recital.unMute();
  recital.loadVideoById({videoId: video, startSeconds: Number(start), endSeconds: 192});
}
async function preview(score) {
  stopScore();
  playing = score;
  score.button.setAttribute('aria-pressed', 'true');
  if (!score.audio) {
    excerpt.hidden = false;
    hasPlayed = true;
    needsClick = false;
    updateHint();
    playAndante();
    return;
  }
  score.audio.currentTime = 0;
  score.audio.volume = .56;
  try {
    await score.audio.play();
    if (playing !== score) return;
    hasPlayed = true;
    needsClick = false;
    updateHint();
  } catch (error) {
    if (playing !== score || error.name === 'AbortError') return;
    stopScore();
    needsClick = error.name === 'NotAllowedError';
    updateHint();
    if (!needsClick) i18n.set(hint, 'audio unavailable');
  }
}
for (const score of scores) {
  let hoverTimer;
  score.card.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || !enabled || needsClick) return;
    // Give clicks priority, and don't open a player when passing over the middle score.
    hoverTimer = setTimeout(() => {
      if (steps[0].hasAttribute('aria-current') && !credits.open && !document.hidden) preview(score);
    }, 150);
  });
  score.card.addEventListener('pointerleave', event => {
    clearTimeout(hoverTimer);
    if (event.pointerType === 'mouse' && playing === score) stopScore();
  });
  score.button.addEventListener('click', () => {
    clearTimeout(hoverTimer);
    if (playing === score) return stopScore();
    enabled = true;
    preview(score);
  });
  score.audio?.addEventListener('ended', () => { if (playing === score) stopScore(); });
}
excerpt.querySelector('button').addEventListener('click', stopScore);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') stopScore();
});
sound.addEventListener('click', () => {
  enabled = needsClick || !hasPlayed || !enabled;
  if (enabled) preview(scores[0]);
  else stopScore();
  updateHint();
});
hover.addEventListener('change', updateHint);
updateHint();
document.querySelector('.credits').addEventListener('click', () => {
  stopScore();
  credits.showModal();
});
window.addEventListener('pagehide', stopScore);

// Track the centre of the viewport, including when a mobile section is taller than the screen.
let current = 0;
function trackSlide() {
  const next = slides.findIndex(section => section.getBoundingClientRect().bottom > innerHeight / 2);
  if (next < 0 || next === current) return;
  steps[current].removeAttribute('aria-current');
  current = next;
  steps[current].setAttribute('aria-current', 'step');
  if (current !== 0) stopScore();
}
window.addEventListener('scroll', trackSlide, {passive: true});
window.addEventListener('resize', trackSlide);
trackSlide();

// A single muted performance plays at a time. Hover moves playback between neighbours.
const films = [...document.querySelectorAll('.films .screen')].map(box => ({
  box, visible: false, player: null, auto: false
}));
let active = null;
let rotation;
function nextFilm(film) {
  const visible = films.filter(f => f.visible && f.player);
  return visible[(visible.indexOf(film) + 1) % visible.length];
}
function rotatePreview(film) {
  clearTimeout(rotation);
  if (reduced.matches || !film || film !== active) return;
  rotation = setTimeout(() => {
    if (film !== active || !film.player || !film.player.isMuted() ||
        film.player.getPlayerState() !== YT.PlayerState.PLAYING) return;
    const next = nextFilm(film);
    if (next && next !== film && !film.box.matches(':hover,:focus-within')) switchFilm(next);
    else rotatePreview(film);
  }, 14000);
}
function switchFilm(next, automatic = true) {
  if (next === active) return;
  clearTimeout(rotation);
  active?.player.pauseVideo();
  active = next;
  if (!next) return;
  stopScore();
  next.auto = automatic;
  if (automatic) {
    next.player.mute();
    next.player.playVideo();
  }
}
function syncFilms() {
  if (document.hidden) return switchFilm(null);
  if (active?.visible) return;
  switchFilm(reduced.matches ? null : films.find(f => f.visible && f.player) || null);
}
function fallback(box) {
  const link = document.createElement('a');
  link.href = 'https://www.youtube.com/watch?v=' + box.dataset.video + '&t=' + box.dataset.start + 's';
  link.target = '_blank';
  link.rel = 'noopener';
  i18n.set(link, 'Watch on YouTube ↗');
  box.replaceChildren(link);
}
for (const film of films) {
  film.box.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && film.visible && film.player && !reduced.matches) switchFilm(film);
  });
}
const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    films.find(f => f.box === entry.target).visible = entry.intersectionRatio >= .55;
  }
  syncFilms();
}, {threshold: .55});
films.forEach(f => visibility.observe(f.box));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopScore();
  syncFilms();
});

function mountFilm(film) {
  const {box} = film;
  new YT.Player(box.firstElementChild, {
    videoId: box.dataset.video,
    playerVars: {mute: 1, playsinline: 1, rel: 0, start: Number(box.dataset.start)},
    events: {
      onReady({target}) {
        film.player = target;
        target.mute();
        syncFilms();
      },
      onStateChange({data, target}) {
        if (data === YT.PlayerState.PLAYING) {
          if (!film.visible || document.hidden || (film.auto && active !== film)) return target.pauseVideo();
          if (film.auto) {
            target.mute();
            rotatePreview(film);
          }
          film.auto = false;
          switchFilm(film, false);
        }
        if (data === YT.PlayerState.PAUSED && film === active) clearTimeout(rotation);
        if (data === YT.PlayerState.ENDED && film === active && !reduced.matches) {
          const next = nextFilm(film);
          if (next === film) {
            target.seekTo(Number(box.dataset.start), true);
            target.playVideo();
          }
          else switchFilm(next || null);
        }
      },
      onError() {
        if (film === active) active = null;
        film.player = null;
        fallback(box);
        syncFilms();
      }
    }
  });
}
window.onYouTubeIframeAPIReady = () => {
  new YT.Player(toccata.firstElementChild, {
    videoId: toccata.dataset.video,
    playerVars: {playsinline: 1, rel: 0, start: Number(toccata.dataset.start), end: 192},
    events: {
      onReady({target}) { recital = target; playAndante(); },
      onAutoplayBlocked() { if (!excerpt.hidden) i18n.set(hint, 'press play on the video'); },
      onStateChange({data, target}) {
        if (data === YT.PlayerState.PLAYING) {
          if (excerpt.hidden || document.hidden) return target.pauseVideo();
          updateHint();
        }
        if (data === YT.PlayerState.ENDED && !excerpt.hidden) stopScore();
      },
      onError() { recital = null; fallback(toccata); }
    }
  });
  const nearby = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      nearby.unobserve(entry.target);
      mountFilm(films.find(f => f.box === entry.target));
    }
  }, {rootMargin: '480px 0px'});
  films.forEach(f => nearby.observe(f.box));
};
const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
api.onerror = () => document.querySelectorAll('.screen').forEach(fallback);
document.head.append(api);
