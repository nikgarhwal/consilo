// Depth, 3D and surfaces
effect({id:'faux-3d',group:'depth',name:'Faux 3D',also:'faux 3d animation effects extrude layered text',
what:'Flat shapes get a thick side, so they look solid without real 3D.',
use:'Bold titles, sale signs, games, food.',avoid:'Thin or elegant lettering.',
for:['web','app','logo','social','video','poster','flyer','card'],still:'The same thick letters printed at one angle.',
c:[['d','Thickness','How deep the sides are',2,30,14,'px'],['speed','Swing speed','How fast the angle swings',0,3,1,'×']],
html:'<p class="big">POP</p>',css:'.big{font-family:"Archivo";font-weight:900;font-size:4.6em;line-height:1;color:var(--card);-webkit-text-stroke:2px var(--ink);paint-order:stroke fill}',
js(r){const p=r.querySelector('.big');return(t,v)=>{const a=v.speed?Math.sin(t*v.speed*1.3):.7,s=[];for(let i=1;i<=v.d;i++)s.push(`${(a*i).toFixed(1)}px ${(i*.8).toFixed(1)}px 0 ${i>v.d-2?'var(--ink)':'var(--accent)'}`);p.style.textShadow=s.join(',');p.style.transform=`translate(${-a*v.d/2}px,${-v.d*.4}px)`}},
say:v=>`Big titles and shapes look solid: a flat front with a ${v.d}px deep side in the accent colour and a dark outline. ${v.speed?`The side swings slowly from left to right at ${v.speed}× speed, as if the light and angle change.`:'The angle stays fixed.'} No real 3D is needed.`});

effect({id:'isometric',group:'depth',name:'Isometric',also:'isometric animation effects city blocks',
what:'Little 3D scenes seen from above at a fixed angle, like a model.',
use:'Explaining how a service, a factory or a city works.',avoid:'Portraits and emotional subjects.',
for:['web','app','logo','social','video','poster','flyer','card'],still:'The same model scene printed at the fixed angle.',
c:[['h','Height','How tall the blocks get',10,70,40,'px'],['speed','Speed','How fast the blocks rise and fall',0,3,1,'×']],
html:'<canvas></canvas>',css:'canvas{position:absolute;inset:0;width:100%;height:100%}',
js(r){const g=U.canvas(r);return(t,v)=>{const{x,W,H}=g(),C=[U.col(r,'--accent'),U.col(r,'--accent2'),U.col(r,'--card')],K=U.col(r,'--ink'),s=Math.min(W/9,H/5.4);x.clearRect(0,0,W,H);x.lineJoin='round';const f=(p,c,d)=>{x.beginPath();p.forEach(q=>x.lineTo(...q));x.closePath();x.fillStyle=c;x.fill();if(d){x.globalAlpha=d;x.fillStyle=K;x.fill();x.globalAlpha=1}x.strokeStyle=K;x.lineWidth=1;x.stroke()};for(let i=0;i<4;i++)for(let j=0;j<4;j++){const h=6+v.h*(.5+.5*Math.sin(t*v.speed*1.6+i*.9+j*1.4)),X=W/2+(i-j)*s,Y=H*.5+(i+j-3)*s*.5,c=C[(i*2+j)%3],y=Y-h+v.h*.4,b=Y+v.h*.4;f([[X-s,y],[X,y+s/2],[X,b+s/2],[X-s,b]],c,.22);f([[X+s,y],[X,y+s/2],[X,b+s/2],[X+s,b]],c,.45);f([[X,y-s/2],[X+s,y],[X,y+s/2],[X-s,y]],c)}}},
say:v=>`Illustrations use an isometric view: everything is seen from above at a fixed 30° angle, with no perspective. Three shades per colour (light top, mid left, dark right). Parts rise and fall by up to ${v.h}px at ${v.speed}× speed.`});

