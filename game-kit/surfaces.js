// What things are made of: one material for the whole world, with a small library of surfaces drawn in code.
//
//   1. Procedural noise       every stone, brick, plank and leaf has its own shade (alpha channel + where it stands)
//   3. Bump mapping           the slope of each surface is stored in green and blue, so mortar, chips and grain catch the light
//   5. Roughness variation    worn high places shine, dusty hollows stay dull, and oil shines near the food
//   7. Practical lights       "the lamp field": a small map of how much lamp light falls on each place, and from where
//
// One material means a whole house is one draw call.
import * as THREE from "three";

const NAMES = ["cutstone", "flagstone", "brick", "plank", "plaster", "cloth", "earth", "wicker", "brass", "skin", "pile", "smooth"];
export const LAYER = Object.fromEntries(NAMES.map((n, i) => [n, i]));
// How many world units one picture covers, how deep the bumps look, the usual roughness, and how far shades differ.
const SIZE = [2, 3, 1.2, 1.2, 3, 0.5, 3, 0.5, 0.5, 1, 0.5, 2];
const DEEP = [1.0, 1.1, 0.9, 0.7, 0.55, 0.5, 0.8, 1.0, 0.32, 0.45, 0.6, 0.12];
const ROUGH = [0.86, 0.8, 0.88, 0.72, 0.93, 0.92, 0.97, 0.8, 0.34, 0.7, 0.96, 0.6];
const SHADE = [0.15, 0.17, 0.2, 0.16, 0.05, 0.04, 0.07, 0.14, 0.05, 0.1, 0.05, 0.04];

// ---- Noise that repeats without a seam ----
function noiseMap(N, seed, cells = 4, octaves = 6, fall = 0.5) {
  let s = seed; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const H = new Float32Array(N * N); let amp = 1, sum = 0;
  for (let o = 0, c = cells; o < octaves && c <= N; o++, c *= 2) {
    const g = new Float32Array(c * c); for (let i = 0; i < g.length; i++) g[i] = rnd();
    for (let y = 0; y < N; y++) { const v = (y * c) / N, j = v | 0, f = v - j, F = f * f * (3 - 2 * f), j1 = (j + 1) % c; for (let x = 0; x < N; x++) { const u = (x * c) / N, i = u | 0, e = u - i, E = e * e * (3 - 2 * e), i1 = (i + 1) % c; H[y * N + x] += amp * ((g[j * c + i] * (1 - E) + g[j * c + i1] * E) * (1 - F) + (g[j1 * c + i] * (1 - E) + g[j1 * c + i1] * E) * F); } }
    sum += amp; amp *= fall;
  }
  for (let i = 0; i < H.length; i++) H[i] /= sum;
  return H;
}
const h1 = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const wrap = (x) => x - Math.round(x);

