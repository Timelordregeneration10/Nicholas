var Vt=Object.defineProperty;var Ht=(a,e,n)=>e in a?Vt(a,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):a[e]=n;var W=(a,e,n)=>Ht(a,typeof e!="symbol"?e+"":e,n);import{k as Bt}from"./key-path-DhUIMe4g.js";import{m as qt,a as ft,s as ze}from"./layer-DKppMP84.js";import{R as C,S as B,U as de,V as ue,b as J,W as re,X as Ge,o as Ie,Y as ut,Z as mt,$ as vt,a0 as xe,a1 as Ce,a2 as gt,a3 as Xe,a4 as De,a5 as Ae,a6 as xt,G as $e,a7 as Pe,a8 as Ut,a9 as It,aa as $t,k as Yt,q as Ot,z as Z,ab as Nt,ac as Gt,Q as Xt}from"./index-SNRfORPW.js";import{W as Zt}from"./three-renderer-CrFyxZVX.js";import{e as ae,C as Qt,al as le,am as ie,cZ as je,ak as K,D as Ze,bs as Qe,an as se,a as Se,$ as Ke,c_ as wt,g as G,av as Fe,cp as yt,c$ as Kt,cc as Ye,bC as Jt,cD as bt,cm as Oe,d0 as en,cY as kt,aE as Mt,a3 as Je,cC as zt,d1 as tn,b$ as nn,a1 as on,cq as an,cS as Pt,M as St,ag as sn,bE as rn,P as ln,V as cn,cE as pn}from"./three-core-9dNCq3Xj.js";import{s as hn,a as dn}from"./sky-DeqO1i6h.js";import{s as fn}from"./skyline-BObFbJlj.js";const un=1.92,ot=2.25,mn=1.15,vn=.94,gn=4.3,xn=1.08,wn=1.52,yn=1.105;class Tt{constructor(e){W(this,"last");W(this,"floor");W(this,"end");W(this,"immersion",1);W(this,"position",0);W(this,"target",0);W(this,"phase",0);W(this,"selected",-1);W(this,"closing",!1);W(this,"exposed",!1);W(this,"origin",{x:.5,y:.5});this.last=e-1,this.floor=this.last+un,this.end=this.floor+ot}get limit(){return this.exposed?this.end:this.floor}get inProject(){return this.selected>=0}get dive(){return C(this.phase,0,1)}get sink(){return B((this.position-this.last)/(this.floor-this.last))}get flight(){return B((this.position-this.floor)/(this.end-this.floor))}get nearBed(){return this.sink>=.87&&this.flight===0}get atFloor(){return Math.abs(this.position-this.floor)<.065&&Math.abs(this.target-this.floor)<.065}seek(e,n=!1){this.inProject||(this.target=B(e,0,this.limit),n&&(this.position=this.target))}step(e){if(this.target<=this.last+.01){const n=Math.round(this.target)+e;this.seek(n>this.last?this.floor:n)}else this.target<this.floor-.01?this.seek(e<0?this.last:this.floor):this.target<=this.floor+.01&&e<0?this.seek(this.last):this.seek(Math.max(this.floor,this.target+e*ot/4))}open(e,n,t=!1){this.target=this.position,this.selected=e,this.origin=n,this.closing=!1,t&&(this.phase=1)}close(){this.inProject&&(this.closing=!0)}update(e,n){if(this.inProject){const s=this.closing?-1/vn:1/mn;this.phase=B(this.phase+(n?Math.sign(s):s*e)),this.closing&&this.phase===0&&(this.selected=-1,this.closing=!1);return}const t=this.target-this.position,o=de(0,t,8.7,e);if(n||Math.abs(t)<1e-4)this.position=this.target;else{const s=C(this.position,this.last-.25,this.last+.24)*(1-C(this.sink,.8,1)),i=ue(gn,xn,s),p=this.position>=this.floor?wn:i;this.position+=B(o,-e*i,e*p)}}}function Ee(a){return B(1.09-.57*a)}function Ct(a,e,n){const{width:t,height:o,pointer:s,time:i,journey:p}=a,{selected:l,sink:r,dive:c}=p,d=e-Math.min(p.position,p.last),h=Math.abs(d),m=t/o<.81,x=Math.min(o,t*(m?1.015:.96)),u=d*yn+s.x*.03,f=C(r,.023,.526),v=(.78+.22*Math.cos(u))*(1-.048*h)*(1+.027*n.strength),g=.74*Math.sin(u)+.009*Math.sin(i*.42+e),w=.21*d+.008*Math.sin(i*.61+e*1.24),b=1-C(p.immersion,.58,1),y=p.inProject&&l!==e?C(c,0,.33+.04*h):0,z=Math.sign(e-l),D={x:x*(g+y*(z*.59+g*.48)),y:x*(w-.012*s.y+y*.23*z)+o*((m?-.02:.02)-f*1.1-b*.63),width:x*.89*v*(1+y*.45),height:x*.565*v*(1+y*.45),roll:2.6*Math.cos(e*2.3)+.65*Math.sin(i*.36)+12*f+y*z*12,pitch:-3+s.y*2+n.y*4-10*f,yaw:u*180/Math.PI-3-n.x*4+y*z*24,focal:x*2.25},j=Ee(h)*(1-y)*(1-b)*(1-C(r,.28,.74)),T={pose:D,alpha:j,lettering:j,pass:0,reveal:0,bend:0,distance:h,hover:n};return e===l?bn(a,T):T}function bn(a,e){const{width:n,height:t,pointer:o,journey:s}=a,{phase:i,origin:p}=s,l=e.pose,r=Math.max(n/l.width,t/l.height),c=C(i,.018,.39),d=.13*C(i,0,.28)+.87*C(i,.132,.45)**1.8,h=1+(Math.max(2.34,r*1.25)-1)*d,m=1-(1-C(i,.45,1))**2,x=Math.sin(c*Math.PI),u=n>t*1.2,f=Math.min(n*(u?.69:.91),t*1.02),v=o.x*n*.006,g=-t*(u?.045:.075)-o.y*t*.005;return{...e,pose:{x:l.x*(1-c)+v*m-(p.x-.5)*l.width*.23*x,y:l.y*(1-c)+g*m-(p.y-.5)*l.height*.23*x,width:ue(l.width*h,f,m),height:ue(l.height*h,f/1.6,m),pitch:l.pitch*(1-c)+(p.y-.5)*12*x+1.9*o.y*m,yaw:l.yaw*(1-c)-(p.x-.5)*18*x-2.6*o.x*m,roll:l.roll*(1-c),focal:ue(l.focal,1700,m)},alpha:ue(e.alpha,1,C(i,0,.16)),lettering:ue(e.alpha,1,C(i,0,.16))*(1-C(i,.39,.55)),bend:C(i,.055,.48)*(1-C(i,.49,.91)),reveal:C(i,.286,.79),pass:C(i,.36,.6)}}const kn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-whalefall-CFZ-cvfo.webp",Mn=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-whalefall-lite-BQPEJCUa.webp":kn,zn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-pyre-BdLDerjp.webp",Pn=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-pyre-lite-dFIpCJRM.webp":zn,Sn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-bloom-ugRI62Ou.webp",Tn=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-bloom-lite-DbOs_271.webp":Sn,Cn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-drift-DTPQ49UO.webp",Dn=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-drift-lite-0u_MKKd8.webp":Cn,An="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-aeris-BPd9Ha7v.webp",jn=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-aeris-lite-CPx3PIoF.webp":An,Fn="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-nocturne-BMdIwY8C.webp",Wn=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-nocturne-lite-DfCS72C8.webp":Fn,ne=[{slug:"whalefall",title:"Whalefall",name:"鲸落",medium:"Motion Film",year:"2026",description:"一头鲸穿过最后一束天光。镜头跟随它缓慢下沉，直到海水吞没了所有蓝色。",cover:Mn,accent:"#85dbff"},{slug:"pyre",title:"Pyre",name:"日灼",medium:"Art Direction",year:"2026",description:"沙丘每小时移动几厘米，石碑的影子却走得很快。日落前的荒漠成了一座巨大的日晷。",cover:Pn,accent:"#ff9169"},{slug:"bloom",title:"Bloom",name:"花相",medium:"Digital Sculpture",year:"2025",description:"以玻璃重塑兰花。花瓣舒展时，细密的棱线将一束白光拆成上百道绯红的光斑。",cover:Tn,accent:"#ff99c9"},{slug:"drift",title:"Drift",name:"失速",medium:"Visual Identity",year:"2025",description:"在黑白之间寻找速度的形状。车轮划出弧线，扬起的尘雾把短短一次漂移留在画面里。",cover:Dn,accent:"#d4e4f3"},{slug:"aeris",title:"Aeris",name:"云阶",medium:"Spatial Design",year:"2024",description:"一道悬在云层上的楼梯，一段没有扶手的路。最后一级台阶只够一个人站立。",cover:jn,accent:"#ffd6ab"},{slug:"nocturne",title:"Nocturne",name:"夜曲",medium:"Light Installation",year:"2024",description:"湖面将半圈冷光补成了一个圆。风一吹，倒影碎开，月亮依然悬在圆心。",cover:Wn,accent:"#b7a4ff"}],_n=`<main id="stage" aria-label="深潜作品集">
  <canvas id="world" aria-hidden="true"></canvas>
  <section id="gallery" aria-label="作品卡片"></section>
  <header>
    <button id="home" aria-label="回到第一件作品" title="回到水面">
      <img src="__MARK__" alt="" width="48" height="40" />
      <span>Showreel</span>
    </button>
    <div class="tools">
      <button id="sound" type="button" aria-label="开启声音" aria-pressed="false">
        <span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        <span id="sound-label">Sound off</span>
      </button>
      <button id="fullscreen" aria-label="进入全屏" title="全屏">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15" />
        </svg>
      </button>
    </div>
    <span id="screen-note" role="status" hidden></span>
  </header>
  <nav id="index" aria-label="作品索引">
    <h1>Selected works</h1>
    <ol></ol>
  </nav>
  <div id="pager" role="group" aria-label="切换作品">
    <div class="counter"><span id="current">01</span><span class="slash">/</span><span id="total"></span></div>
    <button id="previous" class="circle" aria-label="上一件作品">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5L4 12L11 19" /></svg>
    </button>
    <button id="next" class="circle" aria-label="下一件作品">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12H20M13 5L20 12L13 19" /></svg>
    </button>
  </div>
  <button id="descend" class="cue">
    <span class="mouse" aria-hidden="true"></span>
    <span class="desktop">滚动下潜</span><span class="touch">上滑下潜</span>
  </button>
  <div id="depth" aria-hidden="true">
    <span id="metres"></span>
    <div class="ruler"></div>
  </div>
  <section id="shore" aria-label="湖底" inert>
    <button id="surface" class="back">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V3M5 10L12 3L19 10" /></svg>
      <span>返回作品</span>
    </button>
    <button id="socket" aria-label="将雷姆留下的宝石嵌入石盘" hidden></button>
    <button id="brush">
      <svg class="gesture" viewBox="0 0 110 44" aria-hidden="true">
        <path d="M5 30Q53 5 105 30" stroke-dasharray="1 5" />
        <g class="tip">
          <path d="M49 32V17C49 13 54 13 54 17V26V22C54 19 59 19 59 22V26V24C59 21 64 21 64 24V28V26C64 23 69 24 69 27V31Q69 44 58 43Q52 43 48 38L42 30Q40 26 44 26Z" />
        </g>
      </svg>
      <strong>拂去泥沙</strong>
      <span class="desktop">左右移动鼠标，或点击宝石</span>
      <span class="touch">左右轻扫，或轻触宝石</span>
      <span class="meter"><i></i></span>
    </button>
    <button id="release" class="cue">
      <span class="mouse" aria-hidden="true"></span>
      <span class="desktop">放入宝石，开启星门</span>
      <span class="touch">上滑或轻触，嵌入宝石</span>
    </button>
    <button id="again" class="cue">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5V11H10M4 11A8 8 0 1 1 6 18" /></svg>
      回到水面
    </button>
  </section>
  <section id="detail" role="dialog" aria-modal="true" aria-labelledby="title" inert>
    <button id="close" class="circle" aria-label="关闭作品详情" title="关闭 (Esc)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" /></svg>
    </button>
    <div class="notes">
      <div>
        <h2 id="title"></h2>
        <p id="meta"></p>
      </div>
      <p id="description"></p>
    </div>
    <button id="return" class="cue">
      <span class="mouse" aria-hidden="true"></span>
      <span class="desktop">滚动返回</span><span class="touch">滑动返回</span>
    </button>
  </section>
  <div id="loader" role="status">
    <img src="__MARK__" alt="" width="68" height="58" />
    <span>Showreel</span>
  </div>
  <p class="sr-only" id="live" role="status"></p>
</main>
`,En='#gallery{pointer-events:none}.card{display:block;position:absolute;left:50%;top:50%;text-align:center;border-radius:4.15%/6.5%;text-transform:uppercase;text-shadow:0 2px 14px #0413259c;will-change:transform;container-type:inline-size;-webkit-user-select:none;user-select:none}.card>*{position:absolute;pointer-events:none}.card .lettering{top:64%;left:50%;transform:translate(-50%,-50%) scale(var(--pass, 1));width:96%;white-space:nowrap}.title{display:block;color:#fff;font:300 10.8cqw/1.08 var(--mono);letter-spacing:.052em;padding-left:.052em;text-shadow:0 0 24px #8edaff42,0 0 4px #c6f1ff47,0 2px 18px #040f28d9;transition:letter-spacing .6s}.card:hover .title{letter-spacing:.075em}.caption{font-size:clamp(9px,1.84cqw,19px);display:flex;justify-content:center;align-items:center;gap:1.3em;margin-top:1.55cqw;letter-spacing:.14em;text-shadow:0 1px 4px #03041e,0 0 16px #091022}.caption:before{content:"";order:1;width:2.9em;height:1px;background:currentColor;opacity:.61}.caption span{order:2}.card .open{right:4.3%;bottom:6.8%;width:6.85cqw;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;border:1px solid #ecf8ff8a;background:#20395421;box-shadow:0 0 16px #caf0ff12 inset;transition:transform .38s,background .32s}.card .open svg{width:50%;height:50%;stroke-width:1.25}.card:hover .open{transform:rotate(9deg) scale(1.09);background:#d6f4ff35}#index{position:absolute;left:var(--inset);bottom:var(--bottom);text-shadow:0 0 8px #040915;font:400 clamp(12px,.94vw,16px) var(--mono)}#index h1{font-size:.85em;text-transform:uppercase;color:#dcecff;font-weight:400;letter-spacing:.16em;margin-bottom:17px}#index ol{list-style:none}#index button{text-transform:uppercase;height:clamp(28px,3.82vh,43px);color:#cfddf5d4;letter-spacing:.068em;text-shadow:inherit;gap:.94em;transition:color .3s}#index small{font-size:.84em;color:#c0d3f5c9}#index button:before{content:"";width:0;margin-right:-.94em;height:1px;background:var(--accent);box-shadow:0 0 9px var(--accent);transition:width .4s,margin-right .4s}#index [aria-current=true]:before{width:29px;margin-right:-.31em}#index button:hover,#index button[aria-current=true]{color:#fff}#index [aria-current=true] small{color:var(--accent)}#pager{position:absolute;bottom:var(--bottom);right:var(--inset);display:flex;align-items:center;gap:10px}.counter{display:flex;align-items:baseline;gap:10px;margin-right:13px;font-size:15px;color:#b0c7e1;text-shadow:0 0 6px #050b1a}#current{font-size:24px;color:#fff;font-weight:300}.slash{color:#adcee386}#depth{position:absolute;top:50%;right:0;width:86px;height:min(29vh,250px);transform:translateY(-50%);pointer-events:none;display:flex;align-items:center;justify-content:flex-end;gap:9px;color:#e7f5ff;text-shadow:0 1px 6px #030a15}#metres{font-size:11px;letter-spacing:.072em}.ruler{height:100%;width:28px;background:repeating-linear-gradient(to bottom,#def0ff70 0 1px,transparent 1px 7px) right var(--shift) / 7px 100%;background-repeat:no-repeat;-webkit-mask-image:linear-gradient(transparent,#000 37%,#000 63%,transparent);mask-image:linear-gradient(transparent,#000 37%,#000 63%,transparent);position:relative}.ruler:after{content:"";position:absolute;top:50%;right:0;width:100%;height:1px;background:#fff;box-shadow:0 0 6px #8ddcff}#detail{pointer-events:none;opacity:var(--details, 0)}#detail:not([inert]){pointer-events:auto}#close{position:absolute;top:var(--top);right:var(--inset)}.notes{position:absolute;width:min(69vw,102vh);top:80vh;left:50%;transform:translate(-50%) translateY(calc((1 - var(--details, 0)) * 20px));display:flex;justify-content:space-between;align-items:center;gap:20px}#title{font:300 clamp(21px,3.25vh,44px)/1.13 var(--mono);text-transform:uppercase;letter-spacing:.11em;margin-bottom:.25em}#meta{color:var(--accent);text-transform:uppercase;font-size:clamp(10px,1.43vh,16px);letter-spacing:.08em}#description{font:400 clamp(12px,1.55vh,18px)/1.85 var(--body);color:#dae2ed;max-width:min(53%,31em);letter-spacing:.06em}#return{bottom:max(1.8vh,env(safe-area-inset-bottom))}@media(max-aspect-ratio:7/5),(max-width:920px),(max-height:540px){#index{display:none}}@media(max-aspect-ratio:6/5){#depth{top:16%;height:10vh}.notes{width:min(91vw,102vh);top:calc(45.4vh + min(28.44vw,31.88vh))}}@media(max-aspect-ratio:4/5){.notes{display:block;text-align:center;top:calc(46.5vh + 28.44vw);width:84vw}#description{max-width:none;margin:18px auto 0;text-align:left;font-size:clamp(12px,3.45vw,16px)}#return{bottom:var(--bottom)}#depth{top:21%;height:13vh}#pager{left:var(--inset)}.counter{margin-right:auto}#descend{bottom:calc(var(--bottom) + 65px)}.caption{gap:1em;letter-spacing:.1em}.card .open{width:9cqw}}@media(max-height:540px){#pager{gap:6px}.counter{gap:5px;font-size:12px;margin-right:6px}#current{font-size:19px}#depth{display:none}#descend{height:34px}#return{top:max(1vh,env(safe-area-inset-top));bottom:auto;height:11vh}.notes{width:min(91vw,148vh)}#meta{font-size:10px}#description{line-height:1.45;font-size:11px}}@media(max-width:480px)and (max-height:690px){#description{margin-top:9px;line-height:1.55}#return{bottom:5px}}@media(max-width:680px)and (min-aspect-ratio:4/5){#pager .counter{display:none}}.card .lettering{opacity:var(--label, 1)}.card .caption{opacity:var(--face, 1)}.card .open{opacity:calc(var(--label, 1) * var(--face, 1))}.flat .card{background-color:#203554;background-position:center;background-size:cover;box-shadow:0 0 0 1px #b5efffc2 inset,0 0 30px #8badce38 inset,0 14px 54px #0004}.flat .card:before{position:absolute;content:"";top:0;right:0;bottom:0;left:0;border-radius:inherit;background:linear-gradient(170deg,transparent 24%,#01123378 80%);opacity:var(--label)}#shore{pointer-events:none;font-family:var(--body);opacity:0}#shore:not([inert]) button{pointer-events:auto}.back{position:absolute;left:var(--inset);bottom:var(--bottom);height:44px;gap:7px;font-size:12px;letter-spacing:.134em;text-shadow:0 1px 6px #060c19}.back svg{width:16px;transition:transform .34s}.back:hover svg{transform:translateY(-4px)}#socket{position:absolute;left:50%;top:34.5%;width:clamp(66px,13dvh,154px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%}#socket:is(:hover,:focus-visible){box-shadow:0 0 24px #66bcffa6,inset 0 0 24px #92deff66;outline:1px solid #b8eaff91}#brush{position:absolute;left:50%;bottom:11vh;transform:translate(-50%);flex-direction:column;gap:10px;white-space:nowrap;font-size:clamp(13px,1vw,16px);letter-spacing:.12em;text-shadow:0 2px 15px #010e1e,0 1px 4px #05121f;isolation:isolate}#brush strong{font-size:clamp(21px,1.8vw,28px);font-weight:500;letter-spacing:.3em;padding-left:.3em;text-shadow:0 0 18px #9eeaff88,0 2px 5px #000d20}#brush:before,#release:before,#again:before{position:absolute;content:"";width:min(165%,93vw);height:185%;z-index:-1;background:radial-gradient(ellipse closest-side,#01162a85,transparent)}#brush .gesture{width:120px;height:48px;overflow:visible;filter:drop-shadow(0 2px 5px #061d2e70)}.tip{fill:#fff1;animation:brush 2.8s ease-in-out infinite;transform-origin:55px 115px}@keyframes brush{0%,to{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}.meter{width:160px;height:2px;background:#c3f3ff48;box-shadow:0 2px 8px #01172742}.meter i{display:block;width:100%;height:100%;transform:scaleX(var(--revealed, 0));transform-origin:left;background:#fff;box-shadow:0 0 9px 1px #8bffff}#release,#again{font-size:15px;bottom:9vh;animation:appear .52s both}#release:before{height:310%}#again svg{width:19px}#again{bottom:var(--bottom);font-size:13px}@keyframes appear{0%{opacity:0;translate:0 10px}to{opacity:1;translate:0}}@media(max-width:680px){#brush,#release{bottom:16vh}#release{font-size:13px}}@media(max-height:540px){#brush{gap:6px;bottom:6vh}#brush .gesture{width:100px;height:40px}#release{bottom:var(--bottom)}}.page{--inset: clamp(26px, 3.55vw, 76px);--top: max(env(safe-area-inset-top), clamp(24px, 4.9vh, 62px));--bottom: max( calc(env(safe-area-inset-bottom) + 12px) , clamp(28px, 5.55vh, 70px));--accent: #92ddff;--line: rgba(202, 233, 255, .36);--mono: Architekt, "SFMono-Regular", Consolas, monospace;--body: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;color:#f1f7ff;font:400 14px/1.45 var(--mono);font-synthesis:none;-webkit-font-smoothing:antialiased;color-scheme:dark;scrollbar-width:none;overscroll-behavior:none}*{box-sizing:border-box}::-webkit-scrollbar{display:none}body,h1,h2,ol,p{margin:0;padding:0}button,a{color:inherit;font:inherit;cursor:pointer;background:none;text-decoration:none;border:0;padding:0;-webkit-tap-highlight-color:transparent}button{display:flex;align-items:center;justify-content:center}:focus-visible{outline:2px solid #bdecff;outline-offset:5px}[hidden]{display:none!important}svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#stage,#world,#gallery,#loader,#detail,#shore{position:fixed;top:0;right:0;bottom:0;left:0}#stage{isolation:isolate;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:pan-y pinch-zoom}#world{width:100%;height:100%;pointer-events:none}#loader{display:grid;place-content:center;justify-items:center;gap:15px;background:#06111c;z-index:10;font:400 13px var(--mono);text-transform:uppercase;letter-spacing:.28em;transition:opacity .38s,visibility .38s}#loader img{filter:drop-shadow(0 0 22px #83ceff8c);animation:breathe 1.4s ease-in-out infinite alternate}@keyframes breathe{0%{opacity:.46;transform:translateY(4px)}to{opacity:1;transform:translateY(-3px)}}.ready #loader{visibility:hidden;opacity:0;pointer-events:none}header{position:absolute;top:var(--top);left:var(--inset);right:var(--inset);display:flex;justify-content:space-between;align-items:center;pointer-events:none;transition:opacity .34s}header>*{pointer-events:auto}#home{gap:12px;text-transform:uppercase;letter-spacing:.15em;font:500 17px var(--body);text-shadow:0 2px 16px #041327b0}#home img{width:45px;height:auto;filter:drop-shadow(0 0 12px #97bfff54);transition:transform .4s}#home:hover img{transform:rotate(-12deg)}.tools{height:45px;border-radius:40px;border:1px solid var(--line);display:flex;align-items:center;background:linear-gradient(117deg,#10233961,#090e1b78);box-shadow:0 0 20px #ace5ff0c inset,0 8px 30px #070e2126;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);overflow:hidden}.tools button{height:100%;transition:color .3s,background .3s}.tools button:hover{color:#fff;background:#bce8ff18}#sound{text-transform:uppercase;gap:11px;letter-spacing:.045em;padding:0 19px 0 21px;font-size:12px}#fullscreen{width:53px;padding-right:5px;position:relative}#fullscreen:before{content:"";position:absolute;left:0;width:1px;height:16px;background:var(--line)}#fullscreen svg{width:19px}#screen-note{position:absolute;right:0;top:calc(100% + 10px);padding:8px 14px;border-radius:16px;background:#081321df;pointer-events:none;font:400 12px var(--body);letter-spacing:.06em}.wave{display:flex;gap:2.5px;align-items:center;height:22px}.wave i{height:6px;width:1.5px;background:currentColor}.wave i:nth-child(2){height:13px;animation-delay:-.21s}.wave i:nth-child(3){height:9px;animation-delay:-.33s}.wave i:nth-child(4){height:16px;animation-delay:-.14s}.wave i:nth-child(5){height:8px;animation-delay:-.07s}[aria-pressed=true] .wave{color:var(--accent)}[aria-pressed=true] .wave i{animation-name:playing;animation-duration:.43s;animation-iteration-count:infinite;animation-direction:alternate}@keyframes playing{0%{transform:scaleY(.44)}to{transform:scaleY(1.38)}}.circle{width:46px;height:46px;border:1px solid var(--line);background:#09142742;border-radius:50%;transition:border-color .25s,opacity .3s,background .25s,transform .3s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.circle:disabled{opacity:.54;background:#0611248f;cursor:default}.circle:not(:disabled):hover{border-color:#d4f7ff;background:#97ddff20;transform:scale(1.06)}.cue{position:absolute;bottom:var(--bottom);left:50%;transform:translate(-50%);gap:11px;height:44px;font:400 12px var(--body);letter-spacing:.19em;white-space:nowrap;text-shadow:0 1px 6px #000,0 0 14px #01081f}.cue:hover{text-shadow:0 0 13px #c0f6ff}.mouse{position:relative;width:15px;height:23px;border-radius:9px;border:1px solid currentColor;box-shadow:0 1px 8px #0003}.mouse:before{content:"";position:absolute;width:2px;height:5px;border-radius:2px;left:calc(50% - 1px);top:4px;background:currentColor;animation:wheel 2.1s ease-in-out infinite}@keyframes wheel{0%{opacity:0;transform:translateY(-2px)}22%{opacity:1}71%,to{opacity:0;transform:translateY(7px)}}.touch{display:none}@media(pointer:coarse){.desktop{display:none}.touch{display:inline}.mouse{border:0;width:11px;height:14px}.mouse:before{width:8px;height:8px;left:0;top:1px;background:none;border-top:1px solid;border-left:1px solid;rotate:45deg;animation-direction:reverse}}@media(max-width:680px){.page{--inset: 20px;--top: max( calc(env(safe-area-inset-top) + 12px) , 23px);--bottom: max( calc(env(safe-area-inset-bottom) + 10px) , 24px)}#home{font-size:13px;gap:9px;letter-spacing:.12em}#home img{width:34px}#sound{font-size:10px;padding:0 12px;gap:6px}#fullscreen{width:39px;padding-right:3px}.tools{height:40px}.wave{scale:.79}.circle{width:42px;height:42px}}@media(max-height:540px){.page{--top: max(10px, env(safe-area-inset-top));--bottom: max(12px, env(safe-area-inset-bottom))}#home{font-size:13px}#home img{width:32px}.tools{height:36px}.circle{width:36px;height:36px}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}#stage>:not(#world,#loader){filter:opacity(var(--interface, 1))}#loader,#again{display:none}',Rn="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2052%2044'%20fill='none'%20stroke='%23edfbff'%20stroke-width='2.2'%20stroke-linecap='round'%3e%3cpath%20d='M3%2027Q15%2038%2025%2021T49%2017'/%3e%3cpath%20d='M2%2021Q14%2032%2024%2015T48%2011'/%3e%3cpath%20d='M7%2015Q14%2021.5%2022.5%209T42%204'/%3e%3cpath%20d='M4%2033Q17%2044%2027%2027T50%2023'/%3e%3cpath%20d='M10%2040Q21%2046%2029.5%2033T45%2029'/%3e%3c/svg%3e",{root:Dt,body:Te,host:Re}=qt("works",_n.replaceAll("__MARK__",Rn),En);function R(a){const e=Dt.querySelector(a);if(!e)throw new Error(`缺少界面元素 ${a}`);return e}function Le(a){return String(a).padStart(2,"0")}function fe(a,e,n=!1){const t=n||e<.3;a.inert!==t&&(a.inert=t);const o=String(Math.round(1e3*e)/1e3);a.style.opacity!==o&&(a.style.opacity=o,a.style.visibility=e<.002?"hidden":"visible")}function Ln(a,e,n){const t=document.createElement("a");t.href=e,t.className="card",t.dataset.slug=a.slug,t.ariaLabel=`查看${a.name} · ${a.title}`,t.draggable=!1,t.innerHTML=`
    <span class="lettering">
      <span class="title"></span>
      <span class="caption"><span></span></span>
    </span>
    <span class="open">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5H6M19 5V18" /></svg>
    </span>
  `,t.querySelector(".title").textContent=a.title;const o=t.querySelector(".caption");o.prepend(a.medium),o.querySelector("span").textContent=a.year;const s={strength:0,x:0,y:0};let i=!1,p=0,l=0;function r(h){return{x:B(h.offsetX/t.offsetWidth),y:B(h.offsetY/t.offsetHeight)}}t.onpointermove=h=>{i=h.pointerType!=="touch";const m=r(h);p=2*m.x-1,l=2*m.y-1},t.onpointerleave=()=>{i=!1},t.onclick=h=>{h.metaKey||h.ctrlKey||h.shiftKey||h.altKey||(h.preventDefault(),n(h.detail?r(h):{x:.5,y:.5}))};function c({dt:h,reduced:m}){return m?(s.strength=s.x=s.y=0,s):(s.strength=de(s.strength,i?1:0,8,h),s.x=de(s.x,p*s.strength,10,h),s.y=de(s.y,l*s.strength,10,h),s)}function d(h,m,x){const{pose:u,distance:f,alpha:v,lettering:g,pass:w}=h,{width:b,height:S,journey:y}=m,{x:z,y:D,yaw:j,pitch:T,roll:Y,focal:H}=u;if(t.hidden=v<.001,t.hidden){i=!1;return}const U=Math.min(b*.87,S*.89),M=u.width/U;t.style.width=U+"px",t.style.height=U*u.height/u.width+"px",t.style.transform=`translate(-50%, -50%) translate3d(${z}px, ${D}px, 0) perspective(${H}px)
      rotateZ(${Y}deg) rotateY(${j}deg) rotateX(${T}deg) scale(${M})`,t.style.zIndex=x?"20":String(14-Math.round(f*10)),t.style.opacity=String(v),t.style.setProperty("--label",String(g/v));const k=(1-C(f,.49,.92))*(1-C(y.sink,.05,.27));t.style.setProperty("--face",String(k)),t.style.setProperty("--pass",String(1+3*w*w)),t.style.pointerEvents=!y.inProject&&y.sink<.12&&f<1.26?"auto":"none",t.tabIndex=f<.51?0:-1}return{link:t,tilt:c,place:d}}function Vn(a){const e=R("#gallery"),n=R("#index"),t=R("#index ol"),o=R("#pager"),s=R("header"),i=R("#depth"),p=R("#metres"),l=R("#shore"),r=R("#brush"),c=R("#socket"),d=R("#release"),h=R("#again"),m=R("#surface"),x=R("#detail"),u=R("#close"),f=R("#descend"),v=R("#current"),g=R("#next"),w=R("#previous"),b=R("#live"),S=ne.map((U,M)=>{const k=Ln(U,a.href(U.slug),P=>a.open(M,P));e.append(k.link);const L=document.createElement("li"),q=document.createElement("button"),A=document.createElement("small");return A.textContent=Le(M+1),q.append(A,U.title),q.onclick=()=>a.seek(M),L.append(q),t.append(L),{...k,button:q}});R("#total").textContent=Le(S.length),u.onclick=R("#return").onclick=a.close;let y=-1,z=-1,D=!1,j=!1,T=!1;function Y(U,M){D=M;const k=ne[U];document.title=`${k.title} · Showreel`,R("#title").textContent=k.title,R("#meta").textContent=`${k.name}  /  ${k.medium}  /  ${k.year}`,R("#description").textContent=k.description,x.inert=!1,e.inert=!0,u.focus({preventScroll:!0}),z=U}function H(U,M){const{journey:k}=U,{inProject:L,selected:q,phase:A,position:P,last:_,sink:V,flight:O}=k,E=(1-C(A,0,.26))*(1-C(V,.01,.33)),N=q>=0?q:Math.min(_,Math.round(P));if(y!==N){y=N;const Q=ne[N];Te.style.setProperty("--accent",Q.accent),v.textContent=Le(N+1),S.forEach(({button:ee},ce)=>ee.setAttribute("aria-current",String(N===ce))),g.ariaLabel=y===_?"前往湖底":"下一件作品",b.textContent=`${Q.name}，第 ${y+1} 件，共 ${S.length} 件`}w.disabled=P<.01,fe(n,E,L),fe(o,E,L),fe(f,(1-C(A,0,.26))*(1-C(V,.71,.84)),L),fe(s,(1-C(A,0,.29))*(1-C(O,0,.26)),L),fe(i,(1-C(A,0,.23))*(1-C(O,.04,.35))),i.style.setProperty("--shift",P*184%7+"px");const I=`${String(Math.round(Math.min(P,k.floor)*40)).padStart(3,"0")} m`;p.textContent!==I&&(p.textContent=I),e.inert=L||V>.12,x.style.setProperty("--details",String(C(A,.58,.97))),x.inert=!L||k.closing,!L&&z>=0&&(location.hash.startsWith("#anime/")||(document.title=ft),D&&S[z].link.focus({preventScroll:!0}),z=-1),fe(l,C(V,.83,.94)*(1-C(O,0,.26)));const X=O>.9;k.atFloor&&!k.exposed&&!j?b.textContent="已到湖底。拂去泥沙，将雷姆留下的宝石嵌入石盘，或按向下方向键。":X&&!T&&(b.textContent="已进入番剧星系。向上滚动返回宝石，向下滚动前往游戏。"),j=k.atFloor,T=X,m.hidden=X,c.hidden=!k.nearBed,r.hidden=k.exposed||!k.nearBed,r.style.setProperty("--revealed",String(M));const $=k.target<k.floor&&!k.nearBed;return d.hidden=!k.exposed||O>.075||$,h.hidden=!X,S.map(({tilt:Q,place:ee},ce)=>{const nt=Ct(U,ce,Q(U));return ee(nt,U,ce===q),nt})}return{project:Y,update:H}}function Hn(){const a=R("#fullscreen"),e=R("#screen-note");let n=0;if(!document.fullscreenEnabled){a.hidden=!0;return}a.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(t){console.warn("全屏不可用",t),e.textContent=document.fullscreenElement?"请按 Esc 退出全屏":"浏览器暂未允许全屏",e.hidden=!1,window.clearTimeout(n),n=window.setTimeout(()=>{e.hidden=!0},2600)}},document.addEventListener("fullscreenchange",()=>{e.hidden=!0;const t=!!document.fullscreenElement;a.ariaLabel=a.title=t?"退出全屏":"进入全屏",a.querySelector("path").setAttribute("d",t?"M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20":"M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15")})}const At="#/work",Bn={x:.5,y:.5};function et(a){return At+"/"+a}function qn(){const a=location.hash.replace(/\/$/,"");return ne.findIndex(e=>et(e.slug)===a)}function Un(a,e,n){history.scrollRestoration="manual";function t(i,p){var r;if(a.inProject||a.sink>.12)return;a.open(i,p),e();const l={anchor:a.position,fromGallery:!0};history.pushState(l,"",et(ne[i].slug)),n(i,((r=document.activeElement)==null?void 0:r.matches(":focus-visible"))===!0)}function o(){var i;!a.inProject||a.closing||(a.close(),(i=history.state)!=null&&i.fromGallery?history.back():history.replaceState(null,"",At))}function s(i){var l;const p=qn();if(p>=0){const r=(l=history.state)==null?void 0:l.anchor,c=typeof r=="number"&&Math.abs(r-p)<=1.26?r:p,d=a.inProject&&a.selected!==p;d&&(a.close(),a.update(0,!0)),a.seek(c,!0);const h=i||d;a.open(p,Bn,h),n(p,!1)}else a.close();p>=0&&e()}return addEventListener("popstate",()=>s(!1)),s(!0),{open:t,close:o}}function In(){const a=new AudioContext,e=a.createGain();e.gain.value=0,e.connect(a.destination);const n=re(783),t=a.createBuffer(2,a.sampleRate*5,a.sampleRate);for(let x=0;x<t.numberOfChannels;x++){const u=t.getChannelData(x);for(let f=0;f<u.length;f++)u[f]=n()*2-1}const o=a.createBufferSource();o.buffer=t,o.loop=!0;const s=a.createBiquadFilter();s.type="lowpass",s.frequency.value=300;const i=a.createGain();i.gain.value=.21,o.connect(s).connect(i).connect(e),o.start();const p=[55,82.41,110.06,164.81].map((x,u)=>{const f=a.createOscillator();f.frequency.value=x;const v=a.createGain();return v.gain.value=.046/(1+u),f.connect(v).connect(e),f.start(),v});function l(x,u=0,f=.047){const v=a.createOscillator(),g=a.createGain(),w=a.currentTime+u;v.frequency.setValueAtTime(x,w),v.frequency.exponentialRampToValueAtTime(x*1.015,w+.28),g.gain.setValueAtTime(1e-4,w),g.gain.exponentialRampToValueAtTime(f,w+.054),g.gain.exponentialRampToValueAtTime(1e-4,w+2.9),v.connect(g).connect(e),v.start(w),v.stop(w+3)}let r=!1,c=-1,d=0,h=!1;function m(x,u,f){const{position:v,dive:g,flight:w}=x,b=B(Math.abs(d-v)/f/3),S=a.currentTime,y=Math.round(v);if(c!==y){c=y;const j=[329.63,440,493.88,246.94,369.99,554.37];l(j[y%j.length],0,.036),w>.63&&(l(659.25,.21),l(987.77,.51,.019))}const z=w>=Ge;z&&!r&&(l(493.88,0,.085),l(739.99,.096,.068),l(987.77,.23,.057)),r=z,h!==x.inProject&&(h=x.inProject,l(h?164.81:329.63),l(h?220:493.88,.15));const D=Math.sin(g*Math.PI)*.8+b+u*.79;s.frequency.setTargetAtTime(243+720*D+960*u,S,.16),i.gain.setTargetAtTime((.24+.23*D)*(1-.83*w),S,.12),p.forEach((j,T)=>{const Y=(.041+.018*Math.sin(S*(.42+T*.13)))/(T+1);j.gain.setTargetAtTime(Y*(1.2+g),S,.19)}),d=v}return{audio:a,master:e,update:m}}function $n(){const a=R("#sound"),e=R("#sound-label");let n,t=!1,o=0;async function s(l){n??(n=In());const{audio:r,master:c}=n;window.clearTimeout(o),t=l,t?await r.resume():o=window.setTimeout(()=>{t||r.suspend().catch(i)},850),c.gain.setTargetAtTime(t?.72:0,r.currentTime,.13),a.setAttribute("aria-pressed",String(t)),a.ariaLabel=t?"关闭声音":"开启声音",e.textContent=t?"Sound on":"Sound off"}function i(l){t=!1,a.hidden=!0,console.warn("声音不可用",l)}a.hidden=typeof AudioContext>"u",document.addEventListener("visibilitychange",()=>{n&&(t&&!document.hidden?n.audio.resume():n.audio.suspend()).catch(i)});function p(l,r,c){t&&(n==null||n.update(l,r,c))}return{update:p,setEnabled:l=>s(l).catch(i)}}const We=4400,Yn=.082,at=144,it=.37,pe=1/60,On=.135,jt=4,Nn=.26;class Gn{constructor(e){W(this,"columns");W(this,"rows");W(this,"heights");W(this,"field");W(this,"grains");W(this,"count",0);W(this,"version",0);W(this,"cleared",0);W(this,"random",re(42806));W(this,"rest",0);W(this,"accumulator",0);W(this,"previous");W(this,"scaleX",1);W(this,"scaleY",1);this.columns=Math.round(at*B(e,1,2)),this.rows=Math.round(at*B(1/e,1,2)),this.heights=new Float32Array(this.columns*this.rows),this.field=new Uint8Array(this.heights.length),this.grains=Array.from({length:We},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,mass:0,size:0})),this.resize(e),this.reset()}resize(e){this.scaleX=Math.max(e,1),this.scaleY=Math.max(1/e,1),this.release()}reset(){this.heights.fill(1),this.count=this.rest=this.accumulator=0,this.random=re(42806),this.release(),this.pack()}release(){this.previous=void 0}pack(){let e=0;for(let n=0;n<this.heights.length;n++){const t=this.heights[n];this.field[n]=Math.round(255*B(t/jt)),t<=Nn&&e++}this.cleared=e/this.heights.length,this.version++}deposit(e,n,t){const o=B(e*this.columns-.5,0,this.columns-1),s=B(n*this.rows-.5,0,this.rows-1),i=Math.min(Math.floor(o),this.columns-2),p=Math.min(Math.floor(s),this.rows-2),l=i+p*this.columns,r=o-i,c=s-p;this.heights[l]+=t*(1-r)*(1-c),this.heights[l+1]+=t*r*(1-c),this.heights[l+this.columns]+=t*(1-r)*c,this.heights[l+this.columns+1]+=t*r*c}displace(e,n,t,o,s,i){const{columns:p,rows:l,scaleX:r,scaleY:c,heights:d}=this,h=Math.max(0,Math.floor((e-s/r)*p)),m=Math.max(0,Math.floor((n-s/c)*l)),x=Math.min(p-1,Math.floor((e+s/r)*p)),u=Math.min(l-1,Math.floor((n+s/c)*l)),f=Math.hypot(t,o),v=f>0?t/f:1,g=f>0?o/f:0;for(let w=m;w<=u;w++)for(let b=h;b<=x;b++){const S=b+w*p,y=(b+.5)/p,z=(w+.5)/l,D=(y-e)*r/s,j=(z-n)*c/s,T=D*D+j*j;if(T>=1||d[S]<.003)continue;const Y=(1-C(T,.13,1))*i,H=d[S]*B(Y*(.86+.28*this.random()));d[S]-=H;const U=D*g-j*v,M=D*v+j*g,k=U+Math.sign(U)*.29+(this.random()-.5)*.27,L=M*.57+.31+this.random()*.14,q=s*(1+this.random()*.42)/Math.max(.05,Math.hypot(k,L)),A=e+(v*L+g*k)*q/r,P=n+(g*L-v*k)*q/c;if(this.count<We&&H>.04&&this.random()<.075){const _=this.grains[this.count++];_.x=y,_.y=z,_.z=0,_.vx=(A-y)*(3.8+this.random()*2.4),_.vy=(P-z)*(3.8+this.random()*2.4),_.vz=.33+this.random()*1.34,_.size=.33+this.random()**3,_.mass=H}else this.deposit(A,P,H)}this.rest=26}stroke(e,n=!1){const t=this.previous??e;this.previous=e;const o=(e.x-t.x)*this.scaleX,s=(e.y-t.y)*this.scaleY,i=Math.hypot(o,s);if(!n&&i<1e-5)return;const p=On*(.92+.18*B(i*15)),l=Math.max(1,Math.ceil(i/(p*.21))),r=n?1.15:1-Math.exp(-5.5*i/(l*p));for(let c=1;c<=l;c++){const d=c/l;this.displace(t.x+(e.x-t.x)*d,t.y+(e.y-t.y)*d,o,s,p,r)}}slide(e,n){const t=this.heights[e]-this.heights[n];if(Math.abs(t)>it){const o=(t-Math.sign(t)*it)*.31;this.heights[e]-=o,this.heights[n]+=o}}step(){const e=Math.exp(-4.9*pe);for(let n=this.count-1;n>=0;n--){const t=this.grains[n];t.vx*=e,t.vy*=e,t.vz-=3.4*pe,t.x+=t.vx*pe,t.y+=t.vy*pe,t.z+=t.vz*pe,t.z<=0&&(this.deposit(t.x,t.y,t.mass),this.grains[n]=this.grains[--this.count],this.grains[this.count]=t,this.rest=Math.max(4,this.rest))}if(this.rest>0){for(let n=0;n<this.rows;n++)for(let t=0;t<this.columns;t++){const o=n*this.columns+t;t+1<this.columns&&this.slide(o,o+1),n+1<this.rows&&this.slide(o,o+this.columns)}this.rest--}}update(e){if(!(!this.rest&&!this.count)){for(this.accumulator+=e;this.accumulator>=pe;)this.step(),this.accumulator-=pe;this.pack()}}}function Xn(a,e,n,t){const o=Math.cos,s=o(-.48*n+5.4*t),i=o(2.56*n+5.4*t),p=o(4.16*n+2.4*t),l=o(-4.16*n+1.35*t),r=-.48*s+2.56*i+4.16*(p-l),c=3*o(1.8*e+3*t)+4.5*o(4.8*e+4.5*t)+1.2*o(-7*e+1.2*t)+2.13*o(-5*e+2.13*t)+5.4*(s+i)+2.4*p+1.35*l,d=o(-.48*t+5.4*e-125.796),h=o(2.56*t+5.4*e+17.692),m=o(4.16*t+2.4*e+150.512),x=o(-4.16*t+1.35*e-222.137),u=-.48*d+2.56*h+4.16*(m-x),f=3*o(1.8*n+3*e-2.82)+4.5*o(4.8*n+4.5*e+74.37)+1.2*o(-7*n+1.2*e-256.72)+2.13*o(-5*n+2.13*e-207.683)+5.4*(d+h)+2.4*m+1.35*x,v=o(-.48*e+5.4*n-707.916),g=o(2.56*e+5.4*n-482.348),w=o(4.16*e+2.4*n+9.872),b=o(-4.16*e+1.35*n-476.747),S=-.48*v+2.56*g+4.16*(w-b),y=3*o(1.8*t+3*n-194.58)+4.5*o(4.8*t+4.5*n-83.13)+1.2*o(-7*t+1.2*n-845.2)+2.13*o(-5*t+2.13*n-762.185)+5.4*(v+g)+2.4*w+1.35*b;return a.set(y-u,c-S,f-r).normalize()}const _e=12,Ve=60,Ft=.005*1.73,Zn=Math.fround(Ft),He=.2;class Qn{constructor(){W(this,"position",new Float32Array(3*_e));W(this,"next",new Float32Array(3*_e));W(this,"velocity",new ae);W(this,"color",new ae);W(this,"life",1)}spawn(e,n,t){this.life=1;for(let o=0;o<this.position.length;o+=3)this.position[o]=e,this.position[o+1]=n,this.position[o+2]=t}predict(e,n){const t=this.position,o=this.next,s=e*.1,i=Math.fround(t[0]+this.velocity.x*.1),p=Math.fround(t[1]+this.velocity.y*.1),l=Math.fround(t[2]+this.velocity.z*.1);Xn(n,i*.05+s,p*.05+s,l*.05+s),o[0]=i+n.x*.05,o[1]=p+n.y*.05,o[2]=l+n.z*.05;for(let r=3;r<t.length;r+=3){const c=t[r-3]-t[r],d=t[r-2]-t[r+1],h=t[r-1]-t[r+2];c*c+d*d+h*h>1?(o[r]=t[0],o[r+1]=t[1],o[r+2]=t[2]):(o[r]=t[r]+c*He,o[r+1]=t[r+1]+d*He,o[r+2]=t[r+2]+h*He)}}advance(){const e=this.position;this.position=this.next,this.next=e,this.life=Math.fround(this.life-Zn)}}const ve=2*Math.ceil(.9/Ft),Kn=.53,me=_e-2,ye=40*Math.tan(Math.PI/12),ke=2*(me+2);class Wt{constructor(){W(this,"pool",Array.from({length:ve},()=>new Qn));W(this,"count",0);W(this,"flow",new ae);W(this,"tint",new Qt);W(this,"rand",re(38291));W(this,"anchor");W(this,"previous",-1);W(this,"pending")}spawn(e,n){const t=this.pending;if(!t)return;this.pending=void 0;const o=this.anchor??t,s=(t.x-o.x)*n*ye,i=(t.y-o.y)*ye,p=Math.hypot(s,i);if(p<Kn&&!t.tap)return;this.anchor=t;const l=.33/Math.max(.8,p),r=.555+.105*Math.sin(e*.83)+.063*Math.sin(e*1.46),c=Math.atan2(i,s);for(let d=-1;d<=1&&this.count<ve;d+=2){const h=this.pool[this.count++],m=d*(.07+this.rand()*.17);h.spawn(t.x*n*ye-Math.sin(c)*m,t.y*ye+Math.cos(c)*m,(this.rand()-.5)*.55),h.velocity.set(s*l-m*.55,i*l+m*.49,0),this.tint.setHSL(r+d*.062,.91,.71+this.rand()*.09),h.color.set(this.tint.r,this.tint.g,this.tint.b)}}read(e){(e.begin||!this.anchor)&&(this.anchor=e),this.pending=e}reset(e){this.count=0,this.anchor=void 0,this.pending=void 0,this.previous=e}update(e,n,t){(this.previous<0||e<this.previous||e-this.previous>.25)&&this.reset(e);let o=0;const s=e*Ve,i=Math.floor(s+1e-7);for(let p=Math.floor(this.previous*Ve+1e-7)+1;p<=i;p++){const l=p/Ve;for(;o<t.length&&t[o].time<=l+1e-7;)this.read(t[o++]);for(let r=this.count-1;r>=0;r--){const c=this.pool[r];c.advance(),c.life<=.1&&(this.pool[r]=this.pool[--this.count],this.pool[this.count]=c)}this.spawn(l,n);for(let r=0;r<this.count;r++)this.pool[r].predict(l,this.flow)}for(;o<t.length;)this.read(t[o++]);return this.previous=e,B(s-i)}}function Jn(){const a=new Wt,e=new le,n=new ie(new Float32Array(ve*ke*3),3),t=new ie(new Float32Array(ve*ke*4),4),o=new ie(new Float32Array(ve*ke*2),2),s=[];for(let c=0;c<ve;c++)for(let d=-1;d<=me;d++){const h=c*ke+(d+1)*2;o.setXY(h,d,-1),o.setXY(h+1,d,1),d<me&&s.push(h,h+1,h+2,h+1,h+3,h+2)}e.setIndex(s),e.setAttribute("position",n.setUsage(je)),e.setAttribute("uv",o),e.setAttribute("traits",t.setUsage(je));const i=new K({transparent:!0,depthWrite:!1,depthTest:!1,blending:Qe,side:Ze,forceSinglePass:!0,vertexShader:`
      attribute vec4 traits;
      varying vec4 pigment;
      varying vec2 coord;
      void main() {
        gl_Position = vec4(position.xy, 0., 1.);
        coord = uv;
        pigment = traits;
      }
    `,fragmentShader:`
      varying vec4 pigment;
      varying vec2 coord;
      void main() {
        float head = length(vec2(coord.x * (coord.x < 0. ? 1. : .43), coord.y));
        float along = max(0., coord.x * .1);
        float falloff = 1. - smoothstep(.04, 1., along);
        float r = abs(coord.y);
        float body = exp(-r * r * (41. + along * 180.)) * falloff * step(0., coord.x);
        float glow = exp(-5.8 * head * head) * .28;
        float core = 1. - smoothstep(.09, .34, head);
        vec3 color = mix(pigment.rgb, vec3(1.), .77 * core);
        float a = 1.43 * core + .55 * body + glow;
        gl_FragColor = vec4(color, a * pigment.w);
      }
    `}),p=new se(e,i);p.frustumCulled=!1,p.renderOrder=30;const l=new Float32Array(_e*3);function r({time:c,width:d,height:h,journey:m,reduced:x},u){const f=d/h,v=(1-C(m.sink,.42,.96))*(1-C(m.phase,0,.27));(x||v===0)&&a.reset(c);const g=a.update(c,f,v&&!x?u:[]);if(p.visible=a.count>0,!p.visible)return;const w=.31*B(770/h,.78,1.42);let b=0;for(let S=0;S<a.count;S++){const y=a.pool[S],z=v*C(y.life,.1,.48);for(let T=0;T<l.length;T++)l[T]=y.position[T]+(y.next[T]-y.position[T])*g;let D=0,j=1;for(let T=-1;T<=me;T++){const Y=3*Math.max(0,T),H=Math.max(0,Y-3),U=l[H]-l[Y+3],M=l[H+1]-l[Y+4],k=Math.hypot(U,M);k>1e-4&&(D=U/k,j=M/k);const L=T<0?w:0,q=w*(1-.5*C(T,0,me)),A=ye*(1-l[Y+2]/40);for(let P=-1;P<=1;P+=2){const _=l[Y]+L*D-P*q*j,V=l[Y+1]+L*j+P*q*D;n.setXYZ(b,_/(A*f),V/A,0),t.setXYZW(b,y.color.x,y.color.y,y.color.z,z),b++}}}e.setDrawRange(0,a.count*(me+1)*6),n.clearUpdateRanges(),t.clearUpdateRanges(),n.addUpdateRange(0,b*n.itemSize),t.addUpdateRange(0,b*t.itemSize),n.needsUpdate=t.needsUpdate=!0}return{mesh:p,update:r}}const eo="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-still-BMap-lyZ.webp",to="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-chain-F3H3sVkH.webp",no="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-anchor-wide-BfJCcaCp.webp",oo="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-anchor-tall-DIjImngZ.webp",ao="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-sand-V26dbRaH.webp",io="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-relic-CmrfESZq.webp",so="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-tuff-mtpAcWix.webp";async function ro(a,e,n){const t=document.createElement("canvas");t.id=a.id,t.ariaHidden="true",a.replaceWith(t);const o=t.getContext("2d"),s=document.createElement("canvas");s.width=e.columns,s.height=e.rows;const i=s.getContext("2d"),p=i.createImageData(s.width,s.height),l=document.createElement("canvas"),r=l.getContext("2d"),c=new Wt;async function d(M){const k=new Image;k.crossOrigin="anonymous",k.src=M;try{await k.decode()}catch(L){console.warn("预览贴图不可用",L)}return k}const h=ne.filter((M,k)=>Ee(Math.abs(k-n))>0),[m,x]=await Promise.all([eo,to,...h.map(M=>M.cover)].map(d)),u=Dt.querySelectorAll(".card");u.forEach((M,k)=>{M.style.backgroundImage=`url("${ne[k].cover}")`});const f=Promise.all([ao,io,so,no,oo].map(d)),v=Ie(f);function g(){const{cells:M,diameter:k}=ut(innerWidth/innerHeight);return{diameter:k,cells:M.map(L=>({cell:L,path:mt(L)}))}}let w=g(),b=-1,S=-1;function y(){const M=Math.min(1.5,devicePixelRatio);t.width=Math.round(innerWidth*M),t.height=Math.round(innerHeight*M),o.setTransform(M,0,0,M,0,0),l.width=innerWidth,l.height=innerHeight,b=-1,w=g()}function z(M){if(!M.width){o.fillStyle="#0d243b",o.fillRect(0,0,innerWidth,innerHeight);return}const k=Math.max(innerWidth/M.width,innerHeight/M.height),L=M.width*k,q=M.height*k;o.drawImage(M,(innerWidth-L)/2,(innerHeight-q)/2,L,q)}function D(M,k){const[L,q,A]=v();z(hn);const{cells:P,diameter:_}=w,V=C(M,Ge,Xe),O=V<.6?"#6ee0ff":"#ffcf70";for(const{cell:E,path:N}of P){const I=vt(E,M,k);if(!I.scale||I.z>=xe*.97||!e.cleared&&!M)continue;const X=innerHeight*xe/(xe-I.z),$=X*I.scale,Q=_*$;o.save(),o.translate(innerWidth/2+I.x*X,innerHeight/2-I.y*X),o.rotate(I.rz),o.scale(Math.cos(I.ry),Math.cos(I.rx)),o.beginPath();for(const ce of N)o.lineTo((ce.x-E.x)*$,(E.y-ce.y)*$);o.closePath(),o.save(),o.clip(),o.fillStyle="#453e31",o.fillRect(-$,-$,2*$,2*$),E.outer<_*.5&&q.naturalWidth?o.drawImage(q,-E.x*$-Q/2,E.y*$-Q/2,Q,Q):A.naturalWidth&&o.drawImage(A,-$/2,-$/2,$,$),o.fillStyle="#02122388",o.fillRect(-$,-$,2*$,2*$),o.restore();const ee=E.inner<_*.56*V;o.lineWidth=ee?2.3:1.2,o.strokeStyle=ee?O:"#b880428c",o.shadowColor=ee?O:"#61331c",o.shadowBlur=ee?13:3,o.stroke(),o.restore()}if(!(M>=Ce)){if(b!==e.version){for(let E=0;E<e.heights.length;E++)p.data[4*E+3]=255*C(e.heights[E],.12,.48);i.putImageData(p,0,0),b=e.version,r.globalCompositeOperation="copy",r.translate(0,innerHeight),r.scale(1,-1),r.drawImage(s,0,0,innerWidth,innerHeight),r.resetTransform(),r.globalCompositeOperation="source-in",L.naturalWidth&&(r.drawImage(L,0,0,innerWidth,innerHeight),r.globalCompositeOperation="source-atop"),r.fillStyle="#030f1cd9",r.fillRect(0,0,innerWidth,innerHeight)}o.save(),o.globalAlpha*=1-C(M,0,Ce),o.drawImage(l,0,0),o.restore()}}function j(M){const k=C(M.position,0,M.last);k<1&&z(m),k>0&&(o.globalAlpha=k,z(x),o.globalAlpha=1)}const T=.813,Y=.105;function H(M){const[k,,,L,q]=v(),A=gt(M),P=Math.cos(A.pitch),_=-Math.sin(A.pitch),V=xe*(A.height*P-A.z*_)/(A.height*_+A.z*P),O=Math.min(0,.5+V-T),E=(1+O)*innerHeight;if(E>0){const I=C(M.sink,.03,.418);I<1&&z(x),o.save(),o.globalAlpha=I,o.translate(0,O*innerHeight),z(innerWidth/innerHeight<.7?q:L),o.restore()}if(!k.naturalWidth)return;const N=E-Y*innerHeight;for(let I=Math.max(0,Math.floor(N));I<innerHeight;I+=2){o.globalAlpha=C(I,N,E);const X=(I/innerHeight-.5)/xe,$=A.height/Math.max(.01,_+P*X),Q=A.z-(P-_*X)*$,ee=Math.abs((.5+(Q-De)/Ae)%1);o.drawImage(k,0,ee*(k.height-2),k.width,2,0,I,innerWidth,2),o.fillStyle="#030f1cd9",o.fillRect(0,I,innerWidth,2)}o.globalAlpha=1}function U(M,k,L,q){if(M>=.75){t.style.clipPath="";return}const A=k*.89+M*7,P=1.14-1.3*C(M,.06,.75),_=[];for(let V=0;V<=60;V++){const O=(V/60-.5)*L/q,E=.031*Math.sin(7*O+A)+.013*Math.sin(22*O-A);_.push(V/60*100+"% "+(P-E)*100+"%")}t.style.clipPath="polygon("+_.join(",")+",100% 120%,0% 120%)"}return{resize:y,async preload(M){M(.5),await Promise.all(ne.filter(k=>!h.includes(k)).map(k=>d(k.cover))),M(.75),await f,M(1)},ready(M,k){return M<=k||!!v()},draw(M,k,L,q){const{journey:A,time:P,reduced:_,height:V,width:O}=M;if(U(A.immersion,P,O,V),A.sink>=.95?D(A.flight,_):A.sink>0?H(A):(j(A),o.fillStyle=`rgba(4, 12, 25, ${A.dive*.85})`,o.fillRect(0,0,O,V)),!_&&!A.inProject&&!A.sink){c.update(P,O/V,q),o.save(),o.fillStyle="#f1fcff",o.shadowColor="#74d9ff",o.shadowBlur=10;const E=V/(80*Math.tan(Math.PI/12));for(let N=0;N<c.count;N++){const{life:I,position:X}=c.pool[N];for(let $=0;$<X.length;$+=3){const Q=O/2+X[$]*E,ee=V/2-X[$+1]*E;o.globalAlpha=B(I-$*.028),o.beginPath(),o.arc(Q,ee,$?1.2:2.8,0,Math.PI*2),o.fill()}}o.restore()}if(S>=0&&S!==A.selected&&u[S].style.removeProperty("border-radius"),S=A.selected,A.inProject){const E=k[A.selected];u[A.selected].style.borderRadius=(1-E.reveal)*34+"px"}}}}const oe=`float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = smoothstep(0., 1., fract(p));
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

// A moving sheet of converging light, shared by the water, bed and stone.
float caustic(vec2 p, float t) {
  vec3 q = vec3(p, .21 * t);
  mat3 basis = mat3(-2., -1., 2., 3., -2., 1., 1., 2., 2.);
  q = basis * q;
  float v = length(.5 - fract(q));
  q = basis * q * .48;
  v = min(v, length(.5 - fract(q)));
  q = basis * q * .46;
  v = min(v, length(.5 - fract(q)));
  return pow(clamp(1. - v * 1.52, 0., 1.), 4.);
}
`;function lo(){const a=new Se(1,1,{depthBuffer:!1});a.texture.wrapS=a.texture.wrapT=Ke;const e=new wt,n={time:{value:0},aspect:{value:1},resolution:{value:new G}},t=new K({uniforms:n,transparent:!0,blending:Qe,side:Ze,depthTest:!1,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 incident;
      uniform float time, aspect;
      uniform vec2 resolution;
      vec2 deflect(vec2 p, vec2 wave, float speed, float amplitude) {
        float phase = dot(wave, p) + speed * time;
        return wave * sin(phase) * amplitude / dot(wave, wave);
      }
      void main() {
        vec2 ratio = vec2(aspect, 1.);
        vec2 p = position.xy * (ratio + .32);
        incident = p / ratio * resolution;
        vec2 offset = deflect(p, vec2(14., 8.), .42, .74)
          + deflect(p, vec2(8., -21.), .66, .77)
          + deflect(p, vec2(35., 15.), -.64, .54)
          + deflect(p, vec2(21., 36.), .81, .48)
          + deflect(p, vec2(-38., 33.), -.76, .35)
          + deflect(p, vec2(64., -24.), 1.12, .29)
          + deflect(p, vec2(37., 77.), -.93, .26);
        gl_Position = vec4((p + offset) / ratio * 2., 0., 1.);
      }
    `,fragmentShader:`
      varying vec2 incident;
      void main() {
        vec2 dx = dFdx(incident);
        vec2 dy = dFdy(incident);
        float energy = abs(dx.x * dy.y - dx.y * dy.x);
        gl_FragColor = vec4(vec3(min(.66, energy * .119)), 1.);
      }
    `}),o=new se(new Fe(1,1,192,144),t);o.frustumCulled=!1;function s(i,p,l){const r=Math.round(Math.min(570,900/l)),c=Math.round(r*l);a.setSize(c,r),n.resolution.value.set(c,r),n.aspect.value=l,n.time.value=p,i.setRenderTarget(a),i.render(o,e)}return{draw:s,map:a.texture}}const co=`uniform float time, flight, powered, diameter;
uniform sampler2D grain, rock, relic;
uniform vec2 pointer;
varying vec4 block;
varying vec3 localPoint, axis, viewNormal, eye;
varying float lift;

void main() {
  vec2 plane = block.xy;
  vec2 uv = .5 + plane / diameter;
  float radius = length(uv - .5);
  float front = smoothstep(.64, .99, axis.z);
  float carved = (1. - smoothstep(.477, .509, radius)) * front;
  float age = block.z;
  vec3 source = vec3(plane, localPoint.z) * 1.86 + vec3(age, .3 - age, age * .82) * .47;
  vec3 axes = pow(abs(axis), vec3(5.));
  axes /= max(.001, axes.x + axes.y + axes.z);
  vec3 tuff = texture2D(rock, source.xy).rgb * axes.z
    + texture2D(rock, source.yz).rgb * axes.x
    + texture2D(rock, source.xz).rgb * axes.y;
  vec3 pattern = texture2D(relic, uv).rgb;
  vec3 chips = texture2D(grain, source.xy * .9).rgb * axes.z
    + texture2D(grain, source.yz).rgb * axes.x
    + texture2D(grain, source.xz).rgb * axes.y - .5;
  vec3 stone = mix(tuff, pattern, carved);
  float value = dot(stone, vec3(.31, .61, .08));
  float damp = smoothstep(.27, .83, noise(plane * 6. + age));
  float wear = smoothstep(.23, .7, tuff.g + .13 * chips.x);
  float stepUp = smoothstep(.015, .33, lift);
  float slope = texture2D(relic, uv + vec2(.001, -.001)).g - pattern.g;
  vec3 eyeDir = normalize(eye);
  vec3 N = normalize(normalize(viewNormal) + vec3(chips.xy * .44 + slope * carved * vec2(.49, -.72), 0.));
  vec3 sun = normalize(vec3(-.47, .65, .62));
  float incidence = max(0., dot(N, sun));
  float grazing = 1. - abs(dot(N, eyeDir));
  float lamp = exp(-10. * dot(plane - pointer, plane - pointer));
  float direct = max(0., dot(N, normalize(vec3(pointer - plane, .53))));
  float caustics = caustic(plane * 2.9 + chips.xy * .034, time * .19);
  float glint = pow(max(0., dot(N, normalize(eyeDir + sun))), 24.) * value;
  float sunken = smoothstep(.001, .017, block.w);
  float bright = (.31 + .41 * incidence + .23 * lamp * direct + .081 * age + .24 * caustics);
  bright *= (.76 + .24 * wear) * (.62 + .38 * sunken) * (.68 + .32 * front);
  bright *= .72 + .28 * (1. - smoothstep(.41, .87, radius));
  vec3 surface = mix(stone, vec3(value), .28) * vec3(.81, .9, 1.04);
  surface *= mix(vec3(1.), vec3(.72, .84, .66), damp * (1. - wear));
  surface *= bright;
  surface += vec3(.066, .11, .13) * (glint + .17 * grazing + .09);
  surface += vec3(.22, .16, .08) * carved * slope;
  surface *= 1. - .27 * (1. - smoothstep(.02, .18, value));

  // Golden light wells up out of the cavities. Recessed walls catch more
  // of it than the water-worn upper faces. Mineral buildup occludes it.
  float depth = smoothstep(.006, .057, -localPoint.z);
  float pulse = .73 + .17 * sin(time * 1.26 + 7. * plane.y) + .11 * sin(18. * plane.x - time * .43);
  float crevice = noise(plane * 11.3 + .076 * time) * .76 + .24 * noise(plane * 53.);
  float amber = smoothstep(.12, .77, crevice) * pulse * (.7 + .46 * wear);
  // The central stone receives the gem first. Conduct its light along the
  // carving, across the actual concentric courses and into their seams.
  vec2 slot = abs(uv - .5) / vec2(.028, .046);
  float cut = slot.x + slot.y * .69 + .32 * slot.y * slot.y;
  float bevel = exp(-17. * abs(cut - 1.13));
  surface *= 1. - .76 * (1. - smoothstep(.91, 1.1, cut));
  surface += vec3(.33, .79, .96) * bevel * (.72 + .19 * sin(time * 2.8));
  float radiusOfLight = .012 + powered * .56;
  float wavefront = exp(-abs(radius - radiusOfLight) * 48.) * smoothstep(0., .06, powered);
  float charged = (1. - smoothstep(radiusOfLight - .038, radiusOfLight, radius)) * smoothstep(0., .08, powered);
  float turn = atan(plane.y, plane.x);
  float course = min(abs(radius - .122), min(abs(radius - .296), min(abs(radius - .403), abs(radius - .493))));
  float filigree = smoothstep(.075, .24, abs(slope)) + .15 * smoothstep(.31, .56, value);
  float channel = exp(-course * 368.) + exp(-block.w * 253.) * .68;
  float runes = pow(abs(cos(turn * 12. - radius * 14.)), 24.) * exp(-course * 73.);
  vec3 energy = mix(vec3(.085, .56, 1.), vec3(1., .62, .13), powered * .95);
  float afterglow = 1. - .77 * smoothstep(.217, .44, flight);
  surface += afterglow * (energy * (charged * (.61 * channel + .36 * filigree + .78 * runes) + .45 * wavefront)
    + vec3(.47, .78, 1.) * wavefront * channel) * (1. - .86 * stepUp);
  float charge = .24 + charged * 1.28;
  vec3 fire = mix(vec3(.97, .32, .077), vec3(1., .79, .38), crevice);
  float bounce = (.35 + .65 * depth) * (1. - front) + .33 * exp(-116. * block.w);
  surface += fire * charge * amber * bounce * (1. - .87 * stepUp);
  surface += vec3(.49, .36, .24) * value * stepUp * (.42 + .47 * incidence);
  gl_FragColor = vec4(surface, 1.);
}
`;function po(a){const e=re(Math.floor(a.seed*1e6)),n=.074+e()*.036,t=mt(a).map(c=>{const d=c.x-a.x,h=c.y-a.y,m=Math.hypot(d,h),x=.002+e()**3*.005,u=.0012+e()*.0017;function f(v,g){const w=1-v/m;return{x:d*w,y:h*w,z:g,inset:v}}return[f(u+x+.004,(e()-.5)*.0019),f(u+x*.6,-x),f(u,-.011-e()*.006),f(u+e()*.003,-n+x),f(u+x,-n)]}),o={x:0,y:0,z:0,inset:(a.outer-a.inner)*.5},s={...o,z:-n},i=[],p=[];function l(c,d,h){for(const m of[c,d,h])i.push(m.x,m.y,m.z),p.push(a.x+m.x,a.y+m.y,a.seed,m.inset)}for(let c=0;c<t.length;c++){const d=t[c],h=t[(c+1)%t.length];l(o,d[0],h[0]),l(s,h[4],d[4]);for(let m=0;m<d.length-1;m++)l(d[m],d[m+1],h[m+1]),l(d[m],h[m+1],h[m])}const r=new le;return r.setAttribute("position",new Ye(i,3)),r.setAttribute("masonry",new Ye(p,4)),r.computeVertexNormals(),r}function st(a,e){const{cells:n,diameter:t}=ut(e),o=new yt,s=new G,i={time:{value:0},diameter:{value:t},flight:{value:0},powered:{value:0},pointer:{value:s},grain:{value:a.grit},rock:{value:a.rock},relic:{value:a.relic}},p=new K({uniforms:i,vertexShader:`
      #include <batching_pars_vertex>
      attribute vec4 masonry;
      varying vec4 block;
      varying vec3 localPoint, axis, viewNormal, eye;
      varying float lift;
      void main() {
        #include <batching_vertex>
        block = masonry;
        localPoint = position;
        axis = normal;
        vec4 model = modelViewMatrix * batchingMatrix * vec4(position, 1.);
        viewNormal = normalMatrix * mat3(batchingMatrix) * normal;
        eye = -model.xyz;
        lift = batchingMatrix[3].z;
        gl_Position = projectionMatrix * model;
      }
    `,fragmentShader:oe+co}),l=n.map(po),r=l.reduce((u,f)=>u+f.getAttribute("position").count,0),c=new Kt(n.length,r,0,p);c.frustumCulled=c.perObjectFrustumCulled=c.sortObjects=!1,c.name="Sunken calendar",c.position.z=-.014;for(const u of l)c.addInstance(c.addGeometry(u)),u.dispose();let d=-1,h=!1;function m(u,f,v,g){i.time.value=u,i.flight.value=f,i.powered.value=C(f,Ge,Xe),s.set(v.x*e,v.y).multiplyScalar(.5),!(f===d&&g===h)&&(d=f,h=g,n.forEach((w,b)=>{const S=vt(w,f,g);c.setVisibleAt(b,S.scale>0),S.scale&&(o.position.set(S.x,S.y,S.z),o.rotation.set(S.rx,S.ry,S.rz),o.scale.setScalar(S.scale),o.updateMatrix(),c.setMatrixAt(b,o.matrix))}))}function x(){c.dispose(),p.dispose()}return{mesh:c,update:m,dispose:x}}const we=new ae;function te(a,e,n,t,o,s){const i=2*Math.PI*o/4,p=Math.max(s-2*o,0),l=Math.PI/4;we.copy(e),we[t]=0,we.normalize();const r=.5*i/(i+p),c=1-we.angleTo(a)/l;return Math.sign(we[n])===1?c*r:p/(i+p)+r+r*(1-c)}class tt extends Jt{constructor(e=1,n=1,t=1,o=2,s=.1){const i=o*2+1;if(s=Math.min(e/2,n/2,t/2,s),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:t,segments:o,radius:s},i===1)return;const p=this.toNonIndexed();this.index=null,this.attributes.position=p.attributes.position,this.attributes.normal=p.attributes.normal,this.attributes.uv=p.attributes.uv;const l=new ae,r=new ae,c=new ae(e,n,t).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,x=d.length/6,u=new ae,f=.5/i;for(let v=0,g=0;v<d.length;v+=3,g+=2)switch(l.fromArray(d,v),r.copy(l),r.x-=Math.sign(r.x)*f,r.y-=Math.sign(r.y)*f,r.z-=Math.sign(r.z)*f,r.normalize(),d[v+0]=c.x*Math.sign(l.x)+r.x*s,d[v+1]=c.y*Math.sign(l.y)+r.y*s,d[v+2]=c.z*Math.sign(l.z)+r.z*s,h[v+0]=r.x,h[v+1]=r.y,h[v+2]=r.z,Math.floor(v/x)){case 0:u.set(1,0,0),m[g+0]=te(u,r,"z","y",s,t),m[g+1]=1-te(u,r,"y","z",s,n);break;case 1:u.set(-1,0,0),m[g+0]=1-te(u,r,"z","y",s,t),m[g+1]=1-te(u,r,"y","z",s,n);break;case 2:u.set(0,1,0),m[g+0]=1-te(u,r,"x","z",s,e),m[g+1]=te(u,r,"z","x",s,t);break;case 3:u.set(0,-1,0),m[g+0]=1-te(u,r,"x","z",s,e),m[g+1]=1-te(u,r,"z","x",s,t);break;case 4:u.set(0,0,1),m[g+0]=1-te(u,r,"x","y",s,e),m[g+1]=1-te(u,r,"y","x",s,n);break;case 5:u.set(0,0,-1),m[g+0]=te(u,r,"x","y",s,e),m[g+1]=1-te(u,r,"y","x",s,n);break}}static fromJSON(e){return new tt(e.width,e.height,e.depth,e.segments,e.radius)}}function ho(a){const e=re(15238),n=De/Ae,t=new bt,o={value:0},s=new K({uniforms:{rock:{value:a.rock},carving:{value:a.relic},time:o},vertexShader:`
      varying vec3 ground, view, axis;
      void main() {
        vec3 p = (instanceMatrix * vec4(position, 1.)).xyz;
        vec3 n = normalize(transpose(inverse(mat3(instanceMatrix))) * normal);
        float breakage = sin(37. * p.y + p.z * 29.) * cos(46. * p.x + p.z * 18.);
        p += n * .007 * breakage;
        axis = n;
        ground = p;
        view = (modelViewMatrix * vec4(p, 1.)).xyz;
        gl_Position = projectionMatrix * vec4(view, 1.);
      }
    `,fragmentShader:oe+`
      uniform sampler2D rock, carving;
      uniform float time;
      varying vec3 ground, view, axis;
      void main() {
        vec3 p = ground;
        vec3 n = normalize(axis);
        vec3 weights = pow(abs(n), vec3(4.));
        weights /= max(.001, dot(weights, vec3(1.)));
        vec3 tex = texture2D(rock, p.xy * 1.74).rgb * weights.z
          + texture2D(rock, p.yz * 1.74).rgb * weights.x
          + texture2D(rock, p.xz * 1.74).rgb * weights.y;
        vec3 cut = texture2D(carving, fract(p.xz * 1.28)).rgb;
        tex = mix(tex, cut, .68 * weights.y * smoothstep(.12, .36, p.z));
        float water = caustic(p.xy * 1.22 + .49 * p.z + tex.r * .046, time * .25);
        float irradiance = .25 + .69 * max(0., dot(n, vec3(-.46, .53, .74)));
        float rise = smoothstep(-.054, .091, p.z);
        vec3 alga = mix(vec3(.19, .34, .43), vec3(.29, .41, .33), noise(p.xy * 9.));
        vec3 stone = tex * alga * (.29 + .83 * rise) * (irradiance + water * 1.11);
        stone += vec3(.016, .057, .084) * (.18 + .69 * rise);
        gl_FragColor = vec4(mix(stone, vec3(.017, .066, .097), smoothstep(9., 25., length(view))), 1.);
      }
    `}),i=new Oe(new tt(1,1,1,2,.084),s,82),p=new Oe(new en(.58,1),s,180);i.count=p.count=0,t.add(i,p);const l=new yt,r=384,c=256,d=new Uint8Array(r*c),h=new kt(d,r,c,Mt);h.minFilter=h.magFilter=Je;function m(u,f,v){const g=r*(u/6+.5),w=c*(f/4),b=v*r/6,S=Math.max(0,Math.floor(g-b)),y=Math.max(0,Math.floor(w-b));for(let z=y;z<Math.min(c,w+b);z++)for(let D=S;D<Math.min(r,g+b);D++){const j=Math.hypot(z-w,D-g)/b,T=z*r+D;d[T]=Math.max(d[T],245*B(1.32-1.32*j))}}function x(u,f,v,g,w){l.position.set(f,v,g),l.rotation.set((e()-.5)*.19,(e()-.5)*.21,w,"ZYX"),l.updateMatrix(),u.setMatrixAt(u.count++,l.matrix),g<.35&&m(f+.026,v-.028,Math.max(l.scale.x,l.scale.y)*1.24)}for(let u=0;u<16;u++){const f=2*Math.PI*u/16,v=.431+e()*.026;l.scale.set(.273,.169,.14+e()*.067),x(i,v*Math.cos(f),n+v*Math.sin(f),e()*.066,f)}for(const[u,f,v]of[[-1.12,1.73,4],[1.24,1.56,3],[-1.9,2.63,3],[1.83,2.48,5]]){const g=e()*.5;for(let w=0;w<v;w++){const b=w===0?.47:.316;l.scale.set(b,b,.244),x(i,u+.012*w,f,.04+w*.234,g+e()*.06)}l.scale.set(.267,.292,.17),x(p,u+.042,f,.234*v-.05,g)}for(let u=0;u<32;u++){const v=(u%2?-1:1)*(.66+e()*1.42),g=.91+e()*1.73;l.scale.set(.15+e()*.34,.142+e()*.062,.15+e()*.23),x(i,v,g,e()*.081-.023,e()*6.28)}for(let u=0;u<160;u++){const f=.024+.164*e()**2,v=(e()-.5)*3.38,g=.638+f+e()*1.53;l.scale.set(f,f*(.49+e()),f*(.44+e()*.5)),x(p,v,g,.008,e()*6.28)}return h.needsUpdate=!0,{group:t,clock:o,occlusion:h}}const fo=`
  varying vec4 tint;
  void main() {
    vec2 d = gl_PointCoord - .5;
    float r = dot(d, d);
    float falloff = 1. - smoothstep(.045, .25, r);
    gl_FragColor = vec4(tint.rgb, tint.a * falloff);
  }
`;function Be(a,e,n=new le,t=fo){const o=new zt(n,new K({uniforms:a,vertexShader:e,fragmentShader:t,depthWrite:!1,depthTest:!1,transparent:!0}));return o.frustumCulled=!1,o.renderOrder=12,o}function uo(a,e){const n=Be(e,`
    attribute vec2 sediment;
    uniform float pixels, wash;
    varying vec4 tint;
    void main() {
      vec2 p = position.xy * 2. - 1.;
      float height = position.z;
      float size = sediment.x;
      float factor = height * 1.7;
      gl_Position = vec4(p * (1. + .1 * height), 0., 1.);
      gl_PointSize = pixels * size * (2.4 + 6. * factor);
      vec3 color = mix(vec3(.29, .44, .49), vec3(1., .9, .66), size * .78);
      tint = vec4(color, (1. - wash) * (.74 - .47 * factor));
    }
  `),t=new ie(new Float32Array(We*3),3),o=new ie(new Float32Array(We*2),2);n.geometry.setAttribute("position",t.setUsage(je)),n.geometry.setAttribute("sediment",o.setUsage(je));const s=Be(e,`
    attribute vec2 sediment;
    uniform float pixels, wash, time;
    varying vec4 fog;
    varying vec2 drift;
    void main() {
      vec2 p = position.xy * 2. - 1.;
      float height = position.z;
      float seed = fract(sediment.x * 95.7);
      float loft = smoothstep(.001, .14, height);
      float amount = sqrt(sediment.y) * (.05 + .12 * loft) * (1. - wash);
      vec3 tint = mix(vec3(.22, .32, .37), vec3(.84, .73, .55), .32 + .52 * seed);
      fog = vec4(tint, amount * smoothstep(.0, .029, height));
      drift = vec2(seed * 36. + time * .17, seed * -21. - .64 * time);
      gl_Position = vec4(p * (1. + .1 * height), 0., 1.);
      gl_PointSize = pixels * (32. + loft * 89.) * (.58 + seed * .72);
      if (sediment.x < .91) {
        gl_Position.x = 3.;
      }
    }
  `,n.geometry,oe+`
    varying vec4 fog;
    varying vec2 drift;
    void main() {
      vec2 d = gl_PointCoord - .5;
      float body = 1. - smoothstep(.0, .235, dot(d, d));
      float eddy = noise(d * 4.3 + drift) + .39 * noise(d * 11. - drift);
      gl_FragColor = vec4(fog.rgb, fog.a * body * eddy);
    }
  `);s.renderOrder=11;const i=re(1816),p=new ie(Float32Array.from({length:14500*3},i),3),l=Be(e,`
    uniform float time, aspect, wash, pixels;
    varying vec4 tint;
    void main() {
      vec2 p = position.xy * 2. - 1.;
      vec2 ratio = vec2(aspect, 1.);
      float seed = position.z;
      float radius = length(p * ratio) / length(ratio);
      float age = clamp((wash * 1.52 - .18 - radius + .11 * seed) * 2.3, 0., 1.);
      float progress = sin(age * 3.14159);
      float angle = 91.7 * seed + time * .71;
      vec2 swirl = vec2(cos(angle), sin(angle)) * (.19 + .41 * seed);
      p += age * (p * (.28 + seed) + swirl / ratio);
      gl_Position = vec4(p, 0., 1.);
      gl_PointSize = max(1., pixels * (1.5 + 4.7 * age) * (.25 + seed));
      tint = vec4(mix(vec3(.26, .57, .74), vec3(1., .97, .7), seed), progress * .74);
    }
  `);l.geometry.setAttribute("position",p);function r(c,d){if(l.visible=!d&&c>0&&c<1,s.visible=n.visible=!d&&c<1&&a.count>0,!!n.visible){for(let h=0;h<a.count;h++){const m=a.grains[h];t.setXYZ(h,m.x,m.y,m.z),o.setXY(h,m.size,m.mass)}n.geometry.setDrawRange(0,a.count),t.needsUpdate=o.needsUpdate=!0}}return{grains:n,spray:l,plume:s,update:r}}const mo=`varying vec2 uv0;
varying vec3 view;
uniform sampler2D sand, mass, grain, rays, shadows;
uniform float time, aspect, wash, packedHeight;
uniform vec2 tip, texel;
uniform float presence, foot;

float heightAt(vec2 p) {
  return texture2D(mass, p).r * packedHeight;
}

void main() {
  float distanceToEye = length(view);
  if (distanceToEye > 29.) {
    discard;
  }
  vec2 ratio = vec2(aspect, 1.);
  vec2 p = (uv0 - .5) * ratio;
  vec2 ray = (uv0 - tip) * ratio;
  float torch = exp(-dot(ray, ray) * 12.) * presence;
  vec2 cover = vec2(min(aspect / 1.6, 1.), min(1.6 / aspect, 1.));
  vec2 grit = texture2D(grain, p * .91).rg - .5;
  vec2 flow = vec2(sin(p.y * 8. + time * .53), cos(p.x * 6. - time * .45));
  vec2 path = uv0 + (.012 * grit + .003 * (noise(p * 95.) - .5)) / ratio;
  float outside = smoothstep(.497, .518, max(abs(uv0.x - .5), abs(uv0.y - .5)));
  float h = mix(heightAt(path), 1., outside);
  vec2 slope = vec2(
    heightAt(path - vec2(texel.x, 0.)) - heightAt(path + vec2(texel.x, 0.)),
    heightAt(path - vec2(0., texel.y)) - heightAt(path + vec2(0., texel.y))
  );
  float hollow = 1. - smoothstep(.15, .94, h);
  float mound = smoothstep(1., 2.95, h);
  float radius = length(p) * 2. / length(ratio);
  float spray = noise(p * 13. + .51 * flow);
  float retreat = wash * 1.52 - .21 - radius + .105 * (spray - .5) + .034 * grit.x;
  float veil = 1. - smoothstep(-.084, .17, retreat);
  float lift = 4. * veil * (1. - veil);
  float boundary = h + grit.y * .39 + grit.x * .18 - lift * .25;
  float coverage = smoothstep(.12, .38, boundary) * veil;

  // The loose edges cast a short dark contact shadow onto the newly exposed stone.
  float shadow = smoothstep(.14, 1., heightAt(path + vec2(-1., 1.24) * texel * 1.8));
  shadow *= (1. - coverage) * veil;
  float opacity = coverage + shadow * .62 + lift * .135;
  if (opacity < .001) {
    discard;
  }
  vec3 normal = normalize(vec3(slope * 1.79 + grit * .55, 1.));
  float diffuse = max(0., dot(normal, vec3(-.62, .61, .49)));
  vec2 sandUV = .5 + .89 * cover * (uv0 - .5 + slope * .01 + flow * lift * .029)
    + .021 * vec2(noise(p * 1.8), noise(p * 3.1));
  vec3 grains = texture2D(sand, sandUV).rgb;
  vec2 repeats = abs(fract(sandUV) - .5);
  float seam = smoothstep(.36, .495, max(repeats.x, repeats.y));
  vec2 alternate = mat2(.76, -.65, .65, .76) * sandUV + .27;
  grains = mix(grains, texture2D(sand, alternate).rgb, seam * .95);
  float speck = hash(floor(gl_FragCoord.xy));
  float caustics = texture2D(rays, uv0 + (.003 * grit + .009 * slope) / ratio).r;
  float beam = .5 + .5 * cos(dot(p, vec2(6.2, -3.1)) + .29 * time);
  float pool = exp(-3.9 * dot(p + vec2(.08, -.03), p + vec2(.08, -.03)));
  vec3 tint = mix(vec3(.073, .156, .208), vec3(.68, .65, .58), .07 + .32 * pool + .29 * torch + .16 * mound);
  vec3 bed = grains * tint * (.42 + .52 * diffuse + .087 * beam + .07 * mound);
  bed *= (1. - .53 * hollow);
  bed += vec3(.48, .81, 1.) * caustics * (.045 + .079 * pool + .044 * torch);
  bed += vec3(.035, .041, .058) * hollow * hollow;
  bed += vec3(.82, .93, 1.) * .19 * step(.995, speck) * (caustics + diffuse);
  bed += .036 * (speck - .5) + vec3(.007, .019, .037);
  bed += vec3(.11, .22, .25) * lift * spray;
  vec2 base = (p - vec2(0., foot)) * vec2(.8, 1.);
  float contact = exp(-dot(base, base) * 7.2);
  float occlusion = texture2D(shadows, vec2(.5 + p.x / 6., p.y / 4.)).r;
  float poolLight = noise(1.9 * p + .024 * time);
  bed *= (.77 + .48 * poolLight) * (1. - .81 * contact) * (1. - .83 * occlusion);
  bed *= .72 + .28 * smoothstep(.02, .31, uv0.y);
  bed = min(bed, vec3(.45)) + .26 * max(bed - .45, 0.);
  bed = mix(bed, vec3(.009, .038, .065), smoothstep(8., 24., distanceToEye));
  vec3 color = (bed * coverage + vec3(.009, .021, .029) * shadow
                + vec3(.094, .114, .14) * lift) / max(.001, opacity);
  gl_FragColor = vec4(color, min(opacity, 1.) * (1. - smoothstep(15., 29., distanceToEye)));
}
`,vo=`varying vec2 ground;
uniform vec2 viewport;
uniform sampler2D galaxy;
uniform float aspect, time, flight, washEnd;
uniform vec2 pointer;

void main() {
  vec2 uv0 = gl_FragCoord.xy / viewport;
  vec2 p = (uv0 - .5) * vec2(aspect, 1.);
  float depth = smoothstep(.24, 1., flight);
  vec2 uv = .5 + (uv0 - .5) * mix(.76, 1., depth);
  vec3 sky = texture2D(galaxy, uv).rgb;
  float flicker = .36 + .76 * noise(ground * 12. + time * .16);
  vec3 light = vec3(1., .66, .25) * flicker * (.98 + .46 * smoothstep(.01, .23, flight));
  float release = smoothstep(washEnd, .395 + .29 * length(p), flight);
  gl_FragColor = vec4(mix(light, sky, release), 1.);
}
`;function _t(a,e){return a>e-2.7}function go(a,e){const n=new bt;n.name="Lake bed",n.rotation.x=-Math.PI/2,n.scale.setScalar(Ae);const t=new kt(e.field,e.columns,e.rows,Mt);t.minFilter=t.magFilter=Je;const o=lo(),s=ho(a),i={shadows:{value:s.occlusion},rays:{value:o.map},mass:{value:t},packedHeight:{value:jt},texel:{value:new G(1/e.columns,1/e.rows)},grain:{value:a.grit},sand:{value:a.sediment},galaxy:{value:a.space},pixels:{value:1},viewport:{value:new G},time:{value:0},aspect:{value:1},foot:{value:De/Ae},tip:{value:new G},pointer:{value:new G},presence:{value:0},wash:{value:0},washEnd:{value:Ce},flight:{value:0}},p=new se(new Fe(12,4),new K({uniforms:i,vertexShader:`
      varying vec2 ground;
      void main() {
        ground = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:oe+vo}));p.position.z=-.28;const l=new se(new Fe(16,16,256,256),new K({uniforms:i,transparent:!0,depthWrite:!0,vertexShader:`
      varying vec2 uv0;
      varying vec3 view;
      uniform float aspect, packedHeight;
      uniform sampler2D mass;
      void main() {
        vec2 p = position.xy;
        uv0 = .5 + p / vec2(aspect, 1.);
        float h = texture2D(mass, uv0).r * packedHeight;
        float rock = .017 * sin(3. * p.x - p.y) + .031 * cos(p.y * 7. + sin(p.x * 4.));
        float ridge = rock * smoothstep(.83, 2.6, length(p));
        vec4 local = vec4(p, ridge + .004 * (h - 1.), 1.);
        view = (modelViewMatrix * local).xyz;
        gl_Position = projectionMatrix * vec4(view, 1.);
      }
    `,fragmentShader:oe+mo}));l.name="Silt",l.renderOrder=-5;const r=uo(e,i);let c=innerWidth/innerHeight,d=st(a,c);n.add(p,d.mesh,l,s.group,r.plume,r.grains,r.spray);let h=-1;function m(x,u,f,v,g){const{time:w,height:b,width:S,journey:y,reduced:z}=u,D=S/b;if(n.position.set(0,g,De),n.visible=_t(y.position,y.last),!n.visible)return;c!==D&&(c=D,n.remove(d.mesh),d.dispose(),d=st(a,D),n.add(d.mesh)),h!==e.version&&(h=e.version,t.needsUpdate=!0);const j=B(y.flight/Ce);s.group.visible=y.sink<.89,s.clock.value=w,i.time.value=w,i.aspect.value=D,i.flight.value=y.flight,i.tip.value.set(.5+.5*f.tip.x,.5+.5*f.tip.y),i.pointer.value.copy(u.pointer),i.presence.value=f.presence*C(y.sink,.83,.99),i.viewport.value.copy(v),i.pixels.value=B(v.y/900,.67,2.5),i.wash.value=j,l.visible=j<1,l.visible&&o.draw(x,w,D),r.update(j,z||y.sink<.92),p.visible=d.mesh.visible=y.sink>.48&&(e.cleared>0||y.flight>0),d.mesh.visible&&d.update(w,y.flight,u.pointer,z)}return{floor:n,update:m}}class Et{constructor(){W(this,"tip",{x:0,y:0});W(this,"camera",{x:0,y:0});W(this,"active",!1);W(this,"samples",[]);W(this,"presence",0);W(this,"speed",0)}track(e){var t;if(!e.isPrimary)return;const n=(t=e.getCoalescedEvents)==null?void 0:t.call(e);for(const o of n!=null&&n.length?n:[e]){const s=2*o.clientX/innerWidth-1,i=1-2*o.clientY/innerHeight,p=Math.hypot((s-this.tip.x)*innerWidth,(i-this.tip.y)*innerHeight);this.active&&(this.speed=Math.max(this.speed,B(p/60))),this.tip.x=s,this.tip.y=i,this.samples.push({x:s,y:i,begin:!this.active,tap:e.type==="pointerdown",time:o.timeStamp}),this.active=!0}}release(){this.active=!1}update(e,n,t,o){const s=this.active&&!o?1:0;this.camera.x=o?0:de(this.camera.x,this.tip.x*s,5.4,t),this.camera.y=o?0:de(this.camera.y,this.tip.y*s,5.4,t),this.presence=o?0:de(this.presence,s,17,t),this.speed*=Math.exp(-t*6.8);const i=this.samples;this.samples=[];for(const p of i)p.time=n-B((e-p.time)/1e3,0,t);return i}}const xo="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-anchor-zGZ15-f-.bin",wo="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-jellyfish-8pmxyFwy.bin",yo="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-flora-URO89E2r.bin",bo=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-flora-lite-DTdIzwG4.bin":yo,ko="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-matcap-BgZwIt9D.jpg",Mo=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-matcap-lite-Bsr9WsDK.webp":ko,zo="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-glass-normal-CjfesBV1.png",Po=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-glass-normal-lite-Dtudtvuf.webp":zo,So="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-grain-normal-DNEYELB7.webp",To=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-grain-normal-lite-CXvZYnxd.webp":So,Co="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-sand-V26dbRaH.webp",Do=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-sand-lite-CfxEbIx-.webp":Co,Ao="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-relic-CmrfESZq.webp",jo=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-relic-lite-BWQj-46R.webp":Ao,Fo="https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-tuff-mtpAcWix.webp",Wo=J()?"https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/kilalabest-tuff-lite-HubrzzhP.webp":Fo;async function _o(a){const{scene:e}=await xt(a),n=e.children[0];if(!(n instanceof se)||!(n.geometry instanceof le))throw new Error("模型缺少网格");return n.geometry}async function Eo(a){const e=await fetch(a);if(!e.ok)throw new Error("无法加载花朵点云");const n=await e.arrayBuffer(),t=new Uint8Array(n),o=10,s=t.length/o;if(!s||!Number.isInteger(s))throw new Error("花朵点云数据不完整");const i=new Int16Array(n),p=new Float32Array(s*3),l=new Uint8Array(s*4);for(let c=0;c<s;c++){const d=c*o;for(let h=0;h<3;h++)p[c*3+h]=i[d/2+h]/512;l.set(t.subarray(d+6,d+o),c*4)}const r=new le;return r.setAttribute("position",new ie(p,3)),r.setAttribute("tint",new ie(l,4,!0)),r}const Ro=new an;function Ne(a){return $e(a,e=>Ro.loadAsync(e))}async function Lo(a,e){const n=new tn,t=ne.map(()=>new nn);async function o(y){const z=t[y];return z.image=await $e(ne[y].cover,D=>n.loadAsync(D)),z.needsUpdate=!0,z}const s=ne.map((y,z)=>z),i=s.filter(y=>Ee(Math.abs(y-a))>0),p=[Mo,Po,To,Wo,fn],l=[xt(xo),_o(wo),$e(bo,Eo)],r=l.length+i.length+p.length;let c=0;async function d(y){const z=await y;return c++,e==null||e(.5*c/r),z}const[h,m,x,u,f]=await Promise.all([d(l[0]),d(l[1]),d(l[2]),Promise.all(i.map(y=>d(o(y)))),Promise.all(p.map(y=>d(Ne(y))))]),[v,g,w,b,S]=f;for(const y of[w,g])y.wrapS=y.wrapT=on;return b.wrapS=b.wrapT=Ke,{anchor:h.scene,bell:m,flora:x,covers:t,first:u,metal:v,normal:g,grit:w,rock:b,skyline:S,remaining:()=>Promise.all(s.filter(y=>!i.includes(y)).map(o))}}async function Vo(){const[a,e]=await Promise.all([Ne(Do),Ne(jo)]);return a.wrapS=a.wrapT=Ke,{sediment:a,space:dn,relic:e}}const Rt=new le;Rt.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));function be(a,e,n=!1){const t=new K({uniforms:a,vertexShader:`
      varying vec2 uv0;
      void main() {
        uv0 = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position, 1.);
      }
    `,fragmentShader:e,transparent:n,depthTest:!1,depthWrite:!1}),o=new se(Rt,t);return o.frustumCulled=!1,o.renderOrder=n?10:-10,o}const Ho=`
  uniform mat3 orientation;
  uniform vec2 frame, center, viewport, anchor;
  uniform float strength, focalLength;
  varying vec2 texCoord;
  varying float curve;

  void main() {
    texCoord = uv;
    vec2 radial = (uv - anchor) * vec2(frame.x / frame.y, 1.);
    float bowl = exp(-3.2 * dot(radial, radial));
    float wave = sin(uv.x * 4.3 - 1.1) * cos(uv.y * 3.1);
    // Leave the silhouette on the original card plane. Refraction builds
    // inside the plate, avoiding a second offset edge over the glass lens.
    float inset = .5 - max(abs(position.x), abs(position.y));
    float flex = smoothstep(0., .17, inset);
    curve = strength * (bowl + wave * .13);
    vec3 surface = orientation * vec3(position.x * frame.x, -position.y * frame.y, 0.);
    surface.z += focalLength * (curve - .2 * strength) * .22 * flex;
    float depth = max(.25, 1. - surface.z / focalLength);
    vec2 clip = (surface.xy + center * depth) * vec2(2., -2.) / viewport;
    gl_Position = vec4(clip, 0., depth);
  }
`,Bo=`
  uniform sampler2D film, behind, grain;
  uniform vec2 resolution, hover;
  uniform float time, shine, focus;
  uniform vec2 anchor, crop;
  uniform float aspect, progress, strength, opacity;
  varying vec2 texCoord;
  varying float curve;

  vec3 sampleGlass(vec2 coord, vec2 split) {
    return vec3(texture2D(film, coord + split).r,
                texture2D(film, coord).g,
                texture2D(film, coord - split).b);
  }

  void main() {
    vec2 local = texCoord - .5;
    vec2 axis = vec2(aspect, 1.);
    vec2 edge = (abs(local) - .5) * axis;
    // Match the card's rounded corners and the cinema's cropped corners.
    vec2 corner = edge + .065;
    float rounded = length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.) - .065;
    float bevel = max(max(edge.x, edge.y), (edge.x + edge.y + .06) * .7071);
    float sdf = mix(rounded, bevel, smoothstep(.15, .86, progress));
    float coverage = 1. - smoothstep(-max(.0001, fwidth(sdf)), 0., sdf);
    if (coverage < .001) {
      discard;
    }

    vec2 delta = (texCoord - anchor) * axis;
    float radius = length(delta);
    vec2 ray = delta / max(radius, .0001);
    float uneven = .6 * noise(ray * 3.) + .27 * noise(ray * 7.) + .13 * noise(ray * 16.);
    float front = progress * 1.87 - .17 + .19 * (uneven - .5) * strength;
    float reveal = smoothstep(-.24, .24, front - radius);
    float rim = 4. * reveal * (1. - reveal) * strength;

    // The advancing boundary acts as a lens. Limit the doubled image to a
    // narrow band, leaving the interior of the film readable throughout.
    vec2 bend = ray / axis * (.037 * rim + .019 * curve);
    vec2 split = (ray + vec2(.26, .08)) / axis * (.005 * rim + .0017 * strength);
    vec2 sheen = local - hover * .49;
    vec2 lens = texture2D(grain, .38 * texCoord + time * .005).rg - .5;
    float lip = 1. - smoothstep(.001, .025, abs(sdf));
    vec2 refractUV = gl_FragCoord.xy / resolution
      - (local * (.046 + lip * .078) + lens * .016);
    vec3 water = texture2D(behind, refractUV).rgb * .42;
    vec2 tap = vec2(.0023, .0016);
    water += texture2D(behind, refractUV + tap).rgb * .29;
    water += texture2D(behind, refractUV - tap).rgb * .29;
    vec2 from = .5 + (local / (1. + strength * .14 + .034 * shine) - bend) * crop;
    vec2 to = .5 + (local / (1. + strength * .08) - bend * .4) * crop;
    vec3 preview = sampleGlass(from, split + lip * local * .006);
    vec3 detail = sampleGlass(to, split * .46);
    float vignette = smoothstep(.23, .83, length(local * vec2(.89, 1.)));
    float shadow = 1. - smoothstep(.1, .68, texCoord.y);
    preview *= (.59 + .21 * focus + .045 * shine) * (1. - .43 * shadow - .22 * vignette);
    preview += vec3(.016, .026, .052) + water * (.17 + .45 * lip);
    float glare = pow(max(0., 1. - length(sheen)), 2.) * shine;
    float streak = smoothstep(.26, .64, local.y - local.x * .63 + .23 * hover.x);
    preview += vec3(.09, .13, .175) * (glare + streak * .46);
    // Reflections on the rolled glass rim are sharpest near the corners.
    float fillet = 1. - smoothstep(.0006, .0031, abs(sdf + .0035));
    float edgeLine = 1. - smoothstep(.0003, .002, abs(sdf + .0125));
    float arc = 3.3 * (local.y - local.x) + .55 * sin(.45 * time) + .82 * hover.y;
    vec3 spectrum = .64 + .34 * cos(vec3(2.1, .47, .08) + arc * 2.1);
    float reflection = .38 + .62 * pow(.5 + .5 * sin(arc * 2.4), 3.);
    preview += spectrum * reflection * (fillet * .79 + lip * .34 + edgeLine * .26);
    preview += .26 * vec3(.61, .83, 1.) * lip * glare;
    vec3 color = mix(preview, detail, reveal);
    color += (.09 * rim + .15 * strength * lip)
             * (.72 + .28 * cos(vec3(0., 2., 4.) + uneven * 8.));
    color *= 1. + rim * .22 - strength * .15 * smoothstep(.3, .72, radius);
    gl_FragColor = vec4(color, opacity * coverage);
  }
`,qo=`varying vec2 uv0;
uniform sampler2D water, film, grit;
uniform vec2 origin, pointer;
uniform float phase, time, aspect;

void main() {
  if (phase == 0.) {
    gl_FragColor = texture2D(water, uv0);
    return;
  }

  // Refract and draw the world in towards the point of contact. The same
  // curved wavefront passes back through the glass when the user leaves.
  vec2 focus = mix(origin, vec2(.5), phase);
  vec2 delta = uv0 - focus;
  vec2 p = delta * vec2(aspect, 1.);
  float pulse = sin(3.14159 * phase);
  float n = noise(3. * p - phase * 2.);
  float dist = length(p) / max(1., aspect) - 1.43 * phase + .15 + (n - .5) * pulse * .22;
  float reveal = 1. - smoothstep(-.16, .09, dist);
  float ridge = exp(-abs(dist) * 15.) * pulse;
  float zoom = 1. + phase * 1.43 + .46 * ridge + pulse * n * .37;
  vec2 uv = focus + delta / zoom;
  vec3 base = texture2D(water, uv).rgb;
  if (pulse > .001) {
    vec2 stepUV = delta * (.041 * pulse + .03 * ridge);
    vec3 sum = vec3(0.);
    for (int j = 1; j <= 5; j++) {
      sum += texture2D(water, uv - stepUV * float(j)).rgb;
    }
    base = mix(base, sum * .2, .76 * pulse);
    base.rb += vec2(.17, .41) * ridge;
  }

  // Dim reflected light off the sides of a deep, brushed viewing chamber.
  vec2 ray = (uv0 - .5) * 2. - pointer * .047;
  float nearWall = max(abs(ray.x), abs(ray.y));
  vec2 normal = texture2D(grit, p * .52 + .05 * pointer).xy - .5;
  vec2 reflected = .5 - ray * (.62 - .17 * nearWall) + normal * .094;
  vec3 bounce = texture2D(film, reflected).rgb;
  vec3 room = vec3(.016, .024, .046) + vec3(.045, .057, .085) * (normal.x + .36);
  room += bounce * (.23 + .37 * pulse) * (1. - .78 * smoothstep(.56, 1.35, nearWall));
  room += texture2D(water, uv0).rgb * .12;
  room *= .69 + .31 * smoothstep(0., .07, abs(abs(ray.x) - abs(ray.y)));
  room += .012 * sin(time * .59 + dot(p, vec2(3., 2.)));
  gl_FragColor = vec4(mix(base, room, reveal), 1.);
}
`;function Uo(a,e){const n=new Pt,t={water:{value:e},grit:{value:a.grit},film:{value:a.covers[0]},origin:{value:new G},pointer:{value:new G},time:{value:0},phase:{value:0},aspect:{value:1}},o=Jn();n.add(be(t,oe+qo),o.mesh);const s=new Fe(1,1,80,48),i=new G,p=new G,l=new St,r=new rn(0,0,0,"ZYX"),c=Math.PI/180,d=a.covers.map(m=>{const x={behind:{value:e},film:{value:m},grain:t.grit,time:t.time,viewport:{value:i},resolution:{value:p},frame:{value:new G},center:{value:new G},orientation:{value:new sn},anchor:{value:new G},crop:{value:new G},hover:{value:new G},aspect:{value:1},focalLength:{value:1},opacity:{value:1},progress:{value:0},strength:{value:0},shine:{value:0},focus:{value:0}},u=new se(s,new K({uniforms:x,vertexShader:Ho,fragmentShader:oe+Bo,transparent:!0,depthTest:!1,depthWrite:!1,side:Ze,forceSinglePass:!0}));return u.frustumCulled=!1,n.add(u),{mesh:u,uniforms:x}});function h(m,x,u,f){const{width:v,height:g,time:w,journey:b,pointer:S}=m,{origin:y,selected:z,dive:D}=b;if(p.copy(f),i.set(v,g),t.time.value=w,t.pointer.value.set(S.x,S.y),t.phase.value=D,t.aspect.value=v/g,b.inProject){const j=x[z].pose;t.film.value=a.covers[z],t.origin.value.set(B(.5+(j.x+(y.x-.5)*j.width*.7)/v),B(.5-(j.y+(y.y-.5)*j.height*.7)/g))}d.forEach(({mesh:j,uniforms:T},Y)=>{const{pose:H,hover:U,alpha:M,bend:k,reveal:L,distance:q}=x[Y];if(j.visible=M>.001,!j.visible)return;j.renderOrder=z===Y?15:10-q,T.center.value.set(H.x,H.y),T.frame.value.set(H.width,H.height),r.set(H.pitch*c,H.yaw*c,H.roll*c),T.orientation.value.setFromMatrix4(l.makeRotationFromEuler(r)),T.focalLength.value=H.focal,T.hover.value.set(U.x,-U.y),T.aspect.value=H.width/H.height;const A=T.film.value.image,P=T.aspect.value*A.height/A.width;T.crop.value.set(Math.min(1,P),Math.min(1,1/P)),T.anchor.value.set(.5+(y.x-.5)*.64,.5-(y.y-.5)*.64),T.opacity.value=M,T.progress.value=L,T.strength.value=k,T.shine.value=U.strength,T.focus.value=1-C(q,.1,1.1)}),o.update(m,u)}return{scene:n,update:h}}const Io=`
  uniform float uTime;
  uniform float uPhase;
  uniform vec3 uPointer;
  varying float vWake;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vec3 p = position;
    float beat = 2.58 * uTime + uPhase;
    float pulse = sin(beat) + 0.18 * sin(2.0 * beat);
    float depth = max(0.0, 0.67 - p.y);
    float mantle = smoothstep(0.56, 0.72, p.y);
    float radius = length(p.xz);
    float skirt = smoothstep(0.11, 0.42, radius);
    float ripple = sin(p.x * 10.0 + p.z * 7.0 + beat);
    float squeeze = 1.0 - 0.13 * pulse * skirt * mantle;
    p.xz *= squeeze;
    p.y = p.y - 0.848 + 0.092 * pulse * mantle * (0.43 - skirt);
    p.y += 0.026 * ripple * skirt * mantle;

    float trail = depth * 0.57;
    float lag = beat * 0.69 - 2.4 * trail;
    float strand = position.x * 14.0 + position.z * 12.0;
    p.y -= 0.52 * depth;
    p.x += trail * (0.16 * sin(lag) + 0.046 * cos(strand + lag * 1.3));
    p.z += trail * (0.10 * cos(lag) + 0.055 * sin(strand - lag * 1.2));

    vec3 n = normal;
    n.xz /= squeeze;
    n.y /= 1.0 + 0.52 * (1.0 - mantle);
    n.xz += 0.17 * pulse * skirt * mantle * n.y * position.xz;
    vNormal = normalMatrix * n;
    vLocal = position;
    vUv = vec2(uv.x, 1.0 - uv.y);
    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);

    // Compare against the pointer ray at each fish's actual depth. The bell
    // moves as a unit, while only nearby portions of a filament ripple.
    vec2 ray = uPointer.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
    vec3 center = modelViewMatrix[3].xyz;
    vec2 away = center.xy + center.z * ray;
    float avoid = uPointer.z * exp(-1.94 * dot(away, away));
    viewPosition.xy += vec2(0.34, 0.22) * away * avoid * (1.0 - 0.64 * trail);
    vec2 delta = viewPosition.xy + viewPosition.z * ray;
    vWake = uPointer.z * exp(-4.9 * dot(delta, delta));
    viewPosition.x += trail * vWake * (0.07 * sin(lag * 2.7 + strand) + delta.x * 0.18);
    vEye = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`,$o=`
  uniform sampler2D uMatcap;
  uniform sampler2D uNormalMap;
  uniform vec3 uTint;
  uniform float uTime;
  uniform float uPhase;
  uniform float uOpacity;
  varying float vWake;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vec3 eye = normalize(vEye);
    vec2 bumps = texture2D(uNormalMap, vUv).xy * 2.0 - 1.0;
    vec3 normalView = normalize(normalize(vNormal) + vec3(bumps * 0.18, 0.0));
    float grazing = 1.0 - clamp(dot(normalView, eye), 0.0, 1.0);
    float fresnel = pow(grazing, 3.4);
    float beat = uTime * 2.58 + uPhase;

    // Rotate the reflected caustics about the view direction.
    vec3 right = normalize(vec3(eye.z, 0.0, -eye.x));
    vec3 up = cross(eye, right);
    vec2 projected = vec2(dot(right, normalView), dot(up, normalView));
    float turn = 0.36 * sin(beat * 0.53) + uPhase;
    float c = cos(turn), s = sin(turn);
    vec2 coord = mat2(c, s, -s, c) * projected * 0.49 + 0.5;
    vec3 reflection = texture2D(uMatcap, coord).rgb;
    float shine = dot(reflection, vec3(0.21, 0.72, 0.07));
    vec3 spectral = mix(vec3(shine), reflection, 0.33) * uTint;
    float light = 0.68 + 0.36 * sin(beat * 0.63 + 0.13);

    float rim = (0.10 * grazing + fresnel) * light;
    vec3 cap = vec3(0.026, 0.041, 0.077)
      + uTint * (0.074 + 0.31 * grazing * grazing)
      + rim * (0.46 + spectral * 1.98)
      + vWake * uTint * (0.034 + 0.24 * grazing * grazing + 0.26 * fresnel);

    // The crinkled underside reflects much more sharply than the bell.
    float lip = 1.0 - smoothstep(0.014, 0.072, abs(vLocal.y - 0.719));
    float underneath = smoothstep(0.15, 0.93, -normalView.y);
    cap += lip * light * (0.14 + underneath * 0.67) * spectral * (0.15 + 1.05 * shine);

    float filament = vLocal.x * 83.0 + vLocal.z * 51.0;
    float fleck = pow(max(0.0, cos(98.0 * vLocal.y + beat + filament)), 14.0);
    float pulse = 0.5 + 0.5 * sin(9.0 * vLocal.y + 1.8 * beat + filament);
    vec3 trail = uTint * (0.11 + 0.25 * pulse) + spectral * (0.4 + 1.3 * fleck);
    trail += vWake * uTint * (0.1 + 0.27 * pulse);
    float fade = smoothstep(-1.14, -0.68, vLocal.y);
    float strength = fade * (0.28 + 0.32 * pulse + fleck * 0.59);
    float bell = smoothstep(0.61, 0.705, vLocal.y);
    float opacity = mix(strength, 0.82 + 0.18 * grazing, bell);
    gl_FragColor = vec4(mix(trail, cap, bell), uOpacity * opacity);
  }
`,rt=`varying vec3 nWorld, point, surface, localNormal;
uniform float time;
uniform sampler2D grit, rock;

// Reconstruct a height gradient in the tangent plane. The casting has no
// UV seams and the crust remains fixed to each link as the chain sways.
vec3 corrode(vec3 n, float height) {
  vec3 dx = dFdx(point), dy = dFdy(point);
  vec3 u = cross(dy, n), v = cross(n, dx);
  float area = dot(dx, u);
  vec3 slope = u * dFdx(height) + v * dFdy(height);
  return normalize(n - sign(area) * slope / max(abs(area), 4. * length(slope) + .0000001));
}

void main() {
  vec3 n = normalize(nWorld);
  vec3 eye = normalize(cameraPosition - point);
  vec3 lamp = normalize(vec3(.37, .85, .39));
  vec3 ice = vec3(.48, .81, .94);
  float depth = smoothstep(0., 23., surface.y);

  vec3 weight = pow(abs(localNormal), vec3(4.));
  weight /= dot(weight, vec3(1.));
  vec3 p = surface * .24;
  vec3 relief = texture2D(rock, p.yz).rgb * weight.x
    + texture2D(rock, p.zx).rgb * weight.y + texture2D(rock, p.xy).rgb * weight.z;
  vec2 uv = surface.xy + surface.z * vec2(.66, -.55);
  vec3 pits = texture2D(grit, uv * .67).rgb;
  float scale = relief.r;
  float crust = texture2D(rock, uv.yx * .13 + vec2(.42, .27)).g;
  float hammer = noise(uv * 2.45 + scale * .38);
  float grain = noise(uv * 13. + pits.rg * .27);
  float oxide = smoothstep(.41, .56, .47 * crust + .37 * scale + .24 * hammer + .1 * grain);
  float flakes = smoothstep(.23, .8, grain + .28 * (pits.g - .5));
  float scar = smoothstep(.55, .77, scale + .25 * flakes);
  float height = .009 * scale + .008 * oxide + .006 * hammer - .008 * scar;
  n = corrode(n, height);
  n = normalize(n + vec3(pits.rg - .5, .2 * (grain - .5)) * .45);

  // Grey iron, old red oxide and a thin layer of silt on upward faces.
  vec3 bare = mix(vec3(.066, .093, .105), vec3(.224, .298, .31), scale + .3 * flakes);
  vec3 rust = mix(vec3(.135, .083, .051), vec3(.532, .286, .128), .23 * grain + .88 * crust);
  vec3 albedo = mix(bare, rust, oxide);
  float deposit = smoothstep(.23, .88, n.y + .67 * (crust - .33)) * (1. - .62 * depth);
  albedo = mix(albedo, vec3(.22, .26, .193), .66 * deposit);
  #ifdef ENCRUSTED
    albedo = mix(albedo, vec3(.38, .39, .318), .66);
  #endif

  vec3 ray = reflect(-eye, n);
  float facing = max(0., dot(n, lamp));
  float scatter = max(0., dot(n, vec3(-.65, -.31, .48)));
  float rim = pow(1. - clamp(dot(n, eye), 0., 1.), 3.);
  float sky = smoothstep(-.34, .92, ray.y);
  float sun = pow(max(0., dot(ray, lamp)), 14.);
  float rough = (.78 + .22 * flakes) * (1. - .72 * oxide) * (1. - .42 * scar);
  float bevel = pow(max(0., dot(ray, normalize(vec3(-.35, .48, -.77)))), 6.);
  float wash = caustic(point.xy * .44 + point.z * .27, time * .37);
  float pool = caustic(point.xz * .47 + point.y * .17, time * .34);
  vec3 metal = albedo * (.83 + .53 * scale - .23 * scar) * (.42 + .99 * facing + .16 * scatter);
  metal += ice * (.052 * sky + .168 * sky * sky * sky + .29 * sun + .21 * bevel) * rough;
  metal += ice * (.12 + .23 * depth) * rim * (.52 + .48 * sky);
  metal += vec3(.28, .63, .76) * (.19 + .81 * facing) * (.5 * wash + .41 * pool);
  metal *= mix(vec3(.81, .94, .99), vec3(.95, 1.11, 1.17), depth);
  metal += vec3(.064, .27, .38) * pow(depth, 3.) * (.36 + .64 * sky);
  metal *= .52 + .48 * smoothstep(.03, 1.06, surface.y);
  float veil = smoothstep(5., 24., distance(point, cameraPosition));
  gl_FragColor = vec4(mix(metal, vec3(.019, .09, .129), veil * .52), 1.);
}
`,qe={y:5.91,radius:.704,stock:.214},lt={half:2.045,stock:.42},Lt=2*(lt.half-lt.stock),Yo=qe.y+qe.radius-qe.stock+Lt/2,ct=10,pt=`
  varying vec3 nWorld, point, surface, localNormal;

  void main() {
    vec4 p = vec4(position, 1.);
    vec3 n = normal;
    surface = position;
    localNormal = normal;
    #ifdef USE_INSTANCING
      p = instanceMatrix * p;
      n = mat3(instanceMatrix) * normal;
      surface.y += instanceMatrix[3].y;
    #endif
    nWorld = mat3(modelMatrix) * n;
    vec4 world = modelMatrix * p;
    point = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function Ue(a,e){const n=a.getObjectByName(e);if(!(n instanceof se)||!(n.geometry instanceof le))throw new Error("船锚模型缺少部件 "+e);return n}function Oo(a){const e=a.anchor;e.rotation.set(...Pe.rotation);const n={value:0},t={time:n,grit:{value:a.grit},rock:{value:a.rock}},o=new K({uniforms:t,vertexShader:pt,fragmentShader:oe+rt});Ue(e,"Iron").material=o,Ue(e,"Scale").material=new K({uniforms:t,defines:{ENCRUSTED:1},vertexShader:pt,fragmentShader:oe+rt});const s=Ue(e,"Cable");s.removeFromParent();const i=new Oe(s.geometry,o,ct);i.name="Wrought iron chain",i.frustumCulled=!1,e.add(i);const p=new St;function l(r,c){const{journey:d,pointer:h}=r,m=r.time*.33;if(n.value=r.time,e.visible=d.sink<.88,!!e.visible){e.position.y=c+Pe.offset;for(let x=0;x<ct;x++){const u=C(x,0,6),f=m-.24*x+.64*d.position,v=u*(-1.32+.56*Math.sin(f)+.28*h.x),g=u*(.58*Math.cos(f*.83)+.13*h.y),b=(x%2?-1:1)*Math.PI/4-Pe.rotation[1]+.085*Math.sin(f-.41)*u;p.makeRotationY(b),p.setPosition(v,Yo+x*Lt,g),i.setMatrixAt(x,p)}i.instanceMatrix.needsUpdate=!0}}return{group:e,update:l}}const No=`varying vec2 uv0;
