// Puts everything into one file that opens with a double click. Run: node build.mjs
import fs from'fs';const at=f=>new URL(f,import.meta.url),rd=f=>fs.readFileSync(at(f),'utf8'),safe=s=>s.replaceAll('</script','<\\/script');
const fx=fs.readdirSync(at('lib/effects/')).filter(f=>f.endsWith('.js')).sort().map(f=>'{\n'+rd('lib/effects/'+f)+'\n}');
const js=[...['art','thumb','pals','idth','ic'].map(f=>`data/${f}.js`),'app/core.js',...'styles-1 engine looks styles-2 styles-3 icons photolink draw sections brand-views names ideas views from-picture fx-kit'.split(' ').map(f=>`lib/${f}.js`)].map(rd).concat(fx,[rd('lib/variations.js')],['state','live','live-more','library','hover','menu','prompt','main'].map(f=>rd(`app/${f}.js`))).join('\n;');
const put={'/*FONTS*/':rd('data/fonts.css'),'/*CSS*/':rd('lib/design.css')+rd('app/page.css'),'<!--FILTERS-->':rd('lib/filters.svg'),'/*T3*/':safe(rd('lib/three-objects.js')),'/*JS*/':safe(js)};let h=rd('app/page.html');for(const k in put)h=h.replace(k,()=>put[k]);
h=h.replace('<!--NOTICE-->',()=>'<!--\n'+rd('licenses/NOTICE.txt').trim()+'\n-->');
fs.writeFileSync(at('consilo.html'),h);console.log('consilo.html',(h.length/1048576).toFixed(1)+' MB');