function library(N) {
  const fine = noiseMap(N, 7, 8, 6, 0.62), broad = noiseMap(N, 21, 3, 5, 0.5), n = (m, u, v) => m[(((v * N) | 0) & (N - 1)) * N + (((u * N) | 0) & (N - 1))];
  // Stones that do not repeat in a grid: the two nearest of a set of scattered points.
  const cells = (k, seed, square) => { const pts = []; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) pts.push([(i + 0.5 + (h1(i + seed, j) - 0.5) * 0.75) / k, (j + 0.5 + (h1(i, j + seed + 9) - 0.5) * 0.75) / k, h1(i * 3 + seed, j * 7)]);
    return (u, v) => { let a = 9, b = 9, id = 0; for (const p of pts) { const x = Math.abs(wrap(u - p[0])) * k, y = Math.abs(wrap(v - p[1])) * k, d = square ? Math.max(x, y) * 0.72 + (x + y) * 0.28 : Math.hypot(x, y); if (d < a) { b = a; a = d; id = p[2]; } else if (d < b) b = d; } return [b - a, id]; }; };
  const flags = cells(5, 3, true), dents = cells(9, 11, false), rowsOf = (u, v, rows, across, gap, wob) => {
    v += (n(broad, u, v) - 0.5) * wob; const j = Math.floor(v * rows), off = (j % 2) * 0.5 + (h1(j, 5) - 0.5) * 0.3; const x = u * across + off, i = ((Math.floor(x) % across) + across) % across;
    const fx = x - Math.floor(x), fy = v * rows - j, e = Math.min(Math.min(fx, 1 - fx) / across, Math.min(fy, 1 - fy) / rows); return [sm(0, gap, e + (n(fine, u, v) - 0.5) * gap * 0.9), h1(i + 1, ((j % rows) + rows) % rows + 1), i, j]; };
  const make = {
    cutstone: (u, v) => { const [m, id] = rowsOf(u, v, 4, 2, 0.016, 0.012), f = n(fine, u, v), pit = sm(0.62, 0.78, n(fine, u * 2, v * 2)); return [m * (0.72 + 0.1 * id + 0.22 * f - 0.16 * pit), id]; },
    flagstone: (u, v) => { const w = (n(broad, u, v) - 0.5) * 0.05, [e, id] = flags(u + w, v + w), f = n(fine, u, v); return [0.12 + sm(0.0, 0.17, e + (f - 0.5) * 0.12) * (0.52 + 0.14 * id + 0.24 * f), id]; },
    brick: (u, v) => { const [m, id] = rowsOf(u, v, 8, 4, 0.013, 0.006), f = n(fine, u, v); return [m * (0.7 + 0.14 * id + 0.24 * f), id]; },
    plank: (u, v) => { const g = n(fine, u * 3, v * 0.25), b = n(broad, u * 2, v), ring = Math.sin((b * 7 + u * 9) * 6.283), split = sm(0.03, 0, Math.abs(n(broad, u * 4 + 0.4, v * 0.5 + 0.2) - 0.5)) * sm(0.55, 0.7, g); return [0.58 + 0.3 * g + 0.07 * ring - 0.34 * split, b]; },
    plaster: (u, v) => { const b = n(broad, u, v), f = n(fine, u, v), crack = sm(0.012, 0, Math.abs(n(broad, v + 0.31, u + 0.17) - 0.5)) * sm(0.52, 0.62, b); return [0.45 + 0.4 * b + 0.16 * f - 0.3 * crack, b]; },
    cloth: (u, v) => { const k = 26; const a = Math.sin(u * k * 6.283), b = Math.sin(v * k * 6.283), s = (Math.floor(u * k * 2) + Math.floor(v * k * 2)) % 2; return [0.5 + 0.2 * (s ? a * a : b * b) + 0.12 * n(fine, u, v), n(broad, u, v)]; },
    earth: (u, v) => { const [e, id] = dents(u, v), p = id > 0.72 ? sm(0.25, 0.6, e) * 0.35 : 0; return [0.35 + 0.4 * n(broad, u, v) + 0.2 * n(fine, u, v) + p, n(broad, v, u)]; },
    wicker: (u, v) => { const k = 7, i = Math.floor(u * k), j = Math.floor(v * k * 2), a = (i + j) % 2, x = u * k - i, y = v * k * 2 - j; return [(a ? Math.sin(x * 3.14) * 0.85 + 0.1 : 0.42 + 0.2 * Math.sin(y * 3.14)) * (0.85 + 0.2 * n(fine, u, v)), h1(i, j)]; },
    brass: (u, v) => { const [e, id] = dents(u, v); return [0.4 + 0.4 * sm(0, 0.5, e) + 0.08 * n(fine, u, v), id]; },
    skin: (u, v) => { const b = n(broad, u * 2, v * 2), f = n(fine, u, v); return [0.3 + 0.5 * b + 0.25 * f, f]; },
    pile: (u, v) => { const a = Math.sin(u * 40 * 6.283), b = n(fine, u * 2, v * 2); return [0.45 + 0.12 * a + 0.3 * b, n(broad, u, v)]; },
    smooth: (u, v) => [0.5 + 0.3 * n(broad, u, v) + 0.1 * n(fine, u, v), n(broad, v, u)],
  };
  const L = NAMES.length, D = new Uint8Array(N * N * 4 * L), H = new Float32Array(N * N);
  NAMES.forEach((name, l) => {
    const f = make[name], A = new Float32Array(N * N), base = l * N * N * 4;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const r = f(x / N, y / N); H[y * N + x] = r[0]; A[y * N + x] = r[1]; }
    const k = (DEEP[l] * N) / 256 / (SIZE[l] / 2) * 3.4;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const at = (a, b) => H[((b + N) % N) * N + ((a + N) % N)], o = base + (y * N + x) * 4;
      D[o] = Math.min(255, Math.max(0, H[y * N + x] * 255));
      D[o + 1] = Math.min(255, Math.max(0, 127.5 + (at(x - 1, y) - at(x + 1, y)) * k * 127.5));
      D[o + 2] = Math.min(255, Math.max(0, 127.5 + (at(x, y - 1) - at(x, y + 1)) * k * 127.5));
      D[o + 3] = Math.min(255, Math.max(0, A[y * N + x] * 255));
    }
  });
  const t = new THREE.DataArrayTexture(D, N, N, L);
  t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  // The same noise, on its own, for water, steam and clouds.
  const E = new Uint8Array(N * N * 4), hh = (x, y) => broad[((y + N) % N) * N + ((x + N) % N)] * 0.7 + fine[((y + N) % N) * N + ((x + N) % N)] * 0.3;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = (y * N + x) * 4; E[o] = hh(x, y) * 255; E[o + 1] = Math.min(255, Math.max(0, 127.5 + (hh(x - 1, y) - hh(x + 1, y)) * 9 * 127.5)); E[o + 2] = Math.min(255, Math.max(0, 127.5 + (hh(x, y - 1) - hh(x, y + 1)) * 9 * 127.5)); E[o + 3] = fine[y * N + x] * 255; }
  const w = new THREE.DataTexture(E, N, N, THREE.RGBAFormat); w.wrapS = w.wrapT = THREE.RepeatWrapping; w.minFilter = THREE.LinearMipmapLinearFilter; w.magFilter = THREE.LinearFilter; w.generateMipmaps = true; w.needsUpdate = true;
  heights = { D, N };
  return { surfaces: t, noise: w };
}
let heights;
/** How high a surface is at a place, 0 to 1. The moss uses it to grow between the stones. */
export function heightAt(name, u, v) { const { D, N } = heights, l = LAYER[name], z = SIZE[l], f = (a) => ((Math.floor((a / z) * N) % N) + N) % N; return D[(l * N * N + f(v) * N + f(u)) * 4] / 255; }

