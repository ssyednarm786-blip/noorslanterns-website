// The playable opening: build your busy day, work the rush, light the lantern, see the plan.
// The words visitors read during the game are in ISSUES. The pieces they build are in scene.js, in the same order.
import * as T from 'three';
import {F} from './kit.js';
import {makePost,G} from './post.js';
import {build,PLOTS,MOSS} from './scene.js';
const $=s=>document.querySelector(s),clamp=(a,b,c)=>Math.max(b,Math.min(c,a)),still=matchMedia('(prefers-reduced-motion:reduce)');
const LV=['Not today','Now and then','Most days','Send help'];
const ico={phone:'<path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.200A2 2 0 0 1 5 3Z"/>',cal:'<path d="M3 5h18v16H3zM3 10h18M8 2v5M16 2v5M8 15h3"/>',man:'<path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-5 3.500-7.500 8-7.500s8 2.500 8 7.500z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',tag:'<path d="M3 12V3h9l9 9-9 9zM7.500 7.500h.01"/>'};
ico.pad='<path d="M7 7h10a5 5 0 0 1 4.900 6l-.8 4a2.500 2.500 0 0 1-4.300 1.200L14.500 16h-5l-2.300 2.200A2.500 2.500 0 0 1 2.900 17l-.8-4A5 5 0 0 1 7 7ZM7 11v3M5.500 12.500h3M16 11.500h.01M18 13.500h.01"/>';
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ico[k]}</svg>`;
export const ISSUES=[
 {n:'Missed calls',i:'phone',one:'missed call',miss:['Missed call. They tried the next shop.','It rang out. Again.','Voicemail full. Voicemail has been full since May.'],fix:'A bot that texts back every missed call, asks what they need, and leaves you a tidy note.'},
 {n:'Appointments',i:'cal',one:'appointment',miss:['Double-booked. One chair, two Fridays.','No-show. No reminder, either.','Booked for the 31st. Of June.'],fix:'Online booking that fills the calendar, sends the reminders, and offers the gap when somebody cancels.'},
 {n:'New clients',i:'man',one:'new client',miss:['A new client went quiet.','They asked the price, then met silence.','They waited. Then they waited somewhere else.'],fix:'A follow-up bot that greets new clients, answers the usual questions and nudges the quiet ones.'},
 {n:'Extra help',i:'box',one:'job',miss:['The pile grew. It has a name now.','That was due Tuesday. Which Tuesday?','Filed under "later".'],fix:'An assistant for the repeat jobs: paperwork, emails, posts. You approve, it does the typing.'},
 {n:'Need help building a game',i:'pad',one:'game idea',lv:['Not today','Just an idea','I have a plan','Send help'],miss:['The game idea went back in the drawer.','"I will learn to code this weekend." It was not this weekend.','Level one is still a napkin.'],fix:'I direct and design it, AI helps write the code, and you get a game your customers or students can really play.'},
 {n:'',i:'tag',one:'one',miss:['That one slipped past.','You will remember it at 2am.','Tomorrow, then.'],fix:'We map this one together. Bring it to the session exactly as you wrote it.'}];
const MAIL=document.body.dataset.mail,lv=[1,0,0,0,0,0],lvn=(i,l)=>(ISSUES[i].lv||LV)[l];let own='',mode='build',ran={h:0,m:0},W=1,H=1;const stage=$('#stage'),wide=matchMedia('(min-width:960px) and (min-aspect-ratio:21/20)');
const canvas=$('#view'),toks=$('#toks');

// ---------- picture ----------
let S=null,post=null,ren=null,cam=new T.PerspectiveCamera(17,1,5,120),q=1,lite=Math.min(screen.width,screen.height)<600||(navigator.hardwareConcurrency||8)<4;
try{ren=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false});ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.autoClear=false;S=build(ren,lite);post=makePost(ren,lite?2:4);document.fonts?.load("600 40px 'Reem Kufi'").then(()=>{S.signs();if(own)S.P[5].tag.redraw(own)}).catch(()=>{})}catch(e){console.warn(e);S=null;stage.classList.add('flat')}
q=Math.min(devicePixelRatio||1,1.3);
let rw=0,rh=0;const free={x:0,y:0,w:W,h:H},view={x:0,y:0,d:46},E0=innerWidth<620?.64:.52,ang={a:.2,e:E0,ta:.2,te:E0,z:1,tz:1},tgt=new T.Vector3(0,.95,-.35),v3=new T.Vector3();
function layout(){const at=stage.getBoundingClientRect(),b0=$('#panel').getBoundingClientRect(),side=wide.matches,p={top:b0.top-at.top,right:b0.right-at.left},top=$('header').getBoundingClientRect().bottom-at.top;W=stage.clientWidth;H=stage.clientHeight;
 if(side){free.x=mode=='build'||mode=='plan'||mode=='after'||mode=='made'?p.right+24:0;free.y=top-20;free.w=W-free.x;free.h=H-free.y}else{free.x=0;free.y=top-6;free.w=W;free.h=Math.max(160,p.top-free.y)}
 if(ren){const a=Math.round(W*q),b=Math.round(H*q);if(a!=rw||b!=rh){rw=a;rh=b;ren.setPixelRatio(1);ren.setSize(a,b,false);post.size(a,b)}}}
function aim(dt,t){
 const tan=Math.tan(cam.fov*Math.PI/360),narrow=free.w<620,hw=narrow?6.55:7.35,hh=narrow?4.3:4.5;const d=Math.max(H*2*hw/(free.w*2*tan),H*2*hh/(free.h*2*tan))*ang.z;
 const tx=W/2-(free.x+free.w/2),ty=H/2-(free.y+free.h/2),k=dt?Math.min(1,dt*4):1;view.x+=(tx-view.x)*k;view.y+=(ty-view.y)*k;view.d+=(d-view.d)*k;ang.z+=((free.w<620?1:ang.tz)-ang.z)*Math.min(1,dt*1.6||1);
 ang.a+=(ang.ta-ang.a)*Math.min(1,dt*6||1);ang.e+=(ang.te-ang.e)*Math.min(1,dt*6||1);const a=ang.a+(still.matches?0:Math.sin(t*.16)*.07),e=ang.e+(still.matches?0:Math.sin(t*.11+1)*.018);
 cam.position.set(tgt.x+Math.sin(a)*Math.cos(e)*view.d,tgt.y+Math.sin(e)*view.d,tgt.z+Math.cos(a)*Math.cos(e)*view.d);cam.lookAt(tgt);cam.aspect=W/H;cam.near=Math.max(2,view.d-16);cam.far=view.d+70;cam.setViewOffset(W,H,view.x,view.y,W,H);cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
 post?.uFo.value.set(view.d-.7,2.5,.15);}
const proj=(v)=>{v3.copy(v).project(cam);return[(v3.x*.5+.5)*W,(-v3.y*.5+.5)*H]};

// ---------- building the problem ----------
const cards=$('#cards');cards.innerHTML=ISSUES.slice(0,5).map((x,i)=>`<button type="button" class="card" id="p${i}">${svg(x.i)}<b>${x.n}</b><span></span><i aria-hidden="true"><u></u><u></u><u></u></i></button>`).join('');
const ownBtn=$('#p5');ownBtn.innerHTML=`${svg('tag')}<b></b><span></span><i aria-hidden="true"><u></u><u></u><u></u></i>`;
function paint(){ISSUES.forEach((x,i)=>{const b=$('#p'+i);b.dataset.l=lv[i];b.querySelector('span').textContent=lvn(i,lv[i]);b.setAttribute('aria-label',`${i==5?own:x.n}: ${lvn(i,lv[i])}. Tap to change`);if(S)S.P[i].level=lv[i]});ownBtn.querySelector('b').textContent=own;ownBtn.hidden=!own;$('#own').hidden=!!own;const any=lv.some(Boolean);$('#go').disabled=!any;$('#go').textContent=any?'Open the shop':'Pick a problem first'}
const bump=i=>{lv[i]=(lv[i]+1)%4;if(i==5&&!lv[5])own='';paint();setTimeout(layout)};
cards.onclick=e=>{const b=e.target.closest('.card');if(b)bump(+b.id[1])};ownBtn.onclick=()=>bump(5);
$('#own').onsubmit=e=>{e.preventDefault();const s=$('#ownIn').value.trim().slice(0,40);if(!s)return $('#ownIn').focus();own=s;$('#ownIn').value='';lv[5]=1;S?.P[5].tag.redraw(own);paint();setTimeout(layout);ownBtn.focus()};

// ---------- the rush ----------
let tk=[],clock=0,next=0,LEN=20,auto=false,lines=[0,0,0,0,0,0];
const right=new T.Vector3(),up=new T.Vector3();
function spawn(){const bag=[];lv.forEach((l,i)=>{for(let k=0;k<l;k++)bag.push(i)});const i=bag[Math.random()*bag.length|0];if(i==null||tk.length>13)return;
 const base=new T.Vector3();S?S.top(i,base):base.set(PLOTS[i][0],2,PLOTS[i][1]);right.setFromMatrixColumn(cam.matrixWorld,0);up.setFromMatrixColumn(cam.matrixWorld,1);const upx=free.h/9;let best=null,bd=-1;
 for(let n=0;n<14;n++){const c=base.clone().addScaledVector(right,(Math.random()-.5)*(n<5?2.6:4.6)).addScaledVector(up,(Math.random()-.35)*(n<5?1.7:3.4));const[x,y]=proj(c);if(x<free.x+34||x>W-34||y<free.y+40||y>free.y+free.h-36)continue;let m=999;tk.forEach(o=>m=Math.min(m,Math.hypot(o.x-x,o.y-y)));if(m>bd){bd=m;best=c}if(m>60)break}
 if(!best||bd<30)return;const b=document.createElement('button');b.type='button';b.className='tok';b.innerHTML=svg(ISSUES[i].i);b.setAttribute('aria-label',`Handle ${ISSUES[i].one}`);toks.append(b);const u=clock/LEN,o={i,b,c:best,t:0,life:auto?9:3-.95*u,x:0,y:0,done:false};[o.x,o.y]=proj(best);tk.push(o);
 if(auto){b.tabIndex=-1;if(S)S.spark(best,()=>hit(o));else setTimeout(()=>hit(o),500)}else b.onpointerdown=e=>{e.preventDefault();hit(o)},b.onclick=()=>hit(o)}
function hit(o){if(o.done)return;o.done=true;ran[auto?'a':'h']++;o.b.classList.add('ok');o.b.disabled=true;setTimeout(()=>o.b.remove(),320);tk=tk.filter(x=>x!==o);hud()}
function lose(o){o.done=true;ran.m++;o.b.classList.add('no');o.b.disabled=true;setTimeout(()=>o.b.remove(),420);tk=tk.filter(x=>x!==o);S?.boat();const m=ISSUES[o.i].miss;$('#toast').textContent=m[lines[o.i]++%m.length];$('#toast').classList.add('on');hud()}
const hud=()=>{$('#nH').textContent=auto?ran.a:ran.h;$('#nM').textContent=auto?0:ran.m};
function clear(){tk.forEach(o=>o.b.remove());tk=[];$('#toast').classList.remove('on')}
function go(m){mode=m;stage.dataset.mode=m;for(const id of['build','rush','after','plan','made'])$('#'+id).hidden=id!==(m=='light'?'rush':m);$('#panel').scrollTop=0;setTimeout(layout);requestAnimationFrame(layout)}
function start(){ran={h:0,m:0,a:0};clock=0;next=.5;auto=false;clear();$('#hint').textContent=matchMedia('(hover:hover) and (pointer:fine)').matches?'Click each one before its ring runs out, or press Space for the most urgent.':'Tap each one before its ring runs out.';$('#hL').textContent='Handled';$('#mL').textContent='Floated away';hud();ang.tz=.93;if(S){S.S.lampTo=.2;S.calm(0);S.S.chanTo.fill(0)}LEN=20;go('rush');$('#skip').focus({preventScroll:true})}
function end(){clear();ang.tz=1;const{h,m}=ran;$('#aH').textContent=m==0?(h?`You handled all ${h}. Show-off.`:'You skipped it. Fair.'):h==0?`${m} floated away. You handled none.`:`You handled ${h}. ${m} floated away.`;
 $('#aP').textContent=m==0?(h?'Lovely. Now picture it for nine hours, with a customer at the counter and lunch going cold.':'Most owners would love that button on a Monday.'):'Every paper boat in the canal is one that got away. And that was 20 seconds with both hands free.';if(S)S.S.lampTo=.32;go('after');$('#lit').focus({preventScroll:true})}
function light(){auto=true;ran.a=0;clock=0;next=1.1;LEN=8;clear();$('#hint').textContent='Same shop, same problems. Hands off.';$('#hL').textContent='Handled for you';$('#mL').textContent='Floated away';hud();ang.tz=.96;if(S){S.S.lampTo=1.25;S.calm(1);S.S.chanTo=lv.map(l=>l?1:0)}go('light')}
function links(){const t=$('#copy').dataset.t,e=encodeURIComponent,d=new Date();d.setDate(d.getDate()+2);while(d.getDay()%6==0)d.setDate(d.getDate()+1);const ymd=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
 const mail=`mailto:${MAIL}?subject=${e('My busy day, built')}&body=${e((t?t+'\n\n':'')+'My business: ')}`;document.querySelectorAll('.mailto').forEach(a=>a.href=mail);
 $('#invite').href=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${e('NoorKanz session')}&dates=${ymd}T100000/${ymd}T110000&ctz=America/Chicago&add=${e(MAIL)}&details=${e(t||'')}`}