uniform vec2 pointer;
uniform float time, aspect, travel, sink;
uniform sampler2D grit, skyline;
uniform float immersion;

// Look up through the underside of the lake. Fast capillaries ride on a
// slower swell, with the distant ripples compressed towards the horizon.
vec3 surfaceLight(vec3 water, vec2 p, float v, float t) {
  float deep = max(0., travel);
  float rise = 1. - smoothstep(.32, 1., immersion);
  float extent = .221 + .27 * rise - .028 * deep;
  float alt = extent - v;
  float light = exp(-deep * .44);
  float shaft = (p.x + .045 - .28 * rise) / (.38 + v);
  float ray = noise(vec2(shaft * 11., t * .57));
  ray = .61 * ray * ray + .24 * noise(vec2(shaft * 32., t));
  ray += .17 * noise(vec2(shaft * 98., t * 1.33));
  float sun = exp(-1.9 * abs(shaft));
  water += light * vec3(.085, .41, .68) * exp(-2.65 * v) * (.65 + 1.1 * sun) * (.19 + 1.76 * ray);
  water += vec3(.052, .29, .52) * exp(-4.8 * v - deep * .65);
  if (alt < -.06) {
    return water;
  }
  float depth = (.48 + .24 * immersion + .21 * deep) / max(.045, alt + .097);
  vec2 q = vec2(p.x, .85) * depth * 1.45 + vec2(.042, -.17) * t;
  vec2 drift = texture2D(grit, q * .088 + t * .015).rg - .5;
  float swell = noise(q * 2. + drift * .37 + vec2(t, -.3 * t));
  float wave = noise(q * 5.1 + vec2(-t, t * .38));
  float line = wave * .26 + swell * .74;
  float lacework = noise(q * 14.7 + drift * .65 + vec2(.53, -.24) * t);
  float ridge = line - .5 + .34 * drift.y + .096 * (lacework - .5);
  vec2 refraction = vec2(p.x * .34 + drift.x * .07, .08 + 1.21 * alt + .3 * ridge);
  vec3 sky = texture2D(skyline, clamp(vec2(.5, .02) + refraction, .002, .998)).rgb;
  vec3 deepBlue = vec3(.008, .087, .187);
  vec3 ice = mix(vec3(.031, .31, .65), vec3(.32, .79, 1.), line);
  float mirror = smoothstep(.29, .68, line);
  vec3 color = mix(deepBlue, ice, mirror) * .53 + sky * (.19 + .23 * mirror);
  float lace = 1. - smoothstep(.007, .055, abs(ridge + .024));
  float flare = exp(-5.8 * abs(shaft) - 5. * v);
  color += vec3(.41, .85, 1.) * (lace * (.13 + .37 * lacework) + .31 * sun * mirror);
  color += vec3(.81, 1., 1.) * flare * (1.2 + 1.7 * ridge);
  color *= .93 - .38 * smoothstep(.18, .48, abs(uv0.x - .5));
  color += vec3(.12, .34, .48) * pow(lacework, 4.) * (.53 + .47 * sun);
  float visible = smoothstep(-.031, .13, alt + .039 * ridge);
  return mix(water, color, visible * light);
}

