var Lt=Object.defineProperty;var Rt=(o,t,n)=>t in o?Lt(o,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):o[t]=n;var T=(o,t,n)=>Rt(o,typeof t!="symbol"?t+"":t,n);import{k as Ut}from"./key-path-D1oSuZzS.js";import{m as Ft,a as it,s as Me}from"./layer-YptXzjBg.js";import{C as P,D as E,F as de,H as le,I as se,J as Ie,K as rt,M as ct,N as lt,Q as me,R as Ce,S as pt,U as Ye,V as De,W as Ae,G as ht,X as ze,Y as Wt,Z as _t,$ as Et,a0 as Vt,l as Z,B as jt,a1 as Ht}from"./index-CkSDpXKD.js";import{W as Bt}from"./three-renderer-DZ3uzyXu.js";import{e as te,C as qt,al as ie,am as ne,cZ as Te,ak as Q,D as Ne,bs as Oe,an as oe,a as Se,$ as dt,c_ as ft,h as $,av as Le,cj as ut,c$ as It,cP as Be,bC as Yt,cx as vt,cg as qe,d0 as Nt,cY as mt,aE as gt,a3 as $e,cw as xt,ck as Ot,a1 as $t,cS as wt,M as yt,ag as Gt,bE as Xt,P as Zt,V as Qt,cy as Kt}from"./three-core--PMpluNW.js";import{s as Jt,a as en}from"./sky-819xmbTi.js";import{p as tn}from"./prewarm-Dtrvur1h.js";const nn=1.92,Qe=2.25,on=1.15,an=.94,sn=4.3,rn=1.08,cn=1.52,ln=1.105;class pn{constructor(t){T(this,"last");T(this,"floor");T(this,"end");T(this,"immersion",1);T(this,"position",0);T(this,"target",0);T(this,"phase",0);T(this,"selected",-1);T(this,"closing",!1);T(this,"exposed",!1);T(this,"origin",{x:.5,y:.5});this.last=t-1,this.floor=this.last+nn,this.end=this.floor+Qe}get limit(){return this.exposed?this.end:this.floor}get inProject(){return this.selected>=0}get dive(){return P(this.phase,0,1)}get sink(){return E((this.position-this.last)/(this.floor-this.last))}get flight(){return E((this.position-this.floor)/(this.end-this.floor))}get nearBed(){return this.sink>=.87&&this.flight===0}get atFloor(){return Math.abs(this.position-this.floor)<.065&&Math.abs(this.target-this.floor)<.065}seek(t,n=!1){this.inProject||(this.target=E(t,0,this.limit),n&&(this.position=this.target))}step(t){if(this.target<=this.last+.01){const n=Math.round(this.target)+t;this.seek(n>this.last?this.floor:n)}else this.target<this.floor-.01?this.seek(t<0?this.last:this.floor):this.target<=this.floor+.01&&t<0?this.seek(this.last):this.seek(Math.max(this.floor,this.target+t*Qe/4))}open(t,n,e=!1){this.target=this.position,this.selected=t,this.origin=n,this.closing=!1,e&&(this.phase=1)}close(){this.inProject&&(this.closing=!0)}update(t,n){if(this.inProject){const c=this.closing?-1/an:1/on;this.phase=E(this.phase+(n?Math.sign(c):c*t)),this.closing&&this.phase===0&&(this.selected=-1,this.closing=!1);return}const e=this.target-this.position,a=le(0,e,8.7,t);if(n||Math.abs(e)<1e-4)this.position=this.target;else{const c=P(this.position,this.last-.25,this.last+.24)*(1-P(this.sink,.8,1)),r=de(sn,rn,c),l=this.position>=this.floor?cn:r;this.position+=E(a,-t*r,t*l)}}}function hn(o,t,n){const{width:e,height:a,pointer:c,time:r,journey:l}=o,{selected:s,sink:i,dive:h}=l,f=t-Math.min(l.position,l.last),d=Math.abs(f),p=e/a<.81,g=Math.min(a,e*(p?1.015:.96)),u=f*ln+c.x*.03,v=P(i,.023,.526),m=(.78+.22*Math.cos(u))*(1-.048*d)*(1+.027*n.strength),x=.74*Math.sin(u)+.009*Math.sin(r*.42+t),w=.21*f+.008*Math.sin(r*.61+t*1.24),M=1-P(l.immersion,.58,1),b=l.inProject&&s!==t?P(h,0,.33+.04*d):0,C=Math.sign(t-s),k={x:g*(x+b*(C*.59+x*.48)),y:g*(w-.012*c.y+b*.23*C)+a*((p?-.02:.02)-v*1.1-M*.63),width:g*.89*m*(1+b*.45),height:g*.565*m*(1+b*.45),roll:2.6*Math.cos(t*2.3)+.65*Math.sin(r*.36)+12*v+b*C*12,pitch:-3+c.y*2+n.y*4-10*v,yaw:u*180/Math.PI-3-n.x*4+b*C*24,focal:g*2.25},D=E(1.09-.57*d)*(1-b)*(1-M)*(1-P(i,.28,.74)),S={pose:k,alpha:D,lettering:D,pass:0,reveal:0,bend:0,distance:d,hover:n};return t===s?dn(o,S):S}function dn(o,t){const{width:n,height:e,pointer:a,journey:c}=o,{phase:r,origin:l}=c,s=t.pose,i=Math.max(n/s.width,e/s.height),h=P(r,.018,.39),f=.13*P(r,0,.28)+.87*P(r,.132,.45)**1.8,d=1+(Math.max(2.34,i*1.25)-1)*f,p=1-(1-P(r,.45,1))**2,g=Math.sin(h*Math.PI),u=n>e*1.2,v=Math.min(n*(u?.69:.91),e*1.02),m=a.x*n*.006,x=-e*(u?.045:.075)-a.y*e*.005;return{...t,pose:{x:s.x*(1-h)+m*p-(l.x-.5)*s.width*.23*g,y:s.y*(1-h)+x*p-(l.y-.5)*s.height*.23*g,width:de(s.width*d,v,p),height:de(s.height*d,v/1.6,p),pitch:s.pitch*(1-h)+(l.y-.5)*12*g+1.9*a.y*p,yaw:s.yaw*(1-h)-(l.x-.5)*18*g-2.6*a.x*p,roll:s.roll*(1-h),focal:de(s.focal,1700,p)},alpha:de(t.alpha,1,P(r,0,.16)),lettering:de(t.alpha,1,P(r,0,.16))*(1-P(r,.39,.55)),bend:P(r,.055,.48)*(1-P(r,.49,.91)),reveal:P(r,.286,.79),pass:P(r,.36,.6)}}const fn=""+new URL("whalefall-BrdJa8wL.webp",import.meta.url).href,un=""+new URL("pyre-D-_o0giz.webp",import.meta.url).href,vn=""+new URL("bloom-CROtc5gi.webp",import.meta.url).href,mn=""+new URL("drift-Bd3s7Yh9.webp",import.meta.url).href,gn=""+new URL("aeris-B5GpQ3oe.webp",import.meta.url).href,xn=""+new URL("nocturne-dYVNQIdo.webp",import.meta.url).href,ae=[{slug:"whalefall",title:"Whalefall",name:"鲸落",medium:"Motion Film",year:"2026",description:"一头鲸穿过最后一束天光。镜头跟随它缓慢下沉，直到海水吞没了所有蓝色。",cover:fn,accent:"#85dbff"},{slug:"pyre",title:"Pyre",name:"日灼",medium:"Art Direction",year:"2026",description:"沙丘每小时移动几厘米，石碑的影子却走得很快。日落前的荒漠成了一座巨大的日晷。",cover:un,accent:"#ff9169"},{slug:"bloom",title:"Bloom",name:"花相",medium:"Digital Sculpture",year:"2025",description:"以玻璃重塑兰花。花瓣舒展时，细密的棱线将一束白光拆成上百道绯红的光斑。",cover:vn,accent:"#ff99c9"},{slug:"drift",title:"Drift",name:"失速",medium:"Visual Identity",year:"2025",description:"在黑白之间寻找速度的形状。车轮划出弧线，扬起的尘雾把短短一次漂移留在画面里。",cover:mn,accent:"#d4e4f3"},{slug:"aeris",title:"Aeris",name:"云阶",medium:"Spatial Design",year:"2024",description:"一道悬在云层上的楼梯，一段没有扶手的路。最后一级台阶只够一个人站立。",cover:gn,accent:"#ffd6ab"},{slug:"nocturne",title:"Nocturne",name:"夜曲",medium:"Light Installation",year:"2024",description:"湖面将半圈冷光补成了一个圆。风一吹，倒影碎开，月亮依然悬在圆心。",cover:xn,accent:"#b7a4ff"}],wn=`<main id="stage" aria-label="深潜作品集">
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
`,yn='#gallery{pointer-events:none}.card{display:block;position:absolute;left:50%;top:50%;text-align:center;border-radius:4.15%/6.5%;text-transform:uppercase;text-shadow:0 2px 14px #0413259c;will-change:transform;container-type:inline-size;-webkit-user-select:none;user-select:none}.card>*{position:absolute;pointer-events:none}.card .lettering{top:64%;left:50%;transform:translate(-50%,-50%) scale(var(--pass, 1));width:96%;white-space:nowrap}.title{display:block;color:#fff;font:300 10.8cqw/1.08 var(--mono);letter-spacing:.052em;padding-left:.052em;text-shadow:0 0 24px #8edaff42,0 0 4px #c6f1ff47,0 2px 18px #040f28d9;transition:letter-spacing .6s}.card:hover .title{letter-spacing:.075em}.caption{font-size:clamp(9px,1.84cqw,19px);display:flex;justify-content:center;align-items:center;gap:1.3em;margin-top:1.55cqw;letter-spacing:.14em;text-shadow:0 1px 4px #03041e,0 0 16px #091022}.caption:before{content:"";order:1;width:2.9em;height:1px;background:currentColor;opacity:.61}.caption span{order:2}.card .open{right:4.3%;bottom:6.8%;width:6.85cqw;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;border:1px solid #ecf8ff8a;background:#20395421;box-shadow:0 0 16px #caf0ff12 inset;transition:transform .38s,background .32s}.card .open svg{width:50%;height:50%;stroke-width:1.25}.card:hover .open{transform:rotate(9deg) scale(1.09);background:#d6f4ff35}#index{position:absolute;left:var(--inset);bottom:var(--bottom);text-shadow:0 0 8px #040915;font:400 clamp(12px,.94vw,16px) var(--mono)}#index h1{font-size:.85em;text-transform:uppercase;color:#dcecff;font-weight:400;letter-spacing:.16em;margin-bottom:17px}#index ol{list-style:none}#index button{text-transform:uppercase;height:clamp(28px,3.82vh,43px);color:#cfddf5d4;letter-spacing:.068em;text-shadow:inherit;gap:.94em;transition:color .3s}#index small{font-size:.84em;color:#c0d3f5c9}#index button:before{content:"";width:0;margin-right:-.94em;height:1px;background:var(--accent);box-shadow:0 0 9px var(--accent);transition:width .4s,margin-right .4s}#index [aria-current=true]:before{width:29px;margin-right:-.31em}#index button:hover,#index button[aria-current=true]{color:#fff}#index [aria-current=true] small{color:var(--accent)}#pager{position:absolute;bottom:var(--bottom);right:var(--inset);display:flex;align-items:center;gap:10px}.counter{display:flex;align-items:baseline;gap:10px;margin-right:13px;font-size:15px;color:#b0c7e1;text-shadow:0 0 6px #050b1a}#current{font-size:24px;color:#fff;font-weight:300}.slash{color:#adcee386}#depth{position:absolute;top:50%;right:0;width:86px;height:min(29vh,250px);transform:translateY(-50%);pointer-events:none;display:flex;align-items:center;justify-content:flex-end;gap:9px;color:#e7f5ff;text-shadow:0 1px 6px #030a15}#metres{font-size:11px;letter-spacing:.072em}.ruler{height:100%;width:28px;background:repeating-linear-gradient(to bottom,#def0ff70 0 1px,transparent 1px 7px) right var(--shift) / 7px 100%;background-repeat:no-repeat;-webkit-mask-image:linear-gradient(transparent,#000 37%,#000 63%,transparent);mask-image:linear-gradient(transparent,#000 37%,#000 63%,transparent);position:relative}.ruler:after{content:"";position:absolute;top:50%;right:0;width:100%;height:1px;background:#fff;box-shadow:0 0 6px #8ddcff}#detail{pointer-events:none;opacity:var(--details, 0)}#detail:not([inert]){pointer-events:auto}#close{position:absolute;top:var(--top);right:var(--inset)}.notes{position:absolute;width:min(69vw,102vh);top:80vh;left:50%;transform:translate(-50%) translateY(calc((1 - var(--details, 0)) * 20px));display:flex;justify-content:space-between;align-items:center;gap:20px}#title{font:300 clamp(21px,3.25vh,44px)/1.13 var(--mono);text-transform:uppercase;letter-spacing:.11em;margin-bottom:.25em}#meta{color:var(--accent);text-transform:uppercase;font-size:clamp(10px,1.43vh,16px);letter-spacing:.08em}#description{font:400 clamp(12px,1.55vh,18px)/1.85 var(--body);color:#dae2ed;max-width:min(53%,31em);letter-spacing:.06em}#return{bottom:max(1.8vh,env(safe-area-inset-bottom))}@media(max-aspect-ratio:7/5),(max-width:920px),(max-height:540px){#index{display:none}}@media(max-aspect-ratio:6/5){#depth{top:16%;height:10vh}.notes{width:min(91vw,102vh);top:calc(45.4vh + min(28.44vw,31.88vh))}}@media(max-aspect-ratio:4/5){.notes{display:block;text-align:center;top:calc(46.5vh + 28.44vw);width:84vw}#description{max-width:none;margin:18px auto 0;text-align:left;font-size:clamp(12px,3.45vw,16px)}#return{bottom:var(--bottom)}#depth{top:21%;height:13vh}#pager{left:var(--inset)}.counter{margin-right:auto}#descend{bottom:calc(var(--bottom) + 65px)}.caption{gap:1em;letter-spacing:.1em}.card .open{width:9cqw}}@media(max-height:540px){#pager{gap:6px}.counter{gap:5px;font-size:12px;margin-right:6px}#current{font-size:19px}#depth{display:none}#descend{height:34px}#return{top:max(1vh,env(safe-area-inset-top));bottom:auto;height:11vh}.notes{width:min(91vw,148vh)}#meta{font-size:10px}#description{line-height:1.45;font-size:11px}}@media(max-width:480px)and (max-height:690px){#description{margin-top:9px;line-height:1.55}#return{bottom:5px}}@media(max-width:680px)and (min-aspect-ratio:4/5){#pager .counter{display:none}}.card .lettering{opacity:var(--label, 1)}.card .caption{opacity:var(--face, 1)}.card .open{opacity:calc(var(--label, 1) * var(--face, 1))}.flat .card{background-color:#203554;background-position:center;background-size:cover;box-shadow:0 0 0 1px #b5efffc2 inset,0 0 30px #8badce38 inset,0 14px 54px #0004}.flat .card:before{position:absolute;content:"";top:0;right:0;bottom:0;left:0;border-radius:inherit;background:linear-gradient(170deg,transparent 24%,#01123378 80%);opacity:var(--label)}#shore{pointer-events:none;font-family:var(--body);opacity:0}#shore:not([inert]) button{pointer-events:auto}.back{position:absolute;left:var(--inset);bottom:var(--bottom);height:44px;gap:7px;font-size:12px;letter-spacing:.134em;text-shadow:0 1px 6px #060c19}.back svg{width:16px;transition:transform .34s}.back:hover svg{transform:translateY(-4px)}#socket{position:absolute;left:50%;top:34.5%;width:clamp(66px,13dvh,154px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%}#socket:is(:hover,:focus-visible){box-shadow:0 0 24px #66bcffa6,inset 0 0 24px #92deff66;outline:1px solid #b8eaff91}#brush{position:absolute;left:50%;bottom:11vh;transform:translate(-50%);flex-direction:column;gap:10px;white-space:nowrap;font-size:clamp(13px,1vw,16px);letter-spacing:.12em;text-shadow:0 2px 15px #010e1e,0 1px 4px #05121f;isolation:isolate}#brush strong{font-size:clamp(21px,1.8vw,28px);font-weight:500;letter-spacing:.3em;padding-left:.3em;text-shadow:0 0 18px #9eeaff88,0 2px 5px #000d20}#brush:before,#release:before,#again:before{position:absolute;content:"";width:min(165%,93vw);height:185%;z-index:-1;background:radial-gradient(ellipse closest-side,#01162a85,transparent)}#brush .gesture{width:120px;height:48px;overflow:visible;filter:drop-shadow(0 2px 5px #061d2e70)}.tip{fill:#fff1;animation:brush 2.8s ease-in-out infinite;transform-origin:55px 115px}@keyframes brush{0%,to{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}.meter{width:160px;height:2px;background:#c3f3ff48;box-shadow:0 2px 8px #01172742}.meter i{display:block;width:100%;height:100%;transform:scaleX(var(--revealed, 0));transform-origin:left;background:#fff;box-shadow:0 0 9px 1px #8bffff}#release,#again{font-size:15px;bottom:9vh;animation:appear .52s both}#release:before{height:310%}#again svg{width:19px}#again{bottom:var(--bottom);font-size:13px}@keyframes appear{0%{opacity:0;translate:0 10px}to{opacity:1;translate:0}}@media(max-width:680px){#brush,#release{bottom:16vh}#release{font-size:13px}}@media(max-height:540px){#brush{gap:6px;bottom:6vh}#brush .gesture{width:100px;height:40px}#release{bottom:var(--bottom)}}.page{--inset: clamp(26px, 3.55vw, 76px);--top: max(env(safe-area-inset-top), clamp(24px, 4.9vh, 62px));--bottom: max( calc(env(safe-area-inset-bottom) + 12px) , clamp(28px, 5.55vh, 70px));--accent: #92ddff;--line: rgba(202, 233, 255, .36);--mono: Architekt, "SFMono-Regular", Consolas, monospace;--body: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;color:#f1f7ff;font:400 14px/1.45 var(--mono);font-synthesis:none;-webkit-font-smoothing:antialiased;color-scheme:dark;scrollbar-width:none;overscroll-behavior:none}*{box-sizing:border-box}::-webkit-scrollbar{display:none}body,h1,h2,ol,p{margin:0;padding:0}button,a{color:inherit;font:inherit;cursor:pointer;background:none;text-decoration:none;border:0;padding:0;-webkit-tap-highlight-color:transparent}button{display:flex;align-items:center;justify-content:center}:focus-visible{outline:2px solid #bdecff;outline-offset:5px}[hidden]{display:none!important}svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#stage,#world,#gallery,#loader,#detail,#shore{position:fixed;top:0;right:0;bottom:0;left:0}#stage{isolation:isolate;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:pan-y pinch-zoom}#world{width:100%;height:100%;pointer-events:none}#loader{display:grid;place-content:center;justify-items:center;gap:15px;background:#06111c;z-index:10;font:400 13px var(--mono);text-transform:uppercase;letter-spacing:.28em;transition:opacity .38s,visibility .38s}#loader img{filter:drop-shadow(0 0 22px #83ceff8c);animation:breathe 1.4s ease-in-out infinite alternate}@keyframes breathe{0%{opacity:.46;transform:translateY(4px)}to{opacity:1;transform:translateY(-3px)}}.ready #loader{visibility:hidden;opacity:0;pointer-events:none}header{position:absolute;top:var(--top);left:var(--inset);right:var(--inset);display:flex;justify-content:space-between;align-items:center;pointer-events:none;transition:opacity .34s}header>*{pointer-events:auto}#home{gap:12px;text-transform:uppercase;letter-spacing:.15em;font:500 17px var(--body);text-shadow:0 2px 16px #041327b0}#home img{width:45px;height:auto;filter:drop-shadow(0 0 12px #97bfff54);transition:transform .4s}#home:hover img{transform:rotate(-12deg)}.tools{height:45px;border-radius:40px;border:1px solid var(--line);display:flex;align-items:center;background:linear-gradient(117deg,#10233961,#090e1b78);box-shadow:0 0 20px #ace5ff0c inset,0 8px 30px #070e2126;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);overflow:hidden}.tools button{height:100%;transition:color .3s,background .3s}.tools button:hover{color:#fff;background:#bce8ff18}#sound{text-transform:uppercase;gap:11px;letter-spacing:.045em;padding:0 19px 0 21px;font-size:12px}#fullscreen{width:53px;padding-right:5px;position:relative}#fullscreen:before{content:"";position:absolute;left:0;width:1px;height:16px;background:var(--line)}#fullscreen svg{width:19px}#screen-note{position:absolute;right:0;top:calc(100% + 10px);padding:8px 14px;border-radius:16px;background:#081321df;pointer-events:none;font:400 12px var(--body);letter-spacing:.06em}.wave{display:flex;gap:2.5px;align-items:center;height:22px}.wave i{height:6px;width:1.5px;background:currentColor}.wave i:nth-child(2){height:13px;animation-delay:-.21s}.wave i:nth-child(3){height:9px;animation-delay:-.33s}.wave i:nth-child(4){height:16px;animation-delay:-.14s}.wave i:nth-child(5){height:8px;animation-delay:-.07s}[aria-pressed=true] .wave{color:var(--accent)}[aria-pressed=true] .wave i{animation-name:playing;animation-duration:.43s;animation-iteration-count:infinite;animation-direction:alternate}@keyframes playing{0%{transform:scaleY(.44)}to{transform:scaleY(1.38)}}.circle{width:46px;height:46px;border:1px solid var(--line);background:#09142742;border-radius:50%;transition:border-color .25s,opacity .3s,background .25s,transform .3s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.circle:disabled{opacity:.54;background:#0611248f;cursor:default}.circle:not(:disabled):hover{border-color:#d4f7ff;background:#97ddff20;transform:scale(1.06)}.cue{position:absolute;bottom:var(--bottom);left:50%;transform:translate(-50%);gap:11px;height:44px;font:400 12px var(--body);letter-spacing:.19em;white-space:nowrap;text-shadow:0 1px 6px #000,0 0 14px #01081f}.cue:hover{text-shadow:0 0 13px #c0f6ff}.mouse{position:relative;width:15px;height:23px;border-radius:9px;border:1px solid currentColor;box-shadow:0 1px 8px #0003}.mouse:before{content:"";position:absolute;width:2px;height:5px;border-radius:2px;left:calc(50% - 1px);top:4px;background:currentColor;animation:wheel 2.1s ease-in-out infinite}@keyframes wheel{0%{opacity:0;transform:translateY(-2px)}22%{opacity:1}71%,to{opacity:0;transform:translateY(7px)}}.touch{display:none}@media(pointer:coarse){.desktop{display:none}.touch{display:inline}.mouse{border:0;width:11px;height:14px}.mouse:before{width:8px;height:8px;left:0;top:1px;background:none;border-top:1px solid;border-left:1px solid;rotate:45deg;animation-direction:reverse}}@media(max-width:680px){.page{--inset: 20px;--top: max( calc(env(safe-area-inset-top) + 12px) , 23px);--bottom: max( calc(env(safe-area-inset-bottom) + 10px) , 24px)}#home{font-size:13px;gap:9px;letter-spacing:.12em}#home img{width:34px}#sound{font-size:10px;padding:0 12px;gap:6px}#fullscreen{width:39px;padding-right:3px}.tools{height:40px}.wave{scale:.79}.circle{width:42px;height:42px}}@media(max-height:540px){.page{--top: max(10px, env(safe-area-inset-top));--bottom: max(12px, env(safe-area-inset-bottom))}#home{font-size:13px}#home img{width:32px}.tools{height:36px}.circle{width:36px;height:36px}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}#stage>:not(#world,#loader){filter:opacity(var(--interface, 1))}#loader,#again{display:none}',bn="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2052%2044'%20fill='none'%20stroke='%23edfbff'%20stroke-width='2.2'%20stroke-linecap='round'%3e%3cpath%20d='M3%2027Q15%2038%2025%2021T49%2017'/%3e%3cpath%20d='M2%2021Q14%2032%2024%2015T48%2011'/%3e%3cpath%20d='M7%2015Q14%2021.5%2022.5%209T42%204'/%3e%3cpath%20d='M4%2033Q17%2044%2027%2027T50%2023'/%3e%3cpath%20d='M10%2040Q21%2046%2029.5%2033T45%2029'/%3e%3c/svg%3e",{root:bt,body:Pe,host:Fe}=Ft("works",wn.replaceAll("__MARK__",bn),yn);function U(o){const t=bt.querySelector(o);if(!t)throw new Error(`缺少界面元素 ${o}`);return t}function We(o){return String(o).padStart(2,"0")}function he(o,t,n=!1){const e=n||t<.3;o.inert!==e&&(o.inert=e);const a=String(Math.round(1e3*t)/1e3);o.style.opacity!==a&&(o.style.opacity=a,o.style.visibility=t<.002?"hidden":"visible")}function kn(o,t,n){const e=document.createElement("a");e.href=t,e.className="card",e.dataset.slug=o.slug,e.ariaLabel=`查看${o.name} · ${o.title}`,e.draggable=!1,e.innerHTML=`
    <span class="lettering">
      <span class="title"></span>
      <span class="caption"><span></span></span>
    </span>
    <span class="open">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5H6M19 5V18" /></svg>
    </span>
  `,e.querySelector(".title").textContent=o.title;const a=e.querySelector(".caption");a.prepend(o.medium),a.querySelector("span").textContent=o.year;const c={strength:0,x:0,y:0};let r=!1,l=0,s=0;function i(d){return{x:E(d.offsetX/e.offsetWidth),y:E(d.offsetY/e.offsetHeight)}}e.onpointermove=d=>{r=d.pointerType!=="touch";const p=i(d);l=2*p.x-1,s=2*p.y-1},e.onpointerleave=()=>{r=!1},e.onclick=d=>{d.metaKey||d.ctrlKey||d.shiftKey||d.altKey||(d.preventDefault(),n(d.detail?i(d):{x:.5,y:.5}))};function h({dt:d,reduced:p}){return p?(c.strength=c.x=c.y=0,c):(c.strength=le(c.strength,r?1:0,8,d),c.x=le(c.x,l*c.strength,10,d),c.y=le(c.y,s*c.strength,10,d),c)}function f(d,p,g){const{pose:u,distance:v,alpha:m,lettering:x,pass:w}=d,{width:M,height:z,journey:b}=p,{x:C,y:k,yaw:D,pitch:S,roll:I,focal:_}=u;if(e.hidden=m<.001,e.hidden){r=!1;return}const V=Math.min(M*.87,z*.89),Y=u.width/V;e.style.width=V+"px",e.style.height=V*u.height/u.width+"px",e.style.transform=`translate(-50%, -50%) translate3d(${C}px, ${k}px, 0) perspective(${_}px)
      rotateZ(${I}deg) rotateY(${D}deg) rotateX(${S}deg) scale(${Y})`,e.style.zIndex=g?"20":String(14-Math.round(v*10)),e.style.opacity=String(m),e.style.setProperty("--label",String(x/m));const y=(1-P(v,.49,.92))*(1-P(b.sink,.05,.27));e.style.setProperty("--face",String(y)),e.style.setProperty("--pass",String(1+3*w*w)),e.style.pointerEvents=!b.inProject&&b.sink<.12&&v<1.26?"auto":"none",e.tabIndex=v<.51?0:-1}return{link:e,tilt:h,place:f}}function Mn(o){const t=U("#gallery"),n=U("#index"),e=U("#index ol"),a=U("#pager"),c=U("header"),r=U("#depth"),l=U("#metres"),s=U("#shore"),i=U("#brush"),h=U("#socket"),f=U("#release"),d=U("#again"),p=U("#surface"),g=U("#detail"),u=U("#close"),v=U("#descend"),m=U("#current"),x=U("#next"),w=U("#previous"),M=U("#live"),z=ae.map((V,Y)=>{const y=kn(V,o.href(V.slug),R=>o.open(Y,R));t.append(y.link);const A=document.createElement("li"),F=document.createElement("button"),W=document.createElement("small");return W.textContent=We(Y+1),F.append(W,V.title),F.onclick=()=>o.seek(Y),A.append(F),e.append(A),{...y,button:F}});U("#total").textContent=We(z.length),u.onclick=U("#return").onclick=o.close;let b=-1,C=-1,k=!1,D=!1,S=!1;function I(V,Y){k=Y;const y=ae[V];document.title=`${y.title} · Showreel`,U("#title").textContent=y.title,U("#meta").textContent=`${y.name}  /  ${y.medium}  /  ${y.year}`,U("#description").textContent=y.description,g.inert=!1,t.inert=!0,u.focus({preventScroll:!0}),C=V}function _(V,Y){const{journey:y}=V,{inProject:A,selected:F,phase:W,position:R,last:q,sink:H,flight:N}=y,j=(1-P(W,0,.26))*(1-P(H,.01,.33)),O=F>=0?F:Math.min(q,Math.round(R));if(b!==O){b=O;const G=ae[O];Pe.style.setProperty("--accent",G.accent),m.textContent=We(O+1),z.forEach(({button:ve},pe)=>ve.setAttribute("aria-current",String(O===pe))),x.ariaLabel=b===q?"前往湖底":"下一件作品",M.textContent=`${G.name}，第 ${b+1} 件，共 ${z.length} 件`}w.disabled=R<.01,he(n,j,A),he(a,j,A),he(v,(1-P(W,0,.26))*(1-P(H,.71,.84)),A),he(c,(1-P(W,0,.29))*(1-P(N,0,.26)),A),he(r,(1-P(W,0,.23))*(1-P(N,.04,.35))),r.style.setProperty("--shift",R*184%7+"px");const B=`${String(Math.round(Math.min(R,y.floor)*40)).padStart(3,"0")} m`;l.textContent!==B&&(l.textContent=B),t.inert=A||H>.12,g.style.setProperty("--details",String(P(W,.58,.97))),g.inert=!A||y.closing,!A&&C>=0&&(location.hash.startsWith("#anime/")||(document.title=it),k&&z[C].link.focus({preventScroll:!0}),C=-1),he(s,P(H,.83,.94)*(1-P(N,0,.26)));const X=N>.9;y.atFloor&&!y.exposed&&!D?M.textContent="已到湖底。拂去泥沙，将雷姆留下的宝石嵌入石盘，或按向下方向键。":X&&!S&&(M.textContent="已进入番剧星系。向上滚动返回宝石，向下滚动前往游戏。"),D=y.atFloor,S=X,p.hidden=X,h.hidden=!y.nearBed,i.hidden=y.exposed||!y.nearBed,i.style.setProperty("--revealed",String(Y));const K=y.target<y.floor&&!y.nearBed;return f.hidden=!y.exposed||N>.075||K,d.hidden=!X,z.map(({tilt:G,place:ve},pe)=>{const Ze=hn(V,pe,G(V));return ve(Ze,V,pe===F),Ze})}return{project:I,update:_}}function zn(){const o=U("#fullscreen"),t=U("#screen-note");let n=0;if(!document.fullscreenEnabled){o.hidden=!0;return}o.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(e){console.warn("全屏不可用",e),t.textContent=document.fullscreenElement?"请按 Esc 退出全屏":"浏览器暂未允许全屏",t.hidden=!1,window.clearTimeout(n),n=window.setTimeout(()=>{t.hidden=!0},2600)}},document.addEventListener("fullscreenchange",()=>{t.hidden=!0;const e=!!document.fullscreenElement;o.ariaLabel=o.title=e?"退出全屏":"进入全屏",o.querySelector("path").setAttribute("d",e?"M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20":"M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15")})}const kt="#/work",Sn={x:.5,y:.5};function Ge(o){return kt+"/"+o}function Pn(){const o=location.hash.replace(/\/$/,"");return ae.findIndex(t=>Ge(t.slug)===o)}function Cn(o,t,n){history.scrollRestoration="manual";function e(r,l){var i;if(o.inProject||o.sink>.12)return;o.open(r,l),t();const s={anchor:o.position,fromGallery:!0};history.pushState(s,"",Ge(ae[r].slug)),n(r,((i=document.activeElement)==null?void 0:i.matches(":focus-visible"))===!0)}function a(){var r;!o.inProject||o.closing||(o.close(),(r=history.state)!=null&&r.fromGallery?history.back():history.replaceState(null,"",kt))}function c(r){var s;const l=Pn();if(l>=0){const i=(s=history.state)==null?void 0:s.anchor,h=typeof i=="number"&&Math.abs(i-l)<=1.26?i:l,f=o.inProject&&o.selected!==l;f&&(o.close(),o.update(0,!0)),o.seek(h,!0);const d=r||f;o.open(l,Sn,d),n(l,!1)}else o.close();l>=0&&t()}return addEventListener("popstate",()=>c(!1)),c(!0),{open:e,close:a}}function Dn(){const o=new AudioContext,t=o.createGain();t.gain.value=0,t.connect(o.destination);const n=se(783),e=o.createBuffer(2,o.sampleRate*5,o.sampleRate);for(let g=0;g<e.numberOfChannels;g++){const u=e.getChannelData(g);for(let v=0;v<u.length;v++)u[v]=n()*2-1}const a=o.createBufferSource();a.buffer=e,a.loop=!0;const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=300;const r=o.createGain();r.gain.value=.21,a.connect(c).connect(r).connect(t),a.start();const l=[55,82.41,110.06,164.81].map((g,u)=>{const v=o.createOscillator();v.frequency.value=g;const m=o.createGain();return m.gain.value=.046/(1+u),v.connect(m).connect(t),v.start(),m});function s(g,u=0,v=.047){const m=o.createOscillator(),x=o.createGain(),w=o.currentTime+u;m.frequency.setValueAtTime(g,w),m.frequency.exponentialRampToValueAtTime(g*1.015,w+.28),x.gain.setValueAtTime(1e-4,w),x.gain.exponentialRampToValueAtTime(v,w+.054),x.gain.exponentialRampToValueAtTime(1e-4,w+2.9),m.connect(x).connect(t),m.start(w),m.stop(w+3)}let i=!1,h=-1,f=0,d=!1;function p(g,u,v){const{position:m,dive:x,flight:w}=g,M=E(Math.abs(f-m)/v/3),z=o.currentTime,b=Math.round(m);if(h!==b){h=b;const D=[329.63,440,493.88,246.94,369.99,554.37];s(D[b%D.length],0,.036),w>.63&&(s(659.25,.21),s(987.77,.51,.019))}const C=w>=Ie;C&&!i&&(s(493.88,0,.085),s(739.99,.096,.068),s(987.77,.23,.057)),i=C,d!==g.inProject&&(d=g.inProject,s(d?164.81:329.63),s(d?220:493.88,.15));const k=Math.sin(x*Math.PI)*.8+M+u*.79;c.frequency.setTargetAtTime(243+720*k+960*u,z,.16),r.gain.setTargetAtTime((.24+.23*k)*(1-.83*w),z,.12),l.forEach((D,S)=>{const I=(.041+.018*Math.sin(z*(.42+S*.13)))/(S+1);D.gain.setTargetAtTime(I*(1.2+x),z,.19)}),f=m}return{audio:o,master:t,update:p}}function An(){const o=U("#sound"),t=U("#sound-label");let n,e=!1,a=0;async function c(s){n??(n=Dn());const{audio:i,master:h}=n;window.clearTimeout(a),e=s,e?await i.resume():a=window.setTimeout(()=>{e||i.suspend().catch(r)},850),h.gain.setTargetAtTime(e?.72:0,i.currentTime,.13),o.setAttribute("aria-pressed",String(e)),o.ariaLabel=e?"关闭声音":"开启声音",t.textContent=e?"Sound on":"Sound off"}function r(s){e=!1,o.hidden=!0,console.warn("声音不可用",s)}o.hidden=typeof AudioContext>"u",document.addEventListener("visibilitychange",()=>{n&&(e&&!document.hidden?n.audio.resume():n.audio.suspend()).catch(r)});function l(s,i,h){e&&(n==null||n.update(s,i,h))}return{update:l,setEnabled:s=>c(s).catch(r)}}const Re=4400,Tn=.082,Ke=144,Je=.37,re=1/60,Ln=.135,Mt=4,Rn=.26;class Un{constructor(t){T(this,"columns");T(this,"rows");T(this,"heights");T(this,"field");T(this,"grains");T(this,"count",0);T(this,"version",0);T(this,"cleared",0);T(this,"random",se(42806));T(this,"rest",0);T(this,"accumulator",0);T(this,"previous");T(this,"scaleX",1);T(this,"scaleY",1);this.columns=Math.round(Ke*E(t,1,2)),this.rows=Math.round(Ke*E(1/t,1,2)),this.heights=new Float32Array(this.columns*this.rows),this.field=new Uint8Array(this.heights.length),this.grains=Array.from({length:Re},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,mass:0,size:0})),this.resize(t),this.reset()}resize(t){this.scaleX=Math.max(t,1),this.scaleY=Math.max(1/t,1),this.release()}reset(){this.heights.fill(1),this.count=this.rest=this.accumulator=0,this.random=se(42806),this.release(),this.pack()}release(){this.previous=void 0}pack(){let t=0;for(let n=0;n<this.heights.length;n++){const e=this.heights[n];this.field[n]=Math.round(255*E(e/Mt)),e<=Rn&&t++}this.cleared=t/this.heights.length,this.version++}deposit(t,n,e){const a=E(t*this.columns-.5,0,this.columns-1),c=E(n*this.rows-.5,0,this.rows-1),r=Math.min(Math.floor(a),this.columns-2),l=Math.min(Math.floor(c),this.rows-2),s=r+l*this.columns,i=a-r,h=c-l;this.heights[s]+=e*(1-i)*(1-h),this.heights[s+1]+=e*i*(1-h),this.heights[s+this.columns]+=e*(1-i)*h,this.heights[s+this.columns+1]+=e*i*h}displace(t,n,e,a,c,r){const{columns:l,rows:s,scaleX:i,scaleY:h,heights:f}=this,d=Math.max(0,Math.floor((t-c/i)*l)),p=Math.max(0,Math.floor((n-c/h)*s)),g=Math.min(l-1,Math.floor((t+c/i)*l)),u=Math.min(s-1,Math.floor((n+c/h)*s)),v=Math.hypot(e,a),m=v>0?e/v:1,x=v>0?a/v:0;for(let w=p;w<=u;w++)for(let M=d;M<=g;M++){const z=M+w*l,b=(M+.5)/l,C=(w+.5)/s,k=(b-t)*i/c,D=(C-n)*h/c,S=k*k+D*D;if(S>=1||f[z]<.003)continue;const I=(1-P(S,.13,1))*r,_=f[z]*E(I*(.86+.28*this.random()));f[z]-=_;const V=k*x-D*m,Y=k*m+D*x,y=V+Math.sign(V)*.29+(this.random()-.5)*.27,A=Y*.57+.31+this.random()*.14,F=c*(1+this.random()*.42)/Math.max(.05,Math.hypot(y,A)),W=t+(m*A+x*y)*F/i,R=n+(x*A-m*y)*F/h;if(this.count<Re&&_>.04&&this.random()<.075){const q=this.grains[this.count++];q.x=b,q.y=C,q.z=0,q.vx=(W-b)*(3.8+this.random()*2.4),q.vy=(R-C)*(3.8+this.random()*2.4),q.vz=.33+this.random()*1.34,q.size=.33+this.random()**3,q.mass=_}else this.deposit(W,R,_)}this.rest=26}stroke(t,n=!1){const e=this.previous??t;this.previous=t;const a=(t.x-e.x)*this.scaleX,c=(t.y-e.y)*this.scaleY,r=Math.hypot(a,c);if(!n&&r<1e-5)return;const l=Ln*(.92+.18*E(r*15)),s=Math.max(1,Math.ceil(r/(l*.21))),i=n?1.15:1-Math.exp(-5.5*r/(s*l));for(let h=1;h<=s;h++){const f=h/s;this.displace(e.x+(t.x-e.x)*f,e.y+(t.y-e.y)*f,a,c,l,i)}}slide(t,n){const e=this.heights[t]-this.heights[n];if(Math.abs(e)>Je){const a=(e-Math.sign(e)*Je)*.31;this.heights[t]-=a,this.heights[n]+=a}}step(){const t=Math.exp(-4.9*re);for(let n=this.count-1;n>=0;n--){const e=this.grains[n];e.vx*=t,e.vy*=t,e.vz-=3.4*re,e.x+=e.vx*re,e.y+=e.vy*re,e.z+=e.vz*re,e.z<=0&&(this.deposit(e.x,e.y,e.mass),this.grains[n]=this.grains[--this.count],this.grains[this.count]=e,this.rest=Math.max(4,this.rest))}if(this.rest>0){for(let n=0;n<this.rows;n++)for(let e=0;e<this.columns;e++){const a=n*this.columns+e;e+1<this.columns&&this.slide(a,a+1),n+1<this.rows&&this.slide(a,a+this.columns)}this.rest--}}update(t){if(!(!this.rest&&!this.count)){for(this.accumulator+=t;this.accumulator>=re;)this.step(),this.accumulator-=re;this.pack()}}}function Fn(o,t,n,e){const a=Math.cos,c=a(-.48*n+5.4*e),r=a(2.56*n+5.4*e),l=a(4.16*n+2.4*e),s=a(-4.16*n+1.35*e),i=-.48*c+2.56*r+4.16*(l-s),h=3*a(1.8*t+3*e)+4.5*a(4.8*t+4.5*e)+1.2*a(-7*t+1.2*e)+2.13*a(-5*t+2.13*e)+5.4*(c+r)+2.4*l+1.35*s,f=a(-.48*e+5.4*t-125.796),d=a(2.56*e+5.4*t+17.692),p=a(4.16*e+2.4*t+150.512),g=a(-4.16*e+1.35*t-222.137),u=-.48*f+2.56*d+4.16*(p-g),v=3*a(1.8*n+3*t-2.82)+4.5*a(4.8*n+4.5*t+74.37)+1.2*a(-7*n+1.2*t-256.72)+2.13*a(-5*n+2.13*t-207.683)+5.4*(f+d)+2.4*p+1.35*g,m=a(-.48*t+5.4*n-707.916),x=a(2.56*t+5.4*n-482.348),w=a(4.16*t+2.4*n+9.872),M=a(-4.16*t+1.35*n-476.747),z=-.48*m+2.56*x+4.16*(w-M),b=3*a(1.8*e+3*n-194.58)+4.5*a(4.8*e+4.5*n-83.13)+1.2*a(-7*e+1.2*n-845.2)+2.13*a(-5*e+2.13*n-762.185)+5.4*(m+x)+2.4*w+1.35*M;return o.set(b-u,h-z,v-i).normalize()}const Ue=12,_e=60,zt=.005*1.73,Wn=Math.fround(zt),Ee=.2;class _n{constructor(){T(this,"position",new Float32Array(3*Ue));T(this,"next",new Float32Array(3*Ue));T(this,"velocity",new te);T(this,"color",new te);T(this,"life",1)}spawn(t,n,e){this.life=1;for(let a=0;a<this.position.length;a+=3)this.position[a]=t,this.position[a+1]=n,this.position[a+2]=e}predict(t,n){const e=this.position,a=this.next,c=t*.1,r=Math.fround(e[0]+this.velocity.x*.1),l=Math.fround(e[1]+this.velocity.y*.1),s=Math.fround(e[2]+this.velocity.z*.1);Fn(n,r*.05+c,l*.05+c,s*.05+c),a[0]=r+n.x*.05,a[1]=l+n.y*.05,a[2]=s+n.z*.05;for(let i=3;i<e.length;i+=3){const h=e[i-3]-e[i],f=e[i-2]-e[i+1],d=e[i-1]-e[i+2];h*h+f*f+d*d>1?(a[i]=e[0],a[i+1]=e[1],a[i+2]=e[2]):(a[i]=e[i]+h*Ee,a[i+1]=e[i+1]+f*Ee,a[i+2]=e[i+2]+d*Ee)}}advance(){const t=this.position;this.position=this.next,this.next=t,this.life=Math.fround(this.life-Wn)}}const ue=2*Math.ceil(.9/zt),En=.53,fe=Ue-2,xe=40*Math.tan(Math.PI/12),be=2*(fe+2);class St{constructor(){T(this,"pool",Array.from({length:ue},()=>new _n));T(this,"count",0);T(this,"flow",new te);T(this,"tint",new qt);T(this,"rand",se(38291));T(this,"anchor");T(this,"previous",-1);T(this,"pending")}spawn(t,n){const e=this.pending;if(!e)return;this.pending=void 0;const a=this.anchor??e,c=(e.x-a.x)*n*xe,r=(e.y-a.y)*xe,l=Math.hypot(c,r);if(l<En&&!e.tap)return;this.anchor=e;const s=.33/Math.max(.8,l),i=.555+.105*Math.sin(t*.83)+.063*Math.sin(t*1.46),h=Math.atan2(r,c);for(let f=-1;f<=1&&this.count<ue;f+=2){const d=this.pool[this.count++],p=f*(.07+this.rand()*.17);d.spawn(e.x*n*xe-Math.sin(h)*p,e.y*xe+Math.cos(h)*p,(this.rand()-.5)*.55),d.velocity.set(c*s-p*.55,r*s+p*.49,0),this.tint.setHSL(i+f*.062,.91,.71+this.rand()*.09),d.color.set(this.tint.r,this.tint.g,this.tint.b)}}read(t){(t.begin||!this.anchor)&&(this.anchor=t),this.pending=t}reset(t){this.count=0,this.anchor=void 0,this.pending=void 0,this.previous=t}update(t,n,e){(this.previous<0||t<this.previous||t-this.previous>.25)&&this.reset(t);let a=0;const c=t*_e,r=Math.floor(c+1e-7);for(let l=Math.floor(this.previous*_e+1e-7)+1;l<=r;l++){const s=l/_e;for(;a<e.length&&e[a].time<=s+1e-7;)this.read(e[a++]);for(let i=this.count-1;i>=0;i--){const h=this.pool[i];h.advance(),h.life<=.1&&(this.pool[i]=this.pool[--this.count],this.pool[this.count]=h)}this.spawn(s,n);for(let i=0;i<this.count;i++)this.pool[i].predict(s,this.flow)}for(;a<e.length;)this.read(e[a++]);return this.previous=t,E(c-r)}}function Vn(){const o=new St,t=new ie,n=new ne(new Float32Array(ue*be*3),3),e=new ne(new Float32Array(ue*be*4),4),a=new ne(new Float32Array(ue*be*2),2),c=[];for(let h=0;h<ue;h++)for(let f=-1;f<=fe;f++){const d=h*be+(f+1)*2;a.setXY(d,f,-1),a.setXY(d+1,f,1),f<fe&&c.push(d,d+1,d+2,d+1,d+3,d+2)}t.setIndex(c),t.setAttribute("position",n.setUsage(Te)),t.setAttribute("uv",a),t.setAttribute("traits",e.setUsage(Te));const r=new Q({transparent:!0,depthWrite:!1,depthTest:!1,blending:Oe,side:Ne,forceSinglePass:!0,vertexShader:`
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
    `}),l=new oe(t,r);l.frustumCulled=!1,l.renderOrder=30;const s=new Float32Array(Ue*3);function i({time:h,width:f,height:d,journey:p,reduced:g},u){const v=f/d,m=(1-P(p.sink,.42,.96))*(1-P(p.phase,0,.27));(g||m===0)&&o.reset(h);const x=o.update(h,v,m&&!g?u:[]);if(l.visible=o.count>0,!l.visible)return;const w=.31*E(770/d,.78,1.42);let M=0;for(let z=0;z<o.count;z++){const b=o.pool[z],C=m*P(b.life,.1,.48);for(let S=0;S<s.length;S++)s[S]=b.position[S]+(b.next[S]-b.position[S])*x;let k=0,D=1;for(let S=-1;S<=fe;S++){const I=3*Math.max(0,S),_=Math.max(0,I-3),V=s[_]-s[I+3],Y=s[_+1]-s[I+4],y=Math.hypot(V,Y);y>1e-4&&(k=V/y,D=Y/y);const A=S<0?w:0,F=w*(1-.5*P(S,0,fe)),W=xe*(1-s[I+2]/40);for(let R=-1;R<=1;R+=2){const q=s[I]+A*k-R*F*D,H=s[I+1]+A*D+R*F*k;n.setXYZ(M,q/(W*v),H/W,0),e.setXYZW(M,b.color.x,b.color.y,b.color.z,C),M++}}}t.setDrawRange(0,o.count*(fe+1)*6),n.clearUpdateRanges(),e.clearUpdateRanges(),n.addUpdateRange(0,M*n.itemSize),e.addUpdateRange(0,M*e.itemSize),n.needsUpdate=e.needsUpdate=!0}return{mesh:l,update:i}}const jn=""+new URL("still-C8l7tHEx.webp",import.meta.url).href,Hn=""+new URL("chain-TDmUBGLW.webp",import.meta.url).href,Bn=""+new URL("anchor-wide-vsUkjRcw.webp",import.meta.url).href,qn=""+new URL("anchor-tall-Pxi52inM.webp",import.meta.url).href,Pt=""+new URL("sand-Zen02BZq.webp",import.meta.url).href,Ct=""+new URL("relic-B8B61p8U.webp",import.meta.url).href,Dt=""+new URL("tuff-mtpAcWix.webp",import.meta.url).href;async function In(o,t){const n=document.createElement("canvas");n.id=o.id,n.ariaHidden="true",o.replaceWith(n);const e=n.getContext("2d"),a=document.createElement("canvas");a.width=t.columns,a.height=t.rows;const c=a.getContext("2d"),r=c.createImageData(a.width,a.height),l=document.createElement("canvas"),s=l.getContext("2d"),i=new St,h=[jn,Pt,Ct,Dt,Hn,Bn,qn],[f,d,p,g,u,v,m]=await Promise.all(h.map(async y=>{const A=new Image;A.src=y;try{await A.decode()}catch(F){console.warn("预览贴图不可用",F)}return A})),x=bt.querySelectorAll(".card");x.forEach((y,A)=>{y.style.backgroundImage=`url("${ae[A].cover}")`});function w(){const{cells:y,diameter:A}=rt(innerWidth/innerHeight);return{diameter:A,cells:y.map(F=>({cell:F,path:ct(F)}))}}let M=w(),z=-1,b=-1;function C(){const y=Math.min(1.5,devicePixelRatio);n.width=Math.round(innerWidth*y),n.height=Math.round(innerHeight*y),e.setTransform(y,0,0,y,0,0),l.width=innerWidth,l.height=innerHeight,z=-1,M=w()}C();function k(y){if(!y.width){e.fillStyle="#0d243b",e.fillRect(0,0,innerWidth,innerHeight);return}const A=Math.max(innerWidth/y.width,innerHeight/y.height),F=y.width*A,W=y.height*A;e.drawImage(y,(innerWidth-F)/2,(innerHeight-W)/2,F,W)}function D(y,A){k(Jt);const{cells:F,diameter:W}=M,R=P(y,Ie,Ye),q=R<.6?"#6ee0ff":"#ffcf70";for(const{cell:H,path:N}of F){const j=lt(H,y,A);if(!j.scale||j.z>=me*.97||!t.cleared&&!y)continue;const O=innerHeight*me/(me-j.z),B=O*j.scale,X=W*B;e.save(),e.translate(innerWidth/2+j.x*O,innerHeight/2-j.y*O),e.rotate(j.rz),e.scale(Math.cos(j.ry),Math.cos(j.rx)),e.beginPath();for(const G of N)e.lineTo((G.x-H.x)*B,(H.y-G.y)*B);e.closePath(),e.save(),e.clip(),e.fillStyle="#453e31",e.fillRect(-B,-B,2*B,2*B),H.outer<W*.5&&p.naturalWidth?e.drawImage(p,-H.x*B-X/2,H.y*B-X/2,X,X):g.naturalWidth&&e.drawImage(g,-B/2,-B/2,B,B),e.fillStyle="#02122388",e.fillRect(-B,-B,2*B,2*B),e.restore();const K=H.inner<W*.56*R;e.lineWidth=K?2.3:1.2,e.strokeStyle=K?q:"#b880428c",e.shadowColor=K?q:"#61331c",e.shadowBlur=K?13:3,e.stroke(),e.restore()}if(!(y>=Ce)){if(z!==t.version){for(let H=0;H<t.heights.length;H++)r.data[4*H+3]=255*P(t.heights[H],.12,.48);c.putImageData(r,0,0),z=t.version,s.globalCompositeOperation="copy",s.translate(0,innerHeight),s.scale(1,-1),s.drawImage(a,0,0,innerWidth,innerHeight),s.resetTransform(),s.globalCompositeOperation="source-in",d.naturalWidth&&(s.drawImage(d,0,0,innerWidth,innerHeight),s.globalCompositeOperation="source-atop"),s.fillStyle="#030f1cd9",s.fillRect(0,0,innerWidth,innerHeight)}e.save(),e.globalAlpha*=1-P(y,0,Ce),e.drawImage(l,0,0),e.restore()}}function S(y){const A=P(y.position,0,y.last);A<1&&k(f),A>0&&(e.globalAlpha=A,k(u),e.globalAlpha=1)}const I=.813,_=.105;function V(y){const A=pt(y),F=Math.cos(A.pitch),W=-Math.sin(A.pitch),R=me*(A.height*F-A.z*W)/(A.height*W+A.z*F),q=Math.min(0,.5+R-I),H=(1+q)*innerHeight;if(H>0){const j=P(y.sink,.03,.418);j<1&&k(u),e.save(),e.globalAlpha=j,e.translate(0,q*innerHeight),k(innerWidth/innerHeight<.7?m:v),e.restore()}if(!d.naturalWidth)return;const N=H-_*innerHeight;for(let j=Math.max(0,Math.floor(N));j<innerHeight;j+=2){e.globalAlpha=P(j,N,H);const O=(j/innerHeight-.5)/me,B=A.height/Math.max(.01,W+F*O),X=A.z-(F-W*O)*B,K=Math.abs((.5+(X-De)/Ae)%1);e.drawImage(d,0,K*(d.height-2),d.width,2,0,j,innerWidth,2),e.fillStyle="#030f1cd9",e.fillRect(0,j,innerWidth,2)}e.globalAlpha=1}function Y(y,A,F,W){if(y>=.75){n.style.clipPath="";return}const R=A*.89+y*7,q=1.14-1.3*P(y,.06,.75),H=[];for(let N=0;N<=60;N++){const j=(N/60-.5)*F/W,O=.031*Math.sin(7*j+R)+.013*Math.sin(22*j-R);H.push(N/60*100+"% "+(q-O)*100+"%")}n.style.clipPath="polygon("+H.join(",")+",100% 120%,0% 120%)"}return{resize:C,draw(y,A,F,W){const{journey:R,time:q,reduced:H,height:N,width:j}=y;if(Y(R.immersion,q,j,N),R.sink>=.95?D(R.flight,H):R.sink>0?V(R):(S(R),e.fillStyle=`rgba(4, 12, 25, ${R.dive*.85})`,e.fillRect(0,0,j,N)),!H&&!R.inProject&&!R.sink){i.update(q,j/N,W),e.save(),e.fillStyle="#f1fcff",e.shadowColor="#74d9ff",e.shadowBlur=10;const O=N/(80*Math.tan(Math.PI/12));for(let B=0;B<i.count;B++){const{life:X,position:K}=i.pool[B];for(let G=0;G<K.length;G+=3){const ve=j/2+K[G]*O,pe=N/2-K[G+1]*O;e.globalAlpha=E(X-G*.028),e.beginPath(),e.arc(ve,pe,G?1.2:2.8,0,Math.PI*2),e.fill()}}e.restore()}if(b>=0&&b!==R.selected&&x[b].style.removeProperty("border-radius"),b=R.selected,R.inProject){const O=A[R.selected];x[R.selected].style.borderRadius=(1-O.reveal)*34+"px"}}}}const ee=`float hash(vec2 p) {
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
`;function Yn(){const o=new Se(1,1,{depthBuffer:!1});o.texture.wrapS=o.texture.wrapT=dt;const t=new ft,n={time:{value:0},aspect:{value:1},resolution:{value:new $}},e=new Q({uniforms:n,transparent:!0,blending:Oe,side:Ne,depthTest:!1,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
    `}),a=new oe(new Le(1,1,192,144),e);a.frustumCulled=!1;function c(r,l,s){const i=Math.round(Math.min(570,900/s)),h=Math.round(i*s);o.setSize(h,i),n.resolution.value.set(h,i),n.aspect.value=s,n.time.value=l,r.setRenderTarget(o),r.render(a,t)}return{draw:c,map:o.texture}}const Nn=`uniform float time, flight, powered, diameter;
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
`;function On(o){const t=se(Math.floor(o.seed*1e6)),n=.074+t()*.036,e=ct(o).map(h=>{const f=h.x-o.x,d=h.y-o.y,p=Math.hypot(f,d),g=.002+t()**3*.005,u=.0012+t()*.0017;function v(m,x){const w=1-m/p;return{x:f*w,y:d*w,z:x,inset:m}}return[v(u+g+.004,(t()-.5)*.0019),v(u+g*.6,-g),v(u,-.011-t()*.006),v(u+t()*.003,-n+g),v(u+g,-n)]}),a={x:0,y:0,z:0,inset:(o.outer-o.inner)*.5},c={...a,z:-n},r=[],l=[];function s(h,f,d){for(const p of[h,f,d])r.push(p.x,p.y,p.z),l.push(o.x+p.x,o.y+p.y,o.seed,p.inset)}for(let h=0;h<e.length;h++){const f=e[h],d=e[(h+1)%e.length];s(a,f[0],d[0]),s(c,d[4],f[4]);for(let p=0;p<f.length-1;p++)s(f[p],f[p+1],d[p+1]),s(f[p],d[p+1],d[p])}const i=new ie;return i.setAttribute("position",new Be(r,3)),i.setAttribute("masonry",new Be(l,4)),i.computeVertexNormals(),i}function et(o,t){const{cells:n,diameter:e}=rt(t),a=new ut,c=new $,r={time:{value:0},diameter:{value:e},flight:{value:0},powered:{value:0},pointer:{value:c},grain:{value:o.grit},rock:{value:o.rock},relic:{value:o.relic}},l=new Q({uniforms:r,vertexShader:`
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
    `,fragmentShader:ee+Nn}),s=n.map(On),i=s.reduce((u,v)=>u+v.getAttribute("position").count,0),h=new It(n.length,i,0,l);h.frustumCulled=h.perObjectFrustumCulled=h.sortObjects=!1,h.name="Sunken calendar",h.position.z=-.014;for(const u of s)h.addInstance(h.addGeometry(u)),u.dispose();let f=-1,d=!1;function p(u,v,m,x){r.time.value=u,r.flight.value=v,r.powered.value=P(v,Ie,Ye),c.set(m.x*t,m.y).multiplyScalar(.5),!(v===f&&x===d)&&(f=v,d=x,n.forEach((w,M)=>{const z=lt(w,v,x);h.setVisibleAt(M,z.scale>0),z.scale&&(a.position.set(z.x,z.y,z.z),a.rotation.set(z.rx,z.ry,z.rz),a.scale.setScalar(z.scale),a.updateMatrix(),h.setMatrixAt(M,a.matrix))}))}function g(){h.dispose(),l.dispose()}return{mesh:h,update:p,dispose:g}}const ge=new te;function J(o,t,n,e,a,c){const r=2*Math.PI*a/4,l=Math.max(c-2*a,0),s=Math.PI/4;ge.copy(t),ge[e]=0,ge.normalize();const i=.5*r/(r+l),h=1-ge.angleTo(o)/s;return Math.sign(ge[n])===1?h*i:l/(r+l)+i+i*(1-h)}class Xe extends Yt{constructor(t=1,n=1,e=1,a=2,c=.1){const r=a*2+1;if(c=Math.min(t/2,n/2,e/2,c),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:e,segments:a,radius:c},r===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const s=new te,i=new te,h=new te(t,n,e).divideScalar(2).subScalar(c),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,u=new te,v=.5/r;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(s.fromArray(f,m),i.copy(s),i.x-=Math.sign(i.x)*v,i.y-=Math.sign(i.y)*v,i.z-=Math.sign(i.z)*v,i.normalize(),f[m+0]=h.x*Math.sign(s.x)+i.x*c,f[m+1]=h.y*Math.sign(s.y)+i.y*c,f[m+2]=h.z*Math.sign(s.z)+i.z*c,d[m+0]=i.x,d[m+1]=i.y,d[m+2]=i.z,Math.floor(m/g)){case 0:u.set(1,0,0),p[x+0]=J(u,i,"z","y",c,e),p[x+1]=1-J(u,i,"y","z",c,n);break;case 1:u.set(-1,0,0),p[x+0]=1-J(u,i,"z","y",c,e),p[x+1]=1-J(u,i,"y","z",c,n);break;case 2:u.set(0,1,0),p[x+0]=1-J(u,i,"x","z",c,t),p[x+1]=J(u,i,"z","x",c,e);break;case 3:u.set(0,-1,0),p[x+0]=1-J(u,i,"x","z",c,t),p[x+1]=1-J(u,i,"z","x",c,e);break;case 4:u.set(0,0,1),p[x+0]=1-J(u,i,"x","y",c,t),p[x+1]=1-J(u,i,"y","x",c,n);break;case 5:u.set(0,0,-1),p[x+0]=J(u,i,"x","y",c,t),p[x+1]=1-J(u,i,"y","x",c,n);break}}static fromJSON(t){return new Xe(t.width,t.height,t.depth,t.segments,t.radius)}}function $n(o){const t=se(15238),n=De/Ae,e=new vt,a={value:0},c=new Q({uniforms:{rock:{value:o.rock},carving:{value:o.relic},time:a},vertexShader:`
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
    `,fragmentShader:ee+`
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
    `}),r=new qe(new Xe(1,1,1,2,.084),c,82),l=new qe(new Nt(.58,1),c,180);r.count=l.count=0,e.add(r,l);const s=new ut,i=384,h=256,f=new Uint8Array(i*h),d=new mt(f,i,h,gt);d.minFilter=d.magFilter=$e;function p(u,v,m){const x=i*(u/6+.5),w=h*(v/4),M=m*i/6,z=Math.max(0,Math.floor(x-M)),b=Math.max(0,Math.floor(w-M));for(let C=b;C<Math.min(h,w+M);C++)for(let k=z;k<Math.min(i,x+M);k++){const D=Math.hypot(C-w,k-x)/M,S=C*i+k;f[S]=Math.max(f[S],245*E(1.32-1.32*D))}}function g(u,v,m,x,w){s.position.set(v,m,x),s.rotation.set((t()-.5)*.19,(t()-.5)*.21,w,"ZYX"),s.updateMatrix(),u.setMatrixAt(u.count++,s.matrix),x<.35&&p(v+.026,m-.028,Math.max(s.scale.x,s.scale.y)*1.24)}for(let u=0;u<16;u++){const v=2*Math.PI*u/16,m=.431+t()*.026;s.scale.set(.273,.169,.14+t()*.067),g(r,m*Math.cos(v),n+m*Math.sin(v),t()*.066,v)}for(const[u,v,m]of[[-1.12,1.73,4],[1.24,1.56,3],[-1.9,2.63,3],[1.83,2.48,5]]){const x=t()*.5;for(let w=0;w<m;w++){const M=w===0?.47:.316;s.scale.set(M,M,.244),g(r,u+.012*w,v,.04+w*.234,x+t()*.06)}s.scale.set(.267,.292,.17),g(l,u+.042,v,.234*m-.05,x)}for(let u=0;u<32;u++){const m=(u%2?-1:1)*(.66+t()*1.42),x=.91+t()*1.73;s.scale.set(.15+t()*.34,.142+t()*.062,.15+t()*.23),g(r,m,x,t()*.081-.023,t()*6.28)}for(let u=0;u<160;u++){const v=.024+.164*t()**2,m=(t()-.5)*3.38,x=.638+v+t()*1.53;s.scale.set(v,v*(.49+t()),v*(.44+t()*.5)),g(l,m,x,.008,t()*6.28)}return d.needsUpdate=!0,{group:e,clock:a,occlusion:d}}const Gn=`
  varying vec4 tint;
  void main() {
    vec2 d = gl_PointCoord - .5;
    float r = dot(d, d);
    float falloff = 1. - smoothstep(.045, .25, r);
    gl_FragColor = vec4(tint.rgb, tint.a * falloff);
  }
`;function Ve(o,t,n=new ie,e=Gn){const a=new xt(n,new Q({uniforms:o,vertexShader:t,fragmentShader:e,depthWrite:!1,depthTest:!1,transparent:!0}));return a.frustumCulled=!1,a.renderOrder=12,a}function Xn(o,t){const n=Ve(t,`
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
  `),e=new ne(new Float32Array(Re*3),3),a=new ne(new Float32Array(Re*2),2);n.geometry.setAttribute("position",e.setUsage(Te)),n.geometry.setAttribute("sediment",a.setUsage(Te));const c=Ve(t,`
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
  `,n.geometry,ee+`
    varying vec4 fog;
    varying vec2 drift;
    void main() {
      vec2 d = gl_PointCoord - .5;
      float body = 1. - smoothstep(.0, .235, dot(d, d));
      float eddy = noise(d * 4.3 + drift) + .39 * noise(d * 11. - drift);
      gl_FragColor = vec4(fog.rgb, fog.a * body * eddy);
    }
  `);c.renderOrder=11;const r=se(1816),l=new ne(Float32Array.from({length:14500*3},r),3),s=Ve(t,`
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
  `);s.geometry.setAttribute("position",l);function i(h,f){if(s.visible=!f&&h>0&&h<1,c.visible=n.visible=!f&&h<1&&o.count>0,!!n.visible){for(let d=0;d<o.count;d++){const p=o.grains[d];e.setXYZ(d,p.x,p.y,p.z),a.setXY(d,p.size,p.mass)}n.geometry.setDrawRange(0,o.count),e.needsUpdate=a.needsUpdate=!0}}return{grains:n,spray:s,plume:c,update:i}}const Zn=`varying vec2 uv0;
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
`,Qn=`varying vec2 ground;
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
`;function Kn(o,t){const n=new vt;n.name="Lake bed",n.rotation.x=-Math.PI/2,n.scale.setScalar(Ae);const e=new mt(t.field,t.columns,t.rows,gt);e.minFilter=e.magFilter=$e;const a=Yn(),c=$n(o),r={shadows:{value:c.occlusion},rays:{value:a.map},mass:{value:e},packedHeight:{value:Mt},texel:{value:new $(1/t.columns,1/t.rows)},grain:{value:o.grit},sand:{value:o.sediment},galaxy:{value:o.space},pixels:{value:1},viewport:{value:new $},time:{value:0},aspect:{value:1},foot:{value:De/Ae},tip:{value:new $},pointer:{value:new $},presence:{value:0},wash:{value:0},washEnd:{value:Ce},flight:{value:0}},l=new oe(new Le(12,4),new Q({uniforms:r,vertexShader:`
      varying vec2 ground;
      void main() {
        ground = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:ee+Qn}));l.position.z=-.28;const s=new oe(new Le(16,16,256,256),new Q({uniforms:r,transparent:!0,depthWrite:!0,vertexShader:`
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
    `,fragmentShader:ee+Zn}));s.name="Silt",s.renderOrder=-5;const i=Xn(t,r);let h=innerWidth/innerHeight,f=et(o,h);n.add(l,f.mesh,s,c.group,i.plume,i.grains,i.spray);let d=-1;function p(g,u,v,m,x){const{time:w,height:M,width:z,journey:b,reduced:C}=u,k=z/M;if(n.position.set(0,x,De),n.visible=b.position>b.last-2.7,!n.visible)return;h!==k&&(h=k,n.remove(f.mesh),f.dispose(),f=et(o,k),n.add(f.mesh)),d!==t.version&&(d=t.version,e.needsUpdate=!0);const D=E(b.flight/Ce);c.group.visible=b.sink<.89,c.clock.value=w,r.time.value=w,r.aspect.value=k,r.flight.value=b.flight,r.tip.value.set(.5+.5*v.tip.x,.5+.5*v.tip.y),r.pointer.value.copy(u.pointer),r.presence.value=v.presence*P(b.sink,.83,.99),r.viewport.value.copy(m),r.pixels.value=E(m.y/900,.67,2.5),r.wash.value=D,s.visible=D<1,s.visible&&a.draw(g,w,k),i.update(D,C||b.sink<.92),l.visible=f.mesh.visible=b.sink>.48&&(t.cleared>0||b.flight>0),f.mesh.visible&&f.update(w,b.flight,u.pointer,C)}return{floor:n,update:p}}const Jn=""+new URL("anchor-46060OD2.glb",import.meta.url).href,eo=""+new URL("jellyfish-C53TUBST.glb",import.meta.url).href,to=""+new URL("flora-URO89E2r.bin",import.meta.url).href,no=""+new URL("matcap-BgZwIt9D.jpg",import.meta.url).href,oo=""+new URL("glass-normal-CjfesBV1.png",import.meta.url).href,ao=""+new URL("grain-normal-DNEYELB7.webp",import.meta.url).href,so=""+new URL("skyline-BAJAFfsc.webp",import.meta.url).href;async function io(o){const{scene:t}=await new ht().loadAsync(o),n=t.children[0];if(!(n instanceof oe)||!(n.geometry instanceof ie))throw new Error("模型缺少网格");return n.geometry}async function ro(){const o=await fetch(to);if(!o.ok)throw new Error("无法加载花朵点云");const t=await o.arrayBuffer(),n=new Uint8Array(t),e=new Int16Array(t),a=10,c=n.length/a;if(!Number.isInteger(c))throw new Error("花朵点云数据不完整");const r=new Float32Array(c*3),l=new Uint8Array(c*4);for(let i=0;i<c;i++){const h=i*a;for(let f=0;f<3;f++)r[i*3+f]=e[h/2+f]/512;l.set(n.subarray(h+6,h+a),i*4)}const s=new ie;return s.setAttribute("position",new ne(r,3)),s.setAttribute("tint",new ne(l,4,!0)),s}async function co(){const o=new Ot,[t,n,e,a,c]=await Promise.all([new ht().loadAsync(Jn),io(eo),ro(),Promise.all(ae.map(p=>o.loadAsync(p.cover))),Promise.all([no,oo,ao,Pt,Ct,Dt,so].map(p=>o.loadAsync(p)))]),[r,l,s,i,h,f,d]=c;for(const p of[s,l])p.wrapS=p.wrapT=$t;for(const p of[i,f])p.wrapS=p.wrapT=dt;return{anchor:t.scene,bell:n,flora:e,covers:a,metal:r,normal:l,grit:s,sediment:i,space:en,relic:h,rock:f,skyline:d}}const At=new ie;At.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3));function ye(o,t,n=!1){const e=new Q({uniforms:o,vertexShader:`
      varying vec2 uv0;
      void main() {
        uv0 = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position, 1.);
      }
    `,fragmentShader:t,transparent:n,depthTest:!1,depthWrite:!1}),a=new oe(At,e);return a.frustumCulled=!1,a.renderOrder=n?10:-10,a}const lo=`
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
`,po=`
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
`,ho=`varying vec2 uv0;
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
`;function fo(o,t){const n=new wt,e={water:{value:t},grit:{value:o.grit},film:{value:o.covers[0]},origin:{value:new $},pointer:{value:new $},time:{value:0},phase:{value:0},aspect:{value:1}},a=Vn();n.add(ye(e,ee+ho),a.mesh);const c=new Le(1,1,80,48),r=new $,l=new $,s=new yt,i=new Xt(0,0,0,"ZYX"),h=Math.PI/180,f=o.covers.map(p=>{const g={behind:{value:t},film:{value:p},grain:e.grit,time:e.time,viewport:{value:r},resolution:{value:l},frame:{value:new $},center:{value:new $},orientation:{value:new Gt},anchor:{value:new $},crop:{value:new $},hover:{value:new $},aspect:{value:1},focalLength:{value:1},opacity:{value:1},progress:{value:0},strength:{value:0},shine:{value:0},focus:{value:0}},u=new oe(c,new Q({uniforms:g,vertexShader:lo,fragmentShader:ee+po,transparent:!0,depthTest:!1,depthWrite:!1,side:Ne,forceSinglePass:!0}));return u.frustumCulled=!1,n.add(u),{mesh:u,uniforms:g}});function d(p,g,u,v){const{width:m,height:x,time:w,journey:M,pointer:z}=p,{origin:b,selected:C,dive:k}=M;if(l.copy(v),r.set(m,x),e.time.value=w,e.pointer.value.set(z.x,z.y),e.phase.value=k,e.aspect.value=m/x,M.inProject){const D=g[C].pose;e.film.value=o.covers[C],e.origin.value.set(E(.5+(D.x+(b.x-.5)*D.width*.7)/m),E(.5-(D.y+(b.y-.5)*D.height*.7)/x))}f.forEach(({mesh:D,uniforms:S},I)=>{const{pose:_,hover:V,alpha:Y,bend:y,reveal:A,distance:F}=g[I];if(D.visible=Y>.001,!D.visible)return;D.renderOrder=C===I?15:10-F,S.center.value.set(_.x,_.y),S.frame.value.set(_.width,_.height),i.set(_.pitch*h,_.yaw*h,_.roll*h),S.orientation.value.setFromMatrix4(s.makeRotationFromEuler(i)),S.focalLength.value=_.focal,S.hover.value.set(V.x,-V.y),S.aspect.value=_.width/_.height;const W=S.film.value.image,R=S.aspect.value*W.height/W.width;S.crop.value.set(Math.min(1,R),Math.min(1,1/R)),S.anchor.value.set(.5+(b.x-.5)*.64,.5-(b.y-.5)*.64),S.opacity.value=Y,S.progress.value=A,S.strength.value=y,S.shine.value=V.strength,S.focus.value=1-P(F,.1,1.1)}),a.update(p,u)}return{scene:n,update:d}}const uo=`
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
`,vo=`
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
`,tt=`varying vec3 nWorld, point, surface, localNormal;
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
`,je={y:5.91,radius:.704,stock:.214},nt={half:2.045,stock:.42},Tt=2*(nt.half-nt.stock),mo=je.y+je.radius-je.stock+Tt/2,ot=10,at=`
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
`;function He(o,t){const n=o.getObjectByName(t);if(!(n instanceof oe)||!(n.geometry instanceof ie))throw new Error("船锚模型缺少部件 "+t);return n}function go(o){const t=o.anchor;t.rotation.set(...ze.rotation);const n={value:0},e={time:n,grit:{value:o.grit},rock:{value:o.rock}},a=new Q({uniforms:e,vertexShader:at,fragmentShader:ee+tt});He(t,"Iron").material=a,He(t,"Scale").material=new Q({uniforms:e,defines:{ENCRUSTED:1},vertexShader:at,fragmentShader:ee+tt});const c=He(t,"Cable");c.removeFromParent();const r=new qe(c.geometry,a,ot);r.name="Wrought iron chain",r.frustumCulled=!1,t.add(r);const l=new yt;function s(i,h){const{journey:f,pointer:d}=i,p=i.time*.33;if(n.value=i.time,t.visible=f.sink<.88,!!t.visible){t.position.y=h+ze.offset;for(let g=0;g<ot;g++){const u=P(g,0,6),v=p-.24*g+.64*f.position,m=u*(-1.32+.56*Math.sin(v)+.28*d.x),x=u*(.58*Math.cos(v*.83)+.13*d.y),M=(g%2?-1:1)*Math.PI/4-ze.rotation[1]+.085*Math.sin(v-.41)*u;l.makeRotationY(M),l.setPosition(m,mo+g*Tt,x),r.setMatrixAt(g,l)}r.instanceMatrix.needsUpdate=!0}}return{group:t,update:s}}const xo=`varying vec2 uv0;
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
`,wo=`attribute vec4 tint;
uniform float time, travel, pixels, aspect;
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
  gl_PointSize = max(1., size * depth * pixels * (.89 + .49 * pressure));
}
`,yo=`uniform float time, travel, pixels, aspect, sink;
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
`,st=[{x:-.745,y:1.38,z:.55,size:1.32,phase:.1,tint:[.36,.86,1]},{x:.73,y:2.05,z:-1.2,size:.91,phase:3.1,tint:[.56,.73,1]},{x:-.54,y:-4.25,z:-2.7,size:.98,phase:5.3,tint:[.86,.57,1]},{x:.73,y:-3.5,z:.12,size:1.2,phase:1.7,tint:[.4,.83,1]},{x:-.83,y:5.57,z:-3.2,size:.66,phase:2.3,tint:[.68,.76,1]},{x:.55,y:6.3,z:-2.5,size:.65,phase:1.14,tint:[.68,.8,1]}];function bo(o,t){const n=new te,e={value:0},a=st.map(c=>{const r=new Q({vertexShader:uo,fragmentShader:vo,transparent:!0,depthWrite:!1,uniforms:{uMatcap:{value:t.metal},uNormalMap:{value:t.normal},uPhase:{value:c.phase},uTime:e,uTint:{value:new te().fromArray(c.tint)},uPointer:{value:n},uOpacity:{value:1}}}),l=new oe(t.bell,r);return l.frustumCulled=!1,l.renderOrder=5,o.add(l),l});return(c,r,l)=>{const{journey:s,width:i,height:h,time:f}=c,d=i/h,p=Math.min(s.position,s.last)*_t,g=p*.98;e.value=f,n.set(r.x,r.y,l),a.forEach((u,v)=>{const m=st[v],x=f*2.58+m.phase,w=f*.26+g*.24+m.phase,M=Kt.euclideanModulo(m.y+g+f*.122+5.3,14.8)-5.3,z=1-m.z/10,b=Math.sin(w)*.047+Math.cos(w*.54)*.039,C=(m.x+b)*4.41*d,k=M-.091*Math.cos(x)+Math.sin(w)*.17+.53*P(d,1.14,.49);u.position.set(C*z,k*z-p,m.z+Math.sin(w*.87)*.27),u.rotation.set(.14*Math.sin(w)-.04,w*.75,-.12*Math.cos(w)),u.scale.setScalar(m.size*E(.59+d*.285,.65,1)),u.material.uniforms.uOpacity.value=P(k,-5.1,-3.85)*P(k,8.25,6.4)*(1-P(s.sink,.3,.73)),u.visible=u.material.uniforms.uOpacity.value>.001})}}function ko(){const o=se(1081),t=Float32Array.from({length:1700*3},o),n=new ie;return n.setAttribute("position",new ne(t,3)),n}function Mo(o){const t=new wt,n=new Zt(Wt,1,.08,95),e={time:{value:0},travel:{value:0},sink:{value:0},aspect:{value:1},pixels:{value:1},pointer:{value:new $},wake:{value:new Qt},grit:{value:o.grit},skyline:{value:o.skyline},immersion:{value:0}};function a(h,f){const d=new Q({uniforms:e,vertexShader:f,fragmentShader:`
        varying vec4 pearl;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float r2 = dot(p, p);
          float ring = smoothstep(.55, .79, r2) * .13;
          float light = exp(-5.4 * r2) + .23 + ring;
          gl_FragColor = vec4(pearl.rgb * light, pearl.a * (1. - smoothstep(.57, 1., r2)));
        }
      `,transparent:!0,blending:Oe,depthWrite:!1}),p=new xt(h,d);return p.frustumCulled=!1,t.add(p),p}const c=a(o.flora,wo);c.renderOrder=-2,c.scale.set(.92,.94,.78);const r=a(ko(),yo);r.renderOrder=8;const l=go(o),s=bo(t,o);t.add(ye(e,ee+xo),l.group);function i(h,f,d,p,g){const{time:u,journey:v,width:m,height:x,pointer:w}=h,{position:M,last:z,sink:b}=v,C=pt(v),k=1-P(v.immersion,.03,1);n.position.set(C.x,C.y+k*6.3,C.z+k*1.7),n.rotation.set(C.pitch-k*.22,C.yaw,C.roll,"YXZ");const D=Et(m/x,C.anchor);(n.aspect!==m/x||n.zoom!==D)&&(n.zoom=D,n.aspect=m/x,n.updateProjectionMatrix()),e.time.value=u,e.travel.value=M-3*k,e.immersion.value=v.immersion,e.sink.value=b,e.aspect.value=n.aspect,e.pixels.value=E(g/985,.64,2),e.pointer.value.set(w.x,w.y),e.wake.value.set(f.x,f.y,d,p);const S=M/Math.max(1,z);return c.rotation.y=Math.sin(S*5.8+.45)*.47+w.x*.12,c.position.set(.4-w.x*.47,C.columnY-12+S*24-w.y*.23,-4.4),c.visible=b<.8,r.visible=b<1,l.update(h,C.floorY),s(h,f,d),C}return{scene:t,camera:n,update:i}}const zo=`varying vec2 uv0;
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
`;async function So(o,t){const n=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 不可用");const e=await co(),a=new Bt({canvas:o,context:n,alpha:!0,premultipliedAlpha:!1}),c=new ft,r=new $,l=Mo(e),s=new Se(1,1),i=new Se(1,1,{depthBuffer:!1}),h=fo(e,s.texture),f=Kn(e,t);l.scene.add(f.floor);const d=new Se(1,1,{depthBuffer:!1,minFilter:$e}),p=d.clone(),g={source:{value:i.texture},glow:{value:p.texture},sink:{value:0},immersion:{value:1},depth:{value:0},clock:{value:0},aspect:{value:1},speed:{value:0},px:{value:new $}},u=ye(g,ee+zo),v=g.source,m=ye({source:v,px:g.px},`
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
  `),x=ye({source:{value:d.texture},px:g.px},`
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
  `);let w=1,M=0,z=0;function b(){const k=Math.min(devicePixelRatio,2,Math.sqrt(28e5/(innerWidth*innerHeight)));a.setPixelRatio(k*w),a.setSize(innerWidth,innerHeight,!1),a.getDrawingBufferSize(r),s.setSize(r.x,r.y),i.setSize(r.x,r.y),d.setSize(Math.ceil(r.x/4),Math.ceil(r.y/4)),p.setSize(d.width,d.height),g.px.value.set(1/r.x,1/r.y)}function C(k,D,S,I){const{journey:_,dt:V,reduced:Y}=k;z=Math.max(0,z+(V>.046?1:-.3)),z>38&&w>.68&&(w*=.86,z=0,b()),g.sink.value=_.sink,g.immersion.value=_.immersion,g.depth.value=_.position,g.clock.value=k.time,g.aspect.value=k.width/k.height,g.speed.value=Y?0:E((_.position-M)/(V*3),-1,1),M=_.position;const y=l.update(k,S.tip,S.presence,S.speed,r.y);f.update(a,k,S,r,y.floorY),a.setRenderTarget(s),a.render(l.scene,l.camera),_.sink<.96?(h.update(k,D,I,r),a.setRenderTarget(i),a.render(h.scene,c),v.value=i.texture):v.value=s.texture,a.setRenderTarget(d),a.render(m,c),a.setRenderTarget(p),a.render(x,c),a.setRenderTarget(null),a.render(u,c)}return b(),tn(a,[e.skyline,e.grit,e.metal,e.normal,...e.covers,e.sediment,e.relic,e.rock]),{draw:C,resize:b}}class Po{constructor(){T(this,"tip",{x:0,y:0});T(this,"camera",{x:0,y:0});T(this,"active",!1);T(this,"samples",[]);T(this,"presence",0);T(this,"speed",0)}track(t){var e;if(!t.isPrimary)return;const n=(e=t.getCoalescedEvents)==null?void 0:e.call(t);for(const a of n!=null&&n.length?n:[t]){const c=2*a.clientX/innerWidth-1,r=1-2*a.clientY/innerHeight,l=Math.hypot((c-this.tip.x)*innerWidth,(r-this.tip.y)*innerHeight);this.active&&(this.speed=Math.max(this.speed,E(l/60))),this.tip.x=c,this.tip.y=r,this.samples.push({x:c,y:r,begin:!this.active,tap:t.type==="pointerdown",time:a.timeStamp}),this.active=!0}}release(){this.active=!1}update(t,n,e,a){const c=this.active&&!a?1:0;this.camera.x=a?0:le(this.camera.x,this.tip.x*c,5.4,e),this.camera.y=a?0:le(this.camera.y,this.tip.y*c,5.4,e),this.presence=a?0:le(this.presence,c,17,e),this.speed*=Math.exp(-e*6.8);const r=this.samples;this.samples=[];for(const l of r)l.time=n-E((t-l.time)/1e3,0,e);return r}}const L=new pn(ae.length),Co=Z.floor-.26,ke=L.last+(L.floor-L.last)*ze.sink,we=(Co-Z.works)/L.floor;function ce(o){Me(o===L.floor?Z.floor:Z.works+o*we)}async function _o(){const o=new Un(innerWidth/innerHeight),t=new Po,n=Mn({href:Ge,seek:ce,open:(p,g)=>e.open(p,g),close:()=>e.close()}),e=Cn(L,()=>ce(L.position),n.project),a=An();zn();const c=U("#world"),r=await So(c,o).catch(p=>(console.warn("使用平面预览",p),Pe.classList.add("flat"),In(c,o)));let l=-1,s=!1,i=0;const h=U("#stage");function f(p){L.inProject?e.close():L.atFloor||L.flight>0?Me(p>0?Z.stars:Z.works+ke*we):L.position>=L.last-.01&&(p>0?L.position<ke-.01:L.position>ke+.01)?ce(ke):L.position<.1&&p<0?Me(Z.dive):(L.step(p),ce(L.target))}U("#home").onclick=U("#again").onclick=()=>{o.reset(),s=!1,ce(0)},U("#surface").onclick=()=>ce(L.last),U("#brush").onclick=()=>{L.atFloor||ce(L.floor),l=0};const d=U("#socket");return d.onclick=U("#release").onclick=()=>Me(Z.stars),U("#next").onclick=U("#descend").onclick=()=>f(1),U("#previous").onclick=()=>f(-1),h.onpointermove=h.onpointerdown=p=>{if(t.track(p),p.target instanceof Element&&p.target.closest("button")){o.release();return}L.nearBed&&l<0&&(o.stroke({x:p.clientX/innerWidth,y:1-p.clientY/innerHeight},p.type==="pointerdown"),i=1)},h.onpointerleave=h.onpointercancel=h.onpointerup=()=>{t.release(),o.release()},h.addEventListener("wheel",p=>{L.inProject&&!p.ctrlKey&&(p.preventDefault(),e.close())},{passive:!1}),window.addEventListener("keydown",p=>{!Fe.inert&&p.key==="Escape"&&e.close()}),Pe.classList.add("ready"),{step:f,sound:a.setEnabled,draw({x:p,destination:g,time:u,dt:v,reduced:m,resized:x}){x&&(o.resize(innerWidth/innerHeight),r.resize()),L.immersion=Vt(p,jt.works[0],Z.works);const w=Ht(p);L.exposed=s||w>0;const M=Math.min(L.floor,(p-Z.works)/we)+(L.end-L.floor)*w,z=Z.works+L.position*we;if(L.inProject&&Math.abs(g-z)>.12*we&&e.close(),L.seek(M,!0),L.update(v,m),Fe.toggleAttribute("data-reading",L.inProject),L.nearBed){const D=Ut(p,innerWidth/innerHeight,0,0,0,!0);d.style.left=D.u*100+"%",d.style.top=D.v*100+"%"}if(l>=0&&L.atFloor){l=m?1:Math.min(1,l+v*1.15);const D=.09+.82*P(l,0,1);m&&o.stroke({x:.09,y:.55}),o.stroke({x:D,y:.55+Math.sin(D*Math.PI*2)*.1}),i=1}(l===1||!L.nearBed&&g!==Z.floor)&&(l=-1,o.release()),o.update(v);const b=E(o.cleared/(Tn*E(innerWidth/innerHeight*1.4,.62,1)));b>=1&&(s=!0,L.exposed=!0),(L.flight>=Ye||L.sink<.7)&&(s||o.cleared>0)&&(o.reset(),s=!1),i*=Math.exp(-v*5),a.update(L,i,v);const C=t.update(performance.now(),u,v,m),k={width:innerWidth,height:innerHeight,dt:v,time:u,reduced:m,pointer:t.camera,journey:L};Pe.style.setProperty("--interface",String(P(p,26.62,Z.works))),r.draw(k,n.update(k,b),t,C)},sleep(){Fe.removeAttribute("data-reading"),L.inProject&&(e.close(),L.update(1,!0),location.hash.startsWith("#anime/")||(document.title=it))}}}export{_o as start};
