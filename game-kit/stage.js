// The stage: renderer, light, and the camera effects.
//
//   2. Softbox key light       one big warm light with real, soft-edged shadows, and a dim cool fill
//   6. Water refraction        what is under the water is drawn first, then bent through the ripples
//   8. Volumetric steam        steam with real depth, lit by the lamps, fading softly where it touches things
//   9. Depth of field          far and near blur, so the world looks tiny
//  10. Bloom and color grade   lamps glow, shadows lean teal, bright parts lean gold
//
// Three qualities: "high" and "medium" draw into a picture first and then finish it, "low" (phones) draws straight to
// the screen with painted glows. The colors come out the same in all three.
import * as THREE from "three";
import { shared, softenShadows, openLibrary } from "./surfaces.js";

export const QUALITY = {
  high: { name: "high", ratio: 2, taps: 16, shadow: 2048, lamps: 6, library: 512, post: true, scatter: 1, steps: 14, msaa: 4, blur: 26, ao: 12, steam: 8 },
  medium: { name: "medium", ratio: 1.5, taps: 9, shadow: 1536, lamps: 4, library: 256, post: true, scatter: 0.5, steps: 8, msaa: 2, blur: 16, ao: 7, steam: 6 },
  low: { name: "low", ratio: 1.5, taps: 5, shadow: 1024, lamps: 2, library: 256, post: false, scatter: 0.15, steps: 0, msaa: 0, blur: 0, ao: 0, steam: 3 },
};
export function guessQuality() {
  const small = Math.min(screen.width, screen.height) < 700, touch = matchMedia("(pointer: coarse)").matches;
  if (small || (touch && (navigator.hardwareConcurrency || 4) <= 6)) return "low";
  return (navigator.hardwareConcurrency || 4) >= 8 && !touch ? "high" : "medium";
}

/** Technique 10, the color half. No purple: teal and gold are kept from meeting in the middle. */
const GRADE = /* glsl */ `
uniform float kExposure;
vec3 kitGrade(vec3 c){
  c*=kExposure; c=max(c,0.);
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  float l=dot(c,vec3(.2126,.7152,.0722));
  c+=(vec3(-.01,.006,.014))*(1.-smoothstep(0.,.4,l));
  c*=mix(vec3(1.),vec3(1.03,1.005,.95),smoothstep(.3,.95,l));
  c=mix(vec3(l),c,.96);
  // Where red and blue both beat green, the color would be purple. Lift the green.
  float p=min(c.r,c.b)-c.g; c.g+=max(p,0.)*.9;
  return clamp(c,0.,1.);
}`;
export const grade = { kExposure: { value: 1 } };

