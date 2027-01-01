// The basics: small helpers, the effect list and the little moving previews in the menu
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=(t,c="",x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const FX=[];const effect=o=>FX.push(o);const fxById=id=>FX.find(f=>f.id==id);
const fxDefaults=f=>Object.fromEntries(f.c.map(c=>[c[0],c[5]]));
const U={clamp:(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease:x=>1-Math.pow(1-x,3),smooth:x=>x*x*(3-2*x),rnd:n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)},
auto:(t,s=6)=>{const p=(t%(s*2))/s;return U.smooth(p<1?p:2-p)},
split(e){const w=e.textContent;e.setAttribute('aria-label',w);e.innerHTML=[...w].map(c=>`<b>${c}</b>`).join('');return $$('b',e)},
pointer(el){const s=el.closest('.stage'),p=s._p;if(!p)return null;const q=el.getBoundingClientRect();return[(p[0]-q.x)/q.width,(p[1]-q.y)/q.height]},
canvas(r){const c=r.querySelector('canvas'),x=c.getContext('2d');return()=>{const W=r.clientWidth,H=r.clientHeight,d=Math.min(3,(devicePixelRatio||1)*(r._z||1));if(c.width!=Math.round(W*d)||c.height!=Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}x.setTransform(d,0,0,d,0,0);return{x,W,H}}},
col:(r,n)=>r._c[n],rgb:h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))};
// a marker colour that keeps the words readable
const markCol=(m,bg,ink)=>{let k=m;for(let i=0;i<14&&ratio(k,ink)<4.5;i++)k=mixc(k,bg,.12);return k};
const onCol=h=>ratio(h,'#ffffff')>=ratio(h,'#000000')?'#ffffff':'#000000';
const BASE='*{box-sizing:border-box}.stage{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--bg);color:var(--ink);font:400 15px/1.4 var(--body)}p{margin:0;padding:0 16px;text-align:center}.big,b{font-family:var(--head);font-weight:var(--hw)}small{font-size:13px}.stage.off *,.stage.off *:before{animation-play-state:paused!important}';
function lookVars(s,see){const[bg,card,ink,ac,a2]=cols(s),i=ratio(bg,ink)>=3?ink:best(bg,ink,'#ffffff','#111111'),k=ratio(card,ink)>=3?card:bg;return{'--real':bg,'--bg':see?'transparent':bg,'--card':k,'--ink':i,'--accent':ac,'--accent2':a2,'--on':onCol(ac),'--mark':markCol(a2,k,i),'--r':s.r+'px','--head':fam(s.hf),'--body':fam(s.bf),'--hw':s.hw,'--ui':fam('instrument')}}
function setVars(st,o){st._c=o;for(const k in o)st.style.setProperty(k,o[k])}
const applyVals=h=>{for(const k in h._v)h._st.style.setProperty('--'+k,h._v[k])};
// draws an effect inside a box. Returns its tick function
function mount(host,f,vals,s,see,z=1){const sh=host.shadowRoot||host.attachShadow({mode:'open'});sh.innerHTML=`<style>${BASE}${f.css}</style><div class="stage">${f.html}</div>`;const st=$('.stage',sh);st._z=z;setVars(st,lookVars(s,see));host._v=vals;host._st=st;applyVals(host);
 st.addEventListener('pointermove',e=>{if(e.pointerType!='touch'||e.buttons)st._p=[e.clientX,e.clientY]});st.addEventListener('pointerleave',()=>st._p=null);const k=f.js?f.js(st,vals):null;return k||(()=>{})}
