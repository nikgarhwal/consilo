// Effects that respond to scrolling. The previews scroll by themselves.
const page=(inner)=>`<div class="win"><div class="scr">${inner}</div><u></u></div>`;
const pageCss='.win{position:relative;width:74%;height:82%;background:var(--card);border-radius:8px;overflow:hidden;box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 22%,transparent)}.win>u{position:absolute;right:4px;top:4px;width:4px;height:26%;border-radius:4px;background:color-mix(in srgb,var(--ink) 45%,transparent)}.scr{position:absolute;inset:0}.ln{height:7px;border-radius:4px;background:color-mix(in srgb,var(--ink) 22%,transparent)}.bx{border-radius:min(var(--r),14px);background:var(--accent)}';
const auto=U.auto;
const bar=(r,p)=>{r.querySelector('.win>u').style.top=4+p*70+'%'};

effect({id:'scroll-box',group:'scroll',name:'Scrollable container',also:'scrollable container horizontal scroll snap overflow',
what:'A box with its own scroll, so a lot fits in a small space.',
use:'A row of products, dates or photos. Try dragging the row.',avoid:'Hiding things everyone needs to see.',
for:['web','app'],
c:[['w','Card width','How wide each card is, which decides how many show',60,180,104,'px'],['gap','Gap','Space between the cards',4,32,12,'px']],
html:'<div class="sc" tabindex="0" aria-label="Sample row that scrolls sideways"><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div></div>',
css:'.sc{display:flex;gap:calc(var(--gap)*1px);overflow-x:auto;width:100%;padding:4px 18px 14px;scroll-snap-type:x proximity;scroll-padding:18px;scrollbar-color:var(--accent) transparent;scrollbar-width:thin}.sc div{flex:0 0 calc(var(--w)*1px);height:92px;border-radius:min(var(--r),20px);background:var(--card);color:var(--ink);display:flex;align-items:end;padding:10px;scroll-snap-align:start}.sc div:nth-child(3n+1){background:var(--accent);color:var(--on)}',
js(r){const s=r.querySelector('.sc');let d=null;s.onpointerdown=e=>{if(e.pointerType=='mouse')d=[e.clientX,s.scrollLeft]};s.onpointermove=e=>{if(d)s.scrollLeft=d[1]-e.clientX+d[0]};s.onpointerup=s.onpointerleave=()=>d=null},
say:v=>`Items sit in a row that scrolls sideways inside its own box. Each card is about ${v.w}px wide with ${v.gap}px between them, and the row gently snaps so a card never stops half cut on the left. The last visible card is partly cut off to show there is more. It works by touch, mouse wheel, dragging and keyboard.`});

effect({id:'pinned',group:'scroll',name:'Pinned section',also:'pinned section animation sticky scrollytelling',
what:'The picture stays in place while the text beside it moves on.',
use:'Explaining a product or a process step by step.',avoid:'Short pages, and more than about five steps.',
for:['web'],
c:[['steps','Steps','How many texts pass while the picture stays',2,5,3,'steps']],
html:page('<div class="bx pic"></div><div class="col"></div>'),
css:pageCss+'.pic{position:absolute;left:8%;top:22%;width:36%;height:56%;display:grid;place-items:center;color:var(--on);font-size:1.5em}.col{position:absolute;left:52%;right:10%;top:0}.st{display:grid;align-content:center;gap:7px;height:100%;position:absolute;left:0;right:0}',
js(r){const c=r.querySelector('.col'),p=r.querySelector('.pic'),w=r.querySelector('.win');let n=0;return(t,v)=>{if(n!=v.steps){n=v.steps;c.innerHTML=Array.from({length:n},(_,i)=>`<div class="st" style="top:0"><b>Step ${i+1}</b><div class="ln"></div><div class="ln" style="width:80%"></div><div class="ln" style="width:55%"></div></div>`).join('')}const H=w.clientHeight,k=auto(t,2+n);c.style.height=H+'px';[...c.children].forEach((e,i)=>e.style.transform=`translateY(${(i-k*(n-1))*H*.8}px)`);const a=Math.round(k*(n-1));p.textContent=a+1;p.style.transform=`rotate(${k*(n-1)*8-6}deg)`;p.style.borderRadius=10+a*14+'%';bar(r,k)}},
say:v=>`One section stays pinned to the screen while people scroll. The picture stays in place and changes with each step, while ${v.steps} short texts pass beside it. After the last step the page scrolls on normally. On phones, stack each picture above its text instead of pinning.`});

