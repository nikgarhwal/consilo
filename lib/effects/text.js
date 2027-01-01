// Text effects. Copy any block to add your own: see CONTRIBUTING.md
effect({id:'typewriter',group:'text',name:'Typewriter',also:'typing text terminal letters',
what:'Letters appear one by one, as if someone is typing.',
use:'A short headline, or a list of things you offer.',avoid:'Long paragraphs. People read faster than it types.',
for:['web','app','social','video'],
c:[['speed','Typing speed','How many letters appear each second',4,30,12,'letters a second'],['hold','Pause','How long the finished line stays before it is cleared',.5,4,1.5,'seconds']],
html:'<p class="big"><span class="t"></span><i></i></p>',
css:'.big{font-size:1.5em;min-height:1.3em}i{display:inline-block;width:.09em;height:1em;background:var(--accent);margin-left:.08em;vertical-align:-.12em;animation:bl 1s steps(2) infinite}@keyframes bl{50%{opacity:0}}',
js(r){const L=['Fresh bread daily','Open until six','Come say hello'],e=r.querySelector('.t');let i=0,s=0;return(t,v)=>{if(!s||t<s)s=t;const w=L[i],n=(t-s)*v.speed;e.textContent=w.slice(0,Math.floor(n));if(n>w.length+v.hold*v.speed){i=(i+1)%L.length;s=t}}},
say:v=>`The headline types itself one letter at a time at about ${v.speed} letters a second, with a thin blinking cursor in the accent colour. Each finished line stays for ${v.hold} seconds before the next one. Reserve the full height first so nothing below it jumps.`});

effect({id:'blur-reveal',group:'text',name:'Blur to sharp',also:'blur-to-sharp text reveal focus',
what:'Words start blurry and come into focus, one after another.',
use:'A calm opening line on a home page or film title.',avoid:'Small text, or many places on one page.',
for:['web','app','social','video'],
c:[['blur','Starting blur','How out of focus the words are at first',4,30,14,'px'],['time','Time per word','How long each word takes to become sharp',.3,2,.9,'seconds']],
html:'<p class="big"><b>Quiet</b> <b>rooms</b> <b>by</b> <b>the</b> <b>sea</b></p>',
css:'.big{font-size:1.6em}b{display:inline-block;font-weight:inherit}',
js(r){const b=[...r.querySelectorAll('b')];return(t,v)=>{const T=v.time*(1+b.length*.25)+2,p=t%T;b.forEach((e,i)=>{const k=U.ease(U.clamp((p-i*v.time*.25)/v.time));e.style.filter=`blur(${(1-k)*v.blur}px)`;e.style.opacity=k})}},
say:v=>`Each word starts blurred by ${v.blur}px and invisible, then sharpens over ${v.time} seconds. Words follow each other with a short overlap, left to right. It plays once when the text comes into view.`});

effect({id:'expressive-type',group:'text',name:'Expressive type',also:'expressive typography kinetic typography variable font wave',
what:'The letters themselves move: they swell, thin out and stretch in a wave.',
use:'One big word that carries the mood: music, sport, fashion.',avoid:'Anything people need to read quickly.',
for:['web','social','video','poster','flyer'],still:'The same word frozen mid-wave, with thick and thin letters side by side.',
c:[['range','Strength','How far the letters change between thin and thick',10,100,85,'%'],['speed','Wave speed','How fast the wave passes through the word',.2,3,1,'×']],
html:'<p class="big">LOUDER</p>',css:'.big{font-family:"Archivo";font-size:2.7em;letter-spacing:-.01em;white-space:nowrap}b{display:inline-block;font-weight:400}',
js(r){const b=U.split(r.querySelector('.big'));return(t,v)=>b.forEach((e,i)=>{const k=(Math.sin(t*2.4*v.speed-i*.8)+1)/2;e.style.fontWeight=Math.round(500+(k-.5)*800*v.range/100);e.style.transform=`scaleY(${1+(k-.5)*.7*v.range/100})`})},
say:v=>`Set the main word very large in a variable font. A wave runs through it at ${v.speed}× speed: each letter changes weight and height in turn, using ${v.range}% of the font's range from thin to heavy.`});

effect({id:'word-swap',group:'text',name:'Word swap',also:'rotating words flip text change',
what:'One word in a sentence keeps changing while the rest stays still.',
use:'Showing several uses or customers in one line.',avoid:'More than five words. Nobody waits for the sixth.',
for:['web','app','social','video'],
c:[['stay','Time on each word','How long you can read each word',.8,4,1.6,'seconds'],['words','Words that take turns','Separate them with commas','text',120,'today, together, for you']],
html:'<p class="big">Made for<br><span><b>bakers</b><b>painters</b><b>runners</b></span></p>',
css:'.big{font-size:1.5em;line-height:1.25}span{display:grid;overflow:hidden;color:var(--accent)}b{grid-area:1/1;font-weight:inherit}',
js(r){const b=[...r.querySelectorAll('b')];return(t,v)=>{const n=t/v.stay,i=Math.floor(n)%b.length,k=U.ease(U.clamp((n%1)*v.stay/.45));b.forEach((e,j)=>{const cur=j==i,prev=j==(i+b.length-1)%b.length;e.style.transform=`translateY(${cur?(1-k)*105:prev?-k*105:105}%)`})}},
say:v=>`The last word of the headline changes every ${v.stay} seconds, between the original word and: ${v.words}. The old word slides up and out while the next slides in from below. The rest of the sentence stays still, and the space fits the longest word.`});

