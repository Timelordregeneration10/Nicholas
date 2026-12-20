const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./fallback-DY8M3WmG.js","./index-CkSDpXKD.js","./three-renderer-DZ3uzyXu.js","./three-core--PMpluNW.js","./index-B5VGLElD.css","./banks.frag-CJemGd5_.js","./layer-YptXzjBg.js","./prewarm-Dtrvur1h.js"])))=>i.map(i=>d[i]);
import{r as O,b as se,s as V,n as Y,o as X,e as le,q as Ae,u as J,g as fe,v as Le,m as I,d as me,f as _e,h as We,x as De,y as Pe,z as Ve,c as Me,_ as Ee,A as Re,l as Ge,B as Ie}from"./index-CkSDpXKD.js";import{m as Oe}from"./layer-YptXzjBg.js";import{W as Be}from"./three-renderer-DZ3uzyXu.js";import{i as B,q as Z,h as je,g as he,p as qe,e as He,a as Ke,f as Ne,b as Qe,m as Ye,t as Xe}from"./banks.frag-CJemGd5_.js";import{n as te,p as Ze}from"./prewarm-Dtrvur1h.js";import{cx as ve,av as H,al as $e,cP as ae,ak as R,D as N,an as G,Z as ge,_ as Je,X as en,u as nn,bp as tn,a as ce,P as de,cS as $,V as E,h as K,e as an,bs as ne,bo as on,L as rn,b$ as sn,$ as ln}from"./three-core--PMpluNW.js";const cn=""+new URL("aether-DmNFEHyu.webp",import.meta.url).href,un=""+new URL("arcade-jhLgAqCa.webp",import.meta.url).href,pn=""+new URL("asteria-C-GfFHFQ.webp",import.meta.url).href,fn=""+new URL("aura-DTlAs-eC.webp",import.meta.url).href,vn=""+new URL("eden-CgHYJb-L.webp",import.meta.url).href,dn=""+new URL("flora-2CZCM0U5.webp",import.meta.url).href,mn=""+new URL("iris-Ca8WEG5y.webp",import.meta.url).href,hn=""+new URL("jasmine-D6RVabn1.webp",import.meta.url).href,gn=""+new URL("marble-Bn38xGGR.webp",import.meta.url).href,xn=""+new URL("nocturne-CZgMNym_.webp",import.meta.url).href,yn=""+new URL("roses-CK5Th6vm.webp",import.meta.url).href,wn=""+new URL("sylph-Bgcl6OOp.webp",import.meta.url).href,bn=""+new URL("wisteria-DVyGGw2h.webp",import.meta.url).href,kn=""+new URL("blooms-D2Kj2G6o.webp",import.meta.url).href,zn=""+new URL("butterfly-CqrIr_jg.webp",import.meta.url).href,Tn=""+new URL("flask-DPOc-j86.png",import.meta.url).href,Sn=""+new URL("guardian-Dm5B0YXu.webp",import.meta.url).href,Fn=""+new URL("mantle-DrAKGcO4.webp",import.meta.url).href,_n=""+new URL("plume-YsgDmoEM.webp",import.meta.url).href,Pn=""+new URL("skyline-BAJAFfsc.webp",import.meta.url).href,Mn=""+new URL("wing--QBR9q1S.webp",import.meta.url).href,Un=["skyline","guardian","mantle","plume","wing","blooms","butterfly","flask"],Cn=[[-.438,.047,.035,2],[.444,.063,.032,5],[-.335,.072,.029,0],[-.368,.078,.021,4],[.288,.084,.021,1],[.35,.089,.039,0],[-.219,.101,.024,3],[-.308,.117,.047,5],[.405,.128,.022,4],[.195,.133,.027,4],[-.15,.154,.024,4],[.222,.181,.025,3],[-.421,.192,.074,0],[-.356,.209,.046,2],[.376,.224,.069,1],[-.267,.242,.037,3],[.451,.254,.055,2],[.297,.293,.034,5],[-.496,.312,.053,3],[.481,.356,.066,0],[-.328,.37,.031,4],[.327,.408,.102,5],[-.431,.424,.138,1],[-.26,.468,.055,2],[.448,.475,.117,2],[.265,.503,.042,3],[-.38,.552,.077,0],[.38,.588,.052,4],[-.493,.635,.218,5],[.49,.664,.183,1]],An=[[-.184,.083,.023,0],[.337,.105,.032,1],[-.391,.137,.035,3],[.102,.17,.024,2],[-.257,.217,.045,1],[.452,.257,.046,1],[.214,.293,.035,0],[-.083,.313,.033,2],[-.439,.354,.054,1],[.344,.43,.058,2],[-.283,.514,.05,0],[.451,.543,.086,0]],Ln=["eden","aether","nocturne","flora","aura","asteria","roses","jasmine","iris","marble","arcade","wisteria","sylph"],Wn=Object.assign({"./art/aether.webp":cn,"./art/arcade.webp":un,"./art/asteria.webp":pn,"./art/aura.webp":fn,"./art/eden.webp":vn,"./art/flora.webp":dn,"./art/iris.webp":mn,"./art/jasmine.webp":hn,"./art/marble.webp":gn,"./art/nocturne.webp":xn,"./art/roses.webp":yn,"./art/sylph.webp":wn,"./art/wisteria.webp":bn,"../../lakeGoddess/public/scene/blooms.webp":kn,"../../lakeGoddess/public/scene/butterfly.webp":zn,"../../lakeGoddess/public/scene/flask.png":Tn,"../../lakeGoddess/public/scene/guardian.webp":Sn,"../../lakeGoddess/public/scene/mantle.webp":Fn,"../../lakeGoddess/public/scene/plume.webp":_n,"../../lakeGoddess/public/scene/skyline.webp":Pn,"../../lakeGoddess/public/scene/wing.webp":Mn});async function ue(e){const s=new Image;return s.src=e,await s.decode(),s}async function Dn(e){if(typeof createImageBitmap!="function")return ue(e);const s=await fetch(e);if(!s.ok)throw new Error("无法加载花园贴图 "+s.status+" "+e);try{return await createImageBitmap(await s.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch(t){return console.warn("浏览器不支持此贴图的位图解码，改用普通图像",t),ue(e)}}async function xe(e){async function s(f,a){const r={};return await Promise.all(a.map(async c=>{const n=`${f}/${c}.${c==="flask"?"png":"webp"}`,o=Wn[n];if(!o)throw new Error(`Missing painting: ${n}`);r[c]=await e(o)})),r}const[t,i]=await Promise.all([s("./art",Ln),s("../../lakeGoddess/public/scene",Un)]);return{garden:t,lake:i}}const Vn=[[5,7,9,-1,8,7,5,-1,6,-1,4,2,3,-1,-1,-1],[3,5,7,8,9,7,6,5,4,6,8,10,11,9,7,6],[9,-1,11,12,10,-1,-1,7,8,-1,6,4,5,-1,-1,-1],[5,7,9,-1,10,-1,8,7,6,-1,3,6,5,-1,-1,-1]],ye=[[0,7,14,16],[-3,4,7,14],[-5,2,7,11],[0,7,12,16]],we=60/72/2,En=[le.crossing,.171,.342,.423,.602,.738,.812,.888,.972],pe=e=>146.832*2**(e/12);function oe(e){return pe([0,2,4,7,9][e%5]+12*Math.floor(e/5))}function Rn(e){const s=O(109),t=e.createGain();t.gain.value=0;const i=e.createDynamicsCompressor();i.threshold.value=-13,i.ratio.value=3,t.connect(i).connect(e.destination);function f(m,h){const l=Math.round(m*e.sampleRate),w=e.createBuffer(2,l,e.sampleRate);for(let S=0;S<2;S++){const _=w.getChannelData(S);for(let U=0;U<l;U++)_[U]=(2*s()-1)*(1-U/l)**h}return w}const a=e.createConvolver(),r=e.createGain();a.buffer=f(3.9,3.3),r.gain.value=.58,a.connect(r).connect(t);const c=e.createDelay(1),n=e.createGain();c.delayTime.value=we*1.5,n.gain.value=.19,c.connect(n),n.connect(a),n.connect(t);const o=e.createBufferSource(),u=e.createBiquadFilter(),b=e.createGain(),z=e.createBiquadFilter();o.buffer=f(6.8,0),o.loop=!0,z.type="highpass",z.frequency.value=170,u.type="lowpass",u.frequency.value=610,b.gain.value=.037,o.connect(z).connect(u).connect(b).connect(t),o.start();function T(m,h,l,w,S,_,U=0){const C=e.createOscillator(),A=e.createGain();C.frequency.value=h,C.detune.value=U,A.gain.setValueAtTime(0,l),A.gain.linearRampToValueAtTime(w,l+S),A.gain.exponentialRampToValueAtTime(1e-5,l+_),C.connect(A).connect(m),C.start(l),C.stop(l+_+.02)}function p(m,h,l,w,S,_,U){const C=e.createOscillator(),A=e.createGain(),j=e.createStereoPanner();j.pan.value=m,C.frequency.setValueAtTime(S,h),C.frequency.exponentialRampToValueAtTime(_,h+.41*l),C.frequency.exponentialRampToValueAtTime(U,h+l),A.gain.setValueAtTime(0,h),A.gain.linearRampToValueAtTime(w,h+.13*l),A.gain.exponentialRampToValueAtTime(1e-5,h+l),C.connect(A).connect(j),j.connect(t),j.connect(a),C.start(h),C.stop(h+l+.01)}function y(m,h){p(h,m,.24,.006,1386,2112,1804),p(h,m+.17,.16,.0048,1837,1962,1340),p(h,m+.28,.32,.004,1416,2230,1829),p(-.82*h,m+1.13,.29,.0031,1129,1702,1203),p(-.82*h,m+1.32,.23,.0032,1200,1738,1520)}function x(m,h,l){p(h,m,.142,l,418,998,1350),p(h,m,.098,l*.6,254,343,497),p(h*.72,m+.174,.109,l*.47,772,1440,1866)}function P(m,h,l,w,S=!1){const _=e.createStereoPanner();_.pan.value=se(h,-1,1),_.connect(a),_.connect(c),_.connect(t);const U=S?.049:.014;T(_,m,w,l,U,S?4.5:3.4),T(_,m*2.003,w,l*.28,U*.7,1.84),T(_,m*(S?3.94:3.009),w,l*.079,U,1.17),T(_,m*4.01,w,l*.035,.009,.62)}function g(m,h){const l=ye[m],w=e.createStereoPanner();w.pan.value=.19*Math.sin(h*.29),w.connect(a),w.connect(t),l.forEach((S,_)=>{const U=.054/(_+1),C=pe(S);T(w,C,h,U,1.45,9.9,-3.2),T(w,C,h+.16,U*.65,1.62,10.2,3.8),T(w,C*2,h,U*.22,.94,6.8)}),T(w,pe(l[0]-12),h,.04,1.24,8.7)}let v=0,k=0,F=-1,M=0,D=-1,W=0;function L(m){const h=[9,10,12,11,8,7,6,5],l=m*1.6-.8;M>.724&&x(e.currentTime,l,.045),P(oe(h[W++%h.length]),l,.098,e.currentTime,!0)}function d(m,h,l=e.currentTime){if(l-F<.033)return;const w=m<.207?0:m<.456?1:m<.748?2:3,S=Y(m,.8,.831,.852,.899),_=Y(m,.041,.078,.089,.117)+Y(m,.184,.23,.257,.298)+Y(m,.381,.443,.478,.554),U=se(Math.abs(h)*2.7+.65*_+.76*S);u.frequency.setTargetAtTime(555+1510*U+190*Math.sin(l*.64),l,.22);const C=V(.675,.782,m);if(b.gain.setTargetAtTime(.033+.031*C+.014*Math.cos(.92*l)+.094*U,l,.24),l+.09>=k){k=Math.max(l,k),v%8===0&&g((w+v/8)%ye.length,k),w===0&&v%16===2&&y(k,v%32===2?-.66:.67);const A=Vn[w][v%16];if(A>=0){const j=Math.cos(v*.723)*.39,Q=(.057+.027*s())*(v%4?.72:1);P(oe(A),j,Q,k,w===2)}v++,k+=we}F>=0&&M<X.to&&m>=X.to&&x(l,0,.094),F>=0&&l-D>.48&&En.some(A=>M<A&&m>=A)&&((w===1?[5,7,8,10,12,14]:[7,9,10,12]).forEach((j,Q)=>{P(oe(j),-.41+.19*Q,.058-.005*Q,l+.105*Q,!0)}),D=l),M=m,F=l}return{volume:t.gain,chime:L,update:d}}function Gn(e){let s,t,i=!1,f=0;function a(o){i=!1,e.disabled=!0,e.title=e.ariaLabel="浏览器无法播放声音",e.setAttribute("aria-pressed","false"),console.error(o)}async function r(){if(!s||!t)return;const o=s;window.clearTimeout(f);const u=i&&!document.hidden;u&&(await o.resume(),!i||document.hidden)||(t.volume.setTargetAtTime(u?1.08:0,o.currentTime,.08),u||(f=window.setTimeout(()=>{o.suspend().catch(a)},455)))}function c(o){try{s??(s=new AudioContext),t??(t=Rn(s)),i=o,e.setAttribute("aria-pressed",String(i)),e.title=e.ariaLabel=i?"关闭声音":"开启声音",r().catch(a)}catch(u){a(u)}}const n=()=>r().catch(a);return document.addEventListener("visibilitychange",n),{setEnabled:c,dispose(){document.removeEventListener("visibilitychange",n),window.clearTimeout(f),s==null||s.close().catch(a)},chime(o){i&&(t==null||t.chime(o))},update(o,u){i&&!document.hidden&&(t==null||t.update(o,u))}}}function In(e){const s=e.querySelector("#opening"),t=e.querySelector("#greeting");let i=-1;function f(a,r){const c=r.toFixed(3);(!a.style.opacity||Number(c)!==Number(a.style.opacity))&&(a.style.opacity=c,a.style.visibility=r>0?"visible":"hidden",a.style.transform=`translate(-50%, -50%) translateY(${(1-r)*12}px)`)}return a=>{if(i!==a.chapter){i=a.chapter;const r=Ae[i];t.dataset.place=String(i),t.querySelector("h2").textContent=r.title,t.querySelector("p").textContent=r.verse,t.querySelector("#latin").textContent=r.latin}f(s,a.intro),f(t,a.message)}}const On=`varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uView;

vec3 bright(vec2 d) {
  vec3 c = texture2D(uImage, vUv + d / uView).rgb;
  return c * smoothstep(.47, 1., dot(c, vec3(.21, .67, .12)));
}

void main() {
  vec3 glare = bright(vec2(-1., -1.)) + bright(vec2(1., -1.))
             + bright(vec2(-1., 1.)) + bright(vec2(1., 1.));
  gl_FragColor = vec4(glare * .25, 1.);
}
`,Bn=`varying vec2 vUv;
varying vec3 vWorld;
uniform float uTime;
uniform float uFrame;
uniform float uStride;
uniform float uAmbient;
uniform float uOpen;
uniform float uTrain;

mat2 turn(float angle) {
  float s = sin(angle), c = cos(angle);
  return mat2(c, s, -s, c);
}

void main() {
  vUv = uv;
  // Joint coordinates are in the 1024 x 1536 rig sheet, with positive y up.
  vec2 pixel = vec2(uv.x, 1. - uv.y) * vec2(1024., 1536.);
  float side = pixel.x >= 512. ? 1. : -1.;
  float x = abs(pixel.x - 512.);
  float y = pixel.y;
  vec3 p = vec3(x, 1520. - y, 0.);
  float breath = uAmbient * sin(uTime * 1.84 + uFrame * .046);
  float sway = uAmbient * sin(uTime * 1.41);
  float step = smoothstep(37., 55., uFrame);
  float extend = smoothstep(54., 71., uFrame);
  float reach = smoothstep(29., 48., uFrame);
  float lean = sin(step * 3.14);

  // Shoulders and elbows. The arms are free of the torso below the
  // armpits and have a graded attachment over the deltoid.
  float seam = 92. + .616 * max(0., y - 385.);
  seam += 54. * smoothstep(458., 615., y);
  float arm = smoothstep(289., 386., y) * (1. - smoothstep(713., 725., y));
  arm *= smoothstep(seam - 19. + 16. * smoothstep(335., 385., y), seam + 5., x);
  if (arm > 0.) {
    vec2 shoulder = vec2(84., 1185.);
    vec2 elbow = vec2(210., 1036.);
    float angle = -.369 + .04 * reach + .079 * extend + .022 * breath;
    float curl = -.093 + .041 * uOpen + .119 * reach + .032 * extend;
    if (side > 0.) {
      curl += .378 * extend + .017 * sway;
      angle += .048 * extend;
    }
    vec2 limb = p.xy;
    float lower = smoothstep(115., 245., length(p.xy - shoulder));
    limb = elbow + turn(curl * lower) * (limb - elbow);
    vec2 wrist = vec2(366., 912.);
    wrist = elbow + turn(curl) * (wrist - elbow);
    float hand = smoothstep(540., 619., y);
    float relax = .12 - .19 * extend + .045 * sway;
    limb = wrist + turn(relax * hand) * (limb - wrist);
    limb = shoulder + turn(angle) * (limb - shoulder);
    p.xy = mix(p.xy, limb, arm);
    p.z += arm * (lower * (24. + 42. * (1. - extend)) + hand * 15.);
  }

  float leg = smoothstep(735., 773., y) * (1. - smoothstep(133., 151., x));
  if (leg > 0.) {
    vec3 limb = p;
    float knee = 548.;
    float ankle = 216.;
    // Sagittal rotations preserve the length of each bone. The rear
    // calf swings away from the viewer as the knee travels forward.
    float raise = side > 0. ? uStride : .12 * lean;
    float femur = -.68 * raise;
    float shin = 1.02 * raise;
    float foot = .46 * raise;
    float hinge = smoothstep(933., 1010., y);
    float toe = smoothstep(1261., 1348., y);
    vec2 legPosition = limb.yz;
    legPosition = vec2(ankle, 0.) + turn((foot - shin) * toe) * (legPosition - vec2(ankle, 0.));
    legPosition = vec2(knee, 0.) + turn((shin - femur) * hinge) * (legPosition - vec2(knee, 0.));
    limb.yz = vec2(861., 0.) + turn(femur) * (legPosition - vec2(861., 0.));
    float inside = smoothstep(736., 1030., y);
    limb.x -= inside * (15. + (side > 0. ? 19. : 9.) * uStride);
    limb.x -= smoothstep(987., 1306., y) * (27. + (side < 0. ? 4. : -6.) * uStride);
    limb.z += side < 0. ? 9. * step : 0.;
    p = mix(p, limb, leg);
  }

  float skirt = (1. - arm) * (1. - leg) * smoothstep(521., 688., y);
  float hem = smoothstep(66., 251., x);
  p.x += skirt * hem * (uTrain * 19. + breath * 3.);
  p.y += skirt * hem * (uTrain * 42. + sin(uTime * 2. + x * .036) * uAmbient * 6.);
  p.z += skirt * (1. - hem) * 24.;
  p.x *= side;
  float upper = 1. - smoothstep(495., 824., y);
  p.y += upper * (4.1 * breath + 4. * uOpen - 6. * lean);
  p.x += upper * (-8. * lean + 3. * sway);
  float head = 1. - smoothstep(223., 279., y);
  vec2 pivot = vec2(0., 1253.);
  float tilt = .036 * breath + .036 * lean + .077 * uTrain;
  p.xy = pivot + turn(tilt * head) * (p.xy - pivot);
  float bow = -.26 * (1. - uOpen) - .1 * lean;
  p.yz = vec2(1253., 0.) + turn(-bow * head) * (p.yz - vec2(1253., 0.));
  p.z += head * (21. - x * .116);
  p.x += head * smoothstep(85., 140., x) * smoothstep(117., 218., y) * sway * 7.;
  // Let the two cord ends trail the bob while the knot stays pinned.
  float ribbon = smoothstep(615., 630., pixel.x) * smoothstep(143., 245., y) * head;
  p.x += ribbon * uAmbient * sin(uTime * 2.68 + uFrame * .071 - y * .027) * 9.;
  vec4 world = modelMatrix * vec4(p / 1506., 1.);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,jn=`uniform float uVanish;
varying vec2 vUv;
varying vec3 vWorld;
uniform sampler2D uBody;
uniform float uBlink;
uniform float uTime;
uniform float uSplash;
uniform float uFrame;
uniform float uAmbient;
uniform float uStride;

vec4 portrait() {
  vec2 px = vec2(vUv.x, 1. - vUv.y) * vec2(1024., 1536.);
  vec4 texel = texture2D(uBody, vUv, -.52);
  const vec2 eyeCenter = vec2(555., 173.);
  vec2 eye = px - eyeCenter;
  if (abs(eye.x) < 24. && abs(eye.y) < 24. && uBlink > .001) {
    // Sweep the inked lash over the iris, keeping its blue highlights
    // stationary. Pick up the lid and cheek colors on either side of the eye.
    float a = eye.x / 21.;
    float open = -12. + 10. * a * a + 1.3 * a;
    float shut = 6. - 8. * a * a + .75 * a;
    float dist = eye.y - mix(open, shut, uBlink);
    float column = (eyeCenter.x + eye.x * .5) / 1024.;
    vec3 upper = textureLod(uBody, vec2(column, 1. - 151. / 1536.), 0.).rgb;
    vec3 lower = textureLod(uBody, vec2(column, 1. - 189. / 1536.), 0.).rgb;
    vec3 skin = mix(upper, lower, smoothstep(-15., 16., eye.y));
    float edge = 1. - smoothstep(.8, 1.05, abs(a));
    float mask = edge * smoothstep(-23., -16., eye.y) * (1. - smoothstep(13., 19., eye.y));
    float cover = max(1. - smoothstep(-1., 1., dist), smoothstep(.69, .96, uBlink));
    float stroke = (2.6 - .89 * uBlink) * (1. + .37 * a);
    float lash = 1. - smoothstep(stroke - .7, stroke + .59, abs(dist));
    float weight = smoothstep(.0, .19, uBlink);
    texel.rgb = mix(texel.rgb, skin, weight * mask * cover);
    texel.rgb = mix(texel.rgb, vec3(.104, .035, .094), weight * edge * lash);
  }
  return texel;
}

void main() {
  if (vWorld.y < 0.) discard;
  vec4 p = portrait();
  if (p.a < .045) discard;
  float warm = smoothstep(.028, .139, p.r - p.b);
  vec3 tint = mix(vec3(.93, .97, 1.04), vec3(.988, .931, .895), warm);
  float glint = sin(vUv.x * 10. + vUv.y * 9. + uTime * .81 + uFrame * .13);
  float silver = smoothstep(.036, .12, p.b - p.r);
  // Keep the painted highlights and white scallops legible as the light moves.
  silver *= 1. - .81 * smoothstep(.81, .86, vUv.y);
  p.rgb = max(vec3(0.), (p.rgb - .48) * 1.047 + .458) * tint;
  if (vUv.y < .51 && vUv.x > .5) {
    float behind = smoothstep(.4, .65, 1. - vUv.y);
    p.rgb *= mix(vec3(1.), vec3(.853, .868, .963), behind * uStride);
  }
  p.rgb += vec3(.155, .2, .25) * silver * pow(max(0., glint), 9.) * uAmbient;
  float rim = exp(-max(vWorld.y, 0.) * 15.);
  p.rgb = mix(p.rgb, vec3(.66, .9, 1.), rim * (.43 + .54 * uSplash));
  p.rgb += vec3(.084, .19, .28) * uSplash * exp(-vWorld.y * 3.5);
  gl_FragColor = vec4(p.rgb, smoothstep(.03, .96, p.a));
  // A single world-space front passes through feathers, dress and reflection.
  float crest = vWorld.y + .038 * sin(42. * vWorld.x + 9. * vWorld.y);
  float edge = crest + .23 - 1.94 * uVanish;
  gl_FragColor.rgb += vec3(.36, .81, 1.) * exp(-abs(edge) * 16.) * uVanish;
  gl_FragColor.a *= smoothstep(-.09, .12, edge);
}
`,qn=`varying vec2 vUv;
varying vec3 vWorld;
varying float vLight;
uniform float uTime;
uniform float uFrame;
uniform float uTrain;
uniform float uAmbient;
uniform float uReach;

void main() {
  vUv = uv;
  float s = 2. * uv.x - 1.;
  float w = abs(s);
  float down = .83 - uv.y;
  float weight = smoothstep(.035, .98, w);
  float flutter = uTime * 2.36 + uFrame * .145 - w * 6.3 - down * 3.9;
  float fold = sin(19. * s + down * 4. + uTime * 1.2);
  // The panels rotate out of the slipstream, around the waist seam.
  float spread = mix(.468 + down * .112, .66, uTrain);
  float x = s * spread + .012 * weight * uAmbient * sin(flutter);
  x *= mix(1., max(.81, uReach), weight);
  float closed = .627 - down * .73 - pow(w, 1.65) * (.37 - .30 * down);
  float y = mix(closed, .63 - down * .53 - .022 * w, uTrain);
  y += weight * (.018 + .014 * uTrain) * sin(flutter + s) * uAmbient;
  y += .013 * fold * down * uAmbient;
  float z = -.038 - .18 * w - down * .054 + w * .075 * sin(flutter - 1.5);
  z += .036 * fold * down;
  vLight = .84 + .1 * cos(flutter) + .13 * fold * down;
  vec4 world = modelMatrix * vec4(x, y, z, 1.);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,Hn=`uniform float uVanish;
varying vec2 vUv;
varying vec3 vWorld;
varying float vLight;
uniform sampler2D uMantle;
uniform float uSplash;
void main() {
  if (vWorld.y < 0.) discard;
  vec4 c = texture2D(uMantle, vUv);
  if (c.a < .03) discard;
  float light = exp(-vWorld.y * 14.);
  c.rgb *= vec3(.88, .98, 1.13) * vLight;
  c.rgb += vec3(.023, .053, .094);
  c.rgb = mix(c.rgb, vec3(.65, .87, 1.), light * (.22 + .56 * uSplash));
  gl_FragColor = vec4(c.rgb, smoothstep(.02, .97, c.a));
  // A single world-space front passes through feathers, dress and reflection.
  float crest = vWorld.y + .038 * sin(42. * vWorld.x + 9. * vWorld.y);
  float edge = crest + .23 - 1.94 * uVanish;
  gl_FragColor.rgb += vec3(.36, .81, 1.) * exp(-abs(edge) * 16.) * uVanish;
  gl_FragColor.a *= smoothstep(-.09, .12, edge);
}
`,be=`attribute vec4 feather;
varying vec2 vUv;
#ifdef BEADS
  attribute vec4 drop;
  uniform vec2 uView;
  uniform float uSize;
  varying vec4 vColor;
  varying float vFocus;
#else
  varying vec3 vWorld;
  varying vec3 vWing;
#endif
uniform float uTime;
uniform float uLift;
uniform float uOpen;
uniform float uFrame;
uniform float uReach;
uniform float uAmbient;

vec3 direction(float elevation, float sweep) {
  return vec3(cos(elevation) * cos(sweep), sin(elevation), cos(elevation) * sin(sweep));
}

void main() {
  #ifdef BEADS
    vec3 local = vec3(drop.xy, -.018);
  #else
    vec3 local = position;
    vUv = uv;
    vWing = local;
  #endif
  float side = feather.x;
  float clock = uTime * 1.88 + uFrame * .075;
  float pitch = clamp(uLift, -1.1, 1.08);
  float up = max(pitch, 0.);
  float down = max(-pitch, 0.);

  // Unroll the wing into span and chord coordinates about the shoulder.
  vec2 q = mat2(.766, -.643, .643, .766) * ((local.xy - vec2(0., .104)) * vec2(.645, .596));
  float span = q.x;
  float chord = q.y;
  float arm = .576 + .258 * up - .167 * down;
  float flight = -.088 + .69 * up - .683 * down;
  flight = mix(-1.51, flight, uOpen);
  float sweep = .28 * down - .225 * up + .133 * uAmbient * sin(clock - 1.56 + side * .14);

  // Integrate a rounded wrist hinge so the two bones keep their lengths.
  float joint = .22;
  float flex = clamp((span - joint + .143) / .286, 0., 1.);
  float distal = .143 * flex * flex + max(0., span - joint - .143);
  vec3 inner = direction(arm, -.19);
  vec3 outer = direction(flight, sweep);
  vec3 axis = normalize(mix(inner, outer, flex));
  vec3 normal = normalize(cross(vec3(0., 0., 1.), axis));
  float twist = (.32 * down - .14 * up) * flex;
  vec3 crossAxis = normal * cos(twist) + cross(axis, normal) * sin(twist);
  float breadth = mix(.56, 1., uOpen) * (1.03 + up * .07);
  vec3 p = vec3(.033, .755, -.072) + inner * (span - distal) + outer * distal;
  p += crossAxis * chord * breadth;
  p.z += local.z + .041 * sin(span * 5.) - chord * chord * 1.15;

  // Each shaft has its own phase and flexes away from the overlying skin.
  float tip = feather.y * feather.y;
  float phase = clock - span * 5.2 + feather.z * 4.2;
  float flick = uAmbient * sin(phase * 1.67) * .022 * tip;
  p += normal * (flick - .016 * tip * down);
  p.z += tip * .065 * sin(phase) - .035 * feather.w * feather.w;
  p.y += uAmbient * .011 * span * sin(clock - span * 4.8 + side * .18);
  p.x *= side * mix(1., uReach, smoothstep(.018, .3, p.x));

  #ifdef BEADS
    // Fine trails thrown by the first upstroke, falling back into the lake.
    float release = smoothstep(20., 30., uFrame) * (1. - smoothstep(32., 51., uFrame));
    float age = fract(drop.z + uTime * (1.1 + drop.w * .44) + uFrame * .053);
    p.x += side * age * (.09 + feather.w * .28) * uReach;
    p.y -= age * (.078 + .18 * release + age * (.64 + .43 * drop.w));
    p.z += .16 * age * feather.w;
    vec4 world = modelMatrix * vec4(p, 1.);
    vec4 clip = projectionMatrix * viewMatrix * world;
    float width = max(4.2, (.005 + .018 * pow(drop.w, 4.)) * uSize * uView.y);
    clip.xy += 2. * position.xy * vec2(1., 1. + 1.63 * age) * width * clip.w / uView;
    float opacity = release * sin(3.141593 * age) * smoothstep(.0, .034, world.y);
    vColor = vec4(.78, .941, 1., opacity * (.4 + .58 * drop.w));
    vFocus = drop.w;
    vUv = 2. * position.xy;
    gl_Position = clip;
  #else
    vec4 world = modelMatrix * vec4(p, 1.);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  #endif
}
`,Kn=`uniform float uVanish;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vWing;
uniform sampler2D uPlume;
uniform sampler2D uWing;
uniform float uFrame;
uniform float uTime;
uniform float uLift;
uniform float uSplash;
uniform vec2 uPan;

void main() {
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  bool primary = vWing.z < 0.;
  vec4 p = primary ? texture2D(uPlume, vUv, -.6) : texture2D(uWing, vUv, -.38);
  if (vWorld.y < 0. || p.a < .038) discard;
  float clock = uTime * .91 + uFrame * .163;
  vec3 eye = normalize(cameraPosition - vWorld);
  vec3 light = normalize(vec3(.79 * sin(clock) - uPan.x * .44, .39 + .24 * uLift, 1.));
  vec3 halfVector = normalize(light + eye);
  float spec = pow(abs(dot(halfVector, n)), 24.);
  float sweep = sin(clock + 6.5 * vWing.x - vWing.y * 1.89);
  float pearl = pow(max(sweep, 0.), 16.);
  float sheen = (.32 * pearl + .26 * spec) * (.24 + .95 * p.g);
  vec3 cold = mix(vec3(.32, .8, 1.), vec3(.88, .64, 1.), .5 + .5 * sweep);
  vec3 color = p.rgb * vec3(.91, .99, 1.07);
  if (primary) color *= vec3(.51, .68, .89);
  color += cold * sheen + vec3(.032, .051, .12) * (1. - p.b);
  color = mix(color, vec3(.55, .85, 1.), exp(-vWorld.y * 12.) * (.3 + .7 * uSplash));
  gl_FragColor = vec4(color, smoothstep(.04, .79, p.a));
  // A single world-space front passes through feathers, dress and reflection.
  float crest = vWorld.y + .038 * sin(42. * vWorld.x + 9. * vWorld.y);
  float edge = crest + .23 - 1.94 * uVanish;
  gl_FragColor.rgb += vec3(.36, .81, 1.) * exp(-abs(edge) * 16.) * uVanish;
  gl_FragColor.a *= smoothstep(-.09, .12, edge);
}
`,Ue=`varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

void main() {
  vec2 p = abs(vUv);
  float r = length(p);
  float light = 0.;
  #ifdef RAYS
    light = (1. - smoothstep(.07, 1., p.y)) * (1. - p.x * p.x);
    light *= .59 + .41 * vUv.x;
  #endif
  #ifdef STARS
    light = exp(-9. * r) + .14 * exp(-3.5 * r);
    light += exp(-min(p.x, p.y) * 52.) * (1. - smoothstep(.01, 1., r)) * (.3 + .79 * vFocus);
  #endif
  #ifdef FIREFLIES
    float blurred = smoothstep(.4, .87, vFocus);
    float kernel = mix(.12, .34, blurred);
    light = (1. - smoothstep(.01, kernel, r)) * (1. - .44 * blurred);
    light += .29 * exp(-4.2 * r) * (1. - smoothstep(.58, 1., r));
  #endif
  #ifdef BEADS
    light = (1. - smoothstep(.05, .48, r)) + exp(-r * 4.) * .51;
    light += exp(-min(p.x, p.y) * 16.) * max(0., 1. - r) * pow(vFocus, 8.);
  #endif
  gl_FragColor = vec4(vColor.rgb, light * vColor.a);
}
`,Nn=[[[20,328,336],[70,309,325],[120,297,316],[170,272,328],[220,260,342],[270,244,348],[320,243,357],[370,243,359],[470,245,364],[570,249,368],[670,260,366],[770,260,360],[870,251,353],[970,239,339],[1070,226,316],[1170,206,285],[1270,178,242],[1320,161,215],[1370,140,185],[1420,114,149],[1470,82,106],[1502,54,76],[1522,27,32]],[[55,631,639],[120,609,626],[170,594,618],[220,559,640],[270,513,655],[320,497,669],[420,482,672],[520,469,675],[620,474,675],[720,485,684],[820,487,675],[920,492,672],[1020,492,654],[1120,481,632],[1220,468,598],[1320,452,550],[1370,439,515],[1420,424,474],[1450,410,437],[1475,391,395]],[[123,912,919],[170,888,907],[220,871,893],[270,833,903],[320,785,942],[370,765,962],[470,751,978],[570,752,991],[670,762,992],[770,781,987],[870,805,970],[970,826,943],[1020,830,923],[1070,828,895],[1120,818,861],[1170,797,813],[1190,783,787]]],Qn=[[175,1098,390,1252,2],[220,1050,573,1204,2],[265,1020,704,1105,2],[280,959,823,1025,1],[349,936,967,860,1],[420,868,1068,742,1],[466,808,1146,588,0],[512,749,1190,422,0],[548,680,1229,250,0],[581,629,1210,48,0]];function ke(e){const s=[],t=[],i=[],f=[],a=[],r=[];function c(p,y){const x=p-y;f.push(x-1,p-1,p,x-1,p,x)}const n=O(913),o=O(114),u=6,b=1190,z=1322;for(const p of[-1,1]){for(const[y,x,P,g,v]of Qn){const k=Nn[v],F=k[0][0],M=k[k.length-1][0]-F,D=n(),W=P-y,L=g-x;for(let d=0;d<8;d++)r.push(p,1,D,o()-.5),a.push(P/b,1-g/z,o(),o());k.forEach(([d,m,h],l)=>{const w=h-m+10,S=(d-F)/M;for(let _=0;_<=u;_++){const U=_/u-.5,C=U*w/M*1.14-Math.sin(Math.PI*S)*.063;_>0&&l>0&&c(s.length/3,u+1),s.push((y+W*S+L*C)/b,1-(x+L*S-W*C)/z,-.018),t.push(d/1536,1-((m+h)/2-U*w)/1024),i.push(p,S,D,U)}})}for(let y=0;y<=e;y++)for(let x=0;x<=e;x++)x>0&&y>0&&c(s.length/3,e+1),s.push(x/e,y/e,0),t.push(x/e,y/e),i.push(p,0,0,0)}const T=new $e;return T.setAttribute("position",new ae(s,3)),T.setAttribute("uv",new ae(t,2)),T.setAttribute("feather",new ae(i,4)),T.setIndex(f),{geometry:T,droplets:B(1,1,{drop:a,feather:r})}}function Yn(e,s){const t=new ve,i={uVanish:{value:0},uStride:{value:0},uTrain:{value:0},uOpen:{value:0},uLift:{value:0},uReach:{value:1},uBlink:{value:0}};function f(p,y,x,P){const g=new R({uniforms:{...s,...i,uBody:{value:e.guardian},uMantle:{value:e.mantle},uPlume:{value:e.plume},uWing:{value:e.wing}},vertexShader:y,fragmentShader:x,side:N,transparent:!0,depthWrite:!1});g.forceSinglePass=!0;const v=new G(p,g);return v.renderOrder=P,v.frustumCulled=!1,t.add(v),v}const a=ke(80),r={wing:a.geometry,mantle:new H(1,1,88,44),body:new H(1,1,146,196)};let c;const n=f(r.wing,be,Kn,2),o=f(a.droplets,be,Ue,2.5);o.material.defines={BEADS:1};const u=f(r.mantle,qn,Hn,3),b=f(r.body,Bn,jn,4);function z(p){p&&!c&&(c={wing:ke(32).geometry,mantle:new H(1,1,44,22),body:new H(1,1,68,98)});const y=p&&c?c:r;n.geometry=y.wing,u.geometry=y.mantle,b.geometry=y.body}function T(p){i.uVanish.value=p.vanish,t.visible=p.rise>-.05&&p.vanish<1,o.visible=p.frame>20&&p.frame<51,t.position.set(0,p.rise-1,-p.distance),i.uStride.value=p.stride,i.uTrain.value=p.train,i.uOpen.value=p.open,i.uLift.value=p.lift,i.uReach.value=p.reach;const y=Math.abs((p.time+2)%5.86-3.25),x=V(19,31,p.frame);i.uBlink.value=1-x*V(.018,.126,y)}return{rig:t,update:T,setCompact:z}}const Xn=`attribute vec4 layoutData;
attribute vec4 variation;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
uniform float uFocal;
uniform float uEye;
uniform float uHorizon;
uniform float uWide;
uniform float uAmbient;
uniform vec2 uView;

varying vec2 vUv;
varying float vHeight;
varying vec4 vLook;

mat2 rotation(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

void main() {
  float aspect = uView.x / uView.y;
  float d = layoutData.y;
  float scale = 1. / max(.1, 1. - d * 1.55 * uTravel);
  float below = d * scale + uProgress * .047;
  float distanceToEye = uEye * uFocal / below;
  float x = layoutData.x * aspect * pow(scale, .85) * (1. + .366 * uProgress);
  float phase = 6.283 * variation.x;
  float size = layoutData.z * scale * mix(.625, 1.06, uWide);
  float wind = sin(uTime * .814 + phase) * uAmbient;
  float bank = sin(phase + uTime * .61 + uProgress * 2.3);
  x += .014 * bank * uAmbient;
  float lift = .0;
  vec3 p = vec3(position.xy, 0.);
  vUv = uv;

  #ifdef BUTTERFLIES
    float beat = uTime * (6. + 5. * variation.y) + uProgress * 21. + phase;
    float theta = .68 + .56 * sin(beat);
    p.z = abs(p.x) * sin(theta);
    p.x *= cos(theta);
    p.y *= .68;
    p.yz = rotation(-.57 - variation.z * .65) * p.yz;
    p.xz = rotation(.81 * bank) * p.xz;
    p.xy = rotation(.57 * sin(phase + .45 * uTime)) * p.xy;
    lift = .024 + .054 * variation.w + .026 * wind + .008 * sin(beat * .5);
    lift += uProgress * uProgress * (.065 + variation.y * .136);
    x += .034 * cos(uTime * .63 + phase) + .024 * wind;
  #endif

  #ifdef BLOOMS
    vUv = (uv * .986 + .007 + vec2(mod(layoutData.w, 3.), 1. - floor(layoutData.w / 3.))) / vec2(3., 2.);
    p.y = (p.y + .301) * (.59 + variation.w * .155);
    p.xy = rotation(.065 * bank + .115 * (variation.y - .5)) * p.xy;
    p.x *= variation.z < .5 ? -1. : 1.;
    p.z = -p.y * .092;
    p.y += wind * .021;
  #endif
  #ifdef RINGS
    p = vec3(position.x, 0., position.y) * 2.46;
  #endif
  float unit = distanceToEye / uFocal;
  vec3 world = vec3(x * unit, lift * unit, -distanceToEye) + p * size * unit;
  vHeight = world.y;
  float near = smoothstep(.405, .69, below);
  vLook = vec4(layoutData.w, near, phase, 1. - smoothstep(1.12, 1.31, uHorizon + below));
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
}
`,Zn=`varying vec2 vUv;
varying float vHeight;
varying vec4 vLook;
uniform sampler2D uArt;
uniform float uTime;

vec3 tint(float color) {
  if (color < .5) return vec3(.74, .884, 1.22);
  if (color < 1.5) return vec3(1.18, .57, .96);
  if (color < 2.5) return vec3(1.25, 1.01, .45);
  return vec3(.72, 1.1, .9);
}

void main() {
  if (vHeight < -.0001 || vLook.w < .01) discard;
  #ifdef RINGS
    vec2 p = vUv - .5;
    float radius = length(p);
    float a = atan(p.y, p.x);
    float wave = sin(77. * radius - uTime * 2. + vLook.z + .21 * sin(a * 7.));
    float line = pow(max(wave, 0.), 5.) * (1. - smoothstep(.18, .47, radius));
    float shadow = .52 * (1. - smoothstep(.03, .207, radius));
    line *= .135 + .104 * sin(a * 4. + uTime);
    vec3 color = mix(vec3(.008, .018, .062), vec3(.42, .69, 1.), line / (shadow + line + .001));
    gl_FragColor = vec4(color, vLook.w * (shadow + line));
  #else
    vec4 texel = texture2D(uArt, vUv, vLook.y * 2.29 - .69);
    if (texel.a < .02) discard;
    #ifdef BLOOMS
      float pulse = .5 + .5 * sin(vLook.z + uTime * 1.6);
      texel.rgb *= vec3(.94, .88, 1.04) * (.89 + .16 * pulse);
      texel.rgb += vec3(.008, .038, .127);
      texel.rgb *= .74 + .26 * smoothstep(.0, .006, vHeight);
    #else
      texel.rgb = (texel.rgb * 1.14 + .016) * tint(vLook.x);
      texel.a = smoothstep(.03, .83, texel.a);
    #endif
    gl_FragColor = vec4(texel.rgb, texel.a * vLook.w);
  #endif
}
`;function $n(e,s){const t=new ve;function i(f){const a=f==="BUTTERFLIES",r=O(a?19:173),c=a?An:Cn,n=c.flatMap(()=>[r(),r(),r(),r()]),o=B(a?8:1,a?3:1,{layoutData:c.flat(),variation:n}),u=new R({defines:{[f]:1},uniforms:{...s,uArt:{value:a?e.butterfly:e.blooms}},vertexShader:Xn,fragmentShader:Zn,side:N,transparent:!0,depthWrite:!1});u.forceSinglePass=!0;const b=new G(o,u);b.frustumCulled=!1,b.renderOrder=a?7:6,f==="RINGS"&&(b.layers.set(1),b.renderOrder=5),t.add(b)}return i("RINGS"),i("BLOOMS"),i("BUTTERFLIES"),t}const Jn=`attribute vec4 seed;
attribute vec4 drift;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;
uniform vec2 uView;
uniform vec2 uPan;
uniform vec2 uOrigin;
uniform float uTime;
uniform float uWide;
uniform float uProgress;
uniform float uFrame;
uniform float uSpeed;
uniform float uSplash;
uniform float uSize;

const float pi = 3.141593;

void main() {
  float aspect = uView.x / uView.y;
  float pixel = 1. / uView.y;
  float life = uTime * (.61 + drift.y) + seed.x * 6.28;
  float intensity = .5 + .5 * sin(life * 2.43);
  vec2 xy = position.xy;
  vUv = 2. * xy;
  vec3 cold = mix(vec3(.48, .84, 1.), vec3(.93, .81, 1.), drift.x);
  vFocus = drift.w;

  #ifdef STARS
    vec2 sky = vec2((seed.x - .5) * aspect * 1.08, .71 * seed.y);
    sky *= 1. + .046 * uProgress;
    sky -= uPan * .003;
    float altitude = .061 + min(.13, .49 * abs(sky.x));
    float size = .008 + .057 * pow(seed.z, 7.);
    float flicker = .18 + .82 * pow(intensity, 4.);
    vec2 p = sky + xy * max(size, pixel * 8.);
    vColor = vec4(cold, flicker * smoothstep(altitude, altitude + .065, sky.y));
    gl_Position = vec4(2. * p.x / aspect, 2. * p.y - projectionMatrix[2].y, .99, 1.);
  #endif

  #ifdef RAYS
    float theta = .108 + seed.x * (pi - .216);
    vec2 dir = vec2(cos(theta), sin(theta));
    float t = fract(seed.y + uProgress * .39 + uTime * .009);
    float extent = .068 + .205 * drift.w + .085 * abs(uSpeed);
    float radius = .147 + t * .81;
    float width = max(pixel * 1.65, .0016);
    vec2 p = vec2(0., .049) + dir * (radius + xy.x * extent);
    p += vec2(-dir.y, dir.x) * xy.y * width;
    float fade = smoothstep(.028, .17, t) * (1. - smoothstep(.81, 1., t));
    fade *= smoothstep(.114, .258, p.y);
    float strength = (.13 + .36 * seed.w) * (.56 + .44 * intensity);
    vColor = vec4(cold, fade * (strength + .27 * abs(uSpeed)));
    gl_Position = vec4(2. * p.x / aspect, 2. * p.y - projectionMatrix[2].y, .99, 1.);
  #endif

  #ifdef FIREFLIES
    float depth = fract(seed.y + .57 * uProgress);
    float phase = uTime * (.29 + .41 * drift.w) + drift.z * 6.28;
    float x = (seed.x - .5) * (.85 + depth * .59) * aspect;
    x += sin(phase) * .034 - uPan.x * .046 * depth;
    float y = (.123 - seed.z * seed.z * .79) * (.46 + .69 * depth);
    y += .034 * cos(phase * 1.24) + uPan.y * .024 * depth;
    y += .29 * smoothstep(.18, .93, uProgress) * drift.y;
    float size = (.012 + .057 * pow(drift.x, 3.)) * (.63 + depth * depth * 1.5);
    vec2 p = vec2(x, y) + xy * size;
    float fade = smoothstep(0., .2, depth) * (1. - smoothstep(.88, 1., depth));
    fade *= smoothstep(.022, .107, abs(x) + .46 * abs(y + .012));
    fade *= .17 + .915 * pow(intensity, 1.64);
    vec3 rose = vec3(1., .414, .69);
    vec3 warm = mix(rose, vec3(1., .86, .34), step(.5, seed.w));
    vColor = vec4(drift.w < .53 ? cold : warm, fade);
    vFocus = depth;
    gl_Position = vec4(p.x * 2. / aspect, p.y * 2. - projectionMatrix[2].y, .1, 1.);
  #endif

  #ifdef BEADS
    float t = fract(seed.z + uFrame * .047 + uTime * (.65 + drift.x * .38));
    float angle = seed.x * 2. * pi;
    float wave = smoothstep(5., 19., uFrame) * (1. - smoothstep(29., 55., uFrame));
    float radius = .047 + .27 * wave + (seed.y + t) * (.082 + .22 * uSplash);
    float top = (.012 + .31 * pow(drift.w, 3.)) * (.12 + uSplash);
    vec3 p = vec3(radius * cos(angle), 4. * top * t * (1. - t), radius * sin(angle));
    p.z -= uOrigin.y;
    float size = .002 + .015 * pow(seed.w, 4.) + .013 * uSplash * drift.z;
    float diameter = max(3. * pixel, size * uSize);
    vec4 clip = projectionMatrix * viewMatrix * vec4(p, 1.);
    vec2 stretch = vec2(1., 1. + abs(t - .5) * .87 * uSplash);
    clip.xy += 2. * xy * diameter * stretch * clip.w / vec2(aspect, 1.);
    gl_Position = clip;
    float fade = sin(t * pi) * smoothstep(4., 10., uFrame);
    fade *= .29 + .85 * uSplash + .28 * wave;
    fade *= .14 + .86 * smoothstep(-.05, .2, sin(angle) + abs(cos(angle)) * .56);
    vColor = vec4(.64, .893, 1., fade);
  #endif
}
`,et=`uniform vec2 uOrigin;
uniform float uSide;
uniform float uTime;
uniform float uFrame;
uniform float uSplash;
varying vec2 vFlow;
varying float vCrest;

void main() {
  float a = 3.141593 * uv.x;
  float s = uv.y;
  float t = uTime * 2.5 + uFrame * .23;
  float spread = smoothstep(4., 23., uFrame);
  float tooth = .5 + .5 * sin(19. * a + t) * sin(28. * a - .6 * t);
  float peak = .021 + .062 * tooth + .063 * pow(tooth, 5.);
  float height = peak * (2. * s - s * s) * uSplash;
  float radius = .08 + .3 * spread + s * (.016 + .073 * s) + .046 * tooth;
  vec3 p = vec3(cos(a) * radius, height, uSide * radius * sin(a) - uOrigin.y);
  vFlow = vec2(uv.x, s);
  vCrest = tooth;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}
`,nt=`varying vec2 vFlow;
varying float vCrest;
uniform float uSplash;
uniform float uTime;
uniform sampler2D uWaves;

void main() {
  float s = vFlow.y;
  float noise = texture2D(uWaves, vFlow * vec2(2.23, .29) - vec2(0., .12 * uTime)).b;
  float lace = smoothstep(.39, .76, noise * .81 + .18 * vCrest + .33 * (1. - s));
  float highlight = smoothstep(.73, 1., s) * vCrest + pow(1. - s, 4.);
  vec3 c = mix(vec3(.32, .76, 1.), vec3(1.), .34 * lace + .77 * highlight);
  float opacity = uSplash * (.72 * highlight + .53 * lace) * smoothstep(.03, .25, sin(vFlow.x * 3.141593));
  gl_FragColor = vec4(c, min(.98, opacity));
}
`;function tt(e){const s=new ve,t=O(756);function i(n,o,u){const b=Array.from({length:o*4},t),z=Array.from({length:o*4},t),T=B(1,1,{seed:b,drift:z}),p=new R({defines:{[n]:1},uniforms:e,vertexShader:Jn,fragmentShader:Ue,transparent:!0,depthWrite:!1,blending:tn,blendEquation:nn,blendSrc:en,blendDst:ge,blendSrcAlpha:Je,blendDstAlpha:ge}),y=new G(T,p);return y.frustumCulled=!1,y.renderOrder=u,s.add(y),y}i("STARS",260,-3),i("RAYS",67,-2),i("FIREFLIES",155,8).layers.set(1);const f=i("BEADS",660,9),a=new H(1,1,190,14),r=[1,-1].map(n=>{const o=new R({uniforms:{...e,uSide:{value:n}},vertexShader:et,fragmentShader:nt,transparent:!0,depthWrite:!1,side:N});o.forceSinglePass=!0;const u=new G(a,o);return u.frustumCulled=!1,u.renderOrder=n===1?5:1,s.add(u),u});function c(n){f.visible=n>3;for(const o of r)o.visible=n>4&&n<42}return{group:s,update:c}}const at=`varying vec2 vUv;
uniform sampler2D uSky;
uniform sampler2D uWaves;
uniform sampler2D uMirror;
uniform vec2 uView;
uniform vec2 uPan;
uniform vec2 uOrigin;
uniform vec4 uTouches[5];
uniform float uHorizon;
uniform float uTime;
uniform float uFrame;
uniform float uProgress;
uniform float uTravel;
uniform float uWide;
uniform float uSplash;
uniform float uEye;
uniform float uFocal;
uniform float uImpact;

const vec3 silver = vec3(.62, .86, 1.);
const vec3 azure = vec3(.23, .63, 1.);

float sat(float x) {
  return clamp(x, 0., 1.);
}

float bell(float x) {
  return exp(-x*x);
}

float mist(vec2 p) {
  float a = texture2D(uWaves, p * vec2(1.3, 7.) + uTime * vec2(.008, -.005)).b;
  float b = texture2D(uWaves, p * vec2(2.9, 14.) - vec2(uTime * .018, 0.)).b;
  return (.7 * a + .3 * b);
}

// Coordinates use viewport heights and start at the vanishing point.
// The shore, ridges and galaxy subtend different angles during the dolly.
vec3 sky(vec2 p) {
  float aspect = uView.x / uView.y;
  float h = max(p.y, 0.);
  float focal = mix(.205, .475, uWide);
  float v = atan(h / focal) / atan(.685 / focal);
  float ridge = 1. - smoothstep(.26, .61, v);
  float coast = 1. - smoothstep(.0, .16, v);
  float depth = .018 + .096 * ridge + .134 * coast;
  float width = max(.661, aspect * 1.06);
  float u = (p.x + uPan.x * (.002 + depth * .079)) / (width * (1. + depth * uProgress));
  v /= 1. + uProgress * (.035 + .075 * ridge);
  vec2 tex = vec2(.5 + u, .004 + .994 * v);
  vec3 color = texture2D(uSky, tex).rgb;
  // Keep stellar pinpoints round on phones while fitting the entire valley.
  float blend = smoothstep(.41, .63, v) * (1. - uWide);
  vec2 zenith = vec2(.512 + p.x / 2.24 + .018 * uProgress, .395 + h * .935);
  color = mix(color, texture2D(uSky, zenith).rgb, blend);
  float star = smoothstep(.46, 1., v) * smoothstep(.47, .98, color.g);
  float pulse = sin(uTime * 2. + dot(tex, vec2(132., 212.)));
  color *= .88 + .22 * star * pulse;
  color = mix(color, color * vec3(.75, .69, .81), smoothstep(.48, .94, v));
  color += vec3(.024, .006, .047) * smoothstep(.37, .95, v);

  float center = p.x * (1. - .13 * uProgress);
  float halo = bell(center / (.155 + .075 * uWide));
  float glow = halo * bell((h - .06) / (.13 + .07 * uProgress));
  color += vec3(.11, .25, .29) * glow;
  color += vec3(.15, .14, .16) * halo * bell(h / .065);
  if (h < .105) {
    float fog = mist(p + vec2(uTravel * .023, 0.));
    float bank = smoothstep(.22, .79, fog);
    float density = (.22 + .39 * bank) * bell(h / (.018 + bank * .037));
    color = mix(color, vec3(.57, .76, .96), density);
    color += vec3(.24, .318, .36) * (.39 + bank * .74 + halo * .32) * exp(-h * 76.);
  }
  return color;
}

// Derivative of a travelling packet of circular waves. xy is the
// surface slope, z stores the light caught along the forward crest.
vec3 ring(vec2 delta, float radius, float width, float strength) {
  float r = length(delta);
  float x = (r - radius) / width;
  float envelope = bell(x * .44) * strength * smoothstep(0., width * 2., r);
  float wave = sin(x * 2.75);
  return vec3(delta * wave / max(r, .0001), pow(max(0., -wave), 4.)) * envelope;
}

vec3 surfaceWaves(vec2 pos, vec2 noise) {
  vec2 d = pos - uOrigin;
  float r = length(d);
  float opened = smoothstep(2., 9., uFrame);
  float crest = .13 + .42 * uSplash;
  float strength = opened * (.86 + .58 * uSplash);
  float roll = uTime * .22 + uFrame * .018;
  float rip = fract(roll);
  float stepWave = smoothstep(48., 58., uFrame);
  float radius = .078 + .007 * sin(uTime * 2.01) + .32 * smoothstep(7., 28., uFrame) - .355 * smoothstep(31., 56., uFrame);
  d.x += .016 * stepWave;
  vec2 rough = d + noise * (.006 + .016 * uSplash);
  vec3 slope = ring(rough, radius, .021, strength * .81);
  slope += ring(rough, radius + .086 + .016 * sin(uTime * 1.46), .016, strength * .41);
  slope += ring(rough, radius + rip * .69, .032, strength * 2.1 * rip * (1. - rip));
  slope += ring(rough, radius + .17 + rip * .96, .037, strength * 1.33 * rip * (1. - rip));
  slope += ring(rough, crest, .037, 1.3 * uSplash);
  slope += ring(rough, crest + .18, .022, uSplash * .94);
  slope *= 1. - .23 * smoothstep(.6, 1.7, r);

  // Much closer rings encircle the vial in the opening shot.
  if (uFrame < 19.) {
    float z = uEye * uFocal / (.955 + .014 * uFrame - uHorizon);
    vec2 front = pos - vec2(-uPan.x * .006, z);
    front.y *= .82;
    front += noise * .008 * z;
    float arc = .68 + .26 * sin(atan(front.y, front.x) * 4. + uTime * 1.68);
    float phase = fract(uTime * .18 + uFrame * .017);
    float power = (1. - smoothstep(6., 19., uFrame));
    slope += ring(front, z * (.238 + .009 * cos(uTime)), z * .012, power * arc);
    slope += ring(front, z * (.166 + .007 * sin(uTime)), z * .009, power * arc * .66);
    slope += ring(front, z * (.07 + .29 * phase), z * .012, power * 2.9 * phase * (1. - phase));
  }
  for (int i = 0; i < 5; i++) {
    vec4 touch = uTouches[i];
    float t = uTime - touch.z;
    if (t >= 0. && t < 2.45) {
      vec2 diff = pos - vec2(touch.x, touch.y - uTravel);
      float scale = max(.55, touch.y - uTravel) / uFocal;
      float amp = touch.w * smoothstep(0., .1, t) * (1. - smoothstep(.13, 2.45, t));
      slope += ring(diff, scale * sqrt(t) * .159, scale * .009, amp);
    }
  }
  // The stone hits the lake where the goddess stood. Disturb the reflected
  // sky at the actual contact point, including while backing out of the dive.
  if (uImpact > 0. && uImpact < 1.) {
    float t = uImpact;
    float energy = smoothstep(0., .047, t) * (1. - smoothstep(.21, .95, t));
    vec2 ripple = d + noise * .021;
    slope += ring(ripple, .024 + .78 * sqrt(t), .018, energy * 2.35);
    slope += ring(ripple, .013 + .57 * sqrt(t), .022, energy * 1.67);
    slope += ring(ripple, .47 * t, .04, energy * 1.22);
  }
  return slope;
}

vec3 lake(vec2 p) {
  float aspect = uView.x / uView.y;
  float distanceToEye = uEye * uFocal / max(.0007, p.y);
  vec2 position = vec2(p.x / uFocal, 1.) * distanceToEye;
  vec2 world = position + vec2(0., uTravel);
  vec2 flow = uTime * vec2(.013, .021);
  world.y += .052 * sin(1.32 * world.x + 1.09 * world.y - uTime * .44);
  vec2 a = texture2D(uWaves, world * vec2(.38, .78) + flow).rg - .5;
  vec2 b = texture2D(uWaves, world * vec2(.88, 1.18) - flow * 1.23).gr - .5;
  vec2 c = texture2D(uWaves, world * vec2(.09, .29) - flow * .53).rg - .5;
  vec2 capillary = texture2D(uWaves, world * vec2(.82, 2.7) + .014 * c + flow * 1.31).rg - .5;
  vec2 wind = a * .58 + b * .42 + c * .69 + capillary * .29;
  vec3 wave = surfaceWaves(position, a + b);
  float near = smoothstep(0., .38, p.y);
  float lakeMask = smoothstep(0., .037, p.y);
  vec2 offset = wind * vec2(.008, .025) * (.39 + near * .74);
  offset += wave.xy * vec2(.013, .03) * (.56 + near);
  vec2 mirror = p + offset * lakeMask;
  mirror.y = abs(mirror.y);
  vec3 reflected = sky(mirror);
  vec2 uv = vec2(.5 + mirror.x / aspect, uHorizon + mirror.y);
  vec4 object = texture2D(uMirror, uv);
  reflected = reflected * (1. - object.a) + object.rgb;

  float facing = sat(p.y / length(vec3(p, uFocal)));
  float fresnel = pow(1. - facing, 4.);
  vec3 deep = vec3(.009, .037, .108);
  vec3 water = mix(deep, reflected * vec3(.91, .955, 1.), .52 + fresnel * .42);
  water *= mix(vec3(1.), vec3(.395, .54, .773), smoothstep(.145, .63, p.y));
  water += vec3(.025, .1, .185) * lakeMask * bell(p.x / .32) * bell(p.y / .26);

  // Broken path of moonlight, most concentrated near the horizon.
  float path = bell((p.x + offset.x * 3.) / (.033 + p.y * .24));
  float highlights = smoothstep(.136, .475, wind.y + .24 * capillary.x);
  float glitter = smoothstep(.315, .54, .82 * capillary.y + .37 * a.x + .18 * b.y);
  water += silver * path * (.067 + highlights * .49) * exp(-p.y * 2.);
  water += silver * (.48 * glitter + .031 * highlights) * lakeMask;
  water += mix(azure, silver, sat(.67 + wind.x)) * (wave.z * .49 + .108 * abs(wave.y)) * lakeMask;
  water += azure * (.085 * length(wave.xy)) * lakeMask;

  // Foam and a shallow pool of light tied to the exact intersection of
  // the rig with the plane, including the change from two feet to one.
  vec2 delta = position - uOrigin + vec2(.016 * smoothstep(48., 58., uFrame), 0.);
  float dist = length(delta);
  float intensity = smoothstep(2., 9., uFrame);
  float halo = bell(dist / (.21 + .36 * uSplash));
  float foam = sat(.55 + (a.x + b.y) * 1.4 + wave.z);
  water += vec3(.27, .57, .74) * halo * intensity * (.25 + uSplash * (.44 + foam * .76));
  water += silver * bell((dist - .3) / .182) * uSplash * foam * foam * .55;
  float impulse = smoothstep(.0, .056, uImpact) * (1. - smoothstep(.074, .49, uImpact));
  water += silver * bell(dist / .137) * impulse * (.94 + foam);
  return water;
}

void main() {
  float aspect = uView.x / uView.y;
  vec2 p = vec2((vUv.x - .5) * aspect, vUv.y - (1. - uHorizon));
  vec3 color = p.y >= 0. ? sky(p) : lake(vec2(p.x, -p.y));
  float line = exp(-abs(p.y) * uView.y * .92);
  color += silver * line * .108;
  color += azure * exp(-abs(p.y) * 125.) * .056;
  gl_FragColor = vec4(color, 1.);
}
`,ot=`varying vec2 vUv;
uniform sampler2D uFlask;
uniform float uTime;
uniform float uFrame;

void main() {
  vec4 c = texture2D(uFlask, vUv);
  vec2 p = vUv - vec2(.502, .495);
  float glow = exp(-length(p) * 14.) * (.81 + .29 * sin(uTime * 2.46));
  float shine = sin(vUv.x * 11. + vUv.y * 4.6 - .94 * uTime);
  c.rgb *= vec3(.71, .805, .985);
  c.rgb += vec3(.16, .58, .89) * glow;
  c.rgb += vec3(.156, .27, .31) * pow(max(0., shine), 6.) * max(0., c.b - c.r);
  gl_FragColor = vec4(c.rgb, smoothstep(.042, .84, c.a) * (1. - smoothstep(12., 16., uFrame)));
}
`,it=`attribute vec4 seed;
uniform vec2 uView;
uniform vec4 uHands;
uniform vec3 uLanding;
uniform float uTime;
varying vec2 vUv;
varying vec4 vColor;
varying float vPoint;

const float pi = 3.14159265;
const int lights = LIGHT_COUNT;

void main() {
  int i = gl_InstanceID % lights;
  bool image = gl_InstanceID >= lights;
  float star = float(i % 3);
  bool head = i < 3;
  float lag = head ? 0. : .206 * seed.x;
  float aspect = uView.x / uView.y;
  float moment = uLanding.z - lag - star * .022;
  float rise = smoothstep(.012, .33, moment);
  float t = smoothstep(.28, 1., moment);
  float lift = sin(pi * t);
  float turn = star * pi * 2. / 3. + 4.26 * t + uTime * .21;
  vec2 lip = vec2((uHands.x - .5) * aspect, uHands.y - .5);
  vec2 p = mix(lip, uLanding.xy, t);
  p.y -= .44 * uHands.w * (1. - rise);
  // Diverge into three small orbits, coalesce and land at the point
  // where the guardian's feet meet the mirror. Every sample is reversible.
  float radius = min(.19, aspect * .32);
  p.x += lift * radius * cos(turn);
  p.y += lift * (.188 + .082 * sin(turn));
  vec2 dust = vec2(cos(seed.w * pi * 2.), sin(seed.w * pi * 2.));
  p += dust * lag * (.11 + .09 * seed.z) * (.17 + lift);
  float size = head ? .144 : .009 + .037 * seed.z;
  float a = head ? .928 : .65 * (1. - .72 * seed.x);
  a *= smoothstep(-.061, .237, moment) * (1. - smoothstep(.955, 1.069, moment));
  if (image) {
    float shore = mix(-.56, uLanding.y, t);
    p.y = shore * 2. - p.y;
    p.x += .0045 * sin(515. * p.y + 2.8 * uTime);
    a *= .43 * smoothstep(.19, .4, t);
    size *= 1.26;
  }
  vec3 tint = star < .5 ? vec3(1., .466, .167) :
    star < 1.5 ? vec3(.231, 1., .721) : vec3(.437, .683, 1.);
  if (head && !image) {
    // A single bright burst, just before the first water rings appear.
    float flash = exp(-abs(uLanding.z - 1.004) * 17.);
    a += flash * .412;
    size += flash * .13;
  }
  vUv = position.xy * 2.;
  vColor = vec4(tint, a);
  vPoint = image ? .49 : 1.;
  gl_Position = vec4(2. * (p + position.xy * size) / vec2(aspect, 1.), .1, 1.);
}
`,Ce=`varying vec2 vUv;
varying vec4 vColor;
varying float vPoint;

void main() {
  float r = length(vUv);
  float blur = .22 * (1. - smoothstep(.18, .91, r));
  float glow = exp(-r * 4.7) + .69 * exp(-r * 1.89) * (1. - smoothstep(.4, 1., r));
  vec2 d = abs(vUv);
  float flare = exp(-34. * d.x - 3.7 * d.y) + exp(-4.1 * d.x - 34. * d.y);
  float pin = exp(-r * 19.) * 2.;
  float intensity = mix(blur, pin + .69 * flare + .473 * glow, vPoint);
  vec3 color = vColor.rgb + vec3(.31) * pin;
  gl_FragColor = vec4(color, intensity * vColor.a);
}
`;function rt(e,s,t,i){const f=new ce(1,1,{depthBuffer:!1}),a=2*Math.atan(.5/J)*180/Math.PI,r=new de(a,1,.015,80),c=new $,n=Array.from({length:5},()=>new E(0,0,-10,0));let o=0;const u={uView:{value:t},uFocal:{value:J},uTime:{value:0},uPan:{value:new K},uOrigin:{value:new K},uImpact:{value:0},uFrame:{value:0},uProgress:{value:0},uEye:{value:0},uWide:{value:0},uSplash:{value:0},uSpeed:{value:0},uHorizon:{value:0},uSize:{value:0},uAmbient:{value:0},uTravel:{value:0},uWaves:{value:i}},b=Z(at,{...u,uMirror:{value:f.texture},uSky:{value:s.skyline},uTouches:{value:n}}),z=new E,T=Z(ot,{...u,uFlask:{value:s.flask},uHands:{value:z}},`
    varying vec2 vUv;
    uniform vec4 uHands;
    void main() {
      vUv = uv;
      vec2 xy = uHands.xy + (uv - vec2(.505, .94)) * uHands.zw;
      gl_Position = vec4(xy * 2. - 1., 0., 1.);
    }
  `);T.material.transparent=!0;const p=new an,y=O(4112),x=216,P=Array.from({length:x*4},y),g=new G(B(1,1,{seed:[...P,...P]}),new R({uniforms:{...u,uLanding:{value:p},uHands:{value:z}},defines:{LIGHT_COUNT:x},vertexShader:it,fragmentShader:Ce,transparent:!0,blending:ne,depthWrite:!1,depthTest:!1}));g.frustumCulled=!1;const v=Yn(s,u),k=tt(u);c.add(v.rig,$n(s,u),k.group);function F(d,m){r.aspect=d,r.updateProjectionMatrix(),v.setCompact(m),f.setSize(Math.ceil(t.x*.66),Math.ceil(t.y*.66))}function M(d,m){const h=m?-1:1;r.position.set(d.x,h*d.eye,0),m?r.layers.disable(1):r.layers.enable(1),r.projectionMatrix.elements[9]=h*(2*d.horizon-1),r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}function D(d,m){u.uPan.value.set(d.panX,d.panY),u.uTime.value=d.time,u.uOrigin.value.set(-d.x,d.distance),u.uFrame.value=d.frame,u.uProgress.value=d.progress,u.uImpact.value=d.impact,u.uEye.value=d.eye,u.uTravel.value=d.travel,u.uHorizon.value=d.horizon,u.uSize.value=d.size,u.uWide.value=d.wide,u.uSplash.value=d.splash,u.uSpeed.value=d.speed,u.uAmbient.value=d.ambient,v.update(d),k.update(d.frame),M(d,!0),e.setRenderTarget(f),e.clear(),e.render(c,r),M(d,!1),e.setRenderTarget(m),e.render(b,r),e.render(c,r)}function W(d){const{frame:m}=d.lake;if(d.flask===0||m>=16)return;u.uTime.value=d.time,u.uFrame.value=m;const h=d.handTop+.35*V(0,15,m)+.033*m/15;z.set(d.handX,1-h,d.handSize*1.094/d.aspect,d.handSize),e.render(T,r);const l=(d.progress-X.from)/(X.to-X.from);if(l>-.065){const{x:w,size:S,horizon:_,gap:U}=d.lake;p.set(-w*S,.5-_-U,l),e.render(g,r)}}function L(d,m,h,l){if(h<=d.horizon+.018||d.reduced)return!1;const w=d.eye*J/(h-d.horizon),S=(m-.5)*d.aspect*w/J;return n[o].set(S,w+d.travel,d.time,l),o=(o+1)%n.length,!0}return{render:D,hands:W,ripple:L,resize:F,bottle:T}}const st=`attribute vec4 band;
#ifdef PLANET
attribute vec4 path;
#endif
uniform vec2 uOrbit;
uniform vec2 uGates;
uniform float uTime;
uniform float uTravel;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMark;
varying vec2 vUv;
const float tau = 6.2831853;

mat2 rotate(float angle) {
  return mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
}

void main() {
  float t = .107 * uTime + .182 * (uTravel - uGates.y);
  float tilt = band.z * (1. + .16 * cos(t * 2. + band.w));
  float axis = band.w + t * sign(tilt);
  float a = uv.x * tau;
  float tube = band.y;
  float radius = uOrbit.x + band.x;
  float enamel = 0.;
  vec3 n;
  #ifdef PLANET
    a = path.x * tau + (path.z + 1.) * t;
    float longitude = tau * uv.x;
    float latitude = (uv.y - .5) * tau * .5;
    n = vec3(cos(longitude) * cos(latitude), sin(latitude), sin(longitude) * cos(latitude));
    tube = path.y;
    enamel = path.z == 0. ? 2. : 3. + mod(path.w + path.z, 3.);
  #else
    float thread = tau * uv.y;
    n = vec3(cos(a) * cos(thread), sin(a) * cos(thread), sin(thread));
    if (gl_InstanceID == 0) {
      enamel = 1.;
      float petal = pow(.5 + .5 * cos(12. * (a - t)), 19.);
      tube *= 1. + .74 * petal;
    }
  #endif
  vec3 p = vec3(cos(a), sin(a), 0.) * radius + n * tube;
  p.yz = rotate(tilt) * p.yz;
  p.xy = rotate(axis) * p.xy;
  n.yz = rotate(tilt) * n.yz;
  n.xy = rotate(axis) * n.xy;
  vWorld = p + vec3(0., uOrbit.y, -uGates.y);
  vN = n;
  vUv = uv;
  vMark = vec2(a - t, enamel);
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
}
`,lt=`uniform float uTime;
uniform float uTravel;
uniform vec2 uGates;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMark;
varying vec2 vUv;
const vec3 ivory = vec3(1., .961, .81);
const vec3 gold = vec3(1., .693, .269);
const vec3 blue = vec3(.253, .496, .998);
const float tau = 6.2831853;

float tooth(float angle, float count) {
  return abs(fract(angle * count / tau + .5) - .5);
}

void main() {
  float depth = uGates.y - uTravel;
  float appear = (1. - smoothstep(8.6, 11.4, depth)) * smoothstep(-1.9, -.5, depth);
  appear *= smoothstep(.025, .31, vWorld.y);
  if (appear < .01) discard;
  vec3 n = normalize(vN);
  vec3 eye = normalize(cameraPosition - vWorld);
  vec3 reflection = reflect(-eye, n);
  vec3 light = normalize(vec3(.61, .77, .64));
  float fresnel = pow(1. - max(0., dot(n, eye)), 2.);
  float noon = clamp(.51 + .5 * dot(n, light), .0, 1.);
  float lamp = pow(max(0., dot(light, reflection)), 22.);
  float band = exp(-abs(reflection.y - .23) * 9.);
  float sheen = .34 + .66 * sin(9. * reflection.y + reflection.z * 3.);
  float scan = sin(vMark.x * 5. - uTime);
  vec3 metal = mix(vec3(.18, .078, .15), gold, noon);
  metal += ivory * (.79 * lamp + .36 * band + .24 * sheen + .22 * fresnel);
  metal += vec3(.23, .24, .497) * max(0., -n.y);
  float kind = vMark.y;
  vec3 color = metal;
  #ifdef PLANET
    vec3 jewel = kind < 2.5 ? blue : kind < 3.5 ? vec3(.4, .95, 1.) :
      kind < 4.5 ? vec3(.99, .45, .31) : vec3(.71, .62, 1.);
    float w = sin(vUv.x * tau * 4. + uTime * .36);
    float gas = .53 + .21 * w + .17 * sin(vUv.y * 63. + w * 1.37);
    color = mix(jewel * .17, jewel, noon * .845) + fresnel * ivory * .48 + lamp * 1.15;
    color += jewel * gas * .38;
    float trim = abs(vUv.y - .5 + .06 * w);
    color = mix(color, metal, 1. - smoothstep(.014, .038, trim));
    color += vec3(.14, .21, .38) * pow(max(0., scan), 8.) * (.32 + fresnel);
  #else
    if (kind > .5) {
      // A chased gold edge, minute ticks and twelve pointed bezels.
      float y = abs(cos(vUv.y * tau));
      float mark = tooth(vMark.x, 120.);
      float tick = 1. - smoothstep(.05, .126, mark);
      float diamond = tooth(vMark.x, 12.) * 8. + y;
      float inlay = 1. - smoothstep(.61, .688, y);
      inlay *= smoothstep(.86, .95, diamond);
      inlay *= 1. - tick * smoothstep(.11, .43, y);
      vec3 sapphire = mix(vec3(.031, .056, .194), blue, .19 + .28 * noon + .17 * band);
      color = mix(metal, sapphire + .22 * lamp, inlay);
      color += ivory * exp(-abs(y - .67) * 21.) * .72;
      color += ivory * exp(-abs(y - .092) * 28.) * .59;
    } else {
      color += ivory * (.107 + .23 * scan);
    }
  #endif
  float flash = (kind > 1.5 ? .094 : .31) * pow(max(0., scan), 16.);
  color += gold * (flash + .52 * (1. - appear));
  gl_FragColor = vec4(color, appear);
}
`,ze=[[0,.076,0,0],[-.102,.014,0,0],[.105,.016,0,0],[.19,.011,0,0],[.53,.031,.83,.8],[.59,.012,.83,.8],[.75,.024,-.91,-.51],[.31,.014,.53,1.41]],ct=[0,4,6,7],Te=[12,5,4,3];function ut(e,s){const t=[],i=[];ct.forEach((c,n)=>{for(let o=0;o<Te[n];o++){const u=n===0?.109:o===0?.187:.061+.034*n;t.push(...ze[c]),i.push(o/Te[n],u,n,o)}});function f(c){const n=c?B(32,16,{band:t,path:i}):B(512,12,{band:ze.flat()}),o=new R({uniforms:s,vertexShader:st,fragmentShader:lt,side:N,transparent:!0,defines:c?{PLANET:1}:{}});o.forceSinglePass=!0;const u=new G(n,o);return u.frustumCulled=!1,u.renderOrder=1,e.add(u),u}const a=f(!1),r=f(!0);return c=>{const n=fe[1]-c;a.visible=r.visible=n>-1.9&&n<11.4}}const pt=`uniform float uTime;
uniform float uKind;
uniform vec4 uPose;
uniform vec4 uWeather;
uniform vec2 uPan;
varying vec2 vUv;
varying float vDrape;

mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}
float band(float x, float a, float b, float c, float d) {
  return smoothstep(a, b, x) * (1. - smoothstep(c, d, x));
}

void main() {
  vUv = uv;
  vec2 px = vec2(uv.x, 1. - uv.y) * vec2(1024., 1536.);
  float x = px.x, y = px.y;
  // Work in local pixel coordinates during skinning. Positive z points
  // toward the camera. The centres are measured on the individual poses.
  vec3 p = vec3(px, 0.);
  float time = uTime * uWeather.w;
  float appear = uPose.x, greet = uPose.y, leave = uPose.z, give = uPose.w;
  float breath = sin(1.76 * time + uKind) * uWeather.w;
  float sway = sin(1.14 * time + uKind + .34) * uWeather.w;
  float upper = 1. - smoothstep(428., 726., y);
  float wind = 1. + .58 * leave + .54 * (1. - appear);
  float salut = sin(greet * 3.14159);
  vec2 collar = vec2(462., 269.);
  float hem = smoothstep(557., 1105., y);
  float freeCloth = 0.;
  float cradle = 0.;

  if (uKind < .5) {
    // Palm, elbow, and shoulder are separate pivots. Lift the offering
    // in an arc, opening the wrist while the forearm reaches forwards.
    float arm = smoothstep(516., 571., x) * band(y, 265., 313., 492., 591.);
    vec2 hand = vec2(686., 378.);
    vec2 elbow = vec2(581., 495.);
    vec2 shoulder = vec2(548., 357.);
    float bend = smoothstep(555., 619., x) * arm;
    float wrist = smoothstep(663., 706., x) * arm;
    float throwAngle = .26 * give - .135 * greet - .054 * salut;
    p.xy = hand + turn(wrist * (-.085 * breath + .17 * greet - .23 * give)) * (p.xy - hand);
    p.xy = elbow + turn(bend * (throwAngle + .049 * sway)) * (p.xy - elbow);
    p.yz = vec2(elbow.y, 0.) + turn(-.39 * bend * greet) * vec2(p.y - elbow.y, p.z);
    p.xy = shoulder + turn(arm * (.025 * breath - .085 * salut)) * (p.xy - shoulder);
    p.z += arm * 18.;
    float train = smoothstep(574., 722., x) * band(y, 418., 506., 845., 1088.);
    freeCloth = train * smoothstep(551., 944., x);
    float lift = (1. - smoothstep(121., 371., x)) * smoothstep(493., 624., y);
    p.y -= lift * (17. * salut + 11. * breath);
  } else if (uKind < 1.5) {
    collar = vec2(541., 321.);
    // The index and middle fingers brush the strings at different phases.
    float reach = sin(greet * 13. + time * 2.3) * uWeather.w;
    float hand = band(x, 592., 665., 752., 786.) * band(y, 337., 374., 450., 482.);
    vec2 wrist = vec2(639., 483.);
    p.xy = wrist + turn(.062 * reach * hand) * (p.xy - wrist);
    p.z += hand * (14. + 7. * reach);
    p.x += hand * sin(time * 5. + y * .15 + 24. * greet) * 3.;
    float strum = band(x, 686., 715., 748., 791.) * band(y, 290., 332., 478., 498.);
    p.x += strum * sin(28. * time + x * .71) * .97;
    float knee = smoothstep(755., 926., y) * smoothstep(494., 657., x);
    float ankle = smoothstep(1093., 1294., y);
    p.yz = vec2(807., 0.) + turn(knee * (.24 * sway - .19 * salut)) * vec2(p.y - 807., p.z);
    p.xy = vec2(745., 857.) + turn(knee * (.042 * breath - .058 * salut)) * (p.xy - vec2(745., 857.));
    p.x += ankle * knee * sway * 9.;
    freeCloth = (1. - smoothstep(25., 401., x)) * smoothstep(257., 444., y);
    hem *= 1. - knee;
  } else {
    collar = vec2(503., 270.);
    // The gap between the swept fringe and the brass rim is diagonal.
    // Confine the orrery's lift to its side even on the coarse mobile mesh.
    float gap = clamp(322. + 1.06 * (y - 200.), 292., 392.);
    float blend = 12. + 28. * smoothstep(276., 416., y);
    cradle = (1. - smoothstep(gap - blend, gap + blend, x)) * band(y, 54., 121., 431., 619.);
    float ease = .8 * give + .2 * greet;
    vec2 orb = vec2(236., 278.);
    p.xy = orb + turn(cradle * (.024 * sway - .059 * ease)) * (p.xy - orb);
    p.xy += vec2(16. * ease, -22. * ease + 6. * breath) * cradle;
    p.z += cradle * (18. + 18. * ease);
    float veil = smoothstep(621., 941., x) * smoothstep(137., 419., y);
    freeCloth = veil;
  }

  // A shallow curved facial surface supports a nod and a tiny gaze turn.
  vec2 d = p.xy - collar;
  float head = 1. - smoothstep(-47., 19., d.y);
  float temple = uKind > 1.5 ? 195. : 133.;
  head *= (1. - cradle) * (1. - smoothstep(temple, temple + 83., abs(d.x)));
  float dome = max(0., 1. - dot((d + vec2(0., 116.)) / 148., (d + vec2(0., 116.)) / 148.));
  p.z += head * 31. * dome;
  p.xz = vec2(collar.x, 0.) + turn(head * (.08 * uPan.x - .18 * salut)) * vec2(d.x, p.z);
  p.yz = vec2(collar.y, 0.) + turn(head * (-.18 * (1. - appear) + .107 * salut)) * vec2(d.y, p.z);
  float tilt = .028 * breath + (uKind == 1. ? -.086 : .067) * salut - .022 * uPan.x;
  p.xy = collar + turn(tilt * head) * (p.xy - collar);
  float fringe = head * smoothstep(67., 129., abs(d.x)) * smoothstep(-181., -54., d.y);
  float breeze = uKind > 1.5 ? .65 * (1. - .35 * leave) : wind;
  p.x += fringe * (5. * sway + 5. * sin(time * 2.29 + y * .028)) * breeze;
  p.x += upper * (4.8 * sway + 6. * salut);
  p.y -= upper * (3.7 * breath + 4. * greet);
  p.z += upper * 12. * salut;

  // A pinned waist and free edge, with phase lag along the bias of the
  // fabric. Small folds run along the larger, slower wind wave.
  float fall = max(freeCloth, hem);
  float phase = .013 * y + .008 * x - 1.98 * time - 3.7 * greet;
  float pleat = sin(.042 * x + .006 * y - 1.23 * time);
  float billow = sin(phase) * wind;
  p.x += fall * (11. * billow + 6. * sway + 14. * leave);
  p.y += fall * (11. * cos(phase) + 6. * pleat + freeCloth * 19. * billow);
  p.z += fall * (21. * billow + 7. * pleat - 48. * freeCloth);
  vDrape = fall * (.057 * billow + .028 * pleat);
  vec3 local = vec3(p.x - 512., 768. - p.y, p.z) / 1536.;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(local, 1.);
}
`,ft=`varying vec2 vUv;
varying float vDrape;
uniform sampler2D uBody;
uniform sampler2D uNoise;
uniform float uTime;
uniform float uKind;
uniform vec4 uPose;
uniform vec4 uEye;
uniform float uLid;
uniform vec2 uPan;

vec3 complexion(vec3 source, vec2 px) {
  vec2 d = (px - uEye.xy) / uEye.zw;
  if (max(abs(d.x), abs(d.y)) > 1.27) return source;
  float curl = d.x * d.x;
  float upper = -.86 + .64 * curl - .18 * d.x;
  float lower = .81 - .83 * curl - .17 * d.x;
  float lash = mix(upper, .48 - .47 * curl - .17 * d.x, uLid);
  float iris = (1. - smoothstep(.37, .78, abs(d.x))) * (1. - smoothstep(.41, .84, abs(d.y)));
  vec2 look = vec2(-uPan.x, uPan.y) * vec2(.00161, .00072) * iris;
  vec3 eye = texture2D(uBody, vUv + look, -.44).rgb;
  vec3 face = mix(source, eye, iris);
  if (uLid > .001) {
    vec3 skin = mix(vec3(1., .84, .773), vec3(1., .88, .82), smoothstep(-1., .7, d.y));
    float edge = (1. - smoothstep(.85, 1.08, abs(d.x))) * smoothstep(-1.25, -.94, d.y);
    float mask = (1. - smoothstep(max(.81, lower), 1.16, d.y)) * edge;
    float cover = max(1. - smoothstep(-.07, .05, d.y - lash), smoothstep(.61, .94, uLid));
    float weight = smoothstep(0., .19, uLid);
    face = mix(face, skin, mask * cover * weight);
    float thickness = (.16 - .05 * uLid) * (1. + .3 * d.x);
    float line = 1. - smoothstep(thickness - .04, thickness + .055, abs(d.y - lash));
    face = mix(face, vec3(.17, .043, .117), edge * weight * line);
  }
  return face;
}

float sparkle(vec2 delta, float k) {
  vec2 d = abs(delta) / k;
  float pin = exp(-length(d) * 2.4);
  return pin + exp(-dot(d, vec2(.49, 6.))) + exp(-dot(d, vec2(6., .49)));
}

void main() {
  vec4 texel = texture2D(uBody, vUv, -.41);
  if (texel.a < .032) discard;
  vec2 px = vec2(vUv.x, 1. - vUv.y) * vec2(1024., 1536.);
  vec3 c = complexion(texel.rgb, px);
  float visibility = uPose.x * (1. - uPose.z);
  vec3 aura = uKind < .5 ? vec3(1., .71, .89) :
    uKind < 1.5 ? vec3(.56, 1., .9) : vec3(.45, .69, 1.);
  float edge = smoothstep(.03, .956, texel.a);
  float gold = smoothstep(.143, .38, c.r - c.b) * smoothstep(.44, .76, c.g);
  gold *= smoothstep(.06, .16, c.g - c.b);
  float sheen = sin(.035 * px.x - .024 * px.y + uTime * 2.4 + uPose.y * 8.);
  float flash = pow(max(0., sheen), 13.);
  c *= 1. + vDrape;
  c += vec3(.25, .22, .17) * gold * flash;
  float rim = 1. - smoothstep(.73, .97, texel.a);
  c += aura * (.26 * rim + .06 * (1. - vUv.x));

  vec2 jewel = uKind < .5 ? vec2(441., 332.) : uKind < 1.5 ? vec2(753., 554.) : vec2(236., 278.);
  vec2 crown = uKind < .5 ? vec2(546., 81.) : uKind < 1.5 ? vec2(654., 134.) : vec2(571., 80.);
  float pulse = .55 + .45 * sin(uTime * 2.83 + 6. * uPose.y);
  float glint = sparkle(px - crown, 9.) * (1. - pulse);
  glint += sparkle(px - jewel, uKind > 1.5 ? 32. : 15.) * pulse * .64;
  c += (aura + .26) * glint;
  if (uKind > .5 && uKind < 1.5) {
    float strings = (1. - smoothstep(44., 55., abs(px.x - 760.))) *
      (1. - smoothstep(78., 95., abs(px.y - 423.)));
    c += strings * vec3(.55, .43, .31) * pow(max(0., sin(px.x * .229 - 7.1 * uTime - uPose.y * 26.)), 8.);
  }

  if (visibility < .999) {
    vec2 fleck = vUv * vec2(1.37, 2.61) + uTime * .017;
    float dust = texture2D(uNoise, fleck).b;
    float dustFine = texture2D(uNoise, fleck * 8.5).r;
    // Form a complete luminous silhouette before resolving the silk and
    // the face. Only the tips of the train lag behind the rest of the pose.
    float veil = .17 * (1. - smoothstep(.04, .56, vUv.y));
    float cut = visibility - .42 - veil + .31 * (dust - .5) + .24 * (dustFine - .5);
    float reveal = smoothstep(-.29, .34, cut);
    float ghost = smoothstep(.06, .48, visibility);
    edge *= mix(ghost * .59, 1., reveal);
    float shimmer = 1. - smoothstep(.007, .078, abs(cut));
    c = mix(.87 * aura + .11 + c * .19, c, smoothstep(-.09, .26, cut));
    c += aura * (.26 * shimmer + .09 * (1. - reveal));
  }
  if (edge < .01) discard;
  gl_FragColor = vec4(c, edge);
}
`,vt=`varying vec2 vUv;
uniform float uTime;
uniform float uKind;
uniform vec4 uPose;

float line(float d, float w) {
  float aa = max(.001, fwidth(d) * .65);
  return 1. - smoothstep(w - aa, w + aa, abs(d));
}
float ray(float a, float count) {
  return abs(fract(a * count / 6.2831853 + .5) - .5) * 6.2831853 / count;
}

void main() {
  vec2 p = (vUv * 2. - 1.) * 1.28;
  float r = length(p);
  float angle = atan(p.y, p.x);
  float time = uTime * .062 + uPose.y * .24;
  float a = angle + time;
  if (r > 1.25) discard;
  float show = smoothstep(.038, .61, uPose.x) * (1. - smoothstep(.0, .81, uPose.z));
  vec3 nectar = vec3(1., .694, .234);
  vec3 spirit = uKind < 1.5 ? vec3(.29, 1., .83) : vec3(.27, .4, 1.);
  float pulse = .83 + .17 * cos(uTime * 2. - angle * 3.);
  float rim = line(r - .755, .0045) + .73 * line(r - .8, .0028);
  float corona = exp(-abs(r - .77) * 13.);
  float radial = abs(cos(angle * 13. + time)) * abs(sin(angle * 17. - time));
  float beams = pow(radial, 2.) * (1. - smoothstep(.53, 1.23, r));
  float gold = rim + .39 * corona + .58 * beams;
  float gems = 0.;

  if (uKind < .5) {
    // Eight intersecting petals run from the centre of the disc to the
    // flowers on its rim. Each mirrored pair shares a single pair of arcs.
    vec2 q = mat2(cos(time), sin(time), -sin(time), cos(time)) * p;
    mat2 stepAngle = mat2(.707107, .707107, -.707107, .707107);
    float petals = 0.;
    for (int i = 0; i < 4; i++) {
      float arch = length(abs(q) - vec2(.404, -.18)) - .442;
      petals += line(arch, .0036);
      q = stepAngle * q;
    }
    float gap = ray(a, 8.);
    vec2 bud = vec2(gap * r, r - .807);
    float petal = .058 + .018 * cos(5. * atan(bud.x, bud.y));
    float outline = length(bud) - petal;
    float silk = line(outline, .0045) + .29 * (1. - smoothstep(-.02, .01, outline));
    float vine = r - .816 - .081 * cos(8. * a);
    nectar = vec3(1., .791, .69);
    spirit = vec3(.516, .306, .899);
    gold += .91 * petals + .7 * line(r - .59, .0032);
    gold += silk + .73 * line(vine, .0035) * smoothstep(.051, .115, gap);
    gems = exp(-length(bud) * 61.) + exp(-gap * 57. - abs(r - .81) * 18.);
  } else if (uKind < 1.5) {
    // Swept harp strings and a feathered edge.
    float sweep = a - .74 * r;
    gold += line(ray(sweep, 32.) + abs(.75 - r) * .29 - .064, .0034);
    gems = exp(-ray(a, 8.) * 66. - abs(.78 - r) * 12.);
    gold += line(r - .912, .003) * smoothstep(.15, .45, sin(a * 8.));
  } else {
    // An astrolabe with a moving inner ecliptic and a minute scale.
    gold += line(r - .94, .0035);
    gold += line(r - .62, .003);
    float tick = ray(a, 72.);
    gold += line(tick * r, .003) * (1. - smoothstep(.019, .028, abs(r - .88)));
    float arc = length(vec2(p.x * cos(a - angle) - p.y * sin(a - angle),
      (p.y * cos(a - angle) + p.x * sin(a - angle)) * 1.9));
    gold += line(arc - .99, .005);
    gems = exp(-ray(a, 8.) * 37. - abs(r - .94) * 35.);
  }
  vec2 d = vec2(ray(angle - time * .76, 8.) * .79, abs(r - .8));
  float glint = exp(-d.x * 142. - d.y * 14.) + exp(-d.y * 196. - d.x * 19.);
  gold += glint * 1.9 + gems;
  vec3 tint = nectar * gold * pulse + (.16 * corona + .44 * exp(-r * r * 2.)) * spirit;
  gl_FragColor = vec4(tint, show * (1. - smoothstep(1., 1.25, r)));
}
`,dt=[{x:456,y:155,eye:[507,175,24,17]},{x:521,y:189,eye:[577,207,26,19]},{x:477,y:151,eye:[532,173,27,18]}],q=2.27;function mt(e,s){const t=new de(2*Math.atan(.5)*180/Math.PI,1,.035,55),i=new $,f={...s,uPose:{value:new E},uKind:{value:0},uPan:{value:new K},uLid:{value:0},uBody:{value:e.flora},uEye:{value:new E}},a=new H(1,1,125,181),r=new H(1,1,60,92),c=new R({uniforms:f,vertexShader:pt,fragmentShader:ft,transparent:!0,depthWrite:!0,side:N});c.forceSinglePass=!0;const n=new G(a,c),o=new G(new H(1,1),new R({uniforms:f,transparent:!0,depthWrite:!1,blending:ne,fragmentShader:vt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `}));o.renderOrder=-1,i.add(o,n);function u(b,z,T){const p=z.actor;if(p.presence<.001)return;const y=dt[p.id],x=q/p.size,P=(p.x-.5)*z.aspect-z.panX*.018,g=p.top+z.panY*.009;t.aspect=z.aspect,t.updateProjectionMatrix(),f.uKind.value=p.id,f.uBody.value=e[Le[p.id]],f.uPose.value.set(p.appear,p.hello,p.leave,p.gift),f.uPan.value.set(z.panX,z.panY),f.uEye.value.fromArray(y.eye);const v=Math.abs((z.time+p.id*.917)%5.64-3.79),k=V(.14,.83,p.appear)*V(.02,.138,v);f.uLid.value=z.reduced?0:1-k,n.geometry=T?r:a,n.position.set(P*x,(.5-g-p.size*.5)*x,-x),n.scale.set(q,q,q),n.rotation.z=(p.id===1?1:-1)*(.13*(1-p.appear)+.065*p.leave);const F=n.position;if(o.position.set(F.x+q*(y.x-512)/1536,F.y+q*(768-y.y)/1536,F.z-.115),p.id===0){const M=-o.position.z/x;o.position.x*=M,o.position.y*=M,o.scale.setScalar(q*(.514+.02*p.hello)*M)}else o.scale.setScalar(q*(.535+.026*p.hello));o.rotation.y=.19*z.panX+.34*(1-p.appear),o.rotation.x=.1*z.panY,b.render(i,t)}return{render:u,scene:i}}function ht(e){const{id:s,top:t,x:i,size:f,hello:a,gift:r}=e.actor,c=(i-.5)*e.aspect-.018*e.panX,n=.5-t-.009*e.panY,o=Math.sin(e.time*1.76+s)*e.ambient;return s===0?[c+f*.15,n-f*(.203-.022*a+.027*r-.008*o)]:s===1?[c+f*.155,n-f*(.26-.004*o)]:[c+f*(-.18+.011*r),n-f*(.181-.016*r+.002*o)]}function gt(e,s,t){const{progress:i,aspect:f,time:a,actor:r}=e,c=V(.151,.224,i),n=i*54+.37*Math.sin(a*.66),o=Math.min(.27,f*.31),u=.84*Math.sin(n)+.16*Math.cos(n*1.7),b=.122*Math.sin(n*1.4)+.06*Math.cos(n*.8),z=.019*Math.sin(a*2.34),T=Y(i,.259,.301,.351,.418),p=I(I(s,u*o,c),s+.115*Math.cos(n*1.7),T),y=.051*V(.123,.148,i),x=I(I(t+.015+y,b,c),t+.143*Math.sin(n),T)+z,P=V(.085,.14,i),g=o*.51*Math.sin(i*56+.28)+.012*Math.cos(a*1.7),v=.06+.11*Math.sin(32*i)+z,k=.073+.021*Math.cos(n)+.013*r.hello,F=V(.669,.757,i),M=.5-e.lake.horizon-e.lake.gap;return[I(I(g,p,P),-e.lake.x*e.lake.size,F),I(I(v,x,P),M,F)+.043*Math.sin(F*Math.PI),k*I(.7,1,e.wide)*(1-.67*F),V(.025,.052,i)*(1-V(.694,.753,i))]}const xt=`attribute vec4 seed;
attribute vec4 drift;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
uniform vec4 uGuide;
uniform vec2 uView;
uniform vec4 uWeather;
uniform vec4 uFace;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

void main() {
  vUv = uv;
  float time = uTime;
  float phase = seed.x * 6.2832 + time * (.45 + drift.x);
  float t = fract(seed.z + uTravel * .072 + time * (.012 + drift.y * .019));
  float depth = 11.8 * (1. - t) + .38;
  float fade = smoothstep(.015, .22, t) * (1. - smoothstep(.979, 1., t));
  fade *= 1. - smoothstep(.69, .764, uProgress);
  float day = smoothstep(.19, .25, uProgress) * (1. - smoothstep(.427, .485, uProgress));
  float night = smoothstep(.425, .487, uProgress);
  float wind = .33 + uWeather.x * .28 + .42 * day;
  float x = (seed.y - .5) * 8. + wind * sin(phase);
  float y = .36 + seed.w * 3.17 + .145 * cos(phase * 2.1);
  vec3 p = vec3(position.xy, 0.);
  float size = .05;
  vFocus = smoothstep(.68, .983, t);

  #ifdef PETALS
    // Tumbling curled petals in a horizontal gust. Gravity determines the
    // fall, while the angle of the blade modulates lateral drag.
    float fall = fract(seed.w + time * (.032 + .063 * drift.y));
    float flutter = phase * 2.24 + uTravel * .1;
    x += .13 * cos(flutter) - .52 * fall;
    y = 3.57 - fall * 3.59 + .08 * sin(flutter * 2.);
    fade *= smoothstep(.01, .14, fall) * (1. - smoothstep(.83, 1., fall));
    p.z = .79 * p.y * p.y + .27 * p.x * p.x + .14 * p.x;
    p.y *= .78;
    p.xy = turn(flutter) * p.xy;
    p.yz = turn(phase * 2.9) * p.yz;
    p.xz = turn(cos(phase) * 1.3) * p.xz;
    size = .036 + .099 * pow(drift.z, 3.);
    vec3 tint = mix(vec3(1., .37, .52), vec3(1., .865, .88), drift.w);
    tint = mix(tint, vec3(1., .89 + .1 * drift.z, .58 + .4 * drift.w), day);
    tint = mix(tint, vec3(.51 + .39 * drift.w, .62, 1.), night);
    vColor = vec4(tint, fade);
  #else
    float beat = time * (7.6 + 3.8 * drift.y) + 7.4 * seed.x + uProgress * 45.;
    float fold = .77 + .59 * sin(beat);
    #ifdef GUIDE
      fold = .47 + .45 * sin(beat + .6);
    #endif
    p.z = abs(p.x) * sin(fold);
    p.x *= cos(fold);
    p.y *= .654;
    p.yz = turn(-.68 + .3 * sin(phase)) * p.yz;
    p.xz = turn(.69 * cos(phase * 1.67)) * p.xz;
    p.xy = turn(-.54 + .67 * sin(phase)) * p.xy;
    vec3 tint = mix(vec3(1.33, .89, .42), vec3(.74, 1., 1.12), seed.w);
    x += .45 * cos(phase * .6);
    y = .55 + seed.x * 1.28 + .29 * sin(phase * 1.56);
    size = (.088 + .11 * drift.x) * smoothstep(.15, 1.7, depth);
    vColor = vec4(tint, fade);
    #ifdef GUIDE
      vec2 offset = uGuide.xy + p.xy * uGuide.z * 1.13;
      gl_Position = vec4(2. * offset * vec2(uView.y / uView.x, 1.), .3, 1.);
      vColor = vec4(1.12, .98, .86, uGuide.w);
      vFocus = .0;
      return;
    #endif
  #endif

  vec4 clip = projectionMatrix * viewMatrix * vec4(vec3(x, y, -uTravel - depth) + p * size, 1.);
  vec2 screen = clip.xy / clip.w * .5 * vec2(uView.x / uView.y, 1.);
  float nearFace = 1. - smoothstep(.56, 1.48, distance(screen, uFace.xy) / uFace.z);
  vColor.a *= 1. - nearFace * uFace.w;
  gl_Position = clip;
}
`,yt=`uniform sampler2D uWing;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

void main() {
  vec4 color = vColor;
  #ifdef PETALS
    vec2 d = (vUv - .5) * 2.;
    d.y += .17 * d.x * d.x;
    d.x *= 1.15 - d.y * .38;
    float r = length(d);
    color.a *= 1. - smoothstep(.79 - vFocus * .47, 1., r);
    color.rgb += .11 * (d.y + .55) + .18 * exp(-abs(d.x) * 9.);
    if (!gl_FrontFacing) color.rgb *= vec3(.87, .77, .87);
  #else
    vec4 wing = texture2D(uWing, vUv, -.33 + vFocus * 1.2);
    color.rgb *= wing.rgb;
    color.a *= wing.a;
  #endif
  gl_FragColor = color;
}
`,wt=`attribute vec4 seed;
attribute vec4 drift;
uniform vec4 uTouch[TOUCH_COUNT];
uniform vec4 uFrom;
uniform vec4 uFace;
uniform vec4 uTo;
uniform vec4 uGuide;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
uniform vec2 uView;
uniform vec4 uWeather;
uniform vec2 uOrigin;
varying vec2 vUv;
varying vec4 vColor;
varying float vPoint;

const vec3 amber = vec3(1., .683, .245);
const vec3 white = vec3(1., .927, .773);
const vec3 ice = vec3(.383, .684, 1.);
const float pi = 3.14159265;

void main() {
  vUv = position.xy * 2.;
  vPoint = 1.;
  float time = uTime;
  float aspect = uView.x / uView.y;
  float phase = 2. * pi * seed.w + time * (.56 + drift.z);
  float size = .03;
  float alpha = 1.;
  vec3 tint = white;
  vec2 p = vec2(0.);
  #ifdef SPARKS
    float t = fract(seed.z + uTravel * .093 + time * (.009 + drift.y * .02));
    float z = 1. - t;
    float x = (seed.x - .5) * aspect * (1.12 + .66 * t * t);
    float y = (seed.y - .55) * 1.34 - .12 + .05 * t;
    float wisp = time * .33 + seed.x * 8. + seed.w * 4.;
    x += .046 * sin(wisp) - .28 * uOrigin.x * t;
    y += .061 * cos(wisp * 1.6) + t * .14;
    float blink = .5 + .5 * sin(phase * 2.8);
    float foreground = smoothstep(.72, .96, t);
    size = (.014 + .067 * pow(drift.w, 3.)) * (.39 + t * t * .92);
    size += .057 * foreground * pow(drift.x, 6.);
    tint = mix(amber, white, drift.w);
    if (drift.y > .69) tint = mix(vec3(1., .48, .62), ice, .38 + .56 * seed.x);
    p = vec2(x, y);
    vPoint = 1. - smoothstep(.43, .97, foreground * drift.x);
    alpha = (.25 + 1.14 * blink * blink) * smoothstep(.0, .21, z) * smoothstep(.0, .22, t);
    alpha *= .66 + .24 * uWeather.x;
    alpha *= 1. - uFace.w * (1. - smoothstep(.6, 1.35, distance(p, uFace.xy) / uFace.z));
  #endif
  #ifdef BLESSING
    int i = gl_InstanceID;
    float source = uFrom.w;
    tint = source < .5 ? vec3(1., .59, .27) : (source < 1.5 ? vec3(.39, 1., .84) : ice);
    float gift = uTo.z;
    if (i < 95) {
      // A comet detaches from the hand. A distribution of delayed samples
      // makes the tail deterministic when scrolling backwards.
      float lag = i == 0 ? 0. : seed.x * .33;
      float t = clamp(gift * 1.33 - lag, .0, 1.);
      float air = sin(t * pi);
      float bend = source < .5 ? -.21 : .17;
      p = mix(uFrom.xy, uTo.xy, t);
      p += air * vec2(bend * cos(t * 3.1), .095);
      float turn = phase * 2. + t * 14.;
      p += .061 * (air + .48) * lag * vec2(cos(turn), sin(turn)) * 3.;
      size = i == 0 ? .125 : .009 + .028 * drift.x;
      alpha = i == 0 ? .95 : .48 * pow(1. - seed.x, .7);
      alpha *= uFrom.z * (1. - smoothstep(.84, 1., t));
      alpha *= mix(i == 0 ? .145 : .015, 1., smoothstep(.01, .21, t));
    } else if (i < 128) {
      p = uGuide.xy + vec2(.018 * cos(phase * 2.1), .018 * sin(phase * 2.1)) * drift.x;
      size = i == 95 ? .117 : .011 * seed.y;
      alpha = uGuide.w * (i == 95 ? .52 : .29);
      tint = amber;
      vPoint = i == 95 ? .06 : .83;
    } else {
      int star = (i - 128) % 3;
      float lit = star == 0 ? .186 : (star == 1 ? .359 : .62);
      tint = star == 0 ? vec3(1., .44, .18) : (star == 1 ? vec3(.24, 1., .74) : ice);
      float orbit = time * 1.34 + float(star) * 2.0944 + drift.x * .32;
      float land = 1. - smoothstep(.735, .784, uProgress);
      p = uTo.xy + vec2(.043 * cos(orbit), .021 * sin(2. * orbit)) * land;
      alpha = smoothstep(lit, lit + .018, uProgress) * uTo.w;
      alpha *= 1. - smoothstep(.762, .771, uProgress);
      size = i < 131 ? .11 : .026 * drift.w;
      if (i >= 131) {
        p += .027 * drift.z * vec2(cos(phase), sin(phase));
      }
    }
  #endif
  #ifdef ARRIVAL
    // A double helix tightens around the length of the dress as it takes
    // shape. Let the rear strand pass behind the centre of the figure.
    float scale = uFace.z / .12;
    float show = uFace.w;
    float turn = (seed.x - .5) * 15. - uTime * 1.88 - 4.3 * show;
    if (gl_InstanceID % 2 == 0) turn += pi;
    float spread = .32 + .12 * sin(pi * seed.x) - .13 * show;
    float radius = scale * (spread + .097 * (seed.y - .5));
    p = uFace.xy + vec2(radius * cos(turn),
      scale * (.111 - seed.x * 1.03) + .19 * radius * sin(turn));
    p += .029 * vec2(cos(phase), sin(phase)) * drift.y;
    float blink = .62 + .38 * sin(phase * 3.9);
    size = mix(.009, .072, pow(drift.x, 3.)) * (.83 + .23 * scale);
    alpha = smoothstep(.0, .22, show) * (1. - smoothstep(.54, .942, show));
    alpha *= (blink + .34) * (.39 + .61 * smoothstep(-.9, -.45, sin(turn)));
    alpha *= smoothstep(.74, 1.07, distance(p, uFace.xy) / uFace.z);
    tint = uFrom.w < .5 ? vec3(1., .54, .26) : uFrom.w < 1.5 ? vec3(.61, 1., .95) : ice;
    tint = mix(tint, white, drift.x * .73);
  #endif
  #ifdef TOUCH
    vec4 contact = uTouch[gl_InstanceID % TOUCH_COUNT];
    float age = max(0., time - contact.z);
    float bounce = 1. - exp(-age * 2.85);
    float r = contact.w * (.029 + .099 * drift.x) * bounce;
    p = contact.xy + r * vec2(cos(phase), sin(phase)) + vec2(0., age * .036 - age * age * .026);
    tint = mix(amber, ice, drift.w * drift.w);
    alpha = contact.w * (1. - smoothstep(.0, 1.43, age));
    size = .046 * (.32 + seed.w) * (.53 + .78 * contact.w);
  #endif
  size = max(7. / uView.y, size);
  vColor = vec4(tint, alpha * (1. - smoothstep(.756, .789, uProgress)));
  vec2 q = p + size * position.xy;
  gl_Position = vec4(2. * q / vec2(aspect, 1.), .1, 1.);
}
`,bt=`attribute vec4 band;
uniform vec2 uView;
uniform vec4 uFrom;
uniform vec4 uTo;
uniform vec4 uFace;
uniform float uProgress;
uniform float uTime;
varying vec4 vColor;
varying vec2 vUv;
varying float vGlyph;

const float tau = 6.2831853;
const vec3 gold = vec3(1., .724, .35);
const vec3 mint = vec3(.51, 1., .91);
const vec3 pearl = vec3(.727, .848, 1.);

mat2 rotate(float angle) {
  return mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
}

// The five parallel lines open out from the strings in the same gust.
// Offset perpendicular to the curve so the spacing survives the turns.
vec3 gust(float t, float aspect, float scale) {
  float u = 8.21 * t - .74 * uTime;
  float rise = smoothstep(.086, .52, t);
  float width = aspect > 1. ? .54 * aspect - uFrom.x + .11 : -.59 * aspect - uFrom.x;
  float angle = t * 6.6;
  vec2 p = vec2(width * t, .043 * sin(angle) - .417 * rise + .13 * t * t);
  p.y += .075 * sin(u) * sin(t * 2.9);
  p.x += .053 * sin(u + 1.95) * sin(t * 2.9);
  p.y *= (aspect > 1. ? 1. : .67) * scale;
  return vec3(p, .72 + .24 * cos(u));
}

// Rotating meridians of the astrolabe. The crossing on the far side
// drops behind the globe when it passes through the golden frame.
vec3 orbit(float ring, float t, float scale) {
  float angle = t * tau;
  float axis = ring * 1.25 - .74 + .19 * sin(.52 * uTime + ring);
  float radius = scale * (.103 + .011 * ring);
  float tilt = .29 + .126 * sin(.7 * uTime + ring * .76);
  vec3 v = vec3(cos(angle), sin(angle), 0.);
  v.yz = rotate(1.57 - tilt) * v.yz;
  v.xy = rotate(axis) * v.xy;
  v.xy *= radius * (1. + .061 * v.z);
  float cover = 1. - smoothstep(.061, .084, length(v.xy) / scale);
  v.z = (.72 + .28 * v.z) * (1. - cover * step(v.z, 0.));
  return v;
}

vec3 curve(bool music, float ring, float t, float aspect, float scale) {
  if (music) return gust(t, aspect, scale);
  return orbit(ring, t, scale);
}

void main() {
  float aspect = uView.x / uView.y;
  float scale = uFace.z / .12;
  bool music = uFrom.w < 1.5;
  float ring = mod(float(gl_InstanceID), music ? 5. : 3.);
  float t = uv.x;
  float time = uTime + 27. * uProgress;
  vUv = position.xy * 2.;
  vGlyph = 0.;
  #ifdef BEADS
    float speed = music ? .235 : (.111 - .019 * ring);
    t = fract(band.x + time * speed);
  #endif

  vec3 point = curve(music, ring, t, aspect, scale);
  vec2 tangent = normalize(curve(music, ring, t + .001, aspect, scale).xy - point.xy);
  vec2 normal = vec2(-tangent.y, tangent.x);
  vec2 p = uFrom.xy + point.xy;
  vec3 tint = music ? mix(mint, gold, mod(ring, 2.)) : mix(gold, pearl, .46 * ring);
  float a = smoothstep(.55, .93, uFrom.z) * (1. - smoothstep(.24, .97, uTo.z));
  float beat = .5 + .5 * sin(tau * (t * 3. - time * 1.2));
  if (music) {
    p += normal * (ring - 2.) * scale * .009 * smoothstep(.02, .22, t);
    a *= smoothstep(.0, .14, t) * (1. - smoothstep(.74, .953, t));
  }

  #ifdef BEADS
    float size = (.013 + .036 * band.w) * scale;
    if (music && gl_InstanceID < 8) {
      // Eight plucked notes drift off the staff.
      vGlyph = 1.;
      size = .064 * scale;
      vUv = rotate(.2 * sin(time + 12. * band.x)) * vUv;
      tint = vec3(1., .94, .62);
      a *= 1.76;
    } else if (!music && gl_InstanceID < 3) {
      size = .073 * scale;
      vGlyph = 2.;
    } else {
      p += (.015 * band.z - .0075) * normal;
      a *= .21 + .48 * beat;
    }
    p += position.xy * size;
  #else
    float width = max(2. / uView.y, .0039 * scale);
    p += normal * width * vUv.y;
    a *= music ? .59 + beat * .63 : .62 + beat * .35;
  #endif
  a *= smoothstep(.75, 1.1, distance(p, uFace.xy) / uFace.z);
  vColor = vec4(tint, a * point.z);
  gl_Position = vec4(2. * p / vec2(aspect, 1.), .1, 1.);
}
`,kt=`varying vec4 vColor;
varying vec2 vUv;
varying float vGlyph;

#ifdef BEADS
float note(vec2 p) {
  vec2 d = p + vec2(.17, .32);
  float head = length(vec2(d.x - d.y * .51, d.y * 1.35));
  float stem = max(abs(p.x - .042), abs(p.y - .154) - .468);
  float y = p.y - .266;
  float flag = max(abs(p.x - .29 + 1.9 * y * y), abs(y - .14) - .19);
  float distance = min(head - .21, min(stem, flag) - .038);
  return 1. - smoothstep(-.039, .04, distance);
}
#endif

void main() {
  #ifdef BEADS
    float radius = length(vUv);
    float halo = .73 * exp(-radius * 3.81);
    vec2 q = abs(vUv);
    float flare = exp(-34. * q.x - 3.7 * q.y) + exp(-4.1 * q.x - 34. * q.y);
    float light = halo + .75 * flare + exp(-radius * 16.) * 1.6;
    if (vGlyph > 1.5) {
      light += 1. - smoothstep(.097, .16, radius);
    } else if (vGlyph > .5) {
      light = halo + note(vUv) * 1.24;
    }
  #else
    float light = .26 * exp(-abs(vUv.y) * 2.71) + .9 * exp(-abs(vUv.y) * 6.9);
  #endif
  gl_FragColor = vec4(vColor.rgb, vColor.a * light);
}
`,ie=4;function zt(e,s){const t=O(15338);function i(r){const n=Array.from({length:(r?56:5)*4},t),o=B(r?1:128,1,{band:n}),u=new R({defines:r?{BEADS:1}:{},vertexShader:bt,fragmentShader:kt,blending:ne,depthWrite:!1,depthTest:!1,uniforms:s,side:N,transparent:!0});u.forceSinglePass=!0;const b=new G(o,u);return b.frustumCulled=!1,b.renderOrder=r?2:1,e.add(b),b}const f=i(!1),a=i(!0);return r=>{const{id:c,presence:n,gift:o}=r.actor;f.visible=a.visible=c>0&&n>.55&&o<.97,f.geometry.instanceCount=c===1?5:3}}function Tt(e,s,t){const i=new $,f=new $,a=O(8793),r=Array.from({length:ie},()=>new E(0,0,-3,0));let c=0;const n={...t,uGuide:{value:new E},uFrom:{value:new E},uTo:{value:new E},uTouch:{value:r}},o=je(i,n),u=zt(f,n);function b(x,P,g,v=1){const k=Array.from({length:P*4},a),F=Array.from({length:P*4},a),M=["SPARKS","BLESSING","TOUCH","ARRIVAL"].includes(x),D=B(v,Math.min(4,v),{seed:k,drift:F}),W=new R({defines:{[x]:1,TOUCH_COUNT:ie},uniforms:{...n,uWing:{value:x==="GUIDE"?s:e}},side:N,transparent:!0,depthWrite:!1,depthTest:!M,blending:M?ne:on,vertexShader:M?wt:xt,fragmentShader:M?Ce:yt});W.forceSinglePass=!0;const L=new G(D,W);return L.renderOrder=g,L.frustumCulled=!1,M?f.add(L):i.add(L),L}b("PETALS",160,1,6),b("WINGS",22,2,10),b("GUIDE",1,3,16),b("SPARKS",450,4),b("BLESSING",152,5),b("TOUCH",ie*24,6);const z=b("ARRIVAL",286,3);function T(x,P,g){const{actor:v}=g,[k,F]=ht(g);z.visible=v.presence>0&&v.presence<.942,o.visible=v.id===0&&v.presence>.5&&v.gift<1,n.uFrom.value.set(k,F,v.presence,v.id),n.uTo.value.set((g.handX-.5)*g.aspect,.5-g.handTop-g.handSize*.44,v.gift,g.flask),n.uGuide.value.fromArray(gt(g,k,F)),u(g),x.render(i,P)}function p(x,P){x.render(f,P)}function y(x,P,g,v){return r[c].set((P-.5)*x.aspect,.5-g,x.time,se(v,.2,1.6)),c=(c+1)%r.length,!0}return{render:T,gifts:p,touch:y,passes:[i,f]}}const Se=[0,...fe,_e];function St(e,s,t){const i=O(1405);function f(a,r,c,n=!1){const o=new R({uniforms:{...t,uArt:{value:a},uRegion:{value:c}},defines:n?{WISTERIA:1}:{},vertexShader:Qe,fragmentShader:Ne,side:N,transparent:!0});o.forceSinglePass=!0;const u=new G(B(30,8,{placement:r}),o);u.frustumCulled=!1,u.renderOrder=n?3:2,e.add(u)}De.forEach((a,r)=>{const c=[];for(let n=Se[r+1]-.32;n>Se[r];n-=.9+i()*.52)for(const o of[1,-1])c.push(n-.39*i(),o,i(),i());f(s[a],c,r)}),f(s.wisteria,[38.6,-1,.63,.77,35.96,1,.47,.04,29.63,1,.32,.35,11.7,-1,.42,.73,6.2,1,.3,.12,2.76,-1,.69,.4],-1,!0)}function Ft(e,s,t,i,f){const a=new de(50,1,.035,55),r=new $,c={uAim:{value:new E},uOrigin:{value:new K},uView:{value:i},uWeather:{value:new E},uFace:{value:new E},uEntry:{value:new K(le.distance,0)},uGates:{value:new K(...fe)},uHeight:{value:We},uOrbit:{value:new K(me.radius,me.center)},uTravel:{value:0},uProgress:{value:0},uTime:{value:0},uShore:{value:_e},uNoise:{value:f}},n=Z(He,{...c,uEden:{value:s.eden},uAether:{value:s.aether},uNight:{value:s.nocturne},uMarble:{value:s.marble},uRoses:{value:s.roses}});n.material.transparent=!0;const o=he(r,s.arcade,c,!0),u=he(r,s.arcade,c),b=ut(r,c);St(r,s,c);const z=qe(r,c),T=mt(s,c),p=Tt(t,s.sylph,c);function y(g,v){const{distance:k,eye:F,yaw:M,horizon:D,focal:W,shift:L,roll:d,toLake:m}=g.path,h=g.actor;c.uFace.value.set((h.x-.5)*g.aspect-.018*g.panX-(h.id===0?.03*h.size:0),.5-h.top-h.size*.125,h.size*.12,h.presence),c.uTime.value=g.time,c.uTravel.value=k,c.uProgress.value=g.progress,c.uAim.value.set(M,D,W,d),c.uOrigin.value.set(L,F),c.uWeather.value.set(g.rush,m,Math.abs(g.speed),g.ambient),a.aspect=g.aspect,a.fov=2*Math.atan(.5/W)*180/Math.PI,a.position.set(L,F,-k),a.rotation.z=d,a.updateProjectionMatrix(),a.projectionMatrix.elements[8]=-2*M/g.aspect,a.projectionMatrix.elements[9]=2*D-1,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),c.uEntry.value.y=le.height*Ke(g.aspect),o(k,g.aspect),u(k,g.aspect),b(k),z(k),e.render(n,a),e.render(r,a),T.render(e,g,v),p.render(e,a,g)}function x(g){g.progress<Pe&&p.gifts(e,a)}const P=[n,r,...p.passes,T.scene];return{render:y,camera:a,light:x,touch:p.touch,passes:P}}const _t=`varying vec2 vUv;
uniform sampler2D uImage;
uniform sampler2D uGlow;
uniform vec2 uView;
uniform vec4 uShade;
uniform float uLake;

vec3 blur(float lod) {
  vec2 d = vec2(1.55 * exp2(lod)) / uView;
  return (textureLod(uGlow, vUv + d, lod).rgb
    + textureLod(uGlow, vUv - d, lod).rgb
    + textureLod(uGlow, vUv + vec2(d.x, -d.y), lod).rgb
    + textureLod(uGlow, vUv + vec2(-d.x, d.y), lod).rgb) * .25;
}

void main() {
  vec3 color = texture2D(uImage, vUv).rgb;
  vec3 glow = blur(.5) * .22 + blur(2.1) * .36 + blur(3.65) * .32;
  vec2 p = vUv - .5;
  float edge = smoothstep(.08, .49, dot(p, p));
  vec3 tint = mix(vec3(.93, .8, .65), vec3(.74, .91, 1.), uLake);
  float glare = smoothstep(.89, 1., dot(color, vec3(.23, .67, .1)));
  color += glow * (1. - color * .87) * tint * mix(.47, .86, uLake);
  color = mix(color, mix(color, vec3(.989, .96, 1.), .09), glare);
  color *= 1. - edge * mix(.48, .34, uLake);

  // A cool pool of shade under the lettering. It moves to the opposite
  // bank as the traveller turns to face the musician.
  vec2 screen = vec2(vUv.x, 1. - vUv.y);
  vec2 radius = mix(vec2(.7, .139), vec2(.265, .35), uShade.w);
  vec2 q = (screen - uShade.xy) / radius;
  float shade = exp(-dot(q, q) * .82) * uShade.z;
  color = mix(color, vec3(.032, .027, .136), shade);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  color += (grain - .5) / 206.;
  gl_FragColor = vec4(color, 1.);
}
`,ee=352e4,Fe=352e3,re=112e4;function Pt(e){const s={};for(const t of Object.keys(e)){const i=new sn(e[t]);i.needsUpdate=!0,s[t]=i}return s.marble.wrapT=ln,s}async function Mt(e,s){const t=new Be({canvas:e,powerPreference:"high-performance",alpha:!1});t.autoClear=!1;const i=new ce(1,1),f=new ce(1,1,{depthBuffer:!1,minFilter:rn}),a=new K,r=Ye(),c=Xe(s.lake);await te();const n=rt(t,c,a,r),o=Pt(s.garden);await te();const u=Ft(t,o,c.butterfly,a,r),b=new E,z={value:0},T=Z(On,{uImage:{value:i.texture},uView:{value:a}}),p=Z(_t,{uGlow:{value:f.texture},uImage:{value:i.texture},uView:{value:a},uShade:{value:b},uLake:z});let y,x=ee,P=ee,g=0,v=0,k=0,F=0;function M(){const l=e.clientWidth,w=e.clientHeight;if(!l||!w)return;const S=Math.min(2,Math.max(devicePixelRatio,1.33)),_=Math.min(S,Math.sqrt(x/(l*w)));t.setClearColor(0,0),t.setSize(Math.round(l*_),Math.round(w*_),!1),t.getDrawingBufferSize(a),i.setSize(a.x,a.y),n.resize(l/w,x<re),f.setSize(Math.ceil(a.x/4),Math.ceil(a.y/4)),f.texture.generateMipmaps=!1,t.initRenderTarget(f),f.texture.generateMipmaps=!0}function D(l,w){if(g=Math.abs(w.speed)<.001?g+l:0,v+=l,k++,v>=1&&k>=8){const _=k/v;v=k=0,F=_>52?F+1:0,_<30?P=Math.max(Fe,Math.round(a.x*a.y*_/40)):F>=5&&(P=Math.min(ee,Math.round(P*1.3)),F=0)}const S=w.reduced?ee:Math.max(g>.7?re:Fe,P);S!==x&&(x=S,M())}function W(l,w){w>0&&D(w,l),y=l,t.setRenderTarget(i),t.clear(),l.path.toLake>0&&(n.render(l.lake,i),t.clearDepth()),l.progress<Pe&&u.render(l,x<re),n.hands(l),u.light(l);const S=l.aspect<=Ve,_=l.chapter===1||l.chapter===3,U=l.chapter===3?.155:.79,C=l.chapter===3?.54:.48,A=l.chapter===3?.32:.68;b.set(l.intro||S?.5:_?.76:.24,l.intro?.475:S?U:C,Math.max(l.message*A,l.intro*.79),S?0:1),z.value=V(.425,.49,l.progress),t.setRenderTarget(f),t.render(T,u.camera),t.setRenderTarget(null),t.render(p,u.camera)}function L(l,w,S){return!y||y.reduced?!1:y.path.toLake>.8?n.ripple(y.lake,l,w,S):u.touch(y,l,w,S)}M();const d=[...Object.values(o),...Object.values(c),r],m=Ze(t,d,()=>{y||W(Me({progress:0,speed:0,time:0,panX:0,panY:0,reduced:!0},a.x/a.y),0)});for(const l of[T,p,n.bottle,...u.passes])await te(),await t.compileAsync(l,u.camera);t.initRenderTarget(i);function h(){m();for(const l of[...Object.values(s.garden),...Object.values(s.lake)])"close"in l&&l.close();t.dispose(),t.forceContextLoss()}return{resize:M,render:W,touch:L,dispose:h}}const Ut=`<main id="journey">
  <div id="stage">
    <canvas
      role="img"
      aria-label="第一视角漫游。向下滚动穿过花园，遇见花、风、星与湖之女神。向上滚动可回望。"
    ></canvas>
    <div id="shade" aria-hidden="true"></div>
    <header id="opening">
      <svg
        class="flourish" viewBox="0 0 320 72" fill="none"
        stroke="currentColor" stroke-linecap="round" aria-hidden="true"
      >
        <defs>
          <g id="vine">
            <path d="M158 53C125 60 117 22 72 40Q53 48 48 42M153 54Q125 54 109 28M121 43Q105 34 91 46Q84 52 75 48"/>
            <path d="M131 50C115 48 110 60 101 52M111 30Q110 22 102 19Q102 27 111 30Z
              M76 38Q63 38 61 33Q70 32 76 38ZM112 40Q104 29 99 30Q103 38 112 40Z"/>
            <path fill="currentColor" d="M135 50Q124 45 120 30Q130 35 135 50Z
              M107 36Q90 38 85 29Q98 29 107 36ZM98 42Q95 52 85 54Q88 46 98 42ZM39 40l4 3-4 3-4-3Z"/>
            <path d="M30 43H2M143 36A18 18 0 0 0 160 49"/>
            <circle cx="53" cy="36" r="1.35" fill="currentColor"/>
            <circle cx="116" cy="56" r="1.1" fill="currentColor"/>
          </g>
        </defs>
        <use href="#vine"/>
        <use href="#vine" transform="translate(320) scale(-1 1)"/>
        <path d="M160 9Q153 20 142 25Q149 41 160 46Q171 41 178 25Q167 20 160 9Z"/>
        <path d="M151 16A16 16 0 1 0 169 16A14 14 0 1 1 151 16Z" fill="currentColor"/>
        <path fill="currentColor" d="M160 5Q161 25 174 27Q161 29 160 44Q159 29 146 27Q159 25 160 5Z
          M160 52l3.5 5-3.5 8-3.5-8Z"/>
      </svg>
      <h1>星落之庭</h1>
      <div class="subtitle" lang="en">Garden of Falling Stars</div>
    </header>
    <section id="greeting" aria-live="polite" aria-atomic="true">
      <div id="latin" lang="en"></div>
      <h2></h2>
      <div class="rule"></div>
      <p></p>
    </section>
    <button id="sound" type="button" aria-pressed="false" aria-label="开启声音">♫</button>
  </div>
</main>
`,Ct='.page{color-scheme:dark;--gold: #ffe3a7;--cream: #fff7df;--edge: clamp(23px, 3.4vw, 70px);--top: max(env(safe-area-inset-top), clamp(23px, 4.3vh, 60px));--serif: Garden, "Songti SC", "STSong", "Noto Serif CJK SC", serif;background:#090c23;color:var(--cream);font-family:var(--serif);overscroll-behavior:none;scrollbar-width:none}::-webkit-scrollbar{display:none}body,h1,h2,p{margin:0}#journey{height:100%}#stage{position:fixed;top:0;right:0;bottom:0;left:0;isolation:isolate;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:pan-y pinch-zoom}canvas,#shade,#loading{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}#shade{pointer-events:none;background:radial-gradient(ellipse 32% 28% at 0 0,#07091c8f,transparent),radial-gradient(ellipse 32% 30% at 100% 0,#0b0b218c,transparent),linear-gradient(to top,#0909246b,transparent 15%)}button{background:none;color:inherit;border:0;margin:0;padding:0;font:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:1px solid var(--cream);outline-offset:5px}button svg{display:block;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}#opening,#greeting{position:absolute;text-align:center;white-space:nowrap;pointer-events:none;transform:translate(-50%,-50%);filter:drop-shadow(0 2px 12px #1a0c30ac)}#opening{--size: min(6.1vw, 8.45vh);top:47.5%;left:50%;font-size:var(--size);display:flex;align-items:center;flex-direction:column}.flourish{width:2.8em;color:var(--gold);filter:drop-shadow(0 0 5px #ffd56375);margin-bottom:.17em}h1,h2{padding:.02em 0 .14em .125em;letter-spacing:.125em;font-size:inherit;font-weight:400;line-height:1.22;color:var(--cream);background:linear-gradient(172deg,#fffdf7 21%,#fff3cb 58%,#ffd18b 90%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 1px 4px #38163391)}.subtitle,#latin{color:var(--gold);font-family:Cinzel,Georgia,serif;letter-spacing:.315em;text-indent:.315em;text-transform:uppercase;text-shadow:0 1px 5px #1c122f}.subtitle{font-size:.188em;line-height:1.7;margin-top:.05em}#greeting{opacity:0;left:24%;top:48%;font-size:min(4vw,7vh)}#greeting[data-place="1"],#greeting[data-place="3"]{left:76%}#greeting[data-place="3"]{top:54%}#latin{font-size:max(12px,.29em);margin:0 auto .96em}.rule{background:linear-gradient(90deg,transparent,var(--gold),transparent);width:3.8em;height:1px;margin:.26em auto .4em;display:grid;place-content:center}.rule:after{content:"";width:6px;height:6px;background:var(--gold);transform:rotate(45deg);box-shadow:0 0 8px #ffc464}#greeting p{font-size:clamp(15px,1.34vw,25px);line-height:1.5;letter-spacing:.13em;padding-left:.13em;text-shadow:0 1px 5px #100b27,0 0 14px #200b36eb}@media(max-aspect-ratio:1/1){#opening{--size: min(11.2vw, 6.6vh)}.flourish{width:2.45em;margin-bottom:.1em}#greeting,#greeting[data-place]{left:50%;top:79%;font-size:min(8.3vw,5.3vh)}#greeting[data-place="3"]{top:max(94px,15.5%);font-size:min(6vw,3.6vh)}#greeting p{font-size:clamp(13px,3.65vw,20px);letter-spacing:.1em}#latin{font-size:max(10px,.28em);margin-bottom:.56em}}@media(max-aspect-ratio:1/1)and (max-height:720px){#greeting[data-place="3"] #latin{display:none}#greeting[data-place="3"]{top:max(84px,15.5%)}}#sound{position:absolute;top:24px;right:24px;width:42px;height:42px;color:var(--cream);font:22px Georgia,serif;text-shadow:0 1px 6px #190c33}#sound[aria-pressed=false]:after{content:"";position:absolute;left:10px;top:20px;width:22px;height:1px;background:currentColor;transform:rotate(-45deg)}';async function At(){const{root:e}=Oe("garden",Ut,Ct),s=e.querySelector("canvas"),t=s.getContext("webgl2",{alpha:!1,powerPreference:"high-performance"})?await Mt(s,await xe(Dn)):(await Ee(async()=>{const{createFallback:n}=await import("./fallback-DY8M3WmG.js");return{createFallback:n}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).createFallback(s,await xe(ue)),i=In(e),f=e.querySelector("#sound"),a=Gn(f);let r=0;s.onpointerdown=n=>{const o=n.clientX/innerWidth;t.touch(o,n.clientY/innerHeight,1.38)&&a.chime(o)},s.onpointermove=n=>{n.pointerType==="mouse"&&n.timeStamp-r>155&&(t.touch(n.clientX/innerWidth,n.clientY/innerHeight,.41),r=n.timeStamp)};let c=0;return{draw({x:n,garden:o,time:u,pointer:b,dt:z,reduced:T,resized:p,vanish:y,dive:x,impact:P}){p&&(t.resize(),c=o);const g=(o-c)/z,v=Me({progress:o,speed:g,time:u,reduced:T,panX:b.x,panY:b.y},innerWidth/innerHeight);c=o;const k=V(Ie.garden[0],Ge.garden,n);v.intro*=k,v.actor.presence*=k,v.handTop+=.31*(1-k),v.message*=1-y,v.lake.vanish=y;const F=Re(v.lake.horizon,v.lake.eye,x);v.lake.horizon=F.horizon,v.lake.eye=F.eye,v.lake.travel+=F.travel,v.lake.impact=P,t.render(v,T?0:z),i(v),a.update(o,g),f.style.opacity=String(1-x)},sound:a.setEnabled,dispose(){var n;a.dispose(),(n=t.dispose)==null||n.call(t)}}}const Gt=Object.freeze(Object.defineProperty({__proto__:null,start:At},Symbol.toStringTag,{value:"Module"}));export{An as b,Cn as f,gt as g,Gt as m,ht as o};
