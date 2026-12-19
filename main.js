const $ = id => document.getElementById(id);
// Each slug matches a local WebP cover.
const projects = [
 ['orbit','Orbit','A copper line folds back on itself in a slow orbit.'],
 ['signal','Signal','Cool blue loops trace the edges of a shifting signal.'],
 ['drift','Drift','Violet arcs appear to drift through one another.'],
 ['arc','Arc','A narrow ribbon opens into a field of green.'],
 ['pulse','Pulse','Vermilion strokes gather into a pulsing core.'],
 ['tide','Tide','A blue tide of lines returns to its starting point.']
];
const processSteps = [
 ['Sketch','Begin with a circle and compress one axis into an ellipse.'],
 ['Repeat','Draw fifty ellipses and vary their angle.'],
 ['Project','Scale the coordinates by depth to create perspective.'],
 ['Color','Assign one palette to each study.'],
 ['Animate','Advance the phase through one full cycle.'],
 ['Edit','Cut between the six loops, then dissolve into the closing title.'],
 ['Review','Check the final frame, navigation and reduced motion on a phone.']
];
$('chapters').innerHTML=processSteps.map(([title,copy],i)=>`<details name="steps" ${i?'':'open'}><summary>0${i+1} &nbsp; ${title}</summary><p>${copy}</p></details>`).join('');
const reel=$('reel'), track=$('track'), eyes=$('eyes');
// Match the original camera's four projected plate corners in the 720x400 edit.
// Only the closing dissolve changes. The portrait footage stays on its audio clock.
{
 const finish=$('finish'),plate=$('plate'),shine=plate.lastElementChild;
 const keys=[
  [27.25,43,69,212,60,213,133,40,145],
  [27.75,47,69,202,64,201,132,45,139],
  [28.25,52,69,194,66,193,131,51,135],
  [29.25,57,68,185,68,185,130,57,130],
  [30.25,59,68,182,68,182,130,59,130],
  [36.5,68,73,179,73,179,127,68,127]
 ];
 // Local files cannot reliably load an external CSS mask. The silver face works offline.
 if(location.protocol!=='file:')plate.classList.add('lit');
 let width=0, ready=false;
 const clamp=x=>Math.min(1,Math.max(0,x));
 function draw(time){
  if(!ready||!width||time<=27.25){finish.style.opacity='0';return}
  const t=Math.min(time,36.5);
  const i=keys.findIndex(k=>k[0]>=t),a=keys[i-1],b=keys[i];
  const u=(t-a[0])/(b[0]-a[0]);
  const [,x,y,r,s,p,q,m,n]=a.map((v,j)=>v+(b[j]-v)*u);
  const dx=x-r+p-m,dy=y-s+q-n,det=(r-p)*(n-q)-(m-p)*(s-q);
  const g=(dx*(n-q)-dy*(m-p))/det,h=((r-p)*dy-(s-q)*dx)/det;
  const k=width/360;
  plate.style.transform='matrix3d('+[
   (r*(1+g)-x)/.49/360,(s*(1+g)-y)/.49/360,0,g/.49/width,
   (m*(1+h)-x)/80,(n*(1+h)-y)/80,0,h*4.5/width,
   0,0,1,0,x*k,(y-27)*k,0,1
  ].join(',')+')';
  const f=clamp((t-27.25)/1.86);
  finish.style.opacity=String(f*f*(3-2*f));
  shine.style.backgroundPosition=(100-100*clamp((t-28.1)/5.5))+'% 50%';
 }
 new ResizeObserver(([entry])=>{
  const rect=entry.contentRect;
  width=Math.min(rect.width,rect.height*1.8);
  finish.style.width=width+'px';
  finish.style.height=width*292/720+'px';
  draw(reel.currentTime);
 }).observe(reel);
 plate.firstElementChild.decode().then(()=>{ready=true;draw(reel.currentTime)}).catch(()=>{});
 const sync=()=>draw(reel.currentTime);
 for(const event of ['seeking','seeked','pause','play','ended'])reel.addEventListener(event,sync);
 if(reel.requestVideoFrameCallback){
  function tick(_,frame){draw(frame.mediaTime);reel.requestVideoFrameCallback(tick)}
  reel.requestVideoFrameCallback(tick);
 }else{
  function tick(){sync();if(!reel.paused)requestAnimationFrame(tick)}
  reel.addEventListener('playing',tick);
 }
}
let current=0, view='home', still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const play=v=>v.play().catch(()=>{if(v===reel)$('pause').textContent='Play'});

