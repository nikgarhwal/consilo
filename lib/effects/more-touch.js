// More reactions: mouse, buttons, scrolling and lines
const hand='<svg class="gh" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 2l13 8-6 1.4L7 17z" fill="#111" stroke="#fff" stroke-width="1.3"/></svg>',handCss='.gh{position:absolute;left:0;top:0;width:24px;height:24px;z-index:9;pointer-events:none}';
const at=(r,t)=>{const m=U.pointer(r),g=r.querySelector('.gh'),W=r.clientWidth,H=r.clientHeight,x=(m?m[0]:.5+Math.sin(t*1.1)*.34)*W,y=(m?m[1]:.5+Math.sin(t*1.7+1)*.3)*H;if(g){g.style.opacity=m?0:1;g.style.transform=`translate(${x}px,${y}px)`}return[x,y]};

effect({id:'spotlight',group:'pointer',name:'Spotlight',also:'flashlight torch light follow mouse',what:'A pool of light follows the mouse over a dimmed page.',use:'Mystery, theatre, games, dark designs.',avoid:'Pages people need to read quickly.',for:['web'],
c:[['size','Size of the light','How wide the pool of light is',60,400,170,'px'],['dark','Darkness','How dim everything else is',10,90,50,'%']],
html:'<p class="big">Look around</p><small>Something is hidden here</small><i class="sp"></i>'+hand,css:handCss+'.big{font-size:1.5em}.sp{position:absolute;inset:0}',
js(r){const s=r.querySelector('.sp');return(t,v)=>{const[x,y]=at(r,t);s.style.background=`radial-gradient(circle at ${x}px ${y}px,transparent ${v.size*.2}px,rgb(0 0 0/${v.dark/100}) ${v.size*.6}px)`}},
say:v=>`On computers, the page is dimmed by ${v.dark}% and a soft pool of light about ${v.size}px wide follows the mouse. Text must stay readable even in the dimmed parts. Without a mouse the page is fully lit.`});

effect({id:'trail',group:'pointer',name:'Mouse trail',also:'cursor trail sparkles dots tail',what:'A tail of dots follows the mouse and fades.',use:'Playful sites, children, artists.',avoid:'Shops and forms.',for:['web'],
c:[['n','Length','How many dots are in the tail',4,40,18,'dots'],['size','Size','How big the first dot is',4,40,16,'px']],
html:'<p>Move the mouse</p><canvas></canvas>'+hand,css:handCss+'canvas{position:absolute;inset:0;width:100%;height:100%}',
js(r){const g=U.canvas(r),L=[];return(t,v)=>{const p=at(r,t),{x,W,H}=g();L.unshift(p);L.length=Math.min(L.length,v.n*2);x.clearRect(0,0,W,H);for(let i=0;i<L.length;i+=2){const k=1-i/L.length;x.globalAlpha=k*.8;x.fillStyle=i%4?U.col(r,'--accent2'):U.col(r,'--accent');x.beginPath();x.arc(L[i][0],L[i][1],v.size*.5*k+.5,0,7);x.fill()}}},
say:v=>`On computers, a tail of ${v.n} dots in the two accent colours follows the mouse. The first is ${v.size}px wide, and they get smaller and fade behind it. Leave it out on touch screens.`});

effect({id:'edge-glow',group:'pointer',name:'Edges light up',also:'border glow hover card gradient follow',what:'The edge of a panel lights up where the mouse is near.',use:'Rows of panels on dark or quiet designs.',avoid:'Mixing it with many other effects.',for:['web','app'],
c:[['w','Edge','How thick the lit edge is',1,8,2,'px'],['size','Size of the light','How far along the edge it reaches',60,500,220,'px']],
html:'<div class="g"><div class="c">One</div><div class="c">Two</div><div class="c">Three</div><div class="c">Four</div></div>'+hand,css:handCss+'.g{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:80%;height:74%}.c{position:relative;border-radius:min(var(--r),16px);background:var(--card);display:grid;place-items:center;font-size:13px}.c i{position:absolute;inset:0;border-radius:inherit}',
ring:(i,x,y,v,k,z=1)=>css(i,{padding:v.w*z+'px',background:`radial-gradient(circle at ${x}px ${y}px,${k},transparent ${v.size*z}px)`,mask:'linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)'}),
js(r){const C=[...r.querySelectorAll('.c')];C.forEach(c=>c.append(document.createElement('i')));return(t,v)=>{const[x,y]=at(r,t);C.forEach(c=>{const g=c.parentElement;this.ring(c.querySelector('i'),x-g.offsetLeft-c.offsetLeft+g.offsetLeft,y-c.offsetTop,{...v,size:v.size*.45},U.col(r,'--accent'))})}},
say:v=>`On computers, the ${v.w}px edge of every panel lights up in the main colour near the mouse, reaching about ${v.size}px, so neighbouring panels glow together. Keyboard focus lights the whole edge.`});