// ---- What every part of the world shares ----
export const shared = {
  uTime: { value: 0 }, uWind: { value: 1 }, uLibrary: { value: null }, uNoise: { value: null },
  uLamp: { value: null }, uLampBox: { value: new THREE.Vector4(-20, -16, 40, 32) }, uLampColor: { value: new THREE.Color("#ffb060") },
  uLit: { value: 1 }, uGlow: { value: 1 }, uHot: { value: 1 }, uOil: { value: null },
  // Ground that rises in terraces toward the back: where the first one ends (z), how deep each is, how high each step is,
  // and how many steps there are. All zero means flat ground.
  uSteps: { value: new THREE.Vector4(0, 1, 0, 0) },
};

export function openLibrary(size) { const l = library(size); shared.uLibrary.value = l.surfaces; shared.uNoise.value = l.noise; }

/** Soft-edged shadows, sharper where a thing touches the ground, as under a large photographer's lamp. */
const softShadow = (taps) => /* glsl */ `
  float kitShadow(sampler2D map, vec3 c, float spread){
    float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;
    float gap=0.,hit=0.;
    ${taps > 6 ? `for(int i=0;i<6;i++){float r=sqrt((float(i)+.5)/6.),t=float(i)*2.3999632+a;float d=unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*spread*1.6));if(d<c.z){gap+=c.z-d;hit+=1.;}}
    if(hit<.5)return 1.; float s=clamp(gap/hit*22.,.16,1.)*spread;` : `float s=spread*.55;`}
    float lit=0.; for(int i=0;i<${taps};i++){float r=sqrt((float(i)+.5)/${taps}.),t=float(i)*2.3999632+a*1.7;lit+=step(c.z,unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*s)));}
    return lit/${taps}.;
  }`;