effect({id:'scramble',group:'text',name:'Scramble',also:'decode glitch text matrix hacker',
what:'Random letters shuffle, then settle into the real words.',
use:'Tech, games, music, anything a bit mysterious.',avoid:'Friendly or formal brands. It can feel cold.',
for:['web','app','social','video'],
c:[['time','Time to settle','How long until the words are readable',.4,3,1.4,'seconds']],
html:'<p class="big">ACCESS GRANTED</p>',css:'.big{font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:1.25em}',
js(r){const e=r.querySelector('.big'),W=e.textContent,C='ABCDEFGHKLMNPRSTUVXYZ023456789#%&';let q=-1;return(t,v)=>{const f=Math.floor(t*18);if(f==q)return;q=f;const p=(t%(v.time+1.8))/v.time;e.textContent=[...W].map((c,i)=>c==' '||i/W.length<p?c:C[(f*7+i*13)%C.length]).join('')}},
say:v=>`When the text appears, every letter shuffles through random characters and locks into place from left to right over ${v.time} seconds. Screen readers get the real words straight away.`});

effect({id:'marquee',group:'text',name:'Marquee',also:'ticker scrolling text banner loop logos',
what:'A line of words or logos slides sideways without ever ending.',
use:'Client names, a slogan, sale news, event dates.',avoid:'Information people must read in full.',
for:['web','app','social','video','poster','flyer'],still:'The line runs off both edges of the page, cut mid-word, so it feels endless.',
c:[['speed','Speed','How fast the line slides',10,200,60,'px a second'],['tilt','Slant','Turns the whole band by a few degrees',-10,10,-4,'°'],['gap','Gap','The empty space between items',8,80,24,'px'],['words','Words in the band','Separate them with commas','text',160,'New season, Open late, Live music, Free entry']],
html:'<div class="band"><div class="row"></div></div>',
css:'.band{position:absolute;left:-10%;right:-10%;background:var(--accent);color:var(--on);padding:.55em 0;transform:rotate(calc(var(--tilt)*1deg));overflow:hidden}.row{display:flex;width:max-content;font-size:1.15em}span{white-space:nowrap;padding-right:calc(var(--gap)*1px)}',
js(r){const w=r.querySelector('.row'),I=['New season','Slow food','Open late','Live music','Free entry'];w.innerHTML=[...I,...I,...I,...I].map(x=>`<span>${x}</span>`).join('');return(t,v)=>{const W=w.scrollWidth/4;w.style.transform=`translateX(${-(t*v.speed)%W}px)`}},
say:v=>`A full-width band in the accent colour, ${v.tilt?`slanted by ${v.tilt}°`:'perfectly level'}, with these phrases sliding left in an endless seamless loop at ${v.speed}px a second and ${v.gap}px between items: ${v.words}. It pauses when someone points at it.`});

effect({id:'highlighter',group:'text',name:'Highlighter',also:'marker underline draw emphasis',
what:'A marker stroke sweeps behind the words that matter.',
use:'Pointing at one key phrase in a sentence.',avoid:'More than one or two phrases on a page.',
for:['web','app','social','video','poster','flyer','card'],still:'The finished marker stroke printed behind the words, with slightly uneven ends.',
c:[['time','Sweep time','How long the stroke takes',.2,2,.7,'seconds'],['thick','Thickness','How much of the letter height is covered',15,100,45,'%']],
html:'<p class="big">We fix bikes <b>while you wait</b></p>',
css:'.big{font-size:1.35em;line-height:1.35}b{font-weight:inherit;background:linear-gradient(var(--mark),var(--mark)) no-repeat 0 92%;background-size:calc(var(--k,1)*100%) calc(var(--thick)*1%)}',
js(r){const b=r.querySelector('b');return(t,v)=>b.style.setProperty('--k',U.ease(U.clamp(((t%(v.time+2.4))-.4)/v.time)))},
say:v=>`Behind the most important phrase, a marker stroke in the second accent colour sweeps from left to right in ${v.time} seconds, covering the lower ${v.thick}% of the letters.`});

effect({id:'count-up',group:'text',name:'Count up',also:'number counter statistics',
what:'A number runs up from zero to its real value.',
use:'One true, impressive number.',avoid:'Made-up numbers, or a row of four just to fill space.',
for:['web','app','social','video'],
c:[['time','Counting time','How long it takes to reach the number',.5,4,1.8,'seconds']],
html:'<p class="big"><b>0</b></p><p>loaves baked last year</p>',css:'.big{font-size:2.6em;font-variant-numeric:tabular-nums;line-height:1}',
js(r){const b=r.querySelector('b');return(t,v)=>{b.textContent=Math.round(18250*U.ease(U.clamp((t%(v.time+2))/v.time))).toLocaleString('en')}},
say:v=>`Key numbers count up from zero over ${v.time} seconds when they come into view, slowing at the end. Use digits of equal width so nothing wobbles. Only use numbers I give you.`});
