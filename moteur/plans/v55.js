  // ======================= PLANS v55 : cartouches d'imprimante =======================
  const printer = () => { const g = grid(60, 38); rect(g, 4, 10, 52, 24, 'h'); rect(g, 4, 10, 52, 3, 'w'); rect(g, 12, 2, 36, 9, 'W'); rect(g, 10, 22, 40, 4, 'K'); rect(g, 8, 34, 44, 4, 'g'); rect(g, 46, 14, 6, 3, 'N'); return outline(g); };
  const cartr = (c = 'K') => { const g = grid(16, 22); rect(g, 0, 0, 16, 18, c === 'K' ? 'G' : c); rect(g, 2, 2, 12, 6, 'W'); rect(g, 5, 18, 6, 4, 'g'); return outline(g); };
  const syringe = () => { const g = grid(40, 10); rect(g, 6, 2, 24, 6, 'W'); rect(g, 8, 3, 14, 4, 'V'); rect(g, 0, 1, 6, 8, 'g'); rect(g, 30, 4, 10, 2, 'h'); return outline(g); };
  const chip2 = () => { const g = grid(18, 18); rect(g, 3, 3, 12, 12, 'K'); for (let k = 0; k < 4; k++) { rect(g, 0, 4 + k * 3, 3, 1, 'Y'); rect(g, 15, 4 + k * 3, 3, 1, 'Y'); rect(g, 4 + k * 3, 0, 1, 3, 'Y'); rect(g, 4 + k * 3, 15, 1, 3, 'Y'); } rect(g, 6, 6, 6, 6, 'y'); return g; };
  const itFlag = () => { const g = grid(36, 26); rect(g, 0, 0, 12, 26, '#2E8A3A'); rect(g, 12, 0, 12, 26, 'W'); rect(g, 24, 0, 12, 26, 'R'); return outline(g, 'W'); };
  const cross = () => { const g = grid(20, 20); line(g, 2, 2, 17, 17, 'R'); line(g, 3, 2, 17, 16, 'R'); line(g, 2, 3, 16, 17, 'R'); line(g, 17, 2, 2, 17, 'R'); line(g, 16, 2, 2, 16, 'R'); line(g, 17, 3, 3, 17, 'R'); return g; };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i), { mood: 1 }); const pr = sprite(s.cam, printer(), 7, 780, 1000, 6);
    const tp = ww(i, "d'encre"); plate(s.cam, "PLUS D'ENCRE !", 9, '#F4F0E8', '#C8302E', 540, 690, a0(i) + .1); punch(a0(i) + .1, 1.14); shake(a0(i) + .1, 16, .3);
    for (let t = a0(i) + .3; t < a1(i); t += .2) tl.set(pr, { x: 780 + (Math.round(t / .2) % 2 ? 8 : -8) }, t);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); const tc = ww(i, 'cartouches');
    for (let k = 0; k < 3; k++) { const c = sprite(s.cam, cartr(['T', 'V', 'Y'][k]), 7, 700 + k * 110, 980, 6); tl.set(c, { autoAlpha: 0 }, 0); tl.set(c, { autoAlpha: 1, y: 900 }, tc + k * .08); tl.set(c, { y: 980 }, tc + k * .08 + .06); }
    plate(s.cam, 'PAS CHÈRES !', 10, '#140C1C', '#5AA84A', 540, 1170, ww(i, 'chères')); punch(ww(i, 'chères'), 1.12); sparks(s.cam, 810, 960, ww(i, 'chères'), a1(i)); jump(v, ww(i, 'grave'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); sprite(s.cam, printer(), 10, 540, 1020, 4);
    const tg = ww(i, 'génériques'); for (let k = 0; k < 4; k++) { const c = sprite(s.cam, cartr(['T', 'V', 'Y', 'K'][k]), 6, 330 + k * 140, 860, 6); tl.set(c, { autoAlpha: 0 }, 0); tl.set(c, { autoAlpha: 1, scale: 1.5 }, tg + k * .07); tl.set(c, { scale: 1 }, tg + k * .07 + .06); }
    plate(s.cam, 'GÉNÉRIQUES', 11, '#140C1C', '#F2C94C', 540, 1170, tg); punch(tg, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const c = sprite(s.cam, cartr('T'), 11, 540, 1000, 4); const sy = sprite(s.cam, syringe(), 9, 820, 860, 6); const tr = ww(i, 'rechargeais');
    tl.set(sy, { rotation: -30 }, 0); for (let k = 0; k < 4; k++) { tl.set(sy, { x: 760, y: 880 }, tr + k * .3); tl.set(sy, { x: 700, y: 920 }, tr + k * .3 + .15); }
    plate(s.cam, 'RECHARGÉE MAISON', 8, '#F4F0E8', '#5AA84A', 540, 690, tr); punch(tr, 1.12); sparks(s.cam, 540, 960, tr, a1(i), 'N'); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); sprite(s.cam, cartr('T'), 13, 540, 990, 4); const tp = ww(i, 'puce'); const cp = sprite(s.cam, chip2(), 9, 540, 980, 6);
    tl.set(cp, { autoAlpha: 0 }, 0); tl.set(cp, { autoAlpha: 1, scale: 2 }, tp); tl.set(cp, { scale: 1 }, tp + .1); big(s.cam, 'UNE PUCE', 14, 'Y', 540, 690, tp); punch(tp, 1.16); shake(tp, 12, .25); sparks(s.cam, 540, 980, tp, a1(i)); }
  { const i = 8, s = plan(i, shop); trans(i, 's'); big(s.cam, '2016', 16, 'Y', 540, 680, ww(i, '2016'), ww(i, 'hp')); punch(ww(i, '2016'), 1.12); plate(s.cam, 'HP', 14, '#F4F0E8', '#2A4AB0', 540, 680, ww(i, 'hp'));
    sprite(s.cam, printer(), 9, 540, 1020, 4); const tb = ww(i, 'bloqué'); const c = sprite(s.cam, cartr('V'), 7, 540, 880, 6); const x = sprite(s.cam, cross(), 9, 540, 880, 7); tl.set(x, { autoAlpha: 0 }, 0); tl.set(x, { autoAlpha: 1, scale: 1.6 }, tb); tl.set(x, { scale: 1 }, tb + .08);
    tl.set(c, { x: 1400, rotation: 90 }, tb + .4); plate(s.cam, 'NON OFFICIELLE : BLOQUÉE', 6, '#F4F0E8', '#C8302E', 540, 1170, tb); punch(tb, 1.15); shake(tb + .05, 16, .3); }
  { const r = angryPig(9, 'refuse'); big(r.s.cam, 'REFUSÉE ?!', 12, 'Y', 540, 1150, ww(9, 'refuse')); }
  { const i = 10, s = plan(i, workshop); trans(i, 'f'); big(s.cam, '2020', 16, 'Y', 540, 680, ww(i, '2020'), ww(i, "l'italie")); const fl = sprite(s.cam, itFlag(), 10, 320, 960, 4); tl.set(fl, { autoAlpha: 0 }, 0); tl.set(fl, { autoAlpha: 1, scale: 1.4 }, ww(i, "l'italie")); tl.set(fl, { scale: 1 }, ww(i, "l'italie") + .1);
    const gv = sprite(s.cam, gavel(), 10, 790, 960, 5); const ta = ww(i, 'amende'); for (let k = 0; k < 3; k++) { tl.set(gv, { rotation: -25, y: 930 }, ta + k * .3); tl.set(gv, { rotation: 0, y: 960 }, ta + k * .3 + .12); shake(ta + k * .3 + .12, 12, .12); }
    plate(s.cam, '10 MILLIONS €', 10, '#140C1C', '#F2C94C', 540, 690, ww(i, 'dix')); punch(ww(i, 'dix'), 1.14); plate(s.cam, 'AMENDE', 12, '#F4F0E8', '#C8302E', 540, 1170, ta); punch(ta, 1.12); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); sprite(s.cam, printer(), 10, 540, 1020, 4); const tab = ww(i, "l'abonnement"); plate(s.cam, 'ABONNEMENT ENCRE', 8, '#140C1C', '#F2C94C', 540, 690, tab); punch(tab, 1.1);
    const tar = ww(i, 'arrêtes'); const cs = [0, 1, 2].map(k => sprite(s.cam, cartr(['T', 'V', 'Y'][k]), 6, 400 + k * 140, 860, 6)); const tm = ww(i, 'marchent');
    cs.forEach((c, k) => { const x = sprite(s.cam, cross(), 6, 400 + k * 140, 860, 7); tl.set(x, { autoAlpha: 0 }, 0); tl.set(x, { autoAlpha: 1 }, tm + k * .1); });
    plate(s.cam, 'TU ARRÊTES : BLOQUÉES', 7, '#F4F0E8', '#C8302E', 540, 1170, tar); punch(tar, 1.12); punch(tm, 1.14); shake(tm, 14, .3); flash(tm); }
  cryPig(12, 'EN LOCATION', 'location');
  winkPlan(13);
  { const i = 14, s = plan(i, shop); trans(i, 'b'); const tc = ww(i, 'conseil'); plate(s.cam, 'CONSEIL', 13, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.1);
    const tp = ww(i, 'prix'); const c = sprite(s.cam, cartr('T'), 9, 360, 980, 5); const pr = sprite(s.cam, printer(), 7, 740, 1000, 5); tl.set(pr, { autoAlpha: 0 }, 0); tl.set(pr, { autoAlpha: 1 }, ww(i, "l'imprimante"));
    plate(s.cam, '1. PRIX DES CARTOUCHES', 6, '#F4F0E8', '#C8302E', 540, 1170, tp); punch(tp, 1.12); sparks(s.cam, 360, 980, tp, a1(i)); }
  endQ('TU IMPRIMES ENCORE ?', 13);
})();
