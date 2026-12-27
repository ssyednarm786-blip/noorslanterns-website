import * as T from 'three';
import {NOISE,F,uT,uN} from './kit.js';
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2));
const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),q=new T.Mesh(tri);q.frustumCulled=false;sc.add(q);
const mk=(fragmentShader,uniforms,x={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader,uniforms,depthTest:false,depthWrite:false,...x});
const v=(x)=>({value:x});
export const G={tC:v(null),tD:v(null),uIP:v(new T.Matrix4()),uIV:v(new T.Matrix4()),uVP:v(new T.Matrix4()),uRes:v(new T.Vector2()),uLamp:v(new T.Vector3()),uLampI:v(.4),uKey:v(new T.Vector3(-.5,.75,.42).normalize())};
export const DEPTH=/*glsl*/`uniform sampler2D tC,tD;uniform mat4 uIP,uIV,uVP;uniform vec2 uRes;
vec3 wpos(vec2 u,float d){vec4 c=uIP*vec4(u*2.-1.,d*2.-1.,1.);return (uIV*vec4(c.xyz/c.w,1.)).xyz;}
`;
export function makePost(r,samples){
 const half={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false};
 const A=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples});A.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
 const B=new T.WebGLRenderTarget(4,4,half),H1=new T.WebGLRenderTarget(4,4,half),H2=new T.WebGLRenderTarget(4,4,half);
 const dn=[0,1,2,3,4].map(()=>new T.WebGLRenderTarget(4,4,half)),up=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,half));
 const copy=mk('varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}',{t:v(null)});
 const COC='uniform mat4 uIP;uniform sampler2D tD;uniform vec3 uFo;float coc(vec2 u){vec4 c=uIP*vec4(u*2.-1.,texture2D(tD,u).x*2.-1.,1.);return clamp((abs(-c.z/c.w-uFo.x)-uFo.y)*uFo.z,0.,1.);}';
 const uFo=v(new T.Vector3(40,1,.2));
 const pre=mk(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;${COC}void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5)*px;c+=min(texture2D(t,vUv+o).rgb,vec3(3.6));}gl_FragColor=vec4(c*.25,coc(vUv));}`,{t:v(null),px:v(new T.Vector2()),uIP:G.uIP,tD:G.tD,uFo});
 const dof=mk(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float uR;void main(){vec4 c0=texture2D(t,vUv);vec3 c=c0.rgb;float tot=1.,r=1.2,a=0.;
 for(int i=0;i<64;i++){if(r>uR)break;a+=2.39996323;vec4 s=texture2D(t,vUv+vec2(cos(a),sin(a))*px*r);float m=smoothstep(r-.6,r+.6,s.a*uR);m=max(m,smoothstep(r-.6,r+.6,c0.a*uR)*step(.02,s.a));c+=mix(c/tot,s.rgb,m);tot+=1.;r+=1.05/r*uR/11.;}
 gl_FragColor=vec4(c/tot,c0.a);}`,{t:v(null),px:v(new T.Vector2()),uR:v(11)});
 const down=mk(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=texture2D(t,vUv).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;c+=texture2D(t,vUv+o).rgb;}c/=8.;if(first>.5){c=min(c,vec3(24.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,2.4,l);}gl_FragColor=vec4(c,1.);}`,{t:v(null),px:v(new T.Vector2()),first:v(0)});
 const upm=mk(`varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=vec3(0);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*.9,1.);}`,{t:v(null),b:v(null),px:v(new T.Vector2())});
 const fin=mk(`varying vec2 vUv;uniform sampler2D t,tH,tG;uniform float uF9,uF10,uT,uAsp;${COC}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec3 c=texture2D(t,vUv).rgb;vec4 h=texture2D(tH,vUv);float k=max(coc(vUv),h.a*.9);c=mix(c,h.rgb,smoothstep(.04,.2,k)*uF9);
 vec3 flat_=c/(1.+c*.55);
 c+=texture2D(tG,vUv).rgb*.17*uF10;c*=1.12;
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.96);c*=mix(vec3(.9,1.,1.08),vec3(1.06,1.,.91),smoothstep(.02,.5,l));
 c=aces(c);c=mix(flat_,c,uF10);
 vec2 p=(vUv-.5)*vec2(min(uAsp,1.6),1.);c*=mix(1.,1.-smoothstep(.35,1.05,length(p))*.5,uF10);
 c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
 c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5)-.5)*.018;gl_FragColor=vec4(c,1.);}`,{t:v(null),tH:v(null),tG:v(null),uF9:F[9],uF10:F[10],uT,uAsp:v(1),uIP:G.uIP,tD:G.tD,uFo});
 const pass=(m,to)=>{q.material=m;r.setRenderTarget(to);r.render(sc,cam)};
 let W=0,Hh=0;
 return{A,B,uFo,dof,
  // Everything the glow and blur need, prepared without freezing the page
  prepare(){return Promise.all([copy,pre,dof,down,upm,fin].map(m=>{q.material=m;r.setRenderTarget(m==fin?null:B);return r.compileAsync(sc,cam)}))},
  size(w,h){W=w;Hh=h;A.setSize(w,h);B.setSize(w,h);const a=w>>1,b=h>>1;H1.setSize(a,b);H2.setSize(a,b);dn.forEach((t,i)=>t.setSize(Math.max(2,w>>i+1),Math.max(2,h>>i+1)));up.forEach((t,i)=>t.setSize(Math.max(2,w>>i+1),Math.max(2,h>>i+1)));G.uRes.value.set(w,h);fin.uniforms.uAsp.value=w/h;dof.uniforms.uR.value=Math.max(5,h/2*.03)},
  render(scene,fx,camera){
   r.setRenderTarget(A);r.clear();r.render(scene,camera);
   G.tC.value=A.texture;G.tD.value=A.depthTexture;G.uIP.value.copy(camera.projectionMatrixInverse);G.uIV.value.copy(camera.matrixWorld);G.uVP.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   copy.uniforms.t.value=A.texture;pass(copy,B);r.setRenderTarget(B);r.render(fx,camera);
   if(F[9].value>.01){pre.uniforms.t.value=B.texture;pre.uniforms.px.value.set(1/W,1/Hh);pass(pre,H1);dof.uniforms.t.value=H1.texture;dof.uniforms.px.value.set(2/W,2/Hh);pass(dof,H2)}
   if(F[10].value>.01){let src=B.texture,w=W,h=Hh;dn.forEach((t,i)=>{down.uniforms.t.value=src;down.uniforms.px.value.set(1/w,1/h);down.uniforms.first.value=i?0:1;pass(down,t);src=t.texture;w=t.width;h=t.height});
    for(let i=3;i>=0;i--){const s=i==3?dn[4]:up[i+1];upm.uniforms.t.value=s.texture;upm.uniforms.b.value=dn[i].texture;upm.uniforms.px.value.set(1/s.width,1/s.height);pass(upm,up[i])}}
   fin.uniforms.t.value=B.texture;fin.uniforms.tH.value=H2.texture;fin.uniforms.tG.value=up[0].texture;pass(fin,null);
  }};
}
export function water(min,max){
 const s=new T.Vector3().subVectors(max,min),g=new T.BoxGeometry(s.x,s.y,s.z);
 const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{...G,uT,uN,uF6:F[6],uF7:F[7],uMin:v(min),uMax:v(max)},
 vertexShader:'varying vec3 vP,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`varying vec3 vP,vN;uniform float uT,uF6,uF7,uLampI;uniform vec3 uMin,uMax,uLamp,uKey;${DEPTH}${NOISE}
 float wv(vec2 p){return vn(vec3(p*2.1+vec2(uT*.28,0.),uT*.35))*.62+vn(vec3(p*5.3-vec2(uT*.2,uT*.1),uT*.5))*.28+vn(vec3(p*12.,uT*.8))*.07;}
 void main(){vec2 u=gl_FragCoord.xy/uRes;vec3 V=normalize(vP-cameraPosition);float me=distance(vP,cameraPosition);vec3 s0=wpos(u,texture2D(tD,u).x);float sd=distance(s0,cameraPosition);if(sd<me-.004)discard;
 vec3 N=normalize(vN);bool top=N.y>.5;
 if(top){float e=.035,a=wv(vP.xz);N=normalize(vec3((a-wv(vP.xz+vec2(e,0.)))/e*.2,1.,(a-wv(vP.xz+vec2(0.,e)))/e*.2));}
 else{N=normalize(N+(vec3(vn(vP*3.+uT*.2),vn(vP*3.3+9.),vn(vP*2.7+4.))-.5)*.16);}
 vec3 R=refract(V,N,.752);vec3 tb=max((uMin-vP)/R,(uMax-vP)/R);float ex=min(tb.x,min(tb.y,tb.z));
 float th=min(sd-me,ex);vec3 hp=vP+R*th;vec4 c4=uVP*vec4(hp,1.);vec2 ru=clamp(c4.xy/c4.w*.5+.5,.002,.998);vec3 s1=wpos(ru,texture2D(tD,ru).x);
 if(distance(s1,cameraPosition)<me){ru=u;s1=s0;}
 th=clamp(min(distance(s1,vP),ex),0.,3.);
 vec3 col=min(texture2D(tC,ru).rgb,vec3(6.));
 if(s1.y<uMax.y-.02&&s1.z<uMax.z){float ca=1.-abs(vn(vec3(s1.xz*3.2+uT*.12,uT*.3))-.5)*2.;ca=min(ca,1.-abs(vn(vec3(s1.xz*4.1-uT*.1,uT*.24+8.))-.5)*2.);col*=1.+pow(ca,5.)*3.2;}
 col=col*exp(-th*vec3(1.05,.34,.3))+vec3(.006,.075,.085)*(1.-exp(-th*1.1));
 vec3 L=reflect(V,N);float fr=.03+.97*pow(1.-max(dot(-V,N),0.),5.);
 vec3 sky=mix(vec3(.035,.05,.12),vec3(.12,.16,.3),clamp(L.y,0.,1.));sky+=vec3(1.5,1.7,2.1)*smoothstep(.9,.97,dot(L,uKey));
 vec3 sp=vec3(0.);vec3 a=normalize(uLamp-vP);sp+=vec3(6.5,3.7,1.2)*uLampI*pow(max(dot(L,a),0.),130.);
 for(int i=0;i<2;i++){vec3 w=normalize(vec3(i==0?-1.65:1.65,1.2,-2.6)-vP);sp+=vec3(3.,1.7,.6)*uF7*pow(max(dot(L,w),0.),90.);}
 col+=sky*(top?fr+.04:fr*.7)+sp*(top?1.:.2);
 if(top){float edge=min(min(vP.z-uMin.z,uMax.z-vP.z),min(vP.x-uMin.x,uMax.x-vP.x));col+=vec3(.3,.42,.45)*(1.-smoothstep(0.,.05,edge))*.35;}
 vec3 fl=top?vec3(.05,.19,.23):vec3(.035,.14,.18);
 gl_FragColor=vec4(mix(fl,col,uF6),smoothstep(0.,.05,sd-me)*.35+.65);}`});
 const a=new T.Mesh(g,m);a.position.addVectors(min,max).multiplyScalar(.5);a.renderOrder=1;return a;
}
export function steam(min,max,o={}){
 const s=new T.Vector3().subVectors(max,min),g=new T.BoxGeometry(s.x,s.y,s.z);
 const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,defines:{N:o.steps??22},uniforms:{...G,uT,uN,uF8:F[8],uF7:F[7],uMin:v(min),uMax:v(max),uS:v(new T.Vector4(o.scale??2.2,o.speed??.55,o.wind??.18,o.amt??1)),uW:v(new T.Vector4(...(o.warm??[0,1,-2,1])))},
 vertexShader:'varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`varying vec3 vP;uniform float uT,uF8,uF7,uLampI;uniform vec3 uMin,uMax,uLamp;uniform vec4 uS,uW;${DEPTH}${NOISE}
 float den(vec3 p){vec3 l=(p-uMin)/(uMax-uMin);float h=l.y;vec2 c=l.xz-.5;c.x-=uS.z*h*h;c+=vec2(sin(h*6.-uT*.7),cos(h*5.-uT*.5))*.05*h;float r=length(c)/mix(.1,.4,pow(h,.7));float m=smoothstep(1.,.1,r)*smoothstep(0.,.05,h)*smoothstep(1.,.35,h);if(m<.01)return 0.;float n=fbm(vec3(p.x,p.y-uT*uS.y,p.z)*uS.x);return m*smoothstep(.3,.72,n+m*.2-h*.06);}
 void main(){vec2 u=gl_FragCoord.xy/uRes;vec3 V=normalize(vP-cameraPosition);vec3 a=(uMin-cameraPosition)/V,b=(uMax-cameraPosition)/V;vec3 lo=min(a,b),hi=max(a,b);float t0=max(lo.x,max(lo.y,lo.z)),t1=min(hi.x,min(hi.y,hi.z));
 t1=min(t1,distance(wpos(u,texture2D(tD,u).x),cameraPosition));if(t1<=t0)discard;float dt=(t1-t0)/float(N);float t=t0+dt*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float tr=1.;vec3 c=vec3(0);
 for(int i=0;i<N;i++){vec3 p=cameraPosition+V*t;float d=den(p)*uS.w;if(d>.005){float s=exp(-den(p+vec3(-.13,.2,.1))*2.2);vec3 li=vec3(.42,.5,.72)*(.25+.75*s);vec3 q=uLamp-p;li+=vec3(5.,2.9,1.)*uLampI/(1.+dot(q,q)*1.1);q=uW.xyz-p;li+=vec3(2.2,1.2,.45)*uW.w*uF7/(1.+dot(q,q)*2.2);float al=1.-exp(-d*dt*5.5);c+=li*al*tr;tr*=1.-al;if(tr<.03)break;}t+=dt;}
 gl_FragColor=vec4(c,(1.-tr))*uF8;}`,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
 const a=new T.Mesh(g,m);a.position.addVectors(min,max).multiplyScalar(.5);a.renderOrder=2;return a;
}