projects.forEach(([slug,title],i)=>{
 const panel=document.createElement('button'),step=document.createElement('button');
 panel.className='panel';
 const cover=new Image(); cover.draggable=false; cover.src=slug+'.webp'; cover.alt=title; panel.append(cover);
 panel.onclick=()=>{if(Date.now()<blockClick)return;i===current?$('case').click():select(i)};
 step.setAttribute('aria-label',title);
 step.onclick=()=>select(i);
 $('deck').append(panel);$('steps').append(step);
});
for(let i=0;i<4;i++){
 const wing=document.createElement('div'),side=i%2?1:-1;
 wing.className='wing';
 wing.style.cssText=`--side:${side*36}vw;--angle:${side*-85}deg;--z:${i<2?34:99}vw`;
 wing.innerHTML=`<video muted playsinline loop preload="metadata" src="wall${i}.mp4"></video>`;
 $('walls').append(wing);
}
function select(index){
 current=(index+projects.length)%projects.length;
 const [slug,title,description]=projects[current];
 $('name').textContent=title;$('desc').textContent=description;
 $('kind').textContent=String(current+1).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0')+' · Motion study';
 $('case').onclick=()=>select(current+1);
 [...$('deck').children].forEach((panel,i)=>{
  const half=Math.floor(projects.length/2),d=(i-current+projects.length+half)%projects.length-half,side=Math.sign(d);
  panel.style.cssText=`--pos:${d*113}%;--turn:${side*-52}deg;--deep:${d?'-6vw':'0px'};--lit:${d?.52:1};opacity:${Math.abs(d)>1?0:1};z-index:${d?1:3}`;
  panel.inert=Math.abs(d)>1;
  panel.setAttribute('aria-label',d?'Select '+projects[i][1]:'Next study');
  $('steps').children[i].toggleAttribute('aria-current',!d);
 });
 if(!still&&view==='work')$('name').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:460});
}
select(0);
const walls=[...document.querySelectorAll('.wing video')];
function stopRide(){
 track.classList.remove('arrive');$('walls').hidden=true;
 walls.forEach(v=>v.pause());
}
track.onanimationend=e=>{if(e.target===track)stopRide()};
function ambient(){
 $('motion').textContent=still?'Enable motion':'Pause motion';
 for(const [v,where] of [[eyes,'home'],[$('sketch'),'process']]){
  if(view===where&&!still&&!document.hidden)play(v);else v.pause();
 }
}
function go(next){
 if(!['home','film','work','about','process'].includes(next))next='home';
 const previous=view;
 if(next!=='film'&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 stopRide();reel.pause();view=next;document.body.dataset.view=next;
 document.querySelectorAll('.scene').forEach(el=>{el.hidden=el.id!==next});
 document.querySelectorAll('nav button').forEach(el=>el.toggleAttribute('aria-current',el.dataset.go===next));
 $(next).scrollTop=0;
 ambient();
 if(next==='film'){
  reel.currentTime=0;play(reel);
  if(!still)$('film').animate([{opacity:0,transform:'scale(.87)'},{opacity:1,transform:'scale(1)'}],{duration:530});
 }else if(next==='work'&&!still){
  $('walls').hidden=false;
  walls.forEach(v=>{v.currentTime=0;play(v)});
  track.classList.add('arrive');
  for(const el of document.querySelectorAll('.workInfo,.transport,header'))el.animate([{opacity:0},{opacity:0,offset:.65},{opacity:1}],{duration:2250});
  if(previous==='film')$('work').animate([{opacity:0},{opacity:1}],{duration:420});
 }else if(!still)$(next).animate([{opacity:0,transform:'scale(1.08)'},{opacity:1,transform:'scale(1)'}],{duration:600});
}
function route(next){
 if(view==='film')history.replaceState(null,'','#'+next);
 else if(location.hash!=='#'+next)history.pushState(null,'','#'+next);
 go(next);
}
window.onpopstate=()=>go(location.hash.slice(1));
document.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>route(el.dataset.go));
$('play').onclick=()=>route('film');
$('pause').onclick=reel.onclick=()=>reel.paused?play(reel):reel.pause();
$('mute').onclick=()=>{reel.muted=!reel.muted;$('mute').textContent=reel.muted?'Unmute':'Mute'};
reel.onplay=()=>$('pause').textContent='Pause';
reel.onpause=()=>$('pause').textContent='Play';
reel.onended=()=>route('work');
reel.ontimeupdate=()=>{$('seek').value=reel.currentTime};
$('seek').oninput=e=>{reel.currentTime=+e.target.value};
const theatre=$('film'),expand=$('expand');
let idle;
function revealControls(){
 clearTimeout(idle);
 theatre.classList.remove('quiet');
 if(!reel.paused)idle=setTimeout(()=>theatre.classList.add('quiet'),2200);
}
for(const event of ['pointermove','pointerdown','keydown'])theatre.addEventListener(event,revealControls);
for(const event of ['playing','pause','seeking'])reel.addEventListener(event,revealControls);
expand.hidden=!theatre.requestFullscreen&&!reel.webkitEnterFullscreen;
expand.onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(theatre.requestFullscreen)await theatre.requestFullscreen();
 else reel.webkitEnterFullscreen();
};
document.addEventListener('fullscreenchange',()=>expand.textContent=document.fullscreenElement?'Exit full screen':'Full screen');
$('motion').onclick=()=>{still=!still;ambient();if(still){move(0,0);ctx.clearRect(0,0,canvas.width,canvas.height)}};
$('prev').onclick=()=>select(current-1);$('next').onclick=()=>select(current+1);
document.onvisibilitychange=()=>{if(document.hidden)reel.pause();ambient()};
let blockClick=0,startX=0,lastScroll=0;
$('work').onpointerdown=e=>startX=e.clientX;
$('work').onpointerup=e=>{
 const dx=e.clientX-startX;
 if(Math.abs(dx)>48){blockClick=Date.now()+350;select(current-Math.sign(dx))}
};
$('work').onwheel=e=>{
 if(Math.abs(e.deltaY)>22&&Date.now()-lastScroll>800){lastScroll=Date.now();select(current+Math.sign(e.deltaY))}
};
window.onkeydown=e=>{
 if(e.key==='Escape')route(view==='film'?'work':'home');
 if(view==='work'&&['ArrowLeft','ArrowRight'].includes(e.key))select(current+(e.key==='ArrowLeft'?-1:1));
 if(view==='film'&&e.code==='Space'&&e.target===document.body){e.preventDefault();$('pause').click()}
};
function move(x,y){document.body.style.setProperty('--mx',x);document.body.style.setProperty('--my',y)}
window.onpointermove=e=>{if(!still&&e.pointerType==='mouse')move(2*e.clientX/innerWidth-1,2*e.clientY/innerHeight-1)};
const clock=()=>document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
clock();setInterval(clock,10000);
const canvas=$('sparks'),ctx=canvas.getContext('2d'),dust=Array.from({length:92},()=>[Math.random(),Math.random(),Math.random()]);
function size(){canvas.width=innerWidth;canvas.height=innerHeight}
window.onresize=size;size();
let previousFrame=0;function draw(ms){
 requestAnimationFrame(draw);
 if(view!=='home'||still||ms-previousFrame<40)return;previousFrame=ms;
 ctx.clearRect(0,0,canvas.width,canvas.height);
 if(still)return;
 ctx.globalCompositeOperation='lighter';
 for(const [a,b,z] of dust){
  const x=a*innerWidth+Math.sin(ms/2000+a*10)*23,y=(b*innerHeight-ms*.025*(.25+z)+innerHeight*10000)%innerHeight;
  ctx.fillStyle='rgba(255,95,30,'+(.24+.23*Math.sin(b*100+ms*.004))+')';
  ctx.beginPath();ctx.ellipse(x,y,1.1*z,3*z,-.45,0,7);ctx.fill();
 }
}
go(location.hash.slice(1));requestAnimationFrame(draw);
