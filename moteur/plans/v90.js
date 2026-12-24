
  // ======================= PLANS v90 : la navigation privée =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const rideau = () => { const g = grid(30, 30); rect(g, 0, 0, 30, 3, '#7A5A3A'); rect(g, 2, 3, 26, 26, '#2A4AB0'); rect(g, 1, 3, 13, 27, '#C8302E'); rect(g, 16, 3, 13, 27, '#C8302E'); for (let x = 3; x < 13; x += 3) rect(g, x, 3, 1, 27, '#8A1A1A'); for (let x = 18; x < 29; x += 3) rect(g, x, 3, 1, 27, '#8A1A1A'); return outline(g, 'K'); };
  const nav = () => { const g = grid(34, 26); rect(g, 0, 0, 34, 26, '#3A3A4A'); rect(g, 0, 0, 34, 4, '#5A5A6A'); rect(g, 2, 1, 2, 2, '#C8302E'); rect(g, 5, 1, 2, 2, 'Y'); rect(g, 8, 1, 2, 2, '#5AA84A'); rect(g, 11, 8, 12, 3, 'K'); rect(g, 9, 11, 16, 2, 'K'); rect(g, 10, 15, 5, 4, 'K'); rect(g, 19, 15, 5, 4, 'K'); rect(g, 15, 16, 4, 1, 'K'); return outline(g, 'K'); };
  const degui = () => { const g = grid(30, 16); rect(g, 1, 2, 11, 8, 'K'); rect(g, 18, 2, 11, 8, 'K'); rect(g, 3, 4, 7, 4, '#5A7ACA'); rect(g, 20, 4, 7, 4, '#5A7ACA'); rect(g, 12, 4, 6, 2, 'K'); rect(g, 13, 7, 4, 4, '#F2A0A0'); rect(g, 6, 11, 18, 3, '#5A3A1A'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tp = ww(i, 'privé'); const n = sprite(s.cam, nav(), 5, 790, 960, 6); pop(n, ww(i, 'navigue'));
    plate(s.cam, 'EN PRIVÉ', 15, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12); jump(v, tp, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'personne');
    plate(s.cam, 'PERSONNE NE VOIT', 10, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tp); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tr = ww(i, 'rideaux'); const r = sprite(s.cam, rideau(), 8, 540, 950, 5); pop(r, ww(i, 'petit')); plate(s.cam, 'LES RIDEAUX', 12, '#F4F0E8', '#C8302E', 540, 1140, tr); punch(tr, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, rideau(), 8, 540, 950, 5); const tv = ww(i, 'vraiment');
    plate(s.cam, 'VRAIMENT', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tv, 1.1);
    plate(s.cam, 'PRIVÉ', 15, '#140C1C', '#5AA84A', 540, 1140, tv + .35); punch(tv + .35, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tv + .35); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ti = ww(i, 'internautes'), tg = ww(i, 'google'), tn = ww(i, 'navigation');
    plate(s.cam, 'DES INTERNAUTES', 9, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(ti, 1.1);
    const n = sprite(s.cam, nav(), 7, 540, 950, 5); pop(n, a0(i) + .05);
    plate(s.cam, 'ACCUSENT GOOGLE', 10, '#F4F0E8', '#140C1C', 540, 1140, tg, tn); punch(tg, 1.14);
    plate(s.cam, 'NAVIGATION PRIVÉE', 9, '#140C1C', '#F2C94C', 540, 1140, tn); punch(tn, 1.16); shake(tn, 10, .2); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tp = ww(i, 'procès'), ty = ww(i, '2020');
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, tp + .1); tl.set(gv, { rotation: 0 }, tp + .25);
    plate(s.cam, 'UN PROCÈS', 15, '#F4F0E8', '#C8302E', 540, 690, tp); punch(tp, 1.12);
    big(s.cam, '2020', 16, 'Y', 540, 1140, ty); punch(ty, 1.14); flash(ty); }
  { const r = angryPig(9, 'privé'); big(r.s.cam, 'MÊME EN PRIVÉ ?!', 8, 'Y', 540, 1135, ww(9, 'mode')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ta = ww(i, 'avril'), te = ww(i, "d'effacer"), tm = ww(i, 'milliards');
    big(s.cam, 'AVRIL 2024', 15, 'Y', 540, 680, ta); punch(ta, 1.12);
    const t = sprite(s.cam, trash(), 7, 540, 940, 5); pop(t, ta);
    plate(s.cam, 'EFFACER', 15, '#F4F0E8', '#2A4AB0', 540, 1140, te, tm); punch(te, 1.1);
    plate(s.cam, 'DES MILLIARDS', 12, '#140C1C', '#F2C94C', 540, 1140, tm); punch(tm, 1.16); shake(tm, 12, .3); flash(tm); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tp = ww(i, 'plaignants'), t5 = ww(i, '5'), tc = ww(i, 'centime');
    plate(s.cam, 'ILS VOULAIENT', 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tp, 1.1);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { autoAlpha: 0 }, t5);
    big(s.cam, '5 MILLIARDS $', 12, 'Y', 540, 900, t5, tc); punch(t5, 1.16); rainCoins(s.cam, t5);
    plate(s.cam, 'GOOGLE PAIE 0 $', 8, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tc, 1.18); shake(tc, 14, .3); flash(tc);
    big(s.cam, '0', 22, 'Y', 540, 900, tc); }
  cryPig(12, 'DÉGUISEMENT ?!', 'déguisement');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tc = ww(i, 'cachait'), tn = ww(i, 'naïveté'); const n = sprite(s.cam, nav(), 7, 540, 950, 5); pop(n, a0(i) + .05); tl.set(n, { autoAlpha: 0 }, tc);
    const d = sprite(s.cam, degui(), 14, 540, 930, 5); pop(d, tc);
    plate(s.cam, 'IL CACHAIT', 13, '#140C1C', '#F2C94C', 540, 1140, tc, tn); punch(tc, 1.1);
    big(s.cam, 'TA NAÏVETÉ', 15, 'Y', 540, 1140, tn); punch(tn, 1.18); shake(tn, 14, .3); flash(tn); }
  endQ('TU UTILISES LE MODE PRIVÉ ?', 13);
})();
