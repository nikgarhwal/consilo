// Effects that answer the mouse or finger. Previews use a pretend pointer until you point at them.
const ghost='<svg class="gh" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 2l13 8-6 1.4L7 17z" fill="#111" stroke="#fff" stroke-width="1.3"/></svg>';
const ghostCss='.gh{position:absolute;left:0;top:0;width:24px;height:24px;z-index:9;pointer-events:none}';
const ptr=(r,t,box)=>{const m=U.pointer(r),g=r.querySelector('.gh'),W=r.clientWidth,H=r.clientHeight;const x=m?m[0]:.5+Math.sin(t*1.1)*.3,y=m?m[1]:.52+Math.sin(t*1.7+1)*.26;g.style.opacity=m?0:1;g.style.transform=`translate(${x*W}px,${y*H}px)`;if(!box)return[x*W,y*H];const e=box;const bx=e.offsetLeft,by=e.offsetTop;return[(x*W-bx)/e.offsetWidth,(y*H-by)/e.offsetHeight,x*W,y*H]};
const inn=p=>p[0]>0&&p[0]<1&&p[1]>0&&p[1]<1;
effect({id:'cursor-follower',group:'pointer',name:'Cursor follower',also:'custom cursor trail mouse follower',
what:'A soft shape trails behind the mouse and grows over links.',
use:'Portfolios and creative studios.',avoid:'Forms, shops and tools. Phones have no cursor.',for:['web'],
c:[['size','Size','How big the shape is',10,90,38,'px'],['lag','Delay','How lazily it follows',0,95,82,'%']],
html:'<b class="lk">View work</b><i class="fo"></i>'+ghost,
css:ghostCss+'.lk{font-size:1.4em;font-weight:inherit;position:relative;z-index:1}.fo{position:absolute;left:0;top:0;width:calc(var(--size)*1px);height:calc(var(--size)*1px);margin:calc(var(--size)*-.5px);border-radius:50%;background:var(--accent);opacity:.75}',
js(r){const f=r.querySelector('.fo'),l=r.querySelector('.lk');let x=0,y=0,s=1;return(t,v)=>{const p=ptr(r,t,l),k=1-v.lag/100;x+=(p[2]-x)*k;y+=(p[3]-y)*k;s+=((inn(p)?1.9:1)-s)*.12;f.style.transform=`translate(${x}px,${y}px) scale(${s})`}},
say:v=>`On computers, a ${v.size}px circle in the accent colour follows the mouse with a soft delay (about ${v.lag}% lag) and grows to almost double over links. Keep the normal cursor visible, and leave this out on touch screens.`});

effect({id:'card-lift',group:'pointer',name:'Card lift',also:'card lift on hover raise shadow',
what:'A card rises towards you when you point at it.',
use:'Any card people can click.',avoid:'Cards that do nothing. A lift promises a click.',
for:['web','app'],
c:[['lift','Lift','How far it rises',2,30,12,'px'],['shadow','Shadow','How soft and wide the shadow becomes',4,70,34,'px'],['time','Time','How quickly it reacts',.05,.8,.25,'seconds']],
html:'<div class="cd"><div class="im"></div><b>Weekend class</b><small>Two hours, all levels</small></div>'+ghost,
css:ghostCss+'.cd{width:150px;padding:10px 10px 12px;border-radius:min(var(--r),22px);background:var(--card);color:var(--ink);display:grid;gap:3px;transition:transform calc(var(--time)*1s),box-shadow calc(var(--time)*1s);box-shadow:0 1px 3px #0003}.im{height:68px;border-radius:min(calc(var(--r)*.7),14px);background:var(--accent);margin-bottom:5px}.cd.on{transform:translateY(calc(var(--lift)*-1px));box-shadow:0 calc(var(--shadow)*.55px) calc(var(--shadow)*1px) #0005}small{font-size:12px}',
js(r){const c=r.querySelector('.cd');return t=>{c.classList.toggle('on',inn(ptr(r,t,c)))}},
say:v=>`Clickable cards rise ${v.lift}px when pointed at or reached by keyboard, and their shadow grows to ${v.shadow}px soft, in ${v.time} seconds. On touch screens they press down slightly instead.`});

