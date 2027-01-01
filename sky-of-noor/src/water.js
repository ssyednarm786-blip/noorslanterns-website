// The mirror lake and the sky in it.
//
// The stars in the water are not a picture: every spot of the lake works out which piece of sky it sees, so a wake breaks
// the stars up and still water puts them back together. Islands, lanterns and the boat are drawn once more from below the
// water (a mirror picture), and bend in the same way.
import * as THREE from "three";
import { shared } from "../../game-kit/surfaces.js";
import { under, sky as light } from "../../game-kit/stage.js";

/** What the sky looks like in one direction. Used by the sky itself and by the lake. */
export const night = { top: { value: new THREE.Color("#04121f") }, mid: { value: new THREE.Color("#0b3344") }, low: { value: new THREE.Color("#3a7d84") }, glow: { value: new THREE.Color("#e3a452") }, bright: { value: 1 }, clouds: { value: 1 } };
const SKY = /* glsl */ `
uniform vec3 top,mid,low,glow; uniform float bright,clouds;
float kH(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float kStars(vec2 q,float k,float share,float r){ vec2 g=q*k,i=floor(g),f=fract(g)-.5; float a=kH(i); vec2 o=vec2(kH(i+7.3),kH(i+2.9))-.5; float d=length(f-o*.62),w=max(fwidth(g.x),fwidth(g.y))*.75; float s=r*(.45+.8*kH(i+4.4)); return smoothstep(s+w,s*.15,d)*step(1.-share,a)*min(1.,s/max(w,.0001))*(.72+.28*sin(uTime*(1.2+2.*a)+a*50.)); }
vec3 kSky(vec3 d){
  float h=max(d.y,0.); vec3 c=mix(low,mid,smoothstep(0.,.2,h)); c=mix(c,top,smoothstep(.12,.72,h));
  float side=max(0.,dot(normalize(vec3(d.x,0.,d.z)+1e-4),normalize(vec3(-.55,0.,-.83)))); c+=glow*(pow(side,3.)*.55+.1)*exp(-h*9.);
  c=mix(c,mix(low*.75,mid,.55),smoothstep(-.02,-.4,d.y)); // under the clouds
  vec2 q=d.xz/(1.+abs(d.y)); float band=dot(q,normalize(vec2(.62,.78)))+.1; vec2 along=vec2(dot(q,normalize(vec2(-.78,.62))),band);
  float dust=texture2D(uNoise,along*vec2(.7,1.5)).r*.6+texture2D(uNoise,along*vec2(1.9,3.1)+.3).a*.4; float river=exp(-band*band*22.)*smoothstep(.28,.72,dust)*smoothstep(.02,.35,h);
  c+=(vec3(.10,.25,.29)*river+vec3(.30,.27,.16)*river*river)*bright;
  float up=smoothstep(.015,.2,h)*bright; c+=vec3(.92,1.,1.02)*(kStars(q,26.,.17,.085)*1.9+kStars(q+3.1,58.,.12+.45*river,.1)*.85)*up+vec3(1.25,.98,.56)*kStars(q+9.7,11.,.13,.055)*3.4*up;
  float cl=smoothstep(.5,.8,texture2D(uNoise,q*.62+uTime*.0007).r*.62+texture2D(uNoise,q*1.9-uTime*.0011).a*.38)*smoothstep(.5,.05,h)*smoothstep(0.,.05,h)*clouds; c=mix(c,low*.8+glow*.16*side,cl*.42);
  vec3 mo=normalize(vec3(.42,.46,-.79)); float a=length(d-mo),b=length(d-normalize(mo+vec3(-.021,.013,0.))); c+=vec3(1.7,1.5,1.05)*smoothstep(.041,.037,a)*smoothstep(.034,.038,b)+vec3(.2,.18,.11)*exp(-a*11.);
  return c;
}`;

