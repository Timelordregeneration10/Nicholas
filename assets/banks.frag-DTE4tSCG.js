import{b as f,r as U,m,s as y,h as T,j as z,g as G,i as _}from"./index-SNRfORPW.js";import"./three-renderer-CrFyxZVX.js";import{cY as A,a1 as C,L as S,a3 as j,an as x,av as b,ak as w,cX as I,co as M,D as R}from"./three-core-9dNCq3Xj.js";const P="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-eden-BE0FVk9r.webp",Z=f()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-eden-lite-C-BWYcdZ.webp":P,q="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-marble-hCYXsrnJ.webp",ee=f()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-marble-lite-C1hpRHDF.webp":q,O="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-arcade-DI5uCmJW.webp",ne=f()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-arcade-lite-D9mXQnwe.webp":O,V="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-roses-BMetucqo.webp",te=f()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-roses-lite-BCPzPmq6.webp":V,W="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-wisteria-86DIv-IO.webp",oe=f()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-wisteria-lite-Ch9kNjAC.webp":W,L="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-sylph-EzUuiArP.webp",ae=f()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-sylph-lite-Bj7fFdy0.webp":L,E=new b(2,2),N=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function se(n,i,l=N){const a=new x(E,new w({uniforms:i,fragmentShader:n,vertexShader:l,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}function B(n,i,l){const a=new b(1,1,n,i),t=new I;t.setIndex(a.index);for(const[u,o]of Object.entries(a.attributes))t.setAttribute(u,o);for(const[u,o]of Object.entries(l))t.setAttribute(u,new M(new Float32Array(o),4)),t.instanceCount=o.length/4;return t}const v=256;let F;function K(){const n=new Float32Array(v*v),i=new Uint8Array(v*v*4),l=U(43),a=Float32Array.from(n,()=>l()),t=(o,e)=>(o&255)+(e&255)*v;function u(o,e,s){const r=Math.floor(o),c=Math.floor(e),h=y(0,1,o-r),g=y(0,1,e-c),p=(r+1)%s,d=(c+1)%s;return m(m(a[t(r,c)],a[t(p,c)],h),m(a[t(r,d)],a[t(p,d)],h),g)}for(let o=0;o<v;o++)for(let e=0;e<v;e++){const s=t(e,o);for(let r=4;r<=128;r*=2)n[s]+=u(e*r/v,o*r/v,r)*2/r;i[s*4+2]=Math.round(n[s]*255),i[s*4+3]=Math.round(a[s]*255)}for(let o=0;o<v;o++)for(let e=0;e<v;e++){const s=t(e,o)*4,r=n[t(e+1,o)]-n[t(e-1,o)],c=n[t(e,o+1)]-n[t(e,o-1)];i[s]=Math.min(255,Math.max(0,128+r*2400)),i[s+1]=Math.min(255,Math.max(0,128+c*2400))}return i}function re(){F??(F=K());const n=new A(F,v,v);return n.wrapS=n.wrapT=C,n.minFilter=S,n.magFilter=j,n.generateMipmaps=!0,n.needsUpdate=!0,n}function H(n){return m(.66,1,y(.4,.87,n))}function ie(n,i,l,a=!1){const t=a?T.height:z,u=a?T.distance:G[0],o=a?8.5:10.5,e=new w({transparent:!0,depthWrite:!0,uniforms:{...l,uArt:{value:i},uFar:{value:o}},vertexShader:`
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vUv = uv;
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        vDepth = -eye.z;
        gl_Position = projectionMatrix * eye;
      }
    `,fragmentShader:`
      uniform sampler2D uArt;
      uniform float uTime;
      uniform float uFar;
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vec4 col = texture2D(uArt, vUv);
        float show = 1. - smoothstep(uFar - 2.8, uFar, vDepth);
        if (col.a * show < .034) discard;
        float gold = smoothstep(.09, .41, col.r - col.b);
        float wave = pow(max(0., sin(9. * vUv.y + uTime * 1.38)), 8.);
        col.rgb *= vec3(.84, .78, .9);
        col.rgb += vec3(.5, .32, .15) * gold * (.56 + wave);
        col.rgb += vec3(.41, .32, .16) * (1. - show);
        gl_FragColor = vec4(col.rgb, show * smoothstep(.01, .94, col.a));
      }
    `}),s=new x(new b(t,t),e);return s.position.set(0,t*.5-.03,-u),s.renderOrder=1,n.add(s),(r,c)=>{s.visible=r<u&&u-r<o;const h=i.image;s.scale.x=h.width/h.height*(a?H(c):1)}}const $=`attribute vec4 plant;
uniform vec2 uGates;
uniform vec2 uView;
uniform vec4 uFrom;
uniform vec4 uWeather;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
varying vec2 vUv;
varying vec4 vColor;
varying float vKind;
varying float vLight;

const float pi = 3.14159265;

vec3 stalk(float height, vec2 bend) {
  float spring = height * height * (1.6 - .6 * height);
  return vec3(plant.x + bend.x * spring, plant.z * height, -plant.y + bend.y * spring);
}

void main() {
  vUv = uv;
  float t = uv.y;
  float k = 2. * uv.x - 1.;
  float seed = plant.w;
  float side = sign(plant.x);
  float z = plant.y;
  float depth = z - uTravel;
  float rhythm = uTime * 1.46 - z * 2.43 + seed * 6.28;
  float swing = sin(rhythm) * (.054 + uWeather.x * .044);
  vec2 bend = vec2(-side * (.06 + .095 * seed) + swing, .14 * cos(rhythm * .62));
  vec3 root = stalk(1., bend);
  vec3 axis = normalize(vec3(bend.x * 2. + .41 * cos(58. * seed), .71, .49 + seed * .67));
  float day = smoothstep(uGates.x - .2, uGates.x + .2, z);
  float night = smoothstep(uGates.y - .2, uGates.y + .2, z);
  float opacity = smoothstep(.61, 1.21, depth) * (1. - smoothstep(5.5, 7.7, depth));
  float bloom = 1. - smoothstep(2.28 + seed, 5.23 + seed * 2., depth);
  float radius = .032 + seed * seed * .048;
  int part = gl_InstanceID % 13;
  float tier = 0.;
  float spin = 14. * seed;
  vec3 color = mix(vec3(1., .26, .49), vec3(1., .9, .77), smoothstep(.28, .74, fract(seed * 56.)));
  color = mix(color, mix(vec3(1., .69, .15), vec3(1., .98, .82), smoothstep(.37, .59, seed)), day);
  color = mix(color, mix(vec3(.56, .52, 1.), vec3(.85, .95, 1.), seed), night);
  float hue = night;
  #ifdef OFFERING
    part = gl_InstanceID + 3;
    tier = max(0., floor(float(part - 4) / 9.));
    float start = .124 + tier * .005;
    bloom = smoothstep(start, start + .028, uProgress);
    opacity = smoothstep(.124, .14, uProgress) * (1. - smoothstep(.17, .188, uProgress));
    radius = .047 * (.45 + .55 * opacity) * (1. - tier * .22);
    color = mix(vec3(1., .73, .62), vec3(1., .28, .42), tier * .42);
    axis = normalize(vec3(.19, .42, .88));
    root = vec3(uFrom.xy, 0.);
    spin = .42 * uTime + 14. * uProgress + tier * .31;
  #endif

  vec3 U = normalize(cross(axis, vec3(0., 0., 1.)));
  vec3 V = cross(axis, U);
  vec3 p;
  vLight = 1.;
  if (part == 0) {
    // A bowed cylindrical stem. The leaves and the bloom use the same
    // position function, so the roots stay fixed in a gust.
    p = stalk(t, bend) + .004 * vec3(cos(k * pi), 0., sin(k * pi));
    color = mix(vec3(.075, .16, .19), vec3(.41, .54, .24), t);
    opacity *= smoothstep(.15, .71, t);
    vKind = 0.;
  } else if (part < 3) {
    float direction = part == 1 ? 1. : -1.;
    float base = .35 + float(part) * .15;
    float width = sin(pi * t);
    p = stalk(base, bend) + vec3(direction * t * .141, t * .21 - t * t * .124,
      k * .046 * width + t * .057);
    p.y += width * (.011 * k * k + .03 * swing);
    color = mix(vec3(.07, .24, .23), vec3(.4, .584, .25), t);
    vKind = 0.;
  } else if (part == 3) {
    float ring = uv.x * pi * 2.;
    p = root + radius * .28 * (t * (U * cos(ring) + V * sin(ring)) + axis * (1. - .74 * t * t));
    color = mix(vec3(1., .916, .41), vec3(.98, .5, .092), t);
    vKind = 1.;
  } else {
    float n = float(part - 4);
    float theta = n * (2. * pi / 9.) + spin;
    vec3 radial = U * cos(theta) + V * sin(theta);
    vec3 tangent = V * cos(theta) - U * sin(theta);
    float opening = mix(.29, 1.46 - .24 * tier, bloom) + .136 * sin(n * 7. + seed * 15.);
    float lengthwise = .11 + .93 * t;
    float flare = pow(max(.0, sin(pi * pow(t, 1.31))), .61);
    float width = k * (.31 + .082 * tier) * flare;
    float tilt = opening + .38 * (t - .4);
    float cup = .133 * k * k * flare + .093 * sin(3.4 * t);
    vec2 profile = vec2(lengthwise * sin(tilt), lengthwise * cos(tilt) + cup);
    p = root + radius * (radial * profile.x + tangent * width + axis * profile.y);
    vLight = .92 + .25 * t + .15 * dot(radial, vec3(.5, .7, -.3));
    vKind = 2.;
  }
  color *= mix(vec3(1., .955, .99), vec3(.7, .79, 1.15), hue);
  vColor = vec4(color, opacity);
  #ifdef OFFERING
    float depthScale = 1. / (1. - p.z);
    vec2 screen = uFrom.xy + (p.xy - uFrom.xy) * depthScale;
    gl_Position = vec4(screen * vec2(2. * uView.y / uView.x, 2.), .55 - p.z, 1.);
  #else
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  #endif
}
`,X=`varying vec2 vUv;
varying vec4 vColor;
varying float vLight;
varying float vKind;

void main() {
  if (vColor.a < .02) discard;
  float t = vUv.y;
  float k = abs(2. * vUv.x - 1.);
  vec3 c = vColor.rgb * vLight;
  if (vKind > 1.5) {
    float vein = sin((k * 1.41 + t * .18) * 18.);
    float gold = smoothstep(.82, 1., max(k * .94, t));
    c *= .68 + .28 * t + .057 * vein;
    c += vec3(1., .85, .63) * (.17 * gold + .08 * exp(-k * 11.));
    #ifdef OFFERING
      c += (.074 + .72 * gold) * vec3(1., .88, .43);
    #endif
  } else if (vKind > .5) {
    c += .15 * cos(vUv.x * 76.) * cos(t * 27.);
  } else {
    c *= .73 + .27 * smoothstep(.0, .9, k);
  }
  gl_FragColor = vec4(c, vColor.a);
}
`;function D(n,i,l){const a=new w({defines:l?{OFFERING:1}:{},side:R,transparent:!0,depthWrite:!0,uniforms:n,vertexShader:$,fragmentShader:X});a.forceSinglePass=!0;const t=new x(B(l?16:5,l?16:6,{plant:i}),a);return t.frustumCulled=!1,t.renderOrder=l?0:4,t}function le(n,i,l=!1){const a=U(717),t=5,u=[];function o(e){const s=[];for(let c=e;c<Math.min(_,e+t);c+=.11+a()*.26)for(const h of[-1,1]){const g=h*((e<0?1.29:1.46)+a()*.63),p=(e<0?.25:.4)+a()*.63,d=a();for(let k=0;k<13;k++)s.push(g,c,p,d)}const r=D(i,s,!1);u.push({mesh:r,start:e}),n.add(r)}for(let e=0;e<_;e+=t)o(e);return l&&o(-t),e=>{u.forEach(({mesh:s,start:r})=>{const c=r-e;s.visible=c+t>.5&&c<8})}}function ce(n,i){const a=D(i,Array(112).fill(0),!0);return n.add(a),a}const ve=`varying vec2 vUv;
uniform sampler2D uEden;
uniform sampler2D uAether;
uniform sampler2D uNight;
uniform sampler2D uMarble;
uniform sampler2D uRoses;
uniform sampler2D uNoise;
uniform vec2 uView;
uniform vec2 uOrigin;
uniform vec2 uGates;
uniform vec2 uEntry;
uniform vec2 uOrbit;
uniform vec4 uAim;
uniform vec4 uWeather;
uniform vec4 uFace;
uniform float uTravel;
uniform float uTime;
uniform float uProgress;
uniform float uHeight;
uniform float uShore;

float sq(float v) { return v * v; }

// Intersect an eye ray with the arch's vertical plane. Its intrados is
// half a circle above two straight jambs. Only the view through the opening
// changes until the camera itself crosses the threshold.
float aperture(vec2 ray, float distance, out float glimmer) {
  vec2 point = uOrigin + ray * max(0., distance);
  float above = smoothstep(-.16, .09, point.y);
  float opening, awaken;
  if (uTravel < uGates.x) {
    point.y = max(0., point.y - .568 * uHeight);
    opening = .263 * uHeight - length(point);
    awaken = 1. - smoothstep(6.2, 9.8, distance);
  } else {
    point.y -= uOrbit.y;
    opening = uOrbit.x - length(point);
    float bloom = 1. - smoothstep(6.93, 10.88, distance);
    awaken = smoothstep(.0, .34, bloom + min(2., opening) * .08 - .16);
  }
  glimmer = exp(-abs(opening) * 8.) * above * awaken * smoothstep(.2, 2.2, distance);
  return smoothstep(-.041, .041, opening) * above * awaken;
}

vec2 landscapeUV(vec2 p, float horizon, float age) {
  float aspect = uView.x / uView.y;
  float h = max(uAim.y / horizon, (1. - uAim.y) / (1. - horizon));
  float foreground = smoothstep(-.1, .42, -p.y) + .36 * smoothstep(.45, 1., abs(p.x));
  float dolly = .04 + age * (.14 + foreground * .23);
  float w = max(1.15, max(aspect * 1.05, 1.72 * min(h, 1.08) * smoothstep(.35, 1.6, aspect)));
  vec2 scale = vec2(w, max(h, 1.)) * (1. + dolly);
  vec2 parallax = vec2(uOrigin.x, uOrigin.y - 1.36) * (.017 + .048 * foreground);
  return vec2(.5, 1. - horizon) + (p + parallax) / scale;
}

vec3 sky(vec2 p, float world) {
  vec3 col;
  if (world < .5) {
    vec2 uv = landscapeUV(p, .598, smoothstep(0., uGates.x, uTravel));
    float bloom = uFace.w * (1. - smoothstep(.19, .235, uProgress));
    col = texture2D(uEden, uv, bloom * 1.86).rgb;
    // The sunset stays on the far bank. Draw the pinks and greens nearer
    // to lilac as Flora steps forward, keeping her face in focus.
    float luminance = dot(col, vec3(.25, .63, .12));
    vec3 twilight = mix(vec3(.104, .068, .235), vec3(1., .846, .987), luminance);
    col = mix(col, twilight, bloom * .47);
    float rays = .5 + .5 * sin(87. * (p.x + .31) + 53. * p.y + uTime * .38);
    float sun = exp(-sq((p.x + .25 - p.y * .66) * 3.9) - sq((p.y - .09) * 3.5));
    col += vec3(.16, .088, .033) * sun * (.4 + .6 * rays);
  } else if (world < 1.5) {
    vec2 uv = landscapeUV(p, .482, smoothstep(uGates.x, uGates.y, uTravel));
    float clouds = smoothstep(.52, .76, uv.y) * (1. - smoothstep(.47, .7, uv.x));
    uv.x -= .004 * clouds * sin(uTime * .12);
    col = texture2D(uAether, uv).rgb;
    float falls = smoothstep(.04, .39, col.b - col.r) * (1. - smoothstep(.44, .73, uv.y));
    col += vec3(.115) * falls * sin(489. * uv.y + uTime * 6. + uv.x * 330.);
  } else {
    vec2 uv = landscapeUV(p, .509, smoothstep(uGates.y, uShore, uTravel));
    float lake = smoothstep(.397, .425, uv.y) * (1. - smoothstep(.47, .493, uv.y));
    lake *= 1. - smoothstep(.11, .19, abs(uv.x - .5));
    uv.y += lake * .0024 * sin(uv.x * 64. + 92. * uv.y + uTime * 1.52);
    col = texture2D(uNight, uv).rgb;
    float stars = smoothstep(.51, .77, uv.y) * smoothstep(.36, .94, col.g);
    col += stars * .18 * sin(uTime * 2.3 + uv.x * 241. + uv.y * 372.);
  }
  return col;
}

vec3 avenue(vec2 ground) {
  float across = abs(ground.x);
  vec2 uv = ground / 2.89 + vec2(.5, .68);
  vec3 tile = texture2D(uMarble, uv, -.47).rgb;
  vec2 n = ground * vec2(.24, .26);
  float shade = texture2D(uNoise, n + vec2(uTime * .003, 0.)).b;
  shade = .73 * shade + .27 * texture2D(uNoise, n * 4. - vec2(0., uTime * .006)).b;
  float dapple = smoothstep(.4, .61, shade);
  float brass = smoothstep(.074, .31, tile.r - tile.b);
  float band = sin(ground.y * 3.1 - ground.x * 1.79 + uTime * .52);
  float light = pow(max(0., band), 4.) * brass;
  vec3 tint = mix(vec3(.56, .53, .79), vec3(1.14, 1.04, .96), dapple);
  float day = smoothstep(uGates.x - 2., uGates.x + 1., ground.y);
  float night = smoothstep(uGates.y - 2., uGates.y + 1., ground.y);
  tint = mix(tint, mix(vec3(.59, .69, .88), vec3(1.16, 1.12, .95), dapple), day);
  tint = mix(tint, mix(vec3(.16, .27, .62), vec3(.73, .84, 1.3), dapple), night);
  vec3 floorColor = tile * tint + light * vec3(.51, .43, .2);
  floorColor += mix(vec3(.22, .12, .03), vec3(.16, .3, .59), night)
    * exp(-sq(ground.x * 1.75)) * (.25 + shade);
  // The bases of the two columns meet the path in world space, before
  // and after the switch to first person. Sunset casts their shadows forward.
  float threshold = uEntry.x - ground.y;
  vec2 base = vec2(abs(ground.x - .11 * threshold) - uEntry.y * .316, threshold);
  float foot = exp(-sq(base.x * 3.1) - sq(base.y * 4.6));
  float shadeLine = exp(-sq(base.x * 4.4)) * smoothstep(-.07, .21, threshold)
    * (1. - smoothstep(.1, 2.67, threshold));
  floorColor *= 1. - .51 * foot - .32 * shadeLine;
  floorColor += vec3(.12, .079, .026) * exp(-abs(threshold) * 19.);
  floorColor *= 1. - .56 * smoothstep(.87, 1.47, across);
  float lip = smoothstep(uShore - .17, uShore - .145, ground.y);
  floorColor = mix(floorColor, vec3(.27, .32, .68) * (.72 + dapple * .45), lip);
  floorColor += vec3(1., .89, .6) * exp(-abs(uShore - .122 - ground.y) * 106.);
  return floorColor;
}

// Between the upright flower clumps the descending lens can see down to
// the soil. Lay a continuous, shaded bed along the curb in world space.
vec3 groundcover(vec2 ground, vec3 scene, float reach) {
  float across = abs(ground.x);
  float seed = sign(ground.x) * .37;
  vec2 noise = texture2D(uNoise, ground * .19).rg - .5;
  float verge = across + .083 * noise.x + .025 * sin(ground.y * 12. + seed * 8.);
  float edge = smoothstep(1.226, 1.36, verge);
  float shade = .78 + .22 * smoothstep(1.29, 1.79, across);
  float along = ground.y * .19 + seed + .008 * noise.y + .035 * (across - 1.35);
  float width = .14 + .42 * (across - 1.35) + noise.x * .025;
  vec2 uv = vec2(.94 - 1.76 * abs(fract(along) - .5), clamp(width, .016, .27));
  vec4 leaves = texture2D(uRoses, uv, .57);
  vec3 soil = vec3(.066, .054, .13);
  vec3 bed = mix(soil, leaves.rgb * vec3(.68, .66, .81), leaves.a) * shade;
  float contact = smoothstep(1.087, 1.38, verge);
  return mix(scene * (1. - .55 * contact * reach), bed, edge * reach);
}

void main() {
  float aspect = uView.x / uView.y;
  vec2 q = vec2((vUv.x - .5) * aspect - uAim.x, vUv.y - 1. + uAim.y);
  float c = cos(uAim.w), s = sin(uAim.w);
  vec2 p = mat2(c, s, -s, c) * q;
  vec2 ray = p / uAim.z;
  float world = uTravel < uGates.x ? 0. : (uTravel < uGates.y ? 1. : 2.);
  float ahead = (world < .5 ? uGates.x : uGates.y) - uTravel;
  float glow = 0.;
  float portal = 0.;
  if (world < 2.) {
    portal = aperture(ray, ahead, glow);
  }
  vec3 color = sky(p, world);
  if (portal > .0) {
    color = mix(color, sky(p, world + 1.), portal);
  }
  // Reveal the real water through the valley first. The last square of
  // marble remains opaque and passes beneath the eye as we step off it.
  float delay = .48 * smoothstep(.02, .67, length(p * vec2(1., .78)));
  float alpha = 1. - smoothstep(delay, delay + .52, uWeather.y);
  if (ray.y < 0.) {
    float depth = uOrigin.y / max(.0001, -ray.y);
    vec2 ground = vec2(uOrigin.x + ray.x * depth, uTravel + depth);
    float reach = 1. - smoothstep(4.9, 10.5, depth);
    float quay = smoothstep(uShore - 7., uShore - 3.8, uTravel);
    float paving = 1. - smoothstep(1.39, 1.46, abs(ground.x));
    float shore = 1. - smoothstep(uShore - .045, uShore, ground.y);
    paving *= mix(reach, shore, quay);
    if (paving > .001) {
      color = mix(color, avenue(ground), paving * mix(1., shore, quay));
      alpha = max(alpha, paving * shore);
    }
    if (world < .5 && abs(ground.x) > 1. && ground.y < 7.) {
      float verge = (1. - smoothstep(3.7, 7., ground.y)) * (1. - smoothstep(2.01, 3.59, abs(ground.x)));
      color = groundcover(ground, color, verge * reach);
    }
  }

  float corona = 1. - smoothstep(0., .27, length(p - vec2(0., .04)));
  color += mix(vec3(1., .78, .4), vec3(.54, .73, 1.), step(.5, world)) * glow * .6;
  color += vec3(.12, .08, .05) * corona * (1. + uWeather.x);
  color *= mix(vec3(.925, .89, .97), vec3(.94, .967, 1.), smoothstep(.19, .48, uProgress));
  vec2 centered = (vUv - .5) * vec2(aspect, 1.);
  vec2 offset = (centered - uFace.xy) / max(.05, uFace.z * 2.29);
  float behind = uFace.w * exp(-dot(offset, offset));
  float flora = 1. - smoothstep(.19, .235, uProgress);
  color = mix(color, vec3(.113, .087, .25), behind * (.41 + .16 * flora));
  gl_FragColor = vec4(color, alpha);
}
`,ue=`attribute vec4 placement;
varying vec2 vUv;
varying float vDepth;
varying float vLight;
uniform vec4 uWeather;
uniform float uTime;
uniform float uTravel;
uniform float uRegion;
uniform vec2 uGates;

void main() {
  float z = placement.x;
  float side = placement.y;
  float seed = placement.z;
  float angle = placement.w;
  vec3 p;
  float phase = uTime * 1.16 + z * 3. + angle * 6. + uv.x * 8.;
  float rustle = sin(phase) * .76 + sin(phase * 1.76) * .24;
  float wind = uWeather.w * (.83 + uWeather.x * .55);

  #ifdef WISTERIA
    float width = 3.12 + .89 * seed;
    float rise = .82 * pow(1. - uv.x, 3.);
    p = vec3(side * (3.4 - width * uv.x), 4.08 + rise - width * .56 * (1. - uv.y), -z);
    p.z += sin(uv.x * 5. + angle) * .23;
    p.x += (.041 + .028 * angle) * (1. - uv.y) * wind * rustle;
    vUv = uv;
    vLight = .63 + uv.y * .27;
  #else
    float rise = .77 + .37 * seed;
    float approach = 1. - smoothstep(1., 5., z);
    float foot = 1.05 + angle * .24 - approach * (.095 + angle * .12);
    float wide = 2.21 + .55 * angle;
    float f = uv.x;
    float y = rise * uv.y;
    p = vec3(side * (foot + f * wide), y - .15, -z);
    p.z -= .37 * cos(f * 2.41 + angle);
    p.x += side * (.1 - y * .11) + wind * rustle * .031 * y * y;
    p.y += sin(f * 6. + z) * .051 * y + .014 * sin(phase * .79) * wind * y;
    vUv = vec2(angle > .5 ? 1. - uv.x : uv.x, uv.y);
    vLight = .67 + .28 * seed + .065 * rustle;
  #endif
  vec4 eye = viewMatrix * vec4(p, 1.);
  vDepth = -eye.z;
  gl_Position = projectionMatrix * eye;
  float boundary = uRegion < .5 ? uGates.x : uGates.y;
  if (z - uTravel > 10. || z - uTravel < -.4 ||
      (uRegion >= 0. && uRegion < 2. && uTravel > boundary)) {
    gl_Position = vec4(2., 2., 2., 1.);
  }
}
`,he=`uniform sampler2D uArt;
uniform float uTravel;
uniform vec4 uFace;
uniform float uRegion;
uniform vec2 uGates;
varying vec2 vUv;
varying float vDepth;
varying float vLight;

void main() {
  float far = 1. - smoothstep(5., 8., vDepth);
  float near = smoothstep(.57, 1.43, vDepth);
  float closeness = 1. - smoothstep(1.5, 3., vDepth);
  float opacity = near * far;
  #ifdef WISTERIA
    opacity *= smoothstep(.0, .05, vUv.x) * (1. - smoothstep(3.6, 4.82, vDepth));
  #else
    float edges = min(vUv.x, 1. - vUv.x);
    float fringe = sin(vUv.x * 78.) * .026 + cos(vUv.x * 159.) * .017;
    opacity *= smoothstep(.0, .119, edges + fringe * .44);
    opacity *= smoothstep(.01, .31, vUv.y + fringe);
    if (uRegion > .5) {
      float start = uRegion < 1.5 ? uGates.x : uGates.y;
      opacity *= smoothstep(start - 2., start + .8, uTravel);
    }
  #endif
  if (opacity < .013) discard;
  vec4 color = texture2D(uArt, vUv, closeness * 1.86 - .13);
  float alpha = smoothstep(.025, .94, color.a) * opacity;
  if (alpha < .037) discard;
  vec3 lighting = vec3(1., .965, 1.04) * vLight;
  #ifdef WISTERIA
    lighting *= mix(vec3(.74, .72, 1.), vec3(.48, .61, .95), smoothstep(23., 31., uTravel));
  #else
    float night = smoothstep(1., 2., uRegion);
    lighting *= mix(vec3(1.), vec3(.69, .8, 1.15), night);
    lighting *= .58 + .42 * smoothstep(.03, .69, vUv.y);
  #endif
  color.rgb *= lighting * (1. - closeness * .28);
  color.rgb += vec3(.035, .024, .09) * closeness;
  if (uRegion == 0.) {
    float shade = dot(color.rgb, vec3(.27, .63, .1));
    color.rgb = mix(color.rgb, vec3(.93, .86, 1.1) * shade, .37 * uFace.w);
  }
  gl_FragColor = vec4(color.rgb, alpha);
}
`;export{oe as _,te as a,ee as b,Z as c,ne as d,ae as e,ve as f,ie as g,H as h,B as i,he as j,ue as k,ce as l,re as m,le as p,se as q};
