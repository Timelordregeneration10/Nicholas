const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./fallback-B4tYCmpO.js","./index-DEy_VAfc.js","./three-renderer-CrFyxZVX.js","./three-core-9dNCq3Xj.js","./index-Z5w4xKGj.css","./banks.frag-CBjGXZAl.js","./layer-Ms3wtL8o.js","./skyline-C4Zs1k_0.js"])))=>i.map(i=>d[i]);
import{r as q,d as pe,s as E,y as X,z as Y,f as ie,A as Z,b as I,B as J,C as Ie,k as Ge,D as ae,g as he,F as Be,m as j,e as xe,h as Ae,i as Oe,G as je,n as oe,c as Le,j as qe,H as He,o as Ne,I as we,_ as Ke,J as Qe,x as $e,K as Ye}from"./index-DEy_VAfc.js";import{m as Xe}from"./layer-Ms3wtL8o.js";import{W as Ze}from"./three-renderer-CrFyxZVX.js";import{_ as Je,e as en,a as nn,b as tn,c as an,d as on,i as H,q as ee,l as rn,f as sn,g as be,p as ln,h as cn,j as un,k as fn,m as pn}from"./banks.frag-CBjGXZAl.js";import{s as vn}from"./skyline-C4Zs1k_0.js";import{cD as ge,av as K,al as dn,cc as le,ak as B,D as $,an as O,Z as ke,_ as mn,X as hn,u as gn,bp as yn,a as ve,P as ye,cS as ne,V as G,g as Q,e as xn,bs as se,bo as wn,$ as bn,L as kn,b$ as zn}from"./three-core-9dNCq3Xj.js";const Tn=[[5,7,9,-1,8,7,5,-1,6,-1,4,2,3,-1,-1,-1],[3,5,7,8,9,7,6,5,4,6,8,10,11,9,7,6],[9,-1,11,12,10,-1,-1,7,8,-1,6,4,5,-1,-1,-1],[5,7,9,-1,10,-1,8,7,6,-1,3,6,5,-1,-1,-1]],ze=[[0,7,14,16],[-3,4,7,14],[-5,2,7,11],[0,7,12,16]],Te=60/72/2,Sn=[ie.crossing,.171,.342,.423,.602,.738,.812,.888,.972],de=e=>146.832*2**(e/12);function ce(e){return de([0,2,4,7,9][e%5]+12*Math.floor(e/5))}function Fn(e){const f=q(109),n=e.createGain();n.gain.value=0;const r=e.createDynamicsCompressor();r.threshold.value=-13,r.ratio.value=3,n.connect(r).connect(e.destination);function u(y,x){const b=Math.round(y*e.sampleRate),U=e.createBuffer(2,b,e.sampleRate);for(let A=0;A<2;A++){const C=U.getChannelData(A);for(let p=0;p<b;p++)C[p]=(2*f()-1)*(1-p/b)**x}return U}const l=e.createConvolver(),o=e.createGain();l.buffer=u(3.9,3.3),o.gain.value=.58,l.connect(o).connect(n);const i=e.createDelay(1),s=e.createGain();i.delayTime.value=Te*1.5,s.gain.value=.19,i.connect(s),s.connect(l),s.connect(n);const t=e.createBufferSource(),a=e.createBiquadFilter(),d=e.createGain(),S=e.createBiquadFilter();t.buffer=u(6.8,0),t.loop=!0,S.type="highpass",S.frequency.value=170,a.type="lowpass",a.frequency.value=610,d.gain.value=.037,t.connect(S).connect(a).connect(d).connect(n),t.start();function F(y,x,b,U,A,C,p=0){const P=e.createOscillator(),M=e.createGain();P.frequency.value=x,P.detune.value=p,M.gain.setValueAtTime(0,b),M.gain.linearRampToValueAtTime(U,b+A),M.gain.exponentialRampToValueAtTime(1e-5,b+C),P.connect(M).connect(y),P.start(b),P.stop(b+C+.02)}function c(y,x,b,U,A,C,p){const P=e.createOscillator(),M=e.createGain(),L=e.createStereoPanner();L.pan.value=y,P.frequency.setValueAtTime(A,x),P.frequency.exponentialRampToValueAtTime(C,x+.41*b),P.frequency.exponentialRampToValueAtTime(p,x+b),M.gain.setValueAtTime(0,x),M.gain.linearRampToValueAtTime(U,x+.13*b),M.gain.exponentialRampToValueAtTime(1e-5,x+b),P.connect(M).connect(L),L.connect(n),L.connect(l),P.start(x),P.stop(x+b+.01)}function z(y,x){c(x,y,.24,.006,1386,2112,1804),c(x,y+.17,.16,.0048,1837,1962,1340),c(x,y+.28,.32,.004,1416,2230,1829),c(-.82*x,y+1.13,.29,.0031,1129,1702,1203),c(-.82*x,y+1.32,.23,.0032,1200,1738,1520)}function k(y,x,b){c(x,y,.142,b,418,998,1350),c(x,y,.098,b*.6,254,343,497),c(x*.72,y+.174,.109,b*.47,772,1440,1866)}function _(y,x,b,U,A=!1){const C=e.createStereoPanner();C.pan.value=pe(x,-1,1),C.connect(l),C.connect(i),C.connect(n);const p=A?.049:.014;F(C,y,U,b,p,A?4.5:3.4),F(C,y*2.003,U,b*.28,p*.7,1.84),F(C,y*(A?3.94:3.009),U,b*.079,p,1.17),F(C,y*4.01,U,b*.035,.009,.62)}function m(y,x){const b=ze[y],U=e.createStereoPanner();U.pan.value=.19*Math.sin(x*.29),U.connect(l),U.connect(n),b.forEach((A,C)=>{const p=.054/(C+1),P=de(A);F(U,P,x,p,1.45,9.9,-3.2),F(U,P,x+.16,p*.65,1.62,10.2,3.8),F(U,P*2,x,p*.22,.94,6.8)}),F(U,de(b[0]-12),x,.04,1.24,8.7)}let v=0,w=0,h=-1,T=0,W=-1,D=0;function V(y){const x=[9,10,12,11,8,7,6,5],b=y*1.6-.8;T>.724&&k(e.currentTime,b,.045),_(ce(x[D++%x.length]),b,.098,e.currentTime,!0)}function g(y,x,b=e.currentTime){if(b-h<.033)return;const U=y<.207?0:y<.456?1:y<.748?2:3,A=X(y,.8,.831,.852,.899),C=X(y,.041,.078,.089,.117)+X(y,.184,.23,.257,.298)+X(y,.381,.443,.478,.554),p=pe(Math.abs(x)*2.7+.65*C+.76*A);a.frequency.setTargetAtTime(555+1510*p+190*Math.sin(b*.64),b,.22);const P=E(.675,.782,y);if(d.gain.setTargetAtTime(.033+.031*P+.014*Math.cos(.92*b)+.094*p,b,.24),b+.09>=w){w=Math.max(b,w),v%8===0&&m((U+v/8)%ze.length,w),U===0&&v%16===2&&z(w,v%32===2?-.66:.67);const M=Tn[U][v%16];if(M>=0){const L=Math.cos(v*.723)*.39,R=(.057+.027*f())*(v%4?.72:1);_(ce(M),L,R,w,U===2)}v++,w+=Te}h>=0&&T<Y.to&&y>=Y.to&&k(b,0,.094),h>=0&&b-W>.48&&Sn.some(M=>T<M&&y>=M)&&((U===1?[5,7,8,10,12,14]:[7,9,10,12]).forEach((L,R)=>{_(ce(L),-.41+.19*R,.058-.005*R,b+.105*R,!0)}),W=b),T=y,h=b}return{volume:n.gain,chime:V,update:g}}function _n(e){let f,n,r=!1,u=0;function l(t){r=!1,e.disabled=!0,e.title=e.ariaLabel="浏览器无法播放声音",e.setAttribute("aria-pressed","false"),console.error(t)}async function o(){if(!f||!n)return;const t=f;window.clearTimeout(u);const a=r&&!document.hidden;a&&(await t.resume(),!r||document.hidden)||(n.volume.setTargetAtTime(a?1.08:0,t.currentTime,.08),a||(u=window.setTimeout(()=>{t.suspend().catch(l)},455)))}function i(t){try{f??(f=new AudioContext),n??(n=Fn(f)),r=t,e.setAttribute("aria-pressed",String(r)),e.title=e.ariaLabel=r?"关闭声音":"开启声音",o().catch(l)}catch(a){l(a)}}const s=()=>o().catch(l);return document.addEventListener("visibilitychange",s),{setEnabled:i,dispose(){document.removeEventListener("visibilitychange",s),window.clearTimeout(u),f==null||f.close().catch(l)},chime(t){r&&(n==null||n.chime(t))},update(t,a){r&&!document.hidden&&(n==null||n.update(t,a))}}}function Pn(e){const f=e.querySelector("#opening"),n=e.querySelector("#greeting");let r=-1;function u(l,o){const i=o.toFixed(3);(!l.style.opacity||Number(i)!==Number(l.style.opacity))&&(l.style.opacity=i,l.style.visibility=o>0?"visible":"hidden",l.style.transform=`translate(-50%, -50%) translateY(${(1-o)*12}px)`)}return l=>{if(r!==l.chapter){r=l.chapter;const o=Z[r];n.dataset.place=String(r),n.querySelector("h2").textContent=o.title,n.querySelector("p").textContent=o.verse,n.querySelector("#latin").textContent=o.latin}u(f,l.intro),u(n,l.message)}}const Un=`varying vec2 vUv;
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
`,Mn=""+new URL("aether-CplsIjSs.webp",import.meta.url).href,Cn=I()?new URL("aether-lite-DMCKB7PL.webp",import.meta.url).href:Mn,An=""+new URL("asteria-CkdFqfFZ.webp",import.meta.url).href,Ln=I()?new URL("asteria-lite-C30rFiBa.webp",import.meta.url).href:An,Wn=""+new URL("aura-BsmLLR2x.webp",import.meta.url).href,Dn=I()?new URL("aura-lite-DcONCdx7.webp",import.meta.url).href:Wn,Vn=""+new URL("flora-rgN7X0Zj.webp",import.meta.url).href,Rn=I()?new URL("flora-lite-gkd0JjhA.webp",import.meta.url).href:Vn,En=""+new URL("iris-Do6HklhS.webp",import.meta.url).href,In=I()?new URL("iris-lite-B0RItpyb.webp",import.meta.url).href:En,Gn=""+new URL("jasmine-Baxhip5d.webp",import.meta.url).href,Bn=I()?new URL("jasmine-lite-DXTISYG5.webp",import.meta.url).href:Gn,On=""+new URL("nocturne-C10Xv-Re.webp",import.meta.url).href,jn=I()?new URL("nocturne-lite-Cr8FUSCT.webp",import.meta.url).href:On,qn=""+new URL("blooms-8WIduYSD.webp",import.meta.url).href,Hn=I()?new URL("blooms-lite-Bp8wBzUQ.webp",import.meta.url).href:qn,Nn=""+new URL("butterfly-gO52e4WE.webp",import.meta.url).href,Kn=I()?new URL("butterfly-lite-BbmVvsNC.webp",import.meta.url).href:Nn,Qn=""+new URL("flask-BrPBaIzL.webp",import.meta.url).href,$n=I()?new URL("flask-lite-D4LVITjR.webp",import.meta.url).href:Qn,Yn=""+new URL("guardian-BKObpoDP.webp",import.meta.url).href,Xn=I()?new URL("guardian-lite-INjmPR0r.webp",import.meta.url).href:Yn,Zn=""+new URL("mantle-DpM0ytHJ.webp",import.meta.url).href,Jn=I()?new URL("mantle-lite-CqGFuDaD.webp",import.meta.url).href:Zn,et=""+new URL("plume-D-FvN2k-.webp",import.meta.url).href,nt=I()?new URL("plume-lite-D6EiiVKV.webp",import.meta.url).href:et,tt=""+new URL("wing-CcSOmRPg.webp",import.meta.url).href,at=I()?new URL("wing-lite-BEZiE7V0.webp",import.meta.url).href:tt,ot=["skyline","guardian","mantle","plume","wing","blooms","butterfly","flask"],rt=[[-.438,.047,.035,2],[.444,.063,.032,5],[-.335,.072,.029,0],[-.368,.078,.021,4],[.288,.084,.021,1],[.35,.089,.039,0],[-.219,.101,.024,3],[-.308,.117,.047,5],[.405,.128,.022,4],[.195,.133,.027,4],[-.15,.154,.024,4],[.222,.181,.025,3],[-.421,.192,.074,0],[-.356,.209,.046,2],[.376,.224,.069,1],[-.267,.242,.037,3],[.451,.254,.055,2],[.297,.293,.034,5],[-.496,.312,.053,3],[.481,.356,.066,0],[-.328,.37,.031,4],[.327,.408,.102,5],[-.431,.424,.138,1],[-.26,.468,.055,2],[.448,.475,.117,2],[.265,.503,.042,3],[-.38,.552,.077,0],[.38,.588,.052,4],[-.493,.635,.218,5],[.49,.664,.183,1]],it=[[-.184,.083,.023,0],[.337,.105,.032,1],[-.391,.137,.035,3],[.102,.17,.024,2],[-.257,.217,.045,1],[.452,.257,.046,1],[.214,.293,.035,0],[-.083,.313,.033,2],[-.439,.354,.054,1],[.344,.43,.058,2],[-.283,.514,.05,0],[.451,.543,.086,0]],st=["eden","aether","nocturne","flora","aura","asteria","roses","jasmine","iris","marble","arcade","wisteria","sylph"],lt=Object.assign({"./art/aether.webp":Cn,"./art/arcade.webp":on,"./art/asteria.webp":Ln,"./art/aura.webp":Dn,"./art/eden.webp":an,"./art/flora.webp":Rn,"./art/iris.webp":In,"./art/jasmine.webp":Bn,"./art/marble.webp":tn,"./art/nocturne.webp":jn,"./art/roses.webp":nn,"./art/sylph.webp":en,"./art/wisteria.webp":Je,"../../lakeGoddess/public/scene/blooms.webp":Hn,"../../lakeGoddess/public/scene/butterfly.webp":Kn,"../../lakeGoddess/public/scene/flask.webp":$n,"../../lakeGoddess/public/scene/guardian.webp":Xn,"../../lakeGoddess/public/scene/mantle.webp":Jn,"../../lakeGoddess/public/scene/plume.webp":nt,"../../lakeGoddess/public/scene/skyline.webp":vn,"../../lakeGoddess/public/scene/wing.webp":at}),We=["eden","roses","marble","arcade","wisteria","sylph"];async function me(e,f,n){const r=()=>e.removeAttribute("src");n.addEventListener("abort",r);try{return e.src=f,await e.decode(),e}finally{n.removeEventListener("abort",r)}}async function ct(e,f,n){if(We.includes(n)||typeof createImageBitmap!="function")return me(new Image,e,f);const r=await fetch(e,{signal:f});if(!r.ok)throw new Error("无法加载花园贴图 "+r.status+" "+e);const u=await r.blob();try{return await createImageBitmap(u,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch(l){if(f.aborted)throw l;return console.warn("浏览器不支持此贴图的位图解码，改用普通图像",l),me(new Image,e,f)}}function ut(e,f,n,r=[]){const u=new AbortController,{signal:l}=u;function o(v){return Object.fromEntries(v.map(w=>[w,f()]))}const i={garden:o(st),lake:o(ot)},s={...i.garden,...i.lake},t={};async function a(v){if(r.includes(v))return;const h=`${v in i.garden?"./art":"../../lakeGoddess/public/scene"}/${v}.webp`,T=lt[h];if(!T)throw new Error(`Missing painting: ${h}`);await n(s[v],T,l,v)}function d(v,w){let h;function T(){if(!h&&!l.aborted){const W=v.map(D=>t[D]??(t[D]=a(D)));h=Ge(Promise.all(W).then(()=>!0).finally(w))}}return{start:T,ready:()=>(h==null?void 0:h())??!1}}const S=d(["flask"]),F=d(["skyline","guardian","mantle","plume","wing","blooms","butterfly"]),c=d(["nocturne","iris","asteria"],F.start),z=d(["flora","aether","jasmine","aura"],c.start),k=d(["flask","butterfly",...We],z.start);async function _(v){for(const T of[k,z,c,F,S])T.start();const w=Object.values(t);let h=0;await Promise.all(w.map(async T=>{await T,l.aborted||v(++h/w.length)}))}function m(v){const w=v<J?[k]:[F];v<J?(v>=ie.crossing&&w.push(z),v>=Z[1].at&&w.push(c),v>Ie&&w.push(F)):v<1&&w.push(S);for(const T of w)T.start();const h=w.every(T=>T.ready());return h&&v>=J&&v<1&&k.start(),h}return m(e),{...i,ready:m,preload:_,dispose:()=>u.abort()}}const ft=`varying vec2 vUv;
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
`,pt=`uniform float uVanish;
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
`,vt=`varying vec2 vUv;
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
`,dt=`uniform float uVanish;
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
`,Se=`attribute vec4 feather;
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
`,mt=`uniform float uVanish;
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
`,De=`varying vec2 vUv;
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
`,ht=[[[20,328,336],[70,309,325],[120,297,316],[170,272,328],[220,260,342],[270,244,348],[320,243,357],[370,243,359],[470,245,364],[570,249,368],[670,260,366],[770,260,360],[870,251,353],[970,239,339],[1070,226,316],[1170,206,285],[1270,178,242],[1320,161,215],[1370,140,185],[1420,114,149],[1470,82,106],[1502,54,76],[1522,27,32]],[[55,631,639],[120,609,626],[170,594,618],[220,559,640],[270,513,655],[320,497,669],[420,482,672],[520,469,675],[620,474,675],[720,485,684],[820,487,675],[920,492,672],[1020,492,654],[1120,481,632],[1220,468,598],[1320,452,550],[1370,439,515],[1420,424,474],[1450,410,437],[1475,391,395]],[[123,912,919],[170,888,907],[220,871,893],[270,833,903],[320,785,942],[370,765,962],[470,751,978],[570,752,991],[670,762,992],[770,781,987],[870,805,970],[970,826,943],[1020,830,923],[1070,828,895],[1120,818,861],[1170,797,813],[1190,783,787]]],gt=[[175,1098,390,1252,2],[220,1050,573,1204,2],[265,1020,704,1105,2],[280,959,823,1025,1],[349,936,967,860,1],[420,868,1068,742,1],[466,808,1146,588,0],[512,749,1190,422,0],[548,680,1229,250,0],[581,629,1210,48,0]];function Fe(e){const f=[],n=[],r=[],u=[],l=[],o=[];function i(c,z){const k=c-z;u.push(k-1,c-1,c,k-1,c,k)}const s=q(913),t=q(114),a=6,d=1190,S=1322;for(const c of[-1,1]){for(const[z,k,_,m,v]of gt){const w=ht[v],h=w[0][0],T=w[w.length-1][0]-h,W=s(),D=_-z,V=m-k;for(let g=0;g<8;g++)o.push(c,1,W,t()-.5),l.push(_/d,1-m/S,t(),t());w.forEach(([g,y,x],b)=>{const U=x-y+10,A=(g-h)/T;for(let C=0;C<=a;C++){const p=C/a-.5,P=p*U/T*1.14-Math.sin(Math.PI*A)*.063;C>0&&b>0&&i(f.length/3,a+1),f.push((z+D*A+V*P)/d,1-(k+V*A-D*P)/S,-.018),n.push(g/1536,1-((y+x)/2-p*U)/1024),r.push(c,A,W,p)}})}for(let z=0;z<=e;z++)for(let k=0;k<=e;k++)k>0&&z>0&&i(f.length/3,e+1),f.push(k/e,z/e,0),n.push(k/e,z/e),r.push(c,0,0,0)}const F=new dn;return F.setAttribute("position",new le(f,3)),F.setAttribute("uv",new le(n,2)),F.setAttribute("feather",new le(r,4)),F.setIndex(u),{geometry:F,droplets:H(1,1,{drop:l,feather:o})}}function yt(e,f){const n=new ge,r={uVanish:{value:0},uStride:{value:0},uTrain:{value:0},uOpen:{value:0},uLift:{value:0},uReach:{value:1},uBlink:{value:0}};function u(c,z,k,_){const m=new B({uniforms:{...f,...r,uBody:{value:e.guardian},uMantle:{value:e.mantle},uPlume:{value:e.plume},uWing:{value:e.wing}},vertexShader:z,fragmentShader:k,side:$,transparent:!0,depthWrite:!1});m.forceSinglePass=!0;const v=new O(c,m);return v.renderOrder=_,v.frustumCulled=!1,n.add(v),v}const l=Fe(80),o={wing:l.geometry,mantle:new K(1,1,88,44),body:new K(1,1,146,196)};let i;const s=u(o.wing,Se,mt,2),t=u(l.droplets,Se,De,2.5);t.material.defines={BEADS:1};const a=u(o.mantle,vt,dt,3),d=u(o.body,ft,pt,4);function S(c){c&&!i&&(i={wing:Fe(32).geometry,mantle:new K(1,1,44,22),body:new K(1,1,68,98)});const z=c&&i?i:o;s.geometry=z.wing,a.geometry=z.mantle,d.geometry=z.body}function F(c){r.uVanish.value=c.vanish,n.visible=c.rise>-.05&&c.vanish<1,t.visible=c.frame>20&&c.frame<51,n.position.set(0,c.rise-1,-c.distance),r.uStride.value=c.stride,r.uTrain.value=c.train,r.uOpen.value=c.open,r.uLift.value=c.lift,r.uReach.value=c.reach;const z=Math.abs((c.time+2)%5.86-3.25),k=E(19,31,c.frame);r.uBlink.value=1-k*E(.018,.126,z)}return{rig:n,update:F,setCompact:S}}const xt=`attribute vec4 layoutData;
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
`,wt=`varying vec2 vUv;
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
`;function bt(e,f){const n=new ge;function r(u){const l=u==="BUTTERFLIES",o=q(l?19:173),i=l?it:rt,s=i.flatMap(()=>[o(),o(),o(),o()]),t=H(l?8:1,l?3:1,{layoutData:i.flat(),variation:s}),a=new B({defines:{[u]:1},uniforms:{...f,uArt:{value:l?e.butterfly:e.blooms}},vertexShader:xt,fragmentShader:wt,side:$,transparent:!0,depthWrite:!1});a.forceSinglePass=!0;const d=new O(t,a);d.frustumCulled=!1,d.renderOrder=l?7:6,u==="RINGS"&&(d.layers.set(1),d.renderOrder=5),n.add(d)}return r("RINGS"),r("BLOOMS"),r("BUTTERFLIES"),n}const kt=`attribute vec4 seed;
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
`,zt=`uniform vec2 uOrigin;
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
`,Tt=`varying vec2 vFlow;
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
`;function St(e){const f=new ge,n=q(756);function r(s,t,a){const d=Array.from({length:t*4},n),S=Array.from({length:t*4},n),F=H(1,1,{seed:d,drift:S}),c=new B({defines:{[s]:1},uniforms:e,vertexShader:kt,fragmentShader:De,transparent:!0,depthWrite:!1,blending:yn,blendEquation:gn,blendSrc:hn,blendDst:ke,blendSrcAlpha:mn,blendDstAlpha:ke}),z=new O(F,c);return z.frustumCulled=!1,z.renderOrder=a,f.add(z),z}r("STARS",260,-3),r("RAYS",67,-2),r("FIREFLIES",155,8).layers.set(1);const u=r("BEADS",660,9),l=new K(1,1,190,14),o=[1,-1].map(s=>{const t=new B({uniforms:{...e,uSide:{value:s}},vertexShader:zt,fragmentShader:Tt,transparent:!0,depthWrite:!1,side:$});t.forceSinglePass=!0;const a=new O(l,t);return a.frustumCulled=!1,a.renderOrder=s===1?5:1,f.add(a),a});function i(s){u.visible=s>3;for(const t of o)t.visible=s>4&&s<42}return{group:f,update:i}}const Ft=`varying vec2 vUv;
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
`,_t=`varying vec2 vUv;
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
`,Pt=`attribute vec4 seed;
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
`,Ve=`varying vec2 vUv;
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
`;function Ut(e,f,n,r){const u=new ve(1,1,{depthBuffer:!1}),l=2*Math.atan(.5/ae)*180/Math.PI,o=new ye(l,1,.015,80),i=new ne,s=Array.from({length:5},()=>new G(0,0,-10,0));let t=0;const a={uView:{value:n},uFocal:{value:ae},uTime:{value:0},uPan:{value:new Q},uOrigin:{value:new Q},uImpact:{value:0},uFrame:{value:0},uProgress:{value:0},uEye:{value:0},uWide:{value:0},uSplash:{value:0},uSpeed:{value:0},uHorizon:{value:0},uSize:{value:0},uAmbient:{value:0},uTravel:{value:0},uWaves:{value:r}},d=ee(Ft,{...a,uMirror:{value:u.texture},uSky:{value:f.skyline},uTouches:{value:s}}),S=new G,F=ee(_t,{...a,uFlask:{value:f.flask},uHands:{value:S}},`
    varying vec2 vUv;
    uniform vec4 uHands;
    void main() {
      vUv = uv;
      vec2 xy = uHands.xy + (uv - vec2(.505, .94)) * uHands.zw;
      gl_Position = vec4(xy * 2. - 1., 0., 1.);
    }
  `);F.material.transparent=!0;const c=new xn,z=q(4112),k=216,_=Array.from({length:k*4},z),m=new O(H(1,1,{seed:[..._,..._]}),new B({uniforms:{...a,uLanding:{value:c},uHands:{value:S}},defines:{LIGHT_COUNT:k},vertexShader:Pt,fragmentShader:Ve,transparent:!0,blending:se,depthWrite:!1,depthTest:!1}));m.frustumCulled=!1;const v=yt(f,a),w=St(a);i.add(v.rig,bt(f,a),w.group);function h(g,y){o.aspect=g,o.updateProjectionMatrix(),v.setCompact(y),u.setSize(Math.ceil(n.x*.66),Math.ceil(n.y*.66))}function T(g,y){const x=y?-1:1;o.position.set(g.x,x*g.eye,0),y?o.layers.disable(1):o.layers.enable(1),o.projectionMatrix.elements[9]=x*(2*g.horizon-1),o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}function W(g,y){a.uPan.value.set(g.panX,g.panY),a.uTime.value=g.time,a.uOrigin.value.set(-g.x,g.distance),a.uFrame.value=g.frame,a.uProgress.value=g.progress,a.uImpact.value=g.impact,a.uEye.value=g.eye,a.uTravel.value=g.travel,a.uHorizon.value=g.horizon,a.uSize.value=g.size,a.uWide.value=g.wide,a.uSplash.value=g.splash,a.uSpeed.value=g.speed,a.uAmbient.value=g.ambient,v.update(g),w.update(g.frame),T(g,!0),e.setRenderTarget(u),e.clear(),e.render(i,o),T(g,!1),e.setRenderTarget(y),e.render(d,o),e.render(i,o)}function D(g){const{frame:y}=g.lake;if(g.flask===0||y>=16)return;a.uTime.value=g.time,a.uFrame.value=y;const x=g.handTop+.35*E(0,15,y)+.033*y/15;S.set(g.handX,1-x,g.handSize*1.094/g.aspect,g.handSize),e.render(F,o);const b=(g.progress-Y.from)/(Y.to-Y.from);if(b>-.065){const{x:U,size:A,horizon:C,gap:p}=g.lake;c.set(-U*A,.5-C-p,b),e.render(m,o)}}function V(g,y,x,b){if(x<=g.horizon+.018||g.reduced)return!1;const U=g.eye*ae/(x-g.horizon),A=(y-.5)*g.aspect*U/ae;return s[t].set(A,U+g.travel,g.time,b),t=(t+1)%s.length,!0}return{render:W,hands:D,ripple:V,resize:h,bottle:F,camera:o,passes:[d,i,m]}}const Mt=`attribute vec4 band;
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
`,Ct=`uniform float uTime;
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
`,_e=[[0,.076,0,0],[-.102,.014,0,0],[.105,.016,0,0],[.19,.011,0,0],[.53,.031,.83,.8],[.59,.012,.83,.8],[.75,.024,-.91,-.51],[.31,.014,.53,1.41]],At=[0,4,6,7],Pe=[12,5,4,3];function Lt(e,f){const n=[],r=[];At.forEach((i,s)=>{for(let t=0;t<Pe[s];t++){const a=s===0?.109:t===0?.187:.061+.034*s;n.push(..._e[i]),r.push(t/Pe[s],a,s,t)}});function u(i){const s=i?H(32,16,{band:n,path:r}):H(512,12,{band:_e.flat()}),t=new B({uniforms:f,vertexShader:Mt,fragmentShader:Ct,side:$,transparent:!0,defines:i?{PLANET:1}:{}});t.forceSinglePass=!0;const a=new O(s,t);return a.frustumCulled=!1,a.renderOrder=1,e.add(a),a}const l=u(!1),o=u(!0);return i=>{const s=he[1]-i;l.visible=o.visible=s>-1.9&&s<11.4}}const Wt=`uniform float uTime;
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
`,Dt=`varying vec2 vUv;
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
`,Vt=`varying vec2 vUv;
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
`,Rt=[{x:456,y:155,eye:[507,175,24,17]},{x:521,y:189,eye:[577,207,26,19]},{x:477,y:151,eye:[532,173,27,18]}],N=2.27;function Et(e,f){const n=new ye(2*Math.atan(.5)*180/Math.PI,1,.035,55),r=new ne,u={...f,uPose:{value:new G},uKind:{value:0},uPan:{value:new Q},uLid:{value:0},uBody:{value:e.flora},uEye:{value:new G}},l=new K(1,1,125,181),o=new K(1,1,60,92),i=new B({uniforms:u,vertexShader:Wt,fragmentShader:Dt,transparent:!0,depthWrite:!0,side:$});i.forceSinglePass=!0;const s=new O(l,i),t=new O(new K(1,1),new B({uniforms:u,transparent:!0,depthWrite:!1,blending:se,fragmentShader:Vt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `}));t.renderOrder=-1,r.add(t,s);function a(d,S,F){const c=S.actor;if(c.presence<.001)return;const z=Rt[c.id],k=N/c.size,_=(c.x-.5)*S.aspect-S.panX*.018,m=c.top+S.panY*.009;n.aspect=S.aspect,n.updateProjectionMatrix(),u.uKind.value=c.id,u.uBody.value=e[Be[c.id]],u.uPose.value.set(c.appear,c.hello,c.leave,c.gift),u.uPan.value.set(S.panX,S.panY),u.uEye.value.fromArray(z.eye);const v=Math.abs((S.time+c.id*.917)%5.64-3.79),w=E(.14,.83,c.appear)*E(.02,.138,v);u.uLid.value=S.reduced?0:1-w,s.geometry=F?o:l,s.position.set(_*k,(.5-m-c.size*.5)*k,-k),s.scale.set(N,N,N),s.rotation.z=(c.id===1?1:-1)*(.13*(1-c.appear)+.065*c.leave);const h=s.position;if(t.position.set(h.x+N*(z.x-512)/1536,h.y+N*(768-z.y)/1536,h.z-.115),c.id===0){const T=-t.position.z/k;t.position.x*=T,t.position.y*=T,t.scale.setScalar(N*(.514+.02*c.hello)*T)}else t.scale.setScalar(N*(.535+.026*c.hello));t.rotation.y=.19*S.panX+.34*(1-c.appear),t.rotation.x=.1*S.panY,d.render(r,n)}return{render:a,scene:r}}function It(e){const{id:f,top:n,x:r,size:u,hello:l,gift:o}=e.actor,i=(r-.5)*e.aspect-.018*e.panX,s=.5-n-.009*e.panY,t=Math.sin(e.time*1.76+f)*e.ambient;return f===0?[i+u*.15,s-u*(.203-.022*l+.027*o-.008*t)]:f===1?[i+u*.155,s-u*(.26-.004*t)]:[i+u*(-.18+.011*o),s-u*(.181-.016*o+.002*t)]}function Gt(e,f,n){const{progress:r,aspect:u,time:l,actor:o}=e,i=E(.151,.224,r),s=r*54+.37*Math.sin(l*.66),t=Math.min(.27,u*.31),a=.84*Math.sin(s)+.16*Math.cos(s*1.7),d=.122*Math.sin(s*1.4)+.06*Math.cos(s*.8),S=.019*Math.sin(l*2.34),F=X(r,.259,.301,.351,.418),c=j(j(f,a*t,i),f+.115*Math.cos(s*1.7),F),z=.051*E(.123,.148,r),k=j(j(n+.015+z,d,i),n+.143*Math.sin(s),F)+S,_=E(.085,.14,r),m=t*.51*Math.sin(r*56+.28)+.012*Math.cos(l*1.7),v=.06+.11*Math.sin(32*r)+S,w=.073+.021*Math.cos(s)+.013*o.hello,h=E(.669,.757,r),T=.5-e.lake.horizon-e.lake.gap;return[j(j(m,c,_),-e.lake.x*e.lake.size,h),j(j(v,k,_),T,h)+.043*Math.sin(h*Math.PI),w*j(.7,1,e.wide)*(1-.67*h),E(.025,.052,r)*(1-E(.694,.753,r))]}const Bt=`attribute vec4 seed;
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
`,Ot=`uniform sampler2D uWing;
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
`,jt=`attribute vec4 seed;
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
`,qt=`attribute vec4 band;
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
`,Ht=`varying vec4 vColor;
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
`,ue=4;function Nt(e,f){const n=q(15338);function r(o){const s=Array.from({length:(o?56:5)*4},n),t=H(o?1:128,1,{band:s}),a=new B({defines:o?{BEADS:1}:{},vertexShader:qt,fragmentShader:Ht,blending:se,depthWrite:!1,depthTest:!1,uniforms:f,side:$,transparent:!0});a.forceSinglePass=!0;const d=new O(t,a);return d.frustumCulled=!1,d.renderOrder=o?2:1,e.add(d),d}const u=r(!1),l=r(!0);return o=>{const{id:i,presence:s,gift:t}=o.actor;u.visible=l.visible=i>0&&s>.55&&t<.97,u.geometry.instanceCount=i===1?5:3}}function Kt(e,f,n){const r=new ne,u=new ne,l=q(8793),o=Array.from({length:ue},()=>new G(0,0,-3,0));let i=0;const s={...n,uGuide:{value:new G},uFrom:{value:new G},uTo:{value:new G},uTouch:{value:o}},t=rn(r,s),a=Nt(u,s);function d(k,_,m,v=1){const w=Array.from({length:_*4},l),h=Array.from({length:_*4},l),T=["SPARKS","BLESSING","TOUCH","ARRIVAL"].includes(k),W=H(v,Math.min(4,v),{seed:w,drift:h}),D=new B({defines:{[k]:1,TOUCH_COUNT:ue},uniforms:{...s,uWing:{value:k==="GUIDE"?f:e}},side:$,transparent:!0,depthWrite:!1,depthTest:!T,blending:T?se:wn,vertexShader:T?jt:Bt,fragmentShader:T?Ve:Ot});D.forceSinglePass=!0;const V=new O(W,D);return V.renderOrder=m,V.frustumCulled=!1,T?u.add(V):r.add(V),V}d("PETALS",160,1,6),d("WINGS",22,2,10),d("GUIDE",1,3,16),d("SPARKS",450,4),d("BLESSING",152,5),d("TOUCH",ue*24,6);const S=d("ARRIVAL",286,3);function F(k,_,m){const{actor:v}=m,[w,h]=It(m);S.visible=v.presence>0&&v.presence<.942,t.visible=v.id===0&&v.presence>.5&&v.gift<1,s.uFrom.value.set(w,h,v.presence,v.id),s.uTo.value.set((m.handX-.5)*m.aspect,.5-m.handTop-m.handSize*.44,v.gift,m.flask),s.uGuide.value.fromArray(Gt(m,w,h)),a(m),k.render(r,_)}function c(k,_){k.render(u,_)}function z(k,_,m,v){return o[i].set((_-.5)*k.aspect,.5-m,k.time,pe(v,.2,1.6)),i=(i+1)%o.length,!0}return{render:F,gifts:c,touch:z,passes:[r,u]}}const Ue=[0,...he,Ae];function Qt(e,f,n){const r=q(1405);function u(l,o,i,s=!1){const t=new B({uniforms:{...n,uArt:{value:l},uRegion:{value:i}},defines:s?{WISTERIA:1}:{},vertexShader:fn,fragmentShader:un,side:$,transparent:!0});t.forceSinglePass=!0;const a=new O(H(30,8,{placement:o}),t);a.frustumCulled=!1,a.renderOrder=s?3:2,e.add(a)}je.forEach((l,o)=>{const i=[];for(let s=Ue[o+1]-.32;s>Ue[o];s-=.9+r()*.52)for(const t of[1,-1])i.push(s-.39*r(),t,r(),r());u(f[l],i,o)}),u(f.wisteria,[38.6,-1,.63,.77,35.96,1,.47,.04,29.63,1,.32,.35,11.7,-1,.42,.73,6.2,1,.3,.12,2.76,-1,.69,.4],-1,!0)}function $t(e,f,n,r,u){const l=new ye(50,1,.035,55),o=new ne,i={uAim:{value:new G},uOrigin:{value:new Q},uView:{value:r},uWeather:{value:new G},uFace:{value:new G},uEntry:{value:new Q(ie.distance,0)},uGates:{value:new Q(...he)},uHeight:{value:Oe},uOrbit:{value:new Q(xe.radius,xe.center)},uTravel:{value:0},uProgress:{value:0},uTime:{value:0},uShore:{value:Ae},uNoise:{value:u}},s=ee(sn,{...i,uEden:{value:f.eden},uAether:{value:f.aether},uNight:{value:f.nocturne},uMarble:{value:f.marble},uRoses:{value:f.roses}});s.material.transparent=!0;const t=be(o,f.arcade,i,!0),a=be(o,f.arcade,i),d=Lt(o,i);Qt(o,f,i);const S=ln(o,i),F=Et(f,i),c=Kt(n,f.sylph,i);function z(m,v){const{distance:w,eye:h,yaw:T,horizon:W,focal:D,shift:V,roll:g,toLake:y}=m.path,x=m.actor;i.uFace.value.set((x.x-.5)*m.aspect-.018*m.panX-(x.id===0?.03*x.size:0),.5-x.top-x.size*.125,x.size*.12,x.presence),i.uTime.value=m.time,i.uTravel.value=w,i.uProgress.value=m.progress,i.uAim.value.set(T,W,D,g),i.uOrigin.value.set(V,h),i.uWeather.value.set(m.rush,y,Math.abs(m.speed),m.ambient),l.aspect=m.aspect,l.fov=2*Math.atan(.5/D)*180/Math.PI,l.position.set(V,h,-w),l.rotation.z=g,l.updateProjectionMatrix(),l.projectionMatrix.elements[8]=-2*T/m.aspect,l.projectionMatrix.elements[9]=2*W-1,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),i.uEntry.value.y=ie.height*cn(m.aspect),t(w,m.aspect),a(w,m.aspect),d(w),S(w),e.render(s,l),e.render(o,l),F.render(e,m,v),c.render(e,l,m)}function k(m){m.progress<J&&c.gifts(e,l)}const _=[s,o,...c.passes,F.scene];return{render:z,camera:l,light:k,touch:c.touch,passes:_}}const Yt=`varying vec2 vUv;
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
`,re=352e4,Me=352e3,fe=112e4;function Ce(e){e&&"close"in e&&e.close()}async function Xt(e,f){const n=new Ze({canvas:e,powerPreference:"high-performance",alpha:!1});n.autoClear=!1;let r=!1,u=!1,l=Promise.resolve(!0);const o=ut(f,()=>new zn,async(p,P,M,L)=>{const R=r?await me(new Image,P,M):await ct(P,M,L);if(M.aborted){Ce(R);return}return p.image=R,p.needsUpdate=!0,l=l.then(()=>Ne(n,[p],()=>M.aborted)),l});o.garden.marble.wrapT=bn;const i=new ve(1,1),s=new ve(1,1,{depthBuffer:!1,minFilter:kn}),t=new Q,a=pn();await oe();const d=Ut(n,o.lake,t,a);await oe();const S=$t(n,o.garden,o.lake.butterfly,t,a),F=new G,c={value:0},z=ee(Un,{uImage:{value:i.texture},uView:{value:t}}),k=ee(Yt,{uGlow:{value:s.texture},uImage:{value:i.texture},uView:{value:t},uShade:{value:F},uLake:c});let _,m=re,v=re,w=0,h=0,T=0,W=0;function D(){const p=e.clientWidth,P=e.clientHeight;if(!p||!P)return;const M=Math.min(2,Math.max(devicePixelRatio,1.33)),L=Math.min(M,Math.sqrt(m/(p*P)));n.setClearColor(0,0);const R=Math.round(p*L),te=Math.round(P*L);(e.width!==R||e.height!==te)&&n.setSize(R,te,!1),n.getDrawingBufferSize(t),i.setSize(t.x,t.y),d.resize(p/P,m<fe),s.setSize(Math.ceil(t.x/4),Math.ceil(t.y/4)),s.texture.generateMipmaps=!1,n.initRenderTarget(s),s.texture.generateMipmaps=!0}function V(p,P){if(w=Math.abs(P.speed)<.001?w+p:0,h+=p,T++,h>=1&&T>=8){const L=T/h;h=T=0,W=L>52?W+1:0,L<30?v=Math.max(Me,Math.round(t.x*t.y*L/40)):W>=5&&(v=Math.min(re,Math.round(v*1.3)),W=0)}const M=P.reduced?re:Math.max(w>.7?fe:Me,v);M!==m&&(m=M,D())}function g(p,P,M=!1){P>0&&V(P,p),M||(_=p),n.setRenderTarget(i),n.clear(),p.path.toLake>0&&(d.render(p.lake,i),n.clearDepth()),p.progress<J&&S.render(p,m<fe),d.hands(p),S.light(p);const L=p.aspect<=He,R=p.chapter===1||p.chapter===3,te=p.chapter===3?.155:.79,Re=p.chapter===3?.54:.48,Ee=p.chapter===3?.32:.68;F.set(p.intro||L?.5:R?.76:.24,p.intro?.475:L?te:Re,Math.max(p.message*Ee,p.intro*.79),L?0:1),c.value=E(.425,.49,p.progress),n.setRenderTarget(s),n.render(z,S.camera),n.setRenderTarget(null),n.render(k,S.camera)}function y(p,P,M){return!_||_.reduced?!1:_.path.toLake>.8?d.ripple(_.lake,p,P,M):S.touch(_,p,P,M)}D();const b=[z,k,d.bottle,...S.passes].map(p=>n.compileAsync(p,S.camera));await oe();const U=d.passes.map(p=>n.compileAsync(p,d.camera));await Promise.all([...b,...U]),n.initTexture(a),n.initRenderTarget(i);async function A(p){r=!0,await o.preload(L=>p(L*.85));const M=[Z[0].at,Z[1].at,Z[2].at,Y.from,.89,0];for(const[L,R]of M.entries()){if(await oe(),u)throw new Error("花园场景已释放");if(_)break;g(Le({progress:R,speed:0,time:0,panX:0,panY:0,reduced:!0},t.x/t.y),0,!0),p(.85+(1-.85)*(L+1)/(M.length+1))}await qe(n),p(1)}function C(){u=!0,o.dispose();for(const p of[...Object.values(o.garden),...Object.values(o.lake)])Ce(p.image);n.dispose(),n.forceContextLoss()}return{resize:D,render:g,touch:y,ready:o.ready,preload:A,dispose:C}}const Zt=`<main id="journey">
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
`,Jt='.page{color-scheme:dark;--gold: #ffe3a7;--cream: #fff7df;--edge: clamp(23px, 3.4vw, 70px);--top: max(env(safe-area-inset-top), clamp(23px, 4.3vh, 60px));--serif: Garden, "Songti SC", "STSong", "Noto Serif CJK SC", serif;background:#090c23;color:var(--cream);font-family:var(--serif);overscroll-behavior:none;scrollbar-width:none}::-webkit-scrollbar{display:none}body,h1,h2,p{margin:0}#journey{height:100%}#stage{position:fixed;top:0;right:0;bottom:0;left:0;isolation:isolate;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:pan-y pinch-zoom}canvas,#shade,#loading{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}#shade{pointer-events:none;background:radial-gradient(ellipse 32% 28% at 0 0,#07091c8f,transparent),radial-gradient(ellipse 32% 30% at 100% 0,#0b0b218c,transparent),linear-gradient(to top,#0909246b,transparent 15%)}button{background:none;color:inherit;border:0;margin:0;padding:0;font:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:1px solid var(--cream);outline-offset:5px}button svg{display:block;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}#opening,#greeting{position:absolute;text-align:center;white-space:nowrap;pointer-events:none;transform:translate(-50%,-50%);filter:drop-shadow(0 2px 12px #1a0c30ac)}#opening{--size: min(6.1vw, 8.45vh);top:47.5%;left:50%;font-size:var(--size);display:flex;align-items:center;flex-direction:column}.flourish{width:2.8em;color:var(--gold);filter:drop-shadow(0 0 5px #ffd56375);margin-bottom:.17em}h1,h2{padding:.02em 0 .14em .125em;letter-spacing:.125em;font-size:inherit;font-weight:400;line-height:1.22;color:var(--cream);background:linear-gradient(172deg,#fffdf7 21%,#fff3cb 58%,#ffd18b 90%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 1px 4px #38163391)}.subtitle,#latin{color:var(--gold);font-family:Cinzel,Georgia,serif;letter-spacing:.315em;text-indent:.315em;text-transform:uppercase;text-shadow:0 1px 5px #1c122f}.subtitle{font-size:.188em;line-height:1.7;margin-top:.05em}#greeting{opacity:0;left:24%;top:48%;font-size:min(4vw,7vh)}#greeting[data-place="1"],#greeting[data-place="3"]{left:76%}#greeting[data-place="3"]{top:54%}#latin{font-size:max(12px,.29em);margin:0 auto .96em}.rule{background:linear-gradient(90deg,transparent,var(--gold),transparent);width:3.8em;height:1px;margin:.26em auto .4em;display:grid;place-content:center}.rule:after{content:"";width:6px;height:6px;background:var(--gold);transform:rotate(45deg);box-shadow:0 0 8px #ffc464}#greeting p{font-size:clamp(15px,1.34vw,25px);line-height:1.5;letter-spacing:.13em;padding-left:.13em;text-shadow:0 1px 5px #100b27,0 0 14px #200b36eb}@media(max-aspect-ratio:1/1){#opening{--size: min(11.2vw, 6.6vh)}.flourish{width:2.45em;margin-bottom:.1em}#greeting,#greeting[data-place]{left:50%;top:79%;font-size:min(8.3vw,5.3vh)}#greeting[data-place="3"]{top:max(94px,15.5%);font-size:min(6vw,3.6vh)}#greeting p{font-size:clamp(13px,3.65vw,20px);letter-spacing:.1em}#latin{font-size:max(10px,.28em);margin-bottom:.56em}}@media(max-aspect-ratio:1/1)and (max-height:720px){#greeting[data-place="3"] #latin{display:none}#greeting[data-place="3"]{top:max(84px,15.5%)}}#sound{position:absolute;top:24px;right:24px;width:42px;height:42px;color:var(--cream);font:22px Georgia,serif;text-shadow:0 1px 6px #190c33}#sound[aria-pressed=false]:after{content:"";position:absolute;left:10px;top:20px;width:22px;height:1px;background:currentColor;transform:rotate(-45deg)}';async function ea(e=0){const{root:f}=Xe("garden",Zt,Jt),n=f.querySelector("canvas"),r=we(e).garden,u=n.getContext("webgl2",{alpha:!1,powerPreference:"high-performance"})?await Xt(n,r):(await Ke(async()=>{const{createFallback:a}=await import("./fallback-B4tYCmpO.js");return{createFallback:a}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).createFallback(n,r),l=Pn(f),o=f.querySelector("#sound"),i=_n(o);let s=0;n.onpointerdown=a=>{const d=a.clientX/innerWidth;u.touch(d,a.clientY/innerHeight,1.38)&&i.chime(d)},n.onpointermove=a=>{a.pointerType==="mouse"&&a.timeStamp-s>155&&(u.touch(a.clientX/innerWidth,a.clientY/innerHeight,.41),s=a.timeStamp)};let t=0;return{preload:u.preload,ready:a=>u.ready(we(a).garden),draw({x:a,garden:d,time:S,pointer:F,dt:c,reduced:z,resized:k,vanish:_,dive:m,impact:v}){k&&(u.resize(),t=d);const w=(d-t)/c,h=Le({progress:d,speed:w,time:S,reduced:z,panX:F.x,panY:F.y},innerWidth/innerHeight);t=d;const T=E(Ye.garden[0],$e.garden,a);h.intro*=T,h.actor.presence*=T,h.handTop+=.31*(1-T),h.message*=1-_,h.lake.vanish=_;const W=Qe(h.lake.horizon,h.lake.eye,m);h.lake.horizon=W.horizon,h.lake.eye=W.eye,h.lake.travel+=W.travel,h.lake.impact=v,u.render(h,z?0:c),l(h),i.update(d,w),o.style.opacity=String(1-m)},sound:i.setEnabled,dispose(){var a;i.dispose(),(a=u.dispose)==null||a.call(u)}}}const sa=Object.freeze(Object.defineProperty({__proto__:null,start:ea},Symbol.toStringTag,{value:"Module"}));export{it as b,rt as f,Gt as g,ut as l,sa as m,It as o,me as r};