export function softenShadows(taps) {
  const c = THREE.ShaderChunk, k = "shadowmap_pars_fragment"; c[k + "_was"] ??= c[k];
  c[k] = c[k + "_was"].replace("float getShadow(", softShadow(taps) + "\n\tfloat getShadow(").replace(/shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/, "shadow = kitShadow( shadowMap, shadowCoord.xyz, shadowRadius );");
}

const VERTEX_HEAD = /* glsl */ `
attribute vec4 aM; attribute vec2 aX;
#ifdef USE_INSTANCING
attribute float iLit;
#endif
uniform float uTime,uWind;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
`;
const VERTEX_MOVE = /* glsl */ `
#include <begin_vertex>
vec4 kW=vec4(transformed,1.); vec3 kO=vec3(0.);
#ifdef USE_INSTANCING
kW=instanceMatrix*kW; kO=instanceMatrix[3].xyz; vLitUp=iLit;
#else
vLitUp=1.;
#endif
kW=modelMatrix*kW;
if(aX.y>0.){ float g=sin(uTime*1.3+kW.x*.5+kW.z*.35)+.5*sin(uTime*2.7+kW.x*1.3-kW.z*.9); float f=sin(uTime*4.1+kW.x*5.+kW.y*4.+kW.z*3.); transformed.x+=aX.y*uWind*(g*.045+f*.012); transformed.z+=aX.y*uWind*(g*.03-f*.01); transformed.y+=aX.y*uWind*f*.008; }
vW=kW.xyz; vS=uv; vM=aM; vAo=aX.x; vLayer=int(aM.x+.5); vId=fract(sin(dot(kO.xz,vec2(12.9898,78.233)))*43758.5453);
`;
const FRAGMENT_HEAD = /* glsl */ `
precision highp sampler2DArray;
uniform sampler2DArray uLibrary; uniform sampler2D uLamp,uNoise,uOil; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uLit,uGlow,uTime,uHot; uniform vec4 uSteps;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
const float kSize[12]=float[12](${SIZE.map((x) => x.toFixed(2)).join()});
const float kRough[12]=float[12](${ROUGH.map((x) => x.toFixed(2)).join()});
const float kShade[12]=float[12](${SHADE.map((x) => x.toFixed(2)).join()});
vec4 kitS; vec4 kitB; float kitWet;
float kitUp(){ return vW.y-clamp(ceil((uSteps.x-vW.z)/uSteps.y),0.,uSteps.w)*uSteps.z; }
`;

