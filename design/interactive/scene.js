const world = document.querySelector('#world');
const canvas = world.querySelector('canvas');
const ctx = canvas.getContext('2d');
const placeButtons = [...document.querySelectorAll('[data-place]')];
const dialog = document.querySelector('dialog');
const panel = document.querySelector('#panel');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const stops = [
  {x:-4,z:0,name:'Sydney Opera House',colour:'#a7b8c7'},
  {x:0,z:-4,name:'DUWiT president',colour:'#cea5af'},
  {x:0,z:4,name:'Computer science',colour:'#b5a8c7'},
  {x:4,z:0,name:'Fundraising',colour:'#a8b8a7'}
];
const ink='#292937', ivory='#f2efe6';
const openingYaw = Math.PI / 4;
const idleTurnSpeed = 2 * Math.PI / 100;
let yaw = openingYaw, targetYaw = openingYaw;
let scale, width, height, frame=0, previous=0;
let pointer = null, touch = null, hovered = -1, focused = -1;
let touchTap = -1;
const lens = document.createElement('canvas');
const lensContext = lens.getContext('2d');
const geometry=[];
function face(points,colour){geometry.push({points,colour});}
function block(x,z,y,w,d,h,col){
  const tint = amount => {
    const channels=col.match(/\w\w/g).map(v=>Math.round(parseInt(v,16)*amount));
    return 'rgb('+channels.join(',')+')';
  };
  const corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([a,b])=>[x+a,y,z+b]);
  const top=corners.map(([a,b,c])=>[a,b+h,c]);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    face([corners[i],corners[j],top[j],top[i]],tint(i%2===0?.84:.69));
  }
  face(top,col);
}
block(0,0,-.35,12.2,12.2,.35,'#d8d4d8');
const baseEnd=geometry.length;
for(const {x,z} of stops){
  for(const distance of [.24,.41,.58]){
    block(x*distance,z*distance,.008,.14,.14,.016,'#a8a4af');
  }
}
for(const stop of stops) block(stop.x,stop.z,.01,2.9,2.9,.19,stop.colour);
const floorEnd=geometry.length;
// Piano legs, soundboard, sloping lid, keyboard and raised black keys.
for(const [x,z] of [[-4.6,-.48],[-3.4,-.48],[-4,.55]]) block(x,z,.20,.09,.09,.61,ink);
block(-4,0,.79,1.65,1.3,.18,ink);
face([[-4.83,.99,-.65],[-3.18,1.60,-.58],[-3.38,1.53,.35],[-4.83,.99,.40]],'#514f5b');
block(-4,.63,.96,1.60,.29,.05,ivory);
for(let i=0;i<12;i++){
  if(i%7!==2 && i%7!==6) block(-4.74+i*.135,.57,1.02,.055,.17,.032,ink);
}
// A lectern with a microphone, facing a small audience.
block(.35,-4.3,.2,.85,.65,.95,'#d3bdba');
block(.35,-4.3,1.15,.96,.7,.11,ink);
block(.52,-4.33,1.26,.05,.05,.36,ink);
block(.45,-4.33,1.60,.23,.10,.09,ink);
for(let i=0;i<3;i++)block(-.87+i*.69,-3.14,.2,.43,.44,.30,'#e6d1d6');
// A CRT, keyboard and phosphor-green cursor.
block(0,4,.20,1.8,1.18,.22,'#908b9e');
block(0,3.86,.42,1.36,.75,1.12,'#e3dfd4');
block(0,4.25,.64,1.03,.035,.72,ink);
block(-.27,4.28,.88,.25,.03,.04,'#accabb');
block(0,4.67,.27,1.18,.39,.08,'#6c6879');
// Striped fabric and the open counter.
block(4,0,.2,1.52,1.12,.72,'#d7c6b6');
for(const x of [3.31,4.69])for(const z of [-.46,.46])block(x,z,.92,.05,.05,.76,ink);
for(let i=0;i<8;i++)block(3.16+i*.24,0,1.68,.24,1.43,.10,i%2===0?'#bb8998':ivory);
function project(x,y,z){
  const lateral=x*Math.cos(yaw)-z*Math.sin(yaw);
  const depth=x*Math.sin(yaw)+z*Math.cos(yaw);
  return [width/2+lateral*scale,height*.50+(depth*.53-y*.848)*scale,depth*.848+y*.53];
}
function draw(){
  ctx.clearRect(0,0,width,height);
  const layers=geometry.map(({points,colour},index)=>{
    const p=points.map(v=>project(...v));
    const depth=p.reduce((sum,v)=>sum+v[2],0)/p.length;
    const layer=index<baseEnd?-200:index<floorEnd?-100:0;
    return {d:layer+depth,draw:()=>{
      ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=colour;ctx.fill();ctx.strokeStyle=colour;ctx.lineWidth=.65;ctx.stroke();
    }};
  });
  layers.sort((a,b)=>a.d-b.d).forEach(layer=>layer.draw());
  stops.forEach(({x,z},i)=>{
    const [sx,sy]=project(x,0,z);
    placeButtons[i].style.left=sx+'px';placeButtons[i].style.top=(sy+scale*1.06)+'px';
  });
  const active = hovered >= 0 ? hovered : focused;
  if (active >= 0) drawLens(active);
  canvas.style.cursor = hovered >= 0 ? 'pointer' : 'default';
}