void main() {
  vec2 p = (uv0 - .5) * vec2(aspect, 1.);
  p += pointer * .012;
  float t = time * .33;
  float wave = .5 + .5 * sin(t + travel);
  float side = length(p * vec2(.7, 1.));
  float v = 1. - uv0.y;
  // Project a moving slit of surface light down through the suspended silt.
  float x = (p.x - .35 * aspect) / (v + .49);
  vec2 n = texture2D(grit, .21 * p + vec2(.004 * t, .005 * t - .04 * travel)).rg - .5;
  float beams = noise(vec2(x * 7. + n.r * .14, t * .21));
  beams = .63 * beams * beams + .24 * noise(vec2(x * 18., t * .37))
    + .13 * noise(vec2(x * 53. + n.y * .35, t * .44));
  float glow = exp(-2.6 * length(p - vec2(.33 * aspect, .55))) * (.59 + .42 * wave);
  vec3 water = mix(vec3(.021, .034, .063), vec3(.019, .098, .158), glow);
  water += vec3(.044, .25, .32) * glow
    + vec3(.12, .38, .45) * beams * exp(-2.85 * v - .75 * abs(x));
  water += vec3(.05, .125, .215) * exp(-2.9 * length(p + vec2(.43 * aspect, -.45)));
  water += vec3(.16, .066, .245) * exp(-2.7 * length(p + vec2(.36 * aspect, .41)));
  water += vec3(.036, .08, .13) * exp(-3. * length(p - vec2(.33 * aspect, -.36)));
  water *= 1. - .27 * smoothstep(.49, 1.05, side);
  water += vec3(.012, .016, .024) * noise(p * 7. + .055 * t);
  if (travel < 5. && sink == 0.) {
    water = surfaceLight(water, p, v, t + immersion * 1.5);
  }
  water = mix(water, vec3(.009, .038, .065), smoothstep(.0, .61, sink) * .83);
  float clearing = smoothstep(.03, .38, sink) * (1. - smoothstep(.59, .84, sink));
  float glowBehind = exp(-3.6 * length(p - vec2(.02, .14)));
  float shaft = (p.x - .23) / (.61 + v);
  float fan = noise(vec2(shaft * 17., .27 * t)) + .38 * noise(vec2(shaft * 49., .51 * t));
  water += vec3(.032, .178, .248) * clearing * glowBehind * (.28 + .61 * fan * fan);
  gl_FragColor = vec4(water, 1.);
}
`,Go=`attribute vec4 tint;
uniform float time, travel, pixels, aspect, flowerScale;
uniform vec4 wake;
varying vec4 pearl;

