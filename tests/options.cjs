// ("Leans with speed" only shows while scrolling, so it is left out.)
// node tests/options.cjs make i/n [one]: with "one", a single thing is chosen first. tries the tiles and sliders of the menu and reports any that changed nothing on the big screen
const { chromium } = require('playwright');
(async () => {
  const mk = process.argv[2], [pi, pn] = (process.argv[3] || '0/1').split('/').map(Number), one = !!process.argv[4];
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1300, height: 800 } });
  p.on('pageerror', e => console.log('ERR', mk, e.message, e.stack?.split('\n')[1]));
  p.on('console', m => m.type() == 'error' && console.log('CON', m.text()));
  await p.goto(process.env.PAGE || 'file://' + require('path').join(__dirname, '../consilo.html'));
  await p.waitForTimeout(700);
  const secs = (await p.evaluate(m => { change(() => S.make = m); playing = false; return MENU.filter(m => seen(m)).map(m => m[0]) }, mk)).filter((s, i) => i % pn == pi && s != 'make');
  for (const s of secs) {
    const r = await p.evaluate(([s, one]) => {
      SEL = null; openMenu(s); if (one) { const t = KOF[s], k = t && sib(t)[0]; if (!k) return [0, []]; SEL = { t, k }; ONE = true; openMenu(s) }
      const base = JSON.stringify(S), out = []; let n = 0;
      const back = () => { S = clean(JSON.parse(base)); refresh() };
      const strip = t => t.replace(/lens\d+|fx\d+|icg\d+/g, '');
      const shot = () => strip(pv().outerHTML + $('#over').innerHTML + $('#lenses').innerHTML) + $$('#pv canvas').map(c => c.S ? JSON.stringify([c.dataset.o, c.S, c.C]) : '').join() + $('#wobd').getAttribute('scale') + JSON.stringify([S.o, S.at, S.s.mo, S.s.feel, S.s.msp, S.s.mam]);
      for (const sp of specs(MENU.find(m => m[0] == s)).flatMap(x => x.t == 'fold' ? x.when && !x.when() ? [] : x.items : [x])) {
        back(); if (sp.when && !sp.when()) continue;
        const step = sp.t == 'tiles' ? Math.ceil(sp.items.length / 40) : 1;
        const items = sp.t == 'tiles' ? sp.items.filter((_, i) => i % step == 0) : sp.t == 'range' ? [{ n: sp.n, is: () => false, f: () => sp.set(sp.get() == sp.b ? sp.a : sp.b) }] : [];
        for (const it of items) {
          if (it.dim?.()) continue;
          back(); n++;
          if (it.is() && !it.multi) continue;
          const a = shot(); it.f();
          if (a == shot() && it.n != 'Leans with speed') out.push((sp.n || '') + '/' + it.n);
        }
      }
      back(); return [n, out];
    }, [s, one]);
    if (r[0]) console.log(r[1].length ? 'FAIL' : 'ok  ', mk + (one ? ' one' : ''), s, r[0], r[1].length ? 'NO CHANGE: ' + r[1].join(', ') : 'ok');
  }
  await b.close();
})();
