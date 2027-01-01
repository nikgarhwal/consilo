// Checks the main things people do: node tests/app.cjs
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1440, height: 860 } });
  await c.grantPermissions(['clipboard-read', 'clipboard-write']);
  const p = await c.newPage(); p.setDefaultTimeout(5000); let bad = 0;
  const ok = (n, v) => { console.log(v ? 'ok  ' : 'FAIL', n); if (!v) bad++ }, errs = [], net = [];
  p.on('pageerror', e => errs.push(e.message + (e.stack || '').split('\n')[1])); p.on('console', m => m.type() == 'error' && errs.push(m.text()));
  p.on('request', r => /^https?:/.test(r.url()) && net.push(r.url()));
  await p.goto(process.env.PAGE || 'file://' + path.join(__dirname, '../consilo.html')); await p.waitForTimeout(1200);
  const ev = (f, a) => p.evaluate(f, a), menu = n => p.click(`#rail .it:has(span:text-is("${n}"))`);
  const tile = n => p.click(`#opts .tile:has(.nm0:text-is("${n}")) >> nth=0`), sel = q => p.locator('#pv ' + q).first();
  const part = async (n, f) => { try { await f() } catch (e) { ok(n + ' STOPPED ' + e.message.slice(0, 900), false); await ev(() => { $('#pd').close?.(); find = ''; $('#find').value = ''; S = S0(); SEL = null; lastMake = ''; refresh(); openMenu('style') }) } };
  await part('whole design', async () => {
    await menu('Colours'); await tile('Ember'); ok('a colour set changes the design', await ev(() => getComputedStyle(pv()).backgroundColor != 'rgb(250, 245, 236)'));
    await p.click('#undo'); ok('undo', await ev(() => getComputedStyle(pv()).backgroundColor == 'rgb(250, 245, 236)'));
  });
  await part('one button', async () => {
    await sel('.hero .bt').click(); ok('clicking a button opens Buttons for only that one', await ev(() => cur == 'buttons' && SEL.t == 'bt' && ONE));
    const others = () => ev(() => $$('#pv .bt').slice(3).map(e => e.style.cssText).join()), o0 = await others();
    await tile('Neon'); await p.click('#opts .sw button[title="Second colour"] >> nth=0');
    ok('one button changes', await ev(() => $('#pv .hero .bt').style.boxShadow.includes('14px'))); ok('the other buttons stay the same', o0 == await others());
    await p.fill('#opts [data-its]', 'Taste <b> it'); ok('its words change, safely', (await sel('.hero .bt').textContent()) == 'Taste <b> it');
    await p.click('.seg2 button:has-text("All buttons")'); await tile('Sticker with hard shadow');
    ok('all buttons change, the single one keeps its own look', await ev(() => { const L = $$('#pv .bt:not(.two)'); return L[0].style.boxShadow.includes('14px') && L.slice(1).every(e => e.style.boxShadow.includes('5px 5px 0px')) }));
    await p.click('.scope .cx'); await p.click('#opts button:has-text("Choose one button")'); await p.click('#opts button:has-text("Put an icon in it")'); await p.fill('.lfind', 'rocket'); await tile('Rocket');
    ok('an icon goes into a button', await ev(() => !!selEl().querySelector('.ici svg path')));
  });
  await part('one panel', async () => {
    await p.keyboard.press('Escape'); await menu('Colours'); await sel('.cd').click({ position: { x: 5, y: 40 } }); ok('clicking a panel opens Panels', await ev(() => cur == 'panels' && SEL.t == 'panel'));
    const p0 = await ev(() => $$('#pv .cd')[1].style.cssText); await tile('Outline only'); ok('one panel changes, its neighbour does not', await ev(q => $$('#pv .cd')[0].style.borderWidth == '2px' && $$('#pv .cd')[1].style.cssText == q, p0));
    const bx = await sel('.cd').boundingBox(); await p.mouse.move(bx.x + 6, bx.y + 40); await p.mouse.down(); await p.mouse.move(bx.x + 60, bx.y + 74, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(400); const by = await sel('.cd').boundingBox();
    ok('a chosen panel can be dragged ' + [by.x - bx.x, by.y - bx.y].map(Math.round), Math.abs(by.x - bx.x - 54) < 9 && Math.abs(by.y - bx.y - 34) < 9); ok('dragging does not choose something else', await ev(() => SEL?.t == 'panel'));
  });
  await part('icons', async () => {
    await sel('.cd .ico').click(); ok('clicking an icon opens Icon style', await ev(() => cur == 'iconstyle' && SEL.t == 'icon')); await p.click('#bar button:has-text("Change icon")'); ok('the whole icon library is there', await ev(() => ICT.length > 2500 && $$('#opts .ico5 .tile').length >= 40));
    await p.fill('.lfind', 'cake'); const i = await ev(() => $$('#pv .cd .ico').map(e => e.innerHTML)); await tile('Cake'); ok('one icon changes', await ev(i => $('#pv .cd .ico').innerHTML != i[0] && $$('#pv .cd .ico')[1].innerHTML == i[1], i));
  });
  await part('one headline', async () => {
    await sel('.cd h3').click(); await p.click('#bar button:has-text("Animate")'); await tile('Letter wave'); await p.waitForTimeout(200); ok('an effect can play on one chosen headline', await ev(() => MARK['letter-wave'].e.tagName == 'H3'));
    await ev(() => select(null)); await p.click('#opts .chips button:text-is("Words")'); await tile('Typewriter'); await p.waitForTimeout(700); const h = await ev(() => $('#pv h1 span').textContent.length); await p.waitForTimeout(400); ok('typewriter plays', h != await ev(() => $('#pv h1 span').textContent.length));
    const q0 = await ev(() => JSON.stringify(S.fx)); await p.hover('#opts .tile:has(.nm0:text-is("Scramble"))'); await p.waitForTimeout(700); ok('pointing at an effect tries it', await ev(() => !!TRY && !!S.fx.scramble)); await p.mouse.move(900, 845); await p.waitForTimeout(200); ok('moving away puts the design back', q0 == await ev(() => JSON.stringify(S.fx)));
    await tile('Scramble'); ok('one headline effect replaces the other, and says so', (await p.textContent('#cap')).includes('takes the place of Typewriter') && await ev(() => !S.fx.typewriter));
    await tile('Scramble'); ok('a second click switches it off', await ev(() => !S.fx.scramble)); await tile('Scramble'); await p.click('#opts .tile:has(.nm0:text-is("Scramble")) .adj'); ok('Change opens its settings', await ev(() => FXV == 'scramble'));
    await p.click('#opts .va0 .tile >> nth=1'); ok('a version sets its values', await ev(() => { const f = fxById('scramble'), v = varVals(f, f.va[1]); return Object.keys(v).every(k => S.fx.scramble[k] === v[k]) }));
    await sel('.cd h3').click(); ok('clicking another headline moves the effect there', await ev(() => FXV == 'scramble' && S.at.scramble == SEL.k));
    await menu('On this design'); await p.click('.lay0 [aria-label="Switch off: Scramble"]'); ok('an effect can be switched off without losing it', await ev(() => !!S.fx.scramble && !onFx().includes('scramble'))); await p.click('.lay0 [aria-label="Switch on: Scramble"]');
    await menu('Ready-made sets'); const n0 = await ev(() => JSON.stringify([S.fx, S.at, S.set])); await tile('Cinema'); ok('a ready-made set adds its effects', await ev(() => !!S.fx['film-title'] && S.s.mo == 'blurin')); await p.click('#undo'); ok('undo removes the set', n0 == await ev(() => JSON.stringify([S.fx, S.at, S.set])));
  });
  await part('one picture, one part', async () => {
    await ev(() => select({ t: 'pic', k: sib('pic')[1] })); await p.click('#bar button:has-text("Change picture")'); await p.selectOption('#opts .lsel', { label: 'Animals' }); await tile('Red Panda'); const has = i => ev(i => $$('#pv .pic')[i].querySelector('.im').style.backgroundImage.includes(ART['s-red-panda'].src.slice(0, 900)), i); ok('one picture changes', await has(1) && !await has(2));
    await ev(() => openMenu('parts')); await p.click('ol.parts .pn:has-text("Key points")'); await tile('Main colour'); ok('one part changes', await ev(() => part().tn == 'main')); await p.selectOption('#opts select', 'neon-sign'); ok('one part can have its own style', await ev(() => part().st == 'neon-sign'));
  });
  await part('moving, pausing, searching', async () => {
    await p.click('#play'); ok('pause', (await p.textContent('#play')) == 'Play'); await p.click('#play');
    await p.fill('#find', 'blue'); ok('search finds options', await p.locator('#opts .tile').count() > 3); await p.fill('#find', '');
    await ev(() => openMenu('words')); await p.fill('#opts input[type=text] >> nth=0', 'Crumb & Co <b>'); ok('typing changes the design safely', (await p.textContent('#pv .logo')).includes('Crumb & Co <b>'));
  });
  await part('the prompt', async () => {
    await p.click('#prompt'); await p.fill('#q-about', 'A bakery'); await p.click('#copy'); const t = await ev(() => navigator.clipboard.readText()), miss = ['A bakery', 'Scramble', 'Crumb & Co', 'different on purpose', 'Taste <b> it', 'Neon sign'].filter(x => !t.toLowerCase().includes(x.toLowerCase()));
    ok('prompt copied ' + miss, !miss.length); ok('one chosen picture is not named', !/red panda/i.test(t)); ok('prompt has no broken words', !/undefined|NaN|null|\[object|\$\{/.test(t)); if (process.env.SHOW) console.log(t); await p.click('#pclose');
  });
  await part('keeping designs', async () => {
    const st = () => ev(() => JSON.stringify([S.o, S.b, S.fx, S.at])); await menu('My designs'); await p.click('#opts button:has-text("Keep this design")'); const before = await st();
    await p.reload(); await p.waitForTimeout(900); ok('the design is remembered, with every single change', before == await st());
    await p.click('#reset'); ok('start over', await ev(() => !Object.keys(S.o).length)); await menu('My designs'); await p.click('.keeps li button >> nth=0'); ok('a kept design opens again', before == await st());
    await p.click('#phone'); ok('phone view', await ev(() => pv().offsetWidth == 430)); await p.click('#phone');
    await menu('Styles'); await ev(() => useStyle('bento')); ok('a new style keeps single changes and clears the rest', await ev(() => Object.keys(S.o).length > 3 && !Object.keys(S.o).some(k => k[0] == '*')));
  });
  await part('pointing', async () => {
    await ev(() => { S = S0(); S.s.img = 'a:oxbow'; SEL = null; S.s.mo = 'none'; HVK = 'bt'; refresh(); openMenu('hover'); }); await p.waitForTimeout(900); await ev(() => { walk = null; setTop(0) }); await p.waitForTimeout(300);
    for (const [K, q] of [['bt', '.hero .bt'], ['panel', '.cd'], ['pic', '.hero .pic']]) {
      const dead = []; for (const x of await ev(K => HVG.filter(g => g[0] != 'pic' || K == 'pic').flatMap(g => g[2].split(' ')), K)) {
        await ev(([K, x]) => { S.o = { ['*' + K]: { hv: x, hvt: 8 } }; refresh(); ghostTill = 0 }, [K, x]); await p.mouse.move(900, 840); await p.waitForTimeout(110);
        const look = () => ev(q => { const e = $('#pv ' + q), c = getComputedStyle(e), f = [e, ...e.querySelectorAll('.hvo i,.im')]; return f.map(e => { const c = getComputedStyle(e); return [c.translate, c.scale, c.rotate, c.filter, c.boxShadow, c.borderRadius, c.opacity, c.clipPath, c.animationName].join() }).join('|') }, q), a = await look(), b = await sel(q).boundingBox();
        await p.mouse.move(b.x + b.width * .3, b.y + b.height * .4); await p.waitForTimeout(150); if (a == await look()) dead.push(x)
      } ok(`every way of pointing at a ${K} shows something ${dead}`, !dead.length) }
    await menu('When pointed at'); await p.click('.seg3 button:text-is("Buttons")'); await ev(() => { S.o = {}; refresh(); panel() }); await tile('Retro'); ok('a quick choice sets everything', await ev(() => S.o['*bt'].hv == 'hard nudge' && S.o['*bt'].hvp == 'sink'));
    await p.click('.on1 [aria-label="Take off: Slides to the side"]'); ok('the cross takes one off', await ev(() => S.o['*bt'].hv == 'hard')); ok('kept after cleaning', await ev(() => clean(JSON.parse(JSON.stringify(S))).o['*bt'].hv == 'hard'));
  });
  await part('the prompt is only about the look', async () => {
    const bad = await ev(() => { const keep = S, out = new Set, r = a => a[Math.random() * a.length | 0], names = Object.values(ART).map(a => a.name).filter(n => n.length > 6 && n != 'Colourful shapes'), parts = Object.values(BLOCK).map(b => '“' + b[0] + '”'), words = [W0.head, W0.text, 'Made to last', ...FX.flatMap(f => f.c.filter(c => c[3] == 'text').map(c => c[5]))].filter(w => String(w).length > 5);
      for (let i = 0; i < 260; i++) { S = S0(); S.make = r(['web', 'app', 'poster', 'social', 'slide']); S.base = r(STYLES)[0]; S.s = { ...SID[S.base].set }; S.s.img = 'a:' + r(Object.keys(ART)); S.s.bgk = r(optOf('bgk').o)[0]; for (let j = 0; j < 4; j++) { const f = r(FX); if (fits(f)) S.fx[f.id] = fxDefaults(f) } S.b[2].tn = 'dark'; S.o = { '3.pic.0': { img: 'a:' + r(Object.keys(ART)), fx: 'grain:40' }, '2.bt.0': { fill: '4', dx: 90 }, '2.title.0': { tf: 'outline' } }; S.at = { scramble: '2.title.0' };
        const t = promptText(); for (const n of names) if (t.includes(n)) out.add(n); for (const n of parts.concat(words)) if (t.includes(n)) out.add(n); if (/undefined|NaN|\[object/.test(t)) out.add('broken') } S = keep; return [...out] });
    ok('no exact picture, part of the page or sample words in the prompt ' + bad.slice(0, 8), !bad.length);
  });
  await part('sizes', async () => {
    for (let i = 0; i < 5; i++) { await p.click('#lucky'); await p.waitForTimeout(80) }
    for (const [w, h] of [[1100, 700], [390, 800]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(200); ok('no sideways scroll at ' + w, await ev(() => document.documentElement.scrollWidth <= innerWidth)) }
  });
  ok('no page errors ' + [...new Set(errs)].slice(0, 6), !errs.length); ok('nothing loaded from the internet ' + net, !net.length);
  await b.close(); console.log(bad ? bad + ' failed' : 'All passed'); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('STOPPED', e.message.slice(0, 600)); process.exit(1) });