void main() {
  float seed = tint.a * 97.353 + position.x * 4.5;
  vec3 p = position;
  float drift = cos(time * .82 + seed);
  p.x += sin(p.y * 1.1 + time * .35) * .42;
  p.z += cos(p.y + time * .37) * .42;
  p += .12 * vec3(cos(seed + time * .4), sin(seed + time), drift);
  vec4 view = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * view;
  vec2 ndc = gl_Position.xy / max(.01, gl_Position.w);
  vec2 delta = (ndc - wake.xy) * vec2(aspect, 1.);
  float pressure = wake.z * (1. - smoothstep(0., .36, length(delta))) * (.58 + .61 * wake.w);
  vec2 push = delta * (.44 + tint.a) + vec2(delta.y, -delta.x) * drift * .75;
  gl_Position.xy += push / vec2(aspect, 1.) * pressure * gl_Position.w;
  float depth = clamp(10. / max(.1, -view.z), .3, 3.);
  float flare = pow(max(0., sin(time * 1.25 + seed)), 9.);
  float pulse = .5 + .5 * sin(1.14 * view.x - .42 * view.y + time * .54 + travel * 2.4);
  float size = 1.45 + 4.8 * tint.a * tint.a + 4.1 * pow(tint.a, 22.);
  float alpha = smoothstep(1.9, 6., -view.z) * (1. - smoothstep(14., 39., -view.z));
  vec3 color = sqrt(tint.rgb) * (.42 + 1.3 * pulse * pulse) * (.55 + flare * .94);
  color += vec3(.044, .069, .18) + pressure * (.72 + tint.a) * vec3(.4, .9, 1.);
  pearl = vec4(color, alpha * (.46 + .22 * tint.a));
  gl_PointSize = max(1., size * depth * pixels * flowerScale * (.89 + .49 * pressure));
}
`,Xo=`uniform float time, travel, pixels, aspect, sink;
uniform vec4 wake;
uniform vec2 pointer;
varying vec4 pearl;

