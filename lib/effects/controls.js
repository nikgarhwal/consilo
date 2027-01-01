// Buttons, switches, loading and other small responses
effect({id:'toggle',group:'controls',name:'Toggle switch',also:'toggle switch animation on off',
what:'A switch that slides and changes colour when turned on. Click it.',
use:'Settings that take effect at once.',avoid:'Choices that need a Save button.',for:['web','app'],
c:[['time','Slide time','How quickly the knob moves',.05,1,.3,'seconds'],['stretch','Squash','How rubbery the knob feels as it moves',0,80,40,'%']],
html:'<button class="tg" aria-label="Sample switch"><i></i></button>',
css:'.tg{all:unset;cursor:pointer;width:104px;height:56px;border-radius:min(calc(var(--r)*3),40px);background:color-mix(in srgb,var(--ink) 35%,var(--bg));position:relative;transition:background calc(var(--time)*1s)}.tg:focus-visible{outline:3px solid var(--ink);outline-offset:3px}i{position:absolute;top:6px;left:6px;width:44px;height:44px;border-radius:min(calc(var(--r)*2.4),30px);background:#fff;box-shadow:0 2px 5px #0004;transition:left calc(var(--time)*1s) cubic-bezier(.4,1.5,.6,1)}.on{background:var(--accent)}.on i{left:54px}.mv i{animation:sq calc(var(--time)*1s)}@keyframes sq{50%{transform:scaleX(calc(1 + var(--stretch)*.01))}}',
js(r){const b=r.querySelector('.tg');let last=0,h=0,now=0;const f=()=>{b.classList.toggle('on');b.classList.remove('mv');void b.offsetWidth;b.classList.add('mv')};b.onclick=e=>{h=1e9;f()};return t=>{if(t<last)last=t;if(!h&&t-last>1.6){last=t;f()}}},
say:v=>`Switches slide from off to on in ${v.time} seconds. The knob stretches by ${v.stretch}% while moving and settles with a tiny bounce, and the track changes to the accent colour. Show on and off by position too, not by colour alone.`});

effect({id:'spinner',group:'controls',name:'Loading spinner',also:'loading spinner loader wait',
what:'A turning ring that says: working on it.',
use:'Waits of one to about four seconds.',avoid:'Longer waits. Show real progress there.',for:['web','app'],
c:[['speed','Turn time','How long one full turn takes',.3,3,.9,'seconds'],['thick','Thickness','How thick the ring is',2,16,7,'px'],['arc','Length','How much of the ring is coloured',10,90,30,'%']],
html:'<i></i>',css:'i{width:72px;height:72px;border-radius:50%;background:conic-gradient(var(--accent) calc(var(--arc)*1%),color-mix(in srgb,var(--ink) 18%,transparent) 0);-webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - var(--thick)*1px),#000 calc(100% - var(--thick)*1px + 1px));mask:radial-gradient(farthest-side,#0000 calc(100% - var(--thick)*1px),#000 calc(100% - var(--thick)*1px + 1px));animation:sp calc(var(--speed)*1s) linear infinite}@keyframes sp{to{transform:rotate(1turn)}}',
say:v=>`While something loads, show a ring ${v.thick}px thick with ${v.arc}% of it in the accent colour, turning once every ${v.speed} seconds, with a short text such as "Loading your photos" for screen readers.`});

effect({id:'skeleton',group:'controls',name:'Loading placeholder',also:'skeleton shimmer placeholder loading',
what:'Grey shapes stand where the content will be, with a passing shine.',
use:'Lists, feeds and pages with pictures.',avoid:'Things that load instantly.',for:['web','app'],
c:[['time','Shine time','How long the shine takes to pass',.6,4,1.6,'seconds']],
html:'<div class="sk"><i class="q"></i><i></i><i></i><i style="width:60%"></i></div>',css:'.sk{width:190px;display:grid;gap:10px}i{height:12px;border-radius:min(var(--r),8px);background:linear-gradient(100deg,#0000 35%,#fff9 50%,#0000 65%) 0/300% 100%,color-mix(in srgb,var(--ink) 20%,var(--bg));animation:sh calc(var(--time)*1s) linear infinite}.q{height:78px;border-radius:min(var(--r),18px)}@keyframes sh{from{background-position:100% 0}to{background-position:0 0}}',
say:v=>`While content loads, show plain shapes in the same size and place as the real content, with a soft shine passing every ${v.time} seconds. Swap in the real content without anything jumping.`});