effect({id:'tilt',group:'pointer',name:'3D tilt',also:'tilt card perspective hover',
what:'A card leans towards the mouse like a playing card in your hand.',
use:'One special item: a ticket, a product, a cover.',avoid:'Whole grids, or cards with lots of text.',
for:['web','app','video'],
c:[['angle','Angle','How far it can lean',4,40,20,'°'],['depth','Perspective','Lower feels closer and more dramatic',200,1400,500,'px']],
html:'<div class="cd"><b>Night<br>ticket</b><i></i></div>'+ghost,
css:ghostCss+'.cd{width:124px;height:160px;border-radius:min(var(--r),20px);background:var(--accent);color:var(--on);padding:14px;font-size:1.2em;line-height:1.1;position:relative;overflow:hidden;box-shadow:0 14px 26px #0004}i{position:absolute;inset:-50%;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),#fff8,#0000 38%)}',
js(r){const c=r.querySelector('.cd');let a=0,b=0;return(t,v)=>{const p=ptr(r,t,c),x=U.clamp(p[0]),y=U.clamp(p[1]);a+=((x-.5)*2*v.angle-a)*.12;b+=((.5-y)*2*v.angle-b)*.12;c.style.transform=`perspective(${v.depth}px) rotateY(${a}deg) rotateX(${b}deg)`;c.style.setProperty('--mx',25+x*50+'%');c.style.setProperty('--my',25+y*50+'%')}},
say:v=>`One featured card leans towards the mouse by up to ${v.angle}° in 3D (perspective ${v.depth}px), with a soft light that follows the pointer. It returns smoothly to flat when the pointer leaves.`});

effect({id:'magnetic',group:'pointer',name:'Magnetic button',also:'magnetic hover button attract',
what:'A button is pulled a little towards the mouse when it comes near.',
use:'The one main button on a page.',avoid:'Rows of buttons, which would all wobble.',for:['web'],
c:[['pull','Pull','How strongly it is attracted',5,80,40,'%'],['reach','Reach','How near the mouse must be',20,160,80,'px']],
html:'<b class="bt">Book a table</b>'+ghost,css:ghostCss+'.bt{background:var(--accent);color:var(--on);padding:.8em 1.4em;border-radius:min(var(--r),40px);position:relative}',
js(r){const b=r.querySelector('.bt');let x=0,y=0;return(t,v)=>{const p=ptr(r,t,b),dx=(p[0]-.5)*b.offsetWidth,dy=(p[1]-.5)*b.offsetHeight,n=Math.abs(dx)<b.offsetWidth/2+v.reach&&Math.abs(dy)<b.offsetHeight/2+v.reach;x+=((n?dx*v.pull/100:0)-x)*.14;y+=((n?dy*v.pull/100:0)-y)*.14;b.style.transform=`translate(${x}px,${y}px)`}},
say:v=>`The main button is gently pulled towards the mouse when it comes within ${v.reach}px, moving ${v.pull}% of the distance, and springs back when the mouse leaves. Computers only.`});

effect({id:'flip-card',group:'pointer',name:'Flip card',also:'flip card turn back 3d',
what:'A card turns over to show its other side.',
use:'Menus, quizzes, team members, loyalty cards.',avoid:'Hiding prices or anything people need at once.',
for:['web','app'],
c:[['time','Turn time','How long the turn takes',.2,2,.7,'seconds']],
html:'<div class="sc"><div class="fl"><div class="f">Hello</div><div class="f k">See you<br>at eight</div></div></div>'+ghost,
css:ghostCss+'.sc{perspective:700px;width:132px;height:156px}.fl{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform calc(var(--time)*1s)}.f{position:absolute;inset:0;display:grid;place-items:center;text-align:center;border-radius:min(var(--r),20px);background:var(--accent);color:var(--on);backface-visibility:hidden;font-size:1.2em}.k{transform:rotateY(180deg);background:var(--card);color:var(--ink)}.on{transform:rotateY(180deg)}',
js(r){const s=r.querySelector('.sc'),f=r.querySelector('.fl');return t=>{f.classList.toggle('on',inn(ptr(r,t,s)))}},
say:v=>`Cards turn over in 3D in ${v.time} seconds when clicked or tapped, showing a different side in a contrasting colour. Both sides must be reachable by keyboard.`});