function drawLens(index) {
  const [x,y] = iconCenter(index);
  const radius = Math.max(28, Math.min(88, scale * 1.52));
  const ratio = canvas.width / width;
  const size = Math.ceil(radius * 2 * ratio);
  if (lens.width !== size || lens.height !== size) lens.width = lens.height = size;
  lensContext.clearRect(0, 0, size, size);
  lensContext.drawImage(canvas, (x-radius)*ratio, (y-radius)*ratio, 2*radius*ratio, 2*radius*ratio, 0, 0, size, size);
  // Sample increasingly magnified discs towards the centre of the glass.
  for (let ring = 24; ring > 0; ring--) {
    const t = ring / 24;
    const zoom = 1 + .9 * (1 - t*t);
    const crop = size * t / zoom;
    const edge = (size - crop) / 2;
    const r = radius * t;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI*2);
    ctx.clip();
    ctx.drawImage(lens, edge, edge, crop, crop, x-r, y-r, 2*r, 2*r);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(x,y,radius,0,Math.PI*2);
  ctx.strokeStyle = 'rgba(110,92,138,.52)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x,y,radius-3,Math.PI*1.12,Math.PI*1.57);
  ctx.strokeStyle = 'rgba(255,255,255,.88)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}
function iconCenter(i) {
  return project(stops[i].x, .85, stops[i].z);
}
function onBoard({x,y}) {
  const lateral = (x-width/2)/scale;
  const depth = (y-height*.5)/(scale*.53);
  return Math.abs(lateral*Math.cos(yaw)+depth*Math.sin(yaw)) <= 6.1 &&
         Math.abs(depth*Math.cos(yaw)-lateral*Math.sin(yaw)) <= 6.1;
}
function iconAt(point) {
  if (point.label >= 0) return point.label;
  return stops.findIndex((_,i)=>{
    const [x,y] = iconCenter(i);
    return Math.hypot(point.x-x,point.y-y) <= Math.max(17,scale*1.08);
  });
}
function schedule(){if(!frame)frame=requestAnimationFrame(step);}
function step(time) {
  frame = 0;
  if (!width || document.hidden || world.inert || dialog.open) {
    previous = 0;
    return;
  }
  const dt = previous ? Math.min((time-previous)/1000,.05) : .016;
  previous = time;
  if (pointer) {
    pointer.label = placeButtons.findIndex(button => button.matches(':hover'));
    hovered = iconAt(pointer);
  }
  const speed = reduced.matches || touch ? 0 : idleTurnSpeed;
  targetYaw += speed * dt;
  const turn = targetYaw-yaw;
  const moving = Math.abs(turn) > .0002;
  yaw = reduced.matches || !moving ? targetYaw : yaw + turn * -Math.expm1(-24*dt);
  draw();
  if (moving || speed) schedule();
  else previous = 0;
}
function resize(){
  width=world.clientWidth;height=world.clientHeight;scale=Math.min((width-18)/18,height/11.2);
  const ratio=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw();schedule();
}
new ResizeObserver(resize).observe(world);
function stopHover() {
  pointer = null;
  hovered = -1;
  schedule();
}
function localPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const button = event.target.closest('[data-place]');
  return {x:(event.clientX-rect.left)*width/rect.width, y:(event.clientY-rect.top)*height/rect.height, label:button ? Number(button.dataset.place) : -1};
}
placeButtons.forEach((button,i)=>{
  button.addEventListener('click',()=>showStory(i));
  button.addEventListener('focus',()=>{if(button.matches(':focus-visible')) {focused=i;schedule();}});
  button.addEventListener('blur',()=>{focused=-1;schedule();});
});
world.addEventListener('pointermove',event=>{
  if (!event.isPrimary || dialog.open) return;
  const point = localPoint(event);
  if (event.pointerType === 'touch') {
    if (!touch || event.pointerId !== touch.id) return;
    if (Math.abs(point.x-touch.startX)>6) touchTap=-1;
    targetYaw += (point.x-touch.x)*Math.PI/Math.min(width*.75,560);
    touch.x = point.x;
    if (touchTap < 0) hovered = -1;
  } else {
    focused = -1;
    if (!onBoard(point) && point.label<0) {stopHover(); return;}
    pointer = point;
  }
  schedule();
});
world.addEventListener('pointerleave',stopHover);
window.addEventListener('blur',stopHover);
canvas.addEventListener('pointerdown',event=>{
  if (!event.isPrimary || event.pointerType!=='touch') return;
  const point = localPoint(event);
  if (!onBoard(point)) return;
  touch = {id:event.pointerId,x:point.x,startX:point.x};
  touchTap = hovered = iconAt(point);
  canvas.setPointerCapture(event.pointerId);
  schedule();
});
canvas.addEventListener('pointerup',event=>{
  if(event.pointerType==='touch' && touch && touchTap>=0) showStory(touchTap);
});
canvas.addEventListener('lostpointercapture',()=>{touch=null;touchTap=-1;stopHover();});
canvas.addEventListener('click',event=>{
  if (event.pointerType==='touch' || dialog.open) return;
  const i=iconAt(localPoint(event));
  if(i>=0)showStory(i);
});
function add(tag,copy,cls){
  const el=document.createElement(tag);el.textContent=i18n.translate(copy);if(cls)el.className=cls;panel.append(el);return el;
}
function resetPanel(){stopHover();panel.replaceChildren();}
function showStory(i){
  resetPanel();add('h2',stops[i].name).id='story';
  if(i===0){
    add('p','I performed here as a concert pianist. Play a note.');
    const keys=add('div','','notes');
    [261.63,293.66,329.63,349.23,392,440,493.88,523.25].forEach((hz,index)=>{
      const b=document.createElement('button');b.textContent='CDEFGABC'[index];b.setAttribute('aria-label',i18n.translate('Play')+' '+b.textContent+(index===7?'5':'4'));keys.append(b);b.onclick=()=>playTone(hz);
    });
  }else if(i===1){add('p','As president of Durham Women in Tech, I worked with Jane Street and Accenture on sponsorship. Event turnout grew by 35%.');}
  else if(i===2){
    const research = add('a','Explore my deepfake detection research ↗','text-link');
    research.href = 'research/index.html';
    add('p','Follow Raven’s first simulated trade.');const amounts=['378 RED','363 BLUE','349 GREEN','420 RED'];
    const output=add('output',amounts[0],'trade'),b=add('button','Make the first swap','action');let n=0;
    b.onclick=()=>{n=(n+1)%4;output.textContent=amounts[n];b.textContent=i18n.translate(['Make the first swap','Make the second swap','Make the last swap','Replay · gain of 42 RED'][n]);};
  }else{add('p','I raised 5,000 for Durham University Women in Tech.');}
  dialog.showModal();
}
let audio;
function playTone(hz){
  const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return;
  audio ||= new Context();audio.resume().catch(()=>{});const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
  osc.type='triangle';osc.frequency.value=hz;gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.14,t+.012);gain.gain.exponentialRampToValueAtTime(.001,t+.72);osc.connect(gain).connect(audio.destination);osc.start();osc.stop(t+.75);osc.onended=()=>{osc.disconnect();gain.disconnect();};
}
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('close', schedule);
document.addEventListener('visibilitychange', schedule);

