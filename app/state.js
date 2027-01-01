// What the person has chosen. Everything else is worked out from S
// id, name, picture, what it shows, which effects suit it, paper or not, size on screen
const MAKE=[['web','Website','browser','page','web',0],['app','Phone app','device-mobile','page','app',0],['logo','Logo','shapes','logo','logo',0],['poster','Poster','image-square','poster','poster',1],['flyer','Pamphlet','map-trifold','flyer','flyer',1],['card','Business card','identification-card','card','card',1],['social','Social post','heart','social','social',0],['video','Video or animation','film-slate','slide','video',0],['slide','Presentation','presentation','slide','video',0],['label','Packaging label','package','label','card',1],['brand','Brand sheet','swatches','brand','card',1],['other','Something else','pencil-ruler','parts','web',0]];
const mkOf=()=>MAKE.find(m=>m[0]==S.make)||MAKE[0],paper=()=>!!mkOf()[5],paged=()=>mkOf()[3]=='page';
const W0={name:'Low Tide',head:'Make something only you would make',text:'A small line of text goes here, so you can see how easy it is to read.',button:'Get started',mark:'waves'};
const Q0={about:'',who:'',must:'',other:''};
const sect=(t,v=0,o={})=>({id:++bid,t,v,tn:'',st:'',img:'',im:[],ic:{},sp:1,x:{},...o});
const WEB0=()=>[sect('nav'),sect('hero'),sect('points'),sect('split'),sect('quote',0,{tn:'main'}),sect('gallery',1),sect('cta',0,{tn:'dark'}),sect('footer')];
const APP0=()=>[sect('nav'),sect('hero'),sect('points'),sect('gallery',1),sect('cta',0,{tn:'main'})];
const START='quiet-tech';
const S0=()=>({make:'web',base:START,s:{...SID[START].set},w:{...W0},q:{...Q0},b:WEB0(),a:APP0(),fx:{},at:{},off:{},o:{},idea:'',smp:'',set:''});
let S,OVON=false;
// ---------- changing one thing, or all things of one kind ----------
// S.s is the look of the whole design. S.o['*bt'] is what differs for all buttons, S.o['12.bt.0'] for one single button
const SHARED=new Set('r cs bw bs bcol wob tilt tilty ss sd sb sa sc op gl bend shine grad glow inn lift hv hva hvt hve hvc hvp br pst fill ink mvk mvs mva'.split(' '));
// what one thing can have on top of the usual settings, and what counts as "not changed"
const X0={txt:'',fill:'',ink:'',icn:'',icp:'left',img:'',z:100,rot:0,dx:0,dy:0,fade:100,hide:0,mvk:'',mvs:100,mva:50,hva:100,hvt:25,hve:'smooth',hvc:'',hvp:'',px:50,py:28,pz:100,tw:400,ti:0,tu:0};
const XR={z:[30,300],rot:[-180,180],dx:[-900,900],dy:[-900,900],fade:[10,100],hide:[0,1],mvs:[20,300],hva:[20,250],hvt:[5,150],mva:[10,200],px:[0,100],py:[0,100],pz:[100,300],tw:[100,900],ti:[0,1],tu:[0,1]};
const MATK=['op','gl','bw','bs','bcol','r','br','ss','grad','shine'];
const matOn=()=>['glass-motion','neu-motion','clay-motion'].some(i=>S.fx[i]&&fits(fxById(i)));
const kindPatch=t=>{const p=S.o['*'+t];if(!p||!matOn())return p;const q={...p};for(const k of MATK)delete q[k];return q};
let SEL=null,ONE=true;
const oneOf=K=>SEL&&ONE&&K&&SEL.t==K?SEL.k:'';
const val=(K,k)=>{const o=S.o[oneOf(K)],p=K&&S.o['*'+K];if(k=='bst'&&oneOf(K)&&!o?.bst&&selEl()?.classList.contains('two'))return'outline';return o&&k in o?o[k]:p&&k in p?p[k]:k in DEF?S.s[k]:X0[k]};
const put=(K,k,v)=>{const id=oneOf(K)||(K&&(SHARED.has(k)||!(k in DEF))?'*'+K:'');if(!id){S.s[k]=v;return}const o=S.o[id]??={};if(!(k in DEF)&&v===X0[k]&&(id[0]=='*'||!(k in(S.o['*'+K]||{})))&&k!='txt')delete o[k];else o[k]=v;if(!Object.keys(o).length)delete S.o[id]};
const look=K=>({...S.s,...(K&&S.o['*'+K]),...S.o[oneOf(K)]});
// a new style starts clean, but things changed one at a time stay as they are
const dropKinds=()=>{for(const k in S.o)if(k[0]=='*')delete S.o[k]};
const hvs=v=>String(v||'none').split(' ').filter(x=>x!='none'&&optOf('hv').o.some(o=>o[0]==x)).slice(0,3);
function okVal(k,v){if(k=='hv')return hvs(v).join(' ')||'none';if(k in DEF){if(typeof v!=typeof DEF[k])return;if(k=='hf'||k=='bf')return FONTS[v]?v:undefined;if(k=='img')return okImg(v)?v:undefined;if(k=='fx')return fxj(fxs(v).filter(x=>FXP[x.k]&&x.a>=0&&x.a<=100));for(const g of G)for(const f of g[3])if(f.k==k)return f.t=='range'?Number.isFinite(v)?U.clamp(v,f.a,f.b):undefined:f.t=='tog'?+!!v:f.o?.some(x=>x[0]==v)?v:undefined;return}
 if(XR[k])return Number.isFinite(v)?U.clamp(v,...XR[k]):undefined;if(typeof v!='string')return;if(v==='')return v;if(k=='txt')return v.slice(0,900);if(k=='fill'||k=='ink'||k=='hvc')return/^([0-4]|#[0-9a-f]{6})$/i.test(v)?v:undefined;if(k=='icn')return icOK(v)?v:undefined;if(k=='hve')return/^(spring|quick|even)$/.test(v)?v:'smooth';if(k=='hvp')return/^(sink|small|flash|dark|squash)$/.test(v)?v:'';if(k=='icp')return v=='right'?v:'left';if(k=='mvk')return MOVES[v]?v:undefined}
function cleanO(o){const r={};for(const id of Object.keys(o||{}).slice(0,400)){if(!/^(\*(bt|pic|panel|icon|title|text)|-?\w+\.(bt|pic|panel|icon|title|text)\.\d+)$/.test(id)||!o[id])continue;const p={};for(const k in o[id]){const v=okVal(k,o[id][k]);if(v!==undefined)p[k]=v}if(Object.keys(p).length)r[id]=p}return r}
const okImg=v=>typeof v=='string'&&(v==''||(v.startsWith('p:')?!!PAT[v.slice(2)]:v.startsWith('o:')?!!T3.NAMES[v.slice(2)]:v=='a:own'?!!OWN:!!ART[v.slice(2)]));
function cleanVals(f,v={}){return Object.fromEntries(f.c.map(c=>[c[0],c[3]=='text'?(typeof v[c[0]]=='string'?v[c[0]].slice(0,c[4]):c[5]):c[3]=='pick'?(c[4].some(o=>o[0]==v[c[0]])?v[c[0]]:c[5]):Number.isFinite(v[c[0]])?U.clamp(v[c[0]],c[3],c[4]):c[5]]))}
function clean(o){const d=S0(),s={...DEF};o=o&&typeof o=='object'?o:{};for(const k in DEF)if(typeof o.s?.[k]==typeof DEF[k])s[k]=o.s[k];if(!/^(#[0-9a-f]{6} ){4}#[0-9a-f]{6}$/i.test(s.c))s.c=DEF.c;
 for(const g of G)for(const f of g[3]){if(f.t=='range')s[f.k]=U.clamp(Number.isFinite(s[f.k])?s[f.k]:DEF[f.k],f.a,f.b);if((f.t=='opt'||f.t=='pats')&&!f.o.some(x=>x[0]==s[f.k]))s[f.k]=DEF[f.k]}if(!FONTS[s.hf])s.hf=DEF.hf;if(!FONTS[s.bf])s.bf=DEF.bf;if(!okImg(s.img))s.img=DEF.img;for(const[k,L]of[['fx',FXP],['pfx',FXG]])s[k]=fxj(fxs(s[k]).filter(x=>L[x.k]&&x.a>=0&&x.a<=100));
 const str=(a,b,n)=>{const r={...a};for(const k in a)if(typeof b?.[k]=='string')r[k]=b[k].slice(0,n);return r},w=str(W0,o.w,300);if(!icOK(w.mark))w.mark=W0.mark;
 const ids=new Set,bl=(L,z)=>{const r=(Array.isArray(L)?L:[]).filter(x=>x&&BLOCK[x.t]&&!x.t.startsWith('x_')).slice(0,40).map(x=>sect(x.t,U.clamp(x.v|0,0,BLOCK[x.t][1].length-1),{...(Number.isInteger(x.id)&&x.id>0&&x.id<1e6&&!ids.has(x.id)?(ids.add(x.id),{id:x.id}):{}),tn:TONES.some(t=>t[0]==x.tn)?x.tn:'',st:SID[x.st]?x.st:'',sp:Number.isFinite(x.sp)?U.clamp(x.sp,.2,3):1,img:okImg(x.img)?x.img:'',im:(Array.isArray(x.im)?x.im:[]).filter(v=>v&&okImg(v)).slice(0,6),ic:Object.fromEntries(Object.entries(x.ic||{}).filter(([k,n])=>/^\d{1,2}$/.test(k)&&icOK(n))),x:Object.fromEntries(Object.entries(x.x||{}).filter(([k])=>/^\d+$/.test(k)).map(([k,v])=>[k,String(v).slice(0,900)]))}));return r.length?r:z()},b=bl(o.b,WEB0),a=bl(o.a,APP0);bid=Math.max(bid,...a.concat(b).map(x=>x.id));const at={};for(const k in o.at||{})if(fxById(k)&&/^-?\w+\.\w+\.\d+$/.test(o.at[k]))at[k]=o.at[k];
 const fx={};for(const id in o.fx||{}){const f=fxById(id);if(f)fx[id]=cleanVals(f,o.fx[id])}
 return{make:MAKE.some(m=>m[0]==o.make)?o.make:'web',base:SID[o.base]?o.base:START,s:o.s?s:d.s,w,q:str(Q0,o.q,1500),b,a,fx,at,o:cleanO(o.o),idea:typeof o.idea=='string'?o.idea:'',smp:typeof o.smp=='string'?o.smp:'',set:typeof o.set=='string'?o.set:'',off:Object.fromEntries(Object.keys(o.off||{}).filter(k=>fx[k]).map(k=>[k,1]))}}
const KEY='consilo';let hist=[],fut=[],lastPush=0;const snap=()=>JSON.parse(JSON.stringify(S));
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
// every change goes through here: it can be undone, and the screen follows
function push(){const t=Date.now();/* one undo step for one slide or one piece of typing, and one for every click */if(t-lastPush>(/INPUT|TEXTAREA/.test(document.activeElement?.tagName)?450:60)){hist.push(snap());if(hist.length>80)hist.shift()}lastPush=t;fut=[]}
function change(f,how={}){endTry(1);push();f();refresh(how)}
const setS=(k,v,how)=>change(()=>{S.s[k]=v},how);
// ---------- effects that cannot share the same spot ----------
const SPOT={typewriter:'head','blur-reveal':'head','expressive-type':'head','word-swap':'head',scramble:'head',highlighter:'head','faux-3d':'head','letter-wave':'head','letter-drop':'head','slide-up':'head','colour-flow':'head',glitch:'head','neon-flicker':'head','split-flap':'head',repel:'head','logo-shine':'head',ambient:'bg',liquid:'bg',particles:'bg','line-flow':'bg',aurora:'bg',starfield:'bg',falling:'bg','neon-grid':'bg',bubbles:'bg',fireflies:'bg','sun-rays':'bg','code-rain':'bg',carousel:'gal','card-stack':'gal','photo-strip':'gal','scroll-box':'cards','flip-card':'cards',skeleton:'cards','glass-motion':'mat','neu-motion':'mat','clay-motion':'mat',spinner:'btn','done-tick':'btn','fill-button':'btn'};
for(const f of FX)if(f.spot)SPOT[f.id]=f.spot;
const PICFX=[...FX.filter(f=>f.kind=='pic').map(f=>f.id),'mixed-media','morph','before-after','tilt','line-draw','lottie','isometric','real-3d','ar-vr','crossfade','blinds','water','cube','coin','colour-in'];
// effects that can play on one chosen thing
const AIMS={title:[...FX.filter(f=>f.kind=='title').map(f=>f.id),'typewriter','blur-reveal','expressive-type','word-swap','scramble','highlighter','faux-3d','letter-wave','letter-drop','slide-up','colour-flow','glitch','neon-flicker','split-flap','repel','logo-shine'],pic:PICFX,panel:['electric-edge'],bt:[...FX.filter(f=>f.kind=='bt').map(f=>f.id),'spinner','magnetic','done-tick','fill-button','confetti']};
const aimOf=id=>Object.keys(AIMS).find(t=>AIMS[t].includes(id));
const aimAt=id=>S.at[id]&&$(`#pv [data-k="${CSS.escape(S.at[id])}"]`);
const spotOf=id=>S.at[id]?S.at[id]:SPOT[id]||(PICFX.includes(id)&&!paged()?'pic':'');
const NOTHERE=['count-up','scroll-box','pinned','flip-card','toggle','skeleton','accordion','text-fill'];
const fits=f=>S.make=='other'?!NOTHERE.includes(f.id):f.for.includes(mkOf()[4]);
// the chosen effects that suit what is being made. The others wait until you switch back
const onFx=()=>Object.keys(S.fx).filter(id=>fits(fxById(id))&&!S.off[id]);
function fxOn(id,on){let out=null;change(()=>{delete S.at[id];delete S.off[id];if(!on){delete S.fx[id];return}const t=aimOf(id);if(t&&SEL?.t==t)S.at[id]=SEL.k;const k=spotOf(id);if(k)for(const o in S.fx)if(o!=id&&spotOf(o)==k){delete S.fx[o];delete S.at[o];out=o}S.fx[id]=fxDefaults(fxById(id));if(!S.at[id]&&wantsPic(id)&&!S.s.img)S.s.img='a:oxbow'},{fx:on?id:0});return out}
// ---------- quiet movement for one thing, or all of a kind ----------
// name, frames for a strength from 0 to 2, seconds for one round, what to tell the AI
const TR=(...L)=>L.map(x=>({transform:x}));
const MOVES={
pulse:['Pulse',a=>TR('scale(1)',`scale(${1+a*.12})`,'scale(1)'),1.8,'grows and shrinks softly'],
beat:['Heartbeat',a=>[{transform:'scale(1)'},{transform:`scale(${1+a*.18})`,offset:.14},{transform:'scale(1)',offset:.28},{transform:`scale(${1+a*.13})`,offset:.42},{transform:'scale(1)',offset:.6},{transform:'scale(1)'}],1.4,'beats twice like a heart, then rests'],
float:['Float',a=>TR('translateY(0)',`translateY(${-a*22}px)`,'translateY(0)'),3.4,'floats slowly up and down'],
sway:['Sway',a=>TR(`rotate(${-a*7}deg)`,`rotate(${a*7}deg)`,`rotate(${-a*7}deg)`),3,'sways from side to side'],
drift:['Drift',a=>TR('translate(0,0)',`translate(${a*16}px,${-a*10}px)`,`translate(${-a*12}px,${a*9}px)`,'translate(0,0)'),6,'drifts around its place'],
wiggle:['Wiggle now and then',a=>[...[0,-9,9,-7,7,0].map((d,i)=>({transform:`rotate(${d*a}deg)`,offset:i*.05})),{transform:'rotate(0)'}],3,'wiggles for a moment every few seconds'],
bounce:['Bounce',a=>[{transform:'translateY(0)'},{transform:`translateY(${-a*34}px)`,offset:.22,easing:'ease-in'},{transform:'translateY(0)',offset:.44},{transform:`translateY(${-a*11}px)`,offset:.56},{transform:'translateY(0)',offset:.68},{transform:'translateY(0)'}],2.2,'jumps and lands, then rests'],
jelly:['Jelly',a=>[{transform:'scale(1,1)'},{transform:`scale(${1+a*.24},${1-a*.2})`,offset:.12},{transform:`scale(${1-a*.14},${1+a*.16})`,offset:.24},{transform:`scale(${1+a*.07},${1-a*.05})`,offset:.36},{transform:'scale(1,1)',offset:.48},{transform:'scale(1,1)'}],2.4,'wobbles like jelly now and then'],
tick:['Tick like a clock',a=>[{transform:`rotate(${-a*8}deg)`,easing:'steps(1)'},{transform:`rotate(${a*8}deg)`,offset:.5,easing:'steps(1)'},{transform:`rotate(${-a*8}deg)`}],1.2,'tips left and right in hard steps'],
spin:['Spin',()=>TR('rotate(0)','rotate(360deg)'),9,'turns round and round'],
turn3:['Turn in 3D',()=>TR('perspective(900px) rotateY(0)','perspective(900px) rotateY(360deg)'),6,'turns like a sign on a pole'],
nudge:['Nudge sideways',a=>[{transform:'translateX(0)'},{transform:`translateX(${a*18}px)`,offset:.16},{transform:'translateX(0)',offset:.32},{transform:`translateX(${a*10}px)`,offset:.44},{transform:'translateX(0)',offset:.56},{transform:'translateX(0)'}],2.4,'nudges sideways to point at what comes next'],
breathe:['Fade in and out',a=>[{opacity:1},{opacity:Math.max(.08,1-a*.85)},{opacity:1}],2.8,'fades out a little and back'],
rainbow:['Colours change',a=>[{filter:'hue-rotate(0)'},{filter:`hue-rotate(${Math.round(a*360)}deg)`},{filter:'hue-rotate(0)'}],7,'slowly moves through other colours and back'],
sweep:['Light sweeps over it',0,2.8,'has a band of light passing over it now and then'],
run:['Light runs round the edge',0,3,'has a small light running round its edge'],
ring:['Rings go out from it',0,2,'sends out soft rings, like a radar']};
function moveOne(e,k,sp,am,col){const m=MOVES[k];if(!m)return;const T=m[2]*1000*100/sp,a=am/100;if(m[1])return e.animate(m[1](a),{duration:T,iterations:Infinity,easing:k=='spin'||k=='turn3'?'linear':'ease-in-out',composite:/breathe|rainbow/.test(k)?'replace':'add'});
 const i=document.createElement('i');i.className='mvx mv-'+k;i.style.setProperty('--mc',col);i.style.setProperty('--ma',a);if(getComputedStyle(e).position=='static')e.style.position='relative';if(getComputedStyle(e).display=='inline')e.style.display='inline-block';e.append(i);
 return i.animate(k=='sweep'?[{'backgroundPosition':'160% 0'},{backgroundPosition:'-60% 0',offset:.5},{backgroundPosition:'-60% 0'}]:k=='run'?[{'--mr':'0deg'},{'--mr':'360deg'}]:[{boxShadow:`0 0 0 0 ${col}`,opacity:.75},{boxShadow:`0 0 0 ${10+a*36}px ${col}`,opacity:0,offset:.8},{boxShadow:`0 0 0 ${10+a*36}px ${col}`,opacity:0}],{duration:T,iterations:Infinity,easing:k=='run'?'linear':'ease-out'})}
let OWNM=[];
function runMoves(root){OWNM=[];for(const e of $$('[data-k]',root)){const o=S.o[e.dataset.k],p=S.o['*'+e.dataset.t],k=o?.mvk??p?.mvk;if(!k||e.classList.contains('lv-gone'))continue;const a=moveOne(e,k,o?.mvs??p?.mvs??100,o?.mva??p?.mva??50,cols(S.s)[3]);if(!a)continue;OWNM.push(a);if(paper()||!playing){a.pause();a.currentTime=300}}}