export function makeNightSky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(235, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...shared, ...night }, vertexShader: "varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: /* glsl */ `uniform sampler2D uNoise; uniform float uTime; varying vec3 p; ${SKY} void main(){ gl_FragColor=vec4(kSky(normalize(p)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); m.frustumCulled = false; m.renderOrder = -5; return m;
}

/** Draws the world as the lake sees it. */
export class Mirror {
  constructor(stage) { this.stage = stage; const deep = stage.q.name === "high" ? 0.6 : stage.q.name === "medium" ? 0.5 : 0.4; this.share = deep; this.target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.cam = new THREE.PerspectiveCamera(); this.cam.layers.enable(1); this.matrix = new THREE.Matrix4(); this.plane = new THREE.Plane(); }
  size() { const s = this.stage, k = s.ratio * this.share; this.target.setSize(Math.max(4, Math.floor(s.w * k)), Math.max(4, Math.floor(s.h * k))); }
  draw(hide) {
    const { r, scene, cam } = this.stage, c = this.cam, d = new THREE.Vector3(); cam.updateMatrixWorld(); cam.getWorldDirection(d); c.position.set(cam.position.x, -cam.position.y, cam.position.z); c.up.set(0, 1, 0); c.lookAt(c.position.x + d.x, c.position.y - d.y, c.position.z + d.z); c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.projectionMatrix.copy(cam.projectionMatrix);
    // A little wider than the screen, so that a wave near the edge still finds something to show.
    c.projectionMatrix.elements[0] /= 1.06; c.projectionMatrix.elements[5] /= 1.06; c.projectionMatrix.elements[9] = -c.projectionMatrix.elements[9];
    this.matrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // Only what is above the water.
    const p = this.plane.set(new THREE.Vector3(0, 1, 0), 0.0).clone().applyMatrix4(c.matrixWorldInverse), k = new THREE.Vector4(p.normal.x, p.normal.y, p.normal.z, p.constant), e = c.projectionMatrix.elements, q = new THREE.Vector4((Math.sign(k.x) + e[8]) / e[0], (Math.sign(k.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); k.multiplyScalar(2 / k.dot(q)); e[2] = k.x; e[6] = k.y; e[10] = k.z + 1; e[14] = k.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    for (const o of hide) o.visible = false; const was = r.getClearAlpha(), color = r.getClearColor(new THREE.Color()); r.setClearColor(0, 0); r.setRenderTarget(this.target); r.clear(); r.info.reset(); r.render(scene, c); this.stats = { calls: r.info.render.calls, triangles: r.info.render.triangles }; r.setRenderTarget(null); r.setClearColor(color, was); for (const o of hide) o.visible = true;
  }
}

const SEE = /* glsl */ `uniform sampler2D uUnder,uDeep; uniform vec4 uLens; float deepAt(vec2 u){ float z=texture2D(uDeep,u).r; return uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); }`;
/** The slope of the water at a place: the waves around the player, and a breath of movement everywhere else. */
const SLOPE = /* glsl */ `uniform sampler2D uWave,uNoise; uniform vec3 uWaveBox; uniform float uTime,uStir;
vec3 kWave(vec2 p){ vec2 u=(p-uWaveBox.xy)/uWaveBox.z; vec2 e=min(u,1.-u); return texture2D(uWave,u).rgb*smoothstep(0.,.06,min(e.x,e.y)); }
vec2 kSlope(vec2 p){ vec2 n=(texture2D(uNoise,p*.09+vec2(uTime*.006,uTime*.004)).gb-.5)*.02+(texture2D(uNoise,p*.31-vec2(uTime*.011,-uTime*.007)).gb-.5)*(.007+uStir*.085); return kWave(p).rg+n; }`;
export const lakeUniforms = { uWave: { value: null }, uWaveBox: { value: new THREE.Vector3(0, 0, 1) }, uStir: { value: 0 }, uMirror: { value: null }, uMirrorM: { value: new THREE.Matrix4() }, uWakeUp: { value: new THREE.Vector4(0, 0, -1, 0) } };

export function lakeMaterial(q) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared, ...under, ...light, ...night, ...lakeUniforms, uFog: { value: new THREE.Color("#5f979a") } }, transparent: true, depthWrite: false, depthTest: !q.post,
    vertexShader: /* glsl */ `varying vec3 vW; varying vec4 vC,vR; varying float vZ; uniform mat4 uMirrorM; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vR=uMirrorM*w; vec4 m=viewMatrix*w; vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }`,
    fragmentShader: /* glsl */ `${q.post ? SEE : ""} ${SLOPE} ${SKY} uniform sampler2D uMirror,uLamp; uniform vec4 uLampBox,uWakeUp; uniform vec3 uKey,uKeyDir,uSky,uLampColor,uFog; uniform float uLit; varying vec3 vW; varying vec4 vC,vR; varying float vZ;
      void main(){
        vec2 s=kSlope(vW.xz); float far=length(vW.xz-cameraPosition.xz); s*=1.-smoothstep(25.,90.,far)*.8; vec3 n=normalize(vec3(-s.x,1.,-s.y)),e=normalize(cameraPosition-vW),r=reflect(-e,n); r.y=abs(r.y);
        float nv=max(dot(n,e),0.),f=mix(.5,.97,pow(1.-nv,2.2));
        vec3 up=kSky(normalize(r)); vec2 uv=vR.xy/vR.w; vec2 push=s*vec2(-.55,.75)*(6./(6.+vZ*.35)); vec4 m=texture2D(uMirror,uv+push); vec3 mirror=up*(1.-m.a)+m.rgb;
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz+s*3.-uLampBox.xy)/uLampBox.zw).r,2.)*3.*uLit; vec3 h=normalize(uKeyDir+e); float glint=pow(max(dot(n,h),0.),160.);
        vec3 body=vec3(.004,.052,.066)+vec3(.0,.03,.035)*max(0.,s.x*2.+s.y*3.)+lamp*vec3(.12,.16,.12);
        ${q.post ? `vec2 at=vC.xy/vC.w*.5+.5; float d=deepAt(at); if(d<vZ-.02) discard; float way=d-vZ; vec2 bend=at+s*clamp(way,0.,1.2)*.11; float d2=deepAt(bend); if(d2<vZ){ bend=at; d2=d; } way=d2-vZ; vec3 pass=exp(-way*vec3(2.4,.8,.7)); vec3 c=texture2D(uUnder,bend).rgb*pass*vec3(.75,1.,.98)+body*(1.-pass); f*=mix(.35,1.,smoothstep(0.,1.1,way)); float edge=1.-smoothstep(0.,.1,d-vZ);`
      : `vec3 c=body; float edge=0.;`}
        c=mix(c,mirror,f)+uKey*glint*.2+lamp*.03; c+=edge*(uSky*.3+lamp*.35+uKey*.03);
        // the light that runs over the lake when the star wakes
        if(uWakeUp.z>=0.){ float w=distance(vW.xz,uWakeUp.xy)-uWakeUp.z*13.; c+=vec3(1.,.72,.32)*(exp(-w*w*.18)*1.1+smoothstep(0.,-14.,w)*.05)*uWakeUp.w*(.6+.8*texture2D(uNoise,vW.xz*.12+uTime*.02).a); }
        vec3 mist=mix(uFog,low*.9+glow*.12,.35); c=mix(c,mist,smoothstep(34.,120.,far)*.92);
        gl_FragColor=vec4(c,${q.post ? "1." : "clamp(.72+f*.3,0.,1.)"});
        ${q.post ? "" : "#include <tonemapping_fragment>\n#include <colorspace_fragment>"}
      }`,
  });
}