const scrollStory = document.querySelector('.scroll-story');
const contents = document.querySelector('.contents');
const pinnedScene = document.querySelector('.pinned-scene');
const boardLayer = world.querySelector('.board-layer');
const wordmark = world.querySelector('h1');
let scrollFrame = 0;

function scrollPhase(position, start, end) {
  const t = Math.max(0, Math.min(1, (position - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function paintScroll() {
  scrollFrame = 0;
  const travel = scrollStory.offsetHeight - pinnedScene.clientHeight;
  const progress = Math.max(0, Math.min(1, -scrollStory.getBoundingClientRect().top / Math.max(1, travel)));
  const pullback = scrollPhase(progress, 0, .57);
  const boardOpacity = 1 - scrollPhase(progress, .24, .57);
  const rise = scrollPhase(progress, .44, .87);
  wordmark.style.opacity = String(1 - scrollPhase(progress, 0, .32));
  boardLayer.style.transform = reduced.matches ? 'none' : `scale(${1 - .84 * pullback})`;
  boardLayer.style.opacity = String(boardOpacity);
  contents.style.transform = reduced.matches ? 'none' : `translateY(${(1 - rise) * 88}%)`;
  contents.style.opacity = String(scrollPhase(progress, .45, .7));
  world.inert = boardOpacity < .2;
  contents.inert = rise < .48;
  contents.style.pointerEvents = contents.inert ? 'none' : 'auto';
  if (world.inert && pointer) stopHover();
  if (!world.inert) schedule();
}
function queueScrollPaint() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(paintScroll);
}
window.addEventListener('scroll', queueScrollPaint, {passive:true});
window.addEventListener('pageshow', queueScrollPaint);
new ResizeObserver(queueScrollPaint).observe(pinnedScene);
reduced.addEventListener('change', queueScrollPaint);
paintScroll();
