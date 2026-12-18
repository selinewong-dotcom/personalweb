const slides = [...document.querySelectorAll('main section')];
const steps = [...document.querySelectorAll('nav a')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hover = matchMedia('(any-hover: hover)');
const sound = document.querySelector('.sound');
const hint = sound.querySelector('span');
const credits = document.querySelector('dialog');
const scores = [...document.querySelectorAll('article')].map(card => ({
  card, button: card.querySelector('button'), audio: card.querySelector('audio')
}));

let playing = null;
let enabled = true;
let needsClick = false;
let hasPlayed = false;
function updateHint() {
  sound.setAttribute('aria-pressed', String(enabled && !needsClick));
  hint.textContent = playing?.audio.dataset.passage || (!enabled ? 'sound off · tap to enable' :
    needsClick ? 'click to enable sound' : hover.matches ? 'hover to listen' : 'tap a score to listen');
}
function stopScore() {
  if (!playing) return;
  playing.audio.pause();
  playing.button.setAttribute('aria-pressed', 'false');
  playing = null;
  updateHint();
}
async function preview(score) {
  stopScore();
  playing = score;
  score.audio.currentTime = 0;
  score.audio.volume = .56;
  try {
    await score.audio.play();
    if (playing !== score) return;
    score.button.setAttribute('aria-pressed', 'true');
    hasPlayed = true;
    needsClick = false;
    updateHint();
  } catch (error) {
    if (playing !== score || error.name === 'AbortError') return;
    stopScore();
    needsClick = error.name === 'NotAllowedError';
    updateHint();
    if (!needsClick) hint.textContent = 'audio unavailable';
  }
}
for (const score of scores) {
  score.card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && enabled && !needsClick &&
        steps[0].hasAttribute('aria-current')) preview(score);
  });
  score.card.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && playing === score) stopScore();
  });
  score.button.addEventListener('click', () => {
    if (playing === score) return stopScore();
    enabled = true;
    preview(score);
  });
  score.audio.addEventListener('ended', () => { if (playing === score) stopScore(); });
}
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

const slideObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.intersectionRatio < .5) continue;
    const current = slides.indexOf(entry.target);
    steps.forEach((step, i) => {
      if (current === i) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    if (current !== 0) stopScore();
  }
}, {threshold: .5});
slides.forEach(section => slideObserver.observe(section));

// Keep one muted film playing at a time. Pause as soon as its slide leaves view.
const screens = [...document.querySelectorAll('.cinema')].map(section => ({
  box: section.querySelector('.screen'),
  title: section.querySelector('.title'),
  choices: [...section.querySelectorAll('[data-video]')],
  selected: 0, visible: false, ready: false, player: null, muteOnStart: false
}));
let active = null;
function cue(screen, play) {
  if (!screen.ready) return;
  const {video, start} = screen.choices[screen.selected].dataset;
  screen.muteOnStart = play;
  screen.player.mute();
  const method = play ? 'loadVideoById' : 'cueVideoById';
  screen.player[method]({videoId: video, startSeconds: Number(start)});
}
function select(screen, index) {
  screen.selected = index;
  screen.choices.forEach((choice,i) => choice.setAttribute('aria-pressed', String(i === index)));
  const choice = screen.choices[index];
  screen.title.href = 'https://www.youtube.com/watch?v=' + choice.dataset.video;
  screen.title.textContent = choice.dataset.piece + ' - ' + choice.textContent.toUpperCase();
  if (screen.ready) cue(screen, screen.visible);
  else if (screen.box.querySelector('a')) fallback(screen);
}
function syncVideo() {
  const next = document.hidden ? null : screens.find(s => s.visible && s.ready) || null;
  if (next === active) return;
  active?.player.pauseVideo();
  active = next;
  if (active && !reduced.matches) {
    stopScore();
    active.muteOnStart = true;
    active.player.mute();
    active.player.playVideo();
  }
}
function fallback(screen) {
  const link = document.createElement('a');
  link.href = screen.title.href;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Watch on YouTube ↗';
  screen.box.replaceChildren(link);
}
for (const screen of screens) {
  screen.choices.forEach((button,i) => button.addEventListener('click', () => select(screen,i)));
}
const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    screens.find(s => s.box === entry.target).visible = entry.intersectionRatio >= .55;
  }
  syncVideo();
}, {threshold: .55});
screens.forEach(s => visibility.observe(s.box));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopScore();
  syncVideo();
});

window.onYouTubeIframeAPIReady = () => {
  for (const screen of screens) {
    const first = screen.choices[screen.selected];
    screen.player = new YT.Player(screen.box.firstElementChild, {
      videoId: first.dataset.video,
      playerVars: {mute: 1, playsinline: 1, rel: 0, start: Number(first.dataset.start)},
      events: {
        onReady({target}) {
          screen.ready = true;
          target.mute();
          if (first !== screen.choices[screen.selected]) cue(screen, false);
          syncVideo();
        },
        onStateChange({data,target}) {
          if (data === YT.PlayerState.PLAYING) {
            if (!screen.visible || document.hidden) target.pauseVideo();
            // The initial media load can reset volume. Leave manual unmute alone.
            if (screen.muteOnStart) target.mute();
            screen.muteOnStart = false;
          }
          if (data === YT.PlayerState.ENDED && screen === active && !reduced.matches) {
            select(screen, (screen.selected + 1) % screen.choices.length);
          }
        }
      }
    });
  }
};
const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
api.onerror = () => screens.forEach(fallback);
document.head.append(api);
