// Backgrounds
effect({id:'ambient',group:'backgrounds',name:'Ambient background',also:'ambient background motion aurora gradient mesh',
what:'Soft clouds of colour drift slowly behind everything.',
use:'Calm opening screens, wellness, music, sleep.',avoid:'Behind long text, or with too many colours.',
for:['web','app','social','video','poster','flyer','card'],still:'The same soft colour clouds, printed with a fine grain so they do not show bands.',
c:[['blur','Softness','How blurred the clouds are',10,80,40,'px'],['speed','Speed','How fast they drift',.1,3,.6,'×']],
html:'<i></i><i></i><i></i>',css:'i{position:absolute;width:58%;aspect-ratio:1;border-radius:50%;filter:blur(calc(var(--blur)*1px));background:var(--accent)}i:nth-child(2){background:var(--accent2)}i:nth-child(3){background:color-mix(in srgb,var(--accent) 45%,var(--card))}',
js(r){const I=[...r.querySelectorAll('i')];return(t,v)=>I.forEach((e,i)=>{const a=t*v.speed*(.5+i*.17)+i*2.1;e.style.left=21+Math.cos(a)*30+'%';e.style.top=-5+Math.sin(a*1.3)*34+'%'})},
say:v=>`Behind the opening screen, three large soft clouds in the palette colours (blurred by about ${v.blur}px) drift slowly at ${v.speed}× speed. Text on top must stay easy to read at every moment.`});

effect({id:'liquid',group:'backgrounds',name:'Liquid motion',also:'liquid motion effects metaballs fluid blob gooey',
what:'Drops of colour merge and split like oil in water.',
use:'Drinks, beauty, music, playful technology.',avoid:'Serious or official subjects.',
for:['web','app','logo','social','video','poster','flyer'],still:'One frozen moment of merging drops, with smooth joined edges.',
c:[['n','Drops','How many drops there are',3,12,7,'drops'],['size','Drop size','How large they are',10,50,26,'px'],['speed','Speed','How fast they move',.1,3,.9,'×']],
html:'<svg width="0" height="0" style="position:absolute"><filter id="goo"><feGaussianBlur stdDeviation="9"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11"/></filter></svg><canvas></canvas>',css:'canvas{position:absolute;inset:0;width:100%;height:100%;filter:url(#goo)}',
js(r){const g=U.canvas(r);return(t,v)=>{const{x,W,H}=g();x.clearRect(0,0,W,H);x.fillStyle=U.col(r,'--accent');for(let i=0;i<v.n;i++){const a=t*v.speed*(.5+U.rnd(i)*.7)+i*1.7;x.beginPath();x.arc(W/2+Math.cos(a)*W*.3*(.3+U.rnd(i+5)*.7),H/2+Math.sin(a*1.4)*H*.36*(.4+U.rnd(i+9)*.6),v.size*(.6+U.rnd(i+2)*.7),0,7);x.fill()}}},
say:v=>`About ${v.n} drops of colour, each roughly ${v.size}px in radius, float at ${v.speed}× speed. When two drops touch, their edges melt together like oil in water, then pull apart again.`});

effect({id:'particles',group:'backgrounds',name:'Particles',also:'particles dots constellation network',
what:'Many small dots drift and join up with thin lines.',
use:'Networks, science, space, data.',avoid:'It is common on tech sites, so use it with a reason.',
for:['web','app','social','video','poster','flyer'],still:'A printed field of dots and thin joining lines.',
c:[['n','Dots','How many dots there are',10,110,48,'dots'],['join','Joining distance','How near dots must be to connect',0,130,64,'px']],
html:'<canvas></canvas>',css:'canvas{position:absolute;inset:0;width:100%;height:100%}',
js(r){const g=U.canvas(r);return(t,v)=>{const{x,W,H}=g(),A=U.col(r,'--accent'),B=U.col(r,'--ink');x.clearRect(0,0,W,H);const P=Array.from({length:v.n},(_,i)=>[((U.rnd(i)*W+t*(U.rnd(i+40)-.5)*34)%W+W)%W,((U.rnd(i+80)*H+t*(U.rnd(i+120)-.5)*34)%H+H)%H]);x.strokeStyle=B;x.lineWidth=.7;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);if(d<v.join){x.globalAlpha=1-d/v.join;x.beginPath();x.moveTo(...P[i]);x.lineTo(...P[j]);x.stroke()}}x.globalAlpha=1;x.fillStyle=A;P.forEach((p,i)=>{x.beginPath();x.arc(p[0],p[1],2+U.rnd(i)*2.5,0,7);x.fill()})}},
say:v=>`About ${v.n} small dots drift slowly across the background. Dots closer than ${v.join}px are joined by a thin line that fades with distance. Use fewer on phones.`});

effect({id:'grain',group:'backgrounds',name:'Film grain',also:'noise grain texture analog',
what:'A fine flickering texture, like old film or paper.',
use:'Taking the digital edge off flat colour and photos.',avoid:'Strong grain under small text.',
for:['web','social','video','poster','flyer','card'],still:'The same fine grain printed over the colours.',
c:[['amt','Amount','How visible the grain is',5,90,40,'%'],['fps','Flicker','How often the grain changes. 0 keeps it still',0,24,10,'a second']],
html:'<i class="g"></i><canvas></canvas>',css:'.g{position:absolute;inset:0;background:linear-gradient(160deg,var(--accent),var(--accent2))}canvas{position:absolute;inset:0;width:100%;height:100%;opacity:calc(var(--amt)*.01);mix-blend-mode:overlay;image-rendering:pixelated}',
js(r){const c=r.querySelector('canvas'),x=c.getContext('2d');c.width=200;c.height=140;let q=-2;return(t,v)=>{const f=Math.floor(t*v.fps);if(f==q)return;q=f;const d=x.createImageData(200,140);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=255}x.putImageData(d,0,0)}},
say:v=>`Lay a fine film grain over large colour areas and photos at about ${v.amt}% strength${v.fps?`, changing ${v.fps} times a second`:', completely still'}. Text stays above the grain.`});
