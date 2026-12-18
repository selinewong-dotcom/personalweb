const stories = {
  piano: ['Sydney Opera House', 'I played the Sydney Opera House as a concert pianist. I’ve also performed in Hong Kong.'],
  president: ['Durham Women in Tech', 'As president, I negotiated sponsorship with Jane Street and Accenture and helped bring 35% more people to our events.'],
  science: ['Computer science', 'I studied computer science at Durham. I’ve modelled gravity in C and minute-to-minute price changes in Python.'],
  fund: ['5,000 for DUWiT', 'I raised 5,000 for Durham University Women in Tech.'],
  dotcom: ['Why dotcom?', 'I named my GitHub dotcom because it’s a dotcom where I create my stuff.']
};
const pages = [...document.querySelectorAll('.page')];
const navLinks = document.querySelectorAll('nav a');
const dialog = document.querySelector('dialog');
function showPage(moveFocus = false) {
  const target = pages.find(page => '#'+page.id === location.hash) || pages[0];
  pages.forEach(page => { page.hidden = page !== target; });
  navLinks.forEach(link => {
    if (link.hash === '#'+target.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (dialog.open) dialog.close();
  if (moveFocus) {
    document.getElementById('content').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
window.addEventListener('hashchange', () => showPage(true));
showPage();
let audio;
function playNote(frequency) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  audio ||= new Audio();
  audio.resume().catch(() => {});
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'triangle';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.001, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.17, audio.currentTime+.012);
  gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime+.72);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime+.76);
  oscillator.onended = () => {oscillator.disconnect(); gain.disconnect();};
}
function renderPiano(parent) {
  const keyboard = document.createElement('div');
  keyboard.className = 'keys';
  keyboard.setAttribute('aria-label',i18n.translate('Playable piano'));
  const frequencies = [261.63,293.66,329.63,349.23,392,440,493.88,523.25];
  frequencies.forEach((value,i) => {
    const key = document.createElement('button');
    key.textContent = 'CDEFGABC'[i];
    key.setAttribute('aria-label',i18n.translate('Play')+' '+key.textContent+(i===7?'5':'4'));
    key.addEventListener('click',()=>playNote(value));
    keyboard.append(key);
  });
  parent.append(keyboard);
}
function openStory(id) {
  const [title, copy] = stories[id].map(i18n.translate);
  document.getElementById('story-title').textContent = title;
  document.getElementById('story-copy').textContent = copy;
  const extra = document.getElementById('story-extra');
  extra.replaceChildren();
  if (id === 'piano') renderPiano(extra);
  else {
    const link = document.createElement('a');
    link.className = 'story-link';
    const links = {
      science:['#tools','Open toolbox'], fund:['#work','See my work'],
      president:['#work','See my work'],dotcom:['https://github.com/selinewong-dotcom','Visit my GitHub']
    };
    link.href = links[id][0];
    link.textContent = i18n.translate(links[id][1]);
    extra.append(link);
  }
  dialog.showModal();
}
document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>openStory(btn.dataset.open)));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
});
const stickers = [...document.querySelectorAll('.sticker')];
const areas = ['1 / 1','1 / 2','3 / 1','3 / 2'];
let offset = 0;
document.getElementById('remix').addEventListener('click',()=>{
  offset = (offset + 1 + Math.floor(Math.random()*3))%4;
  stickers.forEach((sticker,i)=>{
    const before = sticker.getBoundingClientRect();
    sticker.style.gridArea = areas[(i+offset)%4];
    const after = sticker.getBoundingClientRect();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && sticker.animate)
      sticker.animate([{translate:(before.left-after.left)+'px '+(before.top-after.top)+'px'},{translate:'0 0'}],{duration:330,easing:'ease-out'});
  });
});
const choices = document.querySelectorAll('[data-tool]');
choices.forEach(button => button.addEventListener('click', () => {
  choices.forEach(choice => {
    const selected = choice === button;
    choice.setAttribute('aria-pressed', String(selected));
    document.getElementById(choice.getAttribute('aria-controls')).hidden = !selected;
  });
}));

const distance = document.getElementById('distance');
distance.addEventListener('input', () => {
  const multiple = Number(distance.value);
  document.getElementById('moving-orb').style.left = (multiple * 20) + '%';
  document.getElementById('distance-value').textContent = multiple + '×';
  const force = Number((100 / (multiple * multiple)).toFixed(2));
  document.getElementById('force-value').textContent = force + '%';
});
