// Sliders and picture effects
const pics='<div class="p a"></div><div class="p b"></div><div class="p c"></div><div class="p d"></div>';
const picCss='.p{border-radius:min(var(--r),22px);position:relative;overflow:hidden;background:var(--accent)}.p:before,.p:after{content:"";position:absolute}.a:before{inset:55% -20% -40% -10%;border-radius:50%;background:var(--ink)}.a:after{width:26%;aspect-ratio:1;border-radius:50%;background:var(--accent2);right:16%;top:16%}.b{background:var(--accent2)}.b:before{width:60%;aspect-ratio:1;border-radius:50%;background:var(--accent);left:20%;bottom:-22%}.b:after{width:6%;height:50%;background:var(--ink);left:47%;top:20%}.c{background:var(--ink)}.c:before{inset:20% 30%;background:var(--accent2);transform:rotate(45deg)}.d{background:color-mix(in srgb,var(--accent) 40%,var(--card))}.d:before{inset:30% 0 0 50%;background:var(--accent)}.d:after{inset:50% 50% 0 0;background:var(--ink)}';
effect({id:'carousel',group:'images',name:'Carousel',also:'carousel image slider slideshow gallery',
what:'Large pictures shown one at a time, with the next one peeking in.',
use:'Photos of a place, a product or past work.',avoid:'Hiding key messages. Few people go past the second slide.',
for:['web','app','social','video'],
c:[['stay','Time on each picture','How long before it moves on by itself',1,7,2.4,'seconds'],['peek','Peek','How much of the next picture you can see',0,30,14,'%']],
html:`<div class="car">${pics}</div><div class="dots"><i></i><i></i><i></i><i></i></div>`,
css:picCss+'.car{position:relative;width:100%;height:66%}.p{position:absolute;top:0;height:100%}.dots{display:flex;gap:7px;margin-top:12px}.dots i{width:8px;height:8px;border-radius:9px;background:var(--ink);opacity:.3}.dots i.on{opacity:1;width:22px}',
js(r){const P=[...r.querySelectorAll('.p')],D=[...r.querySelectorAll('.dots i')];return(t,v)=>{const n=t/v.stay,i=Math.floor(n),k=i+U.smooth(U.clamp((n%1)*v.stay/.7-(v.stay/.7-1))),w=100-v.peek*2;P.forEach((e,j)=>{let d=((j-k)%4+4)%4;if(d>2.5)d-=4;e.style.width=w+'%';e.style.left=v.peek+d*(w+3)+'%'});D.forEach((e,j)=>e.className=j==Math.round(k)%4?'on':'')}},
say:v=>`Pictures slide sideways one at a time. Each stays ${v.stay} seconds, and ${v.peek}% of the neighbouring picture shows at the edge. Include previous and next buttons, dots and swipe. It stops moving by itself once someone touches it.`});

effect({id:'card-stack',group:'images',name:'Card stack',also:'stacked cards swipe deck',
what:'Pictures lie in a pile. The top one flicks away to show the next.',
use:'Portfolios, reviews, playful galleries.',avoid:'When people need to compare items side by side.',
for:['web','app','social','video','poster','flyer'],still:'A loose pile of overlapping pictures, each turned a few degrees.',
c:[['stay','Time on top','How long each card stays on top',.8,4,1.6,'seconds'],['turn','Messiness','How far the cards are turned',0,16,7,'°']],
html:`<div class="stk">${pics}</div>`,css:picCss+'.stk{position:relative;width:46%;height:72%}.p{position:absolute;inset:0;box-shadow:0 4px 14px #0003}',
js(r){const P=[...r.querySelectorAll('.p')];return(t,v)=>{const n=t/v.stay,i=Math.floor(n),k=U.smooth(U.clamp((n%1)*v.stay/.6-(v.stay/.6-1)));P.forEach((e,j)=>{const d=((j-i)%4+4)%4,a=(j%2?1:-1)*v.turn*(.4+j*.25);e.style.zIndex=d==0&&k>.5?0:9-d;const out=d==0?Math.sin(k*Math.PI)*115:0;e.style.transform=`translate(${out}%,${(d==0?k*3:d-k)*4}%) rotate(${a+out*.1}deg) scale(${1-(d==0?k*3:d-k)*.04})`})}},
say:v=>`Pictures lie in a loose pile, each turned up to ${v.turn}°. Every ${v.stay} seconds the top one flicks to the side and slides under the pile. People can also swipe or click to move on.`});