effect({id:'real-3d',group:'depth',name:'Real-time 3D',also:'real-time rendering realtime 3d webgl three.js',
what:'A true 3D object drawn live, so you can turn it. Drag it.',
use:'Products people want to see from every side.',avoid:'Old phones, or when a photo says the same.',
for:['web','app','video','poster','flyer','logo'],still:'One rendered view of the object with soft studio light.',
note:'This preview uses a very small 3D drawer. Your AI would normally use Three.js, with better light and materials.',
c:[['speed','Turning speed','How fast it turns by itself',0,3,.7,'×'],['detail','Smoothness','How many flat faces make the shape',6,40,22,'faces']],
html:'<canvas></canvas>',css:'canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y}',
js(r){const g=U.canvas(r),c=r.querySelector('canvas');let ax=0,ay=0,d=0;c.onpointerdown=e=>{d=1;c.setPointerCapture(e.pointerId)};c.onpointerup=()=>d=0;c.onpointermove=e=>{if(d){ay+=e.movementX*.012;ax+=e.movementY*.012}};return(t,v)=>{const{x,W,H}=g(),A=U.rgb(U.col(r,'--accent')),n=Math.round(v.detail),m=Math.max(5,Math.round(n/2)),S=Math.min(W,H)*.27,a=t*v.speed+ay,b=.75+ax+Math.sin(t*v.speed*.6)*.25*(v.speed?1:0),F=[];const P=(u,w)=>{const R=1+.44*Math.cos(w);let X=R*Math.cos(u),Y=R*Math.sin(u),Z=.44*Math.sin(w);[X,Z]=[X*Math.cos(a)+Z*Math.sin(a),Z*Math.cos(a)-X*Math.sin(a)];[Y,Z]=[Y*Math.cos(b)-Z*Math.sin(b),Z*Math.cos(b)+Y*Math.sin(b)];return[X,Y,Z]};const G=[];for(let i=0;i<n;i++){G[i]=[];for(let j=0;j<m;j++)G[i][j]=P(i/n*6.2832,j/m*6.2832)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=[G[i][j],G[(i+1)%n][j],G[(i+1)%n][(j+1)%m],G[i][(j+1)%m]],U1=q[1].map((z,k)=>z-q[0][k]),V=q[3].map((z,k)=>z-q[0][k]),N=[U1[1]*V[2]-U1[2]*V[1],U1[2]*V[0]-U1[0]*V[2],U1[0]*V[1]-U1[1]*V[0]],l=Math.hypot(...N)||1;if(N[2]<0)continue;const L=Math.max(0,(-N[0]*.45-N[1]*.65+N[2]*.62)/l);F.push([q[0][2]+q[2][2],q,L])}F.sort((p,q)=>p[0]-q[0]);x.clearRect(0,0,W,H);F.forEach(([,q,L])=>{const s=Math.pow(L,18)*150,k=.35+L*.75;x.fillStyle=x.strokeStyle=`rgb(${A.map(z=>Math.min(255,z*k+s)|0)})`;x.beginPath();q.forEach(p=>{const z=4/(4-p[2]);x.lineTo(W/2+p[0]*S*z,H/2+p[1]*S*z)});x.closePath();x.fill();x.stroke()})}},
say:v=>`Show the main object as real 3D, drawn live in the browser (for example with Three.js). It turns slowly at ${v.speed}× speed, and people can drag to rotate it. Soft studio light, a gentle highlight and a ground shadow. Load it after the text, and show a still picture where 3D is not available.`});

