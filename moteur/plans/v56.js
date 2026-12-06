  // ======================= PLANS v56 : cartes graphiques =======================
  const gpu = (c = 'G') => { const g = grid(60, 26); rect(g, 0, 2, 60, 20, c); rect(g, 0, 2, 60, 3, 'g'); disc(g, 16, 12, 8, 8, 'K'); disc(g, 42, 12, 8, 8, 'K'); for (let a = 0; a < 6.28; a += 1.05) { line(g, 16, 12, Math.round(16 + Math.cos(a) * 7), Math.round(12 + Math.sin(a) * 7), 'h'); line(g, 42, 12, Math.round(42 + Math.cos(a) * 7), Math.round(12 + Math.sin(a) * 7), 'h'); } for (let k = 0; k < 10; k++) rect(g, 6 + k * 5, 22, 3, 4, 'Y'); return outline(g); };
  const bars = (p, x, y, t0, vals, cols) => vals.forEach((v, k) => { const b = el(p, `<div style="width:120px;height:${v}px;background:${cols[k]};border:6px solid #140C1C"></div>`, { x: x + k * 170, y: y - v / 2, z: 6 }); tl.set(b, { autoAlpha: 0 }, 0); tl.set(b, { autoAlpha: 1, scaleY: 0, transformOrigin: '50% 100%' }, t0 + k * .15); for (let q = 1; q <= 4; q++) tl.set(b, { scaleY: q / 4 }, t0 + k * .15 + q * .05); });
  { const i = 0, s = plan(i, shop); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const gp = sprite(s.cam, gpu(), 7, 780, 980, 6);
    tl.set(gp, { y: 400 }, 0); for (let k = 0; k <= 6; k++) tl.set(gp, { y: 400 + k * 97 }, .15 + k * .04); sparks(s.cam, 780, 960, .5, a1(i));
    plate(s.cam, 'LA MEILLEURE !', 10, '#140C1C', '#F2C94C', 540, 690, ww(i, 'meilleure')); punch(ww(i, 'meilleure'), 1.1); jump(v, ww(i, 'acheter'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); const tc = ww(i, 'console');
    sprite(s.cam, gpu(), 5, 800, 860, 6); const cs = sprite(s.cam, console_(), 6, 800, 1020, 6); tl.set(cs, { autoAlpha: 0 }, 0); tl.set(cs, { autoAlpha: 1, scale: 1.5 }, tc); tl.set(cs, { scale: 1 }, tc + .08);
    plate(s.cam, "PRIX D'UNE CONSOLE", 8, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.12); zoomSteps(s, a0(i), a1(i), 1, 1.1); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ww(i, '2017')); const t7 = ww(i, '2017'); big(s.cam, '2017', 16, 'Y', 540, 680, t7); punch(t7, 1.12);
    const gp = sprite(s.cam, gpu(), 11, 540, 980, 5); const tn = ww(i, 'nvidia'); plate(s.cam, 'GTX 1080 TI', 10, '#F4F0E8', '#5AA84A', 540, 1170, tn); punch(tn, 1.1); sparks(s.cam, 540, 960, tn, a1(i)); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, gpu(), 11, 540, 980, 5); const tp = ww(i, 'sept');
    plate(s.cam, '700 DOLLARS', 12, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.14); rainCoins(s.cam, tp, 6); sprite(s.cam, console_(), 6, 540, 1170, 6); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); big(s.cam, '2025', 16, 'Y', 540, 680, ww(i, '2025'), ww(i, 'nouvelle')); punch(ww(i, '2025'), 1.12);
    const gp = sprite(s.cam, gpu('K'), 13, 540, 980, 5); plate(s.cam, 'RTX 5090', 12, '#F4F0E8', '#3A3A4A', 540, 680, ww(i, 'nouvelle'));
    const td = ww(i, 'deux'); plate(s.cam, '2000 DOLLARS', 11, '#F4F0E8', '#C8302E', 540, 1170, td); punch(td, 1.16); shake(td, 16, .3); flash(td); rainCoins(s.cam, td + .1); }
  { const i = 8, s = plan(i, shop); trans(i, 's'); const tt = ww(i, 'trois'); bars(s.cam, 370, 1120, a0(i) + .05, [130, 370], ['#5AA84A', '#C8302E']);
    big(s.cam, 'X3', 20, 'Y', 540, 690, tt); punch(tt, 1.18); shake(tt, 16, .3); sparks(s.cam, 540, 800, tt, a1(i)); }
  { const r = angryPig(9, 'trois'); big(r.s.cam, 'TROIS FOIS ?!', 10, 'Y', 540, 1150, a0(9) + .1); }
  { const i = 10, s = plan(i, workshop); trans(i, 'f'); const sv = [0, 1, 2].map(k => sprite(s.cam, server(), 6, 300 + k * 240, 960, 5)); const tc = ww(i, 'centres');
    sv.forEach((e, k) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, y: 700 }, tc + k * .1); for (let q = 1; q <= 4; q++) tl.set(e, { y: 700 + q * 65 }, tc + k * .1 + q * .04); });
    plate(s.cam, 'MAJORITÉ DES REVENUS', 7, '#140C1C', '#F2C94C', 540, 690, ww(i, 'majorité')); punch(ww(i, 'majorité'), 1.1);
    const ti = ww(i, "l'intelligence"); plate(s.cam, 'CENTRES DE DONNÉES IA', 7, '#F4F0E8', '#9B6BFF', 540, 1170, ti); punch(ti, 1.14); sparks(s.cam, 540, 960, ti, a1(i), 'V'); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const pd = sprite(s.cam, pad(), 11, 540, 980, 5); const tj = ww(i, 'joueurs'); plate(s.cam, 'LES JOUEURS', 12, '#140C1C', '#7FD8E8', 540, 690, tj); punch(tj, 1.1);
    const tp = ww(i, 'priorité'); tl.set(pd, { rotation: 20, y: 1060 }, tp); plate(s.cam, 'PLUS LA PRIORITÉ', 8, '#F4F0E8', '#C8302E', 540, 1170, tp); punch(tp, 1.14); shake(tp, 12, .25);
    plate(s.cam, '(AVIS DU LOUP)', 6, '#140C1C', '#F4F0E8', 540, 820, ww(i, 'avis')); }
  cryPig(12, 'ET MOI ?', 'moi');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const sv = [0, 1, 2].map(k => sprite(s.cam, server(), 5, 300 + k * 240, 900, 5)); const tr = ww(i, 'reste');
    const gp = sprite(s.cam, gpu(), 4, 540, 1100, 6); tl.set(gp, { autoAlpha: 0 }, 0); tl.set(gp, { autoAlpha: 1, scale: 1.6 }, tr); tl.set(gp, { scale: 1 }, tr + .08);
    plate(s.cam, 'LES MIETTES', 12, '#F4F0E8', '#C8302E', 540, 690, ww(i, 'prends')); punch(ww(i, 'prends'), 1.12); punch(tr, 1.1); }
  endQ('2000 DOLLARS POUR JOUER ?', 13);
})();