effect({id:'confetti',group:'controls',name:'Confetti',also:'celebrate party burst success',what:'Paper pieces burst out of the button when it is pressed.',use:'A finished order, a birthday, a good result.',avoid:'Every click. Keep it for good news.',for:['web','app','video','social'],
c:[['n','Pieces','How many fly out',10,160,60,'pieces'],['power','Power','How far they fly',40,400,170,'px']],
html:'<b class="bt">We did it</b><canvas></canvas>',css:'.bt{background:var(--accent);color:var(--on);padding:.7em 1.3em;border-radius:min(var(--r),40px)}canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
draw(x,p,X,Y,v,c,z=1){for(let i=0;i<v.n;i++){const a=-1.57+(U.rnd(i)-.5)*2.6,s=(.4+U.rnd(i+7)*.8)*v.power*z,q=U.ease(U.clamp(p/1.1)),px=X+Math.cos(a)*s*q,py=Y+Math.sin(a)*s*q+p*p*70*z,k=1-U.clamp((p-1.2)/.7);if(k<=0)continue;x.save();x.globalAlpha=k;x.translate(px,py);x.rotate(p*6*(U.rnd(i+2)-.5)*3+i);x.fillStyle=[c[3],c[4],c[2],'#ffc93c'][i%4];x.fillRect(-4*z,-2.5*z,8*z,5*z*Math.abs(Math.cos(p*7+i))+.6);x.restore()}},
js(r){const g=U.canvas(r);return(t,v)=>{const{x,W,H}=g();x.clearRect(0,0,W,H);this.draw(x,t%2.8,W/2,H*.5,{...v,power:v.power*.6},[0,0,U.col(r,'--ink'),U.col(r,'--accent'),U.col(r,'--accent2')])}},
say:v=>`When the main button is pressed and it worked, about ${v.n} small pieces of paper in the palette colours burst out of it, fly up to ${v.power}px and fall within two seconds.`});

effect({id:'done-tick',group:'controls',name:'Button says done',also:'success check mark tick button complete',what:'The button shrinks to a circle and draws a tick.',use:'Sending a form, adding to a basket.',avoid:'Buttons that only open another page.',for:['web','app'],
c:[['time','Time','How long the change takes',.2,1.5,.5,'seconds'],['hold','Tick stays','How long the tick is shown',.6,4,1.4,'seconds']],
html:'<b class="bt">Send it</b>',css:'.bt{background:var(--accent);color:var(--on);padding:.8em 1.5em;border-radius:min(var(--r),40px);display:inline-block}',
go(b){const o=b.innerHTML,W=b.offsetWidth,H=b.offsetHeight,r0=getComputedStyle(b).borderRadius;css(b,{width:W+'px',height:H+'px',padding:0,display:'inline-grid',placeItems:'center',overflow:'hidden',whiteSpace:'nowrap',position:'relative'});let on=null;return(t,v)=>{const T=2+v.time*2+v.hold,p=t%T,k=p<1.2?0:p<1.2+v.time?U.smooth((p-1.2)/v.time):p<1.2+v.time+v.hold?1:1-U.smooth(U.clamp((p-1.2-v.time-v.hold)/v.time)),d=k>.5;b.style.width=W+(H-W)*k+'px';b.style.marginInline=(W-H)*k/2+'px';b.style.borderRadius=k>.05?H+'px':r0;if(on!==d){on=d;b.innerHTML=d?'<svg viewBox="0 0 24 24" width="1.7em" height="1.7em" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" stroke-dasharray="1" d="M5 12.500l5 5 9-11"/></svg>':o}const q=b.querySelector('path[pathLength]');if(d&&q)q.style.strokeDashoffset=1-U.clamp((p-1.2-v.time*.6)/.35)}},
js(r){return this.go(r.querySelector('.bt'))},
say:v=>`After the button is pressed and it worked, it shrinks to a circle in ${v.time} seconds, draws a tick, and changes back after ${v.hold} seconds. Say the result in text too, so that screen readers hear it.`});