effect({id:'ar-vr',group:'depth',name:'AR and VR',also:'ar vr motion graphics augmented virtual reality webxr',
what:'Objects that seem to stand in your own room through a phone or headset.',
use:'Furniture, museums, events, product try-outs.',avoid:'When a photo is enough. It needs a modern phone or headset.',
for:['web','app','video'],note:'This preview only imitates the look. Real AR and VR need a camera or headset, 3D model files and testing on a device.',
c:[['size','Object size','How large the object looks in the room',30,100,62,'px'],['labels','Label distance','How far the floating label sits above it',0,50,16,'px']],
html:'<div class="ph"><div class="rm"><i class="fl"></i><i class="sh"></i><i class="ob"></i><b>62 cm</b><u></u></div></div>',
css:'.ph{width:118px;height:88%;border-radius:18px;background:#15161c;padding:6px;box-shadow:0 8px 20px #0004}.rm{position:relative;height:100%;border-radius:13px;overflow:hidden;background:linear-gradient(#cfc6b8 58%,#a48f76 58%)}.rm>*{position:absolute;left:50%}.fl{bottom:4%;width:92px;height:32px;margin-left:-46px;border:2px dashed #fff;border-radius:50%}.sh{bottom:9%;width:calc(var(--size)*.9px);height:12px;border-radius:50%;background:#0007;filter:blur(4px);transform:translateX(-50%)}.ob{bottom:14%;width:calc(var(--size)*1px);height:calc(var(--size)*1px);border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff,var(--accent) 35%,color-mix(in srgb,var(--accent) 45%,#000))}b{bottom:calc(14% + (var(--size) + var(--labels))*1px + 6px);transform:translateX(-50%);background:#fff;color:#111;font:600 11px var(--ui);padding:3px 8px;border-radius:9px;white-space:nowrap}u{inset:0;left:0!important;border:0;background:linear-gradient(115deg,#0000 40%,#fff3 50%,#0000 60%)}',
js(r){const o=r.querySelector('.ob'),h=r.querySelector('.rm'),b=r.querySelector('b'),s=r.querySelector('.sh'),f=r.querySelector('.fl');return(t)=>{const a=Math.sin(t*.8),y=Math.abs(Math.sin(t*1.4))*5;o.style.transform=`translate(calc(-50% + ${a*9}px),${-y}px)`;b.style.transform=`translate(calc(-50% + ${a*13}px),${-y}px)`;s.style.transform=`translate(calc(-50% + ${a*8}px),0)`;f.style.transform=`translateX(${a*7}px)`;h.style.backgroundPosition=`${a*4}px 0`}},
say:v=>`Offer an AR view: on a phone, people tap "See it in your room" and the 3D object stands on their floor at true size with a soft shadow and a small label floating above it. Use WebXR where available and the phone's own AR viewer otherwise (GLB for Android, USDZ for iPhone). Always give a normal 3D or photo view as a backup.`});

effect({id:'glass-motion',group:'depth',name:'Glass surface',also:'glassmorphic animation effect glassmorphism frosted liquid glass',
what:'A frosted glass panel. Colours blur as they pass behind it.',
use:'Menus, players and cards over colourful pictures.',avoid:'Plain backgrounds, where glass has nothing to blur.',
for:['web','app','social','video','poster','flyer','card'],still:'A see-through frosted panel over a colourful picture, with a bright thin edge.',
c:[['blur','Frost','How blurred things look through the glass',0,30,10,'px'],['see','Clearness','How see-through the glass is',10,95,72,'%']],
html:'<i class="o1"></i><i class="o2"></i><div class="gl"><b>Now playing</b><small>Slow tide, 3:42</small></div>',
css:'i{position:absolute;width:86px;height:86px;border-radius:50%;background:var(--accent);left:50%;top:50%;margin:-43px}.o2{background:var(--accent2);width:64px;height:64px;margin:-32px}.gl{position:relative;width:180px;padding:28px 18px;display:grid;gap:4px;color:var(--ink);border-radius:min(calc(var(--r) + 4px),26px);background:rgb(255 255 255/calc(1 - var(--see)*.01));backdrop-filter:blur(calc(var(--blur)*1px));-webkit-backdrop-filter:blur(calc(var(--blur)*1px));border:1px solid #fffb;box-shadow:0 8px 28px #0002,inset 0 1px 0 #fff}',
js(r){const a=r.querySelector('.o1'),b=r.querySelector('.o2');return t=>{a.style.transform=`translate(${Math.cos(t*.8)*78}px,${Math.sin(t*.8)*46}px)`;b.style.transform=`translate(${Math.cos(t*.8+3)*86}px,${Math.sin(t*1.1+3)*44}px)`}},
say:v=>`Panels look like frosted glass: ${v.see}% see-through white, blurring what is behind them by ${v.blur}px, with a thin bright edge and a soft shadow. Colourful shapes or pictures drift behind the glass so the effect is visible. Text on the glass must stay easy to read.`});

