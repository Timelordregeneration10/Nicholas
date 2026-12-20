const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./paper-X19asKRo.js","./stills-BGP6TUOe.js","./index-CkSDpXKD.js","./three-renderer-DZ3uzyXu.js","./three-core--PMpluNW.js","./index-B5VGLElD.css"])))=>i.map(i=>d[i]);
import{al as _,am as te,_ as nn,G as tn,an as Ae}from"./index-CkSDpXKD.js";import{W as on}from"./three-renderer-DZ3uzyXu.js";import{m as an}from"./kilala-BD0_mjTe.js";import{cT as ze,e as R,cx as be,an as ae,av as ke,ak as ie,D as me,S as rn,cN as sn,cU as ln,bK as We,bC as cn,cs as Me,cq as xe,cz as fn,ch as D,M as Ve,cB as Be,bE as ue,bJ as He,n as un,ab as dn,a3 as hn,a as $e,ah as pn,cS as Ye,h as de,V as mn,B as vn,q as gn,P as wn}from"./three-core--PMpluNW.js";import{m as yn}from"./layer-YptXzjBg.js";import{n as le}from"./prewarm-Dtrvur1h.js";const K=["content.jpg","maze/1.jpg","maze/2.jpg","maze/3.jpg","maze/4.jpg","maze/5.jpg","maze/6.jpg"],G=1100,W=1540,O="#ac793d",Oe="#2a3049";function U(e,n,t,o){e.save(),e.translate(n,t),e.scale(o,o),e.fill(new Path2D("M0-1 Q.06-.08 .74 0 Q.06 .08 0 1 Q-.06 .08-.74 0 Q-.06-.08 0-1")),e.restore()}function we(e,n){e.beginPath(),e.arc(0,0,n,0,Math.PI*2),e.stroke()}function bn(e,n){e.save(),e.scale(n,n),e.strokeStyle=e.fillStyle=O,e.lineWidth=2,we(e,150),we(e,168),e.setLineDash([2,7]),we(e,202),e.setLineDash([]);for(let t=0;t<72;t++)e.rotate(Math.PI/36),e.fillRect(-1,-168,2,t%6?6:17),t%18===0&&U(e,0,-202,29);e.rotate(-.45),e.beginPath(),e.ellipse(0,0,265,65,0,0,Math.PI*2),e.stroke(),e.rotate(.45),U(e,-215,63,20),U(e,98,36,23),U(e,-86,-52,28),U(e,-44,-85,13),e.fillStyle=Oe,e.fill(new Path2D(`M-105 127 Q15 -36 173 -213 Q66 -177 23 -93 L25 -62
    L16 -81 Q-18 -44 -26 2 L-17 -5 Q-48 25 -57 60 Z`)),e.fillStyle=O,e.fill(new Path2D(`M-62 81 Q34 -51 175 -207 Q167 -143 124 -88 L80 -66
    L110 -69 Q85 -34 50 -15 L28 -12 L37 -7 Z`)),e.restore()}function Se(e,n,t,o,i,a=!1){e.save(),e.fillStyle=Oe,e.textAlign="center",e.font=a?`italic ${o}px Georgia, serif`:`${o}px Cinzel, serif`,e.letterSpacing=i+"px",e.fillText(n,G/2+i/2,t),e.restore()}function kn(e,n){e.save(),e.strokeStyle=O,e.lineWidth=2,e.strokeRect(63,67,G-126,W-134),e.strokeRect(74,78,G-148,W-156);for(const t of[74,G-74])for(const o of[78,W-78])e.fillStyle=O,U(e,t,o,45);e.translate(G/2,538),bn(e,1),e.restore(),Se(e,"Sketchbook",962,146,0,!0),Se(e,"NICHOLAS",1075,32,13),e.fillStyle=O,U(e,G/2,1274,32);for(const t of[317,593])e.fillRect(t,1273,190,2)}function Mn(e,n){e.fillStyle=O,U(e,476,1468,10),U(e,624,1468,10),Se(e,String(n).padStart(2,"0"),1480,32,3)}function Sn(e,n,t=1,o=.5,i=.5,a=65,c=74,f=G-130,u=W-202){const s=Math.min(n.width/f,n.height/u)/t,r=s*f,l=s*u,w=Math.max(0,Math.min(n.width-r,n.width*o-r/2)),p=Math.max(0,Math.min(n.height-l,n.height*i-l/2));e.drawImage(n,w,p,r,l,a,c,f,u),e.strokeStyle="#99774e75",e.lineWidth=1.5,e.strokeRect(a-5,c-5,f+10,u+10)}function ye(e,n=1){const t=document.createElement("canvas");t.width=G*n,t.height=W*n;const o=t.getContext("2d");if(!o)throw new Error("无法创建纸张纹理");o.scale(n,n),o.imageSmoothingQuality="high",o.fillStyle="#fff9eb",o.fillRect(0,0,G,W),e(o);const i=new ze(t);return i.anisotropy=4,i}async function Cn(e){const n=new Map;function t(u){const s=n.get(u);if(s)return s;const r=new Image;r.src="./"+u;const l=r.decode().then(()=>r);return n.set(u,l),l}const[o,i]=await Promise.all([Promise.all(K.map(t)),t("cover.jpg")]);await document.fonts.load("32px Cinzel");function a(u,s){return ye(r=>{const l=Math.min((G-130)/u.width,(W-202)/u.height),w=u.width*l,p=u.height*l;Sn(r,u,1,.5,.5,(G-w)/2,(W-54-p)/2,w,p),Mn(r,s)},s===1?2:1)}const c=[ye(u=>kn(u))];await e(c[0]);for(const[u,s]of o.entries()){const r=a(s,u+1);c.push(r),await e(r)}const f=ye(u=>{u.drawImage(i,0,0,G,W)});return await e(f),{faces:c,jacket:f}}function Pn(e){const n=e.querySelector("#original"),t=n.querySelector("img"),o=n.querySelector("output");let i=0;function a(l){i=(l+K.length)%K.length,t.src="./"+K[i],t.alt=i?"迷宫手绘 "+i:"开篇手绘",t.classList.remove("zoom"),o.textContent=i+1+" / "+K.length}function c(l){a(l),n.showModal(),document.documentElement.classList.add("reading")}t.onclick=()=>t.classList.toggle("zoom"),n.onclose=()=>document.documentElement.classList.remove("reading"),n.onclick=l=>{l.target===n&&n.close()},n.onkeydown=l=>{(l.key==="ArrowLeft"||l.key==="ArrowRight")&&(l.preventDefault(),a(i+(l.key==="ArrowLeft"?-1:1)))},n.querySelector("#back").onclick=()=>a(i-1),n.querySelector("#forward").onclick=()=>a(i+1),n.querySelector("#close").onclick=()=>n.close();const f=Array.from(e.querySelectorAll(".enlarge")),u=new R;function s(l,w){const p=l.pages.filter(m=>m===1).length,d=l.pages.some(m=>m>0&&m<1);f.forEach((m,y)=>{const h=p*2+y-1;m.hidden=h<0||l.pull<.8||d||l.close>0,!m.hidden&&(m.ariaLabel="查看原画 "+(h+1),m.onclick=()=>c(h),w(m,y))})}function r(l,w,p){s(l,(d,m)=>{u.set(m?.107:-.107,0,.006),w.localToWorld(u).project(p),d.style.left=50*(1+u.x)+"%",d.style.top=50*(1-u.y)+"%",d.style.width=18/l.height+"dvh",d.style.height=26/l.height+"dvh",d.style.rotate=-l.roll+"rad"})}return{locate:s,project:r}}const Rn=[2.6,7.4,11.2,11.56,16.8];function Ee(e){const n=e%19;let t=0;for(const u of Rn){const s=n-u;if(s>=0&&s<.22){t=_(0,.075,s)*(1-_(.093,.22,s));break}}const o=Math.sin(1.52*e+.16*Math.sin(.8*e)),i=.65*Math.sin(2.3*e)+.35*Math.sin(3.91*e),a=Math.sin(.93*e),c=_(4,4.57,n)*(1-_(5.5,6.12,n)),f=Math.sin(2.72*e);return{seconds:e,breath:o,breeze:i,sway:a,glance:c,blink:t,pulse:f}}function In(e,n,t){e.position.set(n.spineX,n.spineY,.287-.062*n.reveal),e.rotation.set(n.pitch,n.yaw,n.roll,"YXZ");const o=e.localToWorld(new R(n.targetX,n.targetY,.006));return e.position.y+=.004*n.actor*t.breath,e.rotation.z+=.009*n.actor*t.sway,o}const Ln=`uniform sampler2D drawing;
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
`,zn=`uniform float angle;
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
`,Tn=`uniform sampler2D recto;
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
`,Xe=.316,J=.224,An=.3,Ze=2171712,ee=15118945;function q(e,n,t,o,i,a,c,f,u=null){const s=new ae(new cn(n,t,o),new We({color:f,map:u}));return s.position.set(i,a,c),e.add(s),s}function En(){const e=document.createElement("canvas");e.width=64,e.height=256;const n=e.getContext("2d");for(let o=0;o<e.height;o++){const i=75+10*Math.sin(o*.84)+6*Math.cos(o*1.65);n.fillStyle=`hsl(37 53% ${i}%)`,n.fillRect(0,o,64,1)}const t=new ze(e);return t.colorSpace=rn,t}function Fe(e,n){const t=new be,o=J/2;q(t,J,Xe,.005,o,0,e*.0165,Ze),q(t,.217,.305,.007,.1085,0,e*.0105,16245951),q(t,.305,.007,3e-4,.217,0,e*.0105,16777215,n).rotation.set(0,Math.PI/2,Math.PI/2);for(const a of[-1,1])q(t,.217,3e-4,.007,.1085,a*.1525,e*.0105,15452041),q(t,.0182,.0032,.0056,J-.0089,a*.1565,e*.0165,ee),q(t,.0032,.0182,.0056,J-.0015,a*.1489,e*.0165,ee),q(t,.212,72e-5,.0051,o,a*.152,e*.0165,ee),q(t,72e-5,.304,.0051,o+a*.106,0,e*.0165,ee);return t}function Fn(){const e=new sn;e.moveTo(-.007,0),e.lineTo(.007,0),e.lineTo(.007,-.06),e.lineTo(0,-.053),e.lineTo(-.007,-.06);const n=new ae(new ln(e),new We({color:11941191,side:me}));return n.position.set(.169,-.133,-.012),n}function Dn({faces:e,jacket:n},t){const o=new be,i=En(),a=Fe(1,i),c={value:0},f=new ae(new ke(.202,.294),new ie({uniforms:{drawing:{value:n},closure:c,...t},vertexShader:`
      uniform mat4 uLightMatrix;
      varying vec4 vShadow;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vShadow = uLightMatrix * modelMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:Ln}));f.position.set(J/2+.001,0,.0192),a.add(f);const u=Fe(-1,i),s=Fn();o.add(a,u,s);const r=new be;q(r,.008,Xe,.038,-.002,0,0,Ze);for(const m of[-.138,-.126,.126,.138])q(r,.0084,.003,.0384,-.002,m,0,ee);o.add(r);const l=new ke(.214,An,60,12),w=e.length/2,p=Array.from({length:w+1},(m,y)=>{const h={recto:{value:e[Math.max(0,y*2-1)]},verso:{value:e[Math.min(y*2,e.length-1)]},angle:{value:0},bend:{value:0},arch:{value:0},layer:{value:.006-.012*y/w},shade:{value:0},sweep:{value:0},close:{value:0}},b=new ie({vertexShader:zn,fragmentShader:Tn,uniforms:h,side:me}),k=new ae(l,b);return k.frustumCulled=!1,o.add(k),h});function d(m,y){f.visible=m.actor>0,c.value=m.close;const h=1-m.close;a.rotation.y=-Math.PI*h,r.rotation.y=-Math.PI*h/2,r.scale.z=Math.max(.05,m.close),r.position.z=-.009*h,s.rotation.z=.075*Math.sin(m.t*22)-m.roll;const b=[1,...m.pages,0];return p.forEach((k,C)=>{const M=b[C],v=Math.sin(Math.PI*M);k.angle.value=Math.PI*M*h-Math.sin(m.close*Math.PI)*M*(C/w)*.12,k.arch.value=(1-M*2)*h,k.bend.value=v*.78;const g=M>.5?1-b[C+1]:b[C-1];k.sweep.value=Math.cos(g*Math.PI)+.42*Math.sin(g*Math.PI),k.shade.value=.38*(1-_(.14,.78,g)),k.close.value=M>.5?0:m.close}),In(o,m,y)}return{root:o,pose:d}}const Gn="#ffede6",De="#512638",Qn=2*Math.PI,ne=256,Ce=ne/2,Ke=44,Pe=149,Ge=6,jn=1.1,qn=768,V=64;function _n(e){const n=Ce+e.lookX*Ge,t=Ke-jn;return{left:n-t,right:n+t,y:Pe+e.lookY*Ge-.65,width:1-.09*e.surprise,height:1-.05*e.surprise,shade:Pe+21*e.blink-4*e.surprise+e.smile}}function P(e,n,t,o,i,a,c=0){e.fillStyle=a,e.beginPath(),e.ellipse(n,t,o,i,c,0,Qn),e.fill()}function oe(e,n,t){e.fillStyle=t,e.fill(new Path2D(n))}function Re(e,n,t,o){e.strokeStyle=t,e.lineWidth=o,e.stroke(new Path2D(n))}function Ie(e,n,t,o){const i=e.createLinearGradient(0,n,0,t);for(const[a,c]of o)i.addColorStop(a,c);return i}function Nn(e){e.save(),e.scale(.84,1);const n=Ie(e,-23,25,[[0,"#181431"],[.18,"#292046"],[.43,"#1f5182"],[.68,"#009fbd"],[.9,"#5ef4ea"],[1,"#c2fff4"]]);P(e,0,0,20.2,25.7,"#281e3c"),P(e,0,0,18.6,24.1,n),e.save(),e.clip(new Path2D("M-18 2Q0 14 18 2C15 31 -15 31 -18 2"));const t=e.createRadialGradient(0,17,1,0,17,16);t.addColorStop(0,"#95fffebb"),t.addColorStop(1,"#40cdff00"),P(e,0,17,18,16,t);for(let i=-17;i<=17;i++){const a=i*.085,c=1.05+Math.sin(i*37)**2*2.6,f=16.3+.87*Math.cos(i*21);P(e,Math.sin(a)*(f-1),Math.cos(a)*(f+3),.24+c/8,c,i%3?"#e1fff96c":"#0663b86b",-a)}e.restore();const o=Ie(e,-20,17,[[0,"#18132c"],[.54,"#142348"],[1,"#154778"]]);P(e,0,-2,11.35,17.35,"#144d7e"),P(e,0,-2.1,10.1,16.3,o),P(e,0,-.8,5.4,8.5,"#13183392"),P(e,0,14,5.7,1.3,"#a5fffcad",-.14),oe(e,"M-18-5Q-10-11 0-10T18-6Q16-16 12-19Q5-22-5-22Q-14-17-18-5","#c9689e2d"),oe(e,"M-13 4Q-9.5 15 3 17Q-12 17-16 7Z","#8dffecac"),P(e,9.3,-8.8,5.7,7.5,"#fffcf3",.46),P(e,3.2,-14.7,1.25,1.25,"#fff8fd"),P(e,-10.5,7.7,4.1,4.35,"#f2fcff"),P(e,11.3,9.8,1.75,1.85,"#fffdf4"),P(e,-3.2,10.2,.88,1,"#d5faff"),P(e,-13.3,-4.7,2.6,.95,"#7aefffaa",-.26),P(e,6,5,.69,.74,"#fffdf8"),e.restore()}function Qe(e,n,t,o,i){const a=1-i;return e*a**3+3*n*i*a*a+3*t*i*i*a+o*i**3}function Un(e,n){const{blink:t,smile:o,surprise:i}=n;e.save();const a=1-t,c=e.createRadialGradient(0,0,0,0,0,27);c.addColorStop(0,"#ff8e9091"),c.addColorStop(.57,"#ff8e9934"),c.addColorStop(1,"#ff9f9600"),e.save(),e.translate(11,27),e.scale(1.16,.55),P(e,0,0,27,27,c),e.restore();for(let b=0;b<3;b++){const k=9+4.7*b;Re(e,"M"+k+" 29l1.6 -3.7","#d46b705e",.68)}P(e,16,23,1.75,.68,"#fff8efa3",-.24);const f=4*i-o;e.save(),e.translate(0,-f),oe(e,"M-24-53Q-1-65 29-46Q-2-61-24-52Z","#855043"),e.translate(0,6*t),oe(e,"M-21-30 Q-13-39 3-38 Q-9-37-21-29Z","#965241"),e.restore();const u=(-13.4-.4*f)*a+7*t,s=.9*a+6.3*t,r=(15-13*o)*t,l=(-33-f)*a+r,w=(-34-f)*a+r,p=(22.8-o*2)*a+9*t,d="M-21 "+u+" C-11 "+l+" 20 "+w+" 22.8 "+s;if(a>.06){const b=new Path2D(d+" Q21.4 "+(17*a+s)+" 10 "+p+" Q-1 "+(p+1.3*a)+" -12 "+(p-2*a)+" Q-22 "+(p-a*6)+" -21 "+u+"Z");e.save(),e.clip(b),e.clearRect(-34,-38,68,72),e.restore(),Re(e,"M-9 "+(p-1)+"q8 1.9 19 -.1","#a55856",1.05*a)}const m=Ie(e,-26,9,[[0,"#41202e"],[.74,De],[1,"#8c4349"]]),y=2.2+4.8*a;oe(e,d+" L"+(22+.9*a)+" "+(s+9*a)+" C"+(20+8*a)+" "+(w-y)+" -11 "+(l-y)+" -21 "+(u-2.6*a)+"Z",m);function h(b,k,C,M){const v=Qe(-21,-11,20,22.8,b),g=Qe(u,l,w,s,b);e.save(),e.translate(v,g),e.scale(M,M),e.fillStyle=De,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(.61*k,.18*C+.4,k,C),e.quadraticCurveTo(.67*k,.45*C-1.7,-.35,-2.1),e.fill(),e.restore()}h(.985,7.8,-2.8,.66+.34*a),h(.94,10,-5.7,.46+.54*a),h(.833,7.7,-7.4,a),h(.74,4.2,-8.1,a),e.restore()}function Wn(e,n){e.save(),e.setTransform(e.canvas.width/ne,0,0,e.canvas.height/ne,0,0),e.fillStyle=Gn,e.fillRect(0,0,ne,ne),e.lineCap="round";for(const f of[-1,1])e.save(),e.translate(Ce+Ke*f,Pe),e.scale(f,1),Un(e,n),e.restore();e.translate(Ce,182),P(e,-.62,1.2,.78,1.16,"#9a504c",.32),P(e,.48,-.77,1.33,.64,"#fffdfa"),e.translate(0,24);const{surprise:t,smile:o}=n,i=1.6+7*o,a=6.8+6.2*o;t>.12?(P(e,0,0,3.4+2.4*t,.8+7.9*t,"#753044"),P(e,0,2*t,2+1.5*t,4.8*t,"#fb998d"),P(e,-.75,3.5*t,1.55,.58,"#ffccc091")):Re(e,`M${-a} ${-.26*i}Q0 ${.78*i} ${a} ${-.26*i}`,"#783840",1.4);const c=3+.29*i+6.2*t;P(e,.35,c,3.9,.72,"#e4948849"),P(e,1.5,c-.4,1.62,.48,"#fff9f6"),e.restore()}function xn(e){e.save(),e.scale(e.canvas.width/V,e.canvas.height/V),e.fillStyle="#fffcfa",e.fillRect(0,0,V,V),e.translate(V/2,V/2),Nn(e),e.restore()}const he=Math.PI/180,Le=8,ce=.057;function Vn(e){const n=new Map;e.updateMatrixWorld(!0),e.traverse(c=>{if(c instanceof Be){const f=c.parent.getWorldQuaternion(new D).invert();n.set(c.name,{joint:c,parentInverse:f,rest:c.getWorldQuaternion(new D)})}});const t=new ue(0,0,0,"ZXY"),o=new D;function i(c){const f=n.get(c);if(!f)throw new Error(`Rig is missing ${c}`);return f}function a(c,f,u,s){const{joint:r,rest:l,parentInverse:w}=i(c);o.setFromEuler(t.set(f*he,u*he,s*he)),r.quaternion.copy(w).multiply(o).multiply(l)}return{bone:i,rotate:a}}function je(e,n,t){const{bones:o,boneInverses:i}=n,a=o.findIndex(v=>v.name==="Elbow"+t),c=o.findIndex(v=>v.name==="Arm"+t),f=o.findIndex(v=>v.name==="Hand"+t);if(Math.min(a,c,f)<0)throw new Error("Missing arm joints for "+t);const s=["Bend",...Array.from({length:Le},(v,g)=>"Roll"+g)].map(v=>{const g=new Be;return g.name=v+t,o[a].add(g),i.push(i[a].clone()),g}),[r,...l]=s.map((v,g)=>o.length+g),w=l[l.length-1];o.push(...s);const{position:p,skinIndex:d,skinWeight:m}=e.geometry.attributes,y=o[a].getWorldPosition(new R).y,h=o[f].getWorldPosition(new R).y,b=y-h-.056,k=[c,r,a,...l],C=(b-ce)/Le,M=[-ce,0,ce,...l.map((v,g)=>ce+C*(g+1))];for(let v=0;v<p.count;v++){if(d.getX(v)!==a&&d.getY(v)!==a)continue;const g=y-p.getY(v);if(g>=b){d.setComponent(v,d.getX(v)===a?0:1,w);continue}const S=Math.max(1,M.findIndex(Q=>Q>=g)),L=M[S-1],z=Math.max(0,(g-L)/(M[S]-L));d.setXYZW(v,k[S-1],k[S],0,0),m.setXYZW(v,1-z,z,0,0)}return s}function qe(e,{bone:n},t){const o=n("Arm"+e),i=n("Elbow"+e),a=n("Hand"+e),c=n("Deltoid"+e),f=i.joint.getWorldPosition(new R).sub(o.joint.getWorldPosition(new R)),u=a.joint.getWorldPosition(new R).sub(i.joint.getWorldPosition(new R)),s=f.length(),r=u.length();f.normalize(),u.normalize();function l(p,d){p.joint.parent.getWorldQuaternion(p.joint.quaternion).invert(),p.joint.quaternion.multiply(d).multiply(p.rest)}function w(p,d){const m=o.joint.getWorldPosition(new R),y=p.clone().sub(m),h=Math.min(s+r-1e-4,y.length());y.normalize();const b=e==="R"?new R(-.8,-1,-.17):new R(.11,-1,-.16);b.projectOnPlane(y).normalize();const k=(h*h+s*s-r*r)/(2*h),C=Math.sqrt(Math.max(0,s*s-k*k)),M=b.multiplyScalar(C).addScaledVector(y,k),v=y.multiplyScalar(h).sub(M).normalize(),g=new D().setFromUnitVectors(f,M.normalize());l(o,g),l(c,new D().slerp(g,.5));const S=new D().setFromUnitVectors(u.clone().applyQuaternion(g),v).multiply(g),L=new D().setFromUnitVectors(u.clone().applyQuaternion(d),v).multiply(d);l(i,S);const z=i.joint.getWorldQuaternion(new D).invert();for(const[Q,x]of t.entries()){const E=Q===0?g.clone().slerp(S,.5):S.clone().slerp(L,Q/Le);x.quaternion.copy(z).multiply(E).multiply(i.rest)}t[0].position.copy(v).sub(M).multiplyScalar(.013).applyQuaternion(z),l(a,d)}return w}const Bn=[{spread:-8,base:39,tip:57.45,lift:2.4,reach:1.24},{spread:-.6,base:44,tip:54.17,lift:9.3,reach:1.34},{spread:0,base:46,tip:47.85,lift:15.7,reach:2.45},{spread:2,base:42,tip:42.8,lift:28.2,reach:5.25}];function Hn(e,n,t){const o=.52+n*.42;for(let i=0;i<4;i++){const a=24+i*3-23*o+2.7*n*Math.sin(2.2*t-i*.62);e("Finger"+i+"L",(i-1.5)*(1.8+o*2.3),0,-a),e("Tip"+i+"L",0,0,-(31+i*2-28*o))}e("ThumbL",-4-9*o,0,-6)}function $n(e){const n=Vn(e),{rotate:t}=n,o=e.getObjectsByProperty("isSkinnedMesh",!0).find(s=>s instanceof Me&&s.material instanceof xe&&s.material.name==="Skin");if(!(o instanceof Me))throw new Error("Missing body mesh");const i={bones:[...o.skeleton.bones],boneInverses:[...o.skeleton.boneInverses]},a=qe("R",n,je(o,i,"R")),c=qe("L",n,je(o,i,"L"));o.bind(new fn(i.bones,i.boneInverses),o.bindMatrix);const f=new D().setFromRotationMatrix(new Ve().makeBasis(new R(0,-1,0),new R(0,0,-1),new R(1,0,0)));function u(s,r,l){const{seconds:w,breath:p,breeze:d,sway:m,glance:y,pulse:h}=l,{gesture:b,narrow:k,t:C}=s,M=_(.759,.88,C),v=.58*Math.sin(C*25)+.72*d;t("Spine",-.58*p,-6+.85*m,2+.56*m),t("Chest",-.6*p,3,-1),t("ClavicleL",0,0,1.65*p),t("ClavicleR",0,0,-1.65*p),t("Head",17-19*M+.9*p,-10+19*M-4*s.magic+4*y,-5+10*M+1.35*m),t("Fringe",-2,1,2*v),t("Crown",-3+4*h,2,v*9),t("Nape",2.5*v,0,1.8*d);for(const[F,A]of["R","L"].entries()){const N=Math.sin(2.26*w-F*.72);t("Lock"+A,v*5,1.8*N,(F?1:-1)*(3+v*3)+1.9*N),t("Tuft"+A,0,0,v*4)}const g=Math.min(1.81,Math.PI*(1-s.close)),S=.56-.54*g,L=new D().setFromEuler(new ue(-Math.PI/2,S,-.195,"ZYX")),Q=new R(-.023,.017,.0135-.014*Math.sin(g)).sub(new R(-.001,-.071,.006).applyQuaternion(L));a(r.localToWorld(Q),r.quaternion.clone().multiply(L));for(const[F,A]of Bn.entries()){const N=A.base-(g+S)/he,I=A.tip+A.lift*Math.sin(g)+A.reach*g*g;t("Finger"+F+"R",A.spread,0,N),t("Tip"+F+"R",0,0,I)}t("ThumbR",-8,-4,45-1.85*Math.sin(3.25*g)+7.15*g**3);const x=new R(.427-.155*k,1.17+.046*k,.19+.042*k),E=new R(.21,.899,.154).lerp(x,b);E.y-=.052*Math.sin(b*Math.PI),E.z+=.076*Math.sin(b*Math.PI);const H=new D().setFromEuler(new ue(-.21-k*.18,.97-.47*k,.1,"YXZ")),j=new D().setFromEuler(new ue(-.4,.28,.07,"YXZ")).slerp(H.multiply(f),_(0,.92,b)),Z=new R(-.022,-.09,.006),ve=Z.clone().applyQuaternion(j).add(E);return E.y+=.005*p+b*.003*h,E.x+=.003*m,j.premultiply(new D().setFromAxisAngle(new R(0,0,1),.043*d*b)),c(E,j),Hn(t,b,w),Z.applyQuaternion(j).add(E),{anchor:ve,source:Z,look:M}}return u}const _e=`#include <common>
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
`,Ne=`uniform vec3 uColor;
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
`,fe=1024,Je=1,Yn=new Set(["Nail","Crease","Thread","Seam"]);function Ue(e){const n=document.createElement("canvas");n.width=n.height=e;const t=n.getContext("2d");if(!t)throw new Error("Cannot create the expression texture");const o=new ze(n);return o.flipY=!1,{texture:o,brush:t}}function On(){const e=Ue(qn),n=Ue(512);xn(n.brush),e.texture.premultiplyAlpha=!0;const t={uIris:{value:n.texture},uGaze:{value:new mn},uIrisSize:{value:new de},uTime:{value:0}};let o;function i(a,c){const{left:f,right:u,y:s,shade:r,width:l,height:w}=_n(a);t.uGaze.value.set(f,u,s,r),t.uIrisSize.value.set(V*l,V*w),t.uTime.value=c;const{blink:p,surprise:d,smile:m}=a;(!o||o.blink!==p||o.surprise!==d||o.smile!==m)&&(Wn(e.brush,a),e.texture.needsUpdate=!0,o=a)}return{texture:e.texture,uniforms:t,draw:i}}function Xn(e,n){const t=new He(-1,1,1,-1,.1,3.4);t.layers.set(Je);const o=new un(fe,fe);o.compareFunction=dn,o.minFilter=o.magFilter=hn;const i=new $e(fe,fe,{depthTexture:o}),a=new pn({side:me,colorWrite:!1}),c={uLight:{value:new R},uEdge:{value:new R},uNight:{value:0},uView:{value:e},uGuide:{value:n},uGlow:{value:0},uLightMatrix:{value:new Ve},uDepth:{value:i.depthTexture}};function f(s,r){t.position.set(0,1.17,0).addScaledVector(c.uLight.value,1.6),t.lookAt(0,1.17,0),t.updateMatrixWorld(),c.uLightMatrix.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setRenderTarget(i),s.clear(),r.overrideMaterial=a;try{s.render(r,t)}finally{r.overrideMaterial=null}}const u={uLightMatrix:c.uLightMatrix,uDepth:c.uDepth};return{lights:c,cast:f,projection:u}}function Zn(e){const{position:n,skinIndex:t,skinWeight:o}=e.geometry.attributes,i=e.skeleton.bones.map(a=>a.name==="ArmL"||a.name==="ArmR");for(let a=0;a<n.count;a++){let c=0;for(let f=0;f<t.itemSize;f++)i[t.getComponent(a,f)]&&(c+=o.getComponent(a,f));if(c>0){const f=n.getX(a),u=n.getY(a),s=.018*c*(1-_(1.13,1.21,u));n.setXY(a,f-Math.sign(f)*s*.15,u+s)}}}function Kn(e,n){const t=On();function o(r,l){return new ie({name:r+" outline",defines:{OUTLINE:1,[r]:1},uniforms:{uView:n.uView,uPen:{value:l}},side:vn,vertexShader:_e,fragmentShader:Ne})}const i=o("HAIR",.86),a=o("SKIN",1),c=o("FINGER",.58),f=o("CLOTH",1);function u(r){const l=r.name,w=r.userData.hairColor,p={[l.toUpperCase()]:1},d=r.color.clone();let m=f;typeof w=="string"?(d.set(w),p.HAIR=1,m=i):l==="Face"||l==="Skin"?m=a:l==="Finger"&&(m=c);const y=l==="Face"?t.texture:r.map;return y&&(y.colorSpace=gn),{surface:new ie({name:l,defines:p,uniforms:{...n,...l==="Face"?t.uniforms:{},uColor:{value:d.convertLinearToSRGB()},uPrint:{value:y}},side:me,vertexShader:_e,fragmentShader:Ne}),pen:m}}const s=[];e.traverse(r=>{r instanceof Me&&s.push(r)});for(const r of s){const l=r.material;if(!(l instanceof xe))throw new Error("Unexpected costume material");["Ink","Lapel","Gold"].includes(l.name)&&Zn(r);const{surface:w,pen:p}=u(l);if(r.material=w,r.frustumCulled=!1,r.geometry.boundingSphere&&(r.boundingSphere=r.geometry.boundingSphere.clone()),!Yn.has(l.name)){const d=r.clone(!1);d.material=p,d.renderOrder=1,r.parent.add(d),r.layers.enable(Je)}l.dispose()}return t}function Jn(e,n){const t=new Ye;t.add(e);const o=$n(e),i=Kn(t,n);function a(c,f,u){const{seconds:s,glance:r,blink:l,pulse:w}=u,{narrow:p,t:d}=c,{anchor:m,source:y,look:h}=o(c,f,u);return i.draw({lookX:-.43+.95*h-.64*c.magic+.52*r*c.magic,lookY:.69-.8*h-.27*p*c.magic-.24*r*c.magic,blink:l,surprise:h*(1-c.magic)*.3,smile:.33+.67*h},d*9+s),n.uLight.value.set(-.46,.63,.89).normalize(),n.uEdge.value.set(1,.71,.45),n.uGlow.value=c.magic*(.83+.17*w),n.uNight.value=.46,t.updateMatrixWorld(!0),{anchor:m,source:y}}return{pivot:t,pose:a}}function et(e,n){const t=new $e(1,1,{samples:2}),o=new He(-1,1,1,-1,0,2),i={source:{value:t.texture},view:{value:n},focus:{value:0}},a=new ae(new ke(2,2),new ie({uniforms:i,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
    `}));function c(s,r){const l=e.getRenderTarget();e.setRenderTarget(t);try{return e.compileAsync(s,r)}finally{e.setRenderTarget(l)}}async function f(s,r){await Promise.all([c(s,r),e.compileAsync(a,o)]),await e.compileAsync(s,r)}function u(s,r,l){if(l===1){e.render(s,r);return}t.setSize(n.x,n.y),e.setRenderTarget(t),e.clear(),e.render(s,r),e.setRenderTarget(null),i.focus.value=l,e.render(a,o)}return{render:u,prepare:f}}const Te=Math.PI*2;function B(e){const n=Math.sin(e*79.482)*5794.31;return n-Math.floor(n)}function re(e,n,t,o){e.beginPath(),e.moveTo(n,t-o),e.quadraticCurveTo(n+o*.06,t-o*.08,n+o*.79,t),e.quadraticCurveTo(n+o*.06,t+o*.08,n,t+o),e.quadraticCurveTo(n-o*.06,t+o*.08,n-o*.79,t),e.quadraticCurveTo(n-o*.06,t-o*.08,n,t-o),e.fill()}function pe(e,n,t,o,i){const a=e.createRadialGradient(n,t,0,n,t,o);a.addColorStop(0,i),a.addColorStop(1,"transparent"),e.fillStyle=a,e.fillRect(n-o,t-o,o*2,o*2)}function X(e,n,t,o,i=1){e.beginPath(),e.ellipse(0,0,n,t,o,0,Te*i),e.stroke()}function en(e,n,t,o=1){e.save(),e.rotate(t),X(e,n,n,0,o),X(e,n*.95,n*.95,0,o),e.setLineDash([1,5]),X(e,n*1.1,n*1.1,0,o),e.setLineDash([]);const i=120;for(let a=0;a<i*o;a++){e.rotate(Te/i);const c=a%10===9;e.fillRect(-.45,-n,.9,n*(c?.05:.017)),c&&re(e,0,-n*1.1,n*.052)}e.restore()}function nt(e,n,t,o){const a=o%8/1.35;if(a>=1)return;const c=Math.floor(o/8),f=Math.min(n,t);e.save(),e.translate(n*(.46+.58*B(c+17))-f*a*.72,t*(.04+.27*a)),e.rotate(-.36),e.globalAlpha=.83*Math.sin(Math.PI*a);const u=e.createLinearGradient(0,0,f*.23,0);u.addColorStop(0,"#fff8db"),u.addColorStop(1,"#85bbff00"),e.fillStyle=u,e.fillRect(0,-.7,f*.23,1.4),re(e,0,0,4),pe(e,0,0,18,"#ffe8c394"),e.restore()}function tt(e,n){return(t,o,i,a)=>{n.clearRect(0,0,o,i);const c=Math.min(i,o*1.24),f=1.27-.09*t.pull-t.t*.14,u=1.38*Math.sin(.21*a),s=(1-t.t)*6+.78*Math.sin(.32*a);e.style.transform=`scale(${-f}, ${f}) translate(${u}%, ${s}%)`;const r=n.createLinearGradient(0,0,0,i);r.addColorStop(0,"#10082f60"),r.addColorStop(.6,"#39356b25"),r.addColorStop(1,"#26164072"),n.fillStyle=r,n.fillRect(0,0,o,i),n.save(),n.translate(o*.5,i*.51);const l=c*(.59+.2*(1-t.pull)-.135*t.reveal);n.lineWidth=.8,n.strokeStyle="#ffdf9870",n.fillStyle="#ffdf98c0",n.globalAlpha=(.86-t.reveal*.53)*(1-t.magic*.74);const w=-.34+.1*t.t+.064*Math.sin(a*.24);en(n,l,t.t*.84+a*.032),X(n,l*1.52,l*.58,w),X(n,l*1.54,l*.59,w),n.restore(),nt(n,o,i,a);for(let p=1;p<=215;p++){const d=B(p*11),m=a*(.002+.008*d),y=(B(p)+t.t*d*.079+.48*m)%1*o,h=B(p+456)-t.t*(.09+.28*d)-m,b=(h-Math.floor(h))*i,k=.67+.33*Math.sin(p+t.t*36+a*(1.33+1.6*d)),C=(.35+d*d*1.55)*k;n.fillStyle=p%2?"#ffedc9":"#eef5ff",p%11===0?(re(n,y,b,3+4*C),pe(n,y,b,16*C,"#ffae534a")):(n.beginPath(),n.arc(y,b,C,0,Te),n.fill())}}}function ot(){const e=document.createElement("canvas"),n=96,t=54,o=12,i=o,a=o+1;e.width=n*a,e.height=n;const c=e.getContext("2d");c.shadowColor="#ffbc55",c.shadowBlur=t*.24,c.fillStyle="#fff2c9";for(let s=0;s<a;s++){const r=s===i?.54:.046+.17*s/(o-1);re(c,(s+.5)*n,n/2,t*r)}const f=Array.from({length:122},(s,r)=>({tile:Math.round(B(r*5)**4*(o-1)),speed:.24+.17*B(r+84),offset:B(r),width:1+B(r+325)*3.5}));function u(s,r,l,w,p=i){const d=w*n/t;s.drawImage(e,n*p,0,n,n,r-d/2,l-d/2,d,d)}return{stamp:u,motes:f}}function at(e,n,t,o){const{stamp:i,motes:a}=ot();return(c,f,u,s,r)=>{const{seconds:l,pulse:w,breeze:p}=s,{magic:d,narrow:m,lettering:y}=c;if(r&&(n.hidden=y===0,n.inert=y<.3),(r||d)&&e.clearRect(0,0,f,u),!d)return;const h=Math.min(u*te(.046,.042,m),f*te(.032,.075,m)),b=t.x*f,k=t.y*u,C=te(o.x,.51,m)*f,M=m?u*.162:o.y*u-h*4.7;r&&y>0&&(n.style.fontSize=h+"px",n.style.opacity=String(y),n.style.transform=`translate3d(${C}px, ${M}px, 0) translate(-50%, -50%) scale(${.86+.14*y})`,n.style.filter=y===1?"none":`blur(${.22*(1-y)}em)`),e.save(),e.globalAlpha=d,pe(e,b,k,h*(1.9+.26*w),"#ff973ba8");const v=h*(2.4+.5*d+.045*w);e.translate(C,M),pe(e,0,0,v*1.45,"#cc683a66"),e.strokeStyle="#ffdf95a8",e.fillStyle="#ffe3a9",e.lineWidth=Math.max(.68,h*.022),e.save(),e.beginPath(),e.rect(-v*2,-v*2,v*4,v*2-h*.87),e.rect(-v*2,h*.87,v*4,v*2),e.clip(),en(e,v,-d*1.6-.17*l,d);for(const g of[-1,1]){const S=g*(.47+.09*Math.sin(l*.85));X(e,v*1.34,v*.51,S,d),e.save(),e.rotate(S);const L=l*1.1+g*1.6;e.fillStyle="#fffbd3",re(e,v*1.34*Math.cos(L),v*.51*Math.sin(L),h*.25*d),e.restore()}e.restore();for(const g of[-1,1]){i(e,g*h*4.46*d,0,h*.63);const S=h*7.7*d,L=g*h*.86;e.fillStyle="#ffbc5533",e.fillRect(-S/2,L-1,S,3),e.fillStyle="#fff2c9",e.fillRect(-S/2,L,S,1)}i(e,0,-1.72*h,h*(1+.22*w));for(let g=0;g<a.length;g++){const S=a[g],L=S.speed*(1-.42*m),z=(S.offset+d*.73+l*L)%1,Q=15*z+g*9+3*d,x=h*z**(1+m*2)*S.width,E=h*(.32*Math.sin(10*z+l*1.7)+.23*p)*Math.sin(Math.PI*z),H=(b-C)*(1-z**(1+3*m))+Math.cos(Q)*x+E,T=(k-M)*(1-z)+Math.sin(Q)*x*.61;if(Math.abs(T)>h*.78||Math.abs(H)>h*4){const j=_(0,.09,z)*(1-_(.85,1,z));e.globalAlpha=d*j*(.72+.28*Math.sin(6*l+g)),i(e,H,T,h,S.tile)}}e.restore()}}const it="#drawing{height:100dvh}#drawing canvas,#sky,#white{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;pointer-events:none}#viewport{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden;isolation:isolate;background:#09123e;-webkit-user-select:none;user-select:none}#sky{background:url("+new URL("dawn-vRkk0diD.webp",import.meta.url).href+") center / cover;transform:scaleX(-1);will-change:transform}#light{mix-blend-mode:screen}#white{background:#fff}#scroll:not([hidden]){position:absolute;bottom:max(5%,env(safe-area-inset-bottom));left:50%;transform:translate(-50%);display:grid;justify-items:center;gap:10px;color:#a68147;font:11px Cinzel,serif;letter-spacing:.34em;padding-left:.34em}#scroll svg{margin-left:-.34em}#contact{position:absolute;top:0;left:0;transform:translate(-50%,-50%);font:1em/1.5 Cinzel,Georgia,serif;color:#fffce7;text-shadow:0 0 .15em #ffca76,0 0 .6em #ff9e52,0 0 1.2em #ffa137;white-space:nowrap;text-decoration:none;text-align:center;padding:.45em .15em;letter-spacing:.115em;pointer-events:auto}#contact span{padding-left:.115em}#contact:hover,#contact:focus-visible{color:#fff;text-shadow:0 0 .25em #fff,0 0 .6em #ffbb50,0 0 1.2em #ffb92f}#contact:focus-visible{outline:1px solid #ffdf99;outline-offset:.1em}#error{position:absolute;top:45%;width:100%;color:#493847;background:#fffcf6;padding-block:1em;text-align:center;pointer-events:auto}@media(prefers-reduced-motion:no-preference){#scroll svg:first-child{animation:glimmer 3.6s ease-in-out infinite alternate}#scroll svg:last-child{animation:beckon 1.8s ease-in-out infinite alternate}}@keyframes glimmer{to{transform:rotate(45deg) scale(.88);opacity:.62}}@keyframes beckon{to{transform:translateY(5px)}}.enlarge{position:absolute;translate:-50% -50%;cursor:zoom-in;background:transparent;border:0}.enlarge:focus-visible{outline:2px solid #ac793d}#original{padding:0;margin:0;max-width:none;max-height:none;width:100vw;height:100dvh;border:none;background:#060923eb;color:#fff7df;overscroll-behavior:contain}#original::backdrop{background:transparent}#original figure{height:calc(100% - 66px - env(safe-area-inset-bottom));margin:0;overflow:auto;display:grid;overscroll-behavior:contain}#original img{width:auto;max-width:100vw;height:auto;max-height:calc(100dvh - 66px - env(safe-area-inset-bottom));margin:auto;cursor:zoom-in}#original img.zoom{max-height:none;max-width:none;cursor:zoom-out}#original nav{display:flex;justify-content:center;align-items:center;gap:18px;height:66px;font:14px Cinzel,serif}#original button{border:none;background:none;color:inherit;cursor:pointer;font:24px Georgia,serif;width:44px;height:44px}",rt=`<main id="drawing" aria-label="尼古拉斯手记，向下滚动翻页，向上滚动倒放">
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
`;async function ht(){const{root:e}=yn("book",rt,it),n=Pn(e),t=e.querySelector("#stage");if(!t.getContext("webgl2",{alpha:!0,antialias:!0}))return(await nn(async()=>{const{paper:T}=await import("./paper-X19asKRo.js");return{paper:T}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).paper(e,n.locate);const o=e.querySelector("#scroll"),i=e.querySelector("#white"),a=e.querySelector("#contact"),c=e.querySelector("#stars").getContext("2d"),f=e.querySelector("#light").getContext("2d"),u=tt(e.querySelector("#sky"),c),s=new on({canvas:t,alpha:!0,antialias:!0});s.setClearColor(0,0),s.autoClear=!1;const r=new wn(36,1,.015,8),l=new de,w=et(s,l),p=new de,d=new de,m=at(f,a,p,d),y=Xn(l,p),h=new Ye,[b,k]=await Promise.all([Q(),x()]),C=.5/Math.tan(r.fov*Math.PI/360);let M=-1,v=0,g=0;const S=27e5;function L({book:T,time:j,reduced:Z,resized:ve}){const F=t.clientWidth,A=t.clientHeight;if(!F||!A)return;const N=ve||T!==M;if(M=T,F!==v||A!==g){v=F,g=A;const $=Math.min(Math.max(devicePixelRatio,1.5),2,Math.sqrt(S/(F*A)));s.setPixelRatio($),s.setSize(F,A,!1),s.getDrawingBufferSize(l);for(const Y of[c,f])Y.canvas.width=l.x,Y.canvas.height=l.y,Y.setTransform($,0,0,$,0,0);r.aspect=F/A,r.updateProjectionMatrix()}const I=Ae(T,r.aspect);N&&(i.style.opacity=String(I.white),o.style.opacity=String((1-I.white)*Math.max(0,1-T*12)));const se=Ee(Z?0:j);if(u(I,F,A,se.seconds),!N&&!I.actor)return;const ge=b.pose(I,se);if(r.position.set(te(ge.x,.043+.12*I.gesture*(1-I.narrow),I.reveal),te(ge.y,1.293+.166*I.narrow,I.reveal),ge.z+I.height*C),r.updateMatrixWorld(),s.clear(),I.actor>0){const{source:$,anchor:Y}=k.pose(I,b.root,se);$.project(r),Y.project(r),p.set(.5+.5*$.x,.5-.5*$.y),d.set(.5+.5*Y.x,.5-.5*Y.y),y.cast(s,k.pivot),s.setRenderTarget(null),w.render(k.pivot,r,I.actor)}s.render(h,r),N&&n.project(I,b.root,r),m(I,F,A,se,N)}async function z(T){s.initTexture(T),await le()}async function Q(){const T=Dn(await Cn(z),y.projection);return h.add(T.root),await s.compileAsync(h,r),T}async function x(){const T=await new tn().loadAsync(an),j=Jn(T.scene,y.lights);return await w.prepare(j.pivot,r),j}s.setSize(144,90,!1),s.getDrawingBufferSize(l);const E=Ae(.71,l.x/l.y),H=Ee(0);return b.pose(E,H),k.pose(E,b.root,H),r.position.set(0,1.2,2),y.cast(s,k.pivot),s.setRenderTarget(null),await le(),w.render(k.pivot,r,E.actor),await le(),w.render(k.pivot,r,1),await le(),s.render(h,r),{draw:L,dispose(){s.dispose(),s.forceContextLoss()}}}export{ht as start};