/** Changes a three.js material so that it uses the library and the lamp field. */
export function kitMaterial(options = {}, { bump = true, detail = true, onlyLamps = false } = {}) {
  const Material = options.simple ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial; delete options.simple;
  const m = new Material({ vertexColors: true, ...options });
  m.defines = { ...m.defines };
  const key = [bump, detail, onlyLamps, Material.name].join();
  m.customProgramCacheKey = () => "kit" + key;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>" + VERTEX_HEAD).replace("#include <begin_vertex>", VERTEX_MOVE);
    let f = s.fragmentShader.replace("#include <common>", "#include <common>" + FRAGMENT_HEAD);
    f = f.replace("#include <map_fragment>", /* glsl */ `
      kitB=texture2D(uNoise,vW.xz*.043+vW.y*.031);
      { float z=kSize[vLayer]; kitS=texture(uLibrary,vec3(vS/z,float(vLayer)));
        vec2 rep=floor(vS/z); float own=fract(kitS.a+fract(sin(dot(rep,vec2(41.3,17.7))+vId*9.)*4375.5));
        float shade=1.+(own-.5)*2.*kShade[vLayer]+(vId-.5)*.07+(kitB.r-.5)*.34;
        diffuseColor.rgb*=shade; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,1.,.92),(kitB.a-.5)*1.4+own*.3);
        diffuseColor.rgb*=mix(.56,1.,smoothstep(.04,.45,kitS.r)); }
      kitWet=texture2D(uOil,(vW.xz-uLampBox.xy)/uLampBox.zw).r*step(kitUp(),.35);`);
    if (!onlyLamps && !m.isMeshLambertMaterial) {
      f = f.replace("#include <roughnessmap_fragment>", /* glsl */ `
        float roughnessFactor=vM.z<0.?kRough[vLayer]:vM.z;
        roughnessFactor=clamp(roughnessFactor+(.5-kitS.r)*.34+(kitB.r-.5)*.5-kitWet*.42*smoothstep(.35,.7,kitS.r+kitB.a*.3),.12,1.);`)
        .replace("#include <metalnessmap_fragment>", "float metalnessFactor=vM.y;");
      if (bump) f = f.replace("#include <normal_fragment_maps>", /* glsl */ `
        { vec2 sl=kitS.gb*2.-1.; ${detail ? "vec4 fineN=texture2D(uNoise,vS*1.7+vId); sl+=(fineN.gb*2.-1.)*.16;" : ""}
          vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vS),s1=dFdy(vS); vec3 N=normal;
          vec3 qa=cross(q1,N),qb=cross(N,q0); vec3 T=qa*s0.x+qb*s1.x,B=qa*s0.y+qb*s1.y; float dt=max(dot(T,T),dot(B,B)); float sc=dt==0.?0.:inversesqrt(dt);
          normal=normalize(N+(T*sl.x+B*sl.y)*sc*faceDirection); }`);
    }
    f = f.replace("#include <emissivemap_fragment>", /* glsl */ `
      if(vM.w>0.){ float on=vLitUp*clamp((uGlow*1.08-fract(vM.w))*14.,0.,1.); totalEmissiveRadiance+=vColor.rgb*vColor.rgb*floor(vM.w)*uHot*on*(.93+.07*sin(uTime*6.+vId*40.)); }`);
    f = f.replace("#include <lights_fragment_begin>", /* glsl */ `#include <lights_fragment_begin>
      { vec4 l=texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw); float I=l.r*l.r*7.; vec3 nW=inverseTransformDirection(normal,viewMatrix);
        float up=kitUp(); vec3 to=normalize(vec3(l.g*2.-1.,.55-smoothstep(.6,2.4,up)*.9,l.b*2.-1.)); irradiance+=uLampColor*I*uLit*(.3+.95*max(0.,dot(nW,to)))*exp(-max(0.,up-1.9)*.62)*vAo; }`);
    f = f.replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse*=vAo*mix(.62,1.,kitS.r); reflectedLight.directDiffuse*=mix(1.,vAo,.45); reflectedLight.indirectSpecular*=vAo;");
    s.fragmentShader = f;
  };
  return m;
}

export function instanced(geometry, material, count) {
  const m = new THREE.InstancedMesh(geometry, material, count);
  m.lit = new THREE.InstancedBufferAttribute(new Float32Array(count).fill(1), 1); m.lit.setUsage(THREE.DynamicDrawUsage); geometry.setAttribute("iLit", m.lit);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; m.frustumCulled = false;
  return m;
}

