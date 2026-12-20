var Wt=Object.defineProperty;var _t=(a,e,o)=>e in a?Wt(a,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):a[e]=o;var U=(a,e,o)=>_t(a,typeof e!="symbol"?e+"":e,o);import{k as Et}from"./key-path-9bZRBsgY.js";import{m as Vt,a as dt,s as ze}from"./layer-6A_w73Mi.js";import{H as P,I as E,J as pe,K as fe,b as Q,M as ie,N as Oe,Q as ft,R as ut,S as mt,U as ge,V as De,W as vt,X as Ge,Y as Re,Z as Le,$ as gt,a0 as Se,a1 as Ht,a2 as jt,a3 as Bt,o as O,a4 as qt,G as It,a5 as $t}from"./index-C8CfLXNv.js";import{W as Yt}from"./three-renderer-CrFyxZVX.js";import{e as oe,C as Nt,al as re,am as ae,cZ as Ae,ak as Z,D as Xe,bs as Ze,an as se,a as Pe,$ as Qe,c_ as xt,g as N,av as Te,cp as wt,c$ as Ot,cc as $e,bC as Gt,cD as yt,cm as Ye,d0 as Xt,cY as bt,aE as kt,a3 as Ke,cC as Mt,cq as zt,d1 as Zt,b$ as Qt,a1 as Kt,cS as St,M as Pt,ag as Jt,bE as en,P as tn,V as nn,cE as on}from"./three-core-9dNCq3Xj.js";import{s as an,a as sn}from"./sky-DeqO1i6h.js";import{t as Ne,p as _e}from"./prewarm-psdycyjd.js";import{s as rn}from"./skyline-BnW8uvUB.js";const cn=1.92,nt=2.25,ln=1.15,pn=.94,hn=4.3,dn=1.08,fn=1.52,un=1.105;class mn{constructor(e){U(this,"last");U(this,"floor");U(this,"end");U(this,"immersion",1);U(this,"position",0);U(this,"target",0);U(this,"phase",0);U(this,"selected",-1);U(this,"closing",!1);U(this,"exposed",!1);U(this,"origin",{x:.5,y:.5});this.last=e-1,this.floor=this.last+cn,this.end=this.floor+nt}get limit(){return this.exposed?this.end:this.floor}get inProject(){return this.selected>=0}get dive(){return P(this.phase,0,1)}get sink(){return E((this.position-this.last)/(this.floor-this.last))}get flight(){return E((this.position-this.floor)/(this.end-this.floor))}get nearBed(){return this.sink>=.87&&this.flight===0}get atFloor(){return Math.abs(this.position-this.floor)<.065&&Math.abs(this.target-this.floor)<.065}seek(e,o=!1){this.inProject||(this.target=E(e,0,this.limit),o&&(this.position=this.target))}step(e){if(this.target<=this.last+.01){const o=Math.round(this.target)+e;this.seek(o>this.last?this.floor:o)}else this.target<this.floor-.01?this.seek(e<0?this.last:this.floor):this.target<=this.floor+.01&&e<0?this.seek(this.last):this.seek(Math.max(this.floor,this.target+e*nt/4))}open(e,o,t=!1){this.target=this.position,this.selected=e,this.origin=o,this.closing=!1,t&&(this.phase=1)}close(){this.inProject&&(this.closing=!0)}update(e,o){if(this.inProject){const s=this.closing?-1/pn:1/ln;this.phase=E(this.phase+(o?Math.sign(s):s*e)),this.closing&&this.phase===0&&(this.selected=-1,this.closing=!1);return}const t=this.target-this.position,n=pe(0,t,8.7,e);if(o||Math.abs(t)<1e-4)this.position=this.target;else{const s=P(this.position,this.last-.25,this.last+.24)*(1-P(this.sink,.8,1)),c=fe(hn,dn,s),h=this.position>=this.floor?fn:c;this.position+=E(n,-e*c,e*h)}}}function We(a){return E(1.09-.57*a)}function vn(a,e,o){const{width:t,height:n,pointer:s,time:c,journey:h}=a,{selected:r,sink:i,dive:p}=h,u=e-Math.min(h.position,h.last),d=Math.abs(u),m=t/n<.81,x=Math.min(n,t*(m?1.015:.96)),l=u*un+s.x*.03,v=P(i,.023,.526),f=(.78+.22*Math.cos(l))*(1-.048*d)*(1+.027*o.strength),g=.74*Math.sin(l)+.009*Math.sin(c*.42+e),w=.21*u+.008*Math.sin(c*.61+e*1.24),M=1-P(h.immersion,.58,1),b=h.inProject&&r!==e?P(p,0,.33+.04*d):0,C=Math.sign(e-r),D={x:x*(g+b*(C*.59+g*.48)),y:x*(w-.012*s.y+b*.23*C)+n*((m?-.02:.02)-v*1.1-M*.63),width:x*.89*f*(1+b*.45),height:x*.565*f*(1+b*.45),roll:2.6*Math.cos(e*2.3)+.65*Math.sin(c*.36)+12*v+b*C*12,pitch:-3+s.y*2+o.y*4-10*v,yaw:l*180/Math.PI-3-o.x*4+b*C*24,focal:x*2.25},A=We(d)*(1-b)*(1-M)*(1-P(i,.28,.74)),z={pose:D,alpha:A,lettering:A,pass:0,reveal:0,bend:0,distance:d,hover:o};return e===r?gn(a,z):z}function gn(a,e){const{width:o,height:t,pointer:n,journey:s}=a,{phase:c,origin:h}=s,r=e.pose,i=Math.max(o/r.width,t/r.height),p=P(c,.018,.39),u=.13*P(c,0,.28)+.87*P(c,.132,.45)**1.8,d=1+(Math.max(2.34,i*1.25)-1)*u,m=1-(1-P(c,.45,1))**2,x=Math.sin(p*Math.PI),l=o>t*1.2,v=Math.min(o*(l?.69:.91),t*1.02),f=n.x*o*.006,g=-t*(l?.045:.075)-n.y*t*.005;return{...e,pose:{x:r.x*(1-p)+f*m-(h.x-.5)*r.width*.23*x,y:r.y*(1-p)+g*m-(h.y-.5)*r.height*.23*x,width:fe(r.width*d,v,m),height:fe(r.height*d,v/1.6,m),pitch:r.pitch*(1-p)+(h.y-.5)*12*x+1.9*n.y*m,yaw:r.yaw*(1-p)-(h.x-.5)*18*x-2.6*n.x*m,roll:r.roll*(1-p),focal:fe(r.focal,1700,m)},alpha:fe(e.alpha,1,P(c,0,.16)),lettering:fe(e.alpha,1,P(c,0,.16))*(1-P(c,.39,.55)),bend:P(c,.055,.48)*(1-P(c,.49,.91)),reveal:P(c,.286,.79),pass:P(c,.36,.6)}}const xn=""+new URL("whalefall-CFZ-cvfo.webp",import.meta.url).href,wn=Q()?new URL("whalefall-lite-BQPEJCUa.webp",import.meta.url).href:xn,yn=""+new URL("pyre-BdLDerjp.webp",import.meta.url).href,bn=Q()?new URL("pyre-lite-dFIpCJRM.webp",import.meta.url).href:yn,kn=""+new URL("bloom-ugRI62Ou.webp",import.meta.url).href,Mn=Q()?new URL("bloom-lite-DbOs_271.webp",import.meta.url).href:kn,zn=""+new URL("drift-DTPQ49UO.webp",import.meta.url).href,Sn=Q()?new URL("drift-lite-0u_MKKd8.webp",import.meta.url).href:zn,Pn=""+new URL("aeris-BPd9Ha7v.webp",import.meta.url).href,Cn=Q()?new URL("aeris-lite-CPx3PIoF.webp",import.meta.url).href:Pn,Dn=""+new URL("nocturne-BMdIwY8C.webp",import.meta.url).href,Rn=Q()?new URL("nocturne-lite-DfCS72C8.webp",import.meta.url).href:Dn,ee=[{slug:"whalefall",title:"Whalefall",name:"鲸落",medium:"Motion Film",year:"2026",description:"一头鲸穿过最后一束天光。镜头跟随它缓慢下沉，直到海水吞没了所有蓝色。",cover:wn,accent:"#85dbff"},{slug:"pyre",title:"Pyre",name:"日灼",medium:"Art Direction",year:"2026",description:"沙丘每小时移动几厘米，石碑的影子却走得很快。日落前的荒漠成了一座巨大的日晷。",cover:bn,accent:"#ff9169"},{slug:"bloom",title:"Bloom",name:"花相",medium:"Digital Sculpture",year:"2025",description:"以玻璃重塑兰花。花瓣舒展时，细密的棱线将一束白光拆成上百道绯红的光斑。",cover:Mn,accent:"#ff99c9"},{slug:"drift",title:"Drift",name:"失速",medium:"Visual Identity",year:"2025",description:"在黑白之间寻找速度的形状。车轮划出弧线，扬起的尘雾把短短一次漂移留在画面里。",cover:Sn,accent:"#d4e4f3"},{slug:"aeris",title:"Aeris",name:"云阶",medium:"Spatial Design",year:"2024",description:"一道悬在云层上的楼梯，一段没有扶手的路。最后一级台阶只够一个人站立。",cover:Cn,accent:"#ffd6ab"},{slug:"nocturne",title:"Nocturne",name:"夜曲",medium:"Light Installation",year:"2024",description:"湖面将半圈冷光补成了一个圆。风一吹，倒影碎开，月亮依然悬在圆心。",cover:Rn,accent:"#b7a4ff"}],Ln=`<main id="stage" aria-label="深潜作品集">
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
`,An='#gallery{pointer-events:none}.card{display:block;position:absolute;left:50%;top:50%;text-align:center;border-radius:4.15%/6.5%;text-transform:uppercase;text-shadow:0 2px 14px #0413259c;will-change:transform;container-type:inline-size;-webkit-user-select:none;user-select:none}.card>*{position:absolute;pointer-events:none}.card .lettering{top:64%;left:50%;transform:translate(-50%,-50%) scale(var(--pass, 1));width:96%;white-space:nowrap}.title{display:block;color:#fff;font:300 10.8cqw/1.08 var(--mono);letter-spacing:.052em;padding-left:.052em;text-shadow:0 0 24px #8edaff42,0 0 4px #c6f1ff47,0 2px 18px #040f28d9;transition:letter-spacing .6s}.card:hover .title{letter-spacing:.075em}.caption{font-size:clamp(9px,1.84cqw,19px);display:flex;justify-content:center;align-items:center;gap:1.3em;margin-top:1.55cqw;letter-spacing:.14em;text-shadow:0 1px 4px #03041e,0 0 16px #091022}.caption:before{content:"";order:1;width:2.9em;height:1px;background:currentColor;opacity:.61}.caption span{order:2}.card .open{right:4.3%;bottom:6.8%;width:6.85cqw;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;border:1px solid #ecf8ff8a;background:#20395421;box-shadow:0 0 16px #caf0ff12 inset;transition:transform .38s,background .32s}.card .open svg{width:50%;height:50%;stroke-width:1.25}.card:hover .open{transform:rotate(9deg) scale(1.09);background:#d6f4ff35}#index{position:absolute;left:var(--inset);bottom:var(--bottom);text-shadow:0 0 8px #040915;font:400 clamp(12px,.94vw,16px) var(--mono)}#index h1{font-size:.85em;text-transform:uppercase;color:#dcecff;font-weight:400;letter-spacing:.16em;margin-bottom:17px}#index ol{list-style:none}#index button{text-transform:uppercase;height:clamp(28px,3.82vh,43px);color:#cfddf5d4;letter-spacing:.068em;text-shadow:inherit;gap:.94em;transition:color .3s}#index small{font-size:.84em;color:#c0d3f5c9}#index button:before{content:"";width:0;margin-right:-.94em;height:1px;background:var(--accent);box-shadow:0 0 9px var(--accent);transition:width .4s,margin-right .4s}#index [aria-current=true]:before{width:29px;margin-right:-.31em}#index button:hover,#index button[aria-current=true]{color:#fff}#index [aria-current=true] small{color:var(--accent)}#pager{position:absolute;bottom:var(--bottom);right:var(--inset);display:flex;align-items:center;gap:10px}.counter{display:flex;align-items:baseline;gap:10px;margin-right:13px;font-size:15px;color:#b0c7e1;text-shadow:0 0 6px #050b1a}#current{font-size:24px;color:#fff;font-weight:300}.slash{color:#adcee386}#depth{position:absolute;top:50%;right:0;width:86px;height:min(29vh,250px);transform:translateY(-50%);pointer-events:none;display:flex;align-items:center;justify-content:flex-end;gap:9px;color:#e7f5ff;text-shadow:0 1px 6px #030a15}#metres{font-size:11px;letter-spacing:.072em}.ruler{height:100%;width:28px;background:repeating-linear-gradient(to bottom,#def0ff70 0 1px,transparent 1px 7px) right var(--shift) / 7px 100%;background-repeat:no-repeat;-webkit-mask-image:linear-gradient(transparent,#000 37%,#000 63%,transparent);mask-image:linear-gradient(transparent,#000 37%,#000 63%,transparent);position:relative}.ruler:after{content:"";position:absolute;top:50%;right:0;width:100%;height:1px;background:#fff;box-shadow:0 0 6px #8ddcff}#detail{pointer-events:none;opacity:var(--details, 0)}#detail:not([inert]){pointer-events:auto}#close{position:absolute;top:var(--top);right:var(--inset)}.notes{position:absolute;width:min(69vw,102vh);top:80vh;left:50%;transform:translate(-50%) translateY(calc((1 - var(--details, 0)) * 20px));display:flex;justify-content:space-between;align-items:center;gap:20px}#title{font:300 clamp(21px,3.25vh,44px)/1.13 var(--mono);text-transform:uppercase;letter-spacing:.11em;margin-bottom:.25em}#meta{color:var(--accent);text-transform:uppercase;font-size:clamp(10px,1.43vh,16px);letter-spacing:.08em}#description{font:400 clamp(12px,1.55vh,18px)/1.85 var(--body);color:#dae2ed;max-width:min(53%,31em);letter-spacing:.06em}#return{bottom:max(1.8vh,env(safe-area-inset-bottom))}@media(max-aspect-ratio:7/5),(max-width:920px),(max-height:540px){#index{display:none}}@media(max-aspect-ratio:6/5){#depth{top:16%;height:10vh}.notes{width:min(91vw,102vh);top:calc(45.4vh + min(28.44vw,31.88vh))}}@media(max-aspect-ratio:4/5){.notes{display:block;text-align:center;top:calc(46.5vh + 28.44vw);width:84vw}#description{max-width:none;margin:18px auto 0;text-align:left;font-size:clamp(12px,3.45vw,16px)}#return{bottom:var(--bottom)}#depth{top:21%;height:13vh}#pager{left:var(--inset)}.counter{margin-right:auto}#descend{bottom:calc(var(--bottom) + 65px)}.caption{gap:1em;letter-spacing:.1em}.card .open{width:9cqw}}@media(max-height:540px){#pager{gap:6px}.counter{gap:5px;font-size:12px;margin-right:6px}#current{font-size:19px}#depth{display:none}#descend{height:34px}#return{top:max(1vh,env(safe-area-inset-top));bottom:auto;height:11vh}.notes{width:min(91vw,148vh)}#meta{font-size:10px}#description{line-height:1.45;font-size:11px}}@media(max-width:480px)and (max-height:690px){#description{margin-top:9px;line-height:1.55}#return{bottom:5px}}@media(max-width:680px)and (min-aspect-ratio:4/5){#pager .counter{display:none}}.card .lettering{opacity:var(--label, 1)}.card .caption{opacity:var(--face, 1)}.card .open{opacity:calc(var(--label, 1) * var(--face, 1))}.flat .card{background-color:#203554;background-position:center;background-size:cover;box-shadow:0 0 0 1px #b5efffc2 inset,0 0 30px #8badce38 inset,0 14px 54px #0004}.flat .card:before{position:absolute;content:"";top:0;right:0;bottom:0;left:0;border-radius:inherit;background:linear-gradient(170deg,transparent 24%,#01123378 80%);opacity:var(--label)}#shore{pointer-events:none;font-family:var(--body);opacity:0}#shore:not([inert]) button{pointer-events:auto}.back{position:absolute;left:var(--inset);bottom:var(--bottom);height:44px;gap:7px;font-size:12px;letter-spacing:.134em;text-shadow:0 1px 6px #060c19}.back svg{width:16px;transition:transform .34s}.back:hover svg{transform:translateY(-4px)}#socket{position:absolute;left:50%;top:34.5%;width:clamp(66px,13dvh,154px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%}#socket:is(:hover,:focus-visible){box-shadow:0 0 24px #66bcffa6,inset 0 0 24px #92deff66;outline:1px solid #b8eaff91}#brush{position:absolute;left:50%;bottom:11vh;transform:translate(-50%);flex-direction:column;gap:10px;white-space:nowrap;font-size:clamp(13px,1vw,16px);letter-spacing:.12em;text-shadow:0 2px 15px #010e1e,0 1px 4px #05121f;isolation:isolate}#brush strong{font-size:clamp(21px,1.8vw,28px);font-weight:500;letter-spacing:.3em;padding-left:.3em;text-shadow:0 0 18px #9eeaff88,0 2px 5px #000d20}#brush:before,#release:before,#again:before{position:absolute;content:"";width:min(165%,93vw);height:185%;z-index:-1;background:radial-gradient(ellipse closest-side,#01162a85,transparent)}#brush .gesture{width:120px;height:48px;overflow:visible;filter:drop-shadow(0 2px 5px #061d2e70)}.tip{fill:#fff1;animation:brush 2.8s ease-in-out infinite;transform-origin:55px 115px}@keyframes brush{0%,to{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}.meter{width:160px;height:2px;background:#c3f3ff48;box-shadow:0 2px 8px #01172742}.meter i{display:block;width:100%;height:100%;transform:scaleX(var(--revealed, 0));transform-origin:left;background:#fff;box-shadow:0 0 9px 1px #8bffff}#release,#again{font-size:15px;bottom:9vh;animation:appear .52s both}#release:before{height:310%}#again svg{width:19px}#again{bottom:var(--bottom);font-size:13px}@keyframes appear{0%{opacity:0;translate:0 10px}to{opacity:1;translate:0}}@media(max-width:680px){#brush,#release{bottom:16vh}#release{font-size:13px}}@media(max-height:540px){#brush{gap:6px;bottom:6vh}#brush .gesture{width:100px;height:40px}#release{bottom:var(--bottom)}}.page{--inset: clamp(26px, 3.55vw, 76px);--top: max(env(safe-area-inset-top), clamp(24px, 4.9vh, 62px));--bottom: max( calc(env(safe-area-inset-bottom) + 12px) , clamp(28px, 5.55vh, 70px));--accent: #92ddff;--line: rgba(202, 233, 255, .36);--mono: Architekt, "SFMono-Regular", Consolas, monospace;--body: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;color:#f1f7ff;font:400 14px/1.45 var(--mono);font-synthesis:none;-webkit-font-smoothing:antialiased;color-scheme:dark;scrollbar-width:none;overscroll-behavior:none}*{box-sizing:border-box}::-webkit-scrollbar{display:none}body,h1,h2,ol,p{margin:0;padding:0}button,a{color:inherit;font:inherit;cursor:pointer;background:none;text-decoration:none;border:0;padding:0;-webkit-tap-highlight-color:transparent}button{display:flex;align-items:center;justify-content:center}:focus-visible{outline:2px solid #bdecff;outline-offset:5px}[hidden]{display:none!important}svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#stage,#world,#gallery,#loader,#detail,#shore{position:fixed;top:0;right:0;bottom:0;left:0}#stage{isolation:isolate;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:pan-y pinch-zoom}#world{width:100%;height:100%;pointer-events:none}#loader{display:grid;place-content:center;justify-items:center;gap:15px;background:#06111c;z-index:10;font:400 13px var(--mono);text-transform:uppercase;letter-spacing:.28em;transition:opacity .38s,visibility .38s}#loader img{filter:drop-shadow(0 0 22px #83ceff8c);animation:breathe 1.4s ease-in-out infinite alternate}@keyframes breathe{0%{opacity:.46;transform:translateY(4px)}to{opacity:1;transform:translateY(-3px)}}.ready #loader{visibility:hidden;opacity:0;pointer-events:none}header{position:absolute;top:var(--top);left:var(--inset);right:var(--inset);display:flex;justify-content:space-between;align-items:center;pointer-events:none;transition:opacity .34s}header>*{pointer-events:auto}#home{gap:12px;text-transform:uppercase;letter-spacing:.15em;font:500 17px var(--body);text-shadow:0 2px 16px #041327b0}#home img{width:45px;height:auto;filter:drop-shadow(0 0 12px #97bfff54);transition:transform .4s}#home:hover img{transform:rotate(-12deg)}.tools{height:45px;border-radius:40px;border:1px solid var(--line);display:flex;align-items:center;background:linear-gradient(117deg,#10233961,#090e1b78);box-shadow:0 0 20px #ace5ff0c inset,0 8px 30px #070e2126;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);overflow:hidden}.tools button{height:100%;transition:color .3s,background .3s}.tools button:hover{color:#fff;background:#bce8ff18}#sound{text-transform:uppercase;gap:11px;letter-spacing:.045em;padding:0 19px 0 21px;font-size:12px}#fullscreen{width:53px;padding-right:5px;position:relative}#fullscreen:before{content:"";position:absolute;left:0;width:1px;height:16px;background:var(--line)}#fullscreen svg{width:19px}#screen-note{position:absolute;right:0;top:calc(100% + 10px);padding:8px 14px;border-radius:16px;background:#081321df;pointer-events:none;font:400 12px var(--body);letter-spacing:.06em}.wave{display:flex;gap:2.5px;align-items:center;height:22px}.wave i{height:6px;width:1.5px;background:currentColor}.wave i:nth-child(2){height:13px;animation-delay:-.21s}.wave i:nth-child(3){height:9px;animation-delay:-.33s}.wave i:nth-child(4){height:16px;animation-delay:-.14s}.wave i:nth-child(5){height:8px;animation-delay:-.07s}[aria-pressed=true] .wave{color:var(--accent)}[aria-pressed=true] .wave i{animation-name:playing;animation-duration:.43s;animation-iteration-count:infinite;animation-direction:alternate}@keyframes playing{0%{transform:scaleY(.44)}to{transform:scaleY(1.38)}}.circle{width:46px;height:46px;border:1px solid var(--line);background:#09142742;border-radius:50%;transition:border-color .25s,opacity .3s,background .25s,transform .3s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.circle:disabled{opacity:.54;background:#0611248f;cursor:default}.circle:not(:disabled):hover{border-color:#d4f7ff;background:#97ddff20;transform:scale(1.06)}.cue{position:absolute;bottom:var(--bottom);left:50%;transform:translate(-50%);gap:11px;height:44px;font:400 12px var(--body);letter-spacing:.19em;white-space:nowrap;text-shadow:0 1px 6px #000,0 0 14px #01081f}.cue:hover{text-shadow:0 0 13px #c0f6ff}.mouse{position:relative;width:15px;height:23px;border-radius:9px;border:1px solid currentColor;box-shadow:0 1px 8px #0003}.mouse:before{content:"";position:absolute;width:2px;height:5px;border-radius:2px;left:calc(50% - 1px);top:4px;background:currentColor;animation:wheel 2.1s ease-in-out infinite}@keyframes wheel{0%{opacity:0;transform:translateY(-2px)}22%{opacity:1}71%,to{opacity:0;transform:translateY(7px)}}.touch{display:none}@media(pointer:coarse){.desktop{display:none}.touch{display:inline}.mouse{border:0;width:11px;height:14px}.mouse:before{width:8px;height:8px;left:0;top:1px;background:none;border-top:1px solid;border-left:1px solid;rotate:45deg;animation-direction:reverse}}@media(max-width:680px){.page{--inset: 20px;--top: max( calc(env(safe-area-inset-top) + 12px) , 23px);--bottom: max( calc(env(safe-area-inset-bottom) + 10px) , 24px)}#home{font-size:13px;gap:9px;letter-spacing:.12em}#home img{width:34px}#sound{font-size:10px;padding:0 12px;gap:6px}#fullscreen{width:39px;padding-right:3px}.tools{height:40px}.wave{scale:.79}.circle{width:42px;height:42px}}@media(max-height:540px){.page{--top: max(10px, env(safe-area-inset-top));--bottom: max(12px, env(safe-area-inset-bottom))}#home{font-size:13px}#home img{width:32px}.tools{height:36px}.circle{width:36px;height:36px}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}#stage>:not(#world,#loader){filter:opacity(var(--interface, 1))}#loader,#again{display:none}',Tn="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2052%2044'%20fill='none'%20stroke='%23edfbff'%20stroke-width='2.2'%20stroke-linecap='round'%3e%3cpath%20d='M3%2027Q15%2038%2025%2021T49%2017'/%3e%3cpath%20d='M2%2021Q14%2032%2024%2015T48%2011'/%3e%3cpath%20d='M7%2015Q14%2021.5%2022.5%209T42%204'/%3e%3cpath%20d='M4%2033Q17%2044%2027%2027T50%2023'/%3e%3cpath%20d='M10%2040Q21%2046%2029.5%2033T45%2029'/%3e%3c/svg%3e",{root:Ct,body:Ce,host:Ee}=Vt("works",Ln.replaceAll("__MARK__",Tn),An);function W(a){const e=Ct.querySelector(a);if(!e)throw new Error(`缺少界面元素 ${a}`);return e}function Ve(a){return String(a).padStart(2,"0")}function de(a,e,o=!1){const t=o||e<.3;a.inert!==t&&(a.inert=t);const n=String(Math.round(1e3*e)/1e3);a.style.opacity!==n&&(a.style.opacity=n,a.style.visibility=e<.002?"hidden":"visible")}function Un(a,e,o){const t=document.createElement("a");t.href=e,t.className="card",t.dataset.slug=a.slug,t.ariaLabel=`查看${a.name} · ${a.title}`,t.draggable=!1,t.innerHTML=`
    <span class="lettering">
      <span class="title"></span>
      <span class="caption"><span></span></span>
    </span>
    <span class="open">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5H6M19 5V18" /></svg>
    </span>
  `,t.querySelector(".title").textContent=a.title;const n=t.querySelector(".caption");n.prepend(a.medium),n.querySelector("span").textContent=a.year;const s={strength:0,x:0,y:0};let c=!1,h=0,r=0;function i(d){return{x:E(d.offsetX/t.offsetWidth),y:E(d.offsetY/t.offsetHeight)}}t.onpointermove=d=>{c=d.pointerType!=="touch";const m=i(d);h=2*m.x-1,r=2*m.y-1},t.onpointerleave=()=>{c=!1},t.onclick=d=>{d.metaKey||d.ctrlKey||d.shiftKey||d.altKey||(d.preventDefault(),o(d.detail?i(d):{x:.5,y:.5}))};function p({dt:d,reduced:m}){return m?(s.strength=s.x=s.y=0,s):(s.strength=pe(s.strength,c?1:0,8,d),s.x=pe(s.x,h*s.strength,10,d),s.y=pe(s.y,r*s.strength,10,d),s)}function u(d,m,x){const{pose:l,distance:v,alpha:f,lettering:g,pass:w}=d,{width:M,height:S,journey:b}=m,{x:C,y:D,yaw:A,pitch:z,roll:F,focal:B}=l;if(t.hidden=f<.001,t.hidden){c=!1;return}const y=Math.min(M*.87,S*.89),R=l.width/y;t.style.width=y+"px",t.style.height=y*l.height/l.width+"px",t.style.transform=`translate(-50%, -50%) translate3d(${C}px, ${D}px, 0) perspective(${B}px)
      rotateZ(${F}deg) rotateY(${A}deg) rotateX(${z}deg) scale(${R})`,t.style.zIndex=x?"20":String(14-Math.round(v*10)),t.style.opacity=String(f),t.style.setProperty("--label",String(g/f));const k=(1-P(v,.49,.92))*(1-P(b.sink,.05,.27));t.style.setProperty("--face",String(k)),t.style.setProperty("--pass",String(1+3*w*w)),t.style.pointerEvents=!b.inProject&&b.sink<.12&&v<1.26?"auto":"none",t.tabIndex=v<.51?0:-1}return{link:t,tilt:p,place:u}}function Fn(a){const e=W("#gallery"),o=W("#index"),t=W("#index ol"),n=W("#pager"),s=W("header"),c=W("#depth"),h=W("#metres"),r=W("#shore"),i=W("#brush"),p=W("#socket"),u=W("#release"),d=W("#again"),m=W("#surface"),x=W("#detail"),l=W("#close"),v=W("#descend"),f=W("#current"),g=W("#next"),w=W("#previous"),M=W("#live"),S=ee.map((y,R)=>{const k=Un(y,a.href(y.slug),V=>a.open(R,V));e.append(k.link);const _=document.createElement("li"),L=document.createElement("button"),H=document.createElement("small");return H.textContent=Ve(R+1),L.append(H,y.title),L.onclick=()=>a.seek(R),_.append(L),t.append(_),{...k,button:L}});W("#total").textContent=Ve(S.length),l.onclick=W("#return").onclick=a.close;let b=-1,C=-1,D=!1,A=!1,z=!1;function F(y,R){D=R;const k=ee[y];document.title=`${k.title} · Showreel`,W("#title").textContent=k.title,W("#meta").textContent=`${k.name}  /  ${k.medium}  /  ${k.year}`,W("#description").textContent=k.description,x.inert=!1,e.inert=!0,l.focus({preventScroll:!0}),C=y}function B(y,R){const{journey:k}=y,{inProject:_,selected:L,phase:H,position:V,last:q,sink:Y,flight:I}=k,J=(1-P(H,0,.26))*(1-P(Y,.01,.33)),$=L>=0?L:Math.min(q,Math.round(V));if(b!==$){b=$;const X=ee[$];Ce.style.setProperty("--accent",X.accent),f.textContent=Ve($+1),S.forEach(({button:he},be)=>he.setAttribute("aria-current",String($===be))),g.ariaLabel=b===q?"前往湖底":"下一件作品",M.textContent=`${X.name}，第 ${b+1} 件，共 ${S.length} 件`}w.disabled=V<.01,de(o,J,_),de(n,J,_),de(v,(1-P(H,0,.26))*(1-P(Y,.71,.84)),_),de(s,(1-P(H,0,.29))*(1-P(I,0,.26)),_),de(c,(1-P(H,0,.23))*(1-P(I,.04,.35))),c.style.setProperty("--shift",V*184%7+"px");const G=`${String(Math.round(Math.min(V,k.floor)*40)).padStart(3,"0")} m`;h.textContent!==G&&(h.textContent=G),e.inert=_||Y>.12,x.style.setProperty("--details",String(P(H,.58,.97))),x.inert=!_||k.closing,!_&&C>=0&&(location.hash.startsWith("#anime/")||(document.title=dt),D&&S[C].link.focus({preventScroll:!0}),C=-1),de(r,P(Y,.83,.94)*(1-P(I,0,.26)));const j=I>.9;k.atFloor&&!k.exposed&&!A?M.textContent="已到湖底。拂去泥沙，将雷姆留下的宝石嵌入石盘，或按向下方向键。":j&&!z&&(M.textContent="已进入番剧星系。向上滚动返回宝石，向下滚动前往游戏。"),A=k.atFloor,z=j,m.hidden=j,p.hidden=!k.nearBed,i.hidden=k.exposed||!k.nearBed,i.style.setProperty("--revealed",String(R));const ne=k.target<k.floor&&!k.nearBed;return u.hidden=!k.exposed||I>.075||ne,d.hidden=!j,S.map(({tilt:X,place:he},be)=>{const tt=vn(y,be,X(y));return he(tt,y,be===L),tt})}return{project:F,update:B}}function Wn(){const a=W("#fullscreen"),e=W("#screen-note");let o=0;if(!document.fullscreenEnabled){a.hidden=!0;return}a.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(t){console.warn("全屏不可用",t),e.textContent=document.fullscreenElement?"请按 Esc 退出全屏":"浏览器暂未允许全屏",e.hidden=!1,window.clearTimeout(o),o=window.setTimeout(()=>{e.hidden=!0},2600)}},document.addEventListener("fullscreenchange",()=>{e.hidden=!0;const t=!!document.fullscreenElement;a.ariaLabel=a.title=t?"退出全屏":"进入全屏",a.querySelector("path").setAttribute("d",t?"M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20":"M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15")})}const Dt="#/work",_n={x:.5,y:.5};function Je(a){return Dt+"/"+a}function En(){const a=location.hash.replace(/\/$/,"");return ee.findIndex(e=>Je(e.slug)===a)}function Vn(a,e,o){history.scrollRestoration="manual";function t(c,h){var i;if(a.inProject||a.sink>.12)return;a.open(c,h),e();const r={anchor:a.position,fromGallery:!0};history.pushState(r,"",Je(ee[c].slug)),o(c,((i=document.activeElement)==null?void 0:i.matches(":focus-visible"))===!0)}function n(){var c;!a.inProject||a.closing||(a.close(),(c=history.state)!=null&&c.fromGallery?history.back():history.replaceState(null,"",Dt))}function s(c){var r;const h=En();if(h>=0){const i=(r=history.state)==null?void 0:r.anchor,p=typeof i=="number"&&Math.abs(i-h)<=1.26?i:h,u=a.inProject&&a.selected!==h;u&&(a.close(),a.update(0,!0)),a.seek(p,!0);const d=c||u;a.open(h,_n,d),o(h,!1)}else a.close();h>=0&&e()}return addEventListener("popstate",()=>s(!1)),s(!0),{open:t,close:n}}function Hn(){const a=new AudioContext,e=a.createGain();e.gain.value=0,e.connect(a.destination);const o=ie(783),t=a.createBuffer(2,a.sampleRate*5,a.sampleRate);for(let x=0;x<t.numberOfChannels;x++){const l=t.getChannelData(x);for(let v=0;v<l.length;v++)l[v]=o()*2-1}const n=a.createBufferSource();n.buffer=t,n.loop=!0;const s=a.createBiquadFilter();s.type="lowpass",s.frequency.value=300;const c=a.createGain();c.gain.value=.21,n.connect(s).connect(c).connect(e),n.start();const h=[55,82.41,110.06,164.81].map((x,l)=>{const v=a.createOscillator();v.frequency.value=x;const f=a.createGain();return f.gain.value=.046/(1+l),v.connect(f).connect(e),v.start(),f});function r(x,l=0,v=.047){const f=a.createOscillator(),g=a.createGain(),w=a.currentTime+l;f.frequency.setValueAtTime(x,w),f.frequency.exponentialRampToValueAtTime(x*1.015,w+.28),g.gain.setValueAtTime(1e-4,w),g.gain.exponentialRampToValueAtTime(v,w+.054),g.gain.exponentialRampToValueAtTime(1e-4,w+2.9),f.connect(g).connect(e),f.start(w),f.stop(w+3)}let i=!1,p=-1,u=0,d=!1;function m(x,l,v){const{position:f,dive:g,flight:w}=x,M=E(Math.abs(u-f)/v/3),S=a.currentTime,b=Math.round(f);if(p!==b){p=b;const A=[329.63,440,493.88,246.94,369.99,554.37];r(A[b%A.length],0,.036),w>.63&&(r(659.25,.21),r(987.77,.51,.019))}const C=w>=Oe;C&&!i&&(r(493.88,0,.085),r(739.99,.096,.068),r(987.77,.23,.057)),i=C,d!==x.inProject&&(d=x.inProject,r(d?164.81:329.63),r(d?220:493.88,.15));const D=Math.sin(g*Math.PI)*.8+M+l*.79;s.frequency.setTargetAtTime(243+720*D+960*l,S,.16),c.gain.setTargetAtTime((.24+.23*D)*(1-.83*w),S,.12),h.forEach((A,z)=>{const F=(.041+.018*Math.sin(S*(.42+z*.13)))/(z+1);A.gain.setTargetAtTime(F*(1.2+g),S,.19)}),u=f}return{audio:a,master:e,update:m}}function jn(){const a=W("#sound"),e=W("#sound-label");let o,t=!1,n=0;async function s(r){o??(o=Hn());const{audio:i,master:p}=o;window.clearTimeout(n),t=r,t?await i.resume():n=window.setTimeout(()=>{t||i.suspend().catch(c)},850),p.gain.setTargetAtTime(t?.72:0,i.currentTime,.13),a.setAttribute("aria-pressed",String(t)),a.ariaLabel=t?"关闭声音":"开启声音",e.textContent=t?"Sound on":"Sound off"}function c(r){t=!1,a.hidden=!0,console.warn("声音不可用",r)}a.hidden=typeof AudioContext>"u",document.addEventListener("visibilitychange",()=>{o&&(t&&!document.hidden?o.audio.resume():o.audio.suspend()).catch(c)});function h(r,i,p){t&&(o==null||o.update(r,i,p))}return{update:h,setEnabled:r=>s(r).catch(c)}}const Ue=4400,Bn=.082,ot=144,at=.37,ce=1/60,qn=.135,Rt=4,In=.26;class $n{constructor(e){U(this,"columns");U(this,"rows");U(this,"heights");U(this,"field");U(this,"grains");U(this,"count",0);U(this,"version",0);U(this,"cleared",0);U(this,"random",ie(42806));U(this,"rest",0);U(this,"accumulator",0);U(this,"previous");U(this,"scaleX",1);U(this,"scaleY",1);this.columns=Math.round(ot*E(e,1,2)),this.rows=Math.round(ot*E(1/e,1,2)),this.heights=new Float32Array(this.columns*this.rows),this.field=new Uint8Array(this.heights.length),this.grains=Array.from({length:Ue},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,mass:0,size:0})),this.resize(e),this.reset()}resize(e){this.scaleX=Math.max(e,1),this.scaleY=Math.max(1/e,1),this.release()}reset(){this.heights.fill(1),this.count=this.rest=this.accumulator=0,this.random=ie(42806),this.release(),this.pack()}release(){this.previous=void 0}pack(){let e=0;for(let o=0;o<this.heights.length;o++){const t=this.heights[o];this.field[o]=Math.round(255*E(t/Rt)),t<=In&&e++}this.cleared=e/this.heights.length,this.version++}deposit(e,o,t){const n=E(e*this.columns-.5,0,this.columns-1),s=E(o*this.rows-.5,0,this.rows-1),c=Math.min(Math.floor(n),this.columns-2),h=Math.min(Math.floor(s),this.rows-2),r=c+h*this.columns,i=n-c,p=s-h;this.heights[r]+=t*(1-i)*(1-p),this.heights[r+1]+=t*i*(1-p),this.heights[r+this.columns]+=t*(1-i)*p,this.heights[r+this.columns+1]+=t*i*p}displace(e,o,t,n,s,c){const{columns:h,rows:r,scaleX:i,scaleY:p,heights:u}=this,d=Math.max(0,Math.floor((e-s/i)*h)),m=Math.max(0,Math.floor((o-s/p)*r)),x=Math.min(h-1,Math.floor((e+s/i)*h)),l=Math.min(r-1,Math.floor((o+s/p)*r)),v=Math.hypot(t,n),f=v>0?t/v:1,g=v>0?n/v:0;for(let w=m;w<=l;w++)for(let M=d;M<=x;M++){const S=M+w*h,b=(M+.5)/h,C=(w+.5)/r,D=(b-e)*i/s,A=(C-o)*p/s,z=D*D+A*A;if(z>=1||u[S]<.003)continue;const F=(1-P(z,.13,1))*c,B=u[S]*E(F*(.86+.28*this.random()));u[S]-=B;const y=D*g-A*f,R=D*f+A*g,k=y+Math.sign(y)*.29+(this.random()-.5)*.27,_=R*.57+.31+this.random()*.14,L=s*(1+this.random()*.42)/Math.max(.05,Math.hypot(k,_)),H=e+(f*_+g*k)*L/i,V=o+(g*_-f*k)*L/p;if(this.count<Ue&&B>.04&&this.random()<.075){const q=this.grains[this.count++];q.x=b,q.y=C,q.z=0,q.vx=(H-b)*(3.8+this.random()*2.4),q.vy=(V-C)*(3.8+this.random()*2.4),q.vz=.33+this.random()*1.34,q.size=.33+this.random()**3,q.mass=B}else this.deposit(H,V,B)}this.rest=26}stroke(e,o=!1){const t=this.previous??e;this.previous=e;const n=(e.x-t.x)*this.scaleX,s=(e.y-t.y)*this.scaleY,c=Math.hypot(n,s);if(!o&&c<1e-5)return;const h=qn*(.92+.18*E(c*15)),r=Math.max(1,Math.ceil(c/(h*.21))),i=o?1.15:1-Math.exp(-5.5*c/(r*h));for(let p=1;p<=r;p++){const u=p/r;this.displace(t.x+(e.x-t.x)*u,t.y+(e.y-t.y)*u,n,s,h,i)}}slide(e,o){const t=this.heights[e]-this.heights[o];if(Math.abs(t)>at){const n=(t-Math.sign(t)*at)*.31;this.heights[e]-=n,this.heights[o]+=n}}step(){const e=Math.exp(-4.9*ce);for(let o=this.count-1;o>=0;o--){const t=this.grains[o];t.vx*=e,t.vy*=e,t.vz-=3.4*ce,t.x+=t.vx*ce,t.y+=t.vy*ce,t.z+=t.vz*ce,t.z<=0&&(this.deposit(t.x,t.y,t.mass),this.grains[o]=this.grains[--this.count],this.grains[this.count]=t,this.rest=Math.max(4,this.rest))}if(this.rest>0){for(let o=0;o<this.rows;o++)for(let t=0;t<this.columns;t++){const n=o*this.columns+t;t+1<this.columns&&this.slide(n,n+1),o+1<this.rows&&this.slide(n,n+this.columns)}this.rest--}}update(e){if(!(!this.rest&&!this.count)){for(this.accumulator+=e;this.accumulator>=ce;)this.step(),this.accumulator-=ce;this.pack()}}}function Yn(a,e,o,t){const n=Math.cos,s=n(-.48*o+5.4*t),c=n(2.56*o+5.4*t),h=n(4.16*o+2.4*t),r=n(-4.16*o+1.35*t),i=-.48*s+2.56*c+4.16*(h-r),p=3*n(1.8*e+3*t)+4.5*n(4.8*e+4.5*t)+1.2*n(-7*e+1.2*t)+2.13*n(-5*e+2.13*t)+5.4*(s+c)+2.4*h+1.35*r,u=n(-.48*t+5.4*e-125.796),d=n(2.56*t+5.4*e+17.692),m=n(4.16*t+2.4*e+150.512),x=n(-4.16*t+1.35*e-222.137),l=-.48*u+2.56*d+4.16*(m-x),v=3*n(1.8*o+3*e-2.82)+4.5*n(4.8*o+4.5*e+74.37)+1.2*n(-7*o+1.2*e-256.72)+2.13*n(-5*o+2.13*e-207.683)+5.4*(u+d)+2.4*m+1.35*x,f=n(-.48*e+5.4*o-707.916),g=n(2.56*e+5.4*o-482.348),w=n(4.16*e+2.4*o+9.872),M=n(-4.16*e+1.35*o-476.747),S=-.48*f+2.56*g+4.16*(w-M),b=3*n(1.8*t+3*o-194.58)+4.5*n(4.8*t+4.5*o-83.13)+1.2*n(-7*t+1.2*o-845.2)+2.13*n(-5*t+2.13*o-762.185)+5.4*(f+g)+2.4*w+1.35*M;return a.set(b-l,p-S,v-i).normalize()}const Fe=12,He=60,Lt=.005*1.73,Nn=Math.fround(Lt),je=.2;class On{constructor(){U(this,"position",new Float32Array(3*Fe));U(this,"next",new Float32Array(3*Fe));U(this,"velocity",new oe);U(this,"color",new oe);U(this,"life",1)}spawn(e,o,t){this.life=1;for(let n=0;n<this.position.length;n+=3)this.position[n]=e,this.position[n+1]=o,this.position[n+2]=t}predict(e,o){const t=this.position,n=this.next,s=e*.1,c=Math.fround(t[0]+this.velocity.x*.1),h=Math.fround(t[1]+this.velocity.y*.1),r=Math.fround(t[2]+this.velocity.z*.1);Yn(o,c*.05+s,h*.05+s,r*.05+s),n[0]=c+o.x*.05,n[1]=h+o.y*.05,n[2]=r+o.z*.05;for(let i=3;i<t.length;i+=3){const p=t[i-3]-t[i],u=t[i-2]-t[i+1],d=t[i-1]-t[i+2];p*p+u*u+d*d>1?(n[i]=t[0],n[i+1]=t[1],n[i+2]=t[2]):(n[i]=t[i]+p*je,n[i+1]=t[i+1]+u*je,n[i+2]=t[i+2]+d*je)}}advance(){const e=this.position;this.position=this.next,this.next=e,this.life=Math.fround(this.life-Nn)}}const me=2*Math.ceil(.9/Lt),Gn=.53,ue=Fe-2,we=40*Math.tan(Math.PI/12),ke=2*(ue+2);class At{constructor(){U(this,"pool",Array.from({length:me},()=>new On));U(this,"count",0);U(this,"flow",new oe);U(this,"tint",new Nt);U(this,"rand",ie(38291));U(this,"anchor");U(this,"previous",-1);U(this,"pending")}spawn(e,o){const t=this.pending;if(!t)return;this.pending=void 0;const n=this.anchor??t,s=(t.x-n.x)*o*we,c=(t.y-n.y)*we,h=Math.hypot(s,c);if(h<Gn&&!t.tap)return;this.anchor=t;const r=.33/Math.max(.8,h),i=.555+.105*Math.sin(e*.83)+.063*Math.sin(e*1.46),p=Math.atan2(c,s);for(let u=-1;u<=1&&this.count<me;u+=2){const d=this.pool[this.count++],m=u*(.07+this.rand()*.17);d.spawn(t.x*o*we-Math.sin(p)*m,t.y*we+Math.cos(p)*m,(this.rand()-.5)*.55),d.velocity.set(s*r-m*.55,c*r+m*.49,0),this.tint.setHSL(i+u*.062,.91,.71+this.rand()*.09),d.color.set(this.tint.r,this.tint.g,this.tint.b)}}read(e){(e.begin||!this.anchor)&&(this.anchor=e),this.pending=e}reset(e){this.count=0,this.anchor=void 0,this.pending=void 0,this.previous=e}update(e,o,t){(this.previous<0||e<this.previous||e-this.previous>.25)&&this.reset(e);let n=0;const s=e*He,c=Math.floor(s+1e-7);for(let h=Math.floor(this.previous*He+1e-7)+1;h<=c;h++){const r=h/He;for(;n<t.length&&t[n].time<=r+1e-7;)this.read(t[n++]);for(let i=this.count-1;i>=0;i--){const p=this.pool[i];p.advance(),p.life<=.1&&(this.pool[i]=this.pool[--this.count],this.pool[this.count]=p)}this.spawn(r,o);for(let i=0;i<this.count;i++)this.pool[i].predict(r,this.flow)}for(;n<t.length;)this.read(t[n++]);return this.previous=e,E(s-c)}}function Xn(){const a=new At,e=new re,o=new ae(new Float32Array(me*ke*3),3),t=new ae(new Float32Array(me*ke*4),4),n=new ae(new Float32Array(me*ke*2),2),s=[];for(let p=0;p<me;p++)for(let u=-1;u<=ue;u++){const d=p*ke+(u+1)*2;n.setXY(d,u,-1),n.setXY(d+1,u,1),u<ue&&s.push(d,d+1,d+2,d+1,d+3,d+2)}e.setIndex(s),e.setAttribute("position",o.setUsage(Ae)),e.setAttribute("uv",n),e.setAttribute("traits",t.setUsage(Ae));const c=new Z({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ze,side:Xe,forceSinglePass:!0,vertexShader:`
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
    `}),h=new se(e,c);h.frustumCulled=!1,h.renderOrder=30;const r=new Float32Array(Fe*3);function i({time:p,width:u,height:d,journey:m,reduced:x},l){const v=u/d,f=(1-P(m.sink,.42,.96))*(1-P(m.phase,0,.27));(x||f===0)&&a.reset(p);const g=a.update(p,v,f&&!x?l:[]);if(h.visible=a.count>0,!h.visible)return;const w=.31*E(770/d,.78,1.42);let M=0;for(let S=0;S<a.count;S++){const b=a.pool[S],C=f*P(b.life,.1,.48);for(let z=0;z<r.length;z++)r[z]=b.position[z]+(b.next[z]-b.position[z])*g;let D=0,A=1;for(let z=-1;z<=ue;z++){const F=3*Math.max(0,z),B=Math.max(0,F-3),y=r[B]-r[F+3],R=r[B+1]-r[F+4],k=Math.hypot(y,R);k>1e-4&&(D=y/k,A=R/k);const _=z<0?w:0,L=w*(1-.5*P(z,0,ue)),H=we*(1-r[F+2]/40);for(let V=-1;V<=1;V+=2){const q=r[F]+_*D-V*L*A,Y=r[F+1]+_*A+V*L*D;o.setXYZ(M,q/(H*v),Y/H,0),t.setXYZW(M,b.color.x,b.color.y,b.color.z,C),M++}}}e.setDrawRange(0,a.count*(ue+1)*6),o.clearUpdateRanges(),t.clearUpdateRanges(),o.addUpdateRange(0,M*o.itemSize),t.addUpdateRange(0,M*t.itemSize),o.needsUpdate=t.needsUpdate=!0}return{mesh:h,update:i}}const Zn=""+new URL("still-BMap-lyZ.webp",import.meta.url).href,Qn=""+new URL("chain-F3H3sVkH.webp",import.meta.url).href,Kn=""+new URL("anchor-wide-BfJCcaCp.webp",import.meta.url).href,Jn=""+new URL("anchor-tall-DIjImngZ.webp",import.meta.url).href,eo=""+new URL("sand-V26dbRaH.webp",import.meta.url).href,to=""+new URL("relic-CmrfESZq.webp",import.meta.url).href,no=""+new URL("tuff-mtpAcWix.webp",import.meta.url).href;async function oo(a,e,o){const t=document.createElement("canvas");t.id=a.id,t.ariaHidden="true",a.replaceWith(t);const n=t.getContext("2d"),s=document.createElement("canvas");s.width=e.columns,s.height=e.rows;const c=s.getContext("2d"),h=c.createImageData(s.width,s.height),r=document.createElement("canvas"),i=r.getContext("2d"),p=new At;async function u(y){const R=new Image;R.src=y;try{await R.decode()}catch(k){console.warn("预览贴图不可用",k)}return R}const d=ee.filter((y,R)=>We(Math.abs(R-o))>0),[m,x]=await Promise.all([Zn,Qn,...d.map(y=>y.cover)].map(u)),l=Ct.querySelectorAll(".card");l.forEach((y,R)=>{y.style.backgroundImage=`url("${ee[R].cover}")`});const v=Ne(Promise.all([eo,to,no,Kn,Jn].map(u)));function f(){const{cells:y,diameter:R}=ft(innerWidth/innerHeight);return{diameter:R,cells:y.map(k=>({cell:k,path:ut(k)}))}}let g=f(),w=-1,M=-1;function S(){const y=Math.min(1.5,devicePixelRatio);t.width=Math.round(innerWidth*y),t.height=Math.round(innerHeight*y),n.setTransform(y,0,0,y,0,0),r.width=innerWidth,r.height=innerHeight,w=-1,g=f()}S();function b(y){if(!y.width){n.fillStyle="#0d243b",n.fillRect(0,0,innerWidth,innerHeight);return}const R=Math.max(innerWidth/y.width,innerHeight/y.height),k=y.width*R,_=y.height*R;n.drawImage(y,(innerWidth-k)/2,(innerHeight-_)/2,k,_)}function C(y,R){const[k,_,L]=v();b(an);const{cells:H,diameter:V}=g,q=P(y,Oe,Ge),Y=q<.6?"#6ee0ff":"#ffcf70";for(const{cell:I,path:J}of H){const $=mt(I,y,R);if(!$.scale||$.z>=ge*.97||!e.cleared&&!y)continue;const G=innerHeight*ge/(ge-$.z),j=G*$.scale,ne=V*j;n.save(),n.translate(innerWidth/2+$.x*G,innerHeight/2-$.y*G),n.rotate($.rz),n.scale(Math.cos($.ry),Math.cos($.rx)),n.beginPath();for(const he of J)n.lineTo((he.x-I.x)*j,(I.y-he.y)*j);n.closePath(),n.save(),n.clip(),n.fillStyle="#453e31",n.fillRect(-j,-j,2*j,2*j),I.outer<V*.5&&_.naturalWidth?n.drawImage(_,-I.x*j-ne/2,I.y*j-ne/2,ne,ne):L.naturalWidth&&n.drawImage(L,-j/2,-j/2,j,j),n.fillStyle="#02122388",n.fillRect(-j,-j,2*j,2*j),n.restore();const X=I.inner<V*.56*q;n.lineWidth=X?2.3:1.2,n.strokeStyle=X?Y:"#b880428c",n.shadowColor=X?Y:"#61331c",n.shadowBlur=X?13:3,n.stroke(),n.restore()}if(!(y>=De)){if(w!==e.version){for(let I=0;I<e.heights.length;I++)h.data[4*I+3]=255*P(e.heights[I],.12,.48);c.putImageData(h,0,0),w=e.version,i.globalCompositeOperation="copy",i.translate(0,innerHeight),i.scale(1,-1),i.drawImage(s,0,0,innerWidth,innerHeight),i.resetTransform(),i.globalCompositeOperation="source-in",k.naturalWidth&&(i.drawImage(k,0,0,innerWidth,innerHeight),i.globalCompositeOperation="source-atop"),i.fillStyle="#030f1cd9",i.fillRect(0,0,innerWidth,innerHeight)}n.save(),n.globalAlpha*=1-P(y,0,De),n.drawImage(r,0,0),n.restore()}}function D(y){const R=P(y.position,0,y.last);R<1&&b(m),R>0&&(n.globalAlpha=R,b(x),n.globalAlpha=1)}const A=.813,z=.105;function F(y){const[R,,,k,_]=v(),L=vt(y),H=Math.cos(L.pitch),V=-Math.sin(L.pitch),q=ge*(L.height*H-L.z*V)/(L.height*V+L.z*H),Y=Math.min(0,.5+q-A),I=(1+Y)*innerHeight;if(I>0){const $=P(y.sink,.03,.418);$<1&&b(x),n.save(),n.globalAlpha=$,n.translate(0,Y*innerHeight),b(innerWidth/innerHeight<.7?_:k),n.restore()}if(!R.naturalWidth)return;const J=I-z*innerHeight;for(let $=Math.max(0,Math.floor(J));$<innerHeight;$+=2){n.globalAlpha=P($,J,I);const G=($/innerHeight-.5)/ge,j=L.height/Math.max(.01,V+H*G),ne=L.z-(H-V*G)*j,X=Math.abs((.5+(ne-Re)/Le)%1);n.drawImage(R,0,X*(R.height-2),R.width,2,0,$,innerWidth,2),n.fillStyle="#030f1cd9",n.fillRect(0,$,innerWidth,2)}n.globalAlpha=1}function B(y,R,k,_){if(y>=.75){t.style.clipPath="";return}const L=R*.89+y*7,H=1.14-1.3*P(y,.06,.75),V=[];for(let q=0;q<=60;q++){const Y=(q/60-.5)*k/_,I=.031*Math.sin(7*Y+L)+.013*Math.sin(22*Y-L);V.push(q/60*100+"% "+(H-I)*100+"%")}t.style.clipPath="polygon("+V.join(",")+",100% 120%,0% 120%)"}return{resize:S,ready(y,R){return y<=R||!!v()},draw(y,R,k,_){const{journey:L,time:H,reduced:V,height:q,width:Y}=y;if(B(L.immersion,H,Y,q),L.sink>=.95?C(L.flight,V):L.sink>0?F(L):(D(L),n.fillStyle=`rgba(4, 12, 25, ${L.dive*.85})`,n.fillRect(0,0,Y,q)),!V&&!L.inProject&&!L.sink){p.update(H,Y/q,_),n.save(),n.fillStyle="#f1fcff",n.shadowColor="#74d9ff",n.shadowBlur=10;const I=q/(80*Math.tan(Math.PI/12));for(let J=0;J<p.count;J++){const{life:$,position:G}=p.pool[J];for(let j=0;j<G.length;j+=3){const ne=Y/2+G[j]*I,X=q/2-G[j+1]*I;n.globalAlpha=E($-j*.028),n.beginPath(),n.arc(ne,X,j?1.2:2.8,0,Math.PI*2),n.fill()}}n.restore()}if(M>=0&&M!==L.selected&&l[M].style.removeProperty("border-radius"),M=L.selected,L.inProject){const I=R[L.selected];l[L.selected].style.borderRadius=(1-I.reveal)*34+"px"}}}}const te=`float hash(vec2 p) {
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
`;function ao(){const a=new Pe(1,1,{depthBuffer:!1});a.texture.wrapS=a.texture.wrapT=Qe;const e=new xt,o={time:{value:0},aspect:{value:1},resolution:{value:new N}},t=new Z({uniforms:o,transparent:!0,blending:Ze,side:Xe,depthTest:!1,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
    `}),n=new se(new Te(1,1,192,144),t);n.frustumCulled=!1;function s(c,h,r){const i=Math.round(Math.min(570,900/r)),p=Math.round(i*r);a.setSize(p,i),o.resolution.value.set(p,i),o.aspect.value=r,o.time.value=h,c.setRenderTarget(a),c.render(n,e)}return{draw:s,map:a.texture}}const so=`uniform float time, flight, powered, diameter;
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
`;function io(a){const e=ie(Math.floor(a.seed*1e6)),o=.074+e()*.036,t=ut(a).map(p=>{const u=p.x-a.x,d=p.y-a.y,m=Math.hypot(u,d),x=.002+e()**3*.005,l=.0012+e()*.0017;function v(f,g){const w=1-f/m;return{x:u*w,y:d*w,z:g,inset:f}}return[v(l+x+.004,(e()-.5)*.0019),v(l+x*.6,-x),v(l,-.011-e()*.006),v(l+e()*.003,-o+x),v(l+x,-o)]}),n={x:0,y:0,z:0,inset:(a.outer-a.inner)*.5},s={...n,z:-o},c=[],h=[];function r(p,u,d){for(const m of[p,u,d])c.push(m.x,m.y,m.z),h.push(a.x+m.x,a.y+m.y,a.seed,m.inset)}for(let p=0;p<t.length;p++){const u=t[p],d=t[(p+1)%t.length];r(n,u[0],d[0]),r(s,d[4],u[4]);for(let m=0;m<u.length-1;m++)r(u[m],u[m+1],d[m+1]),r(u[m],d[m+1],d[m])}const i=new re;return i.setAttribute("position",new $e(c,3)),i.setAttribute("masonry",new $e(h,4)),i.computeVertexNormals(),i}function st(a,e){const{cells:o,diameter:t}=ft(e),n=new wt,s=new N,c={time:{value:0},diameter:{value:t},flight:{value:0},powered:{value:0},pointer:{value:s},grain:{value:a.grit},rock:{value:a.rock},relic:{value:a.relic}},h=new Z({uniforms:c,vertexShader:`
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
    `,fragmentShader:te+so}),r=o.map(io),i=r.reduce((l,v)=>l+v.getAttribute("position").count,0),p=new Ot(o.length,i,0,h);p.frustumCulled=p.perObjectFrustumCulled=p.sortObjects=!1,p.name="Sunken calendar",p.position.z=-.014;for(const l of r)p.addInstance(p.addGeometry(l)),l.dispose();let u=-1,d=!1;function m(l,v,f,g){c.time.value=l,c.flight.value=v,c.powered.value=P(v,Oe,Ge),s.set(f.x*e,f.y).multiplyScalar(.5),!(v===u&&g===d)&&(u=v,d=g,o.forEach((w,M)=>{const S=mt(w,v,g);p.setVisibleAt(M,S.scale>0),S.scale&&(n.position.set(S.x,S.y,S.z),n.rotation.set(S.rx,S.ry,S.rz),n.scale.setScalar(S.scale),n.updateMatrix(),p.setMatrixAt(M,n.matrix))}))}function x(){p.dispose(),h.dispose()}return{mesh:p,update:m,dispose:x}}const xe=new oe;function K(a,e,o,t,n,s){const c=2*Math.PI*n/4,h=Math.max(s-2*n,0),r=Math.PI/4;xe.copy(e),xe[t]=0,xe.normalize();const i=.5*c/(c+h),p=1-xe.angleTo(a)/r;return Math.sign(xe[o])===1?p*i:h/(c+h)+i+i*(1-p)}class et extends Gt{constructor(e=1,o=1,t=1,n=2,s=.1){const c=n*2+1;if(s=Math.min(e/2,o/2,t/2,s),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:e,height:o,depth:t,segments:n,radius:s},c===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const r=new oe,i=new oe,p=new oe(e,o,t).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,x=u.length/6,l=new oe,v=.5/c;for(let f=0,g=0;f<u.length;f+=3,g+=2)switch(r.fromArray(u,f),i.copy(r),i.x-=Math.sign(i.x)*v,i.y-=Math.sign(i.y)*v,i.z-=Math.sign(i.z)*v,i.normalize(),u[f+0]=p.x*Math.sign(r.x)+i.x*s,u[f+1]=p.y*Math.sign(r.y)+i.y*s,u[f+2]=p.z*Math.sign(r.z)+i.z*s,d[f+0]=i.x,d[f+1]=i.y,d[f+2]=i.z,Math.floor(f/x)){case 0:l.set(1,0,0),m[g+0]=K(l,i,"z","y",s,t),m[g+1]=1-K(l,i,"y","z",s,o);break;case 1:l.set(-1,0,0),m[g+0]=1-K(l,i,"z","y",s,t),m[g+1]=1-K(l,i,"y","z",s,o);break;case 2:l.set(0,1,0),m[g+0]=1-K(l,i,"x","z",s,e),m[g+1]=K(l,i,"z","x",s,t);break;case 3:l.set(0,-1,0),m[g+0]=1-K(l,i,"x","z",s,e),m[g+1]=1-K(l,i,"z","x",s,t);break;case 4:l.set(0,0,1),m[g+0]=1-K(l,i,"x","y",s,e),m[g+1]=1-K(l,i,"y","x",s,o);break;case 5:l.set(0,0,-1),m[g+0]=K(l,i,"x","y",s,e),m[g+1]=1-K(l,i,"y","x",s,o);break}}static fromJSON(e){return new et(e.width,e.height,e.depth,e.segments,e.radius)}}function ro(a){const e=ie(15238),o=Re/Le,t=new yt,n={value:0},s=new Z({uniforms:{rock:{value:a.rock},carving:{value:a.relic},time:n},vertexShader:`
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
    `,fragmentShader:te+`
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
    `}),c=new Ye(new et(1,1,1,2,.084),s,82),h=new Ye(new Xt(.58,1),s,180);c.count=h.count=0,t.add(c,h);const r=new wt,i=384,p=256,u=new Uint8Array(i*p),d=new bt(u,i,p,kt);d.minFilter=d.magFilter=Ke;function m(l,v,f){const g=i*(l/6+.5),w=p*(v/4),M=f*i/6,S=Math.max(0,Math.floor(g-M)),b=Math.max(0,Math.floor(w-M));for(let C=b;C<Math.min(p,w+M);C++)for(let D=S;D<Math.min(i,g+M);D++){const A=Math.hypot(C-w,D-g)/M,z=C*i+D;u[z]=Math.max(u[z],245*E(1.32-1.32*A))}}function x(l,v,f,g,w){r.position.set(v,f,g),r.rotation.set((e()-.5)*.19,(e()-.5)*.21,w,"ZYX"),r.updateMatrix(),l.setMatrixAt(l.count++,r.matrix),g<.35&&m(v+.026,f-.028,Math.max(r.scale.x,r.scale.y)*1.24)}for(let l=0;l<16;l++){const v=2*Math.PI*l/16,f=.431+e()*.026;r.scale.set(.273,.169,.14+e()*.067),x(c,f*Math.cos(v),o+f*Math.sin(v),e()*.066,v)}for(const[l,v,f]of[[-1.12,1.73,4],[1.24,1.56,3],[-1.9,2.63,3],[1.83,2.48,5]]){const g=e()*.5;for(let w=0;w<f;w++){const M=w===0?.47:.316;r.scale.set(M,M,.244),x(c,l+.012*w,v,.04+w*.234,g+e()*.06)}r.scale.set(.267,.292,.17),x(h,l+.042,v,.234*f-.05,g)}for(let l=0;l<32;l++){const f=(l%2?-1:1)*(.66+e()*1.42),g=.91+e()*1.73;r.scale.set(.15+e()*.34,.142+e()*.062,.15+e()*.23),x(c,f,g,e()*.081-.023,e()*6.28)}for(let l=0;l<160;l++){const v=.024+.164*e()**2,f=(e()-.5)*3.38,g=.638+v+e()*1.53;r.scale.set(v,v*(.49+e()),v*(.44+e()*.5)),x(h,f,g,.008,e()*6.28)}return d.needsUpdate=!0,{group:t,clock:n,occlusion:d}}const co=`
  varying vec4 tint;
  void main() {
    vec2 d = gl_PointCoord - .5;
    float r = dot(d, d);
    float falloff = 1. - smoothstep(.045, .25, r);
    gl_FragColor = vec4(tint.rgb, tint.a * falloff);
  }
`;function Be(a,e,o=new re,t=co){const n=new Mt(o,new Z({uniforms:a,vertexShader:e,fragmentShader:t,depthWrite:!1,depthTest:!1,transparent:!0}));return n.frustumCulled=!1,n.renderOrder=12,n}function lo(a,e){const o=Be(e,`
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
  `),t=new ae(new Float32Array(Ue*3),3),n=new ae(new Float32Array(Ue*2),2);o.geometry.setAttribute("position",t.setUsage(Ae)),o.geometry.setAttribute("sediment",n.setUsage(Ae));const s=Be(e,`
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
  `,o.geometry,te+`
    varying vec4 fog;
    varying vec2 drift;
    void main() {
      vec2 d = gl_PointCoord - .5;
      float body = 1. - smoothstep(.0, .235, dot(d, d));
      float eddy = noise(d * 4.3 + drift) + .39 * noise(d * 11. - drift);
      gl_FragColor = vec4(fog.rgb, fog.a * body * eddy);
    }
  `);s.renderOrder=11;const c=ie(1816),h=new ae(Float32Array.from({length:14500*3},c),3),r=Be(e,`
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
  `);r.geometry.setAttribute("position",h);function i(p,u){if(r.visible=!u&&p>0&&p<1,s.visible=o.visible=!u&&p<1&&a.count>0,!!o.visible){for(let d=0;d<a.count;d++){const m=a.grains[d];t.setXYZ(d,m.x,m.y,m.z),n.setXY(d,m.size,m.mass)}o.geometry.setDrawRange(0,a.count),t.needsUpdate=n.needsUpdate=!0}}return{grains:o,spray:r,plume:s,update:i}}const po=`varying vec2 uv0;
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
`,ho=`varying vec2 ground;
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
`;function Tt(a,e){return a>e-2.7}function fo(a,e){const o=new yt;o.name="Lake bed",o.rotation.x=-Math.PI/2,o.scale.setScalar(Le);const t=new bt(e.field,e.columns,e.rows,kt);t.minFilter=t.magFilter=Ke;const n=ao(),s=ro(a),c={shadows:{value:s.occlusion},rays:{value:n.map},mass:{value:t},packedHeight:{value:Rt},texel:{value:new N(1/e.columns,1/e.rows)},grain:{value:a.grit},sand:{value:a.sediment},galaxy:{value:a.space},pixels:{value:1},viewport:{value:new N},time:{value:0},aspect:{value:1},foot:{value:Re/Le},tip:{value:new N},pointer:{value:new N},presence:{value:0},wash:{value:0},washEnd:{value:De},flight:{value:0}},h=new se(new Te(12,4),new Z({uniforms:c,vertexShader:`
      varying vec2 ground;
      void main() {
        ground = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:te+ho}));h.position.z=-.28;const r=new se(new Te(16,16,256,256),new Z({uniforms:c,transparent:!0,depthWrite:!0,vertexShader:`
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
    `,fragmentShader:te+po}));r.name="Silt",r.renderOrder=-5;const i=lo(e,c);let p=innerWidth/innerHeight,u=st(a,p);o.add(h,u.mesh,r,s.group,i.plume,i.grains,i.spray);let d=-1;function m(x,l,v,f,g){const{time:w,height:M,width:S,journey:b,reduced:C}=l,D=S/M;if(o.position.set(0,g,Re),o.visible=Tt(b.position,b.last),!o.visible)return;p!==D&&(p=D,o.remove(u.mesh),u.dispose(),u=st(a,D),o.add(u.mesh)),d!==e.version&&(d=e.version,t.needsUpdate=!0);const A=E(b.flight/De);s.group.visible=b.sink<.89,s.clock.value=w,c.time.value=w,c.aspect.value=D,c.flight.value=b.flight,c.tip.value.set(.5+.5*v.tip.x,.5+.5*v.tip.y),c.pointer.value.copy(l.pointer),c.presence.value=v.presence*P(b.sink,.83,.99),c.viewport.value.copy(f),c.pixels.value=E(f.y/900,.67,2.5),c.wash.value=A,r.visible=A<1,r.visible&&n.draw(x,w,D),i.update(A,C||b.sink<.92),h.visible=u.mesh.visible=b.sink>.48&&(e.cleared>0||b.flight>0),u.mesh.visible&&u.update(w,b.flight,l.pointer,C)}return{floor:o,update:m}}const uo=new URL("anchor-zGZ15-f-.bin",import.meta.url).href,mo=new URL("jellyfish-8pmxyFwy.bin",import.meta.url).href,vo=""+new URL("flora-URO89E2r.bin",import.meta.url).href,go=Q()?new URL("flora-lite-DTdIzwG4.bin",import.meta.url).href:vo,xo=""+new URL("matcap-BgZwIt9D.jpg",import.meta.url).href,wo=Q()?new URL("matcap-lite-Bsr9WsDK.webp",import.meta.url).href:xo,yo=""+new URL("glass-normal-CjfesBV1.png",import.meta.url).href,bo=Q()?new URL("glass-normal-lite-Dtudtvuf.webp",import.meta.url).href:yo,ko=""+new URL("grain-normal-DNEYELB7.webp",import.meta.url).href,Mo=Q()?new URL("grain-normal-lite-CXvZYnxd.webp",import.meta.url).href:ko,zo=""+new URL("sand-V26dbRaH.webp",import.meta.url).href,So=Q()?new URL("sand-lite-CfxEbIx-.webp",import.meta.url).href:zo,Po=""+new URL("relic-CmrfESZq.webp",import.meta.url).href,Co=Q()?new URL("relic-lite-BWQj-46R.webp",import.meta.url).href:Po,Do=""+new URL("tuff-mtpAcWix.webp",import.meta.url).href,Ro=Q()?new URL("tuff-lite-HubrzzhP.webp",import.meta.url).href:Do;async function Lo(a){const{scene:e}=await gt(a),o=e.children[0];if(!(o instanceof se)||!(o.geometry instanceof re))throw new Error("模型缺少网格");return o.geometry}async function Ao(){const a=await fetch(go);if(!a.ok)throw new Error("无法加载花朵点云");const e=await a.arrayBuffer(),o=new Uint8Array(e),t=new Int16Array(e),n=10,s=o.length/n;if(!Number.isInteger(s))throw new Error("花朵点云数据不完整");const c=new Float32Array(s*3),h=new Uint8Array(s*4);for(let i=0;i<s;i++){const p=i*n;for(let u=0;u<3;u++)c[i*3+u]=t[p/2+u]/512;h.set(o.subarray(p+6,p+n),i*4)}const r=new re;return r.setAttribute("position",new ae(c,3)),r.setAttribute("tint",new ae(h,4,!0)),r}async function To(a){const e=new zt,o=new Zt,t=ee.map(()=>new Qt);async function n(f){const g=t[f];return g.image=await o.loadAsync(ee[f].cover),g.needsUpdate=!0,g}const s=ee.map((f,g)=>g),c=s.filter(f=>We(Math.abs(f-a))>0),[h,r,i,p,u]=await Promise.all([gt(uo),Lo(mo),Ao(),Promise.all(c.map(n)),Promise.all([wo,bo,Mo,Ro,rn].map(f=>e.loadAsync(f)))]),[d,m,x,l,v]=u;for(const f of[x,m])f.wrapS=f.wrapT=Kt;return l.wrapS=l.wrapT=Qe,{anchor:h.scene,bell:r,flora:i,covers:t,first:p,metal:d,normal:m,grit:x,rock:l,skyline:v,remaining:()=>Promise.all(s.filter(f=>!c.includes(f)).map(n))}}async function Uo(){const a=new zt,[e,o]=await Promise.all([a.loadAsync(So),a.loadAsync(Co)]);return e.wrapS=e.wrapT=Qe,{sediment:e,space:sn,relic:o}}const Ut=new re;Ut.setAttribute("position",new $e([-1,-1,0,3,-1,0,-1,3,0],3));function ye(a,e,o=!1){const t=new Z({uniforms:a,vertexShader:`
      varying vec2 uv0;
      void main() {
        uv0 = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position, 1.);
      }
    `,fragmentShader:e,transparent:o,depthTest:!1,depthWrite:!1}),n=new se(Ut,t);return n.frustumCulled=!1,n.renderOrder=o?10:-10,n}const Fo=`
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
`,Wo=`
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
`,_o=`varying vec2 uv0;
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
`;function Eo(a,e){const o=new St,t={water:{value:e},grit:{value:a.grit},film:{value:a.covers[0]},origin:{value:new N},pointer:{value:new N},time:{value:0},phase:{value:0},aspect:{value:1}},n=Xn();o.add(ye(t,te+_o),n.mesh);const s=new Te(1,1,80,48),c=new N,h=new N,r=new Pt,i=new en(0,0,0,"ZYX"),p=Math.PI/180,u=a.covers.map(m=>{const x={behind:{value:e},film:{value:m},grain:t.grit,time:t.time,viewport:{value:c},resolution:{value:h},frame:{value:new N},center:{value:new N},orientation:{value:new Jt},anchor:{value:new N},crop:{value:new N},hover:{value:new N},aspect:{value:1},focalLength:{value:1},opacity:{value:1},progress:{value:0},strength:{value:0},shine:{value:0},focus:{value:0}},l=new se(s,new Z({uniforms:x,vertexShader:Fo,fragmentShader:te+Wo,transparent:!0,depthTest:!1,depthWrite:!1,side:Xe,forceSinglePass:!0}));return l.frustumCulled=!1,o.add(l),{mesh:l,uniforms:x}});function d(m,x,l,v){const{width:f,height:g,time:w,journey:M,pointer:S}=m,{origin:b,selected:C,dive:D}=M;if(h.copy(v),c.set(f,g),t.time.value=w,t.pointer.value.set(S.x,S.y),t.phase.value=D,t.aspect.value=f/g,M.inProject){const A=x[C].pose;t.film.value=a.covers[C],t.origin.value.set(E(.5+(A.x+(b.x-.5)*A.width*.7)/f),E(.5-(A.y+(b.y-.5)*A.height*.7)/g))}u.forEach(({mesh:A,uniforms:z},F)=>{const{pose:B,hover:y,alpha:R,bend:k,reveal:_,distance:L}=x[F];if(A.visible=R>.001,!A.visible)return;A.renderOrder=C===F?15:10-L,z.center.value.set(B.x,B.y),z.frame.value.set(B.width,B.height),i.set(B.pitch*p,B.yaw*p,B.roll*p),z.orientation.value.setFromMatrix4(r.makeRotationFromEuler(i)),z.focalLength.value=B.focal,z.hover.value.set(y.x,-y.y),z.aspect.value=B.width/B.height;const H=z.film.value.image,V=z.aspect.value*H.height/H.width;z.crop.value.set(Math.min(1,V),Math.min(1,1/V)),z.anchor.value.set(.5+(b.x-.5)*.64,.5-(b.y-.5)*.64),z.opacity.value=R,z.progress.value=_,z.strength.value=k,z.shine.value=y.strength,z.focus.value=1-P(L,.1,1.1)}),n.update(m,l)}return{scene:o,update:d}}const Vo=`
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
`,Ho=`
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
`,it=`varying vec3 nWorld, point, surface, localNormal;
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
`,qe={y:5.91,radius:.704,stock:.214},rt={half:2.045,stock:.42},Ft=2*(rt.half-rt.stock),jo=qe.y+qe.radius-qe.stock+Ft/2,ct=10,lt=`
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
`;function Ie(a,e){const o=a.getObjectByName(e);if(!(o instanceof se)||!(o.geometry instanceof re))throw new Error("船锚模型缺少部件 "+e);return o}function Bo(a){const e=a.anchor;e.rotation.set(...Se.rotation);const o={value:0},t={time:o,grit:{value:a.grit},rock:{value:a.rock}},n=new Z({uniforms:t,vertexShader:lt,fragmentShader:te+it});Ie(e,"Iron").material=n,Ie(e,"Scale").material=new Z({uniforms:t,defines:{ENCRUSTED:1},vertexShader:lt,fragmentShader:te+it});const s=Ie(e,"Cable");s.removeFromParent();const c=new Ye(s.geometry,n,ct);c.name="Wrought iron chain",c.frustumCulled=!1,e.add(c);const h=new Pt;function r(i,p){const{journey:u,pointer:d}=i,m=i.time*.33;if(o.value=i.time,e.visible=u.sink<.88,!!e.visible){e.position.y=p+Se.offset;for(let x=0;x<ct;x++){const l=P(x,0,6),v=m-.24*x+.64*u.position,f=l*(-1.32+.56*Math.sin(v)+.28*d.x),g=l*(.58*Math.cos(v*.83)+.13*d.y),M=(x%2?-1:1)*Math.PI/4-Se.rotation[1]+.085*Math.sin(v-.41)*l;h.makeRotationY(M),h.setPosition(f,jo+x*Ft,g),c.setMatrixAt(x,h)}c.instanceMatrix.needsUpdate=!0}}return{group:e,update:r}}const qo=`varying vec2 uv0;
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
`,Io=`attribute vec4 tint;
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
`,$o=`uniform float time, travel, pixels, aspect, sink;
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
`,pt=[{x:-.745,y:1.38,z:.55,size:1.32,phase:.1,tint:[.36,.86,1]},{x:.73,y:2.05,z:-1.2,size:.91,phase:3.1,tint:[.56,.73,1]},{x:-.54,y:-4.25,z:-2.7,size:.98,phase:5.3,tint:[.86,.57,1]},{x:.73,y:-3.5,z:.12,size:1.2,phase:1.7,tint:[.4,.83,1]},{x:-.83,y:5.57,z:-3.2,size:.66,phase:2.3,tint:[.68,.76,1]},{x:.55,y:6.3,z:-2.5,size:.65,phase:1.14,tint:[.68,.8,1]}];function Yo(a,e){const o=new oe,t={value:0},n=pt.map(s=>{const c=new Z({vertexShader:Vo,fragmentShader:Ho,transparent:!0,depthWrite:!1,uniforms:{uMatcap:{value:e.metal},uNormalMap:{value:e.normal},uPhase:{value:s.phase},uTime:t,uTint:{value:new oe().fromArray(s.tint)},uPointer:{value:o},uOpacity:{value:1}}}),h=new se(e.bell,c);return h.frustumCulled=!1,h.renderOrder=5,a.add(h),h});return(s,c,h)=>{const{journey:r,width:i,height:p,time:u}=s,d=i/p,m=Math.min(r.position,r.last)*jt,x=m*.98;t.value=u,o.set(c.x,c.y,h),n.forEach((l,v)=>{const f=pt[v],g=u*2.58+f.phase,w=u*.26+x*.24+f.phase,M=on.euclideanModulo(f.y+x+u*.122+5.3,14.8)-5.3,S=1-f.z/10,b=Math.sin(w)*.047+Math.cos(w*.54)*.039,C=(f.x+b)*4.41*d,D=M-.091*Math.cos(g)+Math.sin(w)*.17+.53*P(d,1.14,.49);l.position.set(C*S,D*S-m,f.z+Math.sin(w*.87)*.27),l.rotation.set(.14*Math.sin(w)-.04,w*.75,-.12*Math.cos(w)),l.scale.setScalar(f.size*E(.59+d*.285,.65,1)),l.material.uniforms.uOpacity.value=P(D,-5.1,-3.85)*P(D,8.25,6.4)*(1-P(r.sink,.3,.73)),l.visible=l.material.uniforms.uOpacity.value>.001})}}function No(){const a=ie(1081),e=Float32Array.from({length:1700*3},a),o=new re;return o.setAttribute("position",new ae(e,3)),o}function Oo(a){const e=new St,o=new tn(Ht,1,.08,95),t={time:{value:0},travel:{value:0},sink:{value:0},aspect:{value:1},pixels:{value:1},pointer:{value:new N},wake:{value:new nn},flowerScale:{value:Math.sqrt(65536/a.flora.getAttribute("position").count)},grit:{value:a.grit},skyline:{value:a.skyline},immersion:{value:0}};function n(p,u){const d=new Z({uniforms:t,vertexShader:u,fragmentShader:`
        varying vec4 pearl;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float r2 = dot(p, p);
          float ring = smoothstep(.55, .79, r2) * .13;
          float light = exp(-5.4 * r2) + .23 + ring;
          gl_FragColor = vec4(pearl.rgb * light, pearl.a * (1. - smoothstep(.57, 1., r2)));
        }
      `,transparent:!0,blending:Ze,depthWrite:!1}),m=new Mt(p,d);return m.frustumCulled=!1,e.add(m),m}const s=n(a.flora,Io);s.renderOrder=-2,s.scale.set(.92,.94,.78);const c=n(No(),$o);c.renderOrder=8;const h=Bo(a),r=Yo(e,a);e.add(ye(t,te+qo),h.group);function i(p,u,d,m,x){const{time:l,journey:v,width:f,height:g,pointer:w}=p,{position:M,last:S,sink:b}=v,C=vt(v),D=1-P(v.immersion,.03,1);o.position.set(C.x,C.y+D*6.3,C.z+D*1.7),o.rotation.set(C.pitch-D*.22,C.yaw,C.roll,"YXZ");const A=Bt(f/g,C.anchor);(o.aspect!==f/g||o.zoom!==A)&&(o.zoom=A,o.aspect=f/g,o.updateProjectionMatrix()),t.time.value=l,t.travel.value=M-3*D,t.immersion.value=v.immersion,t.sink.value=b,t.aspect.value=o.aspect,t.pixels.value=E(x/985,.64,2),t.pointer.value.set(w.x,w.y),t.wake.value.set(u.x,u.y,d,m);const z=M/Math.max(1,S);return s.rotation.y=Math.sin(z*5.8+.45)*.47+w.x*.12,s.position.set(.4-w.x*.47,C.columnY-12+z*24-w.y*.23,-4.4),s.visible=b<.8,c.visible=b<1,h.update(p,C.floorY),r(p,u,d),C}return{scene:e,camera:o,update:i}}const Go=`varying vec2 uv0;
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
`;async function Xo(a,e,o){const t=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!1,powerPreference:"high-performance"});if(!t)throw new Error("WebGL 2 不可用");const n=await To(o),s=new Yt({canvas:a,context:t,alpha:!0,premultipliedAlpha:!1}),c=Ne(n.remaining().then(F=>(_e(s,F),!0))),h=new xt,r=new N,i=Oo(n),p=new Pe(1,1),u=new Pe(1,1,{depthBuffer:!1}),d=Eo(n,p.texture);let m;const x=Ne(Uo().then(F=>(m=fo({...n,...F},e),i.scene.add(m.floor),_e(s,[F.sediment,F.relic]),!0))),l=new Pe(1,1,{depthBuffer:!1,minFilter:Ke}),v=l.clone(),f={source:{value:u.texture},glow:{value:v.texture},sink:{value:0},immersion:{value:1},depth:{value:0},clock:{value:0},aspect:{value:1},speed:{value:0},px:{value:new N}},g=ye(f,te+Go),w=f.source,M=ye({source:w,px:f.px},`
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
  `),S=ye({source:{value:l.texture},px:f.px},`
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
  `);let b=1,C=0,D=0;function A(){const F=Math.min(devicePixelRatio,2,Math.sqrt(28e5/(innerWidth*innerHeight)));s.setPixelRatio(F*b),s.setSize(innerWidth,innerHeight,!1),s.getDrawingBufferSize(r),p.setSize(r.x,r.y),u.setSize(r.x,r.y),l.setSize(Math.ceil(r.x/4),Math.ceil(r.y/4)),v.setSize(l.width,l.height),f.px.value.set(1/r.x,1/r.y)}function z(F,B,y,R){const{journey:k,dt:_,reduced:L}=F;D=Math.max(0,D+(_>.046?1:-.3)),D>38&&b>.68&&(b*=.86,D=0,A()),f.sink.value=k.sink,f.immersion.value=k.immersion,f.depth.value=k.position,f.clock.value=F.time,f.aspect.value=F.width/F.height,f.speed.value=L?0:E((k.position-C)/(_*3),-1,1),C=k.position;const H=i.update(F,y.tip,y.presence,y.speed,r.y);m==null||m.update(s,F,y,r,H.floorY),s.setRenderTarget(p),s.render(i.scene,i.camera),k.sink<.96?(d.update(F,B,R,r),s.setRenderTarget(u),s.render(d.scene,h),w.value=u.texture):w.value=p.texture,s.setRenderTarget(l),s.render(M,h),s.setRenderTarget(v),s.render(S,h),s.setRenderTarget(null),s.render(g,h)}return s.setRenderTarget(p),s.compile(i.scene,i.camera),s.compile(d.scene,h),s.compile(M,h),s.compile(S,h),s.setRenderTarget(null),s.compile(g,h),A(),_e(s,[n.skyline,n.grit,n.metal,n.normal,...n.first,n.rock]),{draw:z,resize:A,ready(F,B){const y=E(F,0,B);return n.covers.some((k,_)=>!k.image&&We(Math.abs(_-y))>0)&&!c()?!1:!Tt(F,B)||!!x()}}}class Zo{constructor(){U(this,"tip",{x:0,y:0});U(this,"camera",{x:0,y:0});U(this,"active",!1);U(this,"samples",[]);U(this,"presence",0);U(this,"speed",0)}track(e){var t;if(!e.isPrimary)return;const o=(t=e.getCoalescedEvents)==null?void 0:t.call(e);for(const n of o!=null&&o.length?o:[e]){const s=2*n.clientX/innerWidth-1,c=1-2*n.clientY/innerHeight,h=Math.hypot((s-this.tip.x)*innerWidth,(c-this.tip.y)*innerHeight);this.active&&(this.speed=Math.max(this.speed,E(h/60))),this.tip.x=s,this.tip.y=c,this.samples.push({x:s,y:c,begin:!this.active,tap:e.type==="pointerdown",time:n.timeStamp}),this.active=!0}}release(){this.active=!1}update(e,o,t,n){const s=this.active&&!n?1:0;this.camera.x=n?0:pe(this.camera.x,this.tip.x*s,5.4,t),this.camera.y=n?0:pe(this.camera.y,this.tip.y*s,5.4,t),this.presence=n?0:pe(this.presence,s,17,t),this.speed*=Math.exp(-t*6.8);const c=this.samples;this.samples=[];for(const h of c)h.time=o-E((e-h.time)/1e3,0,t);return c}}const T=new mn(ee.length),Qo=O.floor-.26,Me=T.last+(T.floor-T.last)*Se.sink,ve=(Qo-O.works)/T.floor;function le(a){ze(a===T.floor?O.floor:O.works+a*ve)}function ht(a){return T.inProject?T.position:(a-O.works)/ve}async function ra(a=O.works){const e=new $n(innerWidth/innerHeight),o=new Zo,t=Fn({href:Je,seek:le,open:(l,v)=>n.open(l,v),close:()=>n.close()}),n=Vn(T,()=>le(T.position),t.project),s=jn();Wn();const c=W("#world"),h=E(ht(a),0,T.last),r=await Xo(c,e,h).catch(l=>(console.warn("使用平面预览",l),Ce.classList.add("flat"),oo(c,e,h)));let i=-1,p=!1,u=0;const d=W("#stage");function m(l){T.inProject?n.close():T.atFloor||T.flight>0?ze(l>0?O.stars:O.works+Me*ve):T.position>=T.last-.01&&(l>0?T.position<Me-.01:T.position>Me+.01)?le(Me):T.position<.1&&l<0?ze(O.dive):(T.step(l),le(T.target))}W("#home").onclick=W("#again").onclick=()=>{e.reset(),p=!1,le(0)},W("#surface").onclick=()=>le(T.last),W("#brush").onclick=()=>{T.atFloor||le(T.floor),i=0};const x=W("#socket");return x.onclick=W("#release").onclick=()=>ze(O.stars),W("#next").onclick=W("#descend").onclick=()=>m(1),W("#previous").onclick=()=>m(-1),d.onpointermove=d.onpointerdown=l=>{if(o.track(l),l.target instanceof Element&&l.target.closest("button")){e.release();return}T.nearBed&&i<0&&(e.stroke({x:l.clientX/innerWidth,y:1-l.clientY/innerHeight},l.type==="pointerdown"),u=1)},d.onpointerleave=d.onpointercancel=d.onpointerup=()=>{o.release(),e.release()},d.addEventListener("wheel",l=>{T.inProject&&!l.ctrlKey&&(l.preventDefault(),n.close())},{passive:!1}),window.addEventListener("keydown",l=>{!Ee.inert&&l.key==="Escape"&&n.close()}),Ce.classList.add("ready"),{step:m,sound:s.setEnabled,ready(l){return r.ready(ht(l),T.last)},draw({x:l,destination:v,time:f,dt:g,reduced:w,resized:M}){M&&(e.resize(innerWidth/innerHeight),r.resize()),T.immersion=qt(l,It.works[0],O.works);const S=$t(l);T.exposed=p||S>0;const b=Math.min(T.floor,(l-O.works)/ve)+(T.end-T.floor)*S,C=O.works+T.position*ve;if(T.inProject&&Math.abs(v-C)>.12*ve&&n.close(),T.seek(b,!0),T.update(g,w),Ee.toggleAttribute("data-reading",T.inProject),T.nearBed){const F=Et(l,innerWidth/innerHeight,0,0,0,!0);x.style.left=F.u*100+"%",x.style.top=F.v*100+"%"}if(i>=0&&T.atFloor){i=w?1:Math.min(1,i+g*1.15);const F=.09+.82*P(i,0,1);w&&e.stroke({x:.09,y:.55}),e.stroke({x:F,y:.55+Math.sin(F*Math.PI*2)*.1}),u=1}(i===1||!T.nearBed&&v!==O.floor)&&(i=-1,e.release()),e.update(g);const D=E(e.cleared/(Bn*E(innerWidth/innerHeight*1.4,.62,1)));D>=1&&(p=!0,T.exposed=!0),(T.flight>=Ge||T.sink<.7)&&(p||e.cleared>0)&&(e.reset(),p=!1),u*=Math.exp(-g*5),s.update(T,u,g);const A=o.update(performance.now(),f,g,w),z={width:innerWidth,height:innerHeight,dt:g,time:f,reduced:w,pointer:o.camera,journey:T};Ce.style.setProperty("--interface",String(P(l,26.62,O.works))),r.draw(z,t.update(z,D),o,A)},sleep(){Ee.removeAttribute("data-reading"),T.inProject&&(n.close(),T.update(1,!0),location.hash.startsWith("#anime/")||(document.title=dt))}}}export{ra as start};