effect({id:'micro',group:'controls',name:'Microinteraction',also:'microinteractions ui animation like button heart feedback',
what:'A tiny reaction that tells you your tap worked. Click the heart.',
use:'Like, save, add to basket, copy, send.',avoid:'Big celebrations for small actions.',for:['web','app','video'],
c:[['pop','Pop','How much it grows for a moment',5,100,45,'%'],['bits','Sparks','How many little dots fly out',0,20,10,'dots']],
html:'<button class="ht" aria-label="Sample like button"><svg viewBox="0 0 24 24"><path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9 2.3C21 15 12 20.5 12 20.5z"/></svg><span></span></button>',
css:'.ht{all:unset;cursor:pointer;position:relative;width:76px;height:76px;color:var(--ink)}.ht:focus-visible{outline:3px solid var(--ink)}svg{width:100%;fill:none;stroke:currentColor;stroke-width:1.8}.on svg{fill:var(--accent);stroke:var(--accent)}.ht.on svg{animation:pp .45s}@keyframes pp{35%{transform:scale(calc(1 + var(--pop)*.01))}70%{transform:scale(.94)}}b{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3px;border-radius:50%;background:var(--accent2);opacity:0}.on b{animation:fl .6s ease-out}@keyframes fl{0%{opacity:1;transform:rotate(var(--a)) translateX(26px)}100%{opacity:0;transform:rotate(var(--a)) translateX(66px) scale(.3)}}',
js(r){const b=r.querySelector('.ht'),s=r.querySelector('span');let n=-1,last=0,h=0;b.onclick=()=>{h=1;b.classList.toggle('on')};return(t,v)=>{if(t<last)last=t;if(n!=v.bits){n=v.bits;s.innerHTML=Array.from({length:n},(_,i)=>`<b style="--a:${i*360/n}deg"></b>`).join('')}if(!h&&t-last>1.5){last=t;b.classList.toggle('on')}}},
say:v=>`Small actions get an instant reaction. When tapped, the icon fills with colour, pops ${v.pop}% larger for a moment and settles${v.bits?`, and ${v.bits} tiny dots fly outwards`:''}, all within half a second.`});

effect({id:'ripple',group:'controls',name:'Button ripple',also:'ripple press button click',
what:'A ring of colour spreads from where you press.',
use:'Phone apps and big buttons.',avoid:'Text links.',for:['web','app'],
c:[['time','Spread time','How long the ring takes to fade',.2,1.5,.7,'seconds']],
html:'<button class="bt">Press me<i></i></button>',css:'.bt{all:unset;cursor:pointer;position:relative;overflow:hidden;background:var(--accent);color:var(--on);padding:1em 2em;border-radius:min(var(--r),40px)}.bt:focus-visible{outline:3px solid var(--ink);outline-offset:2px}i{position:absolute;left:var(--x,50%);top:var(--y,50%);width:12px;height:12px;margin:-6px;border-radius:50%;background:#fff;opacity:0}.go i{animation:rp calc(var(--time)*1s) ease-out}@keyframes rp{0%{opacity:.6;transform:scale(0)}100%{opacity:0;transform:scale(28)}}',
js(r){const b=r.querySelector('.bt');let last=0;const go=(x,y)=>{b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');b.classList.remove('go');void b.offsetWidth;b.classList.add('go')};b.onclick=e=>{const q=b.getBoundingClientRect();go(e.detail?(e.clientX-q.x)/q.width*100:50,e.detail?(e.clientY-q.y)/q.height*100:50)};return t=>{if(t<last)last=t;if(t-last>1.7){last=t;go(20+U.rnd(t)*60,20+U.rnd(t+3)*60)}}},
say:v=>`When a button is pressed, a pale circle spreads out from the exact point of the press and fades within ${v.time} seconds.`});
