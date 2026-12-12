const world = document.querySelector('#world');
const canvas = world.querySelector('canvas');
const ctx = canvas.getContext('2d');
const placeButtons = [...document.querySelectorAll('[data-place]')];
const dialog = document.querySelector('dialog');
const panel = document.querySelector('#panel');
const promptLine = document.querySelector('#prompt');
const stops = [
  {x:-4,z:0,name:'Sydney Opera House',colour:'#a7b8c7'},
  {x:0,z:-4,name:'DUWiT president',colour:'#cea5af'},
  {x:0,z:4,name:'Computer science',colour:'#b5a8c7'},
  {x:4,z:0,name:'Fundraising',colour:'#a8b8a7'}
];
const ink='#292937', ivory='#f2efe6';
let yaw=Math.PI/4, scale, width, height, frame=0, previous=0;
let dot={x:0,z:0}, target=null, drag=null;
const held=new Set();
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
  const [px,py,pd]=project(dot.x,.40,dot.z),radius=scale*.28;
  layers.push({d:pd+.5,draw:()=>{
    ctx.beginPath();ctx.ellipse(px,py+radius*1.03,radius*.95,radius*.28,0,0,Math.PI*2);ctx.fillStyle='#716c793e';ctx.fill();
    const radial=ctx.createRadialGradient(px-radius*.3,py-radius*.4,0,px,py,radius);
    radial.addColorStop(0,'#5a596a');radial.addColorStop(1,ink);
    ctx.fillStyle=radial;ctx.beginPath();ctx.arc(px,py,radius,0,Math.PI*2);ctx.fill();
    for(const a of [-.22,.28]){ctx.beginPath();ctx.ellipse(px+radius*a,py-radius*.1,Math.max(1.4,radius*.105),Math.max(2,radius*.16),0,0,Math.PI*2);ctx.fillStyle=ivory;ctx.fill();}
  }});
  layers.sort((a,b)=>a.d-b.d).forEach(layer=>layer.draw());
  stops.forEach(({x,z},i)=>{
    const [sx,sy]=project(x,0,z);
    placeButtons[i].style.left=sx+'px';placeButtons[i].style.top=(sy+scale*1.06)+'px';
  });
  const near=nearest();
  promptLine.textContent=near===-1?'Move the dot.':'Enter · '+stops[near].name;
}
function nearest(){return stops.findIndex(s=>Math.hypot(dot.x-s.x,dot.z-s.z)<1.42);}
function schedule(){if(!frame)frame=requestAnimationFrame(step);}
function step(time){
  frame=0;
  const dt=previous?Math.min((time-previous)/1000,.05):.016;
  previous=time;
  if(target){
    const dx=target.x-dot.x,dz=target.z-dot.z,dist=Math.hypot(dx,dz),move=dt*12;
    if(dist<=move){const id=target.id;dot={x:target.x,z:target.z};target=null;showStory(id);}
    else {dot.x+=dx/dist*move;dot.z+=dz/dist*move;}
  }else if(held.size){
    const dx=Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft'));
    const dz=Number(held.has('ArrowDown'))-Number(held.has('ArrowUp'));
    const length=Math.hypot(dx,dz)||1;
    dot.x=Math.max(-5.8,Math.min(5.8,dot.x+(dx*Math.cos(yaw)+dz*Math.sin(yaw))*dt*4.2/length));
    dot.z=Math.max(-5.8,Math.min(5.8,dot.z+(-dx*Math.sin(yaw)+dz*Math.cos(yaw))*dt*4.2/length));
  }
  draw();
  if(target||held.size)schedule();else previous=0;
}
function resize(){
  width=world.clientWidth;height=world.clientHeight;scale=Math.min((width-18)/18,height/11.2);
  const ratio=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw();
}
new ResizeObserver(resize).observe(world);
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
function visit(i){
  const s=stops[i];target={id:i,x:s.x*.78,z:s.z*.78};
  if(reduced.matches){dot={x:target.x,z:target.z};target=null;showStory(i);draw();}else schedule();
}
placeButtons.forEach((button,i)=>button.addEventListener('click',()=>visit(i)));
const deckButton=document.querySelector('#deck');
let deck=[];
deckButton.addEventListener('click',()=>{
  if(target)return;
  if(!deck.length)deck=stops.map((_,index)=>index);
  const [place]=deck.splice(Math.floor(Math.random()*deck.length),1);
  visit(place);
});
world.addEventListener('keydown',e=>{
  if(!e.key.startsWith('Arrow')&&!(e.key==='Enter'&&e.target===world))return;
  e.preventDefault();
  if(e.key==='Enter'){const i=nearest();if(i!==-1)showStory(i);return;}
  target=null;held.add(e.key);schedule();
});
window.addEventListener('keyup',e=>held.delete(e.key));
window.addEventListener('blur',()=>held.clear());
world.addEventListener('pointerdown',e=>{
  if(e.target!==canvas)return;
  world.focus({preventScroll:true});drag={x:e.clientX,yaw};canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
  if(!drag)return;
  yaw=Math.max(.36,Math.min(1.21,drag.yaw+(e.clientX-drag.x)*.004));draw();
});
canvas.addEventListener('lostpointercapture',()=>{drag=null;});
function add(tag,copy,cls){
  const el=document.createElement(tag);el.textContent=copy;if(cls)el.className=cls;panel.append(el);return el;
}
function resetPanel(){target=null;held.clear();panel.replaceChildren();}
function showStory(i){
  resetPanel();add('h2',stops[i].name).id='story';
  if(i===0){
    add('p','I performed here as a concert pianist. Play a note.');
    const keys=add('div','','notes');
    [261.63,293.66,329.63,349.23,392,440,493.88,523.25].forEach((hz,index)=>{
      const b=document.createElement('button');b.textContent='CDEFGABC'[index];b.setAttribute('aria-label','Play '+b.textContent+(index===7?'5':'4'));keys.append(b);b.onclick=()=>playTone(hz);
    });
  }else if(i===1){add('p','As president of Durham Women in Tech, I worked with Jane Street and Accenture on sponsorship. Event turnout grew by 35%.');}
  else if(i===2){
    add('p','Follow Raven’s first simulated trade.');const amounts=['378 RED','363 BLUE','349 GREEN','420 RED'];
    const output=add('output',amounts[0],'trade'),b=add('button','Make the first swap','action');let n=0;
    b.onclick=()=>{n=(n+1)%4;output.textContent=amounts[n];b.textContent=['Make the first swap','Make the second swap','Make the last swap','Replay · gain of 42 RED'][n];};
  }else{add('p','I raised 5,000 for Durham University Women in Tech.');}
  dialog.showModal();
}
let audio;
function playTone(hz){
  const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return;
  audio ||= new Context();audio.resume().catch(()=>{});const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
  osc.type='triangle';osc.frequency.value=hz;gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.14,t+.012);gain.gain.exponentialRampToValueAtTime(.001,t+.72);osc.connect(gain).connect(audio.destination);osc.start();osc.stop(t+.75);osc.onended=()=>{osc.disconnect();gain.disconnect();};
}
document.querySelector('#journey').onclick=()=>{resetPanel();panel.append(document.querySelector('#timeline').content.cloneNode(true));dialog.showModal();};
dialog.querySelector('.close').onclick=()=>dialog.close();