/** The lamp field: how much lamp light reaches each place, and which way it comes from. */
export class LampField {
  constructor(x, z, w, d, per = 3) {
    this.x = x; this.z = z; this.w = w; this.d = d; this.nx = Math.round(w * per); this.nz = Math.round(d * per);
    this.data = new Uint8Array(this.nx * this.nz * 4); this.oil = new Uint8Array(this.nx * this.nz * 4);
    const t = (data) => { const k = new THREE.DataTexture(data, this.nx, this.nz, THREE.RGBAFormat); k.magFilter = k.minFilter = THREE.LinearFilter; k.needsUpdate = true; return k; };
    this.map = t(this.data); this.oilMap = t(this.oil); shared.uLamp.value = this.map; shared.uOil.value = this.oilMap; shared.uLampBox.value.set(x, z, w, d);
  }
  /** lamps: {x, z, power, reach}. blocked(x, z) is true where a wall stops the light. */
  light(lamps, blocked) {
    const { nx, nz, data } = this, I = new Float32Array(nx * nz), DX = new Float32Array(nx * nz), DZ = new Float32Array(nx * nz);
    for (const l of lamps) {
      const R = l.reach, i0 = Math.max(0, Math.floor(((l.x - R - this.x) / this.w) * nx)), i1 = Math.min(nx - 1, Math.ceil(((l.x + R - this.x) / this.w) * nx)), j0 = Math.max(0, Math.floor(((l.z - R - this.z) / this.d) * nz)), j1 = Math.min(nz - 1, Math.ceil(((l.z + R - this.z) / this.d) * nz));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const px = this.x + ((i + 0.5) / nx) * this.w, pz = this.z + ((j + 0.5) / nz) * this.d, dx = l.x - px, dz = l.z - pz, d = Math.hypot(dx, dz); if (d > R) continue;
        const f = 1 - d / R; let p = (l.power * f * f) / (0.35 + d * d * 0.45);
        if (blocked) { const steps = Math.ceil(d / 0.5); for (let s = 1; s < steps; s++) if (blocked(px + (dx * s) / steps, pz + (dz * s) / steps)) { p *= 0.12; break; } }
        const o = j * nx + i, k = p / Math.max(d, 0.6); I[o] += p; DX[o] += dx * k; DZ[o] += dz * k;
      }
    }
    for (let o = 0; o < I.length; o++) { const l = Math.max(I[o], 1e-4); data[o * 4] = Math.min(255, Math.sqrt(I[o] / 7) * 255); data[o * 4 + 1] = 127.5 + (DX[o] / l) * 127; data[o * 4 + 2] = 127.5 + (DZ[o] / l) * 127; data[o * 4 + 3] = 255; }
    this.field = I; this.map.needsUpdate = true;
  }
  /** How bright a place is, for the game to ask. */
  at(x, z) { const i = Math.floor(((x - this.x) / this.w) * this.nx), j = Math.floor(((z - this.z) / this.d) * this.nz); return this.field?.[j * this.nx + i] || 0; }
  /** Oily, foot-polished stone around these places. */
  shine(spots) {
    const { nx, nz, oil } = this; oil.fill(0);
    for (const l of spots) { const R = l.r, i0 = Math.max(0, Math.floor(((l.x - R - this.x) / this.w) * nx)), i1 = Math.min(nx - 1, Math.ceil(((l.x + R - this.x) / this.w) * nx)), j0 = Math.max(0, Math.floor(((l.z - R - this.z) / this.d) * nz)), j1 = Math.min(nz - 1, Math.ceil(((l.z + R - this.z) / this.d) * nz)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(l.x - this.x - ((i + 0.5) / nx) * this.w, l.z - this.z - ((j + 0.5) / nz) * this.d); if (d < R) { const o = (j * nx + i) * 4; oil[o] = Math.max(oil[o], (1 - d / R) * 255); } } }
    this.oilMap.needsUpdate = true;
  }
}