function plan(){clear();ang.tz=1;const on=lv.map((l,i)=>({l,i})).filter(x=>x.l).sort((a,b)=>b.l-a.l),n=i=>i==5?own:ISSUES[i].n,f=on[0];$('#fN').textContent=n(f.i);$('#fT').textContent=ISSUES[f.i].fix;$('#more').replaceChildren(...on.slice(1).map(x=>{const li=document.createElement('li'),b=document.createElement('b');b.textContent=n(x.i);li.append(b,' '+ISSUES[x.i].fix);return li}));$('#moreH').hidden=on.length<2;
 $('#copy').dataset.t=`What's eating my day\n${on.map(x=>`- ${n(x.i)}: ${lvn(x.i,x.l)}`).join('\n')}\nStart with: ${n(f.i)}. ${ISSUES[f.i].fix}`;$('#copy').textContent='Copy my build';links();if(S)S.S.lampTo=1;go('plan');$('#book').focus({preventScroll:true})}
$('#go').onclick=start;$('#skip').onclick=()=>auto?plan():end();$('#lit').onclick=light;$('#again').onclick=()=>{if(S){S.calm(0);S.S.lampTo=.42;S.S.chanTo.fill(0)}go('build')};
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(b.dataset.t);b.textContent='Copied. Paste it anywhere.'}catch{const a=document.createElement('textarea');a.value=b.dataset.t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();b.textContent=ok?'Copied. Paste it anywhere.':'Copying is blocked here'}};
addEventListener('keydown',e=>{if(mode!='rush'||auto||e.code!='Space'||e.repeat)return;e.preventDefault();const o=tk.slice().sort((a,b)=>(a.life-a.t)-(b.life-b.t))[0];if(o)hit(o)});

