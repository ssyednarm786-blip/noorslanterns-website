// The playable opening: build your busy day, work the rush, light the lantern, see the plan.
// The words are in words.js. The pieces visitors build are in scene.js, in the same order.
import * as T from 'three';
import {F} from './kit.js';
import {makePost,G} from './post.js';
import {build,PLOTS} from './scene.js';
import {HOW,ISSUES,LEVELS,icon} from './words.js';
const $=s=>document.querySelector(s),clamp=(a,b,c)=>Math.max(b,Math.min(c,a)),still=matchMedia('(prefers-reduced-motion:reduce)');
const MAIL=document.body.dataset.mail,lv=[1,0,0,0,0,0],lvn=(i,l)=>(ISSUES[i].levels||LEVELS)[l];let own='',mode='build',ran={h:0,m:0},W=1,H=1;const stage=$('#stage');
const canvas=$('#view'),toks=$('#toks');

// ---------- picture ----------
let S=null,post=null,ren=null,cam=new T.PerspectiveCamera(17,1,5,120),lite=Math.min(screen.width,screen.height)<600||(navigator.hardwareConcurrency||8)<4,q=Math.min(devicePixelRatio||1,1.3);
const breath=()=>new Promise(r=>setTimeout(r,0)),wait=ms=>new Promise(r=>setTimeout(r,ms));
/** Makes the live shop in the background. Until it is ready, and wherever 3D doesn't work, visitors see a still picture of it and can already play. */
async function raise(){
 try{
  await breath();const r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.autoClear=false;r.debug.checkShaderErrors=__TEST__;
  await breath();const s=build(r,lite);
  await breath();const p=makePost(r,lite?2:4);ren=r;post=p;layout();dress(s);s.step(0,0,1);aim(0,0);
  r.setRenderTarget(p.A);const work=[r.compileAsync(s.scene,cam)];r.setRenderTarget(p.B);work.push(r.compileAsync(s.fx,cam),p.prepare());
  await Promise.race([Promise.all(work),wait(20000)]);
  S=s;dress(s);requestAnimationFrame(()=>requestAnimationFrame(()=>stage.classList.add('live')));
  document.fonts?.load("600 40px 'Reem Kufi'").then(()=>{s.signs();if(own)s.P[5].tag.redraw(own)}).catch(()=>{});
 }catch(e){console.warn(e);S=null;stage.classList.add('flat')}
}
/** Brings the shop in step with whatever the visitor did while it was being made. */
function dress(s){lv.forEach((l,i)=>s.P[i].level=l);if(own)s.P[5].tag.redraw(own);const after=mode=='light'||mode=='plan';s.calm(after?1:0);s.S.lampTo={build:.42,rush:.2,after:.32,light:1.25}[mode]??1;if(after)s.S.chanTo=lv.map(l=>l?1:0)}
let rw=0,rh=0;const free={x:0,y:0,w:1,h:1,hw:7.35,hh:4.5},view={x:0,y:0,d:46},E0=innerWidth<620?.64:.52,ang={a:.2,e:E0,ta:.2,te:E0,z:1,tz:1},tgt=new T.Vector3(0,.95,-.35),v3=new T.Vector3();
// index.html has the one place that works out where the shop goes, so the still picture and the live one line up.
function layout(){Object.assign(free,window.nkFree());W=stage.clientWidth;H=stage.clientHeight;
 if(ren){const a=Math.round(W*q),b=Math.round(H*q);if(a!=rw||b!=rh){rw=a;rh=b;ren.setPixelRatio(1);ren.setSize(a,b,false);post.size(a,b)}}}
function aim(dt,t){
 const tan=Math.tan(cam.fov*Math.PI/360);const d=Math.max(H*free.hw/(free.w*tan),H*free.hh/(free.h*tan))*ang.z;
 const tx=W/2-(free.x+free.w/2),ty=H/2-(free.y+free.h/2),k=dt?Math.min(1,dt*4):1;view.x+=(tx-view.x)*k;view.y+=(ty-view.y)*k;view.d+=(d-view.d)*k;ang.z+=((free.w<620?1:ang.tz)-ang.z)*Math.min(1,dt*1.6||1);
 ang.a+=(ang.ta-ang.a)*Math.min(1,dt*6||1);ang.e+=(ang.te-ang.e)*Math.min(1,dt*6||1);const a=ang.a+(still.matches?0:Math.sin(t*.16)*.07),e=ang.e+(still.matches?0:Math.sin(t*.11+1)*.018);
 cam.position.set(tgt.x+Math.sin(a)*Math.cos(e)*view.d,tgt.y+Math.sin(e)*view.d,tgt.z+Math.cos(a)*Math.cos(e)*view.d);cam.lookAt(tgt);cam.aspect=W/H;cam.near=Math.max(2,view.d-16);cam.far=view.d+70;cam.setViewOffset(W,H,view.x,view.y,W,H);cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
 post?.uFo.value.set(view.d-.7,2.5,.15);}
