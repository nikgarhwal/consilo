// Lines, icons and logos
effect({id:'line-draw',group:'lines',name:'Line draw',also:'line draw animation svg path stroke',
what:'A drawing traces itself, as if by an invisible pen.',
use:'Icons, signatures, maps and simple illustrations.',avoid:'Very detailed drawings.',
for:['web','app','logo','social','video','poster','flyer','card'],still:'A single unbroken line drawing.',
c:[['time','Drawing time','How long the pen takes',.5,6,2.4,'seconds'],['w','Line thickness','How thick the pen is',1,10,4,'px']],
html:'<svg viewBox="0 0 200 130" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M12 112H64V58L100 26 136 58V112H188M88 112V82H112V112M136 58 150 70M64 58 50 70M118 42V24H130V52"/></svg>',
css:'svg{width:78%;color:var(--accent)}path{stroke-width:calc(var(--w)*1px);stroke-dasharray:1;stroke-dashoffset:var(--k,0)}',
js(r){const p=r.querySelector('path');return(t,v)=>p.style.setProperty('--k',1-U.smooth(U.clamp((t%(v.time+1.6))/v.time)))},
say:v=>`Line drawings and icons trace themselves over ${v.time} seconds with a ${v.w}px line and round ends, as if drawn by a pen, then stay. Draw them as SVG paths.`});

effect({id:'line-flow',group:'lines',name:'Flowing lines',also:'line animation moving lines waves dashes',
what:'Thin lines ripple and flow across the background.',
use:'Music, energy, water, transport, technology.',avoid:'Right behind small text.',
for:['web','app','logo','social','video','poster','flyer','card'],still:'The same wave of parallel lines, frozen.',
c:[['n','Lines','How many lines there are',3,24,12,'lines'],['amp','Wave height','How tall the waves are',2,50,22,'px'],['speed','Speed','How fast they flow',.1,3,.8,'×']],
html:'<canvas></canvas>',css:'canvas{position:absolute;inset:0;width:100%;height:100%}',
js(r){const g=U.canvas(r);return(t,v)=>{const{x,W,H}=g(),A=U.col(r,'--accent'),B=U.col(r,'--ink');x.clearRect(0,0,W,H);for(let i=0;i<v.n;i++){const k=i/(v.n-1);x.beginPath();for(let a=0;a<=W;a+=6)x.lineTo(a,H*(.18+.64*k)+Math.sin(a*.016+t*v.speed*1.6+k*3)*v.amp*Math.sin(k*3.1+.3)+Math.sin(a*.007-t*v.speed)*v.amp*.6);x.strokeStyle=i%4==1?A:B;x.lineWidth=i%4==1?3:1.2;x.stroke()}}},
say:v=>`A field of ${v.n} thin parallel lines flows across the background in soft waves about ${v.amp}px high, at ${v.speed}× speed. Every fourth line is thicker and in the accent colour.`});

effect({id:'logo-build',group:'lines',name:'Animated logo',also:'animated logos logo reveal intro sting',
what:'The parts of a logo come together, then the name appears.',
use:'Video openings, app start screens, website headers.',avoid:'Repeating it on every page.',
for:['logo','web','app','social','video'],
c:[['time','Build time','How long until the logo is complete',.6,4,1.5,'seconds'],['turn','Spin','How far the parts turn on their way in',0,360,180,'°']],
html:'<div class="lg"><div class="mk"><i></i><i></i><i></i><i></i></div><b><span>Fourfold</span></b></div>',
css:'.lg{display:flex;align-items:center;gap:14px;font-size:1.6em}.mk{display:grid;grid-template-columns:26px 26px;gap:4px}i{height:26px;background:var(--accent)}i:nth-child(1){border-radius:100% 0 0 0}i:nth-child(2){border-radius:0 50% 50% 0;background:var(--accent2)}i:nth-child(3){background:var(--ink);border-radius:50%}i:nth-child(4){border-radius:0 0 100% 0}b{overflow:hidden;font-weight:inherit}span{display:block}',
js(r){const I=[...r.querySelectorAll('i')],s=r.querySelector('span'),D=[[-1,-1],[1,-1],[-1,1],[1,1]];return(t,v)=>{const p=(t%(v.time+2))/v.time;I.forEach((e,i)=>{const k=U.ease(U.clamp((p-i*.1)/.55));e.style.transform=`translate(${D[i][0]*(1-k)*50}px,${D[i][1]*(1-k)*50}px) rotate(${(1-k)*v.turn}deg) scale(${.3+k*.7})`;e.style.opacity=k});s.style.transform=`translateX(${(U.ease(U.clamp((p-.6)/.4))-1)*102}%)`}},
say:v=>`The logo builds itself in ${v.time} seconds: its separate parts fly in from the corners, turning ${v.turn}°, and lock together. Then the name slides out from behind the symbol. It ends on the exact still logo and plays once.`});

