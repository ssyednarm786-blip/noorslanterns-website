import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {rough,plain,glow,rng,f2,mesh,inst,arch,canvasTex,F,uT} from './kit.js';
import {water,steam,G} from './post.js';
export const MOSS=32600;
const FONT="'Reem Kufi',sans-serif";
export const PLOTS=[[-5.05,-1.55],[-2.75,1.2],[2.75,1.2],[5.0,-1.45],[0,1.66],[5.05,1.45]];
export function build(r,lite){
 const R=rng(11),scene=new T.Scene(),fx=new T.Scene(),box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n);
 // studio: a big softbox and a warm bounce, only seen in reflections
 {const e=new T.Scene();e.background=new T.Color('#0a0d22');const add=(w,h,c,k,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};add(7,5,'#dfe8ff',7,-6,8,5);add(3,2,'#ffb45c',3,6,2,-6);add(12,1,'#5670c8',1.2,0,1.5,-9);const p=new T.PMREMGenerator(r);scene.environment=p.fromScene(e,.03).texture;scene.environmentIntensity=.42;}
 const M={
  tile:rough('#6f7488','#8d8a92','#4d6a70',{bump:1.15,oil:1}),
  wall:rough('#77727f','#94897f','#566069',{bump:1.5,oil:.25,block:[.62,.31,.05]}),
  cliff:rough('#4e5166','#6b6672','#3b4d58',{bump:2,oil:.35,freq:1.8,block:[.95,.42,.07]}),
  rock:rough('#4c5a62','#6d6f78','#39474f',{bump:1.6,oil:.5,freq:2.4}),
  slate:rough('#363c4e','#4d5364','#2d4a4b',{bump:.8,oil:.7,rough:.7}),
  wood:rough('#5b3f38','#74503f','#48312f',{bump:.7,oil:.15,freq:5,rough:.78}),
  box:rough('#a87d4e','#bd9160','#8d6640',{bump:.25,oil:0,freq:6,rough:.9}),
  brass:rough('#b98d44','#c79d55','#96702f',{bump:.18,oil:.6,rough:.42,metal:.85,freq:4}),
  teal:plain('#1d6a72',.35,.1),paper:plain('#e9e4f2',.85),ink:plain('#1b1f4a',.6),dark:plain('#15172f',.7)
 };
 // table under the model
 {const t=mesh(new T.CircleGeometry(60,48),plain('#1c1f3e',.66),0,-1.63,0,scene,{r:[-Math.PI/2,0,0],cast:false});t.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=position.xy;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vR;').replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.0085,.0105,.030),smoothstep(6.,24.,length(vR)));')}}
 scene.background=new T.Color().setRGB(.0085,.0105,.030);
 // ground
 mesh(box(13,1.5,7.5),M.cliff,0,-.84,-1.25,scene);mesh(box(13,.42,2.25),M.cliff,0,-1.4,3.6,scene);
 const bed=[];for(let i=0;i<120;i++){const s=.08+R()*R()*.3;bed.push([-6.3+R()*12.6,-1.18+s*.2,2.65+R()*1.95,[R()*3,R()*3,R()*3],[s,s*.7,s]])}
 inst(new T.IcosahedronGeometry(1,2),M.rock,bed,scene);
 const wmin=new T.Vector3(-6.48,-1.19,2.51),wmax=new T.Vector3(6.48,-.34,4.7);fx.add(water(wmin,wmax));
 // tiles
 const tg=new RB(1,.24,1,2,.05),tiles=[],rects=[];for(let i=0;i<12;i++){const z=-4.69+i*.625;let x=-6.5+R()*.2;while(x<6.5){let w=.5+R()*.55;if(x+w>6.45)w=6.5-x;if(w<.2)break;const y=(R()-.5)*.06;if(!(Math.abs(x+w/2)<2.5&&z<-2.9)){tiles.push([x+w/2,-.03+y,z,[(R()-.5)*.03,0,(R()-.5)*.035],[w-.045,1,.58]]);}rects.push([x,z-.3125,w,.625,.09+y]);x+=w}}
 inst(tg,M.tile,tiles,scene);
 // jetty: its legs bend at the waterline
 const j=new T.Group();j.position.set(4.6,0,0);scene.add(j);for(let i=0;i<8;i++)mesh(new RB(1.15,.07,.2,1,.02),M.wood,(R()-.5)*.05,.1,2.45+i*.225,j,{r:[0,(R()-.5)*.05,0]});
 for(const x of[-.48,.48])for(const z of[3.05,4.05])mesh(cyl(.06,.07,1.75,10),M.wood,x,-.42,z,j);
 for(const [x,z] of[[-5.4,3.7],[-4.9,4.15],[-1.6,4.2]])mesh(cyl(.07,.08,1.2,10),M.wood,x,-.62,z,scene,{r:[.06,0,.08]});
 // the shop
 const shop=new T.Group();shop.position.z=-3.72;scene.add(shop);
 mesh(box(5.2,2.7,2.1),M.wall,0,1.35,0,shop);mesh(box(5.44,.3,2.34),M.cliff,0,.12,0,shop);
 {const s=new T.Shape();s.moveTo(-1.05,0);s.lineTo(1.05,0);s.lineTo(0,1.28);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:5.1,bevelEnabled:false});mesh(g,M.wall,-2.55,2.7,0,shop,{r:[0,Math.PI/2,0]})}
 const sh=[],sl=Math.hypot(1.32,1.34),ang=Math.atan2(1.34,1.32);for(const side of[1,-1])for(let k=0;k<9;k++)for(let i=0;i<22;i++){const t=(k+.5)/9,z=side*(1.32*(1-t)),y=2.66+1.34*t+.05,x=-2.8+(i+(k%2)*.5)*.262+(R()-.5)*.03;if(x>2.86)continue;sh.push([x,y,z,[side*ang-side*.12,(R()-.5)*.07,0],[.245+R()*.02,1,1]])}
 inst(new RB(1,.05,sl/9+.09,1,.015),M.slate,sh,shop);mesh(cyl(.09,.09,5.75,10),M.slate,0,4.1,0,shop,{r:[0,0,Math.PI/2]});
 mesh(box(.62,1.5,.62),M.wall,1.75,4.05,-.35,shop);mesh(new RB(.8,.14,.8,1,.03),M.cliff,1.75,4.82,-.35,shop);
 // lit windows
 const winT=canvasTex(128,192,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ffcf7a');q.addColorStop(.6,'#ff9a35');q.addColorStop(1,'#c65a14');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='rgba(70,22,6,.75)';for(const y of[.5,.74]){g.fillRect(0,h*y,w,4);for(let i=0;i<7;i++){const a=10+((i*37)%17),b=8+((i*53)%9);g.fillRect(6+i*17,h*y-a,b,a)}}});
 const winM=new T.MeshBasicMaterial({map:winT});const offC=new T.Color(.03,.035,.07),onC=new T.Color(3.6,3.1,2.6);
 const uvfix=(g,w,h)=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h);return g};
 const windowAt=(w,h,x,y,z,ry,p)=>{const q=new T.Group();q.position.set(x,y,z);q.rotation.y=ry;p.add(q);mesh(uvfix(new T.ShapeGeometry(arch(w,h),10),w,h),winM,0,0,.05,q,{cast:false,recv:false});
  const o=arch(w+.24,h+.17);o.holes.push(new T.Path(arch(w,h).getPoints(10).reverse()));const f=new T.ExtrudeGeometry(o,{depth:.12,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:10});f.translate(0,-.04,0);mesh(f,M.cliff,0,0,0,q);
  mesh(box(.045,h*.97,.05),M.wood,0,h/2,.08,q);for(const k of[.32,.62])mesh(box(w*.98,.04,.05),M.wood,0,h*k,.08,q);mesh(new RB(w+.4,.1,.26,1,.02),M.cliff,0,-.08,.1,q)};
 windowAt(.92,1.35,-1.65,.75,1.05,0,shop);windowAt(.92,1.35,1.65,.75,1.05,0,shop);windowAt(.8,1.3,2.6,.8,0,Math.PI/2,shop);windowAt(.8,1.3,-2.6,.8,0,-Math.PI/2,shop);windowAt(.46,.7,2.56,2.82,0,Math.PI/2,shop);
 {const d=new T.ExtrudeGeometry(arch(1.02,1.95),{depth:.06,bevelEnabled:false,curveSegments:10});mesh(d,M.teal,0,.24,1.05,shop);const o=arch(1.3,2.14);o.holes.push(new T.Path(arch(1.02,1.95).getPoints(10).reverse()));mesh(new T.ExtrudeGeometry(o,{depth:.16,bevelEnabled:false,curveSegments:10}),M.cliff,0,.24,1.02,shop);
  mesh(uvfix(new T.ShapeGeometry(arch(.6,.85),8),.6,.85),winM,0,1.12,1.13,shop,{cast:false,recv:false});mesh(new T.SphereGeometry(.05,10,8),M.brass,.34,.95,1.15,shop);mesh(new RB(1.7,.14,.5,1,.03),M.cliff,0,.12,1.3,shop)}
 const aw=canvasTex(128,32,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#e9e4f2':'#1d6a72';g.fillRect(i*16,0,16,h)}});const awM=new T.MeshStandardMaterial({map:aw,roughness:.85});for(const x of[-1.65,1.65])mesh(box(1.5,.05,.62),awM,x,2.33,1.3,shop,{r:[.55,0,0]});
 const signT=canvasTex(512,128,(g,w,h)=>{g.fillStyle='#1b1f4a';g.fillRect(0,0,w,h);g.strokeStyle='#c9a35c';g.lineWidth=8;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#f4d9a0';g.font=`600 74px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('Your shop',w/2,h/2+4)});
 mesh(box(2,.5,.08),[M.wood,M.wood,M.wood,M.wood,new T.MeshStandardMaterial({map:signT,roughness:.5,emissive:'#fff',emissiveMap:signT,emissiveIntensity:.6}),M.wood],-1.62,3.3,1.12,shop);for(const x of[-2.4,-.84])mesh(box(.06,.75,.06),M.wood,x,2.95,1.04,shop);
 // garden walls and pots
 for(const s of[-1,1]){mesh(box(3.6,.95,.34),M.wall,s*4.62,.5,-4.62,scene);mesh(box(3.7,.12,.46),M.cliff,s*4.62,1.02,-4.62,scene)}
 const pots=[[-1.0,-2.25],[1.0,-2.25],[-5.9,-3.7],[5.9,-3.7]];for(const [x,z] of pots)mesh(cyl(.27,.2,.42,16),M.brass,x,.28,z,scene);
 // street lamp
 const lamp=new T.Group();lamp.position.set(0,.06,-.15);scene.add(lamp);
 mesh(cyl(.82,.9,.2,8),M.cliff,0,.1,0,lamp);mesh(cyl(.52,.6,.24,8),M.tile,0,.3,0,lamp);mesh(cyl(.075,.12,2.1,12),M.brass,0,1.4,0,lamp);mesh(new T.TorusGeometry(.13,.045,8,18),M.brass,0,1.2,0,lamp,{r:[Math.PI/2,0,0]});
 const L=new T.Group();L.position.y=2.4;lamp.add(L);mesh(cyl(.34,.2,.16,6),M.brass,0,.05,0,L);const glass=glow(1,1,1);mesh(cyl(.46,.3,.78,6),glass,0,.52,0,L,{cast:false,recv:false});
 for(let i=0;i<6;i++){const a=i*Math.PI/3+0;const b=mesh(cyl(.024,.024,.82,6),M.brass,Math.sin(a)*.385,.52,Math.cos(a)*.385,L);b.rotation.set(Math.cos(a)*.2,0,-Math.sin(a)*.2)}
 mesh(cyl(.52,.5,.07,6),M.brass,0,.94,0,L);mesh(new T.LatheGeometry([[.5,0],[.46,.14],[.3,.3],[.12,.42],[.07,.55],[0,.6]].map(p=>new T.Vector2(...p)),18),M.brass,0,.96,0,L);mesh(new T.TorusGeometry(.085,.022,8,16),M.brass,0,1.62,0,L);
 const lampPos=new T.Vector3(0,2.98,-.15);G.uLamp.value.copy(lampPos);
 // string lights
 const bulbs=[];const wires=[];for(const [a,b] of[[[-2.6,2.62,-2.6],[-6.1,2.3,-.2]],[[2.6,2.62,-2.6],[6.1,2.3,-.2]]]){const c=new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>{const t=i/8;return new T.Vector3(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*.5,a[2]+(b[2]-a[2])*t)}));wires.push(new T.TubeGeometry(c,24,.012,4));for(let i=1;i<10;i++){const p=c.getPoint(i/10);bulbs.push([p.x,p.y-.07,p.z])}mesh(cyl(.05,.07,2.4,8),M.wood,b[0],1.15,b[2],scene)}
 mesh(mergeGeometries(wires),M.dark,0,0,0,scene);const bulbM=glow(5,2.7,.9);inst(new T.SphereGeometry(.052,10,8),bulbM,bulbs,scene,{cast:false,recv:false});
 // moss: 32,600 clumps
 const mg=lite?new T.OctahedronGeometry(1.12,0):new T.IcosahedronGeometry(1,0);{const p=mg.attributes.position,c=[];for(let i=0;i<p.count;i++){const y=p.getY(i);p.setY(i,y*.72+.25);const k=.35+.65*(y+1)/2;c.push(k,k,k)}mg.setAttribute('color',new T.Float32BufferAttribute(c,3));mg.computeVertexNormals()}
 const moss=new T.InstancedMesh(mg,new T.MeshLambertMaterial({vertexColors:true}),MOSS);moss.instanceColor=new T.InstancedBufferAttribute(new Float32Array(MOSS*3),3);moss.receiveShadow=true;moss.frustumCulled=false;scene.add(moss);
 // Each clump goes to a random place in the list, so "How it's made" grows moss everywhere at once
 const at=new Uint16Array(MOSS).map((_,i)=>i);for(let i=MOSS-1;i>0;i--){const j=R()*(i+1)|0,t=at[i];at[i]=at[j];at[j]=t}
 let n=0;const d=new T.Object3D(),gc=new T.Color(),put=(x,y,z,s)=>{if(n>=MOSS)return;const i=at[n++],k=R();d.position.set(x,y,z);d.rotation.set(R()*.5,R()*6.3,R()*.5);d.scale.set(s*(.8+R()*.5),s*(.7+R()*.6),s*(.8+R()*.5));d.updateMatrix();d.matrix.toArray(moss.instanceMatrix.array,i*16);gc.setHSL(.235+R()*.1,.3+R()*.24,.10+k*k*.17).toArray(moss.instanceColor.array,i*3)};
 const shopClear=(x,z)=>Math.abs(x)<2.72&&z<-2.6;
 for(const [x,z,rad] of[[-1.0,-2.25,.36],[1.0,-2.25,.36],[-5.9,-3.7,.42],[5.9,-3.7,.42]])for(let i=0;i<900;i++){const u=R()*2-1,a=R()*6.283,q=Math.sqrt(1-u*u);put(x+q*Math.cos(a)*rad,.74+rad*.3+u*rad*1.15,z+q*Math.sin(a)*rad,.03+R()*.03)}
 let guard=0;while(n<MOSS&&guard++<4e6){const k=R();
  if(k<.62){const t=rects[R()*rects.length|0],e=R()*4|0,a=R();let x=t[0],z=t[1];if(e<2){x+=e?t[2]:0;z+=a*t[3]}else{x+=a*t[2];z+=e==3?t[3]:0}if(shopClear(x,z))continue;const d=f2(x*.85+3,z*.85+9),edge=Math.max(0,1-(2.5-z)/1.1)*.35+Math.max(0,Math.abs(x)-5.2)*.25;const m=d+edge;if(R()>Math.pow(Math.max(0,m-.3)*1.9,2))continue;const sp=.02+Math.max(0,m-.5)*.4;put(x+(R()-.5)*sp*2,.015+R()*.06+(sp>.07?.06:0),z+(R()-.5)*sp*2,.022+R()*R()*.062*(.6+m))}
  else if(k<.76){const x=-6.5+R()*13;const m=f2(x*1.1,4);if(R()>m*1.25-.2)continue;const y=.04-Math.pow(R(),1.8)*.5*m;put(x,y,2.51+R()*.05,.024+R()*R()*.062)}
  else if(k<.84){const s=R()<.5?-1:1,z=-5+R()*7.5;if(R()>f2(z*1.1,s*7)*1.2-.15)continue;put(s*(6.5+R()*.04),.06-Math.pow(R(),1.7)*.7,z,.024+R()*R()*.062)}
  else if(k<.93){const s=R();let x,z;if(s<.7){x=-2.74+R()*5.48;z=-2.52+R()*R()*.35;if(Math.abs(x)<.9)continue}else{x=(R()<.5?-1:1)*(2.74+R()*R()*.3);z=-4.7+R()*2.1}put(x,.08+R()*R()*.35,z,.03+R()*.05)}
  else{const x=-2.75+R()*5.5,t=R()*R()*.75;if(R()>f2(x*1.4+20,t*3)*1.5-.35)continue;put(x,2.74+1.34*t,-3.72+1.32*(1-t)+.03,.025+R()*.045)}}
 // plot discs and light channels
 const plots=PLOTS.map(([x,z],i)=>{const g=new T.Group();g.position.set(x,.1,z);scene.add(g);const big=i<4,rr=i==4?.78:.62;mesh(cyl(big?.98:rr,big?1.04:rr+.04,.12,40),M.tile,0,.04,0,g);const ring=new T.MeshStandardMaterial({color:'#b98d44',metalness:.8,roughness:.35,emissive:'#f4a23a',emissiveIntensity:0});mesh(new T.TorusGeometry(big?.86:rr-.1,.035,8,48),ring,0,.1,0,g,{r:[Math.PI/2,0,0]});return{g,ring}});
 const chan=PLOTS.map(([x,z],i)=>{const a=i==5?new T.Vector2(...PLOTS[2]):new T.Vector2(0,-.15),b=new T.Vector2(x,z),d=b.clone().sub(a),len=d.length(),r0=i==5?.98:.88,r1=i<4?.98:i==4?.78:.62,l=len-r0-r1;d.normalize();const m=new T.ShaderMaterial({uniforms:{p:{value:0},uT},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float p,uT;void main(){float on=smoothstep(p,p-.06,u.x)*step(.001,p);float e=smoothstep(.0,.18,u.y)*smoothstep(1.,.82,u.y);float f=.75+.35*sin(u.x*16.-uT*7.);vec3 c=mix(vec3(.05,.035,.018),vec3(.02,.03,.04),e);c=mix(c,vec3(5.2,2.7,.75)*f*e+vec3(.4,.25,.08)*(1.-e),on);gl_FragColor=vec4(c,1.);}'});
  const g=new T.PlaneGeometry(Math.max(.2,l),.17);const q=new T.Mesh(g,m);const mid=a.clone().addScaledVector(d,r0+l/2);q.position.set(mid.x,.185,mid.y);q.rotation.set(-Math.PI/2,0,Math.atan2(-d.y,d.x));scene.add(q);mesh(box(Math.max(.2,l),.1,.2),M.brass,mid.x,.13,mid.y,scene,{r:[0,Math.atan2(-d.y,d.x),0]});return m});
 // lights
 const key=new T.DirectionalLight('#d5e0ff',2.5);key.position.set(-8,12,6.7);key.castShadow=true;key.shadow.mapSize.set(lite?1024:2048,lite?1024:2048);Object.assign(key.shadow.camera,{left:-9.5,right:9.5,top:8,bottom:-8,near:2,far:30});key.shadow.bias=-.0012;key.shadow.normalBias=.03;key.shadow.autoUpdate=false;key.shadow.needsUpdate=true;scene.add(key);
 const flat=new T.HemisphereLight('#b9c4f5','#4a4260',.5);scene.add(flat);
 const pl=(c,i,d,x,y,z)=>{const p=new T.PointLight(c,i,d,2);p.position.set(x,y,z);scene.add(p);return p};
 const wins=[pl('#ff9d45',9,6,-1.65,1.25,-2.05),pl('#ff9d45',9,6,1.65,1.25,-2.05),pl('#ff9d45',7,5,3.4,1.4,-3.7)],lampL=pl('#ffb055',20,14,0,2.9,-.15);
 // steam
 const steams=[steam(new T.Vector3(.75,4.85,-5.1),new T.Vector3(2.75,8.1,-3.0),{warm:[1.75,4.6,-3.2,.5],steps:lite?12:20,scale:1.7,speed:.7,wind:.3,amt:1.15}),steam(new T.Vector3(-2.9,.05,-1.9),new T.Vector3(-1.3,2.5,-.3),{warm:[-1.65,1.2,-2.2,1.3],steps:lite?12:20,scale:2.6,speed:.6,wind:-.2,amt:.95})];steams.forEach(s=>fx.add(s));
 mesh(cyl(.3,.32,.05,20),M.dark,-2.1,.1,-1.1,scene);for(let i=-2;i<3;i++)mesh(box(.045,.05,.52),M.brass,-2.1+i*.1,.125,-1.1,scene);

 // ---------- the problems ----------
 const P=[];const col=['#1d6a72','#c9a35c','#7b3f61','#e9e4f2','#b4583a','#3f4f9a','#5e8a6a'];
 const piece=i=>{const g=new T.Group();plots[i].g.add(g);g.position.y=.1;const lv=[0,1,2].map(()=>{const q=new T.Group();g.add(q);return q});const p={g,lv,s:[0,0,0],v:[0,0,0],level:0,calm:0,top:1.8,upd(){}};P.push(p);return p};
 const paneM=glow(1.7,1.15,.55);
 {// 0 missed calls
  const p=piece(0);const kiosk=(q,k)=>{const o=new T.Group();o.scale.setScalar(k);q.add(o);mesh(new RB(.92,.16,.92,2,.03),M.teal,0,.08,0,o);mesh(box(.66,1.2,.66),paneM,0,.76,0,o,{cast:true,recv:false});for(const x of[-.38,.38])for(const z of[-.38,.38])mesh(box(.12,1.3,.12),M.teal,x,.78,z,o);for(const y of[.42,.76,1.1]){for(const s of[-1,1]){mesh(box(.7,.04,.05),M.teal,0,y,s*.36,o);mesh(box(.05,.04,.7),M.teal,s*.36,y,0,o)}}mesh(new RB(.94,.2,.94,2,.04),M.teal,0,1.46,0,o);mesh(new T.SphereGeometry(.42,20,10,0,6.3,0,1.57),M.teal,0,1.54,0,o,{s:[1,.5,1]});
   const h=new T.Group();h.position.y=1.98;o.add(h);mesh(new T.TorusGeometry(.4,.085,10,26,Math.PI),M.brass,0,-.12,0,h);for(const s of[-1,1])mesh(cyl(.15,.19,.2,18),M.brass,s*.4,-.16,0,h);return h};
  const hs=[kiosk(p.lv[0],1)];p.lv[1].position.set(-.78,0,.42);hs.push(kiosk(p.lv[1],.62));p.lv[2].position.set(.78,0,.5);hs.push(kiosk(p.lv[2],.72));p.top=2.5;
  p.upd=(t,q)=>hs.forEach((h,i)=>{const b=Math.max(0,Math.sin(t*2.1+i*1.7)),a=(1-p.calm)*q*(b>.25?1:.0);h.rotation.z=Math.sin(t*46+i)*.13*a;h.position.y=1.98+Math.abs(Math.sin(t*23))*.05*a})}
 {// 1 appointments
  const p=piece(1);const face=canvasTex(128,128,(g,w)=>{g.fillStyle='#f3eedd';g.fillRect(0,0,w,w);g.translate(64,64);g.strokeStyle='#1b1f4a';for(let i=0;i<12;i++){g.lineWidth=i%3?4:8;g.beginPath();g.moveTo(0,-54);g.lineTo(0,i%3?-46:-42);g.stroke();g.rotate(Math.PI/6)}g.setTransform(1,0,0,1,0,0)});const fm=new T.MeshStandardMaterial({map:face,emissive:'#ffd9a0',emissiveMap:face,emissiveIntensity:.55,roughness:.5});
  const head=new T.Group();p.g.add(head);p.head=head;for(let i=0;i<3;i++){mesh(box(.86,.72,.86),M.wall,0,.36,0,p.lv[i]);mesh(new RB(1,.12,1,1,.03),M.cliff,0,.72,0,p.lv[i]);p.lv[i].position.y=i*.76}
  mesh(new RB(.98,.98,.98,2,.05),M.wood,0,.5,0,head);const hands=[];for(const [ry,x,z] of[[0,0,.5],[Math.PI/2,.5,0],[-Math.PI/2,-.5,0]]){const q=new T.Group();q.position.set(x,.5,z);q.rotation.y=ry;head.add(q);mesh(new T.CircleGeometry(.4,32),fm,0,0,.012,q,{cast:false});mesh(new T.TorusGeometry(.41,.04,8,36),M.brass,0,0,.01,q);const a=box(.045,.33,.02);a.translate(0,.13,0);const b=box(.06,.23,.02);b.translate(0,.08,0);hands.push([mesh(a,M.ink,0,0,.04,q),mesh(b,M.ink,0,0,.05,q)])}
  mesh(new T.ConeGeometry(.82,.78,4),M.slate,0,1.36,0,head,{r:[0,Math.PI/4,0]});mesh(new T.SphereGeometry(.07,10,8),M.brass,0,1.79,0,head);
  const leaves=Array.from({length:9},(_,i)=>mesh(box(.27,.3,.012),i%3?M.paper:plain('#c9695a',.8),0,0,0,p.g));let ph=0,last=0;
  p.upd=(t,q)=>{const dt=Math.min(.1,t-last);last=t;ph+=dt*(p.calm>.5?.25:1.4+p.level*2.6);const n=p.s[0]+p.s[1]+p.s[2];head.position.y=Math.max(0,n)*.76;head.scale.setScalar(Math.max(.001,Math.min(1,p.s[0])));p.top=Math.max(1,n)*.76+1.9;hands.forEach(h=>{h[0].rotation.z=-ph*1.6;h[1].rotation.z=-ph*.3});leaves.forEach((l,i)=>{const on=i<p.level*3&&p.calm<.5?1:0;l.scale.setScalar(T.MathUtils.lerp(l.scale.x,Math.max(on,.001),.1));const a=t*(.7+i*.05)*q+i*.7,rr=.95+.18*Math.sin(i*4+t*q);l.position.set(Math.cos(a)*rr,.7+((i*.37+t*.13*q)%1)*(1.2+p.level*.5),Math.sin(a)*rr);l.rotation.set(t*1.3*q+i,a,i)})}}
 {// 2 new clients waiting
  const p=piece(2);const body=new T.LatheGeometry([[0,0],[.15,0],[.155,.05],[.1,.26],[.075,.36],[0,.38]].map(a=>new T.Vector2(...a)),16),hd=new T.SphereGeometry(.1,16,12);const st=p.lv[0];mesh(new RB(1.15,.62,.5,1,.03),M.wood,0,.31,-.45,st);mesh(new RB(1.3,.08,.64,1,.02),M.brass,0,.65,-.45,st);for(const x of[-.56,.56])mesh(cyl(.03,.03,.95,8),M.brass,x,1.1,-.62,st);mesh(box(1.4,.05,.78),awM,0,1.58,-.4,st,{r:[.28,0,0]});mesh(new T.SphereGeometry(.09,16,8,0,6.3,0,1.57),M.brass,.3,.69,-.35,st);
  const spots=[[0,.02],[.3,.2],[-.28,.24],[.02,.5],[.36,.55],[-.36,.58],[.66,.3],[-.66,.36],[.2,.82],[-.16,.86],[.6,.78],[-.56,.82]];const men=spots.map((s,i)=>{const q=new T.Group();q.position.set(s[0],0,s[1]);p.lv[i<3?0:i<7?1:2].add(q);const m=plain(col[i%7],.55);const k=.95+((i*37)%10)/30;q.scale.setScalar(k);mesh(body,m,0,0,0,q);mesh(hd,plain(['#c98f63','#8a5a3c','#e0b48c','#6e452f'][i%4],.6),0,.45,0,q);return q});p.top=1.9;
  p.upd=(t,q)=>men.forEach((m,i)=>{const a=(1-p.calm)*q;m.position.y=Math.max(0,Math.sin(t*(4+i%3)+i*2))*.1*a;m.rotation.z=Math.sin(t*2+i)*.1*a;const k=p.calm*Math.min(1,i<9?1:1);m.scale.setScalar((.95+((i*37)%10)/30)*(i>2?1-k*.999:1))})}
 {// 3 extra help
  const p=piece(3);const d=p.lv[0];mesh(new RB(1.5,.09,.8,1,.02),M.wood,0,.56,.1,d);for(const x of[-.66,.66])for(const z of[-.2,.4])mesh(box(.09,.55,.09),M.wood,x,.28,z,d);
  const bx=(q,x,y,z,w,h,e,ry)=>{const m=mesh(new RB(w,h,e,1,.02),M.box,x,y+h/2,z,q,{r:[0,ry,0]});mesh(box(w*.18,h+.012,e+.012),M.paper,0,0,0,m,{cast:false});return m};const tw=[];
  tw.push(bx(p.lv[0],-.38,.6,.05,.5,.34,.44,.1),bx(p.lv[0],-.34,.94,.08,.4,.28,.36,-.25));tw.push(bx(p.lv[1],-.4,1.22,.05,.46,.36,.4,.3),bx(p.lv[1],-.36,1.58,.06,.34,.26,.32,-.1),bx(p.lv[1],.66,0,.82,.5,.42,.44,.4));
  tw.push(bx(p.lv[2],-.38,1.84,.04,.42,.32,.38,.5),bx(p.lv[2],-.33,2.16,.06,.3,.24,.3,-.3),bx(p.lv[2],-.72,0,.8,.56,.46,.5,-.2),bx(p.lv[2],-.68,.46,.78,.42,.34,.4,.25),bx(p.lv[2],.68,.42,.8,.38,.3,.36,-.3));
  const kt=new T.Group();kt.position.set(.38,.6,.16);d.add(kt);mesh(new T.SphereGeometry(.2,20,14),M.brass,0,.17,0,kt,{s:[1,.85,1]});mesh(new T.ConeGeometry(.05,.24,10),M.brass,.22,.2,0,kt,{r:[0,0,-.9]});mesh(new T.TorusGeometry(.13,.022,8,18,Math.PI),M.brass,0,.31,0,kt);
  const w=plots[3].g.position,ks=steam(new T.Vector3(w.x-.05,1.05,w.z-.3),new T.Vector3(w.x+.95,2.7,w.z+.7),{warm:[w.x-1.2,1.6,w.z-1,.8],steps:lite?12:20,scale:3.6,speed:.7,wind:-.15,amt:1.1});fx.add(ks);p.ks=ks;
  p.upd=(t,q)=>{ks.visible=p.s[0]>.6;const a=(1-p.calm)*q*.02*p.level;tw.forEach((b,i)=>{b.rotation.z=Math.sin(t*(3+i*.2)+i*.35)*a*(1+b.position.y*.6);b.position.x+=(0)});p.lv[1].scale.multiplyScalar(1-p.calm*.999);p.lv[2].scale.multiplyScalar(1-p.calm*.999);p.top=1.3+p.level*.62*(1-p.calm)}}
 {// 4 building a game
  const p=piece(4);const scr=canvasTex(128,112,(g,w,h)=>{g.fillStyle='#0d1238';g.fillRect(0,0,w,h);g.fillStyle='#1d6a72';for(const [x,y,a] of[[0,92,128],[8,64,40],[66,52,44],[90,76,30]])g.fillRect(x,y,a,9);g.fillStyle='#f4b84a';for(const [x,y] of[[22,50],[80,38],[104,62],[60,80]]){g.fillRect(x,y,8,8)}g.fillStyle='#ff8a63';g.fillRect(36,76,12,16);g.fillStyle='#ffe9b8';g.fillRect(38,79,8,7);g.fillStyle='#e9e4f2';g.fillRect(8,8,46,5);g.fillRect(96,8,24,5)});const sm=new T.MeshBasicMaterial({map:scr});
  const cab=(q,k,x,z,ry,mt)=>{const o=new T.Group();o.position.set(x,0,z);o.rotation.y=ry;o.scale.setScalar(k);q.add(o);const f=new T.Shape();[[-.36,0],[.34,0],[.34,.62],[.46,.7],[.2,.84],[.1,1.3],[.3,1.36],[.3,1.62],[-.36,1.62]].forEach((a,i)=>i?f.lineTo(...a):f.moveTo(...a));f.closePath();const g=new T.ExtrudeGeometry(f,{depth:.72,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1});g.translate(0,0,-.36);g.rotateY(-Math.PI/2);mesh(g,mt,0,0,0,o);const a=mesh(new T.PlaneGeometry(.58,.46),sm,0,1.07,.185,o,{r:[-.22,0,0],cast:false,recv:false});mesh(box(.62,.17,.02),glow(3.2,1.7,.5),0,1.49,.325,o,{cast:false,recv:false});mesh(cyl(.02,.02,.16,8),M.dark,-.17,.84,.36,o);mesh(new T.SphereGeometry(.05,12,10),plain('#d8512f',.35),-.17,.93,.36,o);for(const [bx,c] of[[.06,'#f4b84a'],[.2,'#e9e4f2']])mesh(cyl(.04,.04,.04,12),plain(c,.4),bx,.79,.36,o);mesh(box(.3,.26,.02),M.brass,0,.3,.36,o);return o};
  const c0=cab(p.lv[0],1,0,-.12,.12,M.teal),c1=cab(p.lv[1],.66,-.62,.16,.4,plain('#7b3f61',.4)),cu=[[.52,.13,.34,.26],[.62,.12,.02,.24],[.55,.37,.2,.22],[.3,.1,.52,.2]].map((a,i)=>mesh(new RB(a[3],a[3],a[3],1,.02),plain(['#f4b84a','#1d6a72','#b4583a','#e9e4f2'][i],.5),a[0],a[1],a[2],p.lv[2],{r:[0,i*.5,0]}));
  p.upd=(t,q)=>{const k=(.72+.28*(1-p.calm)*(Math.sin(t*11)>.75?-1.2*q:1))*(.35+.65*F[7].value);sm.color.setRGB(2.1*k,2.1*k,2.2*k);p.top=1.9;c0.rotation.z=Math.sin(t*2.3)*.03*(1-p.calm)*q;c1.rotation.z=Math.sin(t*2.7+1)*.04*(1-p.calm)*q;cu.forEach((c,i)=>c.position.y=[.13,.12,.37,.1][i]+Math.max(0,Math.sin(t*3+i*1.4))*.12*(1-p.calm)*q)}}
 {// 5 their own words
  const p=piece(5);const tag=canvasTex(256,128,(g,w,h,s='')=>{g.fillStyle='#e9e4f2';g.fillRect(0,0,w,h);g.fillStyle='#1b1f4a';g.textAlign='center';g.textBaseline='middle';const words=String(s).split(/\s+/),ln=[''];g.font=`600 46px ${FONT}`;for(const x of words){const c=(ln[ln.length-1]+' '+x).trim();if(g.measureText(c).width>w-20&&ln[ln.length-1])ln.push(x);else ln[ln.length-1]=c}const n=Math.min(2,ln.length);for(let i=0;i<n;i++)g.fillText(ln[i],w/2,h/2+(i-(n-1)/2)*46,w-20)});p.tag=tag;
  const cr=(q,k,x,y,z,ry)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(k);q.add(o);mesh(box(.7,.62,.62),M.wood,0,.33,0,o);for(const yy of[.08,.33,.58])mesh(box(.76,.13,.68),M.wood,0,yy,0,o);for(const a of[-.33,.33])for(const b of[-.29,.29])mesh(box(.09,.68,.09),M.brass,a,.34,b,o);return o};const os=[cr(p.lv[0],1,0,0,0,-.12),cr(p.lv[1],.62,.02,.68,0,.4),cr(p.lv[2],.5,-.02,1.1,0,-.4)];
  mesh(box(.62,.31,.02),new T.MeshStandardMaterial({map:tag,roughness:.8}),0,.34,.36,os[0],{r:[-.08,0,.04]});p.upd=(t,q)=>{p.top=1.1+p.level*.4;os.forEach((o,i)=>{const b=Math.max(0,Math.sin(t*3.1+i))**6*(1-p.calm)*q;o.rotation.z=Math.sin(t*40)*.05*b;})}}

 // boats for the ones that got away, sparks for the lantern
 const bg=new T.BufferGeometry();{const v=[],A=[[-.17,0,0],[.17,0,0],[-.46,.21,0],[.46,.21,0],[0,.15,.19],[0,.15,-.19],[-.16,.06,0],[.16,.06,0],[0,.06,.07],[0,.06,-.07],[0,.42,0]],t=(a,b,c)=>v.push(...A[a],...A[b],...A[c]);t(2,0,4);t(0,1,4);t(1,3,4);t(0,2,5);t(1,0,5);t(3,1,5);t(6,8,10);t(8,7,10);t(9,6,10);t(7,9,10);bg.setAttribute('position',new T.Float32BufferAttribute(v,3));bg.computeVertexNormals()}
 const bm=new T.MeshStandardMaterial({color:'#f0ebf7',roughness:.8,side:T.DoubleSide,emissive:'#6a6480',emissiveIntensity:.35});const boats=Array.from({length:14},()=>{const b=mesh(bg,bm,0,-.33,3.6,scene);b.visible=false;b.scale.setScalar(1.1);return b});let bi=0;
 const boat=()=>{const b=boats[bi++%14];b.visible=true;b.position.set(-6.1+R()*2.4,-.33,2.95+R()*1.35);b.userData={v:.75+R()*.5,p:R()*6}};
 const spm=glow(9,5,1.4),sparks=Array.from({length:12},()=>{const s=mesh(new T.SphereGeometry(.07,10,8),spm,0,0,0,scene,{cast:false,recv:false});s.visible=false;return s});let si=0;
 const spark=(to,done)=>{const s=sparks[si++%12];s.visible=true;s.userData={t:0,to:to.clone(),done}};

 const S={lamp:.42,lampTo:.42,chan:PLOTS.map(()=>0),chanTo:PLOTS.map(()=>0)};let calmTo=0;
 function step(t,dt,q){
  uT.value=t;const f=i=>F[i].value;
  key.intensity=2.7*f(2);flat.intensity=.42+1.7*(1-f(2));scene.environmentIntensity=.42*(.4+.6*f(2));
  const fl=1+.05*Math.sin(t*9)*Math.sin(t*3.7)*q;wins.forEach((w,i)=>w.intensity=[13,13,9][i]*f(7)*fl);winM.color.copy(offC).lerp(onC,f(7));bulbM.color.setRGB(5*f(7)+.1,2.7*f(7)+.06,.9*f(7)+.03);paneM.color.setRGB(.1+1.6*f(7),.12+1.03*f(7),.12+.43*f(7));
  S.lamp+=(S.lampTo-S.lamp)*Math.min(1,dt*3);const la=S.lamp*(.25+.75*f(7));lampL.intensity=62*la*fl;G.uLampI.value=la;glass.color.setRGB(.25+9*la,.14+5*la,.05+1.7*la);
  moss.count=Math.round(MOSS*Math.min(1,f(4)));moss.visible=f(4)>.01;steams.forEach(s=>s.visible=f(8)>.01);
  P.forEach((p,i)=>{p.calm+=(calmTo-p.calm)*Math.min(1,dt*2.2);for(let k=0;k<3;k++){const to=p.level>k?1:0;p.v[k]+=((to-p.s[k])*170-p.v[k]*(to?15:26))*dt;p.s[k]=Math.max(0,p.s[k]+p.v[k]*dt);const s=Math.max(.0001,p.s[k]);p.lv[k].scale.setScalar(i==1?1:s);if(i==1){p.lv[k].scale.set(Math.min(1,s*1.001),s,Math.min(1,s))}p.lv[k].visible=s>.01}p.g.visible=p.s[0]>.01;if(p.ks)p.ks.visible=false;if(p.g.visible)p.upd(t,q);if(p.ks&&f(8)<.01)p.ks.visible=false;
   plots[i].ring.emissiveIntensity=p.level?S.chan[i]*2.2:(.35+.3*Math.sin(t*2.4+i))*q*.8;S.chan[i]+=(S.chanTo[i]-S.chan[i])*Math.min(1,dt*2.6);chan[i].uniforms.p.value=S.chan[i]*1.07});
  boats.forEach(b=>{if(!b.visible)return;b.position.x+=b.userData.v*dt;b.position.y=-.335+Math.sin(t*2+b.userData.p)*.018;b.rotation.set(Math.sin(t*1.7+b.userData.p)*.08,Math.sin(t*.6+b.userData.p)*.35,Math.cos(t*1.9+b.userData.p)*.07);if(b.position.x>6.3)b.visible=false});
  sparks.forEach(s=>{if(!s.visible)return;const u=s.userData;u.t+=dt*2.1;const k=Math.min(1,u.t),e=k*k*(3-2*k);s.position.lerpVectors(lampPos,u.to,e);s.position.y+=Math.sin(e*Math.PI)*.9;if(k>=1){s.visible=false;u.done?.()}});
 }
 return{scene,fx,P,step,boat,spark,S,key,calm:v=>calmTo=v,signs(){signT.redraw()},top(i,v){const p=PLOTS[i];return v.set(p[0],.2+P[i].top,p[1])}};
}