effect({id:'reveal',group:'scroll',name:'Reveal on scroll',also:'fade in slide up appear on scroll',
what:'Things fade and slide in as you reach them.',
use:'Guiding the eye down a long page.',avoid:'Every single block. It soon feels slow.',
for:['web','app'],
c:[['dist','Slide distance','How far things travel as they appear',0,80,30,'px'],['time','Time','How long each one takes',.2,1.5,.6,'seconds']],
html:page('<div class="in">'+'<div class="it"><div class="bx"></div><div><div class="ln"></div><div class="ln" style="width:60%"></div></div></div>'.repeat(6)+'</div>'),
css:pageCss+'.in{padding:14px;display:grid;gap:14px}.it{display:grid;grid-template-columns:44px 1fr;gap:12px;align-items:center}.it .bx{height:44px}.it .ln+.ln{margin-top:8px}',
js(r){const I=[...r.querySelectorAll('.it')],n=r.querySelector('.in'),w=r.querySelector('.win'),k=I.map(()=>0);let L=0;return(t,v)=>{const dt=U.clamp(t-L,0,.1);L=t;const p=auto(t,5),H=w.clientHeight,y=p*(I.length*58+14-H+10);n.style.transform=`translateY(${-y}px)`;I.forEach((e,i)=>{const on=14+i*58-y<H-34;k[i]=U.clamp(k[i]+(on?1:-3)*dt/v.time);const q=U.ease(k[i]);e.style.opacity=q;e.style.transform=`translateY(${(1-q)*v.dist}px)`});bar(r,p)}},
say:v=>`Main blocks fade in and slide up by ${v.dist}px over ${v.time} seconds the first time they come into view, then stay. Use it on a few key blocks only, and never on the first screen's text.`});

effect({id:'parallax',group:'scroll',name:'Parallax layers',also:'parallax depth scroll background',
what:'Near things move faster than far things, which gives depth.',
use:'Landscapes, stories, a strong opening picture.',avoid:'Behind text people are reading.',
for:['web','app','social','video'],
c:[['depth','Depth','How different the layer speeds are',10,100,60,'%']],
html:page('<i class="sun"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i>'),
css:pageCss+'.scr{background:color-mix(in srgb,var(--accent2) 45%,var(--card))}i{position:absolute}.sun{width:52px;height:52px;border-radius:50%;background:var(--card);left:60%;top:16%}.h1,.h2,.h3{left:-10%;right:-10%;height:120%;border-radius:50% 60% 0 0/22% 30% 0 0}.h1{top:48%;background:color-mix(in srgb,var(--accent) 45%,var(--card))}.h2{top:62%;background:var(--accent);border-radius:70% 40% 0 0/30% 18% 0 0}.h3{top:80%;background:var(--ink)}',
js(r){const L=['.sun','.h1','.h2','.h3'].map(s=>r.querySelector(s));return(t,v)=>{const p=auto(t,4);L.forEach((e,i)=>e.style.transform=`translateY(${(i?-1:.8)*p*(i||1)*v.depth*.32}px)`);bar(r,p)}},
say:v=>`The opening picture is split into 3 or 4 layers. While scrolling, the front layers move faster than the back ones (about ${v.depth}% difference between nearest and farthest), which gives real depth.`});

effect({id:'progress',group:'scroll',name:'Reading progress',also:'scroll progress bar indicator',
what:'A thin line shows how far down the page you are.',
use:'Long articles, guides, terms.',avoid:'Short pages.',for:['web','app'],
c:[['h','Line thickness','How thick the line is',1,12,5,'px']],
html:page('<div class="tp"></div><div class="in">'+'<div class="ln"></div>'.repeat(24)+'</div>'),
css:pageCss+'.tp{position:absolute;z-index:2;top:0;left:0;right:0;height:calc(var(--h)*1px);background:var(--accent);transform-origin:0 0}.in{padding:24px 18px;display:grid;gap:11px}.ln:nth-child(4n){width:55%;margin-bottom:9px}',
js(r){const b=r.querySelector('.tp'),n=r.querySelector('.in'),w=r.querySelector('.win');return t=>{const p=auto(t,5);b.style.transform=`scaleX(${p})`;n.style.transform=`translateY(${-p*(n.offsetHeight-w.clientHeight)}px)`;bar(r,p)}},
say:v=>`A ${v.h}px line in the accent colour is fixed to the top of the screen and fills from left to right as the page is read.`});