effect({id:'morph',group:'lines',name:'Shape morph',also:'morphing shape svg blob transform',
what:'One shape melts smoothly into another.',
use:'Icons that change meaning, playful brands.',avoid:'Shapes people must recognise quickly.',
for:['web','app','logo','social','video'],
c:[['stay','Time on each shape','How long each shape rests',.3,3,.8,'seconds'],['time','Melt time','How long the change takes',.2,2,.7,'seconds']],
html:'<svg viewBox="-60 -60 120 120"><path fill="currentColor"/></svg>',css:'svg{height:80%;color:var(--accent)}',
js(r){const p=r.querySelector('path'),N=72,F=[a=>42,a=>38+12*Math.cos(a*5),a=>38/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),a=>40+9*Math.sin(a*3)+4*Math.cos(a*2)];return(t,v)=>{const n=t/(v.stay+v.time),i=Math.floor(n),k=U.smooth(U.clamp(((n%1)*(v.stay+v.time)-v.stay)/v.time)),f=F[i%4],g=F[(i+1)%4];let d='';for(let j=0;j<N;j++){const a=j/N*6.2832,q=f(a)*(1-k)+g(a)*k;d+=(j?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}p.setAttribute('d',d+'Z')}},
say:v=>`Shapes melt smoothly from one into the next in ${v.time} seconds and rest for ${v.stay} seconds: for example circle, flower, square, blob. Use SVG paths with the same number of points.`});

effect({id:'lottie',group:'lines',name:'Lottie animation',also:'lottie animation integration json after effects bodymovin rive',
what:'A small file that plays a designer’s animation, sharp at any size.',
use:'Animated icons, empty screens, onboarding, success messages.',avoid:'Simple fades and slides, which need no extra file.',
for:['web','app'],note:'Lottie is a file format. This preview is drawn by the page to show the kind of animation it is used for. Your AI can write a simple Lottie file, or use one that you have.',
c:[['size','Size','How large it is shown',60,170,120,'px'],['speed','Playback speed','1 is the original speed',.25,3,1,'×']],
html:'<svg viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle class="r" cx="50" cy="50" r="38" pathLength="1" stroke-width="7"/><path class="k" d="M33 52 45 64 68 39" pathLength="1" stroke-width="8"/></svg>',
css:'svg{width:calc(var(--size)*1px)}.r{stroke:var(--accent);stroke-dasharray:1;transform:rotate(-90deg);transform-origin:center}.k{stroke:var(--ink);stroke-dasharray:1}',
js(r){const c=r.querySelector('.r'),k=r.querySelector('.k'),s=r.querySelector('svg');return(t,v)=>{const p=(t*v.speed)%2.8;c.style.strokeDashoffset=1-U.smooth(U.clamp(p/.8));k.style.strokeDashoffset=1-U.ease(U.clamp((p-.6)/.4));k.style.opacity=p>.6?1:0;const b=U.clamp((p-.9)/.5);s.style.transform=`scale(${1+Math.sin(b*Math.PI)*.14})`}},
say:v=>`Use Lottie (JSON) animations for small illustrated moments such as success, empty screens and onboarding, shown about ${v.size}px wide at ${v.speed}× speed. Load them with the lottie-web or dotLottie player, only when visible, with a still picture as a backup. If I have not given you a file, create a simple one or tell me what to look for.`});