const proj=(v)=>{v3.copy(v).project(cam);return[(v3.x*.5+.5)*W,(-v3.y*.5+.5)*H]};

// ---------- building the problem ----------
const cards=$('#cards'),ownBtn=$('#p5');
function paint(){ISSUES.forEach((x,i)=>{const b=$('#p'+i);b.dataset.l=lv[i];b.querySelector('span').textContent=lvn(i,lv[i]);b.setAttribute('aria-label',`${i==5?own:x.n}: ${lvn(i,lv[i])}. Tap to change`);if(S)S.P[i].level=lv[i]});ownBtn.querySelector('b').textContent=own;ownBtn.hidden=!own;$('#own').hidden=!!own;const any=lv.some(Boolean);$('#go').disabled=!any;$('#go').textContent=any?'Open the shop':'Choose at least one'}
const bump=i=>{lv[i]=(lv[i]+1)%4;if(i==5&&!lv[5])own='';paint();setTimeout(layout)};
cards.onclick=e=>{const b=e.target.closest('.card');if(b)bump(+b.id[1])};ownBtn.onclick=()=>bump(5);
$('#own').onsubmit=e=>{e.preventDefault();const s=$('#ownIn').value.trim().slice(0,40);if(!s)return $('#ownIn').focus();own=s;$('#ownIn').value='';lv[5]=1;S?.P[5].tag.redraw(own);paint();setTimeout(layout);ownBtn.focus()};

// ---------- the rush ----------
let tk=[],clock=0,next=0,LEN=20,auto=false,lines=[0,0,0,0,0,0];
const right=new T.Vector3(),up=new T.Vector3();
function spawn(){const bag=[];lv.forEach((l,i)=>{for(let k=0;k<l;k++)bag.push(i)});const i=bag[Math.random()*bag.length|0];if(i==null||tk.length>13)return;
 const base=new T.Vector3();S?S.top(i,base):base.set(PLOTS[i][0],2,PLOTS[i][1]);right.setFromMatrixColumn(cam.matrixWorld,0);up.setFromMatrixColumn(cam.matrixWorld,1);const upx=free.h/9;let best=null,bd=-1;
 for(let n=0;n<14;n++){const c=base.clone().addScaledVector(right,(Math.random()-.5)*(n<5?2.6:4.6)).addScaledVector(up,(Math.random()-.35)*(n<5?1.7:3.4));const[x,y]=proj(c);if(x<free.x+34||x>W-34||y<free.y+40||y>free.y+free.h-36)continue;let m=999;tk.forEach(o=>m=Math.min(m,Math.hypot(o.x-x,o.y-y)));if(m>bd){bd=m;best=c}if(m>60)break}
 if(!best||bd<30)return;const b=document.createElement('button');b.type='button';b.className='tok';b.innerHTML=icon(ISSUES[i].i);b.setAttribute('aria-label',`Handle ${ISSUES[i].one}`);toks.append(b);const u=clock/LEN,o={i,b,c:best,t:0,life:auto?9:3-.95*u,x:0,y:0,done:false};[o.x,o.y]=proj(best);tk.push(o);
 if(auto){b.tabIndex=-1;if(S)S.spark(best,()=>hit(o));else setTimeout(()=>hit(o),500)}else b.onpointerdown=e=>{e.preventDefault();hit(o)},b.onclick=()=>hit(o)}