void main() {
  float z = position.z;
  float r = fract(position.y * 45.793);
  float seed = r * 115.12;
  vec2 p = position.xy;
  p.y += (time * .005 + travel * .14 + sink * .23) * (.25 + z);
  p += vec2(.041 * cos(time * .25 + seed), .02 * sin(time * .52 + seed));
  p -= pointer * vec2(.028 / aspect, .028) * z;
  p = (fract(p) - .5) * 2.1;
  vec2 delta = (p - wake.xy) * vec2(aspect, 1.);
  float nearTip = (1. - smoothstep(.015, .35, length(delta))) * wake.z;
  p += (delta + vec2(delta.y, -delta.x) * wake.w) * nearTip * .74 / vec2(aspect, 1.);
  float twinkle = .54 + .46 * sin(time * (1.17 + r) + seed);
  float size = 1.12 + 2.6 * z * z * r + 13. * pow(r, 17.) * z;
  vec3 tint = mix(vec3(.24, .75, 1.), vec3(.9, .71, 1.), r * r);
  pearl = vec4(tint, (.1 + .5 * twinkle * twinkle + .45 * nearTip) * (1. - .86 * smoothstep(4., 9., size)));
  pearl.a *= 1. - smoothstep(.34, 1., sink);
  gl_Position = vec4(p, 0., 1.);
  gl_PointSize = max(1., size * pixels * (1. + nearTip));
}
`,ht=[{x:-.745,y:1.38,z:.55,size:1.32,phase:.1,tint:[.36,.86,1]},{x:.73,y:2.05,z:-1.2,size:.91,phase:3.1,tint:[.56,.73,1]},{x:-.54,y:-4.25,z:-2.7,size:.98,phase:5.3,tint:[.86,.57,1]},{x:.73,y:-3.5,z:.12,size:1.2,phase:1.7,tint:[.4,.83,1]},{x:-.83,y:5.57,z:-3.2,size:.66,phase:2.3,tint:[.68,.76,1]},{x:.55,y:6.3,z:-2.5,size:.65,phase:1.14,tint:[.68,.8,1]}];function Zo(a,e){const n=new ae,t={value:0},o=ht.map(s=>{const i=new K({vertexShader:Io,fragmentShader:$o,transparent:!0,depthWrite:!1,uniforms:{uMatcap:{value:e.metal},uNormalMap:{value:e.normal},uPhase:{value:s.phase},uTime:t,uTint:{value:new ae().fromArray(s.tint)},uPointer:{value:n},uOpacity:{value:1}}}),p=new se(e.bell,i);return p.frustumCulled=!1,p.renderOrder=5,a.add(p),p});return(s,i,p)=>{const{journey:l,width:r,height:c,time:d}=s,h=r/c,m=Math.min(l.position,l.last)*It,x=m*.98;t.value=d,n.set(i.x,i.y,p),o.forEach((u,f)=>{const v=ht[f],g=d*2.58+v.phase,w=d*.26+x*.24+v.phase,b=pn.euclideanModulo(v.y+x+d*.122+5.3,14.8)-5.3,S=1-v.z/10,y=Math.sin(w)*.047+Math.cos(w*.54)*.039,z=(v.x+y)*4.41*h,D=b-.091*Math.cos(g)+Math.sin(w)*.17+.53*C(h,1.14,.49);u.position.set(z*S,D*S-m,v.z+Math.sin(w*.87)*.27),u.rotation.set(.14*Math.sin(w)-.04,w*.75,-.12*Math.cos(w)),u.scale.setScalar(v.size*B(.59+h*.285,.65,1)),u.material.uniforms.uOpacity.value=C(D,-5.1,-3.85)*C(D,8.25,6.4)*(1-C(l.sink,.3,.73)),u.visible=u.material.uniforms.uOpacity.value>.001})}}function Qo(){const a=re(1081),e=Float32Array.from({length:1700*3},a),n=new le;return n.setAttribute("position",new ie(e,3)),n}function Ko(a){const e=new Pt,n=new ln(Ut,1,.08,95),t={time:{value:0},travel:{value:0},sink:{value:0},aspect:{value:1},pixels:{value:1},pointer:{value:new G},wake:{value:new cn},flowerScale:{value:Math.sqrt(65536/a.flora.getAttribute("position").count)},grit:{value:a.grit},skyline:{value:a.skyline},immersion:{value:0}};function o(c,d){const h=new K({uniforms:t,vertexShader:d,fragmentShader:`
        varying vec4 pearl;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float r2 = dot(p, p);
          float ring = smoothstep(.55, .79, r2) * .13;
          float light = exp(-5.4 * r2) + .23 + ring;
          gl_FragColor = vec4(pearl.rgb * light, pearl.a * (1. - smoothstep(.57, 1., r2)));
        }
      `,transparent:!0,blending:Qe,depthWrite:!1}),m=new zt(c,h);return m.frustumCulled=!1,e.add(m),m}const s=o(a.flora,Go);s.renderOrder=-2,s.scale.set(.92,.94,.78);const i=o(Qo(),Xo);i.renderOrder=8;const p=Oo(a),l=Zo(e,a);e.add(be(t,oe+No),p.group);function r(c,d,h,m,x){const{time:u,journey:f,width:v,height:g,pointer:w}=c,{position:b,last:S,sink:y}=f,z=gt(f),D=1-C(f.immersion,.03,1);n.position.set(z.x,z.y+D*6.3,z.z+D*1.7),n.rotation.set(z.pitch-D*.22,z.yaw,z.roll,"YXZ");const j=$t(v/g,z.anchor);(n.aspect!==v/g||n.zoom!==j)&&(n.zoom=j,n.aspect=v/g,n.updateProjectionMatrix()),t.time.value=u,t.travel.value=b-3*D,t.immersion.value=f.immersion,t.sink.value=y,t.aspect.value=n.aspect,t.pixels.value=B(x/985,.64,2),t.pointer.value.set(w.x,w.y),t.wake.value.set(d.x,d.y,h,m);const T=b/Math.max(1,S);return s.rotation.y=Math.sin(T*5.8+.45)*.47+w.x*.12,s.position.set(.4-w.x*.47,z.columnY-12+T*24-w.y*.23,-4.4),s.visible=y<.8,i.visible=y<1,p.update(c,z.floorY),l(c,d,h),z}return{scene:e,camera:n,update:r}}const Jo=`varying vec2 uv0;