effect({id:'fill-button',group:'controls',name:'Button fills up',also:'progress button loading fill download',what:'Colour runs through the button while something loads.',use:'Downloads, uploads and saving.',avoid:'Things that take less than a second.',for:['web','app'],
c:[['time','Time','How long it takes to fill',.6,8,2.6,'seconds'],['dark','Contrast','How different the filled part is',10,70,32,'%']],
html:'<b class="bt">Download</b>',css:'.bt{background:var(--accent);color:var(--on);padding:.8em 1.5em;border-radius:min(var(--r),40px);display:inline-block}',
go(b){const i=document.createElement('i');css(i,{position:'absolute',inset:0,transformOrigin:'0 50%',background:'#000',pointerEvents:'none'});css(b,{position:'relative',overflow:'hidden'});b.append(i);return(t,v)=>{const p=(t%(v.time+1.2))/v.time;i.style.opacity=v.dark/100;i.style.transform=`scaleX(${1-U.clamp(p)})`}},
js(r){return this.go(r.querySelector('.bt'))},
say:v=>`While something loads, the button fills from left to right over the real loading time (about ${v.time} seconds here). The part that is still to come is ${v.dark}% darker. Show the percentage in words for screen readers.`});

effect({id:'toast',group:'controls',name:'Little message',also:'toast notification snackbar popup',what:'A small message slides in at the edge and leaves again.',use:'Saved, sent, added to the basket.',avoid:'Anything people must not miss.',for:['web','app'],
c:[['words','Words','What the message says','text',60,'Saved. You can undo this.'],['stay','Time on screen','How long it stays',1,8,2.6,'seconds']],
html:'<div class="ts"></div>',css:'.ts{position:absolute;left:50%;bottom:16px;background:var(--ink);color:var(--card);padding:10px 14px;border-radius:min(var(--r),14px);font-size:13px;white-space:nowrap}',
go:e=>{let L='';return(t,v)=>{if(L!=v.words){L=v.words;e.textContent=L||'Your message'}const p=t%(v.stay+1.6),k=U.ease(U.clamp(p/.45))*(1-U.ease(U.clamp((p-v.stay-.45)/.4)));e.style.transform=`translate(-50%,${(1-k)*240}%)`;e.style.opacity=Math.min(1,k*3)}},
js(r){return this.go(r.querySelector('.ts'))},
say:v=>`Short messages such as “${v.words}” slide in at the bottom of the screen, stay for ${Math.max(5,v.stay)} seconds or until closed, and slide out. Screen readers announce them.`});

effect({id:'accordion',group:'controls',name:'Open and close',also:'accordion faq expand collapse',what:'Questions open one at a time to show the answer.',use:'Questions and answers, long lists.',avoid:'Hiding things most people need.',for:['web','app'],
c:[['time','Time','How long opening takes',.1,1.2,.35,'seconds']],
html:'<div class="l"><div><b>Do you deliver?</b><p>Yes, every day.</p></div><div><b>Can I return it?</b><p>Within thirty days.</p></div><div><b>Are you open now?</b><p>Until six tonight.</p></div></div>',css:'.l{width:82%}.l>div{border-bottom:1.500px solid color-mix(in srgb,var(--ink) 30%,transparent);padding:7px 0;font-size:13.500px}p{padding:0;text-align:left;font-size:12.500px;height:0;overflow:hidden;transition:height calc(var(--time)*1s)}.o p{height:20px}b:after{content:"+";float:right}.o b:after{content:"−"}',
js(r){const L=[...r.querySelectorAll('.l>div')];return t=>L.forEach((e,i)=>e.classList.toggle('o',Math.floor(t/1.5)%3==i))},
say:v=>`Questions open in ${v.time} seconds to show their answer when clicked, with a plus that becomes a minus. Only one is open at a time. Use real buttons so that it works with a keyboard.`});

effect({id:'scroll-zoom',group:'scroll',name:'Pictures grow',also:'scale on scroll zoom in picture',what:'Pictures grow to full size as they come up the page.',use:'Big, beautiful pictures.',avoid:'Small pictures in a list.',for:['web','app'],
c:[['from','Starting size','How small they begin',30,95,68,'%']],
html:'<div class="c"><i></i></div>',css:'.c{position:absolute;inset:0}i{position:absolute;left:12%;right:12%;height:62%;background:var(--accent);border-radius:min(var(--r),18px)}',
js(r){const i=r.querySelector('i');return(t,v)=>{const p=U.auto(t,2.4);i.style.top=78-p*60+'%';i.style.transform=`scale(${v.from/100+(1-v.from/100)*U.ease(p)})`}},
say:v=>`Pictures start at ${v.from}% of their size when they enter the screen and reach full size by the time they are in the middle, tied to the scrolling.`});