// ---------- how it's made ----------
const HOW=['Bare model',`Procedural noise: every tile gets its own shade`,'Softbox key light: real shadows','Bump mapping: stone that looks like stone',`Instance scattering: ${MOSS.toLocaleString('en-US')} clumps of moss`,'Roughness variation: oily here, dull there','Water refraction: light bends on the way in','Practical lights: the windows light the scene','Volumetric steam: steam with real depth','Depth of field: blur makes it look tiny','Bloom + colour grade: the lamp glows'];
let layer=10,back='build',play=0;const to=F.map(()=>1);
function setLayer(n){layer=n;for(let i=1;i<11;i++)to[i]=i<=n?1:0;$('#ly').value=n;$('#lyT').textContent=HOW[n];$('#lyN').textContent=n?`${n} of 10`:'Before';$('#prev').disabled=n==0;$('#nxt').disabled=n==10}
$('#mk').onclick=()=>{if(mode=='made'){play=0;setLayer(10);go(back);return}if(mode=='rush'||mode=='light')return;back=mode;if(S)S.S.lampTo=1;go('made');setLayer(0);play=1.6};
$('#ly').oninput=e=>{play=0;setLayer(+e.target.value)};$('#prev').onclick=()=>{play=0;setLayer(Math.max(0,layer-1))};$('#nxt').onclick=()=>{play=0;setLayer(Math.min(10,layer+1))};$('#replay').onclick=()=>{setLayer(0);play=1.6};
$('#close').onclick=()=>{play=0;setLayer(10);if(S)S.S.lampTo=back=='plan'?1:.42;go(back)};