effect({id:'before-after',group:'images',name:'Before and after',also:'comparison slider compare image',
what:'Drag a line to compare two versions of the same picture.',
use:'Repairs, photo editing, renovations, cleaning.',avoid:'Two pictures that do not line up.',
for:['web','app','video','poster','flyer'],still:'One picture split down the middle by a clean line, before on the left and after on the right.',
c:[['line','Line thickness','How thick the dividing line is',1,10,4,'px']],
html:'<div class="ba"><div class="x one"></div><div class="x two"></div><i></i></div>',
css:'.ba{position:relative;width:76%;height:76%;border-radius:min(var(--r),20px);overflow:hidden;touch-action:none;cursor:ew-resize}.x{position:absolute;inset:0;background:radial-gradient(circle at 70% 28%,var(--accent2) 0 13%,#0000 13.5%),radial-gradient(ellipse at 30% 110%,var(--ink) 0 45%,#0000 45.5%),radial-gradient(ellipse at 85% 115%,var(--ink) 0 38%,#0000 38.5%),var(--accent)}.one{filter:grayscale(1) contrast(.6)}i{position:absolute;top:0;bottom:0;width:calc(var(--line)*1px);background:var(--card);transform:translateX(-50%)}i:after{content:"";position:absolute;top:50%;left:50%;width:26px;height:26px;border-radius:50%;background:var(--card);transform:translate(-50%,-50%)}',
js(r){const b=r.querySelector('.ba'),h=r.querySelector('.two'),l=r.querySelector('i');return(t)=>{const m=U.pointer(b),x=m?U.clamp(m[0])*100:50+Math.sin(t*1.1)*34;h.style.clipPath=`inset(0 0 0 ${x}%)`;l.style.left=x+'%'}},
say:v=>`Two pictures of the same view lie on top of each other. A ${v.line}px line with a round handle can be dragged left and right to show more of one or the other. It starts in the middle, and arrow keys move it too.`});

effect({id:'slow-zoom',group:'images',name:'Slow zoom',also:'ken burns pan photo',
what:'A still photo drifts and zooms very slowly, like film.',
use:'Opening pictures and photo videos.',avoid:'Small thumbnails.',for:['web','app','social','video'],
c:[['zoom','Zoom','How much closer it gets',5,60,25,'%'],['time','Time','How long one drift takes',3,20,7,'seconds']],
html:'<div class="z"><div class="p a"></div></div>',css:picCss+'.z{width:78%;height:78%;overflow:hidden;border-radius:min(var(--r),22px)}.p{width:100%;height:100%;border-radius:0}',
js(r){const p=r.querySelector('.p');return(t,v)=>{const k=U.auto(t,v.time);p.style.transform=`scale(${1+k*v.zoom/100}) translate(${k*-3}%,${k*2}%)`}},
say:v=>`Large photos slowly zoom in by ${v.zoom}% with a slight sideways drift over ${v.time} seconds, then ease back. The movement should be barely noticed.`});

effect({id:'mixed-media',group:'images',name:'Mixed media collage',also:'mixed media web animation examples collage paper cut stop motion',
what:'Paper cut-outs, tape, drawing and photos layered together, moving in small jumps.',
use:'Culture, food, magazines, handmade brands.',avoid:'Banks, clinics and dense tools.',
for:['web','social','video','poster','flyer','card'],still:'The same collage printed flat: torn paper edges, tape, a photo in black and white and a hand-drawn line.',
c:[['fps','Frames','Fewer frames look more like handmade stop motion',2,24,6,'a second'],['amt','Wobble','How far the pieces shift',0,12,4,'°']],
html:'<div class="mm"><i class="pp"></i><i class="ph"></i><i class="sn"></i><i class="tp"></i><svg viewBox="0 0 100 60"><path d="M4 44C20 20 30 60 44 36S70 18 78 38 92 40 97 22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></div>',
css:'.mm{position:relative;width:200px;height:150px;color:var(--ink)}.mm>*{position:absolute}.pp{inset:16px 34px 8px 14px;background:var(--accent2);clip-path:polygon(0 4%,12% 0,30% 5%,52% 1%,74% 6%,100% 2%,97% 34%,100% 66%,96% 100%,68% 95%,40% 100%,18% 96%,2% 100%,4% 60%)}.ph{left:62px;top:28px;width:84px;height:96px;background:radial-gradient(circle at 50% 38%,#eee 0 24%,#0000 25%),radial-gradient(ellipse at 50% 105%,#ddd 0 42%,#0000 43%),repeating-linear-gradient(45deg,#555 0 2px,#444 2px 4px);border:5px solid #fff}.sn{right:4px;top:0;width:58px;height:58px;background:var(--accent);clip-path:polygon(50% 0,61% 32%,98% 35%,69% 57%,79% 91%,50% 71%,21% 91%,31% 57%,2% 35%,39% 32%)}.tp{left:80px;top:18px;width:48px;height:16px;background:#fff9;border:1px solid #0002}svg{left:0;bottom:-6px;width:100%}',
js(r){const E=[...r.querySelectorAll('.mm>*')];let q=-1;return(t,v)=>{const f=Math.floor(t*v.fps);if(f==q)return;q=f;E.forEach((e,i)=>{const a=U.rnd(f*9+i),b=U.rnd(f*5+i*3+1);e.style.transform=`rotate(${(a-.5)*v.amt+(i-2)*2}deg) translate(${(b-.5)*v.amt}px,${(a-.5)*v.amt}px)`})}},
say:v=>`Build pictures as a collage: torn coloured paper, black and white photo cut-outs, tape and hand-drawn lines, all overlapping. They move like stop motion at only ${v.fps} frames a second, each piece shifting by up to ${v.amt}°.`});
