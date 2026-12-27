import * as T from 'three';
export const NOISE=/*glsl*/`
uniform sampler2D uN;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 r=textureLod(uN,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.,0.).rg;return mix(r.r,r.g,f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.13+7.)*.28+vn(p*4.41+3.)*.17;}
`;
// one switch per technique, 1..10 (index 0 unused)
export const F=Array.from({length:11},()=>({value:1}));
export const uT={value:0};
// The noise is worked out once, when the page opens. Reading it back is far quicker than working it out for every dot on the screen.
export const uN={value:null};
const HT=new Float32Array(65536);{const r=rng(7);for(let i=0;i<65536;i++)HT[i]=r();const d=new Uint16Array(131072),h=T.DataUtils.toHalfFloat;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const k=(y<<8|x)*2;d[k]=h(HT[y<<8|x]);d[k+1]=h(HT[(y+17&255)<<8|x+37&255])}const t=new T.DataTexture(d,256,256,T.RGFormat,T.HalfFloatType);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;uN.value=t}
const C=(h)=>new T.Color(h);

// Softbox shadows: search for the blocker, then widen the blur with its distance
T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment
.replace('float getShadow(',/*glsl*/`
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float softbox(sampler2D m,vec4 c){
 float a=ign(gl_FragCoord.xy)*6.2831853,bl=0.,n=0.;
 for(int i=0;i<10;i++){float r=sqrt((float(i)+.5)/10.)*.021,t=float(i)*2.3999632+a;float d=unpackRGBAToDepth(texture2D(m,c.xy+vec2(cos(t),sin(t))*r));if(d<c.z){bl+=d;n+=1.;}}
 if(n<.5)return 1.;
 float w=clamp((c.z-bl/n)*.34,.0011,.021),s=0.;
 for(int i=0;i<16;i++){float r=sqrt((float(i)+.5)/16.)*w,t=float(i)*2.3999632+a;s+=step(c.z,unpackRGBAToDepth(texture2D(m,c.xy+vec2(cos(t),sin(t))*r)));}
 return s/16.;
}
float getShadow(`)
.replace('#if defined( SHADOWMAP_TYPE_PCF )','shadow=softbox(shadowMap,shadowCoord);\n#if defined( NOPE )')
.replace('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )','#elif defined( NOPE2 )')
.replace('#elif defined( SHADOWMAP_TYPE_VSM )','#elif defined( NOPE3 )')
.replace(/#else \/\/ no percentage-closer filtering:[\s\S]*?#endif/,'#endif');

/** Stone, wood, slate: noise shade per piece, real bumps, oily and dull patches. */
export function rough(a,b,c,o={}){
 const m=new T.MeshStandardMaterial({color:'#fff',roughness:o.rough??.86,metalness:o.metal??0});
 const uA={value:C(a)},uB={value:C(b)},uC={value:C(c)},uK={value:new T.Vector4(o.bump??1,o.oil??0,o.freq??3.2,o.wet??0)},uBl={value:new T.Vector3(...(o.block??[0,0,0]))};
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uN,uA,uB,uC,uK,uBl,uF1:F[1],uF3:F[3],uF5:F[5]});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying float vId;')
  .replace('#include <project_vertex>',/*glsl*/`vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;vId=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.98,78.23,37.72)))*43758.55);
#else
vId=.5;
#endif
wq=modelMatrix*wq;vWP=wq.xyz;
#include <project_vertex>`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;varying float vId;uniform vec3 uA,uB,uC,uBl;uniform vec4 uK;uniform float uF1,uF3,uF5;${NOISE}
float gAx;
vec2 face(vec3 p){return gAx<.5?p.zy:(gAx<1.5?p.xz:p.xy);}
vec3 blk(vec3 p){vec2 q=face(p);float r=floor(q.y/uBl.y);q.x+=mod(r,2.)*.5*uBl.x+h31(vec3(r,3.,gAx))*.3*uBl.x;vec2 cid=vec2(floor(q.x/uBl.x),r);vec2 f=vec2(fract(q.x/uBl.x)*uBl.x,q.y-r*uBl.y);vec2 e=min(f,uBl.xy-f);return vec3(min(e.x,e.y),cid);}
float ht(vec3 p){float h=fbm(p*uK.z)*.1+vn(p*17.)*.011-smoothstep(.7,.95,vn(p*9.+5.))*.02;
 if(uBl.x>0.){vec3 b=blk(p+(fbm(p*5.)-.5)*.05);h+=smoothstep(0.,uBl.z,b.x)*.07+h31(vec3(b.yz,1.))*.03;}return h;}`)
  .replace('#include <color_fragment>',/*glsl*/`#include <color_fragment>
vec3 gN=abs(normalize(cross(dFdx(vWP),dFdy(vWP))));gAx=gN.x>.6?0.:(gN.y>.6?1.:2.);
float id=vId;float gro=1.;
if(uBl.x>0.){vec3 b=blk(vWP+(fbm(vWP*5.)-.5)*.05);id=h31(vec3(b.yz,gAx+2.));gro=smoothstep(0.,uBl.z*1.2,b.x)*.55+.45;}
float n1=fbm(vWP*1.7+id*31.);
vec3 shd=mix(mix(uA,uB,id),uC,smoothstep(.74,.9,fract(id*7.31)))*(.62+.76*n1)*gro;
diffuseColor.rgb=mix(mix(uA,uB,.5)*.95,shd,uF1);
float oil=smoothstep(.47,.6,fbm(vWP*vec3(.62)+11.+id*.35))*uK.y;`)
  .replace('#include <roughnessmap_fragment>',/*glsl*/`#include <roughnessmap_fragment>
roughnessFactor=mix(roughness,mix(clamp(roughness+.1*(n1-.4),.05,1.),.13+.12*n1,oil),uF5);
diffuseColor.rgb*=mix(1.,.5,oil*uF5);`)
  .replace('#include <normal_fragment_maps>',/*glsl*/`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),wx=dFdx(vWP),wy=dFdy(vWP);float h0=ht(vWP);