// ---------- hands ----------
let dn=null;canvas.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY,a:ang.ta,e:ang.te,m:0};try{canvas.setPointerCapture(e.pointerId)}catch{}});
canvas.addEventListener('pointermove',e=>{if(!dn)return;const x=e.clientX-dn.x,y=e.clientY-dn.y;dn.m=Math.max(dn.m,Math.hypot(x,y));if(dn.m>5){ang.ta=clamp(dn.a-x*.005,-.75,.95);if(e.pointerType=='mouse')ang.te=clamp(dn.e+y*.004,.26,.95)}});
const upH=e=>{if(dn&&dn.m<=5&&mode=='build'&&S){const at=stage.getBoundingClientRect();let b=-1,bd=Math.max(46,free.w/11);PLOTS.forEach((p,i)=>{if(i==5&&!own)return;const[x,y]=proj(new T.Vector3(p[0],.2+S.P[i].top*.45,p[1])),d=Math.hypot(x-e.clientX+at.left,y-e.clientY+at.top);if(d<bd){bd=d;b=i}});if(b>=0)bump(b)}dn=null};canvas.addEventListener('pointerup',upH);canvas.addEventListener('pointercancel',()=>dn=null);
canvas.addEventListener('webglcontextlost',e=>e.preventDefault());

