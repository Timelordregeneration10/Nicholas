const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./paper-QS6tsDmm.js","./three-renderer-CrFyxZVX.js","./three-core-9dNCq3Xj.js","./index-SNRfORPW.js","./index-B1mBQfnQ.css","./layer-DKppMP84.js","./sky-DeqO1i6h.js"])))=>i.map(i=>d[i]);
import{m as lt,s as it}from"./layer-DKppMP84.js";import{b as V,ag as ct,ah as ce,d as ft,ai as B,aj as Xe,ak as b,al as Q,am as ut,an as pt,ao as dt,ap as Ye,aq as Ke,ar as qe,as as De,_ as vt,at as $e,au as ke,av as mt,aw as Be,z as ht}from"./index-SNRfORPW.js";import{s as gt,a as bt}from"./sky-DeqO1i6h.js";import{W as yt}from"./three-renderer-CrFyxZVX.js";import{bJ as wt,an as le,av as Fe,ak as K,b$ as Lt,bK as xt,cT as Mt,S as kt,cS as be,P as St,g as X,cD as Y,bs as J,cC as Je,al as we,am as N,$ as Qt,e as Se,D as ze,d2 as Ct,cY as At,aE as $t,a3 as Tt,a1 as Pt,cX as _t,co as Ft,a as Ge}from"./three-core-9dNCq3Xj.js";const zt="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-astlibra-Dl4j4Fn0.webp",Zt=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-astlibra-lite-CSfA8yZy.webp":zt,Ot="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-cavern-CQwSGgVM.webp",Et=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-cavern-lite-Cyl5TqLR.webp":Ot,Rt="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-endinglilies-DC7hmeiX.webp",Ut=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-endinglilies-lite-BEVvX8qM.webp":Rt,It="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-hollowknight-ePbh2I1z.webp",qt=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-hollowknight-lite-oQX-OOFp.webp":It,Dt="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-no11-DV-FFyot.webp",Bt=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-no11-lite-BxRPXO_6.webp":Dt,Gt="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-skull-rQuN-2Au.webp",jt=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-skull-lite-oDgCvFPG.webp":Gt,Vt="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-tempest-BuJImChN.webp",Wt=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-tempest-lite-BeoI7zdN.webp":Vt,Nt="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-terreria-CEw2NGXN.webp",Ht=V()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-terreria-lite-Br8b_eXp.webp":Nt,et=Object.assign({"./art/astlibra.webp":Zt,"./art/cavern.webp":Et,"./art/endinglilies.webp":Ut,"./art/hollowknight.webp":qt,"./art/no11.webp":Bt,"./art/skull.webp":jt,"./art/tempest.webp":Wt,"./art/terreria.webp":Ht});function Xt(){ct(Object.values(et),"high")}async function Qe(e){const t=et["./art/"+e];if(!t)throw new Error("找不到贴图 "+e);return ft(t)}async function Yt(){const[e,t,n]=await Promise.all([Qe("cavern.webp"),Qe("tempest.webp"),Promise.all(ce.map(a=>Qe(a.art))),document.fonts.load("16px Book","游戏图鉴"),document.fonts.load("16px Ink","鸣潮")]);return{sky:gt,ruins:e,sea:t,covers:n}}async function fe(e,t,n){e.extensions.has("KHR_parallel_shader_compile")?await e.compileAsync(t,n):e.compile(t,n)}function z(e,t,n=1){const a=document.createElement("canvas");a.width=Math.ceil(e*n),a.height=Math.ceil(t*n);const o=a.getContext("2d");if(!o)throw new Error("浏览器无法绘制图层");return o.scale(n,n),o.lineJoin="round",o.lineCap="round",o}function Z(e){const t=new Mt(e.canvas);return t.colorSpace=kt,t}function Ze(e){const t=new Lt(e);return t.needsUpdate=!0,t}function E(e,t,n,a){const o=new le(new Fe(t,n),new xt({map:e,depthTest:!1,depthWrite:!1,transparent:!0}));return o.renderOrder=a,o}const Kt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;function D(e,t,n,a){const o=new le(new Fe(t,n),new K({vertexShader:Kt,transparent:!0,depthTest:!1,depthWrite:!1,...e}));return o.renderOrder=a,o}function tt(e,t){const n=new wt(-e/2,e/2,t/2,-t/2,.1,2500);return n.position.z=1e3,n}function nt(e,t,n){e.left=-t/2,e.right=t/2,e.top=n/2,e.bottom=-n/2,e.updateProjectionMatrix()}function v(e,t,n,a="#080b1d",o=4){const s=new Path2D(t);n&&(e.fillStyle=n,e.fill(s)),o>0&&(e.lineWidth=o,e.strokeStyle=a,e.stroke(s))}function m(e,t,n,a){v(e,t,"",n,a)}function P(e,t,n,...a){const o=e.createLinearGradient(0,t,0,n);return a.forEach((s,r)=>o.addColorStop(r/(a.length-1),s)),o}const F="#ceeaff",ye="#fcf9e9",at="#84bce7";function Jt(e,t,n){e.save(),e.translate(t,n),e.lineWidth=1.5,e.strokeStyle=F;for(const a of[45,55,117,123,155])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();for(let a=0;a<96;a++){const o=a%12===0,s=a%24===12;m(e,o?"M0 113L0 162":"M0 126L0 132",at,1.75),o&&(e.save(),e.scale(s?.68:1,s?.6:1),v(e,"M0 -198 L17 -39 L0 -10 L-17 -39Z","#101c36",F,2),v(e,"M0 -170L11 -41L0 -22Z",F,"",0),e.restore()),e.rotate(Math.PI/48)}e.rotate(.3),v(e,"M0 -107L19 0L0 107L-19 0Z","#23344b",ye,2.4),v(e,"M0 -101L14 0L0 7L-14 0Z",ye,"",0),e.restore()}function je(e,t,n,a){e.save(),e.translate(t,n),e.scale(a,1),v(e,`
    M-430 138 L-406 138 L-406 89 Q-404 84 -394 84 L-333 84
    L-332 -139 L-311 -162 L-287 -162 L-286 -126 L-265 -126
    L-265 -251 L-231 -251 L-231 -128 L-157 -128 L-157 -166 L-17 -165
    L-17 -215 L31 -216 L34 -199 L47 -199 L48 -237 L156 -237
    Q192 -297 227 -236 L304 -236 L305 -121 L362 -122 L362 -87
    L285 -87 L285 -46 L243 -46 L243 -86 L158 -86 L158 -36
    L204 -36 L204 32 L155 32 L155 168 L308 168 L308 211 L271 212
    L271 252 L180 251 L180 216 L98 216 L98 157 L11 157
    Q5 113 -36 115 L-75 115 L-75 53 L-132 53 L-132 86 L-261 86
    L-261 128 L-299 128 L-299 144 L-378 144 L-378 185 L-430 185
  `,"#1b3d5a46",F,2.4),m(e,`M-316 -140 L-316 108 M-293 -105 L-293 116 M-313 -61 L-295 -61
    M-293 -91 L-136 -91 L-136 -126 L-50 -126 L-49 -77 L-208 -77 L-208 -42
    L-285 -42 M-267 -4 L-168 -4 L-168 -45 M-236 49 L-154 49 L-154 10
    M139 -196 L82 -196 L82 -123 L55 -123 L55 39 L86 39 L86 -84
    M114 -126 L219 -126 L220 -177 L268 -177 L268 -127 L287 -127
    M-7 -41 L-78 -41 L-78 8 L3 8 L3 79 L106 79 M153 168 L126 168`,F,2.15);for(let s=-119;s<=95;s+=16)m(e,`M-314 ${s} l18 0`,F,1.7);m(e,"M165 -237 Q193 -271 216 -238 M178 -234 Q191 -257 204 -234 M191 -250L191 -264",F,2.8),v(e,"M-250 -267 L-260 -273 L-247 -298 L-236 -273 L-250 -267 L-247 -253Z",F,F,2),m(e,"M-232 60 Q-207 35 -192 58 Q-202 82 -230 59 M-225 47 L-230 37 M-211 40 L-211 32 M-198 47 L-194 38",F,2.8),e.restore()}function en(e){const t=z(e,1e3),n=B(7717);t.translate(e/2,500),t.shadowColor="#63bbff80",t.shadowBlur=5,t.globalAlpha=.66,t.setLineDash([11,1,6,2.5,22,1.9]);for(let a=-2;a<=2;a++)je(t,a*810,27+Math.sin(a*3.2)*75,a%2===0?1:-1);t.globalAlpha=.22;for(let a=0;a<7;a++)t.save(),t.translate((a-3)*590,(a%2===0?-1:1)*270),t.scale(.7,.65),je(t,0,0,-1),t.restore();t.setLineDash([]),t.globalAlpha=.9;for(let a=0;a<900;a++){const o=n()*e-e/2,s=n()*980-490;t.globalAlpha=n(),t.fillStyle=F,t.beginPath(),t.arc(o,s,.5+1.4*n(),0,Math.PI*2),t.fill()}return Z(t)}function tn(){const e=z(416,416,1.6);return Jt(e,208,208),Z(e)}function nn(e,t){const n=z(e+t*2,155,1.25);n.translate(t,80),n.strokeStyle=F,n.fillStyle=F,n.lineWidth=2,n.shadowColor="#cde7ff",n.shadowBlur=5;for(let a=0;a<=e;a+=t)a<e&&(n.setLineDash([1,8]),m(n,`M${a+17} 0 c${t*.28} -46 ${t*.56} 32 ${t-34} 0`,F,2.9),n.setLineDash([])),n.save(),n.translate(a,0),m(n,"M0 -66L0 -17 M0 -46L-5 -40L0 -34L5 -40Z",at,1.6),v(n,"M0 -13Q4 -4 13 0Q4 4 0 13Q-4 4 -13 0Q-4 -4 0 -13Z","#182539",F,1.8),v(n,"M0 -5L4 0L0 5L-4 0Z",ye,ye,1),n.restore();return Z(n)}function an(){const e=z(120,124,2),t=e.createRadialGradient(60,79,0,60,79,57);t.addColorStop(0,"#cbf6ffd6"),t.addColorStop(1,"#4986e800"),e.fillStyle=t,e.fillRect(0,0,120,124),e.translate(60,60),v(e,"M-17 -6Q-23 -28 -7 -37 Q-17 -16 -8 -9 L8 -9 Q17 -16 7 -37 Q23 -28 17 -6 Q31 20 0 24 Q-31 20 -17 -6Z","#f9ffff","#14264a",2.3);for(const n of[-8,8])e.fillStyle="#020517",e.beginPath(),e.ellipse(n,7,4.6,6.4,0,0,Math.PI*2),e.fill();return v(e,"M0 29L5 35L0 46L-5 35Z","#f3ffff","#f3ffff",0),Z(e)}const H="#fcf9ed",se="#c0daed",T=360,I=540,oe=42;function Te(e,t,n,a,o){e.font=a;const s=Array.from(t),r=s.map(i=>e.measureText(i).width);let c=-(r.reduce((i,l)=>i+l,0)+o*(s.length-1))/2;for(let i=0;i<s.length;i++)e.fillText(s[i],c,n),c+=r[i]+o}function on(){const e=z(740,124,2);e.translate(370,64),e.shadowColor="#b3d9fc8c",e.shadowBlur=15;for(const t of[-1,1])e.save(),e.scale(t,1),v(e,"M143 -5 C185 -6 206 5 224 -4 Q213 9 177 0Q158 -4 143 -5 M152 -8 Q170 -16 177 -9 Q167 -12 152 -8",H,"",0),m(e,"M148 0 Q165 0 188 6 T223 5 L282 1 M224 0 L278 0",se,1.6),v(e,"M241 1L250 -4L260 0L250 5Z M278 1L292 -2L304 1L292 4Z",se,"",0),v(e,"M186 -4 Q195 -24 208 -13 C218 -3 199 -1 202 -9 Q208 -4 208 -11 Q200 -19 186 -4",se,"",0),e.restore();return e.fillStyle=H,Te(e,"遗忘十字路",13,"40px Book, serif",10),Z(e)}function sn(){const e=z(T+2*oe,I+2*oe,2);e.translate(oe,oe),e.shadowColor="#acd4ffaf",e.shadowBlur=10,e.lineWidth=1.4,e.strokeStyle="#d9ebfc",e.strokeRect(0,0,T,I),e.lineWidth=.95,e.strokeRect(5,5,T-10,I-10);for(const t of[0,T])for(const n of[0,I])e.save(),e.translate(t,n),e.scale(t>0?-1:1,n>0?-1:1),m(e,"M-6 93 L-6 14 Q-6 -6 14 -6 L105 -6 M-13 62L-6 39 M59 -12L32 -6",se,1.55),v(e,"M-3 22 Q-4 -5 21 -3 Q-1 -7 -10 -15 Q-5 0 -13 26 Q-6 22 -3 11Z",H,"",0),v(e,"M13 -10 Q28 -29 52 -15 Q26 -23 13 -10 M-12 21Q-26 50 -12 74 Q-21 53 -12 21",se,"",0),v(e,"M-9 85 L-6 74 L-3 85 L-6 96 Z M89 -6 L104 -9 L117 -6 L104 -3 Z",se,"",0),e.restore();return e.translate(T/2,0),v(e,"M0 -28Q4 -14 24 -7Q9 -5 0 10Q-9 -5 -24 -7Q-5 -14 0 -28Z","#152036",H,1.6),v(e,"M0 -20L6 -8L0 2L-6 -8Z",H,"",0),Z(e)}function rn(e){const t=z(T,I,2);t.fillStyle=P(t,301,543,"rgba(2,4,11,0)","rgba(3,4,9,.52)","rgba(4,6,13,.95)"),t.fillRect(0,301,T,239),t.translate(T/2,0),t.fillStyle=H,t.shadowColor="#070419",t.shadowBlur=14;const n=e.title.length<3,a=e.ink?"Ink":"Book",o=n?79:Math.min(e.ink?59:49,310/e.title.length-8);return Te(t,e.title,448,`${o}px ${a}, "Songti SC", serif`,n?6:8),Te(t,e.caption,482,"15px Georgia, serif",e.caption.length>18?2:4),m(t,"M-51 502 L-9 502 M9 502L51 502","#fff7e7ba",1.3),v(t,"M0 496L4 502L0 508L-4 502Z",H,"",0),Z(t)}const ln=`varying vec2 vUv;
uniform float uOpen;
uniform float uAspect;
uniform vec2 uOrigin;
void main() {
  vec2 p = (vUv - .5) * vec2(uAspect, 1.);
  float radius = length(p - uOrigin);
  float veil = smoothstep(.0, .68, uOpen);
  vec3 night = vec3(.008, .019, .047);
  vec3 ink = night + vec3(.035, .082, .14) * exp(-dot(p, p) * 4.);
  float light = exp(-17. * radius) * sin(uOpen * 3.141593);
  float ring = abs(radius - uOpen * .82);
  ink += vec3(.38, .62, .84) * (light + exp(-80. * ring) * sin(uOpen * 3.141593) * .42);
  gl_FragColor = vec4(ink, min(1., veil * (.76 + .18 * smoothstep(.15,.84,radius)) + light));
}
`,cn=`varying vec2 vUv;
uniform sampler2D uMap;
uniform float uScroll;
uniform float uOpen;
uniform float uFold;
uniform float uWidth;
uniform float uAspect;

void main() {
  vec2 pos = (vUv - .5) * vec2(uWidth, 1.);
  float d = length((pos + vec2(uScroll, 0.)) * vec2(.76, 1.));
  float front = smoothstep(.0, .86, uOpen) * (uAspect * .7 + .39);
  float light = 1. - smoothstep(front - .32, front, d);
  float border = smoothstep(0., .055, min(vUv.x, 1. - vUv.x));
  vec4 ink = texture2D(uMap, vUv);
  vec3 c = ink.rgb * (1. + exp(-abs(d - front + .23) * 16.) * 1.8);
  gl_FragColor = vec4(c, ink.a * light * border * (1. - uFold) * (.84 - .37 * uOpen));
}
`,fn=`varying vec2 vUv;
uniform sampler2D uCover;
uniform float uAspect;
uniform vec2 uSize;
uniform float uZoom;

void main() {
  vec2 point = (vUv - .5) * vec2(uAspect, 1.);
  vec2 halfSize = uSize * .5;
  vec2 delta = max(abs(point) - halfSize, vec2(0.));
  float distance = length(delta);
  float pulse = smoothstep(0., .48, uZoom) * (1. - smoothstep(.72, 1., uZoom));

  // Continue light from the live render outward through the fading frame.
  vec2 local = point / halfSize;
  vec2 edge = local / max(1., max(abs(local.x), abs(local.y)));
  vec3 color = vec3(0.);
  for (int i = 0; i < 7; i++) {
    float r = float(i) / 7.;
    color += texture2D(uCover, .5 + edge * (.49 - .33 * r)).rgb;
  }
  color *= 1. / 7.;
  float a = atan(edge.y, edge.x);
  float rays = sin(23. * a + 6. * uZoom) * sin(32. * a - uZoom) * sin(7. * a + 2. * uZoom);
  float light = exp(-distance * 5.8) * (.57 + rays * .21);
  float rim = exp(-distance * 114.) * (.27 + .22 * sin(a * 4. + uZoom * 7.));
  rim *= 1. - smoothstep(.18, .44, uZoom);
  vec3 glow = color * vec3(.83, 1.05, 1.32) * light + vec3(.51,.83,1.) * rim;
  gl_FragColor = vec4(glow, pulse);
}
`,G=474,C=1e3,Ce=1800,Ae=3950;function Oe(e,t){const n=Math.min(1,t*1.61),a=Q(T*n,C*t,e.zoom),o=Q(I*n,C,e.zoom);return{scale:n,width:a,height:o,aspect:a/o,fraction:o/C}}function un(e,t){const{scale:n}=Oe(e,t),a=(ce.length-e.slide)*G*n;return e.opening>0&&a<t*C*.74+T}function Ve(e,t,n,a=T/I){const o=new Y,s=a/(T/I),r=D({uniforms:{uArt:{value:t},uAlpha:{value:1},uFeather:{value:0},uLight:{value:1},uCrop:{value:new X(Math.min(1,1/s),Math.min(1,s))}},fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D uArt;
      uniform float uAlpha;
      uniform float uFeather;
      uniform float uLight;
      uniform vec2 uCrop;
      void main() {
        vec2 uv = (vUv - .5) * uCrop + .5;
        vec2 edge = min(vUv, 1. - vUv);
        float fade = smoothstep(0., .135, min(edge.x, edge.y));
        gl_FragColor = vec4(texture2D(uArt, uv).rgb * uLight, uAlpha * mix(1., fade, uFeather));
      }
    `},T,I,12),c=E(rn(e),T,I,13),i=E(n,T+oe*2,I+oe*2,14);return o.add(r,c,i),{group:o,art:r,label:c,frame:i}}function pn(e,t){const n=new be,a=Math.atan(C/(2*Ce))*360/Math.PI,o=new St(a,1,1,Ce*3);o.position.z=Ce;const s=D({uniforms:{uOpen:{value:0},uAspect:{value:1},uOrigin:{value:new X}},fragmentShader:ln},C,C,1),r=en(Ae),c=D({uniforms:{uSize:{value:new X},uAspect:{value:1},uZoom:{value:0},uCover:{value:t}},blending:J,fragmentShader:fn},C,C,11),i=D({uniforms:{uScroll:{value:0},uMap:{value:r},uOpen:{value:0},uFold:{value:0},uWidth:{value:Ae/C},uAspect:{value:1}},fragmentShader:cn},Ae,C,2),l=D({uniforms:{uPage:{value:0},uAspect:{value:1}},fragmentShader:`
      varying vec2 vUv;
      uniform float uPage;
      uniform float uAspect;
      void main() {
        float edge = min(vUv.x, 1. - vUv.x);
        float shade = 1. - smoothstep(.0, min(.21, .36 / uAspect), edge);
        gl_FragColor = vec4(.006, .012, .036, shade * .82 * uPage);
      }
    `},C,C,16),u=ce.length*G,p=new Y,f=E(on(),740,124,8),d=E(tn(),395,395,4),w=E(nn(u,G),u+G*2,155,6),y=E(an(),104,107,7),h=sn(),g=ce.map((x,L)=>{const k=e.covers[L];return Ve(x,Ze(k),h,k.naturalWidth/k.naturalHeight)});g.push(Ve(ut,t,h)),p.add(d,w,y,...g.map(x=>x.group)),n.add(s,i,p,f,l,c);function S(x,L){const{slide:k,t:A,zoom:$,opening:O}=x,{scale:q,width:de,height:ee}=Oe(x,L),W=Xe(A,L),Ee=(136-W.x)/W.height,Le=(W.y-259)/W.height,te=b(.13,.92,O),ve=b(0,.57,$),ie=te*(1-ve),ot=Q(.12,1,te);o.aspect=L,o.updateProjectionMatrix(),s.scale.x=L*1.002,s.material.uniforms.uOpen.value=O,s.material.uniforms.uAspect.value=L,s.material.uniforms.uOrigin.value.set(Ee,Le),l.scale.x=L*1.002,l.material.uniforms.uPage.value=ie,l.material.uniforms.uAspect.value=L,c.visible=$>0,c.scale.x=L*1.002,c.material.uniforms.uAspect.value=L,c.material.uniforms.uSize.value.set(de/C,ee/C),c.material.uniforms.uZoom.value=$,i.scale.setScalar(Q(.35,1,b(.01,.66,O)));const Re=(u/2-k*G)*.52;i.position.set(Re*i.scale.x,Le*C*(1-i.scale.x),0),i.material.uniforms.uOpen.value=O,i.material.uniforms.uScroll.value=Re/C,i.material.uniforms.uFold.value=ve,i.material.uniforms.uAspect.value=L,f.scale.setScalar(Math.min(1,L*1.29));const st=Q(330,399,b(.58,1.16,L));f.position.y=Q(290,st,te)+ve*105,f.material.opacity=ie,p.position.set(Ee*C*(1-te),Le*C*(1-te),0),p.scale.setScalar(q*ot),p.rotation.x=-.57*(1-te),d.position.set(-G*(1.05+k),3,-100),d.rotation.z=k*.68,d.material.opacity=ie*.75,w.position.set(u/2-G*k,-369,0),w.material.opacity=ie*.85,y.position.y=-331+13*Math.sin(Math.PI*k)**2,y.material.opacity=ie,g.forEach((R,xe)=>{const Ue=xe===ce.length,Me=xe-k,rt=Math.abs(Me),ne=b(.02,1.47,rt),me=b(.24+.09*Math.min(xe,3),1,O),he=me*(Ue?1:1-ve),Ie=Me*G;R.group.visible=he>0&&Math.abs(Ie)*q<L*C*.72+T,R.group.position.set(Ie,-18*ne-(1-me)*85,-310*ne),R.group.rotation.y=-Math.sign(Me)*ne*.23,R.group.rotation.x=(1-me)*.36,R.group.scale.setScalar(.83+.17*me),R.art.material.uniforms.uAlpha.value=he,R.art.material.uniforms.uLight.value=1-.31*ne,Ue&&(R.art.material.uniforms.uFeather.value=b(.12,.45,$)*(1-b(.77,.97,$)),R.art.scale.set(de/(q*T),ee/(q*I),1)),R.frame.material.opacity=(1-.6*ne)*he*(1-b(0,.11,$)),R.label.material.opacity=he*(1-.32*ne)*(1-b(0,.3,$)),R.label.position.y=-80*$})}function M(x){return fe(x,n,o)}return{scene:n,camera:o,layout:S,prepare:M,cards:g,ink:i,chartMap:r}}const dn=`varying vec2 vUv;
uniform sampler2D uCloud;
uniform float uTime;
uniform float uScroll;
uniform float uTilt;
uniform vec2 uDisk;
uniform float uGlow;

float star(vec2 p, float width) {
  vec2 d = abs(p);
  float streak = exp(-width * min(d.x, d.y) * 85. - width * max(d.x, d.y) * 4.);
  return streak + exp(-length(p) * width * 13.);
}

void main() {
  // The same ellipse belongs to the mask at every scale, including the first pixel.
  vec2 coord = (vUv - .5) * 2.24;
  float edge = length(coord) + .009 * coord.y * coord.x + .012 * coord.y;
  float aa = max(.0002, fwidth(edge) * .65);
  float inside = 1. - smoothstep(1. - aa, 1. + aa, edge);
  float rim = exp(-abs(edge - 1.) * 47.);
  vec3 color = vec3(.007, .01, .022) + pow(edge, 2.) * vec3(.014, .021, .041);
  color += vec3(.052, .067, .115) * rim * max(.05, coord.y);
  if (uGlow > .001 && inside > .0) {
    vec2 p = coord * vec2(13.0, 18.0) / uDisk;
    float a = -.17 * uScroll - uTilt;
    vec2 uv = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;
    float d = length(uv);
    float mask = 1. - smoothstep(.28, .50, d);
    vec3 disk = texture2D(uCloud, uv + .5).rgb;
    float fall = smoothstep(.03, .38, d);
    float brightness = dot(disk, vec3(.27, .58, .15));
    vec3 pearl = mix(vec3(.92, .93, 1.23), vec3(.57, .95, 1.54), fall);
    vec3 stars = mix(disk * pearl, brightness * pearl, .18 * fall);
    vec2 orbit = mat2(.926, -.378, .378, .926) * uv;
    float haze = length(orbit * vec2(1., 1.6));
    vec3 glow = vec3(.016, .07, .195) * exp(-haze * 3.7);
    glow += vec3(.12, .155, .31) * exp(-haze * 9.3);
    glow += vec3(.87, .69, .43) * exp(-haze * 40.);
    float spark = star(p + vec2(.002, -.009), 2.8) * (.42 + .2 * sin(uTime));
    float pull = smoothstep(.0, .25, uScroll);
    float boundary = 1. - smoothstep(.45, .5, max(abs(uv.x), abs(uv.y)));
    color = mix(mix(color, disk, boundary), color + (stars * mask + glow + spark) * uGlow, pull);
    color += vec3(.3, .57, 1.) * exp(-length(coord) * 7.) * uScroll * uGlow * .31;
    color += vec3(.54, .82, 1.) * star(coord, 1.45) * uGlow * pow(uScroll, 6.);
  }
  gl_FragColor = vec4(color, inside);
}
`,vn=`attribute float aSize;
attribute float aSeed;
uniform float uTime;
uniform float uScroll;
uniform float uPixels;
uniform vec2 uSize;
varying float vAlpha;
varying float vSeed;
varying vec3 vColor;
varying vec2 vCoord;
void main() {
  vec3 point = position;
  float near = position.z;
  float angle = uTime * (.001 + near * .003) - uScroll * (.11 + near * .07);
  point.xy = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * point.xy;
  float zoom = 1. / (1. + near * uScroll * .38);
  point.xy *= uSize * zoom;
  vCoord = point.xy / vec2(13., 18.);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(point.xy, .0, 1.);
  float scale = clamp(uPixels * .007, .18, 1.85);
  gl_PointSize = max(2., aSize * scale * zoom);
  float pulse = .77 + .23 * sin(uTime * (.5 + 2. * near) + aSeed * 194.);
  float falloff = 1. - smoothstep(.55, 1.39, length(position.xy));
  vAlpha = pulse * falloff * smoothstep(0., .18, uScroll) * (1. - smoothstep(.65, 1., uScroll)) * (1. - smoothstep(.7, 1., length(vCoord)));
  vSeed = aSeed;
  vColor = mix(vec3(.45, .65, 1.), vec3(.95, .96, 1.), aSeed);
  if (aSeed > .92) {
    vColor = vec3(1., .79, .6);
  }
}
`,mn=`varying float vAlpha;
varying float vSeed;
varying vec3 vColor;
varying vec2 vCoord;
void main() {
  vec2 p = abs(gl_PointCoord.xy - .5) * 2.;
  float r = length(p);
  float falloff = .98 * exp(-r*r*17.) + .22 * exp(-r*4.5);
  float rays = exp(-min(p.x,p.y) * 76. - max(p.x,p.y) * 3.6);
  float light = falloff + rays * .68 * step(.64, vSeed);
  gl_FragColor = vec4(vColor * light, vAlpha * (1. - smoothstep(.86, 1., length(vCoord))));
}
`,hn=13,gn=18;function bn(){const e=B(20913),t=7400,n=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t);for(let r=0;r<t;r++){const c=e();n.set([(e()-.5)*2.85,(e()-.5)*2.85,c],r*3),a[r]=1.1+c*c*3.6+Math.pow(e(),42)*14,r%173===0&&(a[r]+=21),o[r]=e()}const s=new we;return s.setAttribute("position",new N(n,3)),s.setAttribute("aSeed",new N(o,1)),s.setAttribute("aSize",new N(a,1)),s}function yn(e){const t=bt,n=new X,a=new X,o={uTime:{value:0},uScroll:{value:0},uTilt:{value:0}};function s(){return D({fragmentShader:dn,uniforms:{...o,uGlow:{value:0},uCloud:{value:t},uDisk:{value:n}}},hn*2.24,gn*2.24,21)}const r=s(),c=s(),i=new Je(bn(),new K({vertexShader:vn,fragmentShader:mn,blending:J,depthWrite:!1,depthTest:!1,transparent:!0,uniforms:{...o,uSize:{value:a},uPixels:{value:1}}}));i.renderOrder=22,i.frustumCulled=!1;const l=new Y;l.add(c,i);function u(p,f,d,w,y){o.uTime.value=f,o.uScroll.value=Math.min(1,p/1.98);const h=d*Q(1,.42,b(.1,2.35,p));n.set(h*e.width/e.height,h),a.set(d*Math.min(1.6,w),d*1.07),o.uTilt.value=0,c.material.uniforms.uGlow.value=1-b(2.27,3.26,p),i.material.uniforms.uPixels.value=y,i.visible=p<1.98}return{left:r,right:c,group:l,update:u}}const _="#090b1b";function wn(e,t){const{reach:n,unfurl:a,lift:o}=t,s=b(.15,.94,n);if(s===0)return;const r=159-9*n-14*a,c=271-6*n-6*o,i=4+19*s+20*a;m(e,`M143 236 Q${147-n*23} 260 ${r-i+9} ${c-1}`,_,9),v(e,`M172 233 Q186 248 179 263 Q171 267 ${r+i-5} ${c-5} L165 247Z`,"#12152e",_,3.2),e.save(),e.translate(r,c),e.scale(s,s),e.rotate(.29*(1-a)+.046);const l=Q(16,22,a),u=3+11*a,p=P(e,-18,10,"#d0bda8","#fff7d7","#caa679"),f=`M${-i} ${-u} Q-14 ${7-u*.32} 4 -5 Q18 -9 ${i} -12
    L${i-2} ${l-13} Q14 ${l-10} 1 ${l-5}
    Q${-i+11} ${l-6} ${-i} ${-u}Z`;v(e,f,p,_,4),e.clip(new Path2D(f)),m(e,"M-14 -12 L-9 21 M7 -12 L4 19 M24 -16 L21 13","#ad916c",1.2),m(e,"M-40 -5 Q-11 5 1 0 L8 4 L15 3 L18 0 L27 1 L30 -6 L42 -4","#786349",1.3),m(e,"M-15 3 Q-7 14 3 10 L10 8 M-1 3 L2 7 M0 7 L2 3","#97694a",1.2),m(e,`M${-i} ${2-u} Q-9 6 4 -3 Q18 -7 ${i} -10`,"#fffee8",1.5),e.restore(),v(e,`M${r+i} ${c-12} q-6 -3 -8 2 q-2 6 7 9 q7 -2 5 -9Z`,_,_,2),v(e,`M${r-i+6} ${c-u+5} q-7 -2 -5 4 q4 7 10 5 q4 -4 -5 -9Z`,_,_,1.5)}function Ln(e,t,n){const{turn:a,reach:o,nod:s}=t,r=Math.sin(n*2.4)*1.5+Math.sin(n*4)*.5;e.clearRect(0,0,206,158),e.save(),e.translate(-55,-179),e.save(),e.translate(169,257),e.rotate(-.17*(1-a)+s*.038),e.scale(.75+.25*a,1),v(e,"M-55 31 L20 -28 L27 -29 L34 -35 L38 -34 L54 -48 Q60 -49 61 -42 L46 -28 L48 -23 L37 -15 L35 -10Z",P(e,-52,32,"#fffdf4","#adbad1","#5b647f"),_,5.2),m(e,"M38 -34 L46 -27 M32 -31 L39 -21 M-47 27 L21 -12","#24283e",2.4),e.restore(),v(e,"M141 239 Q132 273 147 303 Q150 315 156 322 L161 322 Q159 293 168 288 L174 307 L175 322 L180 322 Q196 294 188 248Z","#060817",_,3),m(e,"M156 319 Q152 310 152 305 M178 317 L182 304","#353954",1.6),e.save(),e.translate(-s*2,s*3);const c=299+r,i=P(e,214,303,"#1c203e","#4a527c","#2d3355","#131831");v(e,`M145 210 Q136 220 ${129-3*o} 253 Q122 282 139 295
     Q139 288 142 284 C149 294 174 302 202 ${c+6}
     Q198 295 201 282 C204 252 185 228 174 213Z`,i,_,5);const l=r*1.5-o*3;v(e,`M148 218 Q${154+l} 249 200 ${275+l} Q199 231 166 215 Z`,P(e,227,273,"#141b38","#686f9f","#3f4568"),_,4.1),v(e,`M143 225 Q157 258 200 ${274+l} L200 ${290+l}
    Q157 276 137 246Z`,"#474d76",_,3.7),v(e,`M137 ${243-4*o} C147 259 186 289 200 ${289+l}
    L201 ${c+4} Q154 294 135 265Z`,"#393e62",_,4),v(e,`M145 216 Q145 234 136 254 Q130 274 140 293 Q121 284 ${132-o*5} 248 Q135 230 140 218Z`,"#4c557d",_,3.6),m(e,"M136 236 Q129 262 131 271 M151 238 Q167 261 190 272 M141 253 C154 272 180 287 195 291","#878fb4",1.9),m(e,"M179 229 Q195 248 198 268","#949cc1",2.2),o>0&&(e.globalAlpha=o,v(e,"M146 226 Q152 247 186 263 Q172 250 171 236Z","#141932",_,3),m(e,"M137 258 Q153 284 187 291","#232743",3.6),e.globalAlpha=1),e.restore(),wn(e,t),e.restore()}const xn="#070a17";function Mn(e,t){e.clearRect(0,0,144,204),e.save(),e.translate(-92,-35);const n=e.createRadialGradient(143,139,0,159,142,94);n.addColorStop(0,"#fffffc"),n.addColorStop(.59,"#faf9f2"),n.addColorStop(.81,"#eff0ee"),n.addColorStop(.92,"#dadeeb"),n.addColorStop(1,"#afbad2");const a=r=>r-t*(.26*(r-122)+1),o=r=>r+t*(.15*(r-205)-1),s=new Path2D(`
    M108 171 Q108 140 ${a(125)} 129
    C${a(115)} 100 ${a(118)} 69 ${a(149)} 50 Q${a(149)} 56 ${a(142)} 67
    L${a(148)} 65 C${a(131)} 90 ${a(133)} 118 ${a(148)} 123
    Q156 122 ${o(180)} 123 C${o(195)} 118 ${o(197)} 90 ${o(180)} 65
    L${o(186)} 67 Q${o(179)} 56 ${o(179)} 50
    C${o(210)} 69 ${o(213)} 100 ${o(203)} 129
    Q220 140 220 174 C220 207 211 222 167 223 C119 225 108 214 108 171Z
  `);e.fillStyle=n,e.fill(s),e.save(),e.clip(s),v(e,"M108 135 Q102 215 146 222 C98 222 94 188 108 135Z M219 141 Q222 214 166 224 Q226 226 222 173Z","rgba(122,152,194,.32)","",0),v(e,"M139 57 Q122 70 115 112 L126 128 Q119 89 139 57 M206 124 Q213 88 193 61 Q221 93 206 124","rgba(153,180,212,.39)","",0),v(e,"M202 122 Q198 137 187 148 Q202 139 205 124Z","rgba(53,63,93,"+t*.85+")","",0),m(e,"M117 149 Q120 139 128 135 M114 165 Q114 160 115 156","#ffffff",1.5),m(e,"M202 211 C213 204 214 191 214 183","#f1f8ff",1.25),e.restore(),e.strokeStyle=xn,e.lineWidth=4.85,e.stroke(s),e.restore()}function kn(e){const t=new Y,n=z(144,204,7),a=E(Z(n),144,204,20);a.position.y=pt.y-137;const o=new Y,s=yn(e);o.add(a,s.left,s.group);const r=z(206,158,3.5),c=E(Z(r),206,158,19);c.position.set(158,-258,0),t.add(c,o);let i=-1,l=-1,u=-1;function p(f,d){const w=Math.round(f.turn*64)/64;i!==w&&(Mn(n,w),a.material.map.needsUpdate=!0,i=w),o.position.set(f.x,-f.y,0),o.rotation.z=f.angle,s.left.position.set(Q(-27,-49,f.turn)+f.nod*2,f.eyeY-f.turn,0),s.left.scale.set(Q(1,.36,f.turn),Q(1,.83,f.turn),1),s.left.rotation.z=.04+f.nod*.04,s.group.position.set(f.eyeX,f.eyeY,0),s.group.rotation.z=f.turn*.054,s.group.scale.x=1-.04*f.turn;const y=Math.floor(d*18),h=f.turn+f.nod+f.reach+f.unfurl+f.lift;(l!==y||u!==h)&&(Ln(r,f,y/18),c.material.map.needsUpdate=!0,l=y,u=h)}return{group:t,pose:p,sky:s.update,eyes:s,shell:a.material}}const Pe="#06091a",ae=1792;function Sn(e,t,n,a,o){e.save(),e.translate(t,n),e.rotate(o),e.scale(a/60,a/60);const s=P(e,-53,48,"#373f67","#171b38","#080a1e");v(e,"M-48 47 C-82 -32 -36 -66 13 -57 C75 -48 67 49 22 56 Q-13 63 -48 47Z",s,"#030516",5);for(let r=0;r<27;r++)e.rotate(.433),e.scale(.942,.942),v(e,"M46 -28 Q66 -14 56 5 Q47 -9 24 -7 L24 -18Z","rgba(67,79,116,.28)","",0),m(e,"M57 5 Q42 -5 25 -8","#0a0e24",4.3),m(e,"M51 5 Q44 0 40 0","rgba(102,120,168,.4)",2);e.restore()}function Qn(){const e=B(9201),t=z(ae,216,1.75);t.fillStyle="#01020a",t.fillRect(0,13,ae,216);const n=P(t,7,33,"#4b547e","#202641","#0e132c","#06091c");for(let r=1;r>=0;r--){let c=-e()*109;for(;c<ae;){t.save(),t.translate(c,1+e()*3+21*r);const i=73+e()*114;v(t,`M0 10 Q1 3 10 4 Q${i*.56} ${2-e()*3} ${i-6} 4
        Q${i} 4 ${i+1} 13 L${i-1} 24 Q${i-12} 29 6 27 Q-3 26 0 10Z`,n,Pe,3.2),m(t,`M7 8 Q${i*.36} 6 ${i-7} 8`,"#6b78a6",1.65),e()>.45&&m(t,`M${i*.74} 5 l-7 6 3 4 -7 9`,"#090c20",1.6),t.restore(),c+=i}}for(let r=0;r<72;r++)Sn(t,r*25,67+54*e(),16+e()*34,e()*6);t.fillStyle=P(t,30,148,"#01020a00","#01020a88","#01020a"),t.fillRect(0,30,ae,186);const a=t.createRadialGradient(0,0,3,0,0,80);a.addColorStop(0,"#050617eb"),a.addColorStop(1,"#05061700"),t.save(),t.translate(ae/2,8),t.scale(1,.095),t.fillStyle=a,t.fillRect(-80,-80,160,160),t.restore();const o=Z(t);o.wrapS=Qt,o.repeat.x=3,o.offset.x=-1;const s=E(o,ae*3,216,13);return s.position.set(164,-423,0),s}function Cn(){const e=z(224,366,2.5);e.translate(110,340);const t=P(e,-303,0,"#465076","#293255","#192142");m(e,"M0 0 L-2 -224 L2 -242 M-88 -156 L73 -156","#12172e",9),m(e,"M1 -33 L0 -193 M-5 -157 L73 -157","#54628c",2.6),v(e,"M-9 1 L-8 -13 L-5 -16 L-6 -21 L7 -21 L6 -14 L10 -10 L10 1Z M-8 -151 L-6 -161 L-10 -167 L0 -190 L11 -167 L6 -160 L9 -151Z",t,Pe,3.5),m(e,"M-8 -14 L5 -15 M-4 -167 L2 -182","#8193b2",1.8);function n(o,s,r,c,i){e.save(),e.translate(o,s),e.rotate(r);const l=c?78:62,u=P(e,-l,l,"#5b6988","#303c61","#192143");v(e,`M0 ${-l} L13 ${-l+28} L9 ${-l+32} L22 ${-l+45} L17 ${-l+55} L16 ${l-12} L8 ${l-9}
      L9 ${l-1} L0 ${l+6} L-10 ${l-2} L-7 ${l-9} L-18 ${l-14} L-18 ${-l+54}
      L-23 ${-l+45} L-9 ${-l+32} L-13 ${-l+28} Z`,u,"#111730",4),m(e,`M-9 ${-l+27} L0 ${-l+8} L-1 ${-l+27} M-15 ${-l+45} L0 ${-l+36} L16 ${-l+45}`,"#7d8db3",2.1),m(e,"M-13 30 L-13 -11 M12 -11 L13 29","#161e3b",2.3),m(e,i,"#a2adcb",3.3),e.restore()}n(43,-178,.022,!1,"M-8 17 L-8 0 Q0 -11 8 1 L8 17 M0 2 L0 8 M-9 -12 L-10 -17 M9 -12 L10 -17"),n(-50,-157,-.035,!1,"M-7 -2 A7 7 0 1 0 7 -2 A7 7 0 1 0 -7 -2 M-6 15 L6 15 M0 15 L0 23"),v(e,"M-67 -100 L-32 -100 L-30 -41 L-46 -22 L-66 -35Z",t,Pe,4),m(e,"M-57 -87 L-48 -63 L-40 -86 M-48 -63 L-48 -49 M-52 -84 L-44 -84","#a2adcb",3.3),n(4,-260,.58,!0,"M0 -27 L0 -23 M-9 -15 L9 -15 M-5 -6 L5 -6 M-6 27 L-6 14 Q0 5 6 14 L6 27 M0 15 L0 20");const a=E(Z(e),167,325,10);return a.position.set(371,-183,0),a.material.opacity=.82,a}function An(){const e=z(220,770,1.8);e.translate(140,760);for(let n=0;n<52;n++){e.save();const a=Math.max(0,7-n);e.translate(-a*a*1.75,-n*17+14*a),e.rotate(-Math.atan(a*.67)),e.scale(n%2?.59:1,1);const o="M-6 6 L-6 -6 C-6 -15 6 -15 6 -6 L6 6 C6 15 -6 15 -6 6Z";m(e,o,"#1a2344",6.3),m(e,o,"#536795",3),m(e,"M-4 -8 Q-3 -12 0 -12 M5 7 L5 2","#b3c1da",1.55),e.restore()}const t=E(Z(e),220,770,5);return t.position.set(610,-17,0),t.material.opacity=.56,t}function We(e,t){const n=B(1388+e),a=z(320,210,2);a.translate(157,197);for(let s=0;s<17;s++){a.save(),a.translate((n()-.5)*221,0),a.rotate(n()*1.1-.55),a.scale(s%2===0?1:-1,n()*.85+.41);const r=P(a,-126,0,"#9ba3bd","#636b92","#19213d"),c=s%4===0?"M-1 2 Q-27 -112 -1 -131 C21 -147 32 -106 16 -102 Q8 -100 8 -110 Q15 -110 14 -118 C8 -142 -20 -118 5 1Z":"M-3 4 Q-4 -80 25 -98 Q36 -103 34 -94 Q2 -67 5 2Z";v(a,c,r,"#10142d",3.1),a.restore()}const o=E(Z(a),320,210,9);return o.position.set(e,-230,0),o.scale.x=t,o}function $n(){const e=new Y;return e.add(Qn(),Cn(),An(),We(-258,1),We(676,-1)),e}const Tn=`uniform sampler2D uImage;
uniform float uAspect;
uniform float uTravel;
uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 uv = vUv - .5;
  vec2 crop = min(vec2(1.), vec2(uAspect * .5625, 1.778 / uAspect));
  vec2 point = uv * crop * (.78 + uTravel * .21) + vec2(.51, .492);
  vec3 cave = texture2D(uImage, point).rgb;
  float r = length(uv * vec2(1.02, .84) - vec2(-.012, -.12));
  float vignette = 1. - smoothstep(.12, .84, r);
  float beam = uv.x - uv.y * .63 + .025 * sin(uTime * .13);
  float rays = exp(-3. * abs(beam)) * (.45 + .15 * cos(39. * beam) + .055 * cos(101. * beam));
  vec3 color = cave * vec3(.69, .64, .72) * (.27 + vignette * .6);
  color += vec3(.14, .22, .27) * rays * vignette;
  color += vec3(.08, .137, .134) * exp(-20. * r * r) + vec3(.01, .013, .058);
  gl_FragColor = vec4(color, 1.);
}
`;function Pn(){const t=B(8692),n=new Float32Array(620*3);for(let r=0;r<620;r++)n.set([(t()-.5)*1480+164,t()*727-330,t()],r*3);const a=new we;a.setAttribute("position",new N(n,3));const o=new K({uniforms:{uTime:{value:0},uPixels:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixels;
      varying float vLight;
      varying float vDistance;
      void main() {
        vec3 p = position;
        p.x += sin(4. * p.x + uTime * .28) * 8.;
        p.y = mod(p.y + uTime * (2. + 10. * p.z) + 330., 727.) - 330.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        gl_PointSize = (2. + pow(p.z, 5.) * 19.) * uPixels;
        vLight = (.58 + .42 * cos(uTime * .68 + p.x * 17.)) * (1. - .65 * p.z);
        vDistance = p.z;
      }`,fragmentShader:`
      varying float vLight;
      varying float vDistance;
      void main() {
        float d = length(gl_PointCoord.xy - .5) * 2.;
        float halo = exp(-d*d*4.6) * .59;
        float dust = 1.2 * exp(-d*d*(29. - 9. * vDistance));
        gl_FragColor = vec4(vec3(.83,.92,1.), vLight * (halo + dust));
      }`}),s=new Je(a,o);return s.renderOrder=12,s.frustumCulled=!1,s}function _n(e){const t=new be,n=tt(1,1),a=D({fragmentShader:Tn,uniforms:{uAspect:{value:1},uImage:{value:Ze(e.ruins)},uTime:{value:0},uTravel:{value:0}}},1,1,1),o=$n(),s=Pn(),r=kn(e.sky);t.add(a,o,s,r.group);function c(i,l,u,p){const f=Xe(i,u),d=p/f.height;nt(n,u*f.height,f.height),n.position.set(f.x,-f.y,1e3);const w=i>1.2,y=b(.84,2.51,i);return r.shell.color.setRGB(.09+.91*y,.16+.84*y,.27+.73*y),o.visible=w,a.visible=w,s.visible=w,w&&(a.scale.set(f.height*u*1.001,f.height*1.001,1),a.position.set(f.x,-f.y,0),a.material.uniforms.uAspect.value=u,a.material.uniforms.uTravel.value=b(2.1,5.9,i),a.material.uniforms.uTime.value=l,s.material.uniforms.uTime.value=l,s.material.uniforms.uPixels.value=Math.min(5,d)),r.pose(dt(i),l),r.sky(i,l,f.initial,u,d),f}return{scene:t,camera:n,layout:c,background:a,eyes:r.eyes}}function Ne(e,t){const n=new Float32Array((e+1)*6),a=new Float32Array((e+1)*4),o=[];for(let u=0;u<=e;u++){a.set([u/e,0,u/e,1],u*4);const p=u*2;u<e&&o.push(p,p+1,p+2,p+1,p+3,p+2)}const s=new we,r=new N(n,3);s.setIndex(o),s.setAttribute("position",r),s.setAttribute("uv",new N(a,2));const c=new K({uniforms:{uTint:{value:t},uAlpha:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,side:ze,blending:J,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uTint;
      uniform float uAlpha;
      void main() {
        float a = abs(vUv.y - .5) * 2.;
        float aa = fwidth(vUv.y);
        float edge = (1. - smoothstep(.03, .106 + aa, a)) * min(1., .167 / max(.001, aa));
        float glow = exp(-a * 3.) * .59 + exp(-a * 12.);
        float weight = smoothstep(.0, .12, vUv.x) * (1. - smoothstep(.82, 1., vUv.x));
        gl_FragColor = vec4(uTint * glow + vec3(1.,.93,.79) * edge, weight * uAlpha);
      }`});c.forceSinglePass=!0;const i=new le(s,c);i.renderOrder=5,i.frustumCulled=!1;function l(u,p,f){if(i.visible=f>.001,!i.visible)return;c.uniforms.uAlpha.value=f;let d=u(0,0),w=d;for(let y=0;y<=e;y++){const h=y/e,g=y<e?u((y+1)/e,y+1):d,S=g[0]-w[0],M=g[1]-w[1],x=p*(.46+Math.sin(Math.PI*h)*.54)/Math.max(.1,Math.hypot(S,M)),[L,k,A]=d;r.setXYZ(y*2,L-M*x,k+S*x,A),r.setXYZ(y*2+1,L+M*x,k-S*x,A),w=d,d=g}r.needsUpdate=!0}return{mesh:i,trace:l}}const ge=[[0,0,20,31,36,38,16,11,-19,-8,15,-13,-19,0],[0,-10,-26,-48,-55,-70,-62,-37,-21,-22,-6,25,12,0],[0,-7,-18,-30,-39,-50,-56,-27,-10,-9,3,0,16,0],[0,4,18,22,48,65,32,29,27,24,16,28,46,0],[0,4,18,22,48,65,32,29,27,24,16,28,46,0],[0,-9,-12,3,11,17,24,28,29,23,42,19,14,0]];function Fn(){const e=new Y,t=B(57747),n=Ne(ge[0].length-1,new Se(1,.25,.11));e.add(n.mesh);const a=Array.from({length:14},(s,r)=>{const c=r<9?new Se(1,.12,.045):new Se(.2,.64,1),{mesh:i,trace:l}=Ne(34,c);e.add(i);const u=r%2?1.35+t()*.53:2.78+t()*.56,p=.029+t()*.065,f=t();return d=>{const w=d.frame,y=(f+(w+19)*p)%1,h=Math.sin(y*Math.PI),g=b(6,12,w)*(1-b(23,29,w)),S=(r<9?g:.51+.3*d.prelude)*h,M=u+Math.sin(.17*w+r)*.22;l(x=>{const L=735*(y-.44+x*.55),k=Math.max(1,L),A=Math.sin(k*.008+f)*57,$=M+Math.sin(k*.003+r)*.23;return[Math.cos($)*k,Math.sin($)*k,A]},3+f*4.5,S)}});function o(s){const r=s.frame;if(e.position.set(s.x,s.y,0),e.visible=r<31,!e.visible)return;const c=.43*b(5.8,7,r)*(1-b(7,8,r))+b(12,13.8,r)*(1-b(16,18.5,r))+.7*b(19,20,r)*(1-b(22,24,r))+b(24,25.8,r)*(1-b(26.5,28,r)),i=Math.abs(r-12)%(ge.length-1),l=2.163+.02*Math.sin(.47*r)-.15*s.portrait;n.trace((u,p)=>{const f=Q(ge[Math.floor(i)][p],ge[Math.ceil(i)][p],i%1),d=u*773;return[Math.cos(l)*d-Math.sin(l)*f,Math.sin(l)*d+Math.cos(l)*f,-.05*d]},9+c*21,c);for(const u of a)u(s)}return{group:e,pose:o}}const j="#141944",ue="#fff9e7",_e="#eac998";function U(e,t,n,a,o,s,r){const[c,i]=t,[l,u,p,f]=n,[d,w]=a,y=`M${c} ${i} C${l} ${u} ${p} ${f} ${d} ${w}`,h=w-i,g=c-d,S=o/Math.max(1,Math.hypot(h,g)),M=h*S,x=g*S,L=y+` C${p+M} ${f+x} ${l+M*1.6} ${u+x*1.6} ${c+M*.5} ${i+x*.5}Z`;v(e,L,s,"#22367a",.35),r&&m(e,y,r,Math.min(1.4,o*.18))}function zn(e,t,n){const{frame:a,prelude:o}=t,s=P(e,56,131,"#283785","#1656b1","#1c3985","#101f55"),r=P(e,47,106,"#5266bd","#21439b","#1d62b9","#43bcf6"),c=Math.sin(a*.47+.24),i=13*o+n;v(e,"M32 59L41 60Q44 75 45 87L50 108L54 116L50 115L46 108L40 91L33 76Z","#263171",j,.72),v(e,"M36 56Q45 59 47 75L53 88Q60 98 63 106L67 112Q67 116 64 114L60 111L54 99L46 92L35 74Z","#22235b",j,.72),m(e,"M45 74L52 87L61 105L66 113 M47 89L50 90L54 85","#fff1dd",1.15),m(e,"M60 105L62 105 M61 107L63 107 M46 104L49 106",_e,.76);for(let p=0;p<6;p++){const f=Math.sin(a*.53-p*.86),d=34+p*1.36,w=30+8.8*p+i*.78+7.8*f,y=119-7.1*p+n+3.7*Math.cos(2.14*p+a*.49),h=d-6.5+4.7*f,g=33+p*4.6+5*f+6*o;U(e,[d,58],[h,72,g,y-9+5*f],[w,y],3.4+2.7*Math.sin(p+.6)**2,p%2?s:"#233582",p===3?"#63b4ff":"")}const l=28+8*Math.sin(a*.5-.58)+15*o,u=128+7*c+2*n;U(e,[32,58],[39,81,12+i,99],[l,u],3.6,s,"#486db8"),U(e,[34,64],[31,80,33+n,98],[44+i,115+6*c],5.6,s,""),U(e,[36,58],[26,89,53+i,97],[60+i,111],7.7,r,"#91e1ff"),U(e,[43,59],[54,76,60+3*c,78],[73+i,80+n],4.7,s,""),m(e,`M32 66 Q25 86 ${15-4*c} ${93+n}`,"#bbaf95",.66)}function Zn(e,t,n){const{frame:a,prelude:o}=t,s=P(e,19,96,"#f9f6de","#9ab8f6","#586ec9","#3269b1","#a1deff"),r=P(e,24,102,"#9ab1f8","#363e98","#2d3287","#285fb4"),c=Math.sin(a*.46-1.4),l=57+(n+17*o),u=45+3.8*Math.sin(a*.49),p=65+n*.53+5*o;U(e,[23,26],[37,36,46+n,u+4],[l,u],2.9,r,"#aec8ff"),U(e,[24,27],[33,40,51+n,42],[l+8,u+13],3.6,r,"#9cbbff"),U(e,[23,27],[38,38,45,56],[l-1,60+n],3.1,r,""),U(e,[24,27],[40,41,54,76],[l+8,89-7*c],6.4,r,"#b9dbff"),U(e,[21,27],[19,54,51+6*c,61],[p,112+n],8.9,r,ue),U(e,[24,26],[39,49,44+n,59],[p+3,113],2.3,s,"#fff2d9"),U(e,[27,28],[41,48,57+n,61],[l+1,76+7*c],1.6,s,"#fbf9ff"),m(e,`M25 30 C28 58 ${48+n} 61 ${p} 110`,"#c9dcff",.72),m(e,`M26 25 Q39 40 ${l} ${u-2}`,"#9caff3",.5);const f=e.createRadialGradient(23,25,0,22,25,8);f.addColorStop(0,`rgb(${83+83*o} ${94+102*o} ${164+74*o})`),f.addColorStop(.63,"#788fd6"),f.addColorStop(1,"#fff8ea"),v(e,"M16 28Q14 22 19 20Q24 17 28 24L30 29L27 28L28 33L24 30L21 34L18 30L16 32Z",f,j,.67),v(e,"M15 25L18 21L19 25L20 28L16 28Z","#f2dbc7","#273052",.33),m(e,"M16 22Q20 17 26 21L31 29 M22 20L24 25L28 28 M20 27L19 31","#fffff5",1.02),m(e,"M15 21L12 17L17 19L18 16L21 19L26 18L24 21 M17 30Q24 33 29 29","#ffdf9d",.9),m(e,"M17 30Q23 34 29 29",ue,1.7)}function On(e,t){const{frame:n,prelude:a}=t,o=Ye(n,[[5,0],[12,.14],[14,0],[17,.35],[20,1],[23,.48],[25,0],[30,.3]]),s=Math.sin(n*.48)*3+Math.sin(n*.83)*1.2,r=P(e,0,71,"#fff8cb","#effaff","#798dcc","#283d84"),c=P(e,34,95,"#263164","#1f3889","#394fc0","#10225c");v(e,"M0 0L3 12L12 24L10 25L1 13Z",ue,"#98ccff",.55),v(e,"M3 9L8 12L11 10L9 14L15 16L8 16L0 24L4 15L-1 12Z",_e,"#674d63",.6),m(e,"M7 15L15 28",j,2.2),m(e,"M6 16L14 29",ue,.65),v(e,"M11 17Q9 12 6 14L6 17Q8 20 11 21L16 33L23 38L26 31L18 27L15 22Z",r,j,.85),zn(e,t,s);const i=1+7*o-12*a,l=56+6*o+s*.8;v(e,`M20 32 Q14 35 12 48 Q11 53 ${i-4} ${l}
    l-3 5 6 -1 4 3 Q19 62 23 46 L27 38Z`,c,j,.9),m(e,`M20 34Q14 38 14 48Q11 54 ${i-4} ${l}`,"#c6e7ff",1.4),m(e,`M${i+1} ${l} l2 4 -1 5`,"#ffd697",1.1),v(e,"M16 34 L26 30 Q37 33 34 42 Q35 50 42 55 L52 76 Q42 72 34 63 Q24 69 26 81 Q22 70 27 56 Q31 49 20 43Z",c,j,1.1),v(e,"M25 34L30 37L33 49L41 55L46 70L36 61L31 53L29 46Z",ue,"#defaff",.55),m(e,"M22 46L32 53L39 51 M27 57Q34 53 41 57 M26 60Q21 71 19 82",_e,.88),v(e,"M20 44Q21 55 18 60Q28 50 24 39Z","#96c2ff",j,.58),Zn(e,t,s)}function En(){const e=z(152,166,4),t=Z(e),n=E(t,152,166,8);function a(o){const{frame:s,x:r,y:c,zoom:i,prelude:l}=o;e.clearRect(0,0,152,166),e.save(),e.translate(42,15),On(e,o),e.restore(),t.needsUpdate=!0,n.position.set(r+34*i,c-68*i,0),n.scale.setScalar(i);const p=(.75*(1-b(0,3,s))+.17*b(4,6,s))*(1-l);n.material.opacity=(1-p)*(1-b(30,31,s))+b(37,38,s),n.material.color.setScalar(.9+.1*l)}return{mesh:n,pose:a}}const He=[[645,485,.055,0,51,.27],[645,485,.055,0,51,.27],[649,480,.09,0,166,.19],[650,488,.22,0,217,.12],[652,491,.29,183,245,.045],[654,482,.47,213,271,.058],[655,483,.52,268,304,.046],[655,485,.56,340,368,.035],[656,488,.62,392,602,.025],[657,489,.74,410,700,.024],[658,492,.81,506,814,.019],[658,494,.87,584,858,.016],[658,494,.88,613,876,.014],[658,494,.94,645,900,.012],[660,495,.95,681,910,.013],[661,495,.96,704,910,.012],[661,495,.96,704,910,.012],[662,496,.98,730,944,.009],[662,497,1,743,950,.008],[662,498,1,761,965,.007],[662,499,1,782,995,.006],[662,500,1,785,995,.006],[662,500,1,800,1e3,.006],[663,502,1,806,1e3,.007],[663,503,.98,822,1024,.007],[664,503,.98,840,1024,.007],[665,503,.88,870,307,.018],[665,504,.65,890,560,.031],[665,505,.53,910,43,.049],[665,505,.4,920,72,.091],[667,507,.24,937,159,.22],[668,508,0,0,142,.38],[668,510,0,0,136,.41],[591,335,0,0,208,.32],[656,478,0,0,455,.24],[661,496,0,0,548,.22],[665,520,0,0,690,.2],[670,534,0,0,750,.16],[675,542,0,0,800,.05],[678,554,0,0,800,.018],[683,570,0,0,800,.014],[689,584,0,0,800,.009],[694,602,0,0,800,.006],[698,618,0,0,800,.005],[704,637,0,0,800,.004],[704,637,0,0,800,.004],[710,660,0,0,800,.008]],re=720;function Rn(e){for(const t of[0,15,44])if(e>=t&&e<t+2)return t+Math.max(0,e-t-1)*2;return e}function Un(e,t){const n=Rn(e),a=Ke(e,0,qe),o=S=>{const M=Math.floor(a);return Q(He[M][S],He[Math.ceil(a)][S],a-M)},s=1-b(-11,0,n),r=b(qe,De,n),c=b(50.5,De,n),i=re*t,l=b(-18,-7,n),u=1-b(.48,1.43,t),p=Q(o(0)-640,-44+l*14,s)*(1-u*.66),f=Q(360-o(1),122-l*31,s)+u*30,d=Ye(n,[[-18,1.89],[-12,1.68],[-6,1.28],[0,1.1],[5,1],[26,.96],[31,1.13],[37,1.38],[42,1.7],[46,1.84],[58,1]]),w=Q(o(3),182+l*70,s),y=Q(o(2),.83,s),h=Q(o(4),180,s),g=Q(o(5),.015,s)+r*.14;return{frame:n,x:p,y:f,width:i,prelude:s,portrait:u,zoom:d,radius:w,sky:y,tip:h,blur:g,ending:r,white:c}}const pe=`varying vec2 vUv;
uniform vec2 uView;
uniform vec2 uOrigin;
uniform float uFrame;
uniform float uPrelude;
uniform float uEnding;
uniform float uPortrait;
uniform sampler2D uNoise;

const vec3 ICE = vec3(.23, .58, 1.);
const vec3 PEARL = vec3(1., .91, .75);
const vec3 CYAN = vec3(.27, .93, 1.);
const vec3 SKY = vec3(.035, .085, .32);

float sat(float x) {
  return clamp(x, 0., 1.);
}

float ramp(float a, float b) {
  return smoothstep(a, b, uFrame);
}

float gate(float a, float b, float c, float d) {
  return ramp(a, b) * (1. - ramp(c, d));
}

float firstImpact() {
  return gate(3.49, 3.95, 4.22, 4.81);
}

float bell(float x) {
  return exp(-x * x);
}

vec2 rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

float noiseAt(vec2 uv) {
  return texture2D(uNoise, uv).r;
}

float cloud(vec2 uv) {
  return noiseAt(uv) * .61 + noiseAt(uv * 1.93) * .26 + noiseAt(uv * 4.14) * .13;
}

float starburst(vec2 p, float strength) {
  float r = length(p);
  float glare = exp(-r * .064) + .39 * exp(-r * .017);
  float beam = exp(-abs(p.y) * 1.28 - abs(p.x) * .008);
  float vertical = exp(-abs(p.x) * 1.56 - abs(p.y) * .012);
  return (glare + beam + vertical) * strength;
}
`,In=`uniform float uTip;

// A moving pair of breaking light fronts. S is distance along a ray, D is
// distance from its curved axis. The eddy coordinates travel with the front.
vec3 wave(vec2 p, float side, float charge) {
  float s = p.x * side;
  if (s <= 0.) return vec3(0.);
  float reach = sat(s / 660.);
  float slope = mix(.36, .067, charge) + .048 * sin(uFrame * .6);
  float curve = s * (slope + .000095 * s) + 18. * sin(s * .0054) * charge;
  if (side > .0) {
    curve = s * (.72 + charge * .11 + s * .00081 * charge) - 21. * sin(s * .013);
  }
  vec2 uv = vec2(s * .00032 - uFrame * .021, (p.y - side * curve) * .00116);
  float eddy = cloud(uv + side * .28);
  float nick = (eddy - .48) * (6. + 21. * reach);
  float d = p.y - side * curve + nick;
  float w = (3. + min(s * (.043 + .119 * charge), 81.)) * (.82 + .25 * eddy);
  float edge = abs(d) - w;
  float branch = abs(d + w * 1.7) - w * .17;
  float glow = exp(-abs(edge) * .026);
  float cuts = smoothstep(.36, .42, eddy + .18 * sin(d / w * 2.8));
  float dark = sat(1. - reach * (1.05 - .48 * charge)) * (side > 0. ? .94 : .68 + charge * .4);
  float crest = (1. - smoothstep(-.6, 1., edge)) * (.73 + .27 * cuts);
  crest += (1. - smoothstep(.0, 2., branch)) * smoothstep(.43, .55, eddy);
  vec3 sheen = mix(vec3(1., .99, 1.), vec3(.44, .75, 1.), reach * .83);
  return (sheen * crest + ICE * glow * .22) * dark;
}

// Broad dark fins open behind the crystal. Each edge splits into smaller
// strips where the angular noise crosses a threshold.
float fin(vec2 p, float angle, float width, float bend) {
  vec2 q = rotate(p, -angle);
  if (q.x < .0) return 0.;
  float u = q.x;
  float v = q.y / (u + 1.);
  float shear = bend * sin(u * .0053 + uFrame * .137);
  float n = cloud(vec2(u * .000195 + uFrame * .006, v * .154 + .53));
  float d = (v + shear) / width + (n - .5) * (.36 + .53 * ramp(15., 23.));
  float fringe = .44 * n + .15 * sin(d * 7. + n);
  return 1. - smoothstep(.76 + fringe, .79 + fringe, abs(d));
}

vec3 petals(vec3 sky, vec2 p, vec2 blade) {
  float f = uFrame;
  float split = ramp(14., 24.);
  float t = gate(6., 13., 30., 31.);
  float till = gate(16., 21., 25., 29.);
  float r = length(p);
  float left = fin(p, 2.78 + .056 * sin(.32 * f), .109 + .05 * sin(.52 * f), .092);
  float leftEdge = fin(p, 2.89 + .024 * f / 25., .065, .096);
  float vane = fin(p, 1.69 - .072 * sin(.4 * f), .146 - .076 * split, -.106);
  float glass = fin(p, 1.84, .23 + .12 * till, .02);
  float reflection = fin(p, 2.22 + .2 * split, .45, .05);
  float fall = exp(-r * .001);
  float tone = .21 + .62 * fall;
  vec3 deep = vec3(.043, .033, .153);
  vec3 edge = vec3(.12, .37, 1.);
  vec3 iris = mix(vec3(.21, .26, 1.), vec3(.59, .65, 1.), split);
  float glint = .42 + .51 * sin(.018 * blade.x - .24 * f);
  sky += iris * glass * fall * (.26 + .28 * till);
  sky = mix(sky, mix(deep, iris, .32 + .17 * glint), t * reflection * .47);
  float flow = cloud(vec2(atan(p.y, p.x) * .088 - .004 * f, r * .000069 + f * .003));
  float shoulder = -.15 * (p.y - 360.) + p.x + 430. + 60. * flow;
  float wing = smoothstep(105., 233., p.y) * (1. - smoothstep(-27., 13., shoulder));
  sky = mix(sky, vec3(.036, .024, .142), gate(17., 21., 25., 29.) * wing * .89);
  sky = mix(sky, deep * tone, t * max(vane, left) * (.51 + .34 * flow));
  sky = mix(sky, edge * tone, t * leftEdge * (.56 - .46 * split));
  sky += t * ICE * fall * flow * .91 * fin(p, 2.83 + .11 * split, .026, .085);
  sky += t * vec3(.17, .35, .83) * flow * fin(p, 1.55 + .09 * sin(.32 * f), .024, .09);
  sky += edge * .55 * t * fin(p, 1.312 + .15 * split, .009, -.085);
  return sky;
}

vec3 discharge(vec3 sky, vec2 p) {
  float f = uFrame;
  float activeTime = (1. - uPrelude) * (1. - ramp(30.1, 31.));
  float angle = 2.163 + .02 * sin(.47 * f) - .15 * uPortrait;
  vec2 q = rotate(p, -angle);
  float s = max(0., q.x);
  float rise = smoothstep(0., 6., s);
  float red = gate(10.3, 11.15, 25., 27.);
  float purple = gate(17., 21., 26., 28.);
  float lit = gate(3., 5.8, 8.4, 12.);
  float pressure = ramp(1., 6.);
  float collapse = ramp(24.9, 28.5);
  float shock = gate(26., 28., 29., 31.);
  float opening = gate(-5., 3., 10., 13.2);
  vec3 color = sky;

  if (f > 5.9) {
    color = petals(color, p, q);
  }
  if (f < 15. || f >= 26.) {
    float wake = opening * (1. - .15 * pressure) + shock * .76 + .5 * (1. - ramp(-2., 2.));
    color += wave(p, 1., pressure * (1. - collapse)) * wake;
    color += wave(p, -1., pressure * (1. - collapse)) * wake;
    float detonation = bell((f - 6.3) / 2.15);
    float sweep = 68. + 28. * (f - 5.) * (f - 5.);
    vec2 center = p - vec2(-sweep, 24. + .21 * sweep);
    color += vec3(.74, .86, 1.) * (exp(-length(center) * .01) * detonation * .83);
    color += vec3(.42, .78, 1.) * exp(-length(p - vec2(-55., 102.)) / 179.) * lit * .46;
  }

  float a = q.y / max(1., s);
  float n = cloud(vec2(a * .086, s * .0001 - f * .005));
  float widening = gate(5., 10.5, 19., 26.);
  float wall = .171 - .118 * purple + .031 * widening;
  float ripple = .009 * sin(s * .013 + f * .21) + .038 * (n - .5);
  float edge = (abs(a + ripple) - wall) * s;
  float body = (1. - smoothstep(-.45, .67, edge)) * rise * ramp(5., 10.5);
  float seam = exp(-abs(edge) * .15);
  float hot = exp(-abs(q.y) / max(20., s * .44));
  vec3 violet = mix(vec3(.114, .043, .179), vec3(.146, .061, .47), purple);
  vec3 shade = mix(violet * 2., violet, smoothstep(.04, .085, abs(a)));
  shade += vec3(.13, .26, .65) * (seam * .76 + step(.16, a) * .24);
  shade *= 1. - .44 * smoothstep(180., 720., s);
  color = mix(color, shade, body);
  float fire = gate(9.8, 11.8, 25., 27.5);
  float veinWidth = mix(.062, .009, smoothstep(10., 24., f)) * s + 1.3;
  float vein = (1. - smoothstep(.0, 1.3, abs(q.y) - veinWidth)) * rise;
  float far = smoothstep(10., 500., s);
  vec3 crimson = mix(vec3(1., .57, .75), vec3(.93, .21, .146), far);
  crimson = mix(crimson, vec3(1., .29, .52), purple * .68);
  float lightning = bell((f - 11.35) / .85) + bell((f - 15.) / 1.3);
  vec3 surround = mix(vec3(1., .02, .13), vec3(.95, .07, .71), purple);
  color += surround * exp(-abs(q.y) / 69.) * fire * rise * (.4 + lightning * .27);
  color = mix(color, crimson * (1. + lightning * .37) * (.81 + n * .34), vein * fire);
  color += vec3(.43, .06, .32) * red * exp(-length(p) / 128.);
  color += vec3(.61, .64, .87) * purple * hot * rise * step(.053, abs(a)) * (.42 + .36 * n);
  float thin = abs(a) - .108;
  color += vec3(.77, .86, 1.) * exp(-abs(s * thin) * .44) * purple * rise * .7;

  // The flare grows into a spike, is swallowed by the red crystal, then
  // contracts into an ellipsoid over the hand before the second impact.
  float axial = (s / max(1., uTip)) * 2. - 1.;
  float width = min(49., 15. + uTip * .102) * sqrt(max(0., 1. - axial * axial));
  float remnant = gate(27., 28., 29., 31.);
  float speed = smoothstep(4., 10., f) * (1. - ramp(22., 26.));
  float taper = min(102., s * .163);
  width = mix(width, taper, speed * ramp(7., 10.));
  width *= 1. - .76 * bell((f - 7.) * 1.22);
  float scratch = (n - .5) * 10.8 * speed;
  float core = (1. - smoothstep(-.4, 1., abs(q.y + scratch) - width)) * rise;
  core *= 1. - smoothstep(1., 1.02, axial);
  float crystal = (1. - ramp(10., 11.) + ramp(25., 26.4));
  float first = 1. - ramp(2., 6.);
  float halo = bell(q.y / (width + 37.)) * rise * bell(s / (uTip + 44.));
  color += mix(vec3(.31, .66, .99), vec3(1., .83, .81), collapse) * halo * crystal * .42;
  float cool = gate(7., 9., 11., 12.) * smoothstep(303., 750., s);
  vec3 ivory = mix(vec3(1., .986, .953), vec3(.47, .62, .89), cool);
  color = mix(color, ivory, crystal * core);
  color += first * fin(p, 2.35, .122, .11) * smoothstep(60., 100., s) * bell(s * .0052) * CYAN;
  color += first * fin(p, 1.92, .18, .018) * bell((s - 106.) * .019) * vec3(.7, 1., 1.);
  color += CYAN * first * bell(length(p - vec2(-42., 96.)) * .012) * .93;
  if (f > 25.) {
    float lingering = smoothstep(63., 280., s) * (1. - smoothstep(0., 6., abs(q.y) - 6.));
    float rebound = gate(26.9, 28., 29., 30.7);
    color += PEARL * rebound * rise * smoothstep(43., 93., s)
      * (1. - smoothstep(.078, .11, abs(a))) * 1.55;
    color = mix(color, vec3(.9, .16, .13), (shock + remnant * .23) * lingering * .4);
    color += vec3(.85, .84, 1.) * exp(-length(p) * .003) * shock * .19;
    float returnBlow = smoothstep(119., 205., s) * (1. - smoothstep(.014, .079, abs(a)));
    color = mix(color, vec3(.81,.12,.09), returnBlow * gate(29., 30., 30.7, 31.) * .78);
  }
  return mix(sky, color, activeTime);
}
`,qn=`uniform sampler2D uSky;
uniform float uExposure;

// A low-angle wave in front of the distant clouds. Its moving crest occludes
// the far end of the horizon without covering the sword hand.
vec3 tide(vec3 sky, vec2 p, float energy) {
  float advance = ramp(8., 23.);
  float x = p.x + 3. * uFrame - 61.;
  float h = p.y + 220. - x * (.47 + .00024 * x + .048 * advance);
  if (h > 175.) return sky;
  float t = .0025 * uFrame;
  float shift = cloud(vec2(x * .00023 - t, .53 + .07 * t));
  vec2 flow = vec2(x * .00035 - t, h * .00081 + .13);
  float foam = cloud(flow);
  float spray = cloud(flow * 4. + t);
  h += (shift - .51) * 53. + (foam - .5) * 22. + (spray - .5) * 9.;
  float light = exp(-abs(h) / 46.) * (.3 + .91 * foam);
  float edge = bell((h + (spray - .48) * 36.) / 6.5);
  float splash = light * smoothstep(.48, .79, foam + .21 * (spray - .5));
  float far = smoothstep(115., 584., p.x);
  vec3 base = mix(vec3(.046, .104, .29), vec3(.028, .036, .067), far);
  base += vec3(.045, .095, .24) * light * (1. - .67 * far);
  base += vec3(.017, .04, .15) * advance;
  vec3 ridge = mix(base, sky, smoothstep(-1., 1., h));
  ridge += vec3(.51,.72,1.) * splash * (.37 + 1.8 * edge);
  ridge += ICE * (.12 + .47 * advance) * smoothstep(0., 45., h) * exp(-abs(h) / 100.) * .33;
  return mix(sky, ridge, energy);
}

void main() {
  if (uFrame >= 31.) {
    gl_FragColor = vec4(0., 0., 0., 1.);
    return;
  }
  vec2 p = (vUv - .5) * uView - uOrigin;
  float f = uFrame;
  float r = length(p);
  float arc = 1. - uPrelude;
  float angle = atan(p.y, p.x);
  float t = sat((f + 18.) / 48.);
  float roll = .045 * sin(t * 5.1) - .06 * uPrelude + .14 * ramp(14., 26.);
  vec2 uv = (vUv - .5) * uView;
  uv = rotate(uv, roll);
  float size = max(1., uView.x / 1280.);
  uv = uv / vec2(1280., 720.) / size;
  uv = uv * (.74 + .13 * sin(2.9 * t));
  uv += vec2(.55 - .042 * t, .448 - .047 * t);
  vec2 pulse = p / vec2(1280., 720.);
  float flash = gate(1., 6., 8., 13.);
  float charge = gate(11., 18., 22., 31.);
  uv += pulse * (flash * .065 - .055 * charge);
  uv.y = .001 + .5 * (sqrt(uv.y * uv.y + .0036) + uv.y);
  uv.x = 1. - abs(1. - abs(uv.x));
  float launch = gate(2., 5., 8., 12.);
  vec3 surges = texture2D(uSky, uv, 1.35 * launch + .92 * charge).rgb;

  // The storm is visible only where the sword lights up the cloud layers.
  float falloff = mix(510., 1080., uExposure);
  float spot = bell(length(p * vec2(1., .82)) / falloff);
  float edge = smoothstep(.3, .89, length(vUv - .5));
  vec3 sky = mix(vec3(.036, .057, .135), vec3(.014, .013, .037), edge + arc * .16);
  float pane = smoothstep(.09, .86, surges.b) * charge * .22;
  vec3 sea = mix(pow(surges, vec3(1.16, 1.52, 1.6)), surges.b * vec3(.38, .56, .81), .25 + pane);
  sea *= vec3(.84, .91, .96) * (1. - edge * .44);
  sky = mix(sky, sea, min(1., uExposure * (spot + .4 * uExposure)));
  float veil = smoothstep(.36, .51, length((vUv - .5) * vec2(1.17, .43)));
  sky = mix(sky, vec3(.032,.032,.068), (.3 + .55 * veil) * launch);
  float bend = p.x - .0007 * p.y * p.y - 354. + .31 * p.y;
  float hollow = smoothstep(4., 181., bend);
  sky = mix(sky, vec3(.04,.091,.225), hollow * gate(10., 14., 21., 28.) * .78);
  float shimmer = .5 + .5 * cos(17. * angle + 3. * sin(11. * angle + t)) * cos(7. * angle);
  float shaft = (.046 + shimmer * .15) * exp(-r * .0033);
  sky += ICE * (shaft + .16 * exp(-r * .008)) * (1. - .58 * charge - .45 * launch);
  sky += SKY * exp(-length(p - vec2(-143., 328.)) / 260.) * (1. - uExposure);
  // Two distant lights in the cover, pulled towards the tip as the portal fills the screen.
  vec2 lens = rotate(p, -.51);
  float bow = lens.y + .00056 * lens.x * lens.x;
  float dawn = bell(bow / 140.) + .24 * bell(bow / 21.);
  sky += vec3(.42, .61, .87) * dawn * uPrelude * .58;
  sky += vec3(.12, .17, .23) * exp(-r * .0034) * uExposure * (1. - .72 * charge);
  sky = discharge(sky, p);
  if (f > 5.) {
    sky = tide(sky, p, gate(5., 9., 25., 29.));
  }
  float closing = gate(23.7, 27.3, 30., 31.);
  float shadow = smoothstep(115., 498., length(p * vec2(1., .62)));
  sky *= 1. - .78 * shadow * closing;
  float fall = smoothstep(.39, .54, length((vUv - .5) * vec2(1.12,.51)));
  sky = mix(sky, vec3(.028,.03,.046), fall * launch * .92);
  sky *= 1. - .11 * gate(19., 21., 26., 27.);
  sky = mix(sky, vec3(.038, .064, .218), ramp(30., 31.));
  gl_FragColor = vec4(sky, 1.);
}
`,Dn=`uniform float uRadius;
uniform float uPower;
varying vec2 vPoint;

void main() {
  float angle = atan(vPoint.y, vPoint.x);
  float r = length(vPoint);
  float distance = (r - 1.) * uRadius;
  vec2 flow = vec2(angle * .112 - uFrame * .044, r * .29 - uFrame * .032);
  float eddy = cloud(flow);
  float scratch = noiseAt(vec2(angle * .14 + uFrame * .02, r * 1.24));
  float hot = smoothstep(.38, .78, eddy);
  float current = pow(hot, 3.);
  float d = distance + (eddy - .5) * (8. - ramp(9., 15.) * 6.5) * hot;
  float vapor = exp(-abs(d) * .015) * (.22 + hot * .6);
  float edge = exp(-abs(d) * mix(.046, .23, ramp(7., 17.)));
  float wire = bell(d / max(2.4, fwidth(distance)));
  float curl = bell((d + 15. + eddy * 24. + sin(angle * 9. + uFrame * .85) * 23.) / 8.);
  float water = gate(3., 5., 17., 26.);
  float jet = max(0., .5 - abs(scratch - .5)) * hot * exp(-abs(d + 19.) / 15.) * water;
  vec3 blue = vec3(.055, .43, .98);
  float spread = ramp(9., 16.);
  vec3 layer = blue * vapor * (1. - spread * .33) + CYAN * (edge * .68 + jet);
  layer += vec3(.94, .98, 1.) * (wire + .67 * current * exp(-abs(d) * .091));
  layer += vec3(.42, .91, 1.) * (curl * hot * water + .55 * jet);
  float front = 1. - ramp(8., 13.) * smoothstep(-.08, .16, vPoint.y);
  layer *= front * (.43 + .71 * hot + .17 * water + .21 * uPrelude);
  layer *= 1. - .34 * water;
  layer += vec3(.92, .98, 1.) * wire * .42 * spread * front;
  gl_FragColor = vec4(layer, uPower * smoothstep(.43, .72, r) * (1. - smoothstep(1.14, 1.45, r)));
}
`;function Bn(){const t=B(14159265),n=Uint8Array.from({length:16384},()=>t()*255),a=new At(n,128,128,$t);return a.magFilter=a.minFilter=Tt,a.wrapS=a.wrapT=Pt,a.needsUpdate=!0,a}function Gn(e){const t={uView:{value:new X},uOrigin:{value:new X},uNoise:{value:Bn()},uFrame:{value:0},uPrelude:{value:0},uEnding:{value:0},uPortrait:{value:0}},n=D({uniforms:{...t,uSky:{value:Ze(e)},uExposure:{value:1},uTip:{value:0}},fragmentShader:pe+In+qn},1,1,1),a=new le(new Ct(.42,1.48,384,1),new K({transparent:!0,depthTest:!1,depthWrite:!1,blending:J,uniforms:{...t,uRadius:{value:1},uPower:{value:0}},vertexShader:`
      varying vec2 vPoint;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vPoint = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:pe+Dn}));a.renderOrder=3,a.rotation.order="ZXY";function o(s){const{x:r,y:c,frame:i,width:l,sky:u,prelude:p,radius:f}=s;t.uFrame.value=i,t.uView.value.set(l,re),t.uOrigin.value.set(r,c),t.uPrelude.value=p,t.uEnding.value=s.ending,t.uPortrait.value=s.portrait,n.scale.set(l,re,1),n.material.uniforms.uExposure.value=u,n.material.uniforms.uTip.value=s.tip;const d=b(6,14,i);a.material.uniforms.uRadius.value=f,a.material.uniforms.uPower.value=Q(b(3.6,5,i)*(1-b(21,27,i)),.62,p),a.visible=f>1&&a.material.uniforms.uPower.value>0,a.rotation.set(Math.acos(.386-d*.038),0,.54+p*.12,"ZXY"),a.scale.setScalar(f),a.position.set(r-f*(.115+.133*d),c+f*(.056-.031*d),0)}return{uniforms:t,background:n,ring:a,update:o}}const jn=[[465,312,100,0,142,0],[263,98,147,0,161,0],[566,341,261,0,326,0],[538,327,397,0,456,0],[742,237,809,0,817,0],[715,328,834,0,921,0],[910,143,999,0,1009,0],[897,168,1018,0,1036,0],[938,251,1251,0,1280,18],[954,309,1280,137,1280,153],[933,339,1280,227,1280,263],[914,417,1280,351,1280,378],[1020,468,1280,460,1280,470],[1057,479,1280,476,1280,481],[924,542,1280,609,1280,636],[823,585,1063,720,1024,720],[741,674,766,720,759,720],[719,629,757,720,739,720],[653,557,655,720,650,720],[432,608,255,720,213,720],[163,540,0,579,0,573],[268,514,0,549,0,542],[262,462,0,460,0,453],[352,427,0,405,0,385],[273,393,0,352,0,336],[331,400,0,334,0,312],[228,352,0,269,0,249],[429,365,0,216,0,158],[455,358,0,147,0,57]];function Vn(e,t){const n=[];for(const[s,r,c,i,l,u]of jn)n.push(s,r,0),n.push(2*c-s,2*i-r,0),n.push(2*l-s,2*u-r,0);const a=new we;a.setAttribute("position",new N(new Float32Array(n),3));const o=new le(a,new K({uniforms:{...e,uQuiet:t},transparent:!0,depthTest:!1,depthWrite:!1,side:ze,vertexShader:`
      uniform vec2 uView;
      uniform vec2 uOrigin;
      void main() {
        vec2 local = (position.xy - vec2(652., 491.)) / vec2(1280., -720.);
        gl_Position = vec4(2. * (local + uOrigin / uView), 0., 1.);
      }
    `,fragmentShader:pe+`
      uniform float uQuiet;
      void main() {
        gl_FragColor = vec4(vec3(.985), firstImpact() * (1. - .58 * uQuiet));
      }
    `}));return o.material.forceSinglePass=!0,o.frustumCulled=!1,o.renderOrder=2,o}const Wn=`attribute vec4 aMotion;
uniform float uFrame;
uniform float uPrelude;
uniform vec2 uOrigin;
uniform vec2 uView;
varying vec2 vPoint;
varying vec4 vLight;

void main() {
  float z = aMotion.z;
  float f = uFrame;
  float t = fract((f + 18.) * (.028 + .097 * z) + aMotion.w);
  float fade = sin(t * 3.141593);
  float p = smoothstep(4., 9., f) * (1. - smoothstep(25., 30., f));
  float frequency = 2.2 * aMotion.x - 1.1;
  vec2 start = vec2(frequency * 910., t * 1250. - 477.);
  vec2 axis = normalize(vec2(-.28 * frequency, 1.));
  float scale = mix(.23, 1.78, z);
  float width = max(3.8, (1.6 + pow(aMotion.y, 8.) * 6.) * scale);
  float height = (15. + aMotion.y * aMotion.y * 161.) * z * scale;
  float intensity = p * .57;
  vec3 color = vec3(.47, .67, 1.);
  if (aMotion.y < .73) {
    float phase = aMotion.x * 6.283185 + .037 * f;
    axis = vec2(cos(phase), sin(phase));
    float d = (t * t * 690. + 69.) * scale;
    start = d * axis;
    height = (uPrelude * 16. + 133. * p) * z * z * .66 + 4.;
    width = 1.3 + pow(aMotion.z, 5.) * 17.;
    intensity = (.44 * p + .6 * uPrelude) * fade;
    color = vec3(.09,.72,1.);
  }
  vec2 across = vec2(axis.y, -axis.x);
  vec2 offset = position.x * width * across + position.y * height * axis;
  vec2 point = uOrigin + start + offset;
  gl_Position = vec4(point * 2. / uView, .0, 1.);
  vPoint = position.xy * 2.;
  vLight = vec4(color, intensity * fade * min(1., scale));
}
`;function Nn(e){const t=new _t,n=new Fe(1,1);t.setIndex(n.index),t.setAttribute("position",n.getAttribute("position")),t.setAttribute("uv",n.getAttribute("uv"));const a=B(419822);t.instanceCount=392;const o=Float32Array.from({length:t.instanceCount*4},a);t.setAttribute("aMotion",new Ft(o,4));const s=new K({uniforms:e,blending:J,transparent:!0,depthWrite:!1,depthTest:!1,side:ze,vertexShader:Wn,fragmentShader:`
      varying vec2 vPoint;
      varying vec4 vLight;
      void main() {
        float x = abs(vPoint.x);
        float y = abs(vPoint.y);
        float width = x + y * .15;
        float blur = max(.144, fwidth(vPoint.x) * .6);
        float rim = (.144 / blur) * exp(-width * width / (blur * blur));
        float fall = (1. - smoothstep(.0, 1., y)) * (1. - smoothstep(.5, 1., x));
        vec3 light = vLight.rgb * .54 * exp(-x * 3.) + vec3(.96,.98,1.) * rim;
        gl_FragColor = vec4(light, vLight.a * fall);
      }`});s.forceSinglePass=!0;const r=new le(t,s);return r.frustumCulled=!1,r.renderOrder=9,r}const Hn=`float glint(vec2 p, float angle, float size) {
  vec2 uv = rotate(p, -angle) / size;
  float core = bell(uv.y * 1.54) * bell(uv.x * .35);
  float tail = bell((uv.y + .032 * uv.x * uv.x) * 2.9) * bell(uv.x * .16);
  return core + .49 * tail + .83 * exp(-length(uv) * .32);
}

vec3 breakers(vec2 p) {
  float f = uFrame;
  float sweep = ramp(8., 14.);
  vec2 crest = p + vec2(236. + sweep * 411., -83. - sweep * 142.);
  float wave = glint(crest, -.35, 15. + sweep * 11.) * gate(8., 10., 13., 15.);
  float burst = glint(p + vec2(25., -341.), -.92, 18.) * gate(17., 18.8, 19.1, 20.);
  float speed = ramp(17., 25.);
  vec2 spray = p + vec2(622. - 232. * speed, 94. - 54. * sin(7. * speed));
  float spark = glint(spray, -.8, 17.) * gate(17., 19., 19.1, 20.5);
  spark += glint(spray + vec2(41., 43.), -.64, 11.) * gate(21., 23., 24., 25.);
  spark += glint(p + vec2(146., -478.), -.48, 36.) * gate(19., 20., 20., 21.);
  return vec3(.59,.83,1.) * wave + vec3(.26,.75,1.) * spark + vec3(.66,.92,1.) * burst;
}

void main() {
  vec2 p = (vUv - .5) * uView - uOrigin;
  float d = length(p);
  float rollout = 1. - uPrelude;
  float cool = gate(1., 6., 9., 13.);
  float red = gate(10., 12., 22., 27.);
  float blink = gate(23., 27., 30., 31.);
  float beam = abs(p.y + bell(uFrame * .36) * .000045 * p.x * p.x);
  float stripe = exp(-abs(p.x) / (278. + 86. * red));
  float streak = (.8 * exp(-beam * 1.05) + .14 * exp(-beam * .15)) * stripe;
  float pillar = exp(-abs(p.x) * 1.1 - abs(p.y) * .006);
  float strength = .46 + cool * .19;
  vec3 tint = mix(ICE, vec3(.98, .48, .52), red * .7);
  vec3 shine = tint * (streak + pillar * .69);
  shine += PEARL * starburst(p, strength) + ICE * (streak + .52 * pillar);
  shine += vec3(1., .48, .45) * red * streak * (.56 + .55 * sin(.023 * p.x + uFrame));
  float flare = exp(-length(p + vec2(92., -61.)) * .0075);
  shine += ICE * flare * (.31 * cool + .22 * blink);
  shine += vec3(.27, .57, 1.) * bell(d / 128.) * (.11 + .23 * cool + .09 * blink);
  // Blue bounce light separates the silhouette from the sea.
  vec2 wake = rotate(p - vec2(36., -83.), -.48);
  float bounce = bell(wake.x * .014) * bell(wake.y * .01);
  shine += vec3(.37, .48, .73) * bounce * gate(3., 7., 29., 31.);
  if (uFrame > 8. && uFrame < 25.) {
    shine += breakers(p);
  }
  vec2 crossRay = rotate(p, .65);
  shine += .87 * CYAN * bell(crossRay.x * 1.9) * exp(-d * .024);
  float occlusion = 1. - smoothstep(5., 24., -p.y) * .64 * rollout;
  float strengthFalloff = 1. - .27 * red - .36 * cool;
  gl_FragColor = vec4(shine, (1. - ramp(30.,31.)) * .85 * strengthFalloff * occlusion);
}
`,Xn=`// Radiating shards at the end of the cut.
float wedges(vec2 p, float count, float seed) {
  float polar = atan(p.y, p.x);
  float a = (polar + 3.14159265) * count / 6.2831853 + seed;
  float cell = floor(a);
  vec2 rand = fract(sin(vec2(cell, cell + 36.76) * vec2(73.33, 183.19)) * 4125.283);
  float limit = length(p) / (145. + rand.x * 282.);
  float width = max(0., 1. - 1. / max(.01, limit)) * (.07 + rand.y * .44);
  float d = abs(fract(a) - .5 + (rand.x - .5) * .42);
  return (1. - smoothstep(width, width + .016, d)) * step(1., limit);
}

vec3 firstHit(vec3 color, vec2 p) {
  float luma = dot(color, vec3(.33,.52,.15));
  float halo = cloud(p * vec2(.00027,.00021));
  float bright = exp(-length(p - vec2(-46., 61.)) * .006);
  float light = smoothstep(.38, .91, luma + .62 * bright * halo);
  light += max(0., .22 - abs(luma - .63)) * exp(-length(p) / 332.);
  light += bright * (.33 + .47 * halo);
  return vec3(light);
}

float softSlash(vec2 p, float rate) {
  float left = bell((p.x * .7 - p.y + sin(p.x * .013) * 12.) / (27. + .18 * abs(p.x)));
  float path = .027 * p.y * p.y / (31. + abs(p.y));
  float near = exp(-abs(p.x + path) / 86.) * (1. - smoothstep(-32., 118., p.y));
  float smear = min(1., near * 1.42 + left * .94) * exp(-length(p) * rate);
  return smear;
}

// The lens inverts as the slash crosses the camera (frames 31–37).
vec3 reverseLight(vec2 p, float f) {
  vec2 ray = rotate(p, -2.173);
  float d = length(p);
  float angle = atan(p.y, p.x);
  float pressure = noiseAt(vec2(angle * .14, .04));
  float speed = pow(pressure, 2.4) * smoothstep(120., 510., d);
  float curl = cloud(vec2(ray.x * .0004, ray.y * .0004 - .074 * f));
  float point = 1. - smoothstep(.9, 1., length((ray - vec2(86., 0.)) / vec2(93., 31.)) + .36 * (curl - .42));
  float smoke = softSlash(p, .0043);
  float beam = bell((ray.x - 52.) / 145.) * bell(ray.y / 48.);
  float trail = 1. - smoothstep(88., 172., p.y);
  float burn = smoke * (.81 + .34 * curl) + .49 * beam + point;
  burn += .62 * exp(-length(p + vec2(60., 115.)) * .007) * trail;
  burn += .52 * bell((p.x + 27.) / 63.) * smoothstep(53., 196., -p.y);
  burn += (.19 + .93 * trail) * starburst(p, .67);
  float needle = pow(abs(sin(angle * 24. + cos(angle * 7.))), 33.);
  burn += .31 * needle * exp(-d * .01);
  vec3 indigo = vec3(.036, .059, .203) + speed * .19 * (1. - ramp(31., 32.));
  vec3 core = mix(indigo, vec3(1.), sat(burn));

  // A single sharp negative between the two outward fronts.
  float cross = p.y - p.x * .74 + .00027 * p.x * p.x;
  float shadow = bell((cross + 66.) / 140.) * exp(-.0034 * d);
  float rays = (bell(ray.y / 62.) + bell((p.x + 15.) / 49.)) * .48;
  float lower = 1. - smoothstep(-13., 4., cross);
  float inverse = 1. - sat(shadow * 1.21 * lower + rays * (1. - lower) * exp(-.0021 * d));
  inverse -= .41 * bell((p.y - p.x * .14) / (9. + d * .12)) * smoothstep(290., 602., -p.x);
  inverse += .35 * exp(-abs(p.x + p.y * .15) * .28);
  core = mix(core, vec3(inverse), ramp(32.31, 32.84));

  float fan = smoothstep(-3., 1., cross - mix(130., -17., ramp(34., 35.)));
  float swing = mix(.16, .7, ramp(34., 36.));
  float flare = 1. - smoothstep(-1., 1., p.x - 42. * sin(d * .003) + .055 * d);
  float head = smoothstep(-17., 32., p.y + .29 * p.x + 27. * sin(p.x * .008));
  float feather = mix(fan, head * flare, ramp(34., 35.));
  float diagonal = abs(p.y - p.x * .855 - abs(p.x) * .045);
  float lance = bell(diagonal / (17. + abs(p.x) * .085));
  float textureLine = bell((p.x + .22 * p.y) / (20. + d * .106));
  float streaks = pow(abs(cos(angle * 21. + .49 * sin(17. * angle))), 33.);
  float fringe = exp(-d * .0038) * streaks * .64 * pressure * smoothstep(-.23, .68, -sin(angle));
  float wash = swing + (.99 - swing) * feather + lance * .52 + fringe + .29 * textureLine;
  float pencil = p.x + p.y * .72;
  float shafts = bell((pencil - 86.) / 4.) + bell((pencil - 102.) / 7.) + bell((pencil + 69.) / 9.);
  wash += exp(-abs(cross) * .012) * .23 + speed * .12 + shafts * .52 * (1. - feather);
  wash -= .16 * bell((p.y + .34 * p.x - 16.) / 59.) * smoothstep(77., 440., -p.x);
  return mix(core, vec3(wash), ramp(33.25, 33.95));
}

float streak(vec2 p, float scale, float offset) {
  float d = p.x + p.y * scale + offset;
  return (1. - smoothstep(.14, 1.53, abs(d))) + .21 * bell(d / 5.);
}

float inkWaves(vec2 p) {
  float progress = ramp(38., 43.);
  float spread = ramp(41., 46.);
  float release = ramp(46., 52.);
  float x = p.x;
  float diag = p.y - x * .666 - x * x * .00052;
  float y = p.y - mix(0., 60., progress);
  float thinning = ramp(39., 40.);
  float diagonal = 1. - smoothstep(0., 2., abs(diag) - 19. + 18.4 * thinning);
  diagonal += .74 * bell(diag * .038) * (1. - thinning);
  diagonal += (1. - smoothstep(.4, 2., abs(diag + 11.))) * thinning;
  diagonal *= 1. - ramp(40., 41.1);
  float second = bell((p.y - x * .865 - x * x * .0012) / 25.) * smoothstep(56., 350., x);
  diagonal += second * (1. - ramp(37.9, 39.6));
  // A vast white stroke sweeps from behind the raised arm to the right.
  vec2 center = vec2(-11. - 74. * spread, 490. + 25. * spread);
  vec2 axis = rotate(p - center, -.05);
  vec2 radius = vec2(593. + spread * 180., 610. + spread * 47.);
  float k = length(axis / radius);
  float front = (k - 1.) * radius.y;
  float fine = cloud(vec2(k * .28, atan(axis.y, axis.x) * .1));
  float tip = smoothstep(90., 710., x + spread * 88.);
  float width = (18. + 47. * spread) * (tip + .19) * (.64 + .53 * fine);
  float sweep = bell(front / (10. + width)) * (.38 + .18 * tip);
  sweep += 1. - smoothstep(width, width + 2., abs(front) + fine * 4.);
  sweep += .28 * bell((front + 28.) / 41.) * tip;
  sweep *= smoothstep(.0, .48, axis.x / 670. + .13 * spread);
  sweep *= ramp(38., 41.) * (.46 + .55 * spread) * (1. - release);

  float curl = y - (243. + 127. * spread) + .00087 * (x + 392.) * (x + 392.);
  float slash = bell(curl / (12. + 28. * spread)) * smoothstep(-673., -316., x);
  slash += (1. - smoothstep(.0, 8., abs(curl) - 19. * spread)) * smoothstep(-670., -156., x);
  slash *= 1. - smoothstep(-165., 224., x);
  slash *= ramp(40., 44.) * (1. - release);
  float undercut = p.y + 68. - .00028 * (x + 222.) * (x + 222.);
  float stroke = bell(undercut / 25.) * smoothstep(70., 337., -x) * (1. - ramp(38., 40.));
  return diagonal + sweep + slash + stroke;
}

// Ink fibres split the white cone into three hard-edged torn ribbons.
float brush(vec2 p) {
  float fracture = ramp(38., 43.);
  float sweep = ramp(42., 46.);
  float close = ramp(46., 50.5);
  float distance = length(p);
  vec2 ray = rotate(p, -(2.19 - .09 * uPortrait - close * .47));
  float s = max(0., ray.x);
  float t = sat(s / 741.);
  float a = ray.y / (s + 5.);
  float motion = (uFrame - 38.) * .00435;
  float noise = cloud(vec2(s * .000236 - motion, a * .132));
  float bristle = (noise - .5) * smoothstep(51., 370., s);
  float wide = mix(.59, .33, fracture);
  float d = a - .07 + .075 * bristle;
  float cone = 1. - smoothstep(wide, wide + .006, abs(d));
  float split = .045 + .31 * t + t * bristle * .27;
  float gap = 1. - smoothstep(.0, .006, abs(d - .235) - split * fracture);
  float tear = .6 + .1 * sin(s * .011 + bristle * 5.);
  float edge = a - .53 * t;
  float slash = 1. - smoothstep(.0, .012, abs(edge - .38 - bristle * .19) - (.026 + .116 * t * t));
  float top = (1. - smoothstep(.0, .006, abs(d + .21 - bristle * .12) - (.029 + .082 * t)));
  float cut = smoothstep(.0, .012, abs(d + .048 - .037 * bristle) - (t * .12 + .02) * fracture);
  float inner = smoothstep(.0, .008, abs(a + .19 - bristle * .042) - .035 * fracture);
  float chip = smoothstep(.0, .01, abs(d - .147 - .16 * bristle) - .023 * noise);
  float white = cone * (1. - gap) * inner * cut * chip;
  white = mix(white, .24 * white * noise, sweep);
  white += top * smoothstep(tear - .23, tear, t) * (1. - sweep);
  white += slash * (1. - .15 * sweep);
  float line = abs(a + .086 + .096 * sweep + bristle * .012);
  white += 1. - smoothstep(.0, .007, line - .011 - .027 * sweep);
  white += .84 * (1. - smoothstep(.0, .005, abs(a - .122) - .019)) * (1. - sweep);
  white += .44 * bell((a - .05) * 14.) * (1. - t);
  white += .68 * bell((a + .1) * 64.);
  float open = 1. - smoothstep(.1, 1., close);
  return sat(white) * step(0., ray.x) * smoothstep(.0, 3., distance) * open;
}

// The left edge catches the wind and curls back across the camera.
float tornSail(vec2 p) {
  if (p.x > 0. || p.y < 0.) return 0.;
  float s = -p.x;
  float snap = ramp(39., 42.);
  float turn = ramp(42., 46.);
  float grain = cloud(p * vec2(.00038,.00047) + vec2(-.049, .004 * uFrame));
  float rise = smoothstep(342., 746., s);
  float flare = smoothstep(389. + 134. * turn, 605. + 107. * turn, s + 32. * (grain - .5));
  float jag = 11. * sin(.13 * s + 1.76 * grain) + 18. * (grain - .5);
  float bottom = s * (.39 - .06 * turn) + 53. * rise + jag * rise;
  float top = s * (.48 - .056 * turn) + 68. * rise + 268. * flare + 2. * jag * rise;
  float fan = 1. - smoothstep(0., 2., max(bottom - p.y, p.y - top));
  float middle = p.y - .84 * s;
  float pierce = 1. - smoothstep(.2, 2., abs(middle) - s * .022 - 1.);
  float sail = 1. - smoothstep(.8, 2., abs(middle) - .29 * s + 18. * grain);
  sail *= (1. - ramp(40., 43.7)) * smoothstep(195., 535., s);
  float flake = 1. - smoothstep(0., 2., abs(p.y - .53 * s + 63. * grain) - s * .09);
  return max(max(fan, sail), max(.8 * pierce, flake * (1. - snap))) * (1. - ramp(46., 50.));
}

vec3 splitSky(vec3 action, vec2 p) {
  float shade = .73 - .19 * ramp(37., 38.) - .3 * ramp(38., 39.) - .16 * ramp(39., 40.) - .08 * ramp(40., 42.);
  float impact = brush(p);
  impact = max(impact, tornSail(p));
  impact += inkWaves(p);
  vec2 uv = vUv * vec2(1280., 720.);
  float curl = uv.x + uv.y - 136. - 15. * sin(uv.y * .013) - 7. * cos(uv.x * .04);
  float corner = (1. - smoothstep(0., 7., curl)) * ramp(41., 44.);
  impact += corner + bell(curl * .035) * ramp(42., 46.) * .43;
  float hero = smoothstep(.016, .168, max(action.r, action.b));
  impact = max(impact, hero);
  vec2 streakOrigin = p + vec2(345., -650.);
  float flashes = streak(streakOrigin, .034, 0.) + streak(streakOrigin, .061, 13.);
  flashes += streak(streakOrigin, .97, -103.) + streak(streakOrigin, 1.025, -100.);
  flashes += streak(streakOrigin, -.46, -34.) + streak(streakOrigin, -.41, -18.);
  flashes += streak(streakOrigin, .21, -19.) + streak(streakOrigin, .135, -21.);
  flashes += streak(streakOrigin, .51, -93.) + streak(streakOrigin, .475, -96.);
  impact += flashes * gate(41., 45.6, 46.1, 49.) * .88;
  impact += starburst(p, .37);
  return vec3(mix(shade, 1., sat(impact)));
}

vec3 parting(vec3 ink, vec2 point) {
  // Complete the missing follow-through. The cut opens along the same diagonal
  // as the first galaxy, with a last blue fringe before it burns out to white.
  vec2 p = rotate(point, -.43 - .14 * uEnding);
  float f = uFrame;
  float radius = length(p);
  float time = ramp(46., 55.5);
  float center = -215. + time * 264.;
  float cut = p.y - center - p.x * p.x * (.00036 - .00028 * time);
  float front = ramp(47., 60.);
  float noise = cloud(vec2(p.x * .000065 + f * .019, p.y * .0004));
  float debris = (noise - .5) * 118. * sin(front * 3.141593);
  float extent = 4. + front * front * (uView.x * .31 + 386.) + 53. * front;
  float sd = abs(cut) + debris - extent;
  float glint = starburst(vec2(p.x + 370. - time * 934., cut), 2.5);
  float arc = 1. - smoothstep(-2., 1.5, sd);
  float echo = exp(-abs(sd - 29. - debris * 1.23) * .29);
  float glare = exp(-abs(sd) / (18. + 130. * front));
  float star = wedges(p - vec2(-175. + front * 380., center), 46., .72);
  vec3 flare = vec3(1.) * (arc + glint + echo + star * .65);
  flare += vec3(.46, .74, 1.) * glare * 1.29;
  flare += vec3(.25,.4,.59) * front * bell(radius * .002);
  return ink + flare * ramp(46., 47.8);
}

vec3 impacts(vec3 action, vec2 p, float quiet) {
  float first = firstImpact();
  if (first > 0.) {
    return mix(action, firstHit(action, p), first * (1. - quiet * .58));
  }
  if (uFrame < 30.05) return action;
  vec3 c = reverseLight(p, uFrame);
  if (uFrame > 36.95) {
    c = mix(c, splitSky(action, p), ramp(36.95, 38.12));
  }
  if (uFrame > 46.) {
    c = parting(c, p + uOrigin);
  }
  c = mix(c, c * .66 + .12, quiet * (1. - ramp(46., 53.)));
  return mix(action, c, ramp(30.05, 31.));
}
`,Yn=`uniform sampler2D uAction;
uniform float uBlur;
uniform float uWhite;
uniform float uQuiet;

void main() {
  vec2 p = (vUv - .5) * uView - uOrigin;
  float r = length(p);
  vec2 direction = p / uView;
  vec3 color = texture2D(uAction, vUv).rgb;
  if (uBlur > .01) {
    vec2 stepUv = direction * uBlur * (1. - .62 * uQuiet) * .11;
    vec3 trail = color;
    for (int i = 1; i < 10; i++) {
      trail += texture2D(uAction, vUv - stepUv * float(i)).rgb;
    }
    color = mix(color, trail * .1, smoothstep(13., 178., r) * .88);
  }
  float vignette = dot(vUv - .5, vUv - .5);
  color *= 1. - .19 * vignette;
  if (uFrame < 31.) {
    // Shoulder in the bright clouds, cool bounce in the shadows. The final
    // negative is left ungraded, preserving the stark edge of the last cut.
    float luma = dot(color, vec3(.26,.62,.12));
    float sky = gate(4., 6., 10., 13.);
    float pressure = gate(10., 14., 25., 29.);
    float balance = .42 + .54 * pressure + .42 * sky;
    vec3 film = mix(color, vec3(luma), .08 * balance);
    film += vec3(.022,.021,.015) * pressure * (1. - luma);
    film += (.021 * pressure + .038 * sky) * vec3(.42,.48,.22);
    film *= 1. - smoothstep(.68, 1., luma) * (.077 + .01 * sky);
    film += vec3(.016,.033,.052) * gate(19., 20., 20., 21.);
    film += vec3(.031, .008, .0) * gate(25., 27., 30., 31.);
    film *= 1. - gate(28., 30., 30., 31.) * .15 * (1. - luma);
    color = mix(color, film, (1. - uPrelude) * (1. - firstImpact()));
  }
  color = impacts(color, p, uQuiet);
  color += (noiseAt(vUv * uView / 128.) - .5) * .011 * (1. - ramp(30., 31.));
  gl_FragColor = vec4(mix(color, vec3(1.), uWhite), 1.);
}
`,Kn=26e5,Jn=1.38;function ea(e){const t=Gn(e),n=tt(1,1),a=new be,o=new be,s=new Ge(1,1,{depthBuffer:!1}),r=new Ge(1,1,{depthBuffer:!1}),c=En(),i=Fn(),l=Nn(t.uniforms),u={value:0},p=Vn(t.uniforms,u),f=D({uniforms:t.uniforms,fragmentShader:pe+Hn,blending:J},1,1,11),d=D({uniforms:{...t.uniforms,uAction:{value:s.texture},uBlur:{value:0},uWhite:{value:0},uQuiet:u},fragmentShader:pe+Xn+Yn},1,1,1);a.add(t.background,t.ring,i.group,c.mesh,l,f),o.add(d,p);function w(h){const g=fe(h,o,n),S=h.getRenderTarget();h.setRenderTarget(s);try{return Promise.all([g,fe(h,a,n),fe(h,o,n)])}finally{h.setRenderTarget(S)}}function y(h,g,S){const{aspect:M,coverFraction:x,inMap:L,quiet:k}=S,A=Un(g,M),{width:$,height:O}=h.domElement,q=Math.min(1,Math.sqrt(Kn/($*O))),de=Math.ceil(x*O*Jn),ee=Math.min(Math.ceil(O*q),de),W=x<1?Math.ceil(ee*M):Math.ceil($*q);s.setSize(W,ee),nt(n,A.width,re),t.update(A),c.pose(A),i.pose(A),l.visible=g<31,f.scale.set(A.width,re,1),h.setRenderTarget(s),h.clear(),h.render(a,n),d.scale.set(A.width,re,1),d.material.uniforms.uWhite.value=A.white,d.material.uniforms.uBlur.value=A.blur,u.value=k?1:0,p.visible=g>3&&g<5,L&&r.setSize(W,ee),h.setRenderTarget(L?r:null),h.clear(),h.render(o,n),h.setRenderTarget(null)}return{prepare:w,render:y,texture:r.texture}}async function ta(e,t){const n=e.getContext("webgl2",{antialias:!0,alpha:!1});if(!n){const{makePaper:f}=await vt(async()=>{const{makePaper:d}=await import("./paper-QS6tsDmm.js");return{makePaper:d}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);return f(e,t)}const a=new yt({canvas:e,context:n,antialias:!0,alpha:!1}),o=()=>new Promise(f=>requestAnimationFrame(()=>f()));await o();const s=_n(t),r=ea(t.sea);await o();const c=pn(t,r.texture);function i(f,d){a.autoClear=!1,a.setSize(f,d,!1)}async function l(){await o(),await fe(a,s.scene,s.camera),await o(),await c.prepare(a),await o(),await r.prepare(a)}function u(f,d,w,y){const h=f.zoom<1;if(h&&(a.clear(),s.layout(f.t,w,d,e.height),a.render(s.scene,s.camera)),un(f,d)){const g=Oe(f,d);r.render(a,f.frame,{aspect:g.aspect,coverFraction:f.zoom===0?g.fraction:1,inMap:h,quiet:y})}f.opening>0&&h&&(c.layout(f,d),a.render(c.scene,c.camera))}function p(){a.dispose(),a.forceContextLoss()}return{render:u,resize:i,prepare:l,dispose:p}}function na(e){const t=B(1846),n=e.createGain();n.gain.value=0,n.connect(e.destination);const a=e.createConvolver(),o=e.createBuffer(2,e.sampleRate*3,e.sampleRate);for(let g=0;g<o.numberOfChannels;g++){const S=o.getChannelData(g);for(let M=0;M<S.length;M++)S[M]=(t()*2-1)*Math.pow(1-M/S.length,3)}a.buffer=o;const s=e.createGain();s.gain.value=.5,a.connect(s).connect(n);const r=e.createGain();r.gain.value=0,r.connect(n),r.connect(a);for(const[g,S]of[73.42,110,146.8,220.2,293.7,440.4].entries()){const M=e.createOscillator(),x=e.createGain(),L=e.createOscillator(),k=e.createGain();M.frequency.value=S,x.gain.value=.122/(g+1),L.frequency.value=.054+g*.033,k.gain.value=.8*x.gain.value,L.connect(k).connect(x.gain),M.connect(x).connect(r),L.start(),M.start()}const c=e.createBufferSource(),i=e.createBuffer(1,2*e.sampleRate,e.sampleRate),l=i.getChannelData(0);for(let g=0;g<l.length;g++)l[g]=t()*2-1;c.loop=!0,c.buffer=i;const u=e.createBiquadFilter();u.type="lowpass",u.Q.value=3.2;const p=e.createGain();p.gain.value=0,c.connect(u).connect(p).connect(n),c.start();const f=e.createGain();f.gain.value=0,f.connect(n);const d=e.createOscillator();d.frequency.value=55,d.connect(f),d.start();const w=e.createOscillator(),y=e.createGain();y.gain.value=.089,w.connect(y).connect(f),w.start();function h(g,S){for(const[M,x]of[[1,.074],[2.01,.021],[3.97,.011]]){const L=e.createOscillator(),k=e.createGain();L.frequency.value=g*M,k.gain.setValueAtTime(0,S),k.gain.linearRampToValueAtTime(x,S+.022),k.gain.exponentialRampToValueAtTime(1e-5,S+2.1),L.connect(k),k.connect(n),k.connect(a),L.start(S),L.stop(S+2.2)}}return{bed:r,mixBus:n,filter:u,whoosh:p,bell:h,blade:f,bass:d,edge:w}}function aa(e){const t=na(e);let n=0,a=-1,o=-1,s;return(r,c=e.currentTime,i=!1)=>{const{t:l,frame:u,slide:p}=r,d=l>$e-.08&&l<=ke?Math.round(p):-1;if(d!==o&&d>=0&&c-a>.16){const q=[293.66,329.63,440,493.88,587.33];t.bell(q[d%q.length],c),a=c}o=d;const y=(s===void 0||i?0:Math.abs(l-s))/Math.max(c-n,1/80),h=Ke(y*.4),g=1-b(.45,2.8,l),S=b(4.84,$e,l),M=b(ke-.17,ke+.86,l),x=Math.exp(-((u-5)**2)/9)+Math.exp(-((u-35)**2)/13)+.61*Math.exp(-((u-48)**2)/8);t.bed.gain.setTargetAtTime((.65-.23*g+S*.18)*(1-M),c,.16),t.filter.frequency.setTargetAtTime(235+330*S+M*(760+1300*x),c,.047);const L=Q(.05,.23+.18*x,M),k=(.05+.04*g)*(1-M),A=t.whoosh.gain;A.cancelScheduledValues(c),A.setTargetAtTime(k+L*h,c,.014),A.setTargetAtTime(k,c+.035,.052);const $=b(7,24,u)*(1-b(25,31,u));t.bass.frequency.setTargetAtTime(64+33*$-24*x,c,.035),t.edge.frequency.setTargetAtTime(440+330*$+110*x,c,.052);const O=t.blade.gain;O.cancelScheduledValues(c),O.setTargetAtTime((.14+.31*x)*M*h,c,.012),O.setTargetAtTime(0,c+.033,.049),t.mixBus.gain.setTargetAtTime(.58*(1-b(50,55,u)),c,.058),n=c,s=l}}function oa(e,t){let n,a,o=!1,s;function r(p){s=p,o&&(a==null||a(p))}function c(p){o=p,e.setAttribute("aria-pressed",String(o)),e.title=o?"关闭音效 (M)":"开启音效 (M)",e.setAttribute("aria-label",e.title);try{n??(n=new AudioContext),a??(a=aa(n)),i(!document.hidden),o&&s&&a(s,n.currentTime,!0),t.textContent=""}catch(f){o=!1,e.setAttribute("aria-pressed","false"),t.textContent="无法切换音效",console.error(f)}}function i(p){n&&(o&&p?n.resume():n.suspend()).catch(d=>console.error(d))}const l=()=>i(!document.hidden);document.addEventListener("visibilitychange",l);function u(){document.removeEventListener("visibilitychange",l),n==null||n.close().catch(p=>console.error(p))}return{update:r,setEnabled:c,dispose:u}}const sa=31e5;async function ra(){var i;const{root:e}=lt("games",`
    <canvas role="img" aria-label="小骑士眼中的星系、游戏地图与鸣潮"></canvas>
    <button id="sound" type="button" aria-label="开启音效" aria-pressed="false">♫</button>
    <button id="map-cue" type="button" hidden>
      <span class="scroll">滚动查看地图</span>
      <span class="swipe">上滑查看地图</span>
      <svg viewBox="0 0 180 22" aria-hidden="true">
        <path id="quill" d="M84 7C60 13 47 0 19 7C39 4 49 13 63 11Q56 16 50 13Q63 21 84 7M17 7L11 4L1 8L11 10Z"/>
        <use href="#quill" transform="translate(180 0) scale(-1 1)"/>
        <path class="needle" d="M90 1Q91 6 96 7L90 16L84 7Q89 6 90 1M90 5L88 8L90 12L92 8Z" fill-rule="evenodd"/>
      </svg>
    </button>
    <span role="status"></span>
  `,`
    canvas { width: 100vw; height: 100dvh; display: block; touch-action: pan-y pinch-zoom; }
    #sound {
      position: absolute;
      top: 24px;
      right: 24px;
      width: 42px;
      height: 42px;
      border: 0;
      background: none;
      color: white;
      text-shadow: 0 1px 5px black;
      font: 22px Georgia, serif;
      cursor: pointer;
    }
    button[aria-pressed="false"] { text-decoration: line-through; }
    #map-cue {
      position: absolute;
      left: 50%;
      bottom: max(4.5dvh, env(safe-area-inset-bottom));
      transform: translateX(-50%);
      padding: 12px 36px 6px;
      border: 0;
      color: #fffced;
      background: radial-gradient(ellipse closest-side, #05091ebb 10%, transparent);
      font: 500 clamp(15px, 1.25vw, 20px)/1.5 "Songti SC", "Noto Serif CJK SC", serif;
      letter-spacing: .22em;
      white-space: nowrap;
      text-shadow: 0 1px 4px #030419, 0 0 12px #080e38;
      cursor: pointer;
    }
    #map-cue:not([hidden]) { display: grid; justify-items: center; gap: 4px; }
    #map-cue span { padding-left: .22em; }
    #map-cue svg { width: 11.5em; fill: currentColor; filter: drop-shadow(0 0 4px #b4daff); }
    #map-cue:is(:hover, :focus-visible) { color: #b5e7ff; }
    .swipe { display: none; }
    @media (pointer: coarse) {
      .scroll { display: none; }
      .swipe { display: inline; }
    }
    @media (prefers-reduced-motion: no-preference) {
      #map-cue { animation: reveal .44s ease-out; }
      .needle { animation: drift 1.8s ease-in-out infinite; }
    }
    @keyframes reveal { from { opacity: 0; translate: 0 6px; } }
    @keyframes drift { 50% { transform: translateY(5px); } }
  `),t=e.querySelector("canvas"),n=e.querySelector("#sound"),a=e.querySelector("#map-cue");a.onclick=()=>it(ht.games);const o=await ta(t,await Yt()),s=oa(n,e.querySelector("[role=status]"));let r=-1;function c(){const l=Math.min(2,devicePixelRatio,Math.sqrt(sa/(innerWidth*innerHeight)));o.resize(Math.floor(innerWidth*l),Math.floor(innerHeight*l))}return await((i=o.prepare)==null?void 0:i.call(o)),{draw({game:l,time:u,reduced:p,resized:f}){if(f&&c(),!f&&r===l&&(p||l>=$e))return;const d=mt(l);a.hidden=l<Be-.1||l>Be+.12,n.hidden=l<1||d.zoom>0,l!==r&&s.update(d),o.render(d,innerWidth/innerHeight,u,p),r=l},sound:s.setEnabled,dispose(){var l;s.dispose(),(l=o.dispose)==null||l.call(o)}}}const pa=Object.freeze(Object.defineProperty({__proto__:null,prefetch:Xt,start:ra},Symbol.toStringTag,{value:"Module"}));export{C as H,re as S,pn as a,jn as b,On as c,pa as d,m as l,_n as m,v as p,Un as s};
