const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./paper-lcbT28Ff.js","./stills-Cre1Arnh.js","./index-SNRfORPW.js","./three-renderer-CrFyxZVX.js","./three-core-9dNCq3Xj.js","./index-B1mBQfnQ.css"])))=>i.map(i=>d[i]);
var St=Object.defineProperty;var Tt=(e,t,n)=>t in e?St(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ie=(e,t,n)=>Tt(e,typeof t!="symbol"?t+"":t,n);import{m as k,s as M,T as Fe,t as L,L as G,p as Pt,w as D,a as zt,O as Ye,c as Ct,b as ze,l as At,d as It,r as me,e as Rt,f as Xe,g as pt,h as Qe,i as Dt,j as ue,n as Ke,k as Ft,o as ht,q as Et,u as Ne,v as Oe,E as Lt,x as _t,y as Ut,P as Wt,z as Ze,_ as Gt}from"./index-SNRfORPW.js";import{m as Vt,s as Nt}from"./layer-DKppMP84.js";import{W as Ot}from"./three-renderer-CrFyxZVX.js";import{l as jt}from"./props-Bhj73ehx.js";import{d as Ht}from"./dawn-B8QXHl3A.js";import{_ as qt,a as Bt,b as $t,c as Yt,d as Xt,e as Qt,i as mt,q as ke,f as Kt,g as Zt,p as Jt,h as en,j as tn,k as nn,m as on}from"./banks.frag-DTE4tSCG.js";import{b$ as an,$ as sn,cD as Ce,g as N,ak as H,D as J,bo as rn,bs as je,an as oe,e as q,av as pe,cm as ln,V as Z,cS as He,cX as cn,cc as Je,cH as un,cn as Ie,cw as fn,bE as dn,bJ as vn,n as pn,ab as hn,a3 as mn,a as Ee,ah as gn,M as yn,B as wn,q as xn,cT as bn,cy as Mn,P as kn,L as Sn}from"./three-core-9dNCq3Xj.js";const Tn=L([0,1.31],[2.35,1.47],[4.6,.93],[6.38,1.24],[8,.79],[10.55,1.15],[12.4,.85],[14.3,1.04],[15.78,.75],[17.6,1.03],[19,.88],[20.87,1.27],[22.8,.99],[26.7,1.26]),Pn=L([0,2.44],[.95,2.21],[2.35,1.52],[2.9,1.67],[4.55,3.21],[5.67,3.73],[6.88,2.48],[7.53,2.85],[8.75,5.12],[10.52,2.83],[11.6,2.25],[12.67,4.57],[14.28,2.56],[15.86,4.87],[16.72,3.5],[17.6,2.24],[18.84,3.94],[19.95,3.43],[21.11,2.65],[22.51,2.84],[23.48,2.79],[24.8,2.76],[26.77,1.64],[28,1.62]),zn=L([0,.218],[.85,.196],[2.33,.13],[3.7,-.028],[5.1,.05],[6.75,-.094],[8.47,0],[10.1,.129],[11.8,-.109],[13.22,-.02],[14.23,.087],[15.9,0],[17.68,-.108],[19.38,.055],[21.3,-.06],[G,0]),Cn=L([0,.002],[1.08,-.064],[2.28,-.372],[2.74,-.29],[3.94,.071],[5.44,-.012],[6.97,-.1],[8.34,0],[10.1,-.037],[11.62,.047],[13.24,.021],[14.29,-.071],[15.63,.04],[17.7,-.055],[19.3,.018],[20.98,-.065],[22.2,.085],[G,0]),Re=L([0,0],[2.2,.7],[4.4,5],[6.1,12],[7.6,20],[9.9,38],[11.6,58],[13.7,77],[15.97,116],[17.54,132],[19.36,150],[Fe,158],[22.43,165],[G,166.6]),An=L([19.52,3.2],[20.92,2.11],[21.55,1.13],[21.95,.53],[22.4,.175],[22.73,.055],[23.18,.021],[24.73,.095],[26.8,.33]),In=L([21,.11],[22.8,-.085],[23.64,.04],[26.96,.393]),Rn=L([18.7,0],[20.55,-.075],[21.45,-.136],[21.94,-.07],[22.4,-.021],[23.16,.012],[26.81,-.018]),ae=2.89*.82,Dn=L([22.73,0],[G,.065],[23.42,.36],[23.95,.19],[24.78,0]);function Fn(e){const t=Dn(e),n=.457+.382*Math.cos(t)-.007*Math.sin(t),a=.007*(1-Math.cos(t))-.382*Math.sin(t),o=Math.atan2(a,n);return{knee:t,hip:o,ankle:-o-t,height:.081+Math.hypot(n,a)}}function Se(e,t,n=e,a=0,o=0){const s=t>Pt?1:0,{intro:r,end:i}=zt(e),d=1-M(1.1,3.63,e),c=D(e,2.45,4.7,19.7,22.9),u=D(e,Ye-1.13,Ye+.42,16.36,17.52),h=M(17.78,19.2,e),l=M(20.67,22.76,e),f=Fn(e),p=D(e,20.82,22.04,22.67,24.87),x=M(20.93,21.68,e),b=.72*Math.max(0,G-Math.max(e,Fe))**2,g=D(e,.75,2.26,2.9,4.07),v=g*(1-M(.44,1.02,t)),m=M(24.11,26.22,e),y=Math.min(.65+.31*c,.93*t+.01+c*.125),w=k(.35*t+.56,Math.min(.62,t*1.08),m),S=k(y,Math.min(1,w),Math.max(l,g)),C=Math.max(1-M(.45,1.72,e),m),A=s?k(1,Math.min(1,t/1.6),C):S,F=Tn(e)*A*(1-.15*v),P=M(21.4,G,e)*(1-M(26,27.3,e)),E=.025*Math.sin(n*1.12)*c,z=Pn(e)+.015*Math.sin(n*.81)*P+E,_=-.016*a-.031*Math.sin(e*.97)*c,U=Rn(e)-.013*o,O=An(e)+.94+o*.026+.033*(1-s)*m,ee=.012*Math.sin(n*.87)*P,B=-.05*a-k(.155*m,In(e),s)+ee,V=(zn(e)*k(.32+1.58*g,1,s)-.012*a)*t,$=.014*Math.sin(n*1.48)*d+.016*Math.sin(n*1.85)*c,te=Cn(e)+$-.105*(1-s)*d*(1-g)+.012*o,le=k(B+(V-_)*z/F+.061*v,0,l),Ae=k(O+(te-U)*z/F+.201*v,f.height+b,x);return{t:e,clock:n,aspect:t,panX:a,panY:o,wide:s,intro:r,end:i,rush:c,tunnel:u,gate:h,ground:l,near:g,reach:v,focal:F,distance:z,axisX:_,axisY:U,shift:B,eye:O,worldX:le,worldY:Ae,plant:f,follow:0,travel:Re(e),gateDepth:Re(Fe)-Re(e),aperture:M(3.3,4.85,e),lift:b,updraft:p}}const Le=ae+.48,En=L([0,0],[.32,.081],[.55,.27],[.75,.63],[.93,.977],[1,1]),Ln=L([0,0],[.29,.026],[.58,.35],[.7,.46],[.8,.31],[.91,.09],[1,0]);function _n(e,t,n,a){if(e.follow=t,t===0)return;const o=Ct({progress:0,speed:0,panX:e.panX,panY:e.panY,time:n,reduced:a},e.aspect).path,s=M(0,.82,t),r=M(.37,1,t);e.shift=k(e.shift,o.shift,M(.12,.59,t))-Ln(t),e.eye=k(e.eye,o.eye,s)+.096*Math.sin(s*Math.PI),e.distance=k(e.distance,ae-Le-o.distance,En(t)),e.focal=k(e.focal,o.focal,M(.21,1,t)),e.axisX=k(e.axisX,o.yaw,r),e.axisY=k(e.axisY,.5-o.horizon,r)}const Un="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-flask-BIOzlWbY.bin",Wn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-eye-hXglo_lf.webp",Gn=ze()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-eye-lite-BA37fbMM.webp":Wn,Vn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-vapor-uEr4JoFg.webp",Nn=ze()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-vapor-lite-Dn5Ojnf0.webp":Vn,et={dawn:Ht,eye:Gn,vapor:Nn,sylph:Qt},_e={arcade:Xt,eden:Yt,marble:$t,roses:Bt,wisteria:qt};async function gt(e,t,n){await Promise.all(Object.entries(t).map(async([a,o])=>{const s=await It(o),r=e[a];r.image=s,r.needsUpdate=!0,n()}))}function On(){const e={};for(const c of Object.keys({...et,..._e}))e[c]=new an;e.marble.wrapT=sn;const t=Object.keys(e).length;let n=0,a;function o(){n++,a==null||a(n/t)}let s;const r=()=>s??(s=jn(e,o)),i=Promise.all([At(),gt(e,et,o)]).then(([c])=>({actor:c,art:e,landingAssets:r}));async function d(c){a=c;try{a(n/t),await Promise.all([i,r()])}finally{a=void 0}}return{flight:i,preload:d}}async function jn(e,t){const[n]=await Promise.all([jt(Un),gt(e,_e,t)]),a=Object.keys(_e).map(o=>e[o]);return{flask:n,textures:a}}const Hn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-stills-tall-0-BzQq9NQA.jpg",qn=ze()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-stills-tall-0-lite-0kRbDZ6I.webp":Hn,Bn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-stills-wide-0-Dd5m4Vfq.jpg",$n=ze()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-stills-wide-0-lite-DLHmEd1L.webp":Bn,Yn=`varying vec2 vUv;
uniform sampler2D uImage;
uniform sampler2D uGlow;
uniform vec2 uView;
uniform vec4 uStage;
uniform vec2 uAxis;
uniform vec2 uGuide;
uniform float uWide;

vec4 bloom(float level) {
  vec2 d = 1.37 * exp2(level) / uView;
  return .25 * (textureLod(uGlow, vUv + d, level) + textureLod(uGlow, vUv - d, level)
    + textureLod(uGlow, vUv + vec2(d.x, -d.y), level)
    + textureLod(uGlow, vUv + vec2(-d.x, d.y), level));
}

void main() {
  float rush = uStage.z;
  float tunnel = uStage.w;
  vec2 centered = vUv - .5;
  vec2 p = centered - uAxis;
  float radius = length(p);
  vec4 source = texture2D(uImage, vUv);
  vec3 base = source.rgb;
  float speed = source.a * rush * smoothstep(.129, .578, radius);
  if (speed > .015) {
    // Expose outwards from the vanishing point; the face at the centre
    // stays sharp even on the widest lens.
    vec3 sampleSum = vec3(0.);
    float jitter = fract(dot(gl_FragCoord.xy, vec2(.75488, .56984)));
    vec2 stride = p * speed * (.004 + .006 * tunnel);
    for (int i = 0; i < 7; i++) {
      sampleSum += texture2D(uImage, vUv - stride * (float(i) + jitter - 1.)).rgb;
    }
    base = mix(base, sampleSum / 7., speed * .83);
    base.r = mix(base.r, texture2D(uImage, vUv + .39 * stride).r, .54 * speed);
    base.b = mix(base.b, texture2D(uImage, vUv - .39 * stride).b, .54 * speed);
  }

  vec4 glow = bloom(.37) * .21 + bloom(1.93) * .34 + bloom(3.75) * .32;
  float strength = mix(.137, .41 + .84 * tunnel + .12 * rush, source.a);
  vec3 color = base + glow.rgb * strength * (1. - base);
  float shadeBehind = smoothstep(.012, .37, glow.a) * source.a;
  color = mix(color, vec3(.047, .041, .139), shadeBehind * (.14 + .47 * tunnel));
  color *= 1. - (.338 + .11 * tunnel) * smoothstep(.05, .5, dot(centered, centered));
  vec2 title = mix(vec2(.5, .766), vec2(.244, .524), uWide);
  vec2 offset = (vUv - title) / mix(vec2(.56, .175), vec2(.273, .33), uWide);
  vec2 toGuide = (vec2(vUv.x, 1. - vUv.y) - uGuide) * vec2(uView.x / uView.y, 1.);
  float mask = smoothstep(.047, .162, length(toGuide)) * source.a;
  float shade = (uStage.x * .27 + uStage.y * .73) * exp(-dot(offset, offset) * .89) * mask;
  color = mix(color, vec3(.027, .029, .145), shade);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  color += (grain - .5) * .006;
  gl_FragColor = vec4(color, 1.);
}
`,Xn=`varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uView;

vec4 bright(vec2 d) {
  vec4 c = texture2D(uImage, vUv + d / uView);
  float energy = smoothstep(.47, 1., dot(c.rgb, vec3(.21, .67, .12)));
  return vec4(c.rgb * energy, 1. - c.a);
}

void main() {
  // Downsample the character matte with the highlights. Its soft boundary
  // separates the inked outline from fast moving metal behind it.
  vec4 glare = bright(vec2(-1., -1.)) + bright(vec2(1., -1.))
             + bright(vec2(-1., 1.)) + bright(vec2(1., 1.));
  gl_FragColor = glare * .25;
}
`,Qn=`attribute vec4 seed;
attribute vec4 phase;
uniform float uTime;
uniform float uClock;
uniform float uTravel;
uniform float uRush;
uniform float uUpdraft;
uniform float uRelease;
uniform float uLift;
uniform float uWide;
uniform float uGround;
uniform vec2 uView;
uniform vec2 uPan;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

const float tau = 6.283185;
mat2 rotate(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

#if defined(UPDRAFT) || defined(WISP) || defined(POLLEN)
float flowTime() {
  return .38 * (uTime - 22.) + .62 * uClock - .54 * uRelease;
}

// Two rising currents unfurl on either side. A third curves in under
// the soles, descending with them as the last of the lift dies away.
vec3 current(float lane, float u) {
  float time = flowTime();
  float lift = uLift * inversesqrt(1. + .42 * uLift * uLift);
  float under = step(1.5, lane);
  float sweep = .93 * time + 6.35 * u + 2.33 * lane;
  float angle = sweep + .36 * sin(5. * u + lane) + under * 1.16;
  float radius = .21 + .44 * u + .76 * u * u + .17 * sin(4.2 * u + .5 * lane);
  float height = .054 + u * (.83 + 1.16 * u + .54 * lift);
  height += .18 * sin(7. * u - 1.8 * time + 3.2 * lane) * sin(3.14159 * u);
  float support = .87 * lift * uUpdraft;
  radius = mix(radius, .96 - .55 * sin(3.14 * u), under);
  height = mix(height, .062 + support + 1.05 * (u - .32) * (u - .32), under);
  radius += uRelease * (.57 + .24 * u);
  return vec3(radius * sin(angle), height, -uGround + .73 * radius * cos(angle));
}
#endif

void main() {
  float aspect = uView.x / uView.y;
  float t = uClock;
  float rush = uRush;
  float angle = tau * seed.x;
  float wave = sin(t * (1.1 + phase.w) + angle);
  float land = smoothstep(16., 20.6, uTime);
  vec3 p = position;
  vUv = uv;
  vFocus = phase.x;
  vec3 gold = vec3(1., .761, .383);
  vec3 ice = vec3(.52, .847, 1.);
  float size = seed.w * seed.w;
  float intensity = .75 + .25 * wave;
  float period = fract(seed.z + uTravel * .048 + .008 * t);
  float d = .27 + 16. * (1. - period);
  float fade = smoothstep(.02, .25, period) * (1. - smoothstep(.935, 1., period));
  vec2 base = vec2((seed.x - .5) * 12., (seed.y - .5) * 8.);
  vec2 drift = vec2(.074 * cos(t * .7 + seed.z * tau), .09 * wave);
  vec3 pos;
  vec4 clip;
  #if defined(UPDRAFT) || defined(POLLEN)
    float lane = float(gl_InstanceID % 3);
    float age = fract(seed.z + (flowTime() + 1.) * (.21 + .16 * phase.y));
    pos = current(lane, age);
    vec3 eddy = vec3(cos(angle + t), .78 * wave, sin(angle + t));
    fade = smoothstep(0., .14, age) * (1. - smoothstep(.79, 1., age)) * uUpdraft;
  #endif
  #ifdef STARS
    vec3 tint = mix(ice, gold, smoothstep(.21, .75, phase.z + .29 * land));
    float scale = .017 + .11 * pow(size, 4.);
    float energy = mix(.38 + .56 * size, .68, rush);
    float dust = step(.89, phase.x);
    base += drift + vec2(-.12, .97) * uTime * (1. - rush) * (1. - land);
    base -= .18 * uPan;
    vec2 at = base + vec2(0., land * .13 * sin(t * .58 + angle));
    if (gl_InstanceID > 355) fade *= 1. - land;
    clip = projectionMatrix * vec4(at, -d, 1.);
    float pixel = clamp(scale / d, .0019, .019);
    vec2 halo = position.xy * (1. + 1.7 * dust) * pixel;
    clip.xy += halo * clip.w * vec2(2. / aspect, 2.);
    vColor = vec4(tint, fade * energy * intensity);
  #elif defined(STREAKS)
    float run = fract(seed.y + uTravel * .043 + t * .088);
    float distance = 15.2 * (1. - run) + .46;
    float radius = .78 + 3.41 * seed.z;
    vec2 radial = vec2(cos(angle), sin(angle));
    vec2 through = radius * radial;
    float lengthwise = (.37 + 2.26 * size) * rush;
    vec2 normal = vec2(radial.y, -radial.x);
    clip = projectionMatrix * vec4(through + .008 * normal * position.y,
      -distance - position.x * lengthwise, 1.);
    float glow = smoothstep(.15, .41, run) * (1. - smoothstep(.86, .985, run));
    float bright = glow * (.085 + .25 * phase.w) * rush;
    if (gl_InstanceID < 7) {
      float age = fract(phase.y + t * .066);
      vec2 comet = vec2(phase.x * aspect - aspect * .25, .14 + seed.z * .55);
      comet -= vec2(.94, .49) * age;
      vec2 delta = rotate(.48) * vec2(.12 + .23 * phase.w, .00175) * position.x;
      delta += vec2(-.001, .00176) * position.y;
      clip = vec4((comet + delta) * vec2(2. / aspect, 2.), .998, 1.);
      bright = .69 * smoothstep(.02, .27, age) * (1. - smoothstep(.6, .97, age))
        * (1. - smoothstep(2.4, 3.94, uTime));
    }
    vColor = vec4(mix(ice, vec3(1., .6, .63), phase.z), bright);
  #elif defined(POLLEN)
    pos += eddy * (.02 + .12 * phase.z + .28 * uRelease);
    pos.y = max(.014, pos.y);
    float sparkle = .5 + .5 * sin(5. * t + angle);
    float scale = .014 + .032 * size + .027 * step(.9, phase.x);
    clip = projectionMatrix * viewMatrix * vec4(pos + scale * p, 1.);
    vColor = vec4(1., .82, .46, fade * (.37 + .63 * sparkle));
  #elif defined(WISP)
    // Extrude perpendicular to the projected curve so it tapers even
    // as the wind turns behind her. Keep the curve's true depth.
    float lane = float(gl_InstanceID % 3);
    float strand = float(gl_InstanceID / 3);
    float u = uv.x;
    vec3 center = current(lane, u);
    vec4 origin = projectionMatrix * viewMatrix * vec4(center, 1.);
    vec4 next = projectionMatrix * viewMatrix * vec4(current(lane, u + .002), 1.);
    vec2 tangent = (next.xy / next.w - origin.xy / origin.w) * uView;
    vec2 normal = normalize(vec2(-tangent.y, tangent.x));
    float lengthwise = sin(3.14159 * u);
    float glint = .5 + .5 * sin(12.3 * u - 2.6 * t + lane);
    float trail = lengthwise * (.3 + .7 * glint);
    float width = (.011 + .034 * trail) * mix(1., .24, strand);
    float offset = strand * (.016 + .026 * glint) * sin(9. * u - t + lane);
    clip = origin;
    clip.xy += normal * (width * p.y + offset) * clip.w * vec2(2. / aspect, 2.);
    float glow = trail * uUpdraft * (1. - uRelease) * mix(1., .68, strand);
    vColor = vec4(mix(vec3(1., .42, .57), vec3(1., .83, .42), glint), glow);
  #else
    float spin = t * (1.2 + seed.x * 1.34) + angle + uTravel * .31;
    float tilt = sin(phase.x * 23. + t * .72);
    p.z += .7 * p.x * p.x + .97 * p.y * p.y + .18 * p.y;
    p.x *= 1. + .46 * p.y;
    p.y *= .72;
    p.yz = rotate(spin) * p.yz;
    p.xz = rotate(1.17 * tilt) * p.xz;
    p.xy = rotate(spin * .66 + phase.w * tau) * p.xy;
    float scale = .039 + size * .12;
    vec3 tint = mix(vec3(1., .207, .425), vec3(1., .802, .737), phase.x);
    #ifdef UPDRAFT
      pos += eddy * (.035 + .17 * seed.y + .22 * uRelease);
      pos.x += uRelease * (.13 + .47 * phase.z);
      pos.y = max(.036, pos.y + .18 * phase.w - uRelease * uRelease * .74);
      tint = mix(tint, vec3(1., .82, .45), smoothstep(.53, .89, phase.z));
      scale = .037 + .07 * size;
      clip = projectionMatrix * viewMatrix * vec4(pos + p * scale, 1.);
      vFocus = 0.;
    #else
      float age = fract(seed.y + t * (.026 + .06 * phase.y));
      base.y = 5. * (.5 - age) + .56 * sin(angle + t * .54);
      base.x += .4 * tilt - age * .84;
      base += drift - .17 * uPan;
      float reveal = smoothstep(14.46, 18.33, uTime);
      fade *= smoothstep(.01, .15, age) * (1. - smoothstep(.88, 1., age));
      fade *= 1. - .86 * rush * (1. - reveal);
      vec2 screen = (projectionMatrix * vec4(base, -d, 1.)).xy * vec2(.5 * aspect, .5) / d;
      float title = 1. - smoothstep(.2, 2., uTime);
      vec2 target = vec2(-aspect * .238 * uWide, .25 - .22 * uWide);
      fade *= 1. - title * (1. - smoothstep(.14, .39, length((screen - target) * vec2(1., 1.6))));
      fade *= 1. - .84 * (1. - smoothstep(.02, .23, length(screen)));
      vFocus = smoothstep(.71, .99, period);
      scale *= 1. + .55 * vFocus;
      pos = vec3(base, -d);
      clip = projectionMatrix * vec4(pos + p * scale, 1.);
    #endif
    tint *= .923 + .108 * cos(spin);
    tint += vec3(.115, .107, .19) * (1. - land);
    vColor = vec4(tint, fade);
  #endif
  gl_Position = clip;
}
`,Kn=`varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

void main() {
  vec2 p = 2. * vUv - 1.;
  float opacity = vColor.a;
  vec3 color = vColor.rgb;
  #if defined(STARS) || defined(POLLEN)
    float dist = dot(p, p);
    float spike = pow(max(0., 1. - sqrt(abs(p.x * p.y)) * 3.2), 3.);
    float radiance = exp(-6. * dist) + 1.5 * exp(-39. * dist);
    if (vFocus > .89) {
      radiance = exp(-23. * dist) + 1.17 * spike * (1. - smoothstep(.37, 1., length(p)));
    }
    opacity *= radiance;
  #elif defined(STREAKS)
    opacity *= (1. - vUv.x) * smoothstep(0., .044, vUv.x) * (1. - abs(p.y));
  #elif defined(WISP)
    float veil = exp(-5. * p.y * p.y);
    float thread = exp(-224. * p.y * p.y);
    opacity *= .27 * veil + .82 * thread;
  #else
    float blur = vFocus * vFocus;
    float notch = .219 * exp(-20. * p.x * p.x) * smoothstep(.42, .92, p.y);
    float radius = length(p) + notch;
    opacity *= 1. - smoothstep(.84 - .55 * blur, 1., radius);
    color += vec3(.36, .24, .22) * smoothstep(.53, .97, radius);
    color += vec3(.081, .165, .097) * (p.y + .24 * sin(p.x * 4.));
    color += .089 * exp(-18. * abs(p.x)) * (1. - blur);
  #endif
  gl_FragColor = vec4(color, opacity);
}
`;function Zn(e){const t=new Ce,n=me(73),a={uTime:{value:0},uClock:{value:0},uTravel:{value:0},uRush:{value:0},uView:{value:e},uUpdraft:{value:0},uRelease:{value:0},uLift:{value:0},uWide:{value:0},uPan:{value:new N},uGround:{value:ae}};function o(u,h,l){const f=u==="PETALS"||u==="UPDRAFT",p=f?5:1,x=Array.from({length:h*4},n),b=Array.from({length:h*4},n),g=mt(u==="WISP"?96:p,p,{seed:x,phase:b}),v=new H({uniforms:a,vertexShader:Qn,fragmentShader:Kn,defines:{[u]:1},blending:f?rn:je,depthWrite:!1,transparent:!0,side:J});v.forceSinglePass=!0;const m=new oe(g,v);return m.frustumCulled=!1,m.renderOrder=l,t.add(m),m}o("STARS",1180,2);const s=o("STREAKS",275,3);o("PETALS",198,4);const r=o("WISP",6,5),i=o("UPDRAFT",168,6),d=o("POLLEN",216,7);function c(u){a.uTime.value=u.t,a.uClock.value=u.clock,a.uTravel.value=u.travel,a.uRush.value=u.rush,a.uUpdraft.value=u.updraft,a.uRelease.value=M(G-.29,G+1.86,u.t),a.uLift.value=u.lift,a.uWide.value=u.wide,a.uPan.value.set(u.panX,u.panY),s.visible=u.rush>0||u.t<4,r.visible=u.updraft>0,i.visible=r.visible,d.visible=r.visible}return{group:t,update:c}}const Jn=L([0,.443],[1.1,.376],[2.28,.286],[2.88,.356],[3.78,.644],[5.29,.653],[6.35,.419],[7.77,.552],[9,.607],[11,.462],[12.8,.342],[14.3,.718],[16.21,.439],[17.88,.542],[19.27,.508],[20.67,.731],[21.72,.618],[22.65,.333],[23.13,.291],[24.43,.319],[25.8,.431]),eo=L([0,.326],[1.3,.392],[2.23,.408],[2.92,.651],[3.94,.742],[5.56,.511],[6.62,.311],[8.71,.463],[10.61,.719],[12.51,.392],[14.45,.268],[15.52,.637],[17.45,.346],[19.33,.441],[20.78,.46],[21.87,.81],[22.19,.916],[22.97,.563],[24.11,.294],[25.19,.227],[25.91,.379]);function to(e,t,n,a,o){const s=M(24.68,26.31,t),r=1-M(.3,1.62,t),i=D(t,.38,1.38,2.54,3.72),d=.5+(Jn(t)-.5)*k(.775,1,e.wide)-(1-e.wide)*(.31*r+.128*i)+.024*Math.sin(n*2.95),c=D(t,21.46,22.07,22.35,23.07),u=eo(t)+(1-e.wide)*(.163*r-.106*c)+.018*Math.cos(n*2.52),h=k(.033,.047,e.wide)+.004*Math.sin(n*3.1),l=M(.04,.84,e.follow),f=Math.sin(Math.PI*l),p=Math.min(.105,.048/e.aspect),x=M(0,.28,e.follow),b=k(k(d,.5+a.x*.5-p,s),.36,x),g=k(k(u,.5-a.y*.5-h-.137,s),.36,x);o.set(k(b,.517,l)-.105*f,k(g,.446,l)-.16*f)}const ge=56;function no(e,t){const n=new Ce,a=new N,o=new q,s={value:0},r={value:0},i=new H({uniforms:{uWing:{value:e},uPosition:{value:a},uSize:r,uTime:s,uView:{value:t},uBank:{value:0}},transparent:!0,side:J,depthTest:!1,depthWrite:!1,vertexShader:`
      uniform vec2 uView;
      uniform float uSize;
      uniform vec2 uPosition;
      uniform float uTime;
      uniform float uBank;
      varying vec2 vUv;
      varying float vLight;
      void main() {
        vUv = uv;
        float flap = .54 + .51 * sin(uTime * 14.7 - uv.y * .92);
        vec3 p = vec3(position.x * cos(flap), position.y * .66, abs(position.x) * sin(flap));
        p.y += p.z * .47;
        p.x += p.z * .15;
        vec2 d = mat2(cos(uBank), sin(uBank), -sin(uBank), cos(uBank)) * p.xy;
        vLight = .94 + .21 * p.z;
        vec2 at = uPosition * vec2(2., -2.) + vec2(-1., 1.);
        gl_Position = vec4(at + d * vec2(uView.y / uView.x, 1.) * uSize * 2., .1, 1.);
      }
    `,fragmentShader:`
      uniform sampler2D uWing;
      varying vec2 vUv;
      varying float vLight;
      void main() {
        vec4 col = texture2D(uWing, vUv);
        gl_FragColor = vec4(col.rgb * vec3(1.33, 1.05, .77) * vLight, col.a);
      }
    `});i.forceSinglePass=!0;const d=new oe(new pe(1,1,20,5),i);d.frustumCulled=!1,d.renderOrder=11,n.add(d);const c=Array.from({length:ge},()=>new N),u=new ln(new pe(1,1),new H({uniforms:{uView:{value:t},uPath:{value:c},uSize:r,uTime:s,uTrail:{value:1}},defines:{STEPS:ge},vertexShader:`
      uniform vec2 uView;
      uniform vec2 uPath[STEPS];
      uniform float uTime;
      uniform float uTrail;
      uniform float uSize;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        vUv = uv;
        float age = float(gl_InstanceID) / float(STEPS);
        float p = float(gl_InstanceID) * 17.16;
        float w = .67 + .32 * sin(p * 3.1 + uTime * 2.51);
        vec2 spread = age * vec2(cos(p), sin(uTime * .83 + p * .39)) * .046;
        vec2 center = uPath[gl_InstanceID] * vec2(2., -2.) + vec2(-1., 1.);
        float radius = gl_InstanceID == 0 ? uSize * 2.31 : .014 * w;
        vAlpha = gl_InstanceID == 0 ? .87 : uTrail * (1. - age);
        vec2 d = (position.xy * radius + spread) * vec2(uView.y / uView.x, 1.);
        gl_Position = vec4(center + 2. * d, .3, 1.);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        float r = length(vUv - .5) * 2.;
        float shine = exp(-3.9 * r) + .34 * exp(-46. * r * r);
        gl_FragColor = vec4(1., .68, .17, shine * vAlpha * (1. - smoothstep(.69, 1., r)));
      }
    `,blending:je,transparent:!0,depthWrite:!1,depthTest:!1}),ge);u.frustumCulled=!1,u.renderOrder=10,n.add(u);function h(l,f,p){if(n.visible=l.follow<.85,!n.visible)return;o.copy(p).project(f);const x=M(25.68,26.39,l.t),b=D(l.t,2.65,4.7,19.1,21.6),g=k(.081+l.near*.043+.048*x,.025,b)*k(.71,1,l.wide);r.value=g*(1+.15*Math.cos(l.clock*2.3))*(1-M(.02,.85,l.follow)),s.value=l.clock,i.uniforms.uBank.value=-.28+.38*Math.sin(l.clock*2.32)+.36*x,u.material.uniforms.uTrail.value=(1-x*.83)*(1-M(.4,.85,l.follow));for(let v=0;v<ge;v++){const m=v*.015;to(l,Rt(l.t-m,0,l.t),l.clock-m,o,c[v])}a.copy(c[0])}return{group:n,update:h,origin:a}}function oo(e,t){e.aspect=t.aspect,e.fov=2*Math.atan(.5/t.focal)*180/Math.PI,e.position.set(t.shift,t.eye,t.distance-ae),e.updateProjectionMatrix(),e.projectionMatrix.elements[8]=-2*t.axisX/t.aspect,e.projectionMatrix.elements[9]=-2*t.axisY,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const j=Math.PI/180,yt=-27;function re(...e){const t=s=>L(...e.map(([r,...i])=>[r,i[s]])),n=t(0),a=t(1),o=t(2);return s=>[n(s),a(s),o(s)]}const ao=re([0,7,-62,42],[1.12,9,-47,34],[2.26,-6,-24,13],[2.91,-11,-24,9],[3.96,10,-104,59],[4.75,25,-163,114],[5.76,8,-248,197],[6.8,-9,-335,309],[7.58,7,-384,375],[8.7,22,-460,499],[9.29,33,-556,550],[10.45,23,-678,645],[11.6,3,-748,744],[12.55,-17,-888,801],[13.13,-26,-962,811],[14.39,8,-1050,690],[15.7,26,-1199,589],[16.41,49,-1286,630],[17.57,31,-1405,739],[18.8,6,-1505,828],[19.77,-8,-1653,926],[20.85,17,-1813,1061],[21.61,8,-1825,1089],[22.45,2,-1800,1081],[22.87,0,-1800,1080]),io=L([0,11],[2.17,5],[2.77,-6],[4.1,-14],[5.6,15],[6.74,21],[7.4,-4],[8.58,16],[9.69,23],[11.33,-7],[12.54,8],[13.31,18],[14.4,3],[15.83,21],[17.75,8],[18.8,-8],[19.95,7],[20.9,14],[21.71,-9],[22.67,-3],[G,1],[23.48,6],[24.58,0],[26.3,6]),so=L([0,14],[1.96,-4],[3.1,-22],[4.45,9],[5.53,-12],[7.19,8],[9.3,-18],[10.9,9],[12.3,-13],[14.74,-15],[16.21,11],[17.8,-17],[19.04,-24],[20.56,-8],[21.47,12],[22.56,-12],[23.29,-5],[24,16],[25.78,-24],[28,-18]),ro=re([0,-3,28,-22],[1.4,-6,23,-17],[2.34,1,10,-9],[2.95,16,-17,2],[4.3,-10,-14,12],[5.8,3,-23,1],[6.92,-15,-4,13],[7.78,-12,25,-4],[9.19,-3,-12,-6],[10.52,-18,-25,8],[11.63,1,13,-8],[13.34,-8,-20,-12],[14.4,-15,-10,1],[15.8,7,14,10],[17.63,-26,-9,-6],[19.4,6,-21,4],[20.6,-21,-8,9],[21.82,6,16,-5],[22.49,-8,3,-6],[23.47,6,-6,-2],[24.47,-11,-36,-6],[25.82,6,-9,7],[26.53,4,0,8],[27.6,-6,17,-7]),lo=re([0,-13,-22,-119],[1.2,-22,-9,-101],[2.37,-56,-17,-72],[2.87,-52,-13,-52],[4.02,-15,-27,-147],[5.35,18,9,-94],[6.31,-15,-23,-48],[7.26,-17,-17,-128],[8.73,24,-5,-66],[9.43,-17,0,-38],[10.93,4,14,-104],[11.95,-29,-40,-131],[12.96,-41,-18,-52],[14.22,-40,-19,-94],[15.45,17,-19,-132],[16.2,-8,-6,-54],[17.49,-40,-12,-98],[18.72,18,-7,-127],[19.9,18,-25,-59],[20.7,-4,-17,-99],[21.27,-9,5,-104],[22.18,-5,-21,-44],[22.74,-10,-25,-51],[23.44,-2,-8,-30],[24.47,1,-4,-5],[25.5,-28,-29,-17],[26.37,-38,-29,-26],[28,-31,-28,-25]),co=re([0,16,19,22],[1.4,21,11,31],[2.46,13,16,25],[3.38,28,28,104],[4.93,19,3,137],[5.83,-17,19,74],[6.7,-38,35,34],[7.67,14,-9,65],[8.73,21,18,113],[9.44,-13,30,45],[10.43,-36,13,121],[11.7,8,14,55],[12.62,28,8,107],[13.55,-11,7,84],[14.46,28,6,51],[15.42,-8,13,71],[16.64,-14,32,42],[17.67,3,14,93],[19.34,28,33,146],[20.74,14,-9,75],[21.52,-5,18,99],[22.34,4,9,61],[22.81,8,12,64],[23.54,13,7,41],[24.76,12,0,7],[26.34,17,14,12],[28,10,18,6]),uo=L([0,-47],[2.39,-35],[3.31,-47],[4.3,-12],[6.31,-87],[7.57,-16],[9.47,-91],[10.88,-14],[13.05,-48],[14.5,-15],[16.18,-63],[17.9,-17],[20,-28],[21.4,-9],[22.64,-36],[23.42,-26],[24.38,-14],[25.75,-73],[26.65,-66],[28,-72]),fo=L([0,-32],[2.32,-64],[4.03,-18],[6.64,-73],[8.72,-10],[9.46,-88],[10.54,-6],[12.35,-24],[14.22,-35],[15.76,-56],[17.65,-16],[19.3,-6],[20.63,-42],[21.7,-16],[23.25,-21],[24.82,-18],[28,-10]),vo=re([0,9,68,-7],[2.52,-14,64,-8],[3.75,14,46,-14],[5.1,-17,20,-4],[6.5,-57,88,-9],[7.5,-6,52,-13],[8.38,5,33,-6],[9.42,-46,82,-10],[10.53,-8,27,-12],[11.7,-37,66,-9],[13.49,-15,34,-3],[14.3,-57,81,-14],[15.82,-8,54,-5],[17.5,-15,65,-10],[18.64,-41,80,-12],[20.63,-55,76,-7],[21.67,-15,21,-8],[22.69,0,0,0]),po=re([0,-62,93,6],[2.54,-31,53,4],[4.42,-31,80,8],[5.92,4,30,13],[7.23,-28,52,4],[8.76,-45,86,7],[9.7,-18,68,12],[10.89,-55,81,5],[11.8,11,49,12],[12.76,-36,68,9],[14.22,-1,22,14],[15.58,-56,89,7],[17.46,6,36,8],[18.72,5,24,13],[19.61,-34,62,4],[20.84,2,40,13],[21.78,-27,59,7],[22.49,-13,34,1.5],[22.8,-3,7,0],[22.94,0,0,0]);function tt(e){const{t,clock:n,panX:a,panY:o,plant:s,reach:r}=e,i=1-M(.63,2,t),d=M(19.65,21.33,t),c=M(24,25,t),u=Math.sin(n*1.82),h=.64*Math.sin(n*2.19)+.36*Math.sin(n*3.68+.7),l=M(21.6,G,t)*(1-M(.12,.61,e.follow)),f=M(23.62,24.45,t)*l,p=.5-.5*Math.cos(n*.96),x=k(.28+.48*e.updraft+l*(.14+.11*h),1,e.rush),b=yt*M(21.2,22.89,t),g=M(.09,.61,e.follow),v=D(e.follow,.12,.32,.4,.68),m=k(so(t)-b*M(23.33,25.49,t),0,g)+17*v+2.2*l*Math.sin(n*1.03),y=ao(t);y[2]+=i*u*1.05+e.rush*2.4*h,y[0]+=e.rush*1.4*Math.sin(n*1.31),y[1]+=b+(2*u+a*4)*i+11*r,y[1]-=146*g;const w=ro(t);w[0]+=u*1.05-o*(c+i)*4,w[1]-=.48*b*(1-M(23.28,25.35,t)),w[1]-=9*r,w[1]+=(c+i)*(4*a+Math.sin(n*.95)*2),w[1]+=56*v-16*M(.41,.63,e.follow),w[0]+=6.2*p*f-6*v,w[1]+=(4.4*p-1.4)*f,w[2]+=l*2.1*Math.sin(n*1.22+.4);const S=io(t)+u*(.88+.55*l),C=3.4*Math.sin(n*1.61)*x,A=(1-M(22.28,22.84,t))*19,F=([$,te,le])=>({hip:$+s.hip/j,knee:te+s.knee/j,ankle:A+s.ankle/j,spread:le}),P=[lo(t),co(t)];P[0][0]-=19*r,P[0][1]+=39*r,P[0][2]+=36*r;const E=[uo(t),fo(t)],z=d*(1-M(24.04,26.1,t));P[0][0]=k(P[0][0],-22,z),P[0][1]=k(P[0][1],-26,z),P[0][2]=k(P[0][2],-37,z),E[0]=k(E[0],-67,z),P[0][2]+=1.35*l*Math.sin(n*1.43+1.1),P[1][0]+=2.9*h*(e.rush+l),P[1][2]+=19*Math.sin(e.follow*Math.PI)+2.3*l*Math.sin(n*1.14),E[1]-=2.3*l*Math.sin(n*1.61+.9);const _=M(G,25.8,t),U=[F(vo(t)),F(po(t))],O=D(t,2.32,2.85,3.25,4.1)+D(t,8.8,9.32,9.63,10.28),ee=Math.abs((n+.95)%4.87-2.58),V={blink:Math.max(1-M(.025,.127,ee),D(t,22.19,22.52,23.39,23.82)),lookX:-.45*i+.44*a*(i+c)-.59*D(t,24,25.4,26.22,27.09)+.65*v,lookY:.24*d*(1-M(26.1,26.6,t))+.45*D(t,2.46,2.95,3.2,3.6)+.28*f*(p-.5),surprise:D(t,1.89,2.69,4.65,6.66)+D(t,17.04,17.72,19.9,21.5),smile:k(.27,1,M(25.73,27.34,t))+.28*D(t,21.69,22.57,23.24,24.35)};return{root:y,chest:S,yaw:m,roll:C,head:w,arms:P,elbows:E,legs:U,face:V,wind:x,wave:u,flex:O,catchLight:d,relax:_}}const ho=`uniform float uHeight;
uniform float uUpdraft;
varying vec2 vPoint;

void main() {
  vec2 p = vPoint;
  float size = 1. + uHeight * .43;
  vec2 q = (p + vec2(-.09, .09)) / vec2(.46, .22) / size;
  float shade = .56 * exp(-dot(q, q)) / (size * size);
  vec2 sole = vec2(abs(p.x) - .082, p.y + .053) / vec2(.059, .132);
  shade += .69 * exp(-dot(sole, sole)) * exp(-uHeight * 9.);
  // Trace the flower in the paving as the wind gathers, leaving the
  // contact shadows visible all the way through the last few centimetres.
  float open = 1. - smoothstep(.08, 1.86, uHeight);
  float r = length(p) / (.68 + .32 * open);
  float sector = .785398;
  float a = mod(atan(p.y, p.x) + .5 * sector, sector) - .5 * sector;
  vec2 petal = (r * vec2(cos(a), sin(a)) - vec2(.48, 0.)) / vec2(.4, .126);
  float line = exp(-15. * abs(length(petal) - 1.));
  float light = .31 * exp(-2.1 * r * r) + .46 * line + .14 * exp(-dot(petal, petal));
  light *= uUpdraft * open * smoothstep(.09, .3, r);
  float alpha = clamp(shade + light, 0., 1.);
  vec3 color = mix(vec3(.125, .077, .25), vec3(1., .87, .55), light / max(.001, shade + light));
  gl_FragColor = vec4(color, alpha);
}
`;function mo(e,t,n){const a=me(1405);function o(d,c,u){const h=new H({defines:u?{WISTERIA:1}:{},uniforms:{...n,uArt:{value:d},uRegion:{value:u?-1:0}},vertexShader:nn,fragmentShader:tn,side:J,transparent:!0});h.forceSinglePass=!0;const l=new oe(mt(30,8,{placement:c}),h);return l.renderOrder=u?3:2,l.frustumCulled=!1,e.add(l),l}const s=[];for(let d=pt[0]-.32;d>-3.8;d-=.9+a()*.52)for(const c of[1,-1])s.push(d-.39*a(),c,a(),a());o(t.roses,s,!1);const r=o(t.wisteria,[11.7,-1,.42,.73,6.2,1,.3,.12,2.76,-1,.69,.4],!0),i=Jt(e,n,!0);return(d,c)=>{r.position.y=Math.max(0,c-1.43)*.91,i(d)}}function go(e,t,n){const a={uView:{value:t},uAim:{value:new Z},uOrigin:{value:new N},uFace:{value:new Z(0,0,.1,0)},uWeather:{value:new Z(0,0,0,1)},uEntry:{value:new N(Qe.distance,0)},uGates:{value:new N(...pt)},uHeight:{value:ue},uOrbit:{value:new N(Xe.radius,Xe.center)},uShore:{value:Dt},uNoise:{value:n},uTravel:{value:0},uTime:{value:0},uProgress:{value:0}},o=ke(Kt,{...a,uEden:{value:e.eden},uMarble:{value:e.marble},uRoses:{value:e.roses},uAether:{value:e.eden},uNight:{value:e.eden}}),s=new He,r=Zt(s,e.arcade,a,!0),i=mo(s,e,a),d=new oe(new pe(4.8,4.8),new H({uniforms:{uHeight:{value:0},uUpdraft:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vPoint;
      void main() {
        vPoint = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:ho}));d.rotation.set(-Math.PI/2,yt*j,0,"YXZ"),d.position.set(0,.004,Le-ae),s.add(d);function c(u,h,l){const f=h.position.z;h.position.z+=Le;const p=-h.position.z;a.uWeather.value.x=l.updraft*.82,a.uAim.value.set(l.axisX,.5-l.axisY,l.focal,0),a.uOrigin.value.set(l.shift,l.eye),a.uTime.value=l.clock,a.uTravel.value=p,d.material.uniforms.uHeight.value=l.lift,d.material.uniforms.uUpdraft.value=l.updraft,a.uEntry.value.y=Qe.height*en(l.aspect),r(p,l.aspect),i(p,l.eye),u.render(o,h),u.render(s,h),h.position.z=f}return{render:c,passes:[o,s]}}const yo=`varying vec2 vUv;
varying float vDepth;
uniform sampler2D uArt;
uniform float uOpacity;
uniform float uTime;

float thread(float dist, float width) {
  float aa = max(.00045, fwidth(dist));
  return 1. - smoothstep(width - .41 * aa, width + .92 * aa, abs(dist));
}

// The arch painting ends at the foot of each column. Below those feet
// a pair of curved gold rails carries the motion of the orrery onwards.
vec4 plinth(vec2 uv) {
  float x = abs(uv.x - .5) * .951;
  float y = uv.y - .01;
  float base = y + .047 - .446 * x * x;
  float outer = y + .073 - .69 * x * x;
  float reach = 1. - smoothstep(.344, .41, x);
  float trim = thread(base, .0033) + .67 * thread(outer, .0012);
  float glint = .75 + .25 * cos(x * 29. + uTime * 2.19);
  float light = exp(-45. * abs(base)) + .5 * exp(-60. * abs(outer));
  float inset = smoothstep(-.01, .019, outer) * (1. - smoothstep(-.01, .006, base));
  float tinsel = pow(max(0., cos(x * 70.)), 12.) * thread(mix(base, outer, .5), .0039);

  vec2 p = vec2(x - .302, y);
  float anchor = length(p * vec2(.65, 3.));
  float support = step(0., y) * (1. - smoothstep(.007, .064, anchor));
  float chain = thread(p.x, .0012) * smoothstep(-.124, -.09, y) * (1. - smoothstep(.0, .018, y));
  float cable = abs(p.x) + .49 * abs(y + .103);
  float ruby = 1. - smoothstep(.011, .014, cable);
  float prism = thread(cable - .022, .0011);
  float glow = exp(-anchor * 16.) + .66 * exp(-48. * cable);

  vec3 tint = mix(vec3(.54, .49, 1.), vec3(1., .64, .3), clamp(trim + glint * light, 0., 1.));
  float alpha = (trim + light * .52 + inset * .79 + tinsel + support) * reach;
  alpha += ruby + prism + glow + chain;
  tint += vec3(.54, .414, .32) * ((light + trim + tinsel) * glint + glow + prism + chain);
  tint += vec3(.1, .47, .56) * ruby;
  return vec4(tint, clamp(alpha, 0., 1.));
}

void main() {
  vec4 c = texture2D(uArt, vUv);
  float light = smoothstep(.08, .27, c.r - c.b);
  float band = .5 + .5 * sin(vUv.y * 21. - uTime * 3.);
  c.rgb *= vec3(.713, .695, .994);
  c.rgb += vec3(.6, .38, .16) * light * (.52 + .48 * band);
  c.rgb += vec3(.29, .38, .6) * smoothstep(7., 24., vDepth);
  if (vUv.y < .126) {
    vec4 base = plinth(vUv);
    c.a *= smoothstep(.001, .016, vUv.y);
    c.rgb = mix(base.rgb, c.rgb, c.a);
    c.a = c.a + (1. - c.a) * base.a;
  }
  gl_FragColor = vec4(c.rgb, c.a * uOpacity);
}
`,wo=`varying vec2 vUv;
uniform sampler2D uDawn;
uniform sampler2D uEye;
uniform sampler2D uNoise;
uniform vec4 uAim;
uniform vec4 uFlight;
uniform vec4 uWeather;
uniform vec2 uPan;
uniform float uHeight;

const float pi = 3.14159265;
const vec3 gold = vec3(1., .79, .46);

mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

float star(vec2 p, float size) {
  vec2 f = abs(p / size);
  float spike = exp(-4.7 * sqrt(f.x * f.y) - .82 * (f.x + f.y));
  return .72 * spike + .53 * exp(-1.8 * dot(f, f));
}

// Celestial orbits are projected ellipses. Their line width is kept in
// screen pixels so they stay delicate while the camera closes on the moon.
vec3 orbit(vec2 p, float major, float minor, float spin, float phase) {
  p = turn(spin) * p;
  vec2 scale = vec2(major, minor);
  float d = length(p / scale) - 1.;
  float w = max(fwidth(d), .0002);
  float line = 1. - smoothstep(.1, 1.05, abs(d) / w);
  vec2 planet = scale * vec2(cos(phase), sin(phase));
  float glow = exp(-length(p - planet) * 18.);
  float node = star(p - planet, .033);
  return gold * (.28 * line * smoothstep(-.1, 1.1, .76 - p.y) + .48 * glow + node);
}

vec3 moon(vec3 sky, vec2 uv, float pitch) {
  float clock = uFlight.y;
  float wide = uAim.w;
  float zoom = smoothstep(.15, 2.77, uFlight.x);
  vec2 center = vec2(mix(.09, .191, wide) * uFlight.w, mix(-.071, .135, wide));
  center += vec2(-.18, .134) * zoom + vec2(.0, pitch * 1.45);
  center -= .012 * uPan;
  float radius = mix(.166, .317, wide) * (1. + zoom * .52);
  vec2 p = (uv - center) / radius;
  float r = length(p);
  float d = r - 1.;
  float aa = max(.001, fwidth(r));
  float disc = 1. - smoothstep(-aa, aa, d);
  float light = dot(p, vec2(.43, -.91));
  float rim = pow(max(0., .5 + .5 * light), 2.);
  float haze = exp(-abs(d) * 4.6);
  float terminator = length((p - vec2(-.084, .127)) * vec2(1., .954));
  float crescent = smoothstep(.98, 1.045, terminator);
  vec3 lunar = mix(vec3(.035, .097, .286), vec3(.245, .413, .713), r * r);
  vec2 tex = p * .325 + vec2(.13, .71);
  float maria = .67 * texture2D(uNoise, tex).b + .33 * texture2D(uNoise, tex * 4.1).b;
  lunar *= .78 + .43 * maria;
  lunar += (vec3(.94, .82, .66) + .21 * maria) * crescent * (.58 + .56 * rim);
  sky = mix(sky, lunar, disc * (.33 + .62 * crescent));
  sky += vec3(.27, .55, 1.) * haze * (.17 + .33 * rim);
  sky += mix(vec3(.37, .69, 1.), gold, rim) * exp(-max(0., abs(d) - aa) * 120.) * (.35 + rim);
  sky += vec3(.77, .87, 1.) * exp(-abs(d) * 15.) * rim * .3;
  sky += orbit(p, 1.28, 1.276, .43, .9 + clock * .062);
  sky += orbit(p, 1.72, .475, -.34, 3.55 + clock * .104);
  sky += orbit(p, 1.78, .514, -.34, .38 - clock * .065) * .55;
  return sky;
}

vec3 firmament(vec2 uv) {
  float t = uFlight.x;
  float aspect = uFlight.w;
  float pitch = smoothstep(2.44, 4.63, t);
  float zoom = smoothstep(0., 2.72, t);
  vec2 p = turn(-.042 * zoom - .31 * pitch) * (uv + uPan * .014);
  vec2 frame = vec2(max(aspect, 1.777), max(1., aspect / 1.777)) * (1.08 + .15 * zoom);
  vec2 coord = .5 + (p - vec2(.05 * zoom, pitch * .73)) / frame;
  vec3 col = texture2D(uDawn, coord).rgb;
  col += vec3(.029, .076, .139) * max(0., 1. - length(uv) * .97);
  col = moon(col, uv, pitch);
  float fade = smoothstep(.03, .26, coord.y);
  return mix(vec3(.55, .63, .95), col, fade);
}

vec3 vortex(vec2 ray) {
  float t = uFlight.x;
  float roll = .11 * (t - 4.) + .12 * sin(t * 1.93);
  float scale = mix(1.79, 3.36, smoothstep(4.43, 7.85, t));
  vec2 uv = turn(roll) * ray / scale + .5;
  vec3 cloud = texture2D(uEye, uv).rgb;
  float r = length(ray);
  float fringe = smoothstep(.385, .53, max(abs(uv.x - .5), abs(uv.y - .5)));
  cloud = mix(cloud, vec3(.067, .13, .391), fringe);
  cloud *= .93 + .3 * exp(-1.94 * r);
  return cloud;
}

vec3 well(vec2 ray) {
  float r = length(ray);
  float t = uFlight.x;
  float phase = .038 * uFlight.z;
  float fire = smoothstep(11.27, 15.5, t);
  float light = smoothstep(16.24, 17.82, t);
  vec2 uv = turn(phase) * ray * .32;
  float fog = texture2D(uNoise, uv + .5).b;
  fog += .39 * texture2D(uNoise, uv * 3.1 - phase * .011).b;
  vec3 voidColor = mix(vec3(.008, .023, .104), vec3(.106, .017, .125), fire);
  vec3 inner = mix(vec3(.048, .43, 1.), vec3(.94, .16, .57), fire);
  voidColor = mix(voidColor, vec3(.08, .146, .376), light);
  inner = mix(inner, vec3(.44, .73, 1.), light);
  vec3 color = voidColor + inner * fog * (.14 + .41 * exp(-9. * r));
  color += inner * exp(-20. * r) * .78;
  color += vec3(.69, .93, 1.) * exp(-42. * r);
  if (light > 0.) {
    // Turn the original sky back into view. The clouds lie below the
    // thresholds, dusk and the Milky Way above the keystones.
    vec2 p = turn(.32 * sin(t * 1.24)) * ray;
    vec2 sky = .5 + p / vec2(2.9, 1.72) / (1. + .48 * r);
    vec3 blue = texture2D(uDawn, sky - vec2(.035, .117)).rgb;
    vec3 purple = texture2D(uEye, .5 + turn(phase) * ray * .465 / (1. + .34 * r)).rgb;
    vec3 dusk = blue * vec3(.87, .77, .97) + vec3(.041, .012, .072);
    dusk += purple * vec3(.37, .25, .28) * smoothstep(.15, .68, r);
    color = mix(color, dusk, light * smoothstep(.0, .48, r));
  }
  return color;
}

void main() {
  float t = uFlight.x;
  vec2 uv = (vUv - .5) * vec2(uFlight.w, 1.);
  vec2 ray = (uv - uAim.xy) / uAim.z;
  vec3 color = vec3(0.);
  if (uWeather.x < 1.) {
    color = firmament(uv);
  }
  if (uWeather.x > 0. && t < 8.82) {
    float sky = smoothstep(0., 1., 1.45 * uWeather.x - .45 * vUv.y);
    color = mix(color, vortex(ray), sky);
  }
  if (t >= 6.72) {
    float shaft = smoothstep(6.72, 8.82, t);
    float reveal = smoothstep(.0, .68, (shaft * 1.62 - .91 * min(1., length(ray))));
    color = mix(color, well(ray), reveal);
  }

  // Ray intersection with the same plane and semicircular intrados as
  // the final arch mesh. The garden is already rendering behind this pass.
  float gate = uWeather.z;
  float alpha = 1.;
  if (gate > 0.) {
    vec2 local = ray * max(uWeather.w, 0.) / uHeight;
    float below = max(0., -local.y - .412);
    local.y = max(0., local.y - .113) + below * 3.8;
    float d = length(local) - .263;
    alpha -= gate * (1. - smoothstep(-.01, .011, d));
    float glow = exp(-abs(d) * 14.75) * gate;
    color += glow * vec3(.97, .68, .39);
  }
  gl_FragColor = vec4(color, alpha);
}
`,Ue=15.98;function nt(e,t){const n=new H({uniforms:{uArt:{value:e},uOpacity:{value:0},uTime:{value:0}},defines:t?{ARCH:1}:{},transparent:!0,depthWrite:!1,side:J,vertexShader:`
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vUv = uv;
        vec3 p = position;
        #ifdef ARCH
          p.y -= (1. - uv.y) * .19;
          vUv.y = p.y + .5;
        #else
          p.z = .13 * (1. - 4. * p.x * p.x) * cos(p.y * 2.);
        #endif
        vec4 v = modelMatrix * vec4(p, 1.);
        vDepth = -v.z;
        gl_Position = projectionMatrix * v;
      }
    `,fragmentShader:t?yo:`
      varying vec2 vUv;
      uniform sampler2D uArt;
      uniform float uOpacity;
      void main() {
        vec4 c = texture2D(uArt, vUv);
        c.rgb *= vec3(.917, .912, 1.);
        gl_FragColor = vec4(c.rgb, c.a * uOpacity);
      }
    `});n.forceSinglePass=!0;const a=new oe(new pe(1,1,16,5),n);return a.frustumCulled=!1,a}function xo(e,t){const n=new Z,a=new Z,o=new Z,s=new N,r=ke(wo,{uAim:{value:n},uFlight:{value:a},uWeather:{value:o},uDawn:{value:e.dawn},uEye:{value:e.eye},uNoise:{value:t},uPan:{value:s},uHeight:{value:ue}});r.material.transparent=!0;const i=new Ce,d=me(2077),c=Array.from({length:25},(l,f)=>{const p=nt(e.vapor,!1);p.renderOrder=-20-f,i.add(p);const x=4.3+d()*6,b=f*2.413+d()*.75,g=f<4?2.1+d()*1.2:2.6+d()*2.5;return p.scale.set(x,x*.5,x),p.rotation.set(d()*.41-.18,d()*.58-.28,b+Math.PI/2),{mesh:p,a:b,r:g,z:6+f*1.09+d()*.39}}),u=Array.from({length:6},(l,f)=>{const p=nt(e.arcade,!0);return p.renderOrder=-9+f,i.add(p),p});function h(l){const{t:f,clock:p,panX:x,panY:b,gateDepth:g}=l;n.set(l.axisX,l.axisY,l.focal,l.wide),a.set(f,p,l.travel,l.aspect),o.set(l.aperture,l.tunnel,l.gate,g),s.set(x,b),r.visible=g>0;const v=.074*p,m=D(f,1.84,3.39,6.79,8.1);for(const{mesh:y,a:w,r:S,z:C}of c){const A=C-l.travel;if(y.visible=m>0&&A>.33&&A<16,!y.visible)continue;const F=S+.27*Math.sin(p*.61+w);y.position.set(F*Math.cos(w+v)-x*.08,F*Math.sin(w+v)+2.48*(l.aperture-1),-A),y.rotation.z=w+v+Math.PI/2;const P=.91*m*D(A,.33,2.12,9,16);y.material.uniforms.uOpacity.value=P}u.forEach((y,w)=>{const S=g-w*4.45;if(y.visible=f>Ue&&S>0&&S<33,y.visible){const{width:C,height:A}=e.arcade.image;y.scale.set(ue*C/A,ue,1),y.position.set(0,ue*.045,-S),y.rotation.z=w*.157*Math.sin(f*.92-w*.74),y.material.uniforms.uTime.value=p,y.material.uniforms.uOpacity.value=D(S,.12,1,20,33)*M(Ue,17.28,f)}})}return{sky:r,group:i,update:h}}const bo=`attribute float surface;
uniform float uTravel;
uniform float uStride;
uniform float uCount;
uniform float uTime;
uniform float uShow;
uniform float uFire;
varying vec3 vPoint;
varying float vPart;
varying float vShine;
varying float vLevel;

void main() {
  float station = floor(float(gl_InstanceID) / uCount);
  float spoke = mod(float(gl_InstanceID), uCount);
  float origin = 32. + uStride * station;
  float layer = origin - uTravel;
  // Cull whole instances. Cutting across a beam would leave a triangle
  // whose other corners still project to the middle of the tunnel.
  if (layer < -7. || layer > 62.) {
    gl_Position = vec4(2., 2., 2., 1.);
    return;
  }
  float d = layer + position.z;
  float twist = .057 + .096 * uFire + .035 * sin(uTime * 1.3);
  float bank = .86 * sin(uTime * 1.62) + uTravel * .052;
  float angle = 6.283185 * spoke / uCount + bank + d * twist;
  float dist = max(0., d);
  float breath = .08 * sin(d * .78 + uTime * 2.15);
  float radius = 1. + breath + (1. - uShow) * 1.4;
  vec2 p = position.xy * radius;
  p = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * p;
  float bend = smoothstep(2., 22., dist);
  p += bend * vec2(sin(.169 * d + uTime), cos(.19 * d - uTime * .65)) * (1.41 + uFire);
  vPoint = vec3(p, -d);
  vPart = surface;
  vShine = .5 + .5 * cos(station * .81 - uTime * 3.42 + spoke * 1.57);
  vLevel = station + spoke * 11.;
  gl_Position = projectionMatrix * vec4(vPoint, 1.);
}
`,Mo=`uniform float uShow;
uniform float uFire;
uniform float uTime;
varying vec3 vPoint;
varying float vPart;
varying float vLevel;
varying float vShine;

void main() {
  vec3 n = normalize(cross(dFdx(vPoint), dFdy(vPoint)));
  vec3 v = normalize(-vPoint);
  vec3 ray = reflect(-v, n);
  float fresnel = pow(1. - abs(dot(n, v)), 3.);
  float d = -vPoint.z;
  float fog = smoothstep(10., 52., d);
  float sweep = sin(dot(ray, vec3(1.2, 4.7, 2.55)) + vLevel * 3.52 + uTime * .83);
  float spec = smoothstep(.55, .98, sweep) * .6 + pow(max(0., sweep), 32.) * .61;
  vec3 rose = mix(vec3(.94, .49, .193), vec3(1., .073, .42), uFire);
  vec3 ice = mix(vec3(.096, .78, 1.), vec3(.34, .29, 1.), uFire);
  vec3 neon = mix(ice, rose, smoothstep(.52, .68, .5 + .5 * sin(vLevel * 1.94)));
  float power = .41 + .59 * vShine;
  vec3 reflected = mix(vec3(.164, .37, .661), neon, .63);
  vec3 color;
  if (vPart < .5) {
    vec3 metal = mix(vec3(.038, .056, .142), vec3(.132, .048, .169), uFire);
    color = metal + reflected * (spec * .46 + .27 * fresnel + .16 * power);
  } else if (vPart < 1.5) {
    color = mix(vec3(.36, .183, .144), vec3(1., .86, .51), .32 + .47 * sweep);
    color += (.29 + .5 * reflected) * spec + reflected * .15 * power;
  } else if (vPart < 2.5) {
    color = neon * (.77 + power * .45) + vec3(.52 * pow(power, 6.));
  } else if (vPart < 3.5) {
    color = vec3(1., .86, .59) * (.91 + .46 * power);
  } else {
    color = neon * (.33 + .77 * power + .3 * sweep) + .83 * spec;
  }
  color = mix(color, mix(vec3(.106, .228, .49), vec3(.47, .094, .36), uFire), fog * .88);
  gl_FragColor = vec4(color, uShow * (1. - smoothstep(32., 60., d)));
}
`,qe=8,Q=5.2,ko=24,ce=Math.PI/qe,So=new q(0,0,1),ne=0,X=1,ye=2,we=3,ot=4,I=(e,t,n=0)=>new q(e*Math.cos(t),e*Math.sin(t),n);function To(){const e=[],t=[],n=[];function a(c,u){e.push(c.x,c.y,c.z),t.push(u)}function o(c,u,h,l,f){const p=t.length,x=u.clone().sub(c).normalize(),b=x.clone().cross(So);b.lengthSq()<1e-4&&b.copy(c).setZ(0),b.normalize();const g=x.clone().cross(b).normalize();for(const v of[c,u])for(const[m,y]of[[1,1],[-1,1],[-1,-1],[1,-1]])a(v.clone().addScaledVector(b,m*h/2).addScaledVector(g,y*l/2),f);for(let v=0;v<4;v++){const m=p+v,y=p+(v+1)%4;n.push(m,y,y+4,m,y+4,m+4)}n.push(p,p+2,p+1,p,p+3,p+2,p+4,p+5,p+6,p+4,p+6,p+7)}function s(c,u,h,l,f,p){const x=t.length;a(I(c-f,u,h),p),a(I(c+f,u,h),p);for(let b=0;b<6;b++){const g=b*Math.PI/3;a(I(c,u+l*Math.cos(g)/c,h+l*Math.sin(g)),p);const v=x+2+b,m=x+2+(b+1)%6;n.push(x,v,m,x+1,m,v)}}function r(c,u,h,l,f,p=ce){for(let x=-4;x<4;x++)o(I(c,p*x/4-.001,u),I(c,p*(x+1)/4+.001,u),h,l,f)}r(3.93,0,.47,.23,ne),r(3.68,0,.052,.32,X),r(4.18,0,.069,.36,X),r(3.73,-.16,.047,.035,ye),r(3.27,.2,.024,.07,X),r(3.22,.2,.018,.024,we,ce*.83),r(4.48,1.83,.18,.14,ne),r(4.39,1.83,.032,.04,ye);for(let c=-7;c<=7;c++){const u=c*ce/8,h=c%4?.14:.29;o(I(4.07-h,u,-.134),I(4.07,u,-.134),.024,.022,c%4?X:we)}for(const c of[-1,1]){const u=f=>I(2.79+1.07*f,c*.085*Math.sin(f*Math.PI),-.28),h=f=>I(3.54+.19*Math.sin(f*5.4),c*ce*f,-.14);for(let f=0;f<8;f++)o(u(f/8),u((f+1)/8),.032,.057,X),o(h(f/8),h((f+1)/8),.022,.023,X);const l=c*.163;o(I(3.99,0),I(4.19,l*2,2.57),.13,.196,ne),o(I(4.19,l*2,2.57),I(3.99,0,Q),.13,.196,ne),o(I(3.84,l),I(3.84,l,Q),.057,.036,ye),o(I(4.14,l),I(4.14,l,Q),.185,.17,ne),o(I(3.558,l),I(3.558,l,Q),.018,.02,X),s(3.47,l,0,.11,.19,ot),s(3.82,l,2.65,.15,.234,we)}o(I(4.07,0),I(4.07,0,Q),.47,.46,ne),o(I(3.81,0),I(3.81,0,Q),.07,.13,ye),s(3.39,0,-.27,.157,.344,ot),s(2.72,0,-.27,.063,.157,we);const i=me(447);for(let c=0;c<27;c++){const u=4.38+i()*1.54,h=(i()-.5)*ce*2,l=i()*Q,f=.18+i()*1.27;o(I(u,h,l),I(u,h,l+f),.16+i()*.64,.08+.4*i(),i()>.86?X:ne)}const d=new cn;return d.setIndex(n),d.setAttribute("position",new Je(e,3)),d.setAttribute("surface",new Je(t,1)),d.instanceCount=ko*qe,d}function Po(){const e={uTime:{value:0},uTravel:{value:0},uShow:{value:0},uFire:{value:0},uStride:{value:Q},uCount:{value:qe}},t=new H({uniforms:e,vertexShader:bo,fragmentShader:Mo,transparent:!0,side:J});t.forceSinglePass=!0;const n=new oe(To(),t);n.frustumCulled=!1,n.renderOrder=-60;function a(o){n.visible=o.tunnel>0,e.uTime.value=o.clock,e.uTravel.value=o.travel,e.uShow.value=o.tunnel,e.uFire.value=M(11.51,15.36,o.t)}return{mesh:n,update:a}}const at=12;function zo(e,t,n,a=!1){n("Spine",t.chest*.59,t.yaw*.6,t.roll),n("Chest",t.chest*.41,t.yaw*.4,0);for(const[o,s]of["R","L"].entries()){const r=o?1:-1,i=o?0:t.catchLight,d=o?t.relax:0,c=o?0:e.reach,[u,h,l]=t.arms[o],f=l+t.wave*r*1.52,p=r*28*M(25,147,Math.abs(f)),x=f-p;n("Clavicle"+s,0,0,p),n("Deltoid"+s,(u+t.wave)*.5,h*.5,x*.5),n("Arm"+s,u+t.wave,h,x),n("Elbow"+s,t.elbows[o],-59*i+r*9*e.updraft,r*4-6*i);const b=r*(44-21*e.updraft)+29*i-20*c-8*d,g=r*(15*e.updraft-9)-22*i-18*c;n("Hand"+s,k(9+6*t.wave,1.5*t.wave,i),b,g),n("Thumb"+s,-6+7*i,-10*i,-r*4);for(let v=0;v<4;v++){if(a&&v!==1)continue;const m=3+v*3.5+23*t.flex+3*Math.sin(e.clock*2+v*.56),y=(v-1.5)*(2.8-.75*i-2.2*d-1.2*e.updraft),w=2+2*v+24*t.flex+(5+2*v)*d;n(`Finger${v}${s}`,y,0,-r*k(m,.6+1.5*v,i)),n(`Tip${v}${s}`,0,0,-r*k(w,2+2.8*v,i))}}}function Co(e,t,n){const{clock:a,rush:o}=e,{wave:s,wind:r}=t;n("Neck",t.head[0]*.34,t.head[1]*.27,0),n("Head",t.head[0]*.66,t.head[1]*.73,t.head[2]),n("Crown",-13*r,0,r*Math.sin(a*6.74)*22),n("Fringe",-r*(2+3*Math.sin(a*5.19)),s*2,3*s*r),n("Nape",r*(7+5*Math.sin(a*5.7)),3*s,s*3);for(const[i,d]of["R","L"].entries()){const c=i?1:-1,u=Math.sin(a*5.78+i*1.63),h=t.legs[i];n("Lock"+d,4*r*u,c*r*(4+3*u),c*r*(5+4*u)),n("Tuft"+d,0,3*s,c*r*(4*u-3));const l=M(.11+i*.28,.51+i*.28,e.follow),f=Math.sin(Math.PI*l);n("Thigh"+d,h.hip-20*f,-c*12*f,h.spread),n("Knee"+d,h.knee+36*f,0,0),n("Foot"+d,h.ankle-8*f,0,0)}for(let i=0;i<at;i++){const d=i*Math.PI*2/at,c=Math.sin(d),u=Math.cos(d),h=k(t.legs[0].hip,t.legs[1].hip,M(-.32,.32,c)),l=r*(7.5+4*Math.sin(3*d+a*6.3)+3*Math.cos(2*d-a*3.1)),f=h*M(-.27,.64,u*(h<0?1:-1));n("Hem"+i,f-u*l,1.8*s,c*(l+o*4))}}const Ao="#ffede6",it="#512638",Io=2*Math.PI,fe=256,Te=fe/2,Be=44,he=149,st=6,Ro=1.1,Do=1536,K=64;function wt(e){const t=Te+e.lookX*st,n=Be-Ro;return{left:t-n,right:t+n,y:he+e.lookY*st-.65,width:1-.09*e.surprise,height:1-.05*e.surprise,shade:he+21*e.blink-4*e.surprise+e.smile}}function R(e,t,n,a,o,s,r=0){e.fillStyle=s,e.beginPath(),e.ellipse(t,n,a,o,r,0,Io),e.fill()}function se(e,t,n){e.fillStyle=n,e.fill(new Path2D(t))}function We(e,t,n,a){e.strokeStyle=n,e.lineWidth=a,e.stroke(new Path2D(t))}function Ge(e,t,n,a){const o=e.createLinearGradient(0,t,0,n);for(const[s,r]of a)o.addColorStop(s,r);return o}function xt(e){e.save(),e.scale(.84,1);const t=Ge(e,-23,25,[[0,"#181431"],[.18,"#292046"],[.43,"#1f5182"],[.68,"#009fbd"],[.9,"#5ef4ea"],[1,"#c2fff4"]]);R(e,0,0,20.2,25.7,"#281e3c"),R(e,0,0,18.6,24.1,t),e.save(),e.clip(new Path2D("M-18 2Q0 14 18 2C15 31 -15 31 -18 2"));const n=e.createRadialGradient(0,17,1,0,17,16);n.addColorStop(0,"#95fffebb"),n.addColorStop(1,"#40cdff00"),R(e,0,17,18,16,n);for(let o=-17;o<=17;o++){const s=o*.085,r=1.05+Math.sin(o*37)**2*2.6,i=16.3+.87*Math.cos(o*21);R(e,Math.sin(s)*(i-1),Math.cos(s)*(i+3),.24+r/8,r,o%3?"#e1fff96c":"#0663b86b",-s)}e.restore();const a=Ge(e,-20,17,[[0,"#18132c"],[.54,"#142348"],[1,"#154778"]]);R(e,0,-2,11.35,17.35,"#144d7e"),R(e,0,-2.1,10.1,16.3,a),R(e,0,-.8,5.4,8.5,"#13183392"),R(e,0,14,5.7,1.3,"#a5fffcad",-.14),se(e,"M-18-5Q-10-11 0-10T18-6Q16-16 12-19Q5-22-5-22Q-14-17-18-5","#c9689e2d"),se(e,"M-13 4Q-9.5 15 3 17Q-12 17-16 7Z","#8dffecac"),R(e,9.3,-8.8,5.7,7.5,"#fffcf3",.46),R(e,3.2,-14.7,1.25,1.25,"#fff8fd"),R(e,-10.5,7.7,4.1,4.35,"#f2fcff"),R(e,11.3,9.8,1.75,1.85,"#fffdf4"),R(e,-3.2,10.2,.88,1,"#d5faff"),R(e,-13.3,-4.7,2.6,.95,"#7aefffaa",-.26),R(e,6,5,.69,.74,"#fffdf8"),e.restore()}function rt(e,t,n,a,o){const s=1-o;return e*s**3+3*t*o*s*s+3*n*o*o*s+a*o**3}function Fo(e,t,n,a){const{blink:o,smile:s,surprise:r}=t;e.save();const i=1-o,d=e.createRadialGradient(0,0,0,0,0,27);d.addColorStop(0,"#ff8e9091"),d.addColorStop(.57,"#ff8e9934"),d.addColorStop(1,"#ff9f9600"),e.save(),e.translate(11,27),e.scale(1.16,.55),R(e,0,0,27,27,d),e.restore();for(let y=0;y<3;y++){const w=9+4.7*y;We(e,"M"+w+" 29l1.6 -3.7","#d46b705e",.68)}R(e,16,23,1.75,.68,"#fff8efa3",-.24);const c=4*r-s;e.save(),e.translate(0,-c),se(e,"M-24-53Q-1-65 29-46Q-2-61-24-52Z","#855043"),e.translate(0,6*o),se(e,"M-21-30 Q-13-39 3-38 Q-9-37-21-29Z","#965241"),e.restore();const u=(-13.4-.4*c)*i+7*o,h=.9*i+6.3*o,l=(15-13*s)*o,f=(-33-c)*i+l,p=(-34-c)*i+l,x=(22.8-s*2)*i+9*o,b="M-21 "+u+" C-11 "+f+" 20 "+p+" 22.8 "+h;if(i>.06){const y=new Path2D(b+" Q21.4 "+(17*i+h)+" 10 "+x+" Q-1 "+(x+1.3*i)+" -12 "+(x-2*i)+" Q-22 "+(x-i*6)+" -21 "+u+"Z");if(e.save(),e.clip(y),a){e.fillStyle="#fffdfa",e.fillRect(-34,-38,68,72),e.save();const w=wt(t),S=n<0?w.left:w.right;e.translate((S-Te)*n-Be,w.y-he),e.scale(n*w.width,w.height),xt(e),e.restore(),e.translate(0,w.shade-he),se(e,"M-32-32H32V-1Q0-17-32-3Z","#32214046")}else e.clearRect(-34,-38,68,72);e.restore(),We(e,"M-9 "+(x-1)+"q8 1.9 19 -.1","#a55856",1.05*i)}const g=Ge(e,-26,9,[[0,"#41202e"],[.74,it],[1,"#8c4349"]]),v=2.2+4.8*i;se(e,b+" L"+(22+.9*i)+" "+(h+9*i)+" C"+(20+8*i)+" "+(p-v)+" -11 "+(f-v)+" -21 "+(u-2.6*i)+"Z",g);function m(y,w,S,C){const A=rt(-21,-11,20,22.8,y),F=rt(u,f,p,h,y);e.save(),e.translate(A,F),e.scale(C,C),e.fillStyle=it,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(.61*w,.18*S+.4,w,S),e.quadraticCurveTo(.67*w,.45*S-1.7,-.35,-2.1),e.fill(),e.restore()}m(.985,7.8,-2.8,.66+.34*i),m(.94,10,-5.7,.46+.54*i),m(.833,7.7,-7.4,i),m(.74,4.2,-8.1,i),e.restore()}function Eo(e,t,n=!0){e.save(),e.setTransform(e.canvas.width/fe,0,0,e.canvas.height/fe,0,0),e.fillStyle=Ao,e.fillRect(0,0,fe,fe),e.lineCap="round";for(const d of[-1,1])e.save(),e.translate(Te+Be*d,he),e.scale(d,1),Fo(e,t,d,n),e.restore();e.translate(Te,182),R(e,-.62,1.2,.78,1.16,"#9a504c",.32),R(e,.48,-.77,1.33,.64,"#fffdfa"),e.translate(0,24);const{surprise:a,smile:o}=t,s=1.6+7*o,r=6.8+6.2*o;a>.12?(R(e,0,0,3.4+2.4*a,.8+7.9*a,"#753044"),R(e,0,2*a,2+1.5*a,4.8*a,"#fb998d"),R(e,-.75,3.5*a,1.55,.58,"#ffccc091")):We(e,`M${-r} ${-.26*s}Q0 ${.78*s} ${r} ${-.26*s}`,"#783840",1.4);const i=3+.29*s+6.2*a;R(e,.35,i,3.9,.72,"#e4948849"),R(e,1.5,i-.4,1.62,.48,"#fff9f6"),e.restore()}function Lo(e){e.save(),e.scale(e.canvas.width/K,e.canvas.height/K),e.fillStyle="#fffcfa",e.fillRect(0,0,K,K),e.translate(K/2,K/2),xt(e),e.restore()}const lt=`#include <common>
#include <skinning_pars_vertex>

uniform vec2 uView;
uniform float uPen;
uniform mat4 uLightMatrix;
varying vec2 vUv;
varying vec3 vRest;
varying vec3 vNormal;
varying vec3 vPoint;
varying vec4 vShadow;

void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>

  vRest = position;
  vNormal = normalize(normalMatrix * objectNormal);
  vUv = uv;
  vec4 point = modelViewMatrix * vec4(transformed, 1.);
  vPoint = point.xyz;
  gl_Position = projectionMatrix * point;
  #ifdef OUTLINE
    vec2 edge = vNormal.xy / max(length(vNormal.xy), .34);
    float pixels = uPen * clamp(.0026 * uView.y / -point.z, .52, 4.);
    #if defined(FINGER)
      pixels *= .4 + .6 * smoothstep(.1, .3, 1. - uv.y);
    #elif defined(HAIR)
      pixels *= .56 + .44 * smoothstep(0., .052, uv.y);
    #endif
    gl_Position.xy += edge * pixels * 2. * gl_Position.w / uView;
    gl_Position.z += projectionMatrix[3].z * .00061 / point.z;
  #else
    vShadow = uLightMatrix * modelMatrix * vec4(transformed, 1.);
  #endif
}
`,ct=`uniform vec3 uColor;
uniform vec3 uLight;
uniform sampler2D uPrint;
uniform vec3 uEdge;
uniform float uNight;
uniform vec2 uView;
uniform vec2 uGuide;
uniform float uGlow;
uniform float uUpdraft;
uniform highp sampler2DShadow uDepth;

varying vec2 vUv;
varying vec3 vRest;
varying vec3 vNormal;
varying vec3 vPoint;
varying vec4 vShadow;

float castShadow(float key) {
  vec3 p = vShadow.xyz * .5 + .5;
  if (max(abs(p.x - .5), abs(p.y - .5)) > .495 || key < .01) {
    return 0.;
  }
  // Bias sloping surfaces more than front-facing cloth. Each lookup
  // interpolates the four depth comparisons around the projected point.
  p.z -= .00058 + .00061 / max(.08, key);
  #ifdef FACE
    vec3 d = vec3(.56 / vec2(textureSize(uDepth, 0)), 0.);
    float lit = .25 * (texture(uDepth, p - d) + texture(uDepth, p + d)
      + texture(uDepth, p + vec3(d.x, -d.y, 0.)) + texture(uDepth, p + vec3(-d.x, d.y, 0.)));
  #else
    float lit = texture(uDepth, p);
  #endif
  return (1. - lit) * smoothstep(.04, .24, key);
}

#ifdef FACE
uniform sampler2D uIris;
uniform vec4 uGaze;
uniform vec2 uIrisSize;
uniform float uTime;

vec3 features(out float eye) {
  vec4 face = texture2D(uPrint, vUv);
  vec2 px = vUv * 256.;
  float center = px.x < 128. ? uGaze.x : uGaze.y;
  vec2 offset = px - vec2(center, uGaze.z);
  vec3 iris = texture2D(uIris, .5 + offset / uIrisSize).rgb;
  float shade = 1. - smoothstep(-10., -9., px.y - uGaze.w - .009 * offset.x * offset.x);
  iris *= 1. - vec3(.23, .21, .075) * shade;
  float fleck = 1. - smoothstep(.5, 3., length(offset - vec2(10.6, 9.)));
  iris += vec3(.31, .26, .16) * fleck * (.5 + .5 * sin(uTime * 2.));
  eye = 1. - face.a;
  return face.rgb + eye * iris;
}
#endif

void main() {
  #ifdef OUTLINE
    #if defined(HAIR)
      gl_FragColor = vec4(.365, .135, .161, 0.);
    #elif defined(FACE) || defined(SKIN) || defined(FINGER)
      gl_FragColor = vec4(.37, .113, .161, 0.);
    #else
      gl_FragColor = vec4(.13, .068, .145, 0.);
    #endif
    return;
  #endif

  vec3 normal = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
  vec3 view = normalize(-vPoint);
  float front = clamp(dot(normal, view), 0., 1.);
  float key = dot(normal, uLight);
  float shadow = castShadow(key);
  float direct = smoothstep(-.1, -.035, key) * (1. - shadow);
  float rim = pow(1. - front, 2.45);
  float skylight = dot(normal, normalize(vec3(1., .52, -.34)));
  float edge = smoothstep(.6, .67, skylight);
  float specular = max(0., dot(normal, normalize(view + uLight)));
  vec3 c = uColor;
  vec3 dusk = mix(vec3(.68, .62, .86), vec3(.54, .56, .84), uNight);
  vec3 tint = mix(dusk, vec3(.985, .954, 1.), .62 * direct + .38 * smoothstep(-.65, .56, key));
  float shine = 0.;

  #ifdef FACE
    float eye;
    c = features(eye);
    float chin = 1. - smoothstep(1.396, 1.432, vRest.y);
    float cheek = smoothstep(.063, .104, abs(vRest.x));
    float faceLight = mix(.78, 1., smoothstep(-.35, .61, key));
    tint = mix(vec3(.875, .638, .685), vec3(1., .99, .99), faceLight);
    tint *= 1. - (.11 * cheek + .07 * chin) * vec3(.26, 1., .84);
    float fringe = smoothstep(1.476, 1.506, vRest.y);
    tint *= 1. - vec3(.055, .169, .135) * shadow * fringe;
    tint = mix(tint, vec3(1.), .9 * eye);
    rim *= .09;
    edge *= .11;
  #elif defined(SKIN) || defined(FINGER) || defined(NAIL) || defined(CREASE)
    float bounce = smoothstep(-.4, .7, key);
    #ifdef SKIN
      float neck = smoothstep(1.266, 1.32, vRest.y) * (1. - smoothstep(.064, .095, abs(vRest.x)));
      float underChin = smoothstep(1.344, 1.358, vRest.y - 9. * vRest.x * vRest.x);
      direct = mix(direct, .94 - .89 * underChin, neck);
    #endif
    tint = mix(vec3(.945, .692, .692), vec3(1., .986, .965), direct * .74 + .26 * bounce);
    tint *= .96 + .04 * bounce;
    #ifdef SKIN
      float hem = smoothstep(.63, .793, vRest.y) * (1. - smoothstep(.84, .94, vRest.y));
      hem *= 1. - smoothstep(.15, .174, abs(vRest.x));
      float knee = .37 * (1. - smoothstep(.0, .06, abs(vRest.y - .461))) * smoothstep(0., .04, vRest.z);
      tint *= 1. - max(hem, knee) * vec3(.028, .106, .093);
    #elif defined(FINGER)
      tint *= 1. - vec3(.008, .067, .042) * smoothstep(.48, .86, 1. - vUv.y);
    #elif defined(NAIL)
      shine = .11 * smoothstep(.74, .8, specular);
    #endif
    rim *= .17;
    edge *= .16;
  #elif defined(HAIR)
    vec3 mm = vRest * 1000.;
    float x = mm.x;
    float y = mm.y;
    // The contour loft uses the same angle round each cross-section.
    // These coordinates let the cel shapes follow a moving, curved lock.
    float u = .5 + .5 * sin(6.2831853 * vUv.x);
    float v = 1. - vUv.y;
    float cel = 0.;
    #if defined(TUFT)
      cel = smoothstep(.583, .599, u - .33 * (1. - v));
    #elif defined(LOCK)
      float wedge = v - .49 - .435 * u;
      cel = smoothstep(.0, .012, wedge);
    #elif defined(FRINGE)
      float wedge = v - .462 - .565 * u;
      float point = v - .523 - 1.52 * abs(u - .278);
      float sliver = v - .616 - 1.84 * abs(u - .46);
      cel = smoothstep(-.004, .004, max(wedge, max(point, sliver)));
    #elif defined(HONEY)
      cel = .8;
    #else
      // The cap wraps across the centre back. Its colour must agree on
      // both sides of the UV seam as the head turns away from the lens.
      float rear = 1. - smoothstep(-71., -15., mm.z);
      float hairline = 1510. - .006 * x * x;
      float underlayer = 1. - smoothstep(hairline - 3., hairline + 3., y);
      float tip = (1. - smoothstep(1450., 1520., y)) * smoothstep(.48, .53, 1. - u);
      cel = mix(.64 * tip, .76 * underlayer, rear);
    #endif
    float litSide = smoothstep(-.58, .71, key);
    float underside = 1. - smoothstep(1416., 1580., y);
    float fold = (1. - smoothstep(-.37, -.21, key)) * (1. - front * .55);
    float shade = max(cel, max(fold * .8, .6 * shadow * smoothstep(-.08, .58, key)));
    vec3 lightHair = uColor * mix(vec3(.986, .866, .871), vec3(1., 1., 1.), litSide);
    vec3 shadedHair = mix(vec3(.952, .656, .536), vec3(.806, .36, .32), underside * .67);
    c = mix(lightHair, shadedHair, shade);
    c *= 1. - vec3(.01, .096, .082) * underside;
    // A continuous arc crosses the bangs. A few broken strokes and pin
    // lights avoid the plastic stripe of a specular reflection.
    float arch = y - .003 * x * x + .046 * x - 1575.;
    float fibre = sin(x * .83 + .14 * y) * sin(.51 * x - .05 * y);
    float arc = 1. - smoothstep(6.7, 7.6, abs(arch + .86 * fibre));
    float ribbon = arc * smoothstep(-124., -91., x) * (1. - smoothstep(10., 41., x));
    vec2 glint = vec2(x, y) - vec2(72., 1585.);
    float fleck = 1. - smoothstep(4.4, 5.2, length(glint * vec2(.89, 1.08)));
    fleck += 1. - smoothstep(1.2, 2., length(glint - vec2(7., 6.)));
    float band = smoothstep(51., 100., mm.z) * (ribbon + fleck);
    c = mix(c, vec3(1., .986, .904), .61 * band);
    shine = .038 * exp(-.00091 * arch * arch) * (1. - shade) + .003 * fibre;
    tint = vec3(1.);
    rim *= .55;
    edge *= .38;
  #elif defined(GOLD)
    tint = mix(vec3(.892, .739, .73), vec3(1., 1.043, 1.16), direct);
    shine = .18 * smoothstep(.42, .47, key) + .35 * pow(specular, 13.);
    edge *= .51;
  #elif defined(PLAID)
    c = texture2D(uPrint, vUv).rgb;
    if (!gl_FrontFacing) {
      c = mix(c, vec3(.071, .102, .211), .83);
      rim *= .15;
      edge *= .15;
    }
    float seam = 1. - smoothstep(.001, .004, abs(vUv.y - .963));
    float valley = .5 - .5 * cos(18. * 6.2831853 * vUv.x);
    tint *= .9 + .13 * smoothstep(.04, .61, vUv.y) - .21 * pow(valley, 3.) * vUv.y;
    c += .064 * seam;
  #elif defined(SHOE) || defined(SOLE)
    tint = mix(vec3(.69, .45, .63), vec3(1., .94, .96), direct);
    #ifdef SHOE
      shine = .092 * smoothstep(.935, .97, specular) + .12 * pow(specular, 36.);
    #endif
    edge *= .46;
    rim *= .38;
  #elif defined(STOCKING)
    tint = mix(vec3(.825, .755, .92), vec3(1., .975, .968), direct);
    tint *= .95 + .05 * smoothstep(-.65, .56, key);
    edge *= .21;
    rim *= .2;
  #elif defined(BLOUSE) || defined(LINEN) || defined(THREAD)
    float wrap = smoothstep(-.42, .85, key);
    float below = 1. - smoothstep(-.72, -.29, normal.y);
    float undercut = 1. - smoothstep(-.72, -.678, normal.y);
    float fold = max(.52 * below + .44 * undercut, .69 * (1. - smoothstep(-.18, .01, key)));
    vec3 linen = mix(vec3(.933, .901, .966), vec3(1., .995, .998), wrap);
    tint = mix(linen, vec3(.867, .806, .88), fold);
    tint *= 1. - vec3(.096, .128, .106) * shadow;
    rim *= .17;
    edge *= .17;
  #elif defined(INK) || defined(LAPEL) || defined(SEAM)
    float wrap = smoothstep(-.66, .94, key);
    float bright = smoothstep(.08, .175, key) * smoothstep(-.47, -.39, normal.y);
    tint = mix(vec3(.709, .666, .817), vec3(1.08, 1.06, 1.11), wrap);
    tint *= (.78 + .22 * bright) * (1. - .24 * shadow);
    shine = .036 * pow(specular, 5.);
    edge *= .61;
    rim *= .34;
  #else
    shine = .07 * pow(specular, 12.);
    rim *= .58;
  #endif

  vec3 base = c * tint + shine * vec3(1., 1., .81);
  base += vec3(.24, .41, .65) * max(0., -normal.x) * rim;
  base += uEdge * (.33 * edge + rim * (.4 + .37 * max(0., skylight)));
  base += vec3(.023, .012, .052) * (.52 + .48 * uNight) * (1. - direct);
  vec2 wing = (vec2(uGuide.x, 1. - uGuide.y) * uView - gl_FragCoord.xy) / uView.y;
  vec3 fromWing = normalize(vec3(wing, .054));
  float amber = exp(-14. * length(wing)) * (.45 + max(0., dot(normal, fromWing))) * uGlow;
  base += vec3(.65, .37, .095) * amber;
  // Rose-gold light from the moving petals catches the shoes and hem.
  float bounceLight = uUpdraft * (1. - smoothstep(.21, 1.18, vRest.y));
  base += vec3(.36, .19, .09) * bounceLight * (max(0., -normal.y) + .63 * rim);
  // Opaque pass: reserve the alpha channel as a holdout for post effects.
  gl_FragColor = vec4(base, 0.);
}
`,xe=1536,bt=1,_o=.043,Uo=new Set(["Nail","Crease","Thread","Seam"]);function ut(e){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Cannot create the expression texture");const a=new bn(t);return a.flipY=!1,{texture:a,brush:n}}function Wo(){const e=ut(Do),t=ut(512);Lo(t.brush),e.texture.premultiplyAlpha=!0;const n={uIris:{value:t.texture},uGaze:{value:new Z},uIrisSize:{value:new N},uTime:{value:0}};let a;function o(s,r){const{left:i,right:d,y:c,shade:u,width:h,height:l}=wt(s);n.uGaze.value.set(i,d,c,u),n.uIrisSize.value.set(K*h,K*l),n.uTime.value=r;const{blink:f,surprise:p,smile:x}=s;(!a||a.blink!==f||a.surprise!==p||a.smile!==x)&&(Eo(e.brush,s,!1),e.texture.needsUpdate=!0,a=s)}return{texture:e.texture,uniforms:n,draw:o}}function Go(e,t,n){const a=new vn(-1,1,1,-1,.1,2.3);a.layers.set(bt);const o=new pn(xe,xe);o.compareFunction=hn,o.minFilter=o.magFilter=mn;const s=new Ee(xe,xe,{depthTexture:o}),r=new gn({side:J,colorWrite:!1}),i={uLight:{value:new q},uEdge:{value:new q},uNight:{value:0},uView:{value:t},uGuide:{value:n},uGlow:{value:0},uUpdraft:{value:0},uLightMatrix:{value:new yn},uDepth:{value:s.depthTexture}};function d(c){a.position.copy(e.position).addScaledVector(i.uLight.value,1.2),a.lookAt(e.position),a.updateMatrixWorld(),i.uLightMatrix.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),c.setRenderTarget(s),c.clear(),e.overrideMaterial=r;try{c.render(e,a)}finally{e.overrideMaterial=null}}return{lights:i,cast:d}}function Vo(e,t,n){const a=Wo(),{lights:o,cast:s}=Go(e,t,n);function r(f,p){return new H({name:f+" outline",defines:{OUTLINE:1,[f]:1},uniforms:{uView:o.uView,uPen:{value:p}},side:wn,vertexShader:lt,fragmentShader:ct})}const i=r("HAIR",.86),d=r("SKIN",1),c=r("FINGER",.58),u=r("CLOTH",1);function h(f){const p=f.name,x=f.userData.hairColor,b={[p.toUpperCase()]:1},g=f.color.clone();let v=u;typeof x=="string"?(g.set(x),b.HAIR=1,v=i):p==="Face"||p==="Skin"?v=d:p==="Finger"&&(v=c);const m=p==="Face"?a.texture:f.map;return m&&(m.colorSpace=xn),{surface:new H({name:p,defines:b,uniforms:{...o,...p==="Face"?a.uniforms:{},uColor:{value:g.convertLinearToSRGB()},uPrint:{value:m}},side:J,vertexShader:lt,fragmentShader:ct}),pen:v}}const l=[];e.traverse(f=>{f instanceof Mn&&l.push(f)});for(const f of l){const p=f.material;if(!(p instanceof fn))throw new Error("Unexpected costume material");const{surface:x,pen:b}=h(p);if(f.material=x,f.frustumCulled=!1,!Uo.has(p.name)){const g=f.clone(!1);g.material=b,g.renderOrder=1,f.parent.add(g),f.layers.enable(bt)}p.dispose()}return{lights:o,face:a,cast:s}}function No(e){const t=new Map;e.updateMatrixWorld(!0),e.traverse(r=>{if(r instanceof un){const i=r.parent.getWorldQuaternion(new Ie).invert();t.set(r.name,{joint:r,parentInverse:i,rest:r.getWorldQuaternion(new Ie)})}});const n=new dn(0,0,0,"ZXY"),a=new Ie;function o(r){const i=t.get(r);if(!i)throw new Error(`Rig is missing ${r}`);return i}function s(r,i,d,c){const{joint:u,rest:h,parentInverse:l}=o(r);a.setFromEuler(n.set(i*j,d*j,c*j)),u.quaternion.copy(l).multiply(a).multiply(h)}return{bone:o,rotate:s}}function Oo(e,t,n){const{bone:a,rotate:o}=No(e),s=new He;s.add(e);const{lights:r,face:i,cast:d}=Vo(s,t,n);e.position.y=-.92;const c=a("HandR"),u=c.rest.clone().invert(),h=new q(.014,-.086,.009).applyQuaternion(u),l=new q,f=[a("Tip1R").joint,a("Tip1L").joint];function p(g,v,m=!1){s.position.set(g.worldX,g.worldY,-ae),s.rotation.set(v.root[0]*j,v.root[1]*j,v.root[2]*j,"ZXY"),zo(g,v,o,m)}function x(g,v){p(g,tt(g),!0);for(let m=0;m<f.length;m++){const y=f[m];y.updateWorldMatrix(!0,!1),v[m].set(0,_o,0).applyMatrix4(y.matrixWorld)}}function b(g){const{ground:v,t:m,rush:y}=g,w=tt(g),{wave:S}=w;p(g,w),Co(g,w,o),i.draw(w.face,g.clock);const C=M(13.35,16.9,m)+.09*S;return r.uLight.value.set(-.6+.87*Math.sin(m*1.29)*y,.65,.85).normalize(),r.uEdge.value.set(1,.73-.12*C,.45+.47*C),r.uNight.value=1-v,r.uUpdraft.value=g.updraft,r.uGlow.value=1-.95*y,s.updateMatrixWorld(!0),l.copy(h).applyMatrix4(c.joint.matrixWorld)}return{pivot:s,pose:b,trace:x,cast:d}}const ve=22,jo=.68;function ft(e){const t=Array.from({length:ve+1},()=>new N),n=new H({uniforms:{uPath:{value:t},uOpacity:{value:0},uDepth:{value:0},uTime:{value:0},uAspect:{value:1},uSide:{value:e}},defines:{SEGMENTS:ve},transparent:!0,depthWrite:!1,blending:je,side:J,vertexShader:`
      uniform vec2 uPath[SEGMENTS + 1];
      uniform float uAspect;
      uniform float uDepth;
      uniform float uTime;
      uniform float uSide;
      varying vec2 vUv;

      vec2 samplePath(float t) {
        t = clamp(t, 0., float(SEGMENTS));
        int i = min(SEGMENTS - 1, int(t));
        float f = t - float(i);
        vec2 a = uPath[max(0, i - 1)];
        vec2 b = uPath[i];
        vec2 c = uPath[i + 1];
        vec2 d = uPath[min(SEGMENTS, i + 2)];
        return b + .5 * f * (c - a + f * (2. * a - 5. * b + 4. * c - d
          + f * (3. * (b - c) + d - a)));
      }

      void main() {
        float age = uv.y;
        float t = age * float(SEGMENTS);
        vec2 tangent = samplePath(t + .24) - samplePath(t - .24);
        vec2 normal = vec2(-tangent.y, tangent.x) / max(.001, length(tangent));
        float ripple = .15 * sin(age * 17. - uTime * 5. + uSide);
        float width = .051 * (.51 + sin(3.14 * age)) * (1. + ripple);
        vec2 p = samplePath(t) + normal * position.x * width;
        gl_Position = projectionMatrix * vec4(0., 0., -uDepth, 1.);
        gl_Position.xy = p * vec2(2. / uAspect, 2.) * gl_Position.w;
        vUv = uv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSide;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float age = vUv.y;
        float x = vUv.x - .5;
        float wave = sin(age * 15. - uTime * 3.5 + uSide) * age * .32;
        float edge = exp(-95. * abs(x - wave));
        float light = .84 * exp(-90. * abs(x)) + .55 * edge + .33 * exp(-28. * x * x);
        float fade = (1. - age) * smoothstep(.0, .064, age);
        vec3 color = mix(vec3(.26, .81, 1.), vec3(1., .64, .22), .5 + .5 * uSide);
        color += vec3(.41, .42, .62) * edge;
        gl_FragColor = vec4(color, light * fade * uOpacity);
      }
    `});n.forceSinglePass=!0;const a=new oe(new pe(1,1,1,4*ve),n);return a.frustumCulled=!1,a.renderOrder=1,{mesh:a,path:t,uniforms:n.uniforms}}function Ho(e){const t=new Ce,n=[ft(1),ft(-1)],a=[new q,new q];t.add(...n.map(s=>s.mesh));function o(s){const r=D(s.t,2.46,2.73,17.83,19.44);if(t.visible=r>0,!t.visible)return;const i=Math.min(jo,s.t-2.46);for(let d=0;d<=ve;d++){const c=i*d/ve,u=Se(s.t-c,s.aspect,s.clock-c,s.panX,s.panY);e(u,a);for(const[h,l]of a.entries()){const f=u.focal/(u.distance-ae-l.z);n[h].path[d].set((l.x-u.shift)*f+u.axisX,(l.y-u.eye)*f+u.axisY)}}for(const[d,{uniforms:c}]of n.entries())c.uAspect.value=s.aspect,c.uDepth.value=s.distance+.74,c.uTime.value=s.clock,c.uOpacity.value=r*(d?M(6.15,7.62,s.t):1)}return{group:t,update:o}}const dt=.205;function qo(e){const{group:t,model:n,halo:a}=e,o=new q;a.position.set(0,.086,.073),a.scale.setScalar(.51);function s(r,i,d){const{t:c,clock:u,follow:h}=r,l=M(17.25,18.37,c);if(t.visible=l>0&&h<.89,!t.visible)return;const f=M(19.81,21.64,c),p=M(17.4,20.46,c),x=Math.sin(p*Math.PI),b=k(.29,.31,p)-.064*x,g=k(.78,.45,p)-.32*x,v=k(.088,.215,x)*k(.75,1,r.wide),m=r.focal*dt/v;t.position.set(i.position.x+((b-.5)*r.aspect-r.axisX)*m/r.focal,i.position.y+(.5-g-r.axisY)*m/r.focal-dt*.5,i.position.z-m);const y=D(c,20.8,21.53,21.6,22.4);o.copy(d),o.y+=.011+.014*(1-y)+.005*Math.sin(u*3),o.z+=.017,t.position.lerp(o,f),t.scale.setScalar(l),n.rotation.set((.78-1.1*p)*(1-f),(c-21.64)*k(2.1,.25,f)-2.6*h,(.9-p*1.3)*(1-f)+.065*Math.sin(3.1*u)),e.clock.value=u,e.light.value=.37+.38*(1-f)+1.15*y}return{group:t,update:s}}const De=3110400,Bo=460800;function $o(e,{actor:t,art:n,landingAssets:a}){const o=new Ot({canvas:e,powerPreference:"high-performance"});o.autoClear=!1;const s=new kn(49,1,.036,110),r=new He,i=new N,d=on(),c=xo(n,d),u=Po(),h=Zn(i),l=no(n.sylph,i),f=Oo(t,i,l.origin),p=Ho(f.trace),x=go(n,i,d);let b,g,v=!1,m=!1;r.add(c.group,u.mesh,f.pivot,p.group,h.group,l.group);const y=new Ee(1,1,{samples:4}),w=new Ee(1,1,{minFilter:Sn,depthBuffer:!1}),S=ke(Xn,{uImage:{value:y.texture},uView:{value:i}}),C=new Z,A=new N,F=ke(Yn,{uImage:{value:y.texture},uGlow:{value:w.texture},uView:{value:i},uGuide:{value:l.origin},uStage:{value:C},uAxis:{value:A},uWide:{value:1}});let P=De,E=0,z=0,_=0;function U(T,W){(e.width!==T||e.height!==W)&&o.setSize(T,W,!1),o.getDrawingBufferSize(i),y.setSize(i.x,i.y),w.setSize(Math.ceil(i.x/4),Math.ceil(i.y/4)),w.texture.generateMipmaps=!1,o.initRenderTarget(w),w.texture.generateMipmaps=!0}function O(T=!1){const W=Math.max(1,e.clientWidth),Y=Math.max(1,e.clientHeight),kt=Math.sqrt((T?De:P)/(W*Y)),$e=Math.min(2,Math.max(1.22,window.devicePixelRatio),kt);U(Math.round(W*$e),Math.round(Y*$e))}function ee(T){if(z++,E+=T,E<1.15||z<10)return;const W=z/E;z=E=0;const Y=P;_=W>54?_+1:0,W<27?P=Math.max(Bo,Math.round(i.x*i.y*W/44)):_>=5&&(P=Math.min(De,Math.round(P*1.23)),_=0),P!==Y&&O()}function B(T,W=0){W>0&&ee(W),oo(s,T),c.update(T),u.update(T),h.update(T),p.update(T);const Y=f.pose(T);b==null||b.update(T,s,Y),l.update(T,s,Y),f.cast(o),o.setRenderTarget(y),o.clear(),T.gate>0&&(x.render(o,s,T),o.clearDepth()),c.sky.visible&&o.render(c.sky,s),o.render(r,s),A.set(T.axisX/T.aspect,T.axisY),C.set(T.intro,0,T.rush,T.tunnel),F.material.uniforms.uWide.value=T.wide,o.setRenderTarget(w),o.render(S,s),o.setRenderTarget(null),o.render(F,s)}async function V(){for(const Y of x.passes)o.compile(Y,s);const{flask:T,textures:W}=await a();return m?!1:(b=qo(T),r.add(b.group),o.compile(b.group,s),Et(o,W,()=>m))}function $(){const T=V();return{promise:T,ready:ht(T)}}function te(T){return g??(g=$()),T<=Ue||!!g.ready()}async function le(){U(120,72),await o.compileAsync(r,s);for(const T of[0,4.8,11])await Ke(),B(Se(T,120/72));O()}async function Ae(){if(m)throw new Error("坠落场景已释放");g??(g=$()),await g.promise;for(const T of[18.6,G,0]){if(await Ke(),m)throw new Error("坠落场景已释放");if(v)break;B(Se(T,i.x/i.y))}await Ft(o)}function Mt(){m=!0,o.dispose(),o.forceContextLoss()}return{render(T,W){v=!0,B(T,W)},resize:O,warmup:le,preload:Ae,ready:te,dispose:Mt}}const de=44100,be=e=>146.832*2**(e/12),Ve=Oe(Ne.end),vt=Ne.seconds/Ve;function Pe(e){if(e<=0)return 0;const{start:t,end:n,seconds:a}=Ne;if(e>=Ve)return a+(e-Ve);let o=0,s=1;for(let r=0;r<20;r++){const i=(o+s)/2;Oe(t+(n-t)*i)<e?o=i:s=i}return(o+s)/2*a}const Me=Pe(Lt),Yo=.29;async function Xo(){const e=new OfflineAudioContext(2,Math.ceil(de*Me),de),t=me(198),n=e.createGain(),a=n.gain;a.setValueAtTime(0,0).linearRampToValueAtTime(1,.21),a.setValueAtTime(1,Me-1.38).linearRampToValueAtTime(0,Me);const o=e.createDynamicsCompressor();o.threshold.value=-12,o.ratio.value=3,n.connect(o).connect(e.destination);function s(v,m=0){const y=e.createBuffer(2,Math.round(de*v),de);for(let w=0;w<2;w++){const S=y.getChannelData(w);for(let C=0;C<S.length;C++)S[C]=(2*t()-1)*Math.pow(1-C/S.length,m)}return y}const r=e.createConvolver();r.buffer=s(3.4,3);const i=e.createGain();i.gain.value=.58,r.connect(i).connect(n);const d=e.createDelay(),c=e.createGain();d.delayTime.value=.375,c.gain.value=.2,d.connect(c).connect(r),c.connect(n);function u(v,m,y,w,S,C,A=m,F=!1){const P=Pe(v),E=P+y*vt,z=e.createOscillator(),_=e.createGain(),U=e.createStereoPanner();U.pan.value=C,z.frequency.setValueAtTime(m,P).exponentialRampToValueAtTime(A,E),_.gain.setValueAtTime(0,P).linearRampToValueAtTime(S,P+w*vt).exponentialRampToValueAtTime(3e-5,E),z.connect(_).connect(U),U.connect(n),U.connect(r),F&&U.connect(d),z.start(P),z.stop(E)}function h(v,m,y,w){const S=be(m);u(v,S,3.13,.012,y,w,S,!0),u(v,S*2.003,1.97,.005,y*.3,w),u(v,S*3.986,.96,.008,y*.08,w)}[[0,7,14,16],[-3,4,9,14],[-5,2,7,11],[-8,-1,4,7],[-3,4,9,12],[-5,2,7,11],[-10,-3,2,7],[-8,-1,4,14],[-5,2,7,11],[-3,4,9,14],[-8,-1,4,7],[-5,2,7,14],[0,7,12,16],[0,7,14,16]].forEach((v,m)=>{const y=m*2;if(v.forEach((w,S)=>{const C=be(w),A=.079/(1+.63*S);u(y,C,6.37,1.07,A,-.29,C*1.001),u(y+.066,C*.9974,6.75,1.23,A*.75,.28),u(y,C*2.001,4.9,.95,A*.29,.12)}),u(y,be(v[0]-12),4.13,.37,.084,0),y>=6&&y<20)for(let w=0;w<8;w++){const S=v[[0,2,3,1,2,3,2,1][w]]+12;h(y+.25*w,S,w%4?.029:.048,.52*Math.sin(w*.76))}});const f=[[.16,19],[.9,21],[1.63,26],[2.44,28],[3.05,26],[3.91,21],[4.45,19],[5.5,14],[6.97,16],[7.46,19],[8.09,21],[10.38,16],[11.56,19],[12.47,21],[13,26],[14.48,28],[15.03,31],[15.52,28],[16,26],[17.12,21],[18.02,19],[18.94,16],[19.76,14],[20.54,19],[21.41,21],[22.13,16],[23.08,12],[23.91,19],[24.73,21],[25.6,26],[26.45,24]];for(const[v,m]of f)h(v,m,.087+.019*t(),.42*Math.sin(v*.64));for(const v of[2.59,7.9,16.88,20.55,26.22])[19,21,26,28,33].forEach((y,w)=>h(v+.082*w,y,.064-.006*w,-.5+w*.18));[12,19,24,28,31,36].forEach((v,m)=>h(G-1.21+.24*m,v,.038-.003*m,-.53+m*.21));const x=e.createBufferSource(),b=e.createBiquadFilter(),g=e.createGain();x.buffer=s(4.23),x.loop=!0,b.type="lowpass",b.Q.value=.44;for(const[v,m,y]of[[0,519,.041],[2.36,740,.06],[3.48,1760,.188],[5.16,766,.086],[7.23,1420,.17],[9,810,.087],[11.2,1980,.18],[13.1,708,.125],[16.2,1846,.23],[17.27,416,.087],[19.57,1461,.163],[20.83,2272,.22],[21.42,755,.081],[22.23,1472,.116],[G,908,.064],[24.38,538,.034]]){const w=Pe(v);b.frequency.linearRampToValueAtTime(m,w),g.gain.linearRampToValueAtTime(y,w)}x.connect(b).connect(g).connect(n),x.start();for(const v of[4.31,8.14,11.97,15.93,20.46])u(v,112,1.4,.046,.173,0,39),u(v+.042,70,1.78,.12,.134,0,43);return e.startRendering()}class Qo{constructor(){ie(this,"context");ie(this,"forward");ie(this,"reverse");ie(this,"voice");ie(this,"active",!1)}async setEnabled(t){if(this.active=t,!t){this.fade();return}const n=this.context??(this.context=new AudioContext);await n.resume(),this.active&&(this.chime(n),this.forward??(this.forward=await Xo()))}dispose(){var t;this.active=!1,this.fade(),(t=this.context)==null||t.close().catch(n=>console.error(n))}chime(t){const n=t.currentTime,a=t.createOscillator(),o=t.createGain();a.frequency.value=be(26),o.gain.setValueAtTime(0,n).linearRampToValueAtTime(.058,n+.018).exponentialRampToValueAtTime(2e-5,n+.95),a.connect(o).connect(t.destination),a.start(),a.stop(n+1)}fade(){const t=this.context;if(!t||!this.voice)return;const{source:n,volume:a}=this.voice;a.gain.cancelScheduledValues(t.currentTime),a.gain.setTargetAtTime(0,t.currentTime,.013),n.stop(t.currentTime+.09),this.voice=void 0}update(t){var u;const n=this.context;if(!n||!this.active||!this.forward||document.hidden)return;if(!t.playing){this.fade();return}const{direction:a,time:o}=t,s=Pe(o),r=a<0?Me-s:s,i=n.currentTime;if(((u=this.voice)==null?void 0:u.direction)===a&&Math.abs(r-(i-this.voice.began+this.voice.offset))<Yo)return;if(this.fade(),a<0&&!this.reverse){this.reverse=n.createBuffer(2,this.forward.length,de);for(const h of[0,1]){const l=this.reverse.getChannelData(h);l.set(this.forward.getChannelData(h)),l.reverse()}}const d=n.createBufferSource(),c=n.createGain();d.buffer=a<0?this.reverse:this.forward,c.gain.setValueAtTime(0,i).linearRampToValueAtTime(1,i+.05),d.connect(c).connect(n.destination),d.start(i,r),this.voice={source:d,volume:c,direction:a,began:i,offset:r}}}async function Ko(e,t){const n=t?$o(e,await t.flight):await(await Gt(async()=>{const{paper:a}=await import("./paper-lcbT28Ff.js");return{paper:a}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).paper(e);try{await n.warmup()}catch(a){throw n.dispose(),a instanceof Error?a:new Error(String(a))}return n}function sa(){const{root:e,host:t}=Vt("fall",`
    <canvas aria-label="绮罗罗穿过云海，坠入花庭"></canvas>
    <img alt="" />
    <button id="enter" type="button"><span>Fall into Bloom ↓</span></button>
    <button id="sound" aria-label="开启声音" aria-pressed="false">♫</button>
  `,`
    canvas { display: block; width: 100vw; height: 100dvh; object-fit: cover; }
    img { position: absolute; object-fit: cover; background: #071449; }
    button {
      position: absolute;
      top: 22px;
      padding: 10px;
      border: none;
      background: none;
      color: white;
      cursor: pointer;
      text-shadow: 0 2px 6px #130933;
    }
    #enter {
      inset: 0 auto auto 0;
      font: 500 11px Plex, monospace;
      text-transform: uppercase;
      letter-spacing: .03em;
    }
    #enter span { position: absolute; left: 28px; top: 32px; }
    #enter:focus-visible { outline: 2px solid white; outline-offset: -6px; border-radius: 16px; }
    #sound { right: 18px; font: 22px Georgia, serif; }
    #sound[aria-pressed="false"] { text-decoration: line-through; }
  `),n=e.querySelector("canvas"),a=e.querySelector("img");_t(a);let o=document.getElementById("trailer").getBoundingClientRect();const s=requestAnimationFrame(()=>{a.fetchPriority="high",a.src=o.width>o.height?$n:qn});let r=!1,i;const d=n.getContext("webgl2",{alpha:!0,powerPreference:"high-performance"})?On():void 0,c=Ko(n,d).then(g=>(r?g.dispose():i=g,g)),u=ht(c),h=e.querySelector("#enter"),l=e.querySelector("#sound"),f=new Qo,p=new Wt;h.onclick=()=>Nt(Ze.bloom);const x=document.querySelector("#directory");function b(){(document.hidden||x.open)&&f.fade()}return document.addEventListener("visibilitychange",b),x.addEventListener("toggle",b),{async preload(g){cancelAnimationFrame(s);const[v]=await Promise.all([c,d==null?void 0:d.preload(m=>g(m*.55))]);g(.8),"preload"in v&&await v.preload(),g(1)},ready(g){return!u()||!i?g<Ze.bloom:i.ready(Oe(g))},draw({x:g,expand:v,fall:m,follow:y,pointer:w,dt:S,time:C,reduced:A,resized:F,dx:P}){F&&(o=document.getElementById("trailer").getBoundingClientRect(),i==null||i.resize());const{posterAngle:E}=Ut(g);t.style.transformOrigin=[o.left+o.width/2,o.top+o.height/2].map(te=>te+"px").join(" "),t.style.transform=E?"perspective(1200px) rotateY("+E*2+"rad)":"";const z=1-v,_=innerWidth-(innerWidth-o.width)*z,U=innerHeight-(innerHeight-o.height)*z;t.style.clipPath=`inset(${o.top*z}px ${(innerWidth-o.right)*z}px ${(innerHeight-o.bottom)*z}px ${o.left*z}px round ${16*z}px)`;const O=Math.max(_/innerWidth,U/innerHeight),ee=(o.left+o.width/2-innerWidth/2)*z,B=(o.top+o.height/2-innerHeight/2)*z;if(n.style.transform=`translate(${ee}px, ${B}px) scale(${O})`,h.style.transform=`translate(${o.left*z}px, ${o.top*z}px)`,h.style.width=_+"px",h.style.height=U+"px",h.style.opacity=String(z),h.hidden=!z,l.hidden=v<1,!i){a.style.inset=`${o.top*z}px auto auto ${o.left*z}px`,a.style.width=_+"px",a.style.height=U+"px";return}a.hidden=!0,p.seek(m),P&&p.play(P),f.update(p);const V=Se(m,innerWidth/innerHeight,A?m:C,w.x,w.y),$=1-_/(innerWidth*O);V.worldX-=$*V.aspect*.16*V.distance/V.focal,V.focal*=1-.31*$,_n(V,y,C,A),i.render(V,A?0:S)},sound(g){l.setAttribute("aria-pressed",String(g)),l.ariaLabel=g?"关闭声音":"开启声音",f.setEnabled(g).catch(v=>{l.setAttribute("aria-pressed","false"),l.ariaLabel="浏览器无法播放声音",console.warn("无法播放坠落配乐",v)})},dispose(){cancelAnimationFrame(s),document.removeEventListener("visibilitychange",b),x.removeEventListener("toggle",b),f.dispose(),r=!0,i==null||i.dispose()}}}export{sa as start};