// ---------- loop ----------
let last=0,T0=0,slow=0,cnt=0,seen=0;
function tick(now){requestAnimationFrame(tick);now/=1000;const raw=last?now-last:.016;last=now;const dt=Math.min(.05,raw),gd=Math.min(.25,raw);T0+=dt;
 for(let i=1;i<11;i++)F[i].value+=(to[i]-F[i].value)*Math.min(1,dt*3.2);
 if(play>0&&(play-=dt)<=0&&layer<10){setLayer(layer+1);if(layer<10)play=2.1}
 aim(dt,T0);
 if(seenNow&&(mode=='rush'||mode=='light')){clock+=gd;const u=Math.min(1,clock/LEN),sum=lv.reduce((a,b)=>a+b,0);$('#bar').style.transform=`scaleX(${1-u})`;if((next-=gd)<=0&&u<.97){spawn();next=1/(Math.min(3.4,.55+.28*sum)*(auto?1.15:.8+.65*u))*(.7+Math.random()*.6)}
  tk.slice().forEach(o=>{o.t+=gd;const[x,y]=proj(o.c);o.x=x;o.y=y;const k=1-o.t/o.life;o.b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;if(!auto){o.b.style.setProperty('--k',k.toFixed(3));o.b.classList.toggle('hot',k<.38);if(k<=0)lose(o)}});
  if(u>=1)auto?plan():end()}
 if(S&&seenNow){S.step(T0,dt,still.matches?0:1);S.key.shadow.needsUpdate=seen%2==0;post.render(S.scene,S.fx,cam);
  seen++;if(seen>8){cnt++;slow+=raw}if(cnt>=45||(slow>1.2&&cnt>5)){const a=slow/cnt;if(a>.026&&q>.52&&!lock){q=Math.max(.5,q*clamp(Math.sqrt(.02/a),.6,.88));layout()}cnt=slow=0}}}
let seenNow=true,lock=false;new IntersectionObserver(([e])=>{seenNow=e.isIntersecting}).observe(stage);
const ro=new ResizeObserver(()=>layout());ro.observe($('#panel'));ro.observe(stage);addEventListener('resize',layout);
paint();links();setLayer(10);layout();aim(0,0);requestAnimationFrame(tick);
if(__TEST__)window.__shop={ang,view,free,cam,F,to,lv,paint,setLayer,go,plan,light,start,end,S,get mode(){return mode},get tk(){return tk},get ran(){return ran},q(x){q=x;lock=true;layout()},ff(x){clock+=x}};
