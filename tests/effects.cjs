// Tries every effect on every format and every style: node tests/effects.cjs [i/n]
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const [i, n] = (process.argv[2] || '0/1').split('/').map(Number);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 700 } });
  let bad = 0; const errs = new Set, ok = (t, v) => { console.log(v ? 'ok  ' : 'FAIL', t); if (!v) bad++ };
  p.on('pageerror', e => errs.add(e.message + (e.stack || '').split('\n')[1])); p.on('console', m => m.type() == 'error' && errs.add(m.text()));
  await p.goto(process.env.PAGE || 'file://' + path.join(__dirname, '../consilo.html')); await p.waitForTimeout(800);
  for (const k of (await p.evaluate(() => { playing = false; return MAKE.map(m => m[0]) })).filter((_, j) => j % n == i)) {
    const r = await p.evaluate(k => {
      const o = []; let c = 0; for (const f of FX) {
        S = S0(); S.make = k; if (!fits(f)) continue; c++; if (lastMake != k) refresh(); fxOn(f.id, true);
        if (!RUN.some(r => r[0] == f.id) || !MARK[f.id]?.e && f.id != 'logo-build') o.push(f.id);
        for (const [id, t] of RUN) try { t(.1); t(1.3); t(4) } catch (e) { o.push(id + ' ' + e.message) }
        const t = promptText(); if (/undefined|NaN|null|\[object/.test(t) || !t.includes(f.name)) o.push('prompt ' + f.id)
      } return [c, o]
    }, k); ok(`${k}: ${r[0]} effects ${r[1]}`, !r[1].length)
  }
  const s = await p.evaluate(([i, n]) => { const o = []; let c = 0; STYLES.forEach((s, j) => { if (j % n != i) return; c++; S = S0(); S.s = { ...SID[s[0]].set }; for (const k in s[5]) if (clean(S).s[k] !== s[5][k]) o.push(s[0] + ' setting ' + k); refresh(); if (BAD < 3) o.push(s[0] + ' contrast ' + BAD.toFixed(1)) }); return [c, o] }, [i, n]); ok(`${s[0]} styles ${s[1]}`, !s[1].length);
  ok('no page errors ' + [...errs].slice(0, 6), !errs.size); await b.close(); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('STOPPED', e.message.slice(0, 600)); process.exit(1) });
