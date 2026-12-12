const clip = document.querySelector('#clip');
const mesh = document.querySelector('#mesh');
const context = mesh.getContext('2d');
const angle = document.querySelector('#angle');
const scrub = document.querySelector('#scrub');
const play = document.querySelector('#play');
const notice = document.querySelector('#notice');
let shape, animation;

function draw() {
  if (!shape) return;
  const index = Math.min(shape.frames.length - 1, Math.floor(clip.currentTime * shape.fps));
  const frame = shape.frames[index];
  const turn = Number(angle.value) * Math.PI / 180;
  const points = [];
  const size = mesh.width;
  context.fillStyle = '#272637';
  context.fillRect(0, 0, size, size);
  // Pivot around the cheeks so scrubbing preserves the motion in the source clip.
  const pivot = (frame[234 * 3] + frame[454 * 3]) / 2;
  for (let i = 0; i < frame.length; i += 3) {
    const x = (frame[i] - pivot) * Math.cos(turn) + frame[i+2] * Math.sin(turn) + pivot;
    points.push([x * size / 1000, frame[i+1] * size / 1000]);
  }
  context.beginPath();
  for (const [a,b] of shape.edges) {
    context.moveTo(...points[a]);
    context.lineTo(...points[b]);
  }
  context.lineWidth = Math.max(.65, size / 1000);
  context.strokeStyle = '#c8c2e6';
  context.stroke();
  if (clip.duration) scrub.value = clip.currentTime / clip.duration * 1000;
}
function animate() {
  draw();
  if (!clip.paused && !clip.ended) animation = requestAnimationFrame(animate);
}
clip.addEventListener('play', () => {
  play.textContent = 'Pause clip';
  cancelAnimationFrame(animation);
  animate();
});
clip.addEventListener('pause', () => {
  play.textContent = clip.ended ? 'Replay clip' : 'Play clip';
  cancelAnimationFrame(animation);
  draw();
});
clip.addEventListener('seeked', draw);
angle.addEventListener('input', draw);
scrub.addEventListener('input', () => {
  if (Number.isFinite(clip.duration)) clip.currentTime = clip.duration * Number(scrub.value) / 1000;
});
play.addEventListener('click', async () => {
  if (!clip.paused) return clip.pause();
  try { await clip.play(); }
  catch { notice.textContent = 'The clip could not play. Try refreshing the page.'; }
});
new ResizeObserver(() => {
  const size = Math.max(1, Math.round(mesh.clientWidth * Math.min(devicePixelRatio, 2)));
  mesh.width = mesh.height = size;
  draw();
}).observe(mesh);
async function loadShape() {
  try {
    const response = await fetch('shape.json');
    if (!response.ok) throw new Error('Missing face drawing');
    shape = await response.json();
    draw();
    clip.controls = false;
    document.querySelector('.controls').hidden = false;
  } catch {
    notice.textContent = 'The face drawing could not load. Refresh to try again.';
  }
}
loadShape();

const choices = document.querySelectorAll('[data-view]');
const illustrativeScores = {flat:65, shape:98};
for (const choice of choices) {
  choice.addEventListener('click', () => {
    const score = illustrativeScores[choice.dataset.view] + '%';
    document.querySelector('#confidence').textContent = score;
    document.querySelector('#fill').style.width = score;
    for (const option of choices) option.setAttribute('aria-pressed', String(option === choice));
  });
}