effect({id:'text-fill',group:'scroll',name:'Words light up',also:'text reveal on scroll highlight reading',what:'Pale words become dark one by one as you scroll.',use:'One strong paragraph people should read slowly.',avoid:'Long articles.',for:['web','app'],
c:[['pale','Before','How pale the words are at first',5,60,18,'%'],['soft','Softness','How many words change at once',1,12,4,'words']],
html:'<p class="t">We make fewer things, and we make them well.</p>',css:'.t{font-size:1.2em;line-height:1.35;text-align:left;padding:0 20px}',
go(E){const B=E.flatMap(e=>{e.innerHTML=e.textContent.trim().split(/\s+/).map(w=>`<span>${esc(w)}</span>`).join(' ');return[...e.children]});return(k,v)=>B.forEach((b,i)=>{b.style.opacity=v.pale/100+(1-v.pale/100)*U.clamp((k*(B.length+v.soft)-i)/v.soft)})},
js(r){const f=this.go([r.querySelector('.t')]);return(t,v)=>f(U.auto(t,3),v)},
say:v=>`One important paragraph starts at ${v.pale}% strength. As people scroll, its words become fully dark one after another, about ${Math.round(v.soft)} at a time. All the text is readable without scrolling effects.`});

effect({id:'colour-shift',group:'scroll',name:'Page changes colour',also:'background colour change scroll transition',what:'The background slowly turns to another colour as you scroll.',use:'Stories with a beginning, middle and end.',avoid:'Pages where parts already have strong colours.',for:['web','app'],
c:[['amt','Strength','How far the colour changes',10,100,45,'%']],
html:'<i class="b"></i><div class="w"><b>Morning</b><b>Midday</b><b>Night</b></div>',css:'.b{position:absolute;inset:0}.w{position:absolute;display:grid;gap:70px;text-align:center;font-size:1.3em}',
js(r){const b=r.querySelector('.b'),w=r.querySelector('.w');return(t,v)=>{const p=U.auto(t,3.4);w.style.transform=`translateY(${(0.5-p)*150}px)`;b.style.background=mixc(U.col(r,'--bg'),p<.5?U.col(r,'--accent2'):U.col(r,'--accent'),v.amt/220*Math.abs(p*2-1<0?p*2:1)*1)}},
say:v=>`As people scroll, the page background moves smoothly from its own colour towards the second colour and then the main colour (${v.amt}% strong). Text colour changes with it, so contrast always stays high.`});

effect({id:'speed-lean',group:'scroll',name:'Leans with speed',also:'skew scroll velocity inertia',what:'Everything leans a little when you scroll fast.',use:'Sport, cars, energetic brands.',avoid:'People who get dizzy easily. Keep it small.',for:['web'],
c:[['amt','Lean','How far things lean at most',1,12,4,'°']],
html:'<div class="w"><i></i><i></i><i></i></div>',css:'.w{display:grid;gap:10px;width:70%}i{height:44px;background:var(--accent);border-radius:min(var(--r),14px)}i:nth-child(2){background:var(--accent2)}',
js(r){const w=r.querySelector('.w');return(t,v)=>{const s=Math.sin(t*1.8);w.style.transform=`translateY(${Math.cos(t*1.8)*-34}px) skewY(${s*v.amt}deg)`}},
say:v=>`While people scroll quickly, pictures and panels lean by up to ${v.amt}° in the direction of travel and settle back as soon as the scrolling slows.`});

effect({id:'icon-dance',group:'lines',name:'Icons take turns',also:'animated icons wiggle bounce sequence',what:'Icons hop one after another.',use:'A row of icons that explains something.',avoid:'More than one row at a time.',for:['web','app','video','flyer'],still:'The icons stand still.',
c:[['every','Every','How long between two hops',.3,4,.8,'seconds'],['h','Height','How high they hop',4,60,22,'px']],
html:'<div class="r"><i></i><i></i><i></i><i></i></div>',css:'.r{display:flex;gap:12px}i{width:30px;height:30px;background:var(--accent);border-radius:9px}i:nth-child(2){border-radius:50%;background:var(--accent2)}i:nth-child(3){clip-path:polygon(50% 0,100% 100%,0 100%)}i:nth-child(4){background:var(--accent2);rotate:45deg;scale:.8}',
go:L=>(t,v)=>L.forEach((e,i)=>{const p=(t-i*v.every)%(L.length*v.every+.6),k=p>0&&p<.6?p/.6:0;e.style.translate=`0 ${-Math.sin(k*Math.PI)*v.h}px`;e.style.transform=k?`rotate(${Math.sin(k*Math.PI*2)*14}deg)`:''}),
js(r){return this.go([...r.querySelectorAll('i')])},
say:v=>`Icons in a row hop ${v.h}px one after another, ${v.every} seconds apart, then rest. They do it once when they come into view, or when someone points at them.`});