effect({id:'neu-motion',group:'depth',name:'Soft plastic surface',also:'neumorphic animation effect neumorphism soft ui',
what:'Buttons look pressed out of the page, and sink in when touched.',
use:'Music players, calculators, smart home screens.',avoid:'Main text and busy pages. The edges are hard to see.',
for:['web','app','video','social'],
c:[['d','Depth','How far the button stands out',2,20,10,'px'],['soft','Softness','How soft the shadows are',4,50,22,'px']],
html:'<button class="n" aria-label="Sample soft button"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>',
css:'.stage{--b:color-mix(in srgb,var(--bg) 88%,#9aa4b8);background:var(--b)}.n{all:unset;cursor:pointer;width:104px;height:104px;border-radius:min(calc(var(--r)*2),52px);display:grid;place-items:center;color:var(--accent);background:var(--b);transition:box-shadow .3s;box-shadow:calc(var(--d)*1px) calc(var(--d)*1px) calc(var(--soft)*1px) color-mix(in srgb,var(--b) 72%,#000),calc(var(--d)*-1px) calc(var(--d)*-1px) calc(var(--soft)*1px) color-mix(in srgb,var(--b) 35%,#fff)}.n.on,.n:active{box-shadow:inset calc(var(--d)*1px) calc(var(--d)*1px) calc(var(--soft)*1px) color-mix(in srgb,var(--b) 72%,#000),inset calc(var(--d)*-1px) calc(var(--d)*-1px) calc(var(--soft)*1px) color-mix(in srgb,var(--b) 35%,#fff)}svg{width:40px}.n:focus-visible{outline:3px solid var(--ink)}',
js(r){const b=r.querySelector('.n');return t=>{b.classList.toggle('on',t%2.6>1.5)}},
say:v=>`Buttons and panels look pressed out of the same soft material as the page: a dark shadow bottom right and a light one top left, ${v.d}px away and ${v.soft}px soft. When pressed, the shadows move inside so the button sinks in. Add a clear icon or label, because the edges alone are hard to see.`});

effect({id:'clay-motion',group:'depth',name:'Clay surface',also:'claymorphic animation effect claymorphism puffy 3d',
what:'Puffy shapes like modelling clay that squash and bounce.',
use:'Children, games, food, friendly apps.',avoid:'Legal, medical or luxury subjects.',
for:['web','app','social','video','poster','flyer'],still:'Puffy clay shapes with soft inner light, not moving.',
c:[['puff','Puffiness','How round and thick the shape looks',4,30,14,'px'],['squash','Squash','How much it flattens when it lands',0,50,24,'%']],
html:'<i class="s"></i><i class="b"></i>',css:'.b{width:96px;height:96px;border-radius:38%;background:var(--accent);box-shadow:inset calc(var(--puff)*-.7px) calc(var(--puff)*-.9px) calc(var(--puff)*1.2px) #0004,inset calc(var(--puff)*.6px) calc(var(--puff)*.7px) calc(var(--puff)*1px) #fff8;position:relative;transform-origin:50% 100%}.s{position:absolute;top:calc(50% + 44px);left:50%;width:96px;height:16px;margin-left:-48px;border-radius:50%;background:#0004;filter:blur(6px)}',
js(r){const b=r.querySelector('.b'),s=r.querySelector('.s');return(t,v)=>{const p=(t*1.05)%1,y=4*p*(1-p),q=Math.max(0,1-Math.min(p,1-p)*8)*v.squash/100;b.style.transform=`translateY(${-y*46}px) scale(${1+q*.7},${1-q})`;s.style.transform=`scale(${1-y*.45})`}},
say:v=>`Shapes look like puffy modelling clay: matte colour, very round corners, soft light inside the top left and soft shade inside the bottom right (about ${v.puff}px). They bounce softly and flatten by ${v.squash}% when they land.`});