uniform sampler2D source, glow;
uniform float sink, speed, immersion, clock, aspect, depth;

void main() {
  vec2 shift = vec2(-.35, .92) * .0016 * speed;
  // A moving meniscus separates the two cameras. The lake stays visible
  // above the crest, and the underwater light bends immediately below it.
  float cover = smoothstep(.06, .75, immersion);
  float phase = clock * .89 + immersion * 7.;
  float x = (uv0.x - .5) * aspect;
  float front = mix(-.14, 1.16, cover);
  float wave = .031 * sin(7. * x + phase) + .013 * sin(22. * x - phase);
  wave += .028 * (noise(vec2(x * 13., phase)) - .5);
  float crossing = front + wave - uv0.y;
  float rim = exp(-abs(crossing) * 52.);
  vec2 uv = uv0 + vec2(.009 * sin(x * 35. + phase), -.052) * rim;
  vec3 color = texture2D(source, uv).rgb;
  color.r = texture2D(source, uv + shift).r;
  color.b = texture2D(source, uv - shift).b;
  color += texture2D(glow, uv0).rgb * mix(.41, .32, sink);
  float left = 1. - smoothstep(.06, .26, uv0.x);
  float base = 1. - smoothstep(.03, .36, uv0.y);
  float hud = left * base + .75 * smoothstep(.67, 1., uv0.x) * base;
  hud += .68 * (1. - smoothstep(.013, .18, uv0.y));
  float edge = 1. - smoothstep(.02, .22, min(uv0.y, 1. - uv0.y));
  color *= 1. - mix(min(.64, .39 * hud), (.13 + .43 * left) * edge, sink);
  color += (hash(gl_FragCoord.xy) - .5) * mix(.029, .016, sink);
  // Backscatter wraps the chain and the silhouettes nearest the surface.
  float ceiling = exp(-max(0., 1. - uv0.y) * 13. - depth * .7);
  float sheen = .32 + .58 * noise(vec2(x * 37., phase));
  color += vec3(.33, .75, 1.) * ceiling * sheen * (1. - .64 * color);
  float topEdge = smoothstep(.826, .994, uv0.y) * smoothstep(.2, .47, abs(uv0.x - .5));
  color *= 1. - .5 * topEdge * smoothstep(.78, .99, immersion);
  if (immersion < .82) {
    float glint = caustic(vec2(x * 1.6, crossing * 5.), phase);
    float scatter = exp(-abs(crossing) * 4.1) * (1. - smoothstep(.55, .82, immersion));
    color += vec3(.043, .27, .49) * scatter;
    color += vec3(.56, .93, 1.) * (.63 + glint) * rim;
    color += vec3(.13, .49, .76) * exp(-abs(crossing) * 6.) * (.6 + glint);
    // Tiny bubbles trail the waterline at several depths.
    for (int i = 0; i < 3; i++) {
      float layer = float(i);
      vec2 grid = vec2(x, uv0.y - .12 * clock - cover * (.37 + .14 * layer));
      grid *= 10. + 9. * layer;
      float id = hash(floor(grid));
      vec2 cell = fract(grid) - .5 + .28 * sin(vec2(id * 85. + phase, id * 70.));
      float radius = length(cell);
      float ring = exp(-abs(radius - .096 * id) * 52.);
      color += vec3(.44, .86, 1.) * step(.78, id) * ring * (.36 + cell.y * 2.)
        * (1. - smoothstep(.46, .82, immersion));
    }
  }
  gl_FragColor = vec4(color, smoothstep(-.012, .016, crossing));
}
`;async function ea(a,e,n,t){const o=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 不可用");const s=await Lo(n,t),i=new Zt({canvas:a,context:o,alpha:!0,premultipliedAlpha:!1}),p=P=>Ot(i,P),l=s.remaining().then(p),r=new wt,c=new G,d=Ko(s),h=new Se(1,1),m=new Se(1,1,{depthBuffer:!1}),x=Uo(s,h.texture);let u;const f=Vo().then(async P=>{const _=go({...s,...P},e);i.setRenderTarget(h);const V=i.compileAsync(_.floor,d.camera,d.scene);return i.setRenderTarget(null),await Promise.all([V,p([P.sediment,P.relic])]),u=_,d.scene.add(u.floor),!0}),v=Ie(f),g=new Se(1,1,{depthBuffer:!1,minFilter:Je}),w=g.clone(),b={source:{value:m.texture},glow:{value:w.texture},sink:{value:0},immersion:{value:1},depth:{value:0},clock:{value:0},aspect:{value:1},speed:{value:0},px:{value:new G}},S=be(b,oe+Jo),y=b.source,z=be({source:y,px:b.px},`
    varying vec2 uv0;
    uniform sampler2D source;
    uniform vec2 px;
    vec3 bright(vec2 delta) {
      vec3 c = texture2D(source, uv0 + delta * px).rgb;
      return c * smoothstep(.47, .96, max(c.r, max(c.g, c.b)));
    }
    void main() {
      vec3 c = 2. * bright(vec2(0.)) + bright(vec2(1.)) + bright(vec2(-1.));
      c += bright(vec2(-1., 1.)) + bright(vec2(1., -1.));
      gl_FragColor = vec4(c / 6., 1.);
    }
  `),D=be({source:{value:g.texture},px:b.px},`
    varying vec2 uv0;
    uniform sampler2D source;
    uniform vec2 px;
    void main() {
      vec3 sum = texture2D(source, uv0).rgb * .12;
      for (int i = 1; i <= 6; i++) {
        float f = float(i);
        vec2 x = vec2(f * 4.9, 0.) * px;
        vec2 y = vec2(0., f * 3.1) * px;
        sum += (texture2D(source, uv0 + x).rgb + texture2D(source, uv0 - x).rgb) * (.091 - f * .013);
        sum += (texture2D(source, uv0 + y).rgb + texture2D(source, uv0 - y).rgb) * (.057 - f * .008);
      }
      gl_FragColor = vec4(sum, 1.);
    }
  `);let j=1,T=0,Y=0;function H(){const P=Math.min(devicePixelRatio,2,Math.sqrt(28e5/(innerWidth*innerHeight)));i.setPixelRatio(P*j),i.setSize(innerWidth,innerHeight,!1),i.getDrawingBufferSize(c),h.setSize(c.x,c.y),m.setSize(c.x,c.y),g.setSize(Math.ceil(c.x/4),Math.ceil(c.y/4)),w.setSize(g.width,g.height),b.px.value.set(1/c.x,1/c.y)}function U(P,_,V,O){const{journey:E,dt:N,reduced:I}=P;Y=Math.max(0,Y+(N>.046?1:-.3)),Y>38&&j>.68&&(j*=.86,Y=0,H()),b.sink.value=E.sink,b.immersion.value=E.immersion,b.depth.value=E.position,b.clock.value=P.time,b.aspect.value=P.width/P.height,b.speed.value=I?0:B((E.position-T)/(N*3),-1,1),T=E.position,M(P,_,V,O,c),i.setRenderTarget(null),i.render(S,r)}function M(P,_,V,O,E){const N=d.update(P,V.tip,V.presence,V.speed,E.y);u==null||u.update(i,P,V,E,N.floorY),i.setRenderTarget(h),i.render(d.scene,d.camera),P.journey.sink<.96?(x.update(P,_,O,E),i.setRenderTarget(m),i.render(x.scene,r),y.value=m.texture):y.value=h.texture,i.setRenderTarget(g),i.render(z,r),i.setRenderTarget(w),i.render(D,r)}i.setRenderTarget(h);const k=[i.compileAsync(d.scene,d.camera),i.compileAsync(x.scene,r),i.compileAsync(z,r),i.compileAsync(D,r)];i.setRenderTarget(null);const L=Promise.all([...k,i.compileAsync(S,r),p([s.skyline,s.grit,s.metal,s.normal,...s.first,s.rock])]),q=Ie(Promise.all([L,l]));function A(){const P=new Tt(s.covers.length);P.seek(P.last,!0);const _=new Et,V=new G(1,1),O={width:innerWidth,height:innerHeight,dt:1/60,time:0,reduced:!0,pointer:_.camera,journey:P},E=s.covers.map((N,I)=>Ct(O,I,{x:0,y:0,strength:0}));try{M(O,E,_,[],V)}finally{i.setRenderTarget(null)}}return{draw:U,resize:H,async preload(P){P(.5),await L,P(.6),await l,P(.75),await f,P(.9),c.x||A(),await Yt(i),P(1)},ready(P,_){const V=B(P,0,_);return s.covers.some((E,N)=>!E.image&&Ee(Math.abs(N-V))>0)&&!q()?!1:!_t(P,_)||!!v()}}}const F=new Tt(ne.length),ta=Z.floor-.26,Me=F.last+(F.floor-F.last)*Pe.sink,ge=(ta-Z.works)/F.floor;function he(a){ze(a===F.floor?Z.floor:Z.works+a*ge)}function dt(a){return F.inProject?F.position:(a-Z.works)/ge}async function pa(a=Z.works,e){const n=new Gn(innerWidth/innerHeight),t=new Et,o=Vn({href:et,seek:he,open:(f,v)=>s.open(f,v),close:()=>s.close()}),s=Un(F,()=>he(F.position),o.project),i=$n();Hn();const p=R("#world"),l=B(dt(a),0,F.last),r=await ea(p,n,l,e).catch(f=>(console.warn("使用平面预览",f),Te.classList.add("flat"),ro(p,n,l)));let c=-1,d=!1,h=0;const m=R("#stage");function x(f){F.inProject?s.close():F.atFloor||F.flight>0?ze(f>0?Z.stars:Z.works+Me*ge):F.position>=F.last-.01&&(f>0?F.position<Me-.01:F.position>Me+.01)?he(Me):F.position<.1&&f<0?ze(Z.dive):(F.step(f),he(F.target))}R("#home").onclick=R("#again").onclick=()=>{n.reset(),d=!1,he(0)},R("#surface").onclick=()=>he(F.last),R("#brush").onclick=()=>{F.atFloor||he(F.floor),c=0};const u=R("#socket");return u.onclick=R("#release").onclick=()=>ze(Z.stars),R("#next").onclick=R("#descend").onclick=()=>x(1),R("#previous").onclick=()=>x(-1),m.onpointermove=m.onpointerdown=f=>{if(t.track(f),f.target instanceof Element&&f.target.closest("button")){n.release();return}F.nearBed&&c<0&&(n.stroke({x:f.clientX/innerWidth,y:1-f.clientY/innerHeight},f.type==="pointerdown"),h=1)},m.onpointerleave=m.onpointercancel=m.onpointerup=()=>{t.release(),n.release()},m.addEventListener("wheel",f=>{F.inProject&&!f.ctrlKey&&(f.preventDefault(),s.close())},{passive:!1}),window.addEventListener("keydown",f=>{!Re.inert&&f.key==="Escape"&&s.close()}),Te.classList.add("ready"),{step:x,sound:i.setEnabled,preload:r.preload,ready(f){return r.ready(dt(f),F.last)},draw({x:f,destination:v,time:g,dt:w,reduced:b,resized:S}){S&&(n.resize(innerWidth/innerHeight),r.resize()),F.immersion=Nt(f,Xt.works[0],Z.works);const y=Gt(f);F.exposed=d||y>0;const z=Math.min(F.floor,(f-Z.works)/ge)+(F.end-F.floor)*y,D=Z.works+F.position*ge;if(F.inProject&&Math.abs(v-D)>.12*ge&&s.close(),F.seek(z,!0),F.update(w,b),Re.toggleAttribute("data-reading",F.inProject),F.nearBed){const H=Bt(f,innerWidth/innerHeight,0,0,0,!0);u.style.left=H.u*100+"%",u.style.top=H.v*100+"%"}if(c>=0&&F.atFloor){c=b?1:Math.min(1,c+w*1.15);const H=.09+.82*C(c,0,1);b&&n.stroke({x:.09,y:.55}),n.stroke({x:H,y:.55+Math.sin(H*Math.PI*2)*.1}),h=1}(c===1||!F.nearBed&&v!==Z.floor)&&(c=-1,n.release()),n.update(w);const j=B(n.cleared/(Yn*B(innerWidth/innerHeight*1.4,.62,1)));j>=1&&(d=!0,F.exposed=!0),(F.flight>=Xe||F.sink<.7)&&(d||n.cleared>0)&&(n.reset(),d=!1),h*=Math.exp(-w*5),i.update(F,h,w);const T=t.update(performance.now(),g,w,b),Y={width:innerWidth,height:innerHeight,dt:w,time:g,reduced:b,pointer:t.camera,journey:F};Te.style.setProperty("--interface",String(C(f,26.62,Z.works))),r.draw(Y,o.update(Y,j),t,T)},sleep(){Re.removeAttribute("data-reading"),F.inProject&&(s.close(),F.update(1,!0),location.hash.startsWith("#anime/")||(document.title=ft))}}}export{pa as start};
