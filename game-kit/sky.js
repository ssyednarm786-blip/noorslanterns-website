// The sky: a ball around the world with sun glow, soft clouds, stars and a thin moon.
import * as THREE from "three";

export function makeSky() {
  const u = { top: { value: new THREE.Color() }, low: { value: new THREE.Color() }, sun: { value: new THREE.Color() }, dir: { value: new THREE.Vector3(-1, 0.3, 0.3) }, night: { value: 0 }, t: { value: 0 }, tN: { value: null } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(230, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: u, vertexShader: "varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: /* glsl */ `varying vec3 p; uniform vec3 top,low,sun,dir; uniform float night,t; uniform sampler2D tN;
      void main(){ vec3 d=normalize(p); float h=max(d.y,0.); vec3 c=mix(low,top,pow(smoothstep(0.,.75,h),.55)); float s=max(dot(d,normalize(dir)),0.); c+=sun*(pow(s,6.)*.28+pow(s,48.)*.5)*(1.-night*.9);
        vec2 q=d.xz/(d.y+.22); float cl=smoothstep(.5,.78,texture2D(tN,q*.055+t*.0009).r*.65+texture2D(tN,q*.17-t*.0014).a*.35)*smoothstep(.02,.25,d.y); c=mix(c,mix(low*1.12+sun*.12,top*1.25,night),cl*.5);
        vec2 g=vec2(atan(d.z,d.x)*42.,d.y*66.),i=floor(g),f=fract(g)-.5; float r=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453); vec2 o=vec2(fract(r*17.),fract(r*41.))-.5; c+=vec3(.85,.93,1.)*smoothstep(.09,0.,length(f-o*.7))*step(.82,r)*night*smoothstep(.05,.3,d.y)*(.7+.3*sin(t*2.+r*60.))*1.3;
        vec3 mo=normalize(vec3(-.35,.42,-.84)); float a=length(d-mo),b=length(d-normalize(mo+vec3(.022,.012,.0))); c+=vec3(1.5,1.4,1.1)*smoothstep(.043,.04,a)*smoothstep(.036,.04,b)*smoothstep(.35,.8,night)+vec3(.25,.24,.18)*exp(-a*14.)*night;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  m.frustumCulled = false; m.renderOrder = -5; m.userData = u; return m;
}
