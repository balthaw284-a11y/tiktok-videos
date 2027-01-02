
  // ======================= PLANS v108 : l'arbitre dans les trois équipes =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const journal = () => { const g = grid(34, 26); rect(g, 0, 0, 34, 26, '#E8E0D0'); rect(g, 2, 2, 30, 4, 'K'); rect(g, 2, 8, 14, 10, '#9A9AAA'); for (let y = 8; y < 24; y += 3) rect(g, 18, y, 14, 1, '#5A5A6A'); for (let y = 20; y < 24; y += 3) rect(g, 2, y, 14, 1, '#5A5A6A'); return outline(g, 'K'); };
  const trois = () => { const g = grid(46, 20); rect(g, 0, 4, 12, 12, '#5AA84A'); rect(g, 17, 0, 12, 20, '#F2C94C'); rect(g, 34, 4, 12, 12, '#2A4AB0'); rect(g, 12, 9, 5, 2, 'K'); rect(g, 29, 9, 5, 2, 'K'); rect(g, 21, 6, 4, 8, '#C8302E'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tp = ww(i, 'pubs'); const p = sprite(s.cam, laptop(1), 5, 790, 980, 6); pop(p, a0(i) + .05);
    plate(s.cam, 'DES PUBS', 15, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'site'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const te = ww(i, 'équitables');
    plate(s.cam, 'ÉQUITABLES', 12, '#140C1C', '#5AA84A', 540, 690, te); punch(te, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, ww(i, 'enchères')); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tp = ww(i, 'pub…'); const c = sprite(s.cam, journal(), 6, 540, 950, 5); pop(c, ww(i, 'petit')); plate(s.cam, 'TA PUB', 15, '#140C1C', '#F4F0E8', 540, 1140, tp); punch(tp, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tj = ww(i, 'journal'), tc = ww(i, 'coin');
    const c = sprite(s.cam, journal(), 7, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'LE JOURNAL', 14, '#140C1C', '#F4F0E8', 540, 690, tj); punch(tj, 1.1);
    plate(s.cam, 'DU COIN', 15, '#140C1C', '#5AA84A', 540, 1140, tc); punch(tc, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, tc); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tv = ww(i, 'vendeurs'), ta = ww(i, 'acheteurs'), tb = ww(i, 'bourse');
    plate(s.cam, 'BRUXELLES', 14, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const t3 = sprite(s.cam, trois(), 7, 540, 950, 5); pop(t3, a0(i) + .05);
    plate(s.cam, 'LES VENDEURS', 11, '#140C1C', '#5AA84A', 540, 1140, tv, ta); punch(tv, 1.12);
    plate(s.cam, 'LES ACHETEURS', 10, '#F4F0E8', '#2A4AB0', 540, 1140, ta, tb); punch(ta, 1.12);
    big(s.cam, 'LA BOURSE', 14, 'Y', 540, 1140, tb); punch(tb, 1.16); flash(tb); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tp = ww(i, 'propre'), ta = ww(i, 'adx'), td = ww(i, 'dix');
    const sv = sprite(s.cam, server(), 6, 540, 950, 5); pop(sv, a0(i) + .05);
    plate(s.cam, 'SA PROPRE BOURSE', 8, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12);
    plate(s.cam, 'ADX', 16, '#F4F0E8', '#C8302E', 540, 1140, ta, td); punch(ta, 1.16); shake(ta, 12, .3);
    big(s.cam, 'PLUS DE 10 ANS', 9, 'Y', 540, 1140, td); punch(td, 1.14); }
  { const r = angryPig(9, 'bourse'); big(r.s.cam, 'SA BOURSE ?!', 10, 'Y', 540, 1135, ww(9, 'bourse')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '2,95');
    big(s.cam, 'SEPTEMBRE 2025', 9, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t2 - .1); tl.set(gv, { rotation: 0 }, t2 + .05);
    plate(s.cam, 'AMENDE', 15, '#F4F0E8', '#140C1C', 540, 1140, ww(i, 'amende'), t2);
    plate(s.cam, '2,95 MILLIARDS €', 8, '#140C1C', '#F2C94C', 540, 1140, t2); punch(t2, 1.18); shake(t2, 14, .3); flash(t2); rainCoins(s.cam, t2); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const ti = ww(i, 'injustifiée'), ta = ww(i, 'appel');
    const l = sprite(s.cam, laptop(1), 5, 540, 950, 5); pop(l, a0(i) + .05);
    plate(s.cam, 'SELON GOOGLE', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'INJUSTIFIÉE', 11, '#140C1C', '#F4F0E8', 540, 1140, ti, ta); punch(ti, 1.1);
    plate(s.cam, 'FAIT APPEL', 12, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.14); }
  cryPig(12, 'TROIS ?!', 'équipes');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tm = ww(i, 'marché'), tc = ww(i, 'caisse'); const t3 = sprite(s.cam, trois(), 6, 540, 950, 5); pop(t3, a0(i) + .05); tl.set(t3, { autoAlpha: 0 }, tc);
    const rg = sprite(s.cam, register(), 5, 540, 950, 5); pop(rg, tc);
    plate(s.cam, 'LE MARCHÉ', 14, '#140C1C', '#F2C94C', 540, 1140, tm, tc); punch(tm, 1.1);
    big(s.cam, 'ET LA CAISSE', 10, 'Y', 540, 1140, tc); punch(tc, 1.18); shake(tc, 14, .3); flash(tc); }
  endQ('TU CLIQUES SUR LES PUBS ?', 13);
})();