const fullScreen = /* glsl */ `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;

export class Stage {
  constructor(canvas, quality) {
    this.q = QUALITY[quality]; this.canvas = canvas;
    softenShadows(this.q.taps);
    if (!this.q.post) { // phones: finish the colors inside each material
      const c = THREE.ShaderChunk; c.tonemapping_pars_was ??= c.tonemapping_pars_fragment;
      c.tonemapping_pars_fragment = c.tonemapping_pars_was.replace("vec3 CustomToneMapping( vec3 color ) { return color; }", GRADE.replace(/kExposure/g, "toneMappingExposure").replace("uniform float toneMappingExposure;", "") + "\nvec3 CustomToneMapping( vec3 color ) { return kitGrade(color); }");
    }
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: !this.q.post, powerPreference: "high-performance", stencil: false }));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.BasicShadowMap; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true;
    r.toneMapping = this.q.post ? THREE.NoToneMapping : THREE.CustomToneMapping; r.info.autoReset = false; r.autoClear = false;
    openLibrary(this.q.library);
    this.scene = new THREE.Scene(); this.after = new THREE.Scene(); // after: water, steam and glows
    this.cam = new THREE.PerspectiveCamera(30, 1, 1, 260);
    this.key = new THREE.DirectionalLight("#ffd9a0", 3); this.key.castShadow = true; this.key.shadow.mapSize.setScalar(this.q.shadow); this.key.shadow.bias = -0.0012; this.key.shadow.normalBias = 0.035; this.key.shadow.radius = 0.008;
    const c = this.key.shadow.camera; c.left = -17; c.right = 17; c.top = 15; c.bottom = -15; c.near = 1; c.far = 90;
    this.fill = new THREE.HemisphereLight("#9cc4d8", "#8a6a48", 0.7);
    this.scene.add(this.key, this.key.target, this.fill);
    this.pool = Array.from({ length: this.q.lamps }, () => { const l = new THREE.PointLight("#ffab55", 0, 8, 1.6); this.scene.add(l); return l; });
    this.blur = 0; this.focus = 20; this.bloom = 1; this.ratio = 1; this.w = this.h = 0; this.stats = { calls: 0, triangles: 0 };
    if (this.q.post) this.finish();
  }

  finish() {
    const pass = (uniforms, fragmentShader, more = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: fullScreen, fragmentShader, depthTest: false, depthWrite: false, ...more });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.flat = new THREE.Scene(); this.flat.add(this.quad); this.eye = new THREE.Camera();
    const T = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.world = new THREE.WebGLRenderTarget(4, 4, { ...T, depthBuffer: true, samples: this.q.msaa }); this.world.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.whole = new THREE.WebGLRenderTarget(4, 4, T); this.soft = new THREE.WebGLRenderTarget(4, 4, T);
    this.glows = Array.from({ length: 5 }, () => [new THREE.WebGLRenderTarget(4, 4, T), new THREE.WebGLRenderTarget(4, 4, T)]);
    const depth = /* glsl */ `uniform sampler2D tDepth; uniform float near,far; float deep(vec2 u){ float z=texture2D(tDepth,u).r; return near*far/(far-z*(far-near)); }`;
    const lens = (this.lens = { tDepth: { value: this.world.depthTexture }, near: { value: 1 }, far: { value: 260 } });
    // The world, with soft shade in its corners (ambient occlusion from the depth picture).
    this.mShade = pass({ ...lens, tMap: { value: this.world.texture }, px: { value: new THREE.Vector2() }, reach: { value: 1 } }, /* glsl */ `${depth} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float reach;
      void main(){ vec4 c=texture2D(tMap,vUv); float d=deep(vUv);
        ${this.q.ao ? `if(d<120.){ float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283,o=0.; vec2 g=vec2(deep(vUv+vec2(px.x*2.,0.))-deep(vUv-vec2(px.x*2.,0.)),deep(vUv+vec2(0.,px.y*2.))-deep(vUv-vec2(0.,px.y*2.)))*.25; g=clamp(g,-d*.012,d*.012);
          for(int i=0;i<${this.q.ao};i++){ float r=(float(i)+.7)/${this.q.ao}.; r*=r; float t=float(i)*2.4+a; vec2 s=vec2(cos(t),sin(t))*r*reach/d*vec2(px.x/px.y,1.); float e=d+dot(g,s/px)-deep(vUv+s); o+=smoothstep(.02,.16,e)*(1.-smoothstep(.5,1.6,e)); }
          float l=dot(c.rgb,vec3(.33)); c.rgb*=1.-min(.62,o/${this.q.ao}.*1.25)*(1.-smoothstep(1.2,3.,l)); }` : ""}
        gl_FragColor=vec4(c.rgb,1.); }`);
    this.mBright = pass({ tMap: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 1 } }, /* glsl */ `varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float first;
      vec3 k(vec2 u){ vec3 c=min(texture2D(tMap,u).rgb,vec3(14.)); if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.05,2.6,l); } return c; }
      void main(){ vec3 c=k(vUv)*4.; c+=k(vUv+px*vec2(1.,1.))+k(vUv+px*vec2(-1.,1.))+k(vUv+px*vec2(1.,-1.))+k(vUv+px*vec2(-1.,-1.)); gl_FragColor=vec4(c/8.,1.); }`);
    this.mGrow = pass({ tMap: { value: null }, tMore: { value: null }, px: { value: new THREE.Vector2() } }, /* glsl */ `varying vec2 vUv; uniform sampler2D tMap,tMore; uniform vec2 px;
      void main(){ vec3 c=texture2D(tMore,vUv).rgb*4.; for(int i=0;i<4;i++){ float a=float(i)*1.5708; c+=texture2D(tMore,vUv+vec2(cos(a),sin(a))*px*2.).rgb*2.; c+=texture2D(tMore,vUv+vec2(cos(a+.785),sin(a+.785))*px*1.7).rgb; } gl_FragColor=vec4(texture2D(tMap,vUv).rgb+c/16.*.92,1.); }`);
    const coc = /* glsl */ `uniform float focus,blur; float coc(float d){ return clamp((d-focus)/focus*blur,-1.,1.); }`;
    this.lensBlur = { focus: { value: 20 }, blur: { value: 0 } };
    this.mBlur = pass({ ...lens, ...this.lensBlur, tMap: { value: null }, px: { value: new THREE.Vector2() } }, /* glsl */ `${depth}${coc} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
      void main(){ float me=abs(coc(deep(vUv))),w=1.; vec3 c=min(texture2D(tMap,vUv).rgb,vec3(9.)); float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283;
        for(int i=0;i<${this.q.blur || 1};i++){ float r=sqrt((float(i)+.5)/${this.q.blur || 1}.),t=float(i)*2.4+a; vec2 u=vUv+vec2(cos(t),sin(t))*r*px*11.; float s=coc(deep(u)),k=smoothstep(r-.25,r+.1,s<0.?abs(s):min(abs(s),max(me,.02)*1.4)); c+=min(texture2D(tMap,u).rgb,vec3(9.))*k; w+=k; }
        gl_FragColor=vec4(c/w,1.); }`);
    this.mLast = pass({ ...lens, ...this.lensBlur, ...grade, tMap: { value: this.whole.texture }, tSoft: { value: this.soft.texture }, tGlow: { value: this.glows[0][1].texture }, glow: { value: 1 }, dim: { value: 0 } }, /* glsl */ `${depth}${coc}${GRADE} varying vec2 vUv; uniform sampler2D tMap,tSoft,tGlow; uniform float glow,dim;
      void main(){ vec3 c=texture2D(tMap,vUv).rgb; if(blur>0.){ c=mix(c,texture2D(tSoft,vUv).rgb,smoothstep(.05,.3,abs(coc(deep(vUv))))); }
        c+=texture2D(tGlow,vUv).rgb*glow*.3; vec2 q=vUv-.5; c*=1.-dot(q,q)*.62; c*=1.-dim; c=kitGrade(c);
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
        gl_FragColor=vec4(c,1.); gl_FragColor=sRGBTransferOETF(gl_FragColor); }`);
  }

  size(w, h, ratio = Math.min(devicePixelRatio || 1, this.q.ratio)) {
    if (w === this.w && h === this.h && ratio === this.ratio) return;
    this.w = w; this.h = h; this.ratio = ratio; this.r.setPixelRatio(ratio); this.r.setSize(w, h, false);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    if (!this.q.post) return;
    const W = Math.max(4, Math.floor(w * ratio)), H = Math.max(4, Math.floor(h * ratio)); this.W = W; this.H = H;
    this.world.setSize(W, H); this.whole.setSize(W, H); this.soft.setSize(W >> 1, H >> 1);
    this.glows.forEach((g, i) => g.forEach((t) => t.setSize(Math.max(2, W >> (i + 1)), Math.max(2, H >> (i + 1)))));
  }

  /** Gives the real lamps to the lanterns nearest the middle of the picture. */
  lend(lamps, near, power) {
    const list = lamps.map((l) => [l, (l.x - near.x) ** 2 + (l.z - near.z) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, this.pool.length);
    this.pool.forEach((p, i) => { const l = list[i]?.[0]; p.intensity = l ? power * l.power : 0; if (l) { p.position.set(l.x, l.y, l.z); p.color.set(l.color || "#ffab55"); } });
  }

  draw() {
    const { r } = this; r.info.reset();
    if (!this.q.post) { r.setRenderTarget(null); r.toneMappingExposure = grade.kExposure.value; r.clear(); r.render(this.scene, this.cam); r.render(this.after, this.cam); this.stats = { calls: r.info.render.calls, triangles: r.info.render.triangles }; return; }
    this.lens.near.value = this.cam.near; this.lens.far.value = this.cam.far;
    r.setRenderTarget(this.world); r.clear(); r.render(this.scene, this.cam);
    const run = (m, to, set) => { if (set) for (const k in set) { const u = m.uniforms[k]; if (u.value?.isVector2) u.value.set(...set[k]); else u.value = set[k]; } this.quad.material = m; r.setRenderTarget(to); r.render(this.flat, this.eye); };
    run(this.mShade, this.whole, { px: [1 / this.W, 1 / this.H], reach: this.cam.projectionMatrix.elements[5] * 0.45 });
    under.uUnder.value = this.world.texture; under.uDeep.value = this.world.depthTexture; under.uLens.value.set(this.cam.near, this.cam.far, 1 / this.W, 1 / this.H);
    r.setRenderTarget(this.whole); r.render(this.after, this.cam);
    this.stats = { calls: r.info.render.calls, triangles: r.info.render.triangles };
    let from = this.whole.texture; this.glows.forEach(([a], i) => { run(this.mBright, a, { tMap: from, px: [1 / (this.W >> i), 1 / (this.H >> i)], first: i ? 0 : 1 }); from = a.texture; });
    from = this.glows[4][0].texture; for (let i = 3; i >= 0; i--) { run(this.mGrow, this.glows[i][1], { tMap: this.glows[i][0].texture, tMore: from, px: [1 / (this.W >> (i + 2)), 1 / (this.H >> (i + 2))] }); from = this.glows[i][1].texture; }
    this.lensBlur.focus.value = this.focus; this.lensBlur.blur.value = this.blur;
    if (this.blur > 0) run(this.mBlur, this.soft, { tMap: this.whole.texture, px: [this.H / this.W / this.H, 1 / this.H].map((p) => p * (this.H / 900)) });
    run(this.mLast, null, { glow: this.bloom });
  }
}

// ---- What water, steam and glows read from the picture under them (only on high and medium) ----
export const under = { uUnder: { value: null }, uDeep: { value: null }, uLens: { value: new THREE.Vector4(1, 260, 0, 0) } };
const SEE = /* glsl */ `uniform sampler2D uUnder,uDeep; uniform vec4 uLens; float deepAt(vec2 u){ float z=texture2D(uDeep,u).r; return uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); }`;
const FOG = /* glsl */ `uniform vec3 uSky,uKey; `;
export const sky = { uSky: { value: new THREE.Color() }, uKey: { value: new THREE.Color() }, uKeyDir: { value: new THREE.Vector3(0, 1, 0) } };

/** 6. Water. `geometry` lies flat at the water's height, with uv from -1 to 1 across the pool. */
export function waterMaterial(q) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared, ...under, ...sky, deepColor: { value: new THREE.Color("#0c4a52") } }, transparent: true, depthWrite: false, depthTest: !q.post,
    vertexShader: /* glsl */ `varying vec3 vW; varying vec2 vP; varying float vZ; varying vec4 vC;
      void main(){ vec4 w=vec4(position,1.); 
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      w=modelMatrix*w; vW=w.xyz; vP=uv; vec4 m=viewMatrix*w; vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }`,
    fragmentShader: /* glsl */ `${q.post ? SEE : ""}${FOG} uniform vec3 uKeyDir,deepColor,uLampColor; uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform float uTime,uLit;
      varying vec3 vW; varying vec2 vP; varying float vZ; varying vec4 vC;
      vec2 slope(vec2 p,float t){ return (texture2D(uNoise,p*.31+vec2(t*.013,t*.02)).gb-.5)+(texture2D(uNoise,p*.74-vec2(t*.031,t*.012)).gb-.5)*.7; }
      void main(){
        float r=length(vP),ring=sin(r*26.-uTime*4.2)*exp(-r*2.6); vec2 s=slope(vW.xz,uTime)*.5+normalize(vP+1e-4)*ring*.16; vec3 n=normalize(vec3(-s.x,1.,-s.y)); vec3 e=normalize(cameraPosition-vW);
        float fres=.03+.97*pow(1.-max(dot(n,e),0.),5.);
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz+s*2.-uLampBox.xy)/uLampBox.zw).r,2.)*5.*uLit;
        vec3 h=normalize(uKeyDir+e); vec3 shine=uKey*pow(max(dot(n,h),0.),240.)*3.+lamp*(.12+fres);
        vec3 mirror=mix(uSky*.7,uSky*1.2,n.y)+shine;
        ${q.post ? `vec2 uv=vC.xy/vC.w*.5+.5; float d=deepAt(uv); if(d<vZ-.02) discard; float way=d-vZ;
        vec2 bend=uv+s*clamp(way,0.,.8)*.16; float d2=deepAt(bend); if(d2<vZ){ bend=uv; d2=d; } way=d2-vZ;
        vec3 c=texture2D(uUnder,bend).rgb; vec3 pass=exp(-way*vec3(2.1,.62,.5)); c=c*pass+deepColor*(uKey*.10+uSky*.45+lamp*.35)*(1.-pass);
        c+=pow(max(0.,1.-abs(texture2D(uNoise,bend*0.+vW.xz*.9+s*.6+uTime*.02).r-.5)*9.),3.)*pass*(uKey*.10+lamp*.10);
        c=mix(c,mirror,clamp(fres,0.,.85))+shine*.5; float edge=1.-smoothstep(0.,.07,d-vZ); c+=edge*(uSky*.35+lamp*.25+uKey*.05);
        gl_FragColor=vec4(c,1.);` : `float way=1.-r*r*.75; vec3 c=deepColor*(uKey*.12+uSky*.6+lamp*.4); c=mix(c,mirror,clamp(fres*1.2+.05,0.,.85)); float edge=smoothstep(.93,1.,max(abs(vP.x)*0.+r,0.)); c+=edge*(uSky*.3+lamp*.2)+shine*.6;
        gl_FragColor=vec4(c,clamp(mix(.32,.82,way)+fres*.6+edge*.2,0.,.95));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`}
      }`,
  });
}

/**
 * 6. Water that flows over uneven ground. The geometry carries `aFlow`: which way the water runs (x, z), how deep it is,
 * and how sure we are that this corner is wet (0 to 1).
 */
export function streamMaterial(q) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared, ...under, ...sky, deepColor: { value: new THREE.Color("#0d5560") } }, transparent: true, depthWrite: false, depthTest: !q.post,
    vertexShader: /* glsl */ `attribute vec4 aFlow; varying vec3 vW; varying vec4 vF,vC; varying float vZ; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vF=aFlow; vec4 m=viewMatrix*w; vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }`,
    fragmentShader: /* glsl */ `${q.post ? SEE : ""}${FOG} uniform vec3 uKeyDir,deepColor,uLampColor; uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform float uTime,uLit;
      varying vec3 vW; varying vec4 vF,vC; varying float vZ;
      vec2 slope(vec2 p){ return (texture2D(uNoise,p*.42).gb-.5)+(texture2D(uNoise,p*1.05+.3).gb-.5)*.7; }
      void main(){
        if(vF.w<.08) discard; float speed=length(vF.xy); vec2 run=vF.xy/max(speed,.001)*min(speed,1.6);
        float a=fract(uTime*.8),b=fract(uTime*.8+.5),k=abs(a*2.-1.); vec2 p=vW.xz+vec2(uTime*.02,-uTime*.03); vec2 s=mix(slope(p-run*a*.7),slope(p-run*b*.7+.37),k)*(.35+.55*min(speed,1.));
        float foam=mix(texture2D(uNoise,(p-run*a*.7)*1.6).a,texture2D(uNoise,(p-run*b*.7)*1.6+.4).a,k);
        vec3 n=normalize(vec3(-s.x,1.,-s.y)),e=normalize(cameraPosition-vW); float fres=.03+.97*pow(1.-max(dot(n,e),0.),5.);
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz+s-uLampBox.xy)/uLampBox.zw).r,2.)*5.*uLit; vec3 h=normalize(uKeyDir+e); vec3 shine=uKey*pow(max(dot(n,h),0.),180.)*2.4+lamp*(.12+fres);
        vec3 mirror=mix(uSky*.7,uSky*1.2,n.y)+shine; vec3 white=uSky*.8+uKey*.22+lamp*.3; float rush=smoothstep(.7,1.8,speed)*smoothstep(.52,.74,foam)*.42;
        ${q.post ? `vec2 uv=vC.xy/vC.w*.5+.5; float d=deepAt(uv); if(d<vZ-.02) discard; float way=d-vZ; vec2 bend=uv+s*clamp(way,0.,.5)*.14; float d2=deepAt(bend); if(d2<vZ){ bend=uv; d2=d; } way=d2-vZ;
        vec3 c=texture2D(uUnder,bend).rgb; vec3 pass=exp(-way*vec3(5.2,1.7,1.35)); c=c*pass+deepColor*(uKey*.13+uSky*.55+lamp*.35)*(1.-pass);
        c+=pow(max(0.,1.-abs(texture2D(uNoise,vW.xz*.9+s*.6+uTime*.02).r-.5)*9.),3.)*pass*(uKey*.12+lamp*.10); c=mix(c,mirror,clamp(fres,0.,.85))+shine*.5;
        c=mix(c,white,clamp(rush,0.,.7)); c=mix(texture2D(uUnder,uv).rgb*.82,c,smoothstep(0.,.075,d-vZ)); gl_FragColor=vec4(c,1.);`
      : `float deep=smoothstep(0.,.3,vF.z); vec3 c=deepColor*(uKey*.2+uSky*.95+lamp*.4)*vec3(.8,1.2,.95); c=mix(c*1.35,c,deep); c=mix(c,mirror*vec3(.92,1.,.94),clamp(fres*.8+.03,0.,.8)); c=mix(c,white,clamp(rush,0.,.7))+shine*.6;
        gl_FragColor=vec4(c,clamp(mix(.5,.86,deep)+fres*.4+rush,0.,.96)*smoothstep(.1,.95,vF.w));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`}
      }`,
  });
}

/** 8. Steam. One box per warm pot. On phones: a few soft layers instead. */
export function steamMaterial(q) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared, ...under, ...sky, uSteam: { value: 1 } }, transparent: true, depthWrite: false, depthTest: !q.post, side: q.post ? THREE.BackSide : THREE.DoubleSide, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: q.post ? /* glsl */ `varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI; void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vL=position; vI=inverse(m); vE=(vI*vec4(cameraPosition,1.)).xyz; vW=m[3].xyz; vSeed=fract(m[3].x*3.7+m[3].z*1.9); vec4 v=viewMatrix*w; vZ=-v.z; gl_Position=projectionMatrix*v; vC=gl_Position; }`
      : /* glsl */ `varying vec2 vUv; varying vec3 vW; varying float vSeed; uniform float uTime; void main(){ vUv=uv; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz); vSeed=fract(o.x*3.7+o.z*1.9+position.z*3.); vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]); vW=o; vec3 p=o+right*position.x*k*(1.+position.z*2.)+vec3(0.,(position.y+.5)*h,0.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: q.post ? /* glsl */ `${SEE}${FOG} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI;
      float puff(vec3 p){ float h=p.y+.5; vec2 c=vec2(sin(h*5.+uTime*.9+vSeed*40.),cos(h*4.1-uTime*.7+vSeed*30.))*.13*h; float r=length(p.xz-c); float w=mix(.09,.36,h); float body=smoothstep(w,w*.15,r)*smoothstep(0.,.1,h)*(1.-smoothstep(.45,1.,h));
        float a=atan(p.z-c.y,p.x-c.x); float n=texture2D(uNoise,vec2(a*.16+vSeed,h*.55-uTime*.16)).r*.6+texture2D(uNoise,vec2(p.x*.9+vSeed+p.z*.6,h*1.1-uTime*.27)).a*.4; return body*smoothstep(.36,.72,n); }
      void main(){ vec3 d=vL-vE; float far=1.; vec3 inv=1./d,t0=(-.5-vE)*inv,t1=(.5-vE)*inv,mn=min(t0,t1); float a=max(max(mn.x,mn.y),max(mn.z,0.)); float z=deepAt(vC.xy/vC.w*.5+.5); float stop=min(1.,z/vZ); if(stop<=a) discard;
        float st=(stop-a)/${q.steps || 1}.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))),al=0.; float len=length(d)*0.+vZ*(1.-a); for(int i=0;i<${q.steps || 1};i++){ float t=a+(float(i)+j)*st; al+=(1.-al)*(1.-exp(-puff(vE+d*t)*st*vZ*2.6)); }
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; vec3 c=uSky*.55+uKey*.2+lamp*.6+vec3(.02); al*=uSteam*.75; gl_FragColor=vec4(c*al,al); }`
      : /* glsl */ `${FOG} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec2 vUv; varying vec3 vW; varying float vSeed;
      void main(){ float h=vUv.y; float x=(vUv.x-.5)*2.-sin(h*5.+uTime*.9+vSeed*40.)*.28*h; float w=mix(.22,.85,h); float al=smoothstep(w,0.,abs(x))*smoothstep(0.,.12,h)*(1.-smoothstep(.4,1.,h)); al*=smoothstep(.34,.75,texture2D(uNoise,vec2(x*.12+vSeed,h*.35-uTime*.12)).r*.6+texture2D(uNoise,vec2(x*.3+vSeed*3.,h*.7-uTime*.2)).a*.4)*.6*uSteam;
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; gl_FragColor=vec4(uSky*.55+uKey*.2+lamp*.6,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*al,al); }`,
  });
}
export function steamGeometry(q) {
  if (q.post) return new THREE.BoxGeometry(1, 1, 1);
  const g = new THREE.BufferGeometry(), P = [], U = [], I = []; for (let k = 0; k < 2; k++) { const b = k * 4; for (const [x, y] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) { P.push(x * (k ? 0.7 : 1), y, k * 0.2); U.push(x + 0.5, y + 0.5); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}

/** The soft light around a lamp: one draw call for every lamp in the world. */
export function glowMaterial(q) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared, ...under, uBig: { value: q.post ? 1 : 1.5 } }, transparent: true, depthWrite: false, depthTest: !q.post, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: /* glsl */ `attribute float iLit; attribute vec3 iTint; varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC; uniform float uTime,uLit,uBig; void main(){ vUv=position.xy*2.; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz)*uBig; vOn=iLit*uLit*(.95+.05*sin(uTime*5.+o.x*7.)); vT=iTint; vec4 v=viewMatrix*vec4(o,1.); v.xy+=position.xy*k; vZ=-v.z; v.z+=.18; gl_Position=projectionMatrix*v; vC=gl_Position; }`,
    fragmentShader: /* glsl */ `${q.post ? SEE : ""} varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC;
      void main(){ float r=length(vUv); if(r>1.||vOn<.01) discard; float g=pow(1.-r,2.4)*${q.post ? ".34" : ".5"}+pow(max(0.,1.-r*3.),2.)*.5; ${q.post ? "g*=smoothstep(-.35,.25,deepAt(vC.xy/vC.w*.5+.5)-vZ);" : ""} gl_FragColor=vec4(${q.post ? "vT" : "sqrt(vT)*.8"}*g*vOn,1.); }`,
  });
}

/** Reflections for brass, water jars and glazed tiles, made from a tiny painted room. */
export function reflections(renderer, { top, middle, low, sun, power }) {
  const s = new THREE.Scene(), m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(top) }, b: { value: new THREE.Color(middle) }, c: { value: new THREE.Color(low) }, s: { value: new THREE.Color(sun).multiplyScalar(power) } },
    vertexShader: "varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 p; uniform vec3 a,b,c,s; void main(){ vec3 d=normalize(p); vec3 k=mix(b,a,smoothstep(0.,.7,d.y)); k=mix(k,c,smoothstep(.02,-.2,d.y)); float box=smoothstep(.3,.2,abs(d.x+.55))*smoothstep(.32,.2,abs(d.y-.55))*step(0.,d.z); k+=s*box; gl_FragColor=vec4(k,1.); }" });
  s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), m));
  const p = new THREE.PMREMGenerator(renderer), was = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; const t = p.fromScene(s, 0.03).texture; renderer.toneMapping = was; p.dispose(); return t;
}