/** The secret of the lake: a star under every hidden stone, and the fish that look like one. Drawn on the water, and broken up by it. */
export function echoMaterial(q) {
  return new THREE.ShaderMaterial({
    uniforms: { ...shared, ...under, ...lakeUniforms }, transparent: true, depthWrite: false, depthTest: !q.post, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: /* glsl */ `attribute vec4 iEcho; varying vec2 vP; varying vec4 vC,vE; varying vec3 vW; varying float vZ; void main(){ vP=position.xz*2.; vE=iEcho; vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vec4 m=viewMatrix*w; vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }`,
    fragmentShader: /* glsl */ `${q.post ? SEE : ""} ${SLOPE} varying vec2 vP; varying vec4 vC,vE; varying vec3 vW; varying float vZ;
      float star(vec2 p,float R){ vec2 a=abs(p); float sq=max(a.x,a.y); vec2 b=abs(vec2(p.x+p.y,p.x-p.y))*.7071; return min(sq,max(b.x,b.y))-R; }
      void main(){ if(vE.x<.01) discard; ${q.post ? "if(deepAt(vC.xy/vC.w*.5+.5)<vZ-.03) discard;" : ""} vec2 s=kSlope(vW.xz)*(1.+uStir*3.); vec2 p=vP+s*1.7; float l=length(p),g=0.; vec3 c=vec3(1.,.56,.15);
        if(vE.y<.5){ float d=star(p,.44); g=smoothstep(.05,0.,abs(d))*1.15+smoothstep(.02,-.03,d)*.2+smoothstep(.03,0.,abs(star(p,.22)))*.8+exp(-l*4.5)*.85+smoothstep(.022,0.,abs(l-.76))*.5; }
        else { float a=vE.z,co=cos(a),si=sin(a); vec2 k=vec2(co*p.x-si*p.y,si*p.x+co*p.y); float w=sin(k.y*7.+uTime*5.)*.06*(1.-k.y); k.x+=w; float body=length(k*vec2(2.5,1.05)-vec2(0.,.12)),tail=max(abs(k.x)-(-.42-k.y)*.75,max(k.y+.42,-.78-k.y)); g=smoothstep(.5,.38,body)*.5+smoothstep(.06,0.,abs(body-.46))*.8+smoothstep(.03,-.03,tail)*.55+exp(-l*4.)*.35; c=vec3(1.,.66,.24); }
        gl_FragColor=vec4(c*g*vE.x*1.25*smoothstep(1.,.8,l),1.); }`,
  });
}
/** A soft round shadow under the player, or a ring of light on the water. It shows where the next step lands. */
export function markMaterial(q) { return new THREE.ShaderMaterial({ uniforms: { uOn: { value: 1 }, uWet: { value: 0 } }, transparent: true, depthWrite: false, depthTest: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: "varying vec2 p; void main(){ p=position.xz*2.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `varying vec2 p; uniform float uOn,uWet; void main(){ float l=length(p); float a=smoothstep(1.,.1,l)*.62*uOn*(1.-uWet),r=smoothstep(.14,0.,abs(l-.72))*.55*uOn*uWet; gl_FragColor=vec4(vec3(.75,.95,.95)*r${q.post ? "*.5" : ""},a); }` }); }
/** A column of starlight, brighter where dust drifts through it. */
export function shaftMaterial(q) { return new THREE.ShaderMaterial({ uniforms: { ...shared, ...under, uOn: { value: 0 } }, transparent: true, depthWrite: false, depthTest: !q.post, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, vertexShader: "varying vec2 u; varying vec4 vC; varying float vZ,vE; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(position,1.); vE=abs(normalize(normalMatrix*normal).z); vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }", fragmentShader: `${q.post ? SEE : ""} uniform sampler2D uNoise; uniform float uTime,uOn; varying vec2 u; varying vec4 vC; varying float vZ,vE; void main(){ ${q.post ? "if(deepAt(vC.xy/vC.w*.5+.5)<vZ) discard;" : ""} float n=texture2D(uNoise,vec2(u.x*2.,u.y*.5-uTime*.03)).r; float a=pow(vE,2.2)*smoothstep(0.,.12,u.y)*smoothstep(1.,.7,u.y)*(.35+n)*uOn; gl_FragColor=vec4(vec3(1.,.8,.45)*a*.34,1.); }` }); }
