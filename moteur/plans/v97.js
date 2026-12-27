
  // ======================= PLANS v97 : l'ADN aux enchères =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const tube = () => { const g = grid(12, 32); rect(g, 1, 0, 10, 5, '#2A4AB0'); rect(g, 2, 5, 8, 24, '#D8E8F0'); rect(g, 3, 29, 6, 2, '#D8E8F0'); rect(g, 3, 16, 6, 12, '#C8D8A0'); return outline(g, 'K'); };
  const adn = () => { const g = grid(20, 40); for (let y = 0; y < 40; y++) { const a = Math.round(9 + 8 * Math.sin(y / 4)), b = Math.round(9 - 8 * Math.sin(y / 4)); rect(g, a, y, 2, 1, '#C8302E'); rect(g, b, y, 2, 1, '#2A4AB0'); if (y % 4 === 0) rect(g, Math.min(a, b) + 2, y, Math.max(0, Math.abs(a - b) - 2), 1, 'Y'); } return g; };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const ts = ww(i, 'salive'), to = ww(i, 'origines'); const p = sprite(s.cam, tube(), 6, 800, 960, 6); pop(p, ts);
    plate(s.cam, 'MA SALIVE', 15, '#140C1C', '#F2C94C', 540, 690, ts, to); punch(ts, 1.12); jump(v, ts, 30);
    plate(s.cam, 'MES ORIGINES', 12, '#F4F0E8', '#2A4AB0', 540, 690, to); punch(to, 1.1);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const ta = ww(i, 'adn'), ts = ww(i, 'secret');
    const d = sprite(s.cam, adn(), 6, 820, 940, 6); pop(d, ta);
    plate(s.cam, 'ADN SECRET', 14, '#140C1C', '#5AA84A', 540, 690, ts); punch(ts, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 1120, 7); pop(k, ts); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const ta = ww(i, 'adn'); const d = sprite(s.cam, adn(), 6, 540, 940, 5); pop(d, ww(i, 'petit')); plate(s.cam, 'TON ADN', 15, '#140C1C', '#F4F0E8', 540, 1140, ta); punch(ta, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tc = ww(i, 'corps'), tp = ww(i, 'point');
    const d = sprite(s.cam, adn(), 6, 540, 940, 5); pop(d, a0(i) + .05);
    plate(s.cam, 'DANS TON CORPS', 10, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tc, 1.1);
    plate(s.cam, 'POINT FINAL', 11, '#140C1C', '#5AA84A', 540, 1140, tp); punch(tp, 1.14); const k = sprite(s.cam, padlock(), 6, 840, 860, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ty = ww(i, '2023'), tp = ww(i, 'pirates'), t6 = ww(i, '6,9'), t2 = ww(i, '23andme');
    big(s.cam, 'EN 2023', 15, 'Y', 540, 680, a0(i) + .05, tp); punch(ty, 1.12);
    plate(s.cam, 'DES PIRATES', 13, '#F4F0E8', '#C8302E', 540, 690, tp); punch(tp, 1.14); shake(tp, 10, .2);
    const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05); const w = sprite(s.cam, warnBox(), 6, 800, 880, 6); pop(w, tp);
    big(s.cam, '6,9 MILLIONS', 12, 'Y', 540, 1140, t6, t2); punch(t6, 1.16); flash(t6);
    plate(s.cam, 'CLIENTS 23ANDME', 10, '#140C1C', '#F2C94C', 540, 1140, t2); punch(t2, 1.12); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const to = ww(i, 'origines'), tl2 = ww(i, 'liens');
    const d = sprite(s.cam, adn(), 6, 540, 940, 5); pop(d, a0(i) + .05);
    plate(s.cam, 'LEURS ORIGINES', 10, '#140C1C', '#F4F0E8', 540, 690, to); punch(to, 1.1);
    plate(s.cam, 'LIENS DE PARENTÉ', 9, '#F4F0E8', '#C8302E', 540, 1140, tl2); punch(tl2, 1.16); shake(tl2, 12, .3); }
  { const r = angryPig(9, 'ensuite'); big(r.s.cam, 'ET ENSUITE ?!', 10, 'Y', 540, 1135, ww(9, 'ensuite')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ty = ww(i, '2025'), tf = ww(i, 'faillite'), te = ww(i, 'enchères'), t3 = ww(i, '305');
    big(s.cam, 'EN 2025', 15, 'Y', 540, 680, a0(i) + .05, te); punch(ty, 1.12); const c0 = sprite(s.cam, chest(), 7, 540, 950, 5); pop(c0, a0(i) + .05); tl.set(c0, { autoAlpha: 0 }, te);
    plate(s.cam, 'FAILLITE', 12, '#F4F0E8', '#C8302E', 540, 1140, tf, te); punch(tf, 1.16); shake(tf, 12, .3);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, te); tl.set(gv, { rotation: -25 }, t3 - .1); tl.set(gv, { rotation: 0 }, t3 + .05);
    plate(s.cam, 'AUX ENCHÈRES', 12, '#140C1C', '#F2C94C', 540, 690, te); punch(te, 1.12);
    big(s.cam, '305 MILLIONS', 12, 'Y', 540, 1140, t3); punch(t3, 1.18); shake(t3, 14, .3); flash(t3); rainCoins(s.cam, t3); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tg = ww(i, 'génétiques'), tc = ww(i, 'clients');
    const d = sprite(s.cam, adn(), 6, 540, 940, 5); pop(d, a0(i) + .05); const c = sprite(s.cam, register(), 6, 800, 1000, 6); pop(c, tc);
    plate(s.cam, 'DONNÉES GÉNÉTIQUES', 8, '#F4F0E8', '#2A4AB0', 540, 690, tg); punch(tg, 1.14);
    plate(s.cam, 'DE SES CLIENTS', 10, '#140C1C', '#F4F0E8', 540, 1140, tc); punch(tc, 1.12); }
  cryPig(12, 'VENDU ?!', 'vendu');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const ts = ww(i, 'salive'), tp = ww(i, 'produit'); const p = sprite(s.cam, tube(), 6, 540, 950, 5); pop(p, ts);
    plate(s.cam, 'TA SALIVE', 15, '#140C1C', '#F2C94C', 540, 1140, ts, tp); punch(ts, 1.1);
    big(s.cam, 'LE VRAI PRODUIT', 9, 'Y', 540, 1140, tp); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); }
  endQ('TU AS FAIT UN TEST ADN ?', 13);
})();