vec2 dh=vec2(ht(vWP+wx)-h0,ht(vWP+wy)-h0)*uK.x*uF3*mix(1.,.45,oil*uF5);
vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;
normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}`);
 };
 m.customProgramCacheKey=()=>'rough'; return m;
}
export const plain=(color,roughness=.6,metalness=0,x={})=>new T.MeshStandardMaterial({color,roughness,metalness,...x});
export const glow=(r,g,b)=>new T.MeshBasicMaterial({color:new T.Color(r,g,b)});

export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hs=(x,y)=>HT[(y&255)<<8|x&255];
export const n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const m=(a,b,t)=>a+(b-a)*t;return m(m(hs(i,j),hs(i+1,j),f),m(hs(i,j+1),hs(i+1,j+1),f),g)};
export const f2=(x,y)=>n2(x,y)*.6+n2(x*2.3+5,y*2.3)*.4;

export function mesh(g,m,x=0,y=0,z=0,p,o={}){const a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=o.cast??true;a.receiveShadow=o.recv??true;if(o.r)a.rotation.set(...o.r);if(o.s)a.scale.set(...[].concat(o.s).length>1?o.s:[o.s,o.s,o.s]);p?.add(a);return a}
export function inst(g,m,list,p,o={}){const a=new T.InstancedMesh(g,m,list.length),d=new T.Object3D();list.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.rotation.set(...(q[3]||[0,0,0]));d.scale.set(...(q[4]||[1,1,1]));d.updateMatrix();a.setMatrixAt(i,d.matrix);if(q[5])a.setColorAt(i,q[5])});a.castShadow=o.cast??true;a.receiveShadow=o.recv??true;a.frustumCulled=false;p?.add(a);return a}
export function arch(w,h,k=.55){const s=new T.Shape(),r=w/2,y=h-w*.62;s.moveTo(-r,0);s.lineTo(-r,y);s.bezierCurveTo(-r,y+w*k*.6,-r*.45,h-w*.16,0,h);s.bezierCurveTo(r*.45,h-w*.16,r,y+w*k*.6,r,y);s.lineTo(r,0);s.closePath();return s}
export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.redraw=(...a)=>{g.clearRect(0,0,w,h);draw(g,w,h,...a);t.needsUpdate=true};t.redraw();return t}
