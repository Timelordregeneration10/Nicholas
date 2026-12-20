const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./paper-hE4h0NxL.js","./stills-DMSIJtfN.js","./prewarm-psdycyjd.js","./index-C8CfLXNv.js","./three-renderer-CrFyxZVX.js","./three-core-9dNCq3Xj.js","./index-0dOK3qno.css"])))=>i.map(i=>d[i]);
import{b as Y,ap as Q,aq as re,_ as cn,l as fn,ar as je,as as un,at as dn,a4 as pn,o as Ue}from"./index-C8CfLXNv.js";import{W as hn}from"./three-renderer-CrFyxZVX.js";import{t as Ce,n as qe}from"./prewarm-psdycyjd.js";import{cT as De,e as z,cD as Re,an as le,av as ze,ak as ce,D as ye,S as mn,ca as vn,cU as gn,bK as Oe,bC as wn,cy as Pe,cw as Xe,cF as yn,cn as F,M as Ze,cH as Ke,bE as me,bJ as Je,n as bn,ab as kn,a3 as Sn,a as en,ah as Mn,cS as nn,g as ve,V as Cn,B as Rn,q as zn,P as Pn}from"./three-core-9dNCq3Xj.js";import{d as Ln}from"./dawn-C6pSCxqZ.js";import{m as In}from"./layer-6A_w73Mi.js";const _n="./maze/1.jpg",Tn=Y()?new URL("1-lite-D3CBXjBs.webp",import.meta.url).href:_n,An="./maze/2.jpg",En=Y()?new URL("2-lite-BqLKIfqs.webp",import.meta.url).href:An,Dn="./maze/3.jpg",Fn=Y()?new URL("3-lite-qtlyiIp2.webp",import.meta.url).href:Dn,jn="./maze/4.jpg",Un=Y()?new URL("4-lite-BJWRC7Tc.webp",import.meta.url).href:jn,qn="./maze/5.jpg",Gn=Y()?new URL("5-lite-BdHTLszG.webp",import.meta.url).href:qn,Qn="./maze/6.jpg",Wn=Y()?new URL("6-lite-CETY1lrL.webp",import.meta.url).href:Qn,J=["content.jpg","maze/1.jpg","maze/2.jpg","maze/3.jpg","maze/4.jpg","maze/5.jpg","maze/6.jpg"],U=1100,N=1540,ee="#ac793d",tn="#2a3049";function W(e,n,t,o){e.save(),e.translate(n,t),e.scale(o,o),e.fill(new Path2D("M0-1 Q.06-.08 .74 0 Q.06 .08 0 1 Q-.06 .08-.74 0 Q-.06-.08 0-1")),e.restore()}function Se(e,n){e.beginPath(),e.arc(0,0,n,0,Math.PI*2),e.stroke()}function Nn(e,n){e.save(),e.scale(n,n),e.strokeStyle=e.fillStyle=ee,e.lineWidth=2,Se(e,150),Se(e,168),e.setLineDash([2,7]),Se(e,202),e.setLineDash([]);for(let t=0;t<72;t++)e.rotate(Math.PI/36),e.fillRect(-1,-168,2,t%6?6:17),t%18===0&&W(e,0,-202,29);e.rotate(-.45),e.beginPath(),e.ellipse(0,0,265,65,0,0,Math.PI*2),e.stroke(),e.rotate(.45),W(e,-215,63,20),W(e,98,36,23),W(e,-86,-52,28),W(e,-44,-85,13),e.fillStyle=tn,e.fill(new Path2D(`M-105 127 Q15 -36 173 -213 Q66 -177 23 -93 L25 -62
    L16 -81 Q-18 -44 -26 2 L-17 -5 Q-48 25 -57 60 Z`)),e.fillStyle=ee,e.fill(new Path2D(`M-62 81 Q34 -51 175 -207 Q167 -143 124 -88 L80 -66
    L110 -69 Q85 -34 50 -15 L28 -12 L37 -7 Z`)),e.restore()}function Le(e,n,t,o,i,a=!1){e.save(),e.fillStyle=tn,e.textAlign="center",e.font=a?`italic ${o}px Georgia, serif`:`${o}px Cinzel, serif`,e.letterSpacing=i+"px",e.fillText(n,U/2+i/2,t),e.restore()}function $n(e,n){e.save(),e.strokeStyle=ee,e.lineWidth=2,e.strokeRect(63,67,U-126,N-134),e.strokeRect(74,78,U-148,N-156);for(const t of[74,U-74])for(const o of[78,N-78])e.fillStyle=ee,W(e,t,o,45);e.translate(U/2,538),Nn(e,1),e.restore(),Le(e,"Sketchbook",962,146,0,!0),Le(e,"NICHOLAS",1075,32,13),e.fillStyle=ee,W(e,U/2,1274,32);for(const t of[317,593])e.fillRect(t,1273,190,2)}function Bn(e,n){e.fillStyle=ee,W(e,476,1468,10),W(e,624,1468,10),Le(e,String(n).padStart(2,"0"),1480,32,3)}function Hn(e,n,t=1,o=.5,i=.5,a=65,l=74,u=U-130,h=N-202){const f=Math.min(n.width/u,n.height/h)/t,r=f*u,s=f*h,v=Math.max(0,Math.min(n.width-r,n.width*o-r/2)),m=Math.max(0,Math.min(n.height-s,n.height*i-s/2));e.drawImage(n,v,m,r,s,a,l,u,h),e.strokeStyle="#99774e75",e.lineWidth=1.5,e.strokeRect(a-5,l-5,u+10,h+10)}function Me(e,n=1){const t=document.createElement("canvas");t.width=U*n,t.height=N*n;const o=t.getContext("2d");if(!o)throw new Error("无法创建纸张纹理");o.scale(n,n),o.imageSmoothingQuality="high",o.fillStyle="#fff9eb",o.fillRect(0,0,U,N),e(o);const i=new De(t);return i.anisotropy=4,i}async function xn(e,n,t){async function o(c){const d=new Image;return d.src=c,await d.decode(),d}function i(c,d){return Me(y=>{const p=Math.min((U-130)/c.width,(N-202)/c.height),b=c.width*p,k=c.height*p;Hn(y,c,1,.5,.5,(U-b)/2,(N-54-k)/2,b,k),Bn(y,d)},d===1?2:1)}const[a]=await Promise.all([o(e.opening),document.fonts.load("32px Cinzel")]),l=Me(c=>$n(c)),u=Array.from({length:J.length+1},()=>({value:l})),h={value:l};await n(l),u[1].value=i(a,1),await n(u[1].value);const f=2;async function r(c){if(t())return!1;const d=await Promise.all(e.maze.slice(c,c+f).map(o));for(const[y,p]of d.entries()){if(t())return!1;const b=c+y+f;u[b].value=i(p,b),await n(u[b].value)}return!0}const s=[];let v=Promise.resolve(!0);for(let c=0;c<e.maze.length;c+=f)v=v.then(()=>r(c)),s.push(Ce(v));async function m(){const c=await o(e.cover);return t()?!1:(h.value=Me(d=>d.drawImage(c,0,0,U,N)),await n(h.value),!0)}return{faces:u,jacket:h,spreads:s,coverReady:Ce(m())}}function Vn(e){const n=e.querySelector("#original"),t=n.querySelector("img"),o=n.querySelector("output");let i=0;function a(s){i=(s+J.length)%J.length,t.src="./"+J[i],t.alt=i?"迷宫手绘 "+i:"开篇手绘",t.classList.remove("zoom"),o.textContent=i+1+" / "+J.length}function l(s){a(s),n.showModal(),document.documentElement.classList.add("reading")}t.onclick=()=>t.classList.toggle("zoom"),n.onclose=()=>document.documentElement.classList.remove("reading"),n.onclick=s=>{s.target===n&&n.close()},n.onkeydown=s=>{(s.key==="ArrowLeft"||s.key==="ArrowRight")&&(s.preventDefault(),a(i+(s.key==="ArrowLeft"?-1:1)))},n.querySelector("#back").onclick=()=>a(i-1),n.querySelector("#forward").onclick=()=>a(i+1),n.querySelector("#close").onclick=()=>n.close();const u=Array.from(e.querySelectorAll(".enlarge")),h=new z;function f(s,v){const m=s.pages.filter(d=>d===1).length,c=s.pages.some(d=>d>0&&d<1);u.forEach((d,y)=>{const p=m*2+y-1;d.hidden=p<0||s.pull<.8||c||s.close>0,!d.hidden&&(d.ariaLabel="查看原画 "+(p+1),d.onclick=()=>l(p),v(d,y))})}function r(s,v,m){f(s,(c,d)=>{h.set(d?.107:-.107,0,.006),v.localToWorld(h).project(m),c.style.left=50*(1+h.x)+"%",c.style.top=50*(1-h.y)+"%",c.style.width=18/s.height+"dvh",c.style.height=26/s.height+"dvh",c.style.rotate=-s.roll+"rad"})}return{locate:f,project:r}}const Yn=[2.6,7.4,11.2,11.56,16.8];function Ge(e){const n=e%19;let t=0;for(const h of Yn){const f=n-h;if(f>=0&&f<.22){t=Q(0,.075,f)*(1-Q(.093,.22,f));break}}const o=Math.sin(1.52*e+.16*Math.sin(.8*e)),i=.65*Math.sin(2.3*e)+.35*Math.sin(3.91*e),a=Math.sin(.93*e),l=Q(4,4.57,n)*(1-Q(5.5,6.12,n)),u=Math.sin(2.72*e);return{seconds:e,breath:o,breeze:i,sway:a,glance:l,blink:t,pulse:u}}function On(e,n,t){e.position.set(n.spineX,n.spineY,.287-.062*n.reveal),e.rotation.set(n.pitch,n.yaw,n.roll,"YXZ");const o=e.localToWorld(new z(n.targetX,n.targetY,.006));return e.position.y+=.004*n.actor*t.breath,e.rotation.z+=.009*n.actor*t.sway,o}const Xn=`uniform sampler2D drawing;
uniform float closure;
uniform highp sampler2DShadow uDepth;
varying vec4 vShadow;
varying vec2 vUv;

void main() {
  // Use the scan as a foil plate. A low-frequency sample compensates for
  // the uneven paper brightness without changing the lettering or layout.
  vec3 luma = vec3(.299, .587, .114);
  vec2 footprint = fwidth(vUv) * vec2(textureSize(drawing, 0));
  float level = log2(min(footprint.x, footprint.y)) - .38;
  float value = dot(textureLod(drawing, vUv, level).rgb, luma);
  float paper = dot(textureLod(drawing, vUv, 5.).rgb, luma);
  float density = max(.946 - value, paper - value);
  float ink = clamp((density - .007) * 5.4, 0., 1.);
  vec2 p = vUv * vec2(1., 1.46);
  float grain = fract(52.982 * fract(dot(floor(p * 1250.), vec2(.0671, .00584))));
  float pool = length(p - vec2(.32, .88));
  vec3 blue = mix(vec3(.106, .10, .21), vec3(.13, .25, .415), 1. - smoothstep(.05, .91, pool));
  float glint = exp(-pow(abs(p.x + p.y * .46 - closure * 2. + .56) * 5., 2.));
  vec3 gilt = mix(vec3(.88, .65, .39), vec3(1., .962, .79), .53 + .37 * sin(11. * p.y + 5. * p.x));
  vec3 color = mix(blue, gilt, ink) + vec3(.27, .19, .1) * glint * (.24 + ink);
  color += .032 * (grain - .5);
  // Sample the same light-space depth as the fingers and sleeves.
  vec3 point = vShadow.xyz * .5 + .5;
  point.z -= .00065;
  float light = texture(uDepth, point);
  color *= mix(vec3(.59, .58, .69), vec3(1.), light);
  gl_FragColor = vec4(color, 1.);
}
`,Zn=`uniform float angle;
uniform float bend;
uniform float layer;
uniform float arch;
varying vec2 vPaper;
varying float vAngle;

void main() {
  vPaper = uv;
  float u = uv.x;
  // Integrate a circular arc along each row. The lag at the top corner
  // twists the sheet, while its length from the binding stays constant.
  float start = angle + bend * (.78 + .42 * (uv.y - .5));
  float halfArc = -.84 * bend * u;
  float radius = .214 * u;
  float arc = abs(halfArc) < .001 ? 1. : sin(halfArc) / halfArc;
  float theta = start + halfArc;
  vec2 p = radius * arc * vec2(cos(theta), sin(theta));
  float gutter = 1. - exp(-18. * u);
  float bow = .0033 * gutter + .0027 * sin(u * 3.141593);
  float offset = layer * (.34 + .66 * gutter) + arch * bow;
  vAngle = theta + halfArc;
  p += offset * vec2(-sin(vAngle), cos(vAngle));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, position.y, p.y, 1.);
}
`,Kn=`uniform sampler2D recto;
uniform sampler2D verso;
uniform float shade;
uniform float sweep;
uniform float close;
varying vec2 vPaper;
varying float vAngle;

void main() {
  float x = vPaper.x;
  vec2 coord = vec2(gl_FrontFacing ? x : 1. - x, vPaper.y);
  vec3 color = gl_FrontFacing ? texture2D(recto, coord).rgb : texture2D(verso, coord).rgb;
  float fold = .32 * exp(-35. * x) + .072 * exp(-9. * x);
  float edge = smoothstep(.92, 1., x) * .022;
  float curl = sin(vAngle) * (gl_FrontFacing ? .17 : -.06);
  float penumbra = .07 + .19 * x;
  float shadowEdge = sweep + (vPaper.y - .5) * .19;
  float occlusion = shade * (1. - smoothstep(shadowEdge - penumbra, shadowEdge + penumbra, x));
  float grain = fract(52.982 * fract(dot(floor(coord * vec2(1350., 1890.)), vec2(.0671, .00584))));
  color *= 1. - vec3(1., 1.04, 1.09) * (fold + curl + edge + occlusion + close * .18);
  color += .014 * (grain - .5) + .024 * exp(-pow(abs(x - .123) * 19., 2.));
  gl_FragColor = vec4(color, 1.);
}
`,on=.316,oe=.224,Jn=.3,an=2171712,ae=15118945;function G(e,n,t,o,i,a,l,u,h=null){const f=new le(new wn(n,t,o),new Oe({color:u,map:h}));return f.position.set(i,a,l),e.add(f),f}function et(){const e=document.createElement("canvas");e.width=64,e.height=256;const n=e.getContext("2d");for(let o=0;o<e.height;o++){const i=75+10*Math.sin(o*.84)+6*Math.cos(o*1.65);n.fillStyle=`hsl(37 53% ${i}%)`,n.fillRect(0,o,64,1)}const t=new De(e);return t.colorSpace=mn,t}function Qe(e,n){const t=new Re,o=oe/2;G(t,oe,on,.005,o,0,e*.0165,an),G(t,.217,.305,.007,.1085,0,e*.0105,16245951),G(t,.305,.007,3e-4,.217,0,e*.0105,16777215,n).rotation.set(0,Math.PI/2,Math.PI/2);for(const a of[-1,1])G(t,.217,3e-4,.007,.1085,a*.1525,e*.0105,15452041),G(t,.0182,.0032,.0056,oe-.0089,a*.1565,e*.0165,ae),G(t,.0032,.0182,.0056,oe-.0015,a*.1489,e*.0165,ae),G(t,.212,72e-5,.0051,o,a*.152,e*.0165,ae),G(t,72e-5,.304,.0051,o+a*.106,0,e*.0165,ae);return t}function nt(){const e=new vn;e.moveTo(-.007,0),e.lineTo(.007,0),e.lineTo(.007,-.06),e.lineTo(0,-.053),e.lineTo(-.007,-.06);const n=new le(new gn(e),new Oe({color:11941191,side:ye}));return n.position.set(.169,-.133,-.012),n}function tt({faces:e,jacket:n},t){const o=new Re,i=et(),a=Qe(1,i),l={value:0},u=new le(new ze(.202,.294),new ce({uniforms:{drawing:n,closure:l,...t},vertexShader:`
      uniform mat4 uLightMatrix;
      varying vec4 vShadow;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vShadow = uLightMatrix * modelMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:Xn}));u.position.set(oe/2+.001,0,.0192),a.add(u);const h=Qe(-1,i),f=nt();o.add(a,h,f);const r=new Re;G(r,.008,on,.038,-.002,0,0,an);for(const d of[-.138,-.126,.126,.138])G(r,.0084,.003,.0384,-.002,d,0,ae);o.add(r);const s=new ze(.214,Jn,60,12),v=e.length/2,m=Array.from({length:v+1},(d,y)=>{const p={recto:e[Math.max(0,y*2-1)],verso:e[Math.min(y*2,e.length-1)],angle:{value:0},bend:{value:0},arch:{value:0},layer:{value:.006-.012*y/v},shade:{value:0},sweep:{value:0},close:{value:0}},b=new ce({vertexShader:Zn,fragmentShader:Kn,uniforms:p,side:ye}),k=new le(s,b);return k.frustumCulled=!1,o.add(k),p});function c(d,y){u.visible=d.actor>0,l.value=d.close;const p=1-d.close;a.rotation.y=-Math.PI*p,r.rotation.y=-Math.PI*p/2,r.scale.z=Math.max(.05,d.close),r.position.z=-.009*p,f.rotation.z=.075*Math.sin(d.t*22)-d.roll;const b=[1,...d.pages,0];return m.forEach((k,M)=>{const S=b[M],g=Math.sin(Math.PI*S);k.angle.value=Math.PI*S*p-Math.sin(d.close*Math.PI)*S*(M/v)*.12,k.arch.value=(1-S*2)*p,k.bend.value=g*.78;const w=S>.5?1-b[M+1]:b[M-1];k.sweep.value=Math.cos(w*Math.PI)+.42*Math.sin(w*Math.PI),k.shade.value=.38*(1-Q(.14,.78,w)),k.close.value=S>.5?0:d.close}),On(o,d,y)}return{root:o,pose:c}}const ot="#ffede6",We="#512638",at=2*Math.PI,ie=256,Ie=ie/2,rn=44,_e=149,Ne=6,it=1.1,rt=768,x=64;function st(e){const n=Ie+e.lookX*Ne,t=rn-it;return{left:n-t,right:n+t,y:_e+e.lookY*Ne-.65,width:1-.09*e.surprise,height:1-.05*e.surprise,shade:_e+21*e.blink-4*e.surprise+e.smile}}function R(e,n,t,o,i,a,l=0){e.fillStyle=a,e.beginPath(),e.ellipse(n,t,o,i,l,0,at),e.fill()}function se(e,n,t){e.fillStyle=t,e.fill(new Path2D(n))}function Te(e,n,t,o){e.strokeStyle=t,e.lineWidth=o,e.stroke(new Path2D(n))}function Ae(e,n,t,o){const i=e.createLinearGradient(0,n,0,t);for(const[a,l]of o)i.addColorStop(a,l);return i}function lt(e){e.save(),e.scale(.84,1);const n=Ae(e,-23,25,[[0,"#181431"],[.18,"#292046"],[.43,"#1f5182"],[.68,"#009fbd"],[.9,"#5ef4ea"],[1,"#c2fff4"]]);R(e,0,0,20.2,25.7,"#281e3c"),R(e,0,0,18.6,24.1,n),e.save(),e.clip(new Path2D("M-18 2Q0 14 18 2C15 31 -15 31 -18 2"));const t=e.createRadialGradient(0,17,1,0,17,16);t.addColorStop(0,"#95fffebb"),t.addColorStop(1,"#40cdff00"),R(e,0,17,18,16,t);for(let i=-17;i<=17;i++){const a=i*.085,l=1.05+Math.sin(i*37)**2*2.6,u=16.3+.87*Math.cos(i*21);R(e,Math.sin(a)*(u-1),Math.cos(a)*(u+3),.24+l/8,l,i%3?"#e1fff96c":"#0663b86b",-a)}e.restore();const o=Ae(e,-20,17,[[0,"#18132c"],[.54,"#142348"],[1,"#154778"]]);R(e,0,-2,11.35,17.35,"#144d7e"),R(e,0,-2.1,10.1,16.3,o),R(e,0,-.8,5.4,8.5,"#13183392"),R(e,0,14,5.7,1.3,"#a5fffcad",-.14),se(e,"M-18-5Q-10-11 0-10T18-6Q16-16 12-19Q5-22-5-22Q-14-17-18-5","#c9689e2d"),se(e,"M-13 4Q-9.5 15 3 17Q-12 17-16 7Z","#8dffecac"),R(e,9.3,-8.8,5.7,7.5,"#fffcf3",.46),R(e,3.2,-14.7,1.25,1.25,"#fff8fd"),R(e,-10.5,7.7,4.1,4.35,"#f2fcff"),R(e,11.3,9.8,1.75,1.85,"#fffdf4"),R(e,-3.2,10.2,.88,1,"#d5faff"),R(e,-13.3,-4.7,2.6,.95,"#7aefffaa",-.26),R(e,6,5,.69,.74,"#fffdf8"),e.restore()}function $e(e,n,t,o,i){const a=1-i;return e*a**3+3*n*i*a*a+3*t*i*i*a+o*i**3}function ct(e,n){const{blink:t,smile:o,surprise:i}=n;e.save();const a=1-t,l=e.createRadialGradient(0,0,0,0,0,27);l.addColorStop(0,"#ff8e9091"),l.addColorStop(.57,"#ff8e9934"),l.addColorStop(1,"#ff9f9600"),e.save(),e.translate(11,27),e.scale(1.16,.55),R(e,0,0,27,27,l),e.restore();for(let b=0;b<3;b++){const k=9+4.7*b;Te(e,"M"+k+" 29l1.6 -3.7","#d46b705e",.68)}R(e,16,23,1.75,.68,"#fff8efa3",-.24);const u=4*i-o;e.save(),e.translate(0,-u),se(e,"M-24-53Q-1-65 29-46Q-2-61-24-52Z","#855043"),e.translate(0,6*t),se(e,"M-21-30 Q-13-39 3-38 Q-9-37-21-29Z","#965241"),e.restore();const h=(-13.4-.4*u)*a+7*t,f=.9*a+6.3*t,r=(15-13*o)*t,s=(-33-u)*a+r,v=(-34-u)*a+r,m=(22.8-o*2)*a+9*t,c="M-21 "+h+" C-11 "+s+" 20 "+v+" 22.8 "+f;if(a>.06){const b=new Path2D(c+" Q21.4 "+(17*a+f)+" 10 "+m+" Q-1 "+(m+1.3*a)+" -12 "+(m-2*a)+" Q-22 "+(m-a*6)+" -21 "+h+"Z");e.save(),e.clip(b),e.clearRect(-34,-38,68,72),e.restore(),Te(e,"M-9 "+(m-1)+"q8 1.9 19 -.1","#a55856",1.05*a)}const d=Ae(e,-26,9,[[0,"#41202e"],[.74,We],[1,"#8c4349"]]),y=2.2+4.8*a;se(e,c+" L"+(22+.9*a)+" "+(f+9*a)+" C"+(20+8*a)+" "+(v-y)+" -11 "+(s-y)+" -21 "+(h-2.6*a)+"Z",d);function p(b,k,M,S){const g=$e(-21,-11,20,22.8,b),w=$e(h,s,v,f,b);e.save(),e.translate(g,w),e.scale(S,S),e.fillStyle=We,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(.61*k,.18*M+.4,k,M),e.quadraticCurveTo(.67*k,.45*M-1.7,-.35,-2.1),e.fill(),e.restore()}p(.985,7.8,-2.8,.66+.34*a),p(.94,10,-5.7,.46+.54*a),p(.833,7.7,-7.4,a),p(.74,4.2,-8.1,a),e.restore()}function ft(e,n){e.save(),e.setTransform(e.canvas.width/ie,0,0,e.canvas.height/ie,0,0),e.fillStyle=ot,e.fillRect(0,0,ie,ie),e.lineCap="round";for(const u of[-1,1])e.save(),e.translate(Ie+rn*u,_e),e.scale(u,1),ct(e,n),e.restore();e.translate(Ie,182),R(e,-.62,1.2,.78,1.16,"#9a504c",.32),R(e,.48,-.77,1.33,.64,"#fffdfa"),e.translate(0,24);const{surprise:t,smile:o}=n,i=1.6+7*o,a=6.8+6.2*o;t>.12?(R(e,0,0,3.4+2.4*t,.8+7.9*t,"#753044"),R(e,0,2*t,2+1.5*t,4.8*t,"#fb998d"),R(e,-.75,3.5*t,1.55,.58,"#ffccc091")):Te(e,`M${-a} ${-.26*i}Q0 ${.78*i} ${a} ${-.26*i}`,"#783840",1.4);const l=3+.29*i+6.2*t;R(e,.35,l,3.9,.72,"#e4948849"),R(e,1.5,l-.4,1.62,.48,"#fff9f6"),e.restore()}function ut(e){e.save(),e.scale(e.canvas.width/x,e.canvas.height/x),e.fillStyle="#fffcfa",e.fillRect(0,0,x,x),e.translate(x/2,x/2),lt(e),e.restore()}const ge=Math.PI/180,Ee=8,pe=.057;function dt(e){const n=new Map;e.updateMatrixWorld(!0),e.traverse(l=>{if(l instanceof Ke){const u=l.parent.getWorldQuaternion(new F).invert();n.set(l.name,{joint:l,parentInverse:u,rest:l.getWorldQuaternion(new F)})}});const t=new me(0,0,0,"ZXY"),o=new F;function i(l){const u=n.get(l);if(!u)throw new Error(`Rig is missing ${l}`);return u}function a(l,u,h,f){const{joint:r,rest:s,parentInverse:v}=i(l);o.setFromEuler(t.set(u*ge,h*ge,f*ge)),r.quaternion.copy(v).multiply(o).multiply(s)}return{bone:i,rotate:a}}function Be(e,n,t){const{bones:o,boneInverses:i}=n,a=o.findIndex(g=>g.name==="Elbow"+t),l=o.findIndex(g=>g.name==="Arm"+t),u=o.findIndex(g=>g.name==="Hand"+t);if(Math.min(a,l,u)<0)throw new Error("Missing arm joints for "+t);const f=["Bend",...Array.from({length:Ee},(g,w)=>"Roll"+w)].map(g=>{const w=new Ke;return w.name=g+t,o[a].add(w),i.push(i[a].clone()),w}),[r,...s]=f.map((g,w)=>o.length+w),v=s[s.length-1];o.push(...f);const{position:m,skinIndex:c,skinWeight:d}=e.geometry.attributes,y=o[a].getWorldPosition(new z).y,p=o[u].getWorldPosition(new z).y,b=y-p-.056,k=[l,r,a,...s],M=(b-pe)/Ee,S=[-pe,0,pe,...s.map((g,w)=>pe+M*(w+1))];for(let g=0;g<m.count;g++){if(c.getX(g)!==a&&c.getY(g)!==a)continue;const w=y-m.getY(g);if(w>=b){c.setComponent(g,c.getX(g)===a?0:1,v);continue}const C=Math.max(1,S.findIndex(j=>j>=w)),L=S[C-1],P=Math.max(0,(w-L)/(S[C]-L));c.setXYZW(g,k[C-1],k[C],0,0),d.setXYZW(g,1-P,P,0,0)}return f}function He(e,{bone:n},t){const o=n("Arm"+e),i=n("Elbow"+e),a=n("Hand"+e),l=n("Deltoid"+e),u=i.joint.getWorldPosition(new z).sub(o.joint.getWorldPosition(new z)),h=a.joint.getWorldPosition(new z).sub(i.joint.getWorldPosition(new z)),f=u.length(),r=h.length();u.normalize(),h.normalize();function s(m,c){m.joint.parent.getWorldQuaternion(m.joint.quaternion).invert(),m.joint.quaternion.multiply(c).multiply(m.rest)}function v(m,c){const d=o.joint.getWorldPosition(new z),y=m.clone().sub(d),p=Math.min(f+r-1e-4,y.length());y.normalize();const b=e==="R"?new z(-.8,-1,-.17):new z(.11,-1,-.16);b.projectOnPlane(y).normalize();const k=(p*p+f*f-r*r)/(2*p),M=Math.sqrt(Math.max(0,f*f-k*k)),S=b.multiplyScalar(M).addScaledVector(y,k),g=y.multiplyScalar(p).sub(S).normalize(),w=new F().setFromUnitVectors(u,S.normalize());s(o,w),s(l,new F().slerp(w,.5));const C=new F().setFromUnitVectors(h.clone().applyQuaternion(w),g).multiply(w),L=new F().setFromUnitVectors(h.clone().applyQuaternion(c),g).multiply(c);s(i,C);const P=i.joint.getWorldQuaternion(new F).invert();for(const[j,$]of t.entries()){const E=j===0?w.clone().slerp(C,.5):C.clone().slerp(L,j/Ee);$.quaternion.copy(P).multiply(E).multiply(i.rest)}t[0].position.copy(g).sub(S).multiplyScalar(.013).applyQuaternion(P),s(a,c)}return v}const pt=[{spread:-8,base:39,tip:57.45,lift:2.4,reach:1.24},{spread:-.6,base:44,tip:54.17,lift:9.3,reach:1.34},{spread:0,base:46,tip:47.85,lift:15.7,reach:2.45},{spread:2,base:42,tip:42.8,lift:28.2,reach:5.25}];function ht(e,n,t){const o=.52+n*.42;for(let i=0;i<4;i++){const a=24+i*3-23*o+2.7*n*Math.sin(2.2*t-i*.62);e("Finger"+i+"L",(i-1.5)*(1.8+o*2.3),0,-a),e("Tip"+i+"L",0,0,-(31+i*2-28*o))}e("ThumbL",-4-9*o,0,-6)}function mt(e){const n=dt(e),{rotate:t}=n,o=e.getObjectsByProperty("isSkinnedMesh",!0).find(f=>f instanceof Pe&&f.material instanceof Xe&&f.material.name==="Skin");if(!(o instanceof Pe))throw new Error("Missing body mesh");const i={bones:[...o.skeleton.bones],boneInverses:[...o.skeleton.boneInverses]},a=He("R",n,Be(o,i,"R")),l=He("L",n,Be(o,i,"L"));o.bind(new yn(i.bones,i.boneInverses),o.bindMatrix);const u=new F().setFromRotationMatrix(new Ze().makeBasis(new z(0,-1,0),new z(0,0,-1),new z(1,0,0)));function h(f,r,s){const{seconds:v,breath:m,breeze:c,sway:d,glance:y,pulse:p}=s,{gesture:b,narrow:k,t:M}=f,S=Q(.759,.88,M),g=.58*Math.sin(M*25)+.72*c;t("Spine",-.58*m,-6+.85*d,2+.56*d),t("Chest",-.6*m,3,-1),t("ClavicleL",0,0,1.65*m),t("ClavicleR",0,0,-1.65*m),t("Head",17-19*S+.9*m,-10+19*S-4*f.magic+4*y,-5+10*S+1.35*d),t("Fringe",-2,1,2*g),t("Crown",-3+4*p,2,g*9),t("Nape",2.5*g,0,1.8*c);for(const[I,A]of["R","L"].entries()){const q=Math.sin(2.26*v-I*.72);t("Lock"+A,g*5,1.8*q,(I?1:-1)*(3+g*3)+1.9*q),t("Tuft"+A,0,0,g*4)}const w=Math.min(1.81,Math.PI*(1-f.close)),C=.56-.54*w,L=new F().setFromEuler(new me(-Math.PI/2,C,-.195,"ZYX")),j=new z(-.023,.017,.0135-.014*Math.sin(w)).sub(new z(-.001,-.071,.006).applyQuaternion(L));a(r.localToWorld(j),r.quaternion.clone().multiply(L));for(const[I,A]of pt.entries()){const q=A.base-(w+C)/ge,D=A.tip+A.lift*Math.sin(w)+A.reach*w*w;t("Finger"+I+"R",A.spread,0,q),t("Tip"+I+"R",0,0,D)}t("ThumbR",-8,-4,45-1.85*Math.sin(3.25*w)+7.15*w**3);const $=new z(.427-.155*k,1.17+.046*k,.19+.042*k),E=new z(.21,.899,.154).lerp($,b);E.y-=.052*Math.sin(b*Math.PI),E.z+=.076*Math.sin(b*Math.PI);const Z=new F().setFromEuler(new me(-.21-k*.18,.97-.47*k,.1,"YXZ")),B=new F().setFromEuler(new me(-.4,.28,.07,"YXZ")).slerp(Z.multiply(u),Q(0,.92,b)),K=new z(-.022,-.09,.006),_=K.clone().applyQuaternion(B).add(E);return E.y+=.005*m+b*.003*p,E.x+=.003*d,B.premultiply(new F().setFromAxisAngle(new z(0,0,1),.043*c*b)),l(E,B),ht(t,b,v),K.applyQuaternion(B).add(E),{anchor:_,source:K,look:S}}return h}const xe=`#include <common>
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
`,Ve=`uniform vec3 uColor;
uniform vec3 uLight;
uniform sampler2D uPrint;
uniform vec3 uEdge;
uniform float uNight;
uniform vec2 uView;
uniform vec2 uGuide;
uniform float uGlow;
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
      gl_FragColor = vec4(.365, .135, .161, 1.);
    #elif defined(FACE) || defined(SKIN) || defined(FINGER)
      gl_FragColor = vec4(.37, .113, .161, 1.);
    #else
      gl_FragColor = vec4(.13, .068, .145, 1.);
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
  gl_FragColor = vec4(base, 1.);
}
`,he=1024,sn=1,vt=new Set(["Nail","Crease","Thread","Seam"]);function Ye(e){const n=document.createElement("canvas");n.width=n.height=e;const t=n.getContext("2d");if(!t)throw new Error("Cannot create the expression texture");const o=new De(n);return o.flipY=!1,{texture:o,brush:t}}function gt(){const e=Ye(rt),n=Ye(512);ut(n.brush),e.texture.premultiplyAlpha=!0;const t={uIris:{value:n.texture},uGaze:{value:new Cn},uIrisSize:{value:new ve},uTime:{value:0}};let o;function i(a,l){const{left:u,right:h,y:f,shade:r,width:s,height:v}=st(a);t.uGaze.value.set(u,h,f,r),t.uIrisSize.value.set(x*s,x*v),t.uTime.value=l;const{blink:m,surprise:c,smile:d}=a;(!o||o.blink!==m||o.surprise!==c||o.smile!==d)&&(ft(e.brush,a),e.texture.needsUpdate=!0,o=a)}return{texture:e.texture,uniforms:t,draw:i}}function wt(e,n){const t=new Je(-1,1,1,-1,.1,3.4);t.layers.set(sn);const o=new bn(he,he);o.compareFunction=kn,o.minFilter=o.magFilter=Sn;const i=new en(he,he,{depthTexture:o}),a=new Mn({side:ye,colorWrite:!1}),l={uLight:{value:new z},uEdge:{value:new z},uNight:{value:0},uView:{value:e},uGuide:{value:n},uGlow:{value:0},uLightMatrix:{value:new Ze},uDepth:{value:i.depthTexture}};function u(f,r){t.position.set(0,1.17,0).addScaledVector(l.uLight.value,1.6),t.lookAt(0,1.17,0),t.updateMatrixWorld(),l.uLightMatrix.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f.setRenderTarget(i),f.clear(),r.overrideMaterial=a;try{f.render(r,t)}finally{r.overrideMaterial=null}}const h={uLightMatrix:l.uLightMatrix,uDepth:l.uDepth};return{lights:l,cast:u,projection:h}}function yt(e){const{position:n,skinIndex:t,skinWeight:o}=e.geometry.attributes,i=e.skeleton.bones.map(a=>a.name==="ArmL"||a.name==="ArmR");for(let a=0;a<n.count;a++){let l=0;for(let u=0;u<t.itemSize;u++)i[t.getComponent(a,u)]&&(l+=o.getComponent(a,u));if(l>0){const u=n.getX(a),h=n.getY(a),f=.018*l*(1-Q(1.13,1.21,h));n.setXY(a,u-Math.sign(u)*f*.15,h+f)}}}function bt(e,n){const t=gt();function o(r,s){return new ce({name:r+" outline",defines:{OUTLINE:1,[r]:1},uniforms:{uView:n.uView,uPen:{value:s}},side:Rn,vertexShader:xe,fragmentShader:Ve})}const i=o("HAIR",.86),a=o("SKIN",1),l=o("FINGER",.58),u=o("CLOTH",1);function h(r){const s=r.name,v=r.userData.hairColor,m={[s.toUpperCase()]:1},c=r.color.clone();let d=u;typeof v=="string"?(c.set(v),m.HAIR=1,d=i):s==="Face"||s==="Skin"?d=a:s==="Finger"&&(d=l);const y=s==="Face"?t.texture:r.map;return y&&(y.colorSpace=zn),{surface:new ce({name:s,defines:m,uniforms:{...n,...s==="Face"?t.uniforms:{},uColor:{value:c.convertLinearToSRGB()},uPrint:{value:y}},side:ye,vertexShader:xe,fragmentShader:Ve}),pen:d}}const f=[];e.traverse(r=>{r instanceof Pe&&f.push(r)});for(const r of f){const s=r.material;if(!(s instanceof Xe))throw new Error("Unexpected costume material");["Ink","Lapel","Gold"].includes(s.name)&&yt(r);const{surface:v,pen:m}=h(s);if(r.material=v,r.frustumCulled=!1,r.geometry.boundingSphere&&(r.boundingSphere=r.geometry.boundingSphere.clone()),!vt.has(s.name)){const c=r.clone(!1);c.material=m,c.renderOrder=1,r.parent.add(c),r.layers.enable(sn)}s.dispose()}return t}function kt(e,n){const t=new nn;t.add(e);const o=mt(e),i=bt(t,n);function a(l,u,h){const{seconds:f,glance:r,blink:s,pulse:v}=h,{narrow:m,t:c}=l,{anchor:d,source:y,look:p}=o(l,u,h);return i.draw({lookX:-.43+.95*p-.64*l.magic+.52*r*l.magic,lookY:.69-.8*p-.27*m*l.magic-.24*r*l.magic,blink:s,surprise:p*(1-l.magic)*.3,smile:.33+.67*p},c*9+f),n.uLight.value.set(-.46,.63,.89).normalize(),n.uEdge.value.set(1,.71,.45),n.uGlow.value=l.magic*(.83+.17*v),n.uNight.value=.46,t.updateMatrixWorld(!0),{anchor:d,source:y}}return{pivot:t,pose:a}}function St(e,n){const t=new en(1,1,{samples:2}),o=new Je(-1,1,1,-1,0,2),i={source:{value:t.texture},view:{value:n},focus:{value:0}},a=new le(new ze(2,2),new ce({uniforms:i,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 screen;
      void main() {
        screen = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,fragmentShader:`
      uniform sampler2D source;
      uniform float focus;
      uniform vec2 view;
      varying vec2 screen;
      void main() {
        vec2 scale = .028 * (1. - focus) * view.y / view;
        vec4 color = texture2D(source, screen);
        for (int i = 1; i <= 24; ++i) {
          float a = float(i) * 2.399963;
          vec2 disk = vec2(cos(a), sin(a)) * sqrt(float(i) / 24.);
          color += texture2D(source, screen + disk * scale);
        }
        color /= 25.;
        color.rgb += vec3(.31, .17, .04) * color.a * (1. - focus);
        gl_FragColor = color * focus;
      }
    `}));function l(f,r){const s=e.getRenderTarget();e.setRenderTarget(t);try{return e.compileAsync(f,r)}finally{e.setRenderTarget(s)}}async function u(f,r){await Promise.all([l(f,r),e.compileAsync(a,o)]),await e.compileAsync(f,r)}function h(f,r,s){if(s===1){e.render(f,r);return}t.setSize(n.x,n.y),e.setRenderTarget(t),e.clear(),e.render(f,r),e.setRenderTarget(null),i.focus.value=s,e.render(a,o)}return{render:h,prepare:u}}const Mt=""+new URL("content-9WyHtMUI.webp",import.meta.url).href,Ct=Y()?new URL("content-lite-o1Pep6Nq.webp",import.meta.url).href:Mt,Rt=""+new URL("cover-4qqtdJ9v.webp",import.meta.url).href,zt=Y()?new URL("cover-lite-DTu4mnsw.webp",import.meta.url).href:Rt,Fe=Math.PI*2;function V(e){const n=Math.sin(e*79.482)*5794.31;return n-Math.floor(n)}function fe(e,n,t,o){e.beginPath(),e.moveTo(n,t-o),e.quadraticCurveTo(n+o*.06,t-o*.08,n+o*.79,t),e.quadraticCurveTo(n+o*.06,t+o*.08,n,t+o),e.quadraticCurveTo(n-o*.06,t+o*.08,n-o*.79,t),e.quadraticCurveTo(n-o*.06,t-o*.08,n,t-o),e.fill()}function we(e,n,t,o,i){const a=e.createRadialGradient(n,t,0,n,t,o);a.addColorStop(0,i),a.addColorStop(1,"transparent"),e.fillStyle=a,e.fillRect(n-o,t-o,o*2,o*2)}function ne(e,n,t,o,i=1){e.beginPath(),e.ellipse(0,0,n,t,o,0,Fe*i),e.stroke()}function ln(e,n,t,o=1){e.save(),e.rotate(t),ne(e,n,n,0,o),ne(e,n*.95,n*.95,0,o),e.setLineDash([1,5]),ne(e,n*1.1,n*1.1,0,o),e.setLineDash([]);const i=120;for(let a=0;a<i*o;a++){e.rotate(Fe/i);const l=a%10===9;e.fillRect(-.45,-n,.9,n*(l?.05:.017)),l&&fe(e,0,-n*1.1,n*.052)}e.restore()}function Pt(e,n,t,o){const a=o%8/1.35;if(a>=1)return;const l=Math.floor(o/8),u=Math.min(n,t);e.save(),e.translate(n*(.46+.58*V(l+17))-u*a*.72,t*(.04+.27*a)),e.rotate(-.36),e.globalAlpha=.83*Math.sin(Math.PI*a);const h=e.createLinearGradient(0,0,u*.23,0);h.addColorStop(0,"#fff8db"),h.addColorStop(1,"#85bbff00"),e.fillStyle=h,e.fillRect(0,-.7,u*.23,1.4),fe(e,0,0,4),we(e,0,0,18,"#ffe8c394"),e.restore()}function Lt(e,n){return(t,o,i,a)=>{n.clearRect(0,0,o,i);const l=Math.min(i,o*1.24),u=1.27-.09*t.pull-t.t*.14,h=1.38*Math.sin(.21*a),f=(1-t.t)*6+.78*Math.sin(.32*a);e.style.transform=`scale(${-u}, ${u}) translate(${h}%, ${f}%)`;const r=n.createLinearGradient(0,0,0,i);r.addColorStop(0,"#10082f60"),r.addColorStop(.6,"#39356b25"),r.addColorStop(1,"#26164072"),n.fillStyle=r,n.fillRect(0,0,o,i),n.save(),n.translate(o*.5,i*.51);const s=l*(.59+.2*(1-t.pull)-.135*t.reveal);n.lineWidth=.8,n.strokeStyle="#ffdf9870",n.fillStyle="#ffdf98c0",n.globalAlpha=(.86-t.reveal*.53)*(1-t.magic*.74);const v=-.34+.1*t.t+.064*Math.sin(a*.24);ln(n,s,t.t*.84+a*.032),ne(n,s*1.52,s*.58,v),ne(n,s*1.54,s*.59,v),n.restore(),Pt(n,o,i,a);for(let m=1;m<=215;m++){const c=V(m*11),d=a*(.002+.008*c),y=(V(m)+t.t*c*.079+.48*d)%1*o,p=V(m+456)-t.t*(.09+.28*c)-d,b=(p-Math.floor(p))*i,k=.67+.33*Math.sin(m+t.t*36+a*(1.33+1.6*c)),M=(.35+c*c*1.55)*k;n.fillStyle=m%2?"#ffedc9":"#eef5ff",m%11===0?(fe(n,y,b,3+4*M),we(n,y,b,16*M,"#ffae534a")):(n.beginPath(),n.arc(y,b,M,0,Fe),n.fill())}}}function It(){const e=document.createElement("canvas"),n=96,t=54,o=12,i=o,a=o+1;e.width=n*a,e.height=n;const l=e.getContext("2d");l.shadowColor="#ffbc55",l.shadowBlur=t*.24,l.fillStyle="#fff2c9";for(let f=0;f<a;f++){const r=f===i?.54:.046+.17*f/(o-1);fe(l,(f+.5)*n,n/2,t*r)}const u=Array.from({length:122},(f,r)=>({tile:Math.round(V(r*5)**4*(o-1)),speed:.24+.17*V(r+84),offset:V(r),width:1+V(r+325)*3.5}));function h(f,r,s,v,m=i){const c=v*n/t;f.drawImage(e,n*m,0,n,n,r-c/2,s-c/2,c,c)}return{stamp:h,motes:u}}function _t(e,n,t,o){const{stamp:i,motes:a}=It();return(l,u,h,f,r)=>{const{seconds:s,pulse:v,breeze:m}=f,{magic:c,narrow:d,lettering:y}=l;if(r&&(n.hidden=y===0,n.inert=y<.3),(r||c)&&e.clearRect(0,0,u,h),!c)return;const p=Math.min(h*re(.046,.042,d),u*re(.032,.075,d)),b=t.x*u,k=t.y*h,M=re(o.x,.51,d)*u,S=d?h*.162:o.y*h-p*4.7;r&&y>0&&(n.style.fontSize=p+"px",n.style.opacity=String(y),n.style.transform=`translate3d(${M}px, ${S}px, 0) translate(-50%, -50%) scale(${.86+.14*y})`,n.style.filter=y===1?"none":`blur(${.22*(1-y)}em)`),e.save(),e.globalAlpha=c,we(e,b,k,p*(1.9+.26*v),"#ff973ba8");const g=p*(2.4+.5*c+.045*v);e.translate(M,S),we(e,0,0,g*1.45,"#cc683a66"),e.strokeStyle="#ffdf95a8",e.fillStyle="#ffe3a9",e.lineWidth=Math.max(.68,p*.022),e.save(),e.beginPath(),e.rect(-g*2,-g*2,g*4,g*2-p*.87),e.rect(-g*2,p*.87,g*4,g*2),e.clip(),ln(e,g,-c*1.6-.17*s,c);for(const w of[-1,1]){const C=w*(.47+.09*Math.sin(s*.85));ne(e,g*1.34,g*.51,C,c),e.save(),e.rotate(C);const L=s*1.1+w*1.6;e.fillStyle="#fffbd3",fe(e,g*1.34*Math.cos(L),g*.51*Math.sin(L),p*.25*c),e.restore()}e.restore();for(const w of[-1,1]){i(e,w*p*4.46*c,0,p*.63);const C=p*7.7*c,L=w*p*.86;e.fillStyle="#ffbc5533",e.fillRect(-C/2,L-1,C,3),e.fillStyle="#fff2c9",e.fillRect(-C/2,L,C,1)}i(e,0,-1.72*p,p*(1+.22*v));for(let w=0;w<a.length;w++){const C=a[w],L=C.speed*(1-.42*d),P=(C.offset+c*.73+s*L)%1,j=15*P+w*9+3*c,$=p*P**(1+d*2)*C.width,E=p*(.32*Math.sin(10*P+s*1.7)+.23*m)*Math.sin(Math.PI*P),Z=(b-M)*(1-P**(1+3*d))+Math.cos(j)*$+E,te=(k-S)*(1-P)+Math.sin(j)*$*.61;if(Math.abs(te)>p*.78||Math.abs(Z)>p*4){const B=Q(0,.09,P)*(1-Q(.85,1,P));e.globalAlpha=c*B*(.72+.28*Math.sin(6*s+w)),i(e,Z,te,p,C.tile)}}e.restore()}}const Tt="#drawing{height:100dvh}#drawing canvas,#sky,#white{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;pointer-events:none}#viewport{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden;isolation:isolate;background:#09123e;-webkit-user-select:none;user-select:none}#sky{background:center / cover;transform:scaleX(-1);will-change:transform}#light{mix-blend-mode:screen}#white{background:#fff}#scroll:not([hidden]){position:absolute;bottom:max(5%,env(safe-area-inset-bottom));left:50%;transform:translate(-50%);display:grid;justify-items:center;gap:10px;color:#a68147;font:11px Cinzel,serif;letter-spacing:.34em;padding-left:.34em}#scroll svg{margin-left:-.34em}#contact{position:absolute;top:0;left:0;transform:translate(-50%,-50%);font:1em/1.5 Cinzel,Georgia,serif;color:#fffce7;text-shadow:0 0 .15em #ffca76,0 0 .6em #ff9e52,0 0 1.2em #ffa137;white-space:nowrap;text-decoration:none;text-align:center;padding:.45em .15em;letter-spacing:.115em;pointer-events:auto}#contact span{padding-left:.115em}#contact:hover,#contact:focus-visible{color:#fff;text-shadow:0 0 .25em #fff,0 0 .6em #ffbb50,0 0 1.2em #ffb92f}#contact:focus-visible{outline:1px solid #ffdf99;outline-offset:.1em}#error{position:absolute;top:45%;width:100%;color:#493847;background:#fffcf6;padding-block:1em;text-align:center;pointer-events:auto}@media(prefers-reduced-motion:no-preference){#scroll svg:first-child{animation:glimmer 3.6s ease-in-out infinite alternate}#scroll svg:last-child{animation:beckon 1.8s ease-in-out infinite alternate}}@keyframes glimmer{to{transform:rotate(45deg) scale(.88);opacity:.62}}@keyframes beckon{to{transform:translateY(5px)}}.enlarge{position:absolute;translate:-50% -50%;cursor:zoom-in;background:transparent;border:0}.enlarge:focus-visible{outline:2px solid #ac793d}#original{padding:0;margin:0;max-width:none;max-height:none;width:100vw;height:100dvh;border:none;background:#060923eb;color:#fff7df;overscroll-behavior:contain}#original::backdrop{background:transparent}#original figure{height:calc(100% - 66px - env(safe-area-inset-bottom));margin:0;overflow:auto;display:grid;overscroll-behavior:contain}#original img{width:auto;max-width:100vw;height:auto;max-height:calc(100dvh - 66px - env(safe-area-inset-bottom));margin:auto;cursor:zoom-in}#original img.zoom{max-height:none;max-width:none;cursor:zoom-out}#original nav{display:flex;justify-content:center;align-items:center;gap:18px;height:66px;font:14px Cinzel,serif}#original button{border:none;background:none;color:inherit;cursor:pointer;font:24px Georgia,serif;width:44px;height:44px}",At=`<main id="drawing" aria-label="尼古拉斯手记，向下滚动翻页，向上滚动倒放">
  <div id="viewport">
    <div id="sky"></div>
    <canvas id="stars" aria-hidden="true"></canvas>
    <canvas id="stage" aria-label="手绘画册与绮罗罗"></canvas>
    <canvas id="light" aria-hidden="true"></canvas>
    <a
      id="contact"
      href="mailto:3497049745@qq.com"
      title="3497049745@qq.com"
      aria-label="Contact me · 3497049745@qq.com"
      hidden
    >
      <span>CONTACT ME</span>
    </a>
    <div id="white"></div>
    <div id="scroll" aria-hidden="true">
      <svg width="46" height="46" viewBox="-23 -23 46 46" fill="none" stroke="currentColor">
        <circle r="15" stroke-width=".6" stroke-dasharray="17 6.56" transform="rotate(12)" />
        <path d="M0-22V-13M0 13V22M-21 0H-12M12 0H21" stroke-width=".7" />
        <path d="M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12" fill="currentColor" />
      </svg>
      <span>SCROLL</span>
      <svg width="14" height="9" viewBox="0 0 14 9" fill="none" stroke="currentColor">
        <path d="M1 1l6 6 6-6" />
      </svg>
    </div>
    <button class="enlarge" hidden></button>
    <button class="enlarge" hidden></button>
    <dialog id="original" aria-label="查看原画">
      <figure><img alt="" /></figure>
      <nav>
        <button id="back" aria-label="上一张">←</button>
        <output></output>
        <button id="forward" aria-label="下一张">→</button>
        <button id="close" aria-label="关闭原画" autofocus>×</button>
      </nav>
    </dialog>
  </div>
</main>
`,Et=Object.assign({"../../public/maze/1.jpg":Tn,"../../public/maze/2.jpg":En,"../../public/maze/3.jpg":Fn,"../../public/maze/4.jpg":Un,"../../public/maze/5.jpg":Gn,"../../public/maze/6.jpg":Wn});async function Qt(){const{root:e}=In("book",At,Tt),n=Vn(e),t=e.querySelector("#sky");t.style.backgroundImage='url("'+Ln+'")';const o=e.querySelector("#stage");if(!o.getContext("webgl2",{alpha:!0,antialias:!0}))return(await cn(async()=>{const{paper:_}=await import("./paper-hE4h0NxL.js");return{paper:_}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url)).paper(e,n.locate);const i=e.querySelector("#scroll"),a=e.querySelector("#white"),l=e.querySelector("#contact"),u=e.querySelector("#stars").getContext("2d"),h=e.querySelector("#light").getContext("2d"),f=Lt(t,u),r=new hn({canvas:o,alpha:!0,antialias:!0});r.setClearColor(0,0),r.autoClear=!1;const s=new Pn(36,1,.015,8),v=new ve,m=St(r,v),c=new ve,d=new ve,y=_t(h,l,c,d),p=wt(v,c),b=new nn;let k=!1,M=Promise.resolve();const S=J.slice(1).map(_=>Et["../../public/"+_]),g=await xn({opening:Ct,cover:zt,maze:S},te,()=>k),w=tt(g,p.projection);b.add(w.root),await r.compileAsync(b,s);const C=.5/Math.tan(s.fov*Math.PI/360);let L=-1,P=0,j=0;const $=27e5,E=Ce(B());function Z({book:_,time:I,reduced:A,resized:q}){const D=o.clientWidth,H=o.clientHeight;if(!D||!H)return;const ue=q||_!==L;if(L=_,D!==P||H!==j){P=D,j=H;const O=Math.min(Math.max(devicePixelRatio,1.5),2,Math.sqrt($/(D*H)));r.setPixelRatio(O),r.setSize(D,H,!1),r.getDrawingBufferSize(v);for(const X of[u,h])X.canvas.width=v.x,X.canvas.height=v.y,X.setTransform(O,0,0,O,0,0);s.aspect=D/H,s.updateProjectionMatrix()}const T=je(_,s.aspect);ue&&(a.style.opacity=String(T.white),i.style.opacity=String((1-T.white)*Math.max(0,1-_*12)));const de=Ge(A?0:I);if(f(T,D,H,de.seconds),!ue&&!T.actor)return;const be=w.pose(T,de);if(s.position.set(re(be.x,.043+.12*T.gesture*(1-T.narrow),T.reveal),re(be.y,1.293+.166*T.narrow,T.reveal),be.z+T.height*C),s.updateMatrixWorld(),r.clear(),T.actor>0){const O=E(),{source:X,anchor:ke}=O.pose(T,w.root,de);X.project(s),ke.project(s),c.set(.5+.5*X.x,.5-.5*X.y),d.set(.5+.5*ke.x,.5-.5*ke.y),p.cast(r,O.pivot),r.setRenderTarget(null),m.render(O.pivot,s,T.actor)}r.render(b,s),ue&&n.project(T,w.root,s),y(T,D,H,de,ue)}async function te(_){r.initTexture(_),await qe()}async function B(){const _=await fn();if(k)return;const I=kt(_,p.lights);if(M=m.prepare(I.pivot,s),await M,!k&&!P){r.setSize(144,90,!1),r.getDrawingBufferSize(v);const A=je(.71,v.x/v.y),q=Ge(0);w.pose(A,q),I.pose(A,w.root,q),s.position.set(0,1.2,2),p.cast(r,I.pivot),r.setRenderTarget(null);for(const D of[A.actor,1]){if(await qe(),k||P)return I;m.render(I.pivot,s,D)}r.render(b,s)}return I}function K(){r.dispose(),r.forceContextLoss()}return{draw:Z,ready(_){const I=pn(_,Ue.book,Ue.contact);return un.every(([q],D)=>I<=q||g.spreads[D]())&&(I<=dn||!!g.coverReady()&&!!E())},dispose(){k=!0,M.then(K,K)}}}export{Qt as start};