function hit(o){if(o.done)return;o.done=true;ran[auto?'a':'h']++;o.b.classList.add('ok');o.b.disabled=true;setTimeout(()=>o.b.remove(),320);tk=tk.filter(x=>x!==o);hud()}
function lose(o){o.done=true;ran.m++;o.b.classList.add('no');o.b.disabled=true;setTimeout(()=>o.b.remove(),420);tk=tk.filter(x=>x!==o);S?.boat();const m=ISSUES[o.i].miss;$('#toast').textContent=m[lines[o.i]++%m.length];$('#toast').classList.add('on');hud()}
const hud=()=>{$('#nH').textContent=auto?ran.a:ran.h;$('#nM').textContent=auto?0:ran.m};
function clear(){tk.forEach(o=>o.b.remove());tk=[];$('#toast').classList.remove('on')}
function go(m){mode=m;stage.dataset.mode=m;for(const id of['build','rush','after','plan','made'])$('#'+id).hidden=id!==(m=='light'?'rush':m);$('#panel').scrollTop=0;setTimeout(layout);requestAnimationFrame(layout)}
function start(){ran={h:0,m:0,a:0};clock=0;next=.5;auto=false;clear();$('#hint').textContent=matchMedia('(hover:hover) and (pointer:fine)').matches?'Click each one before its ring runs out, or press Space for the most urgent.':'Tap each one before its ring runs out.';$('#hL').textContent='Handled';$('#mL').textContent='Floated away';hud();ang.tz=.93;if(S){S.S.lampTo=.2;S.calm(0);S.S.chanTo.fill(0)}LEN=20;go('rush');$('#skip').focus({preventScroll:true})}
function end(){clear();ang.tz=1;const{h,m}=ran;$('#aH').textContent=m==0?(h?`You handled all ${h}. Well done.`:'Here is another way to do it.'):`You handled ${h}. ${m} floated away.`;
 $('#aP').textContent=m==0?(h?'That was 20 seconds. A full day is harder, with customers in front of you.':'The same problems, with some help.'):'Each paper boat is one that got away. It was only 20 seconds, and a real day asks much more of you.';if(S)S.S.lampTo=.32;go('after');$('#lit').focus({preventScroll:true})}
function light(){auto=true;ran.a=0;clock=0;next=1.1;LEN=8;clear();$('#hint').textContent='The same problems, with some help.';$('#hL').textContent='Handled for you';$('#mL').textContent='Floated away';hud();ang.tz=.96;if(S){S.S.lampTo=1.25;S.calm(1);S.S.chanTo=lv.map(l=>l?1:0)}go('light')}
function links(){const t=$('#copy').dataset.t,e=encodeURIComponent,d=new Date();d.setDate(d.getDate()+2);while(d.getDay()%6==0)d.setDate(d.getDate()+1);const ymd=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
 const mail=`mailto:${MAIL}?subject=${e('What takes up my day')}&body=${e((t?t+'\n\n':'')+'My business: ')}`;document.querySelectorAll('.mailto').forEach(a=>a.href=mail);
 $('#invite').href=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${e('NoorKanz session')}&dates=${ymd}T100000/${ymd}T110000&ctz=America/Chicago&add=${e(MAIL)}&details=${e(t||'')}`}
function plan(){clear();ang.tz=1;const on=lv.map((l,i)=>({l,i})).filter(x=>x.l).sort((a,b)=>b.l-a.l),n=i=>i==5?own:ISSUES[i].n,f=on[0];$('#fN').textContent=n(f.i);$('#fT').textContent=ISSUES[f.i].fix;$('#more').replaceChildren(...on.slice(1).map(x=>{const li=document.createElement('li'),b=document.createElement('b');b.textContent=n(x.i);li.append(b,' '+ISSUES[x.i].fix);return li}));$('#moreH').hidden=on.length<2;
 $('#copy').dataset.t=`What takes up my day\n${on.map(x=>`- ${n(x.i)}: ${lvn(x.i,x.l)}`).join('\n')}\nStart with: ${n(f.i)}. ${ISSUES[f.i].fix}`;$('#copy').textContent='Copy my build';links();if(S)S.S.lampTo=1;go('plan');$('#book').focus({preventScroll:true})}
$('#go').onclick=start;$('#skip').onclick=()=>auto?plan():end();$('#lit').onclick=light;$('#again').onclick=()=>{if(S){S.calm(0);S.S.lampTo=.42;S.S.chanTo.fill(0)}go('build')};
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(b.dataset.t);b.textContent='Copied'}catch{const a=document.createElement('textarea');a.value=b.dataset.t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();b.textContent=ok?'Copied':'Copying is blocked here'}};
addEventListener('keydown',e=>{if(mode!='rush'||auto||e.code!='Space'||e.repeat)return;e.preventDefault();const o=tk.slice().sort((a,b)=>(a.life-a.t)-(b.life-b.t))[0];if(o)hit(o)});

// ---------- how it's made ----------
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
paint();links();setLayer(10);layout();aim(0,0);requestAnimationFrame(tick);raise();
if(__TEST__)window.__shop={ang,view,free,cam,F,to,lv,paint,setLayer,go,plan,light,start,end,get S(){return S},get mode(){return mode},get tk(){return tk},get ran(){return ran},q(x){q=x;lock=true;layout()},ff(x){clock+=x}};
