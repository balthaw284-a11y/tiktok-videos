  // ======================= PLANS v64 : le téléphone à 1 euro =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const ph = sprite(s.cam, phone('T'), 7, 790, 960, 6); pop(ph, ww(i, 'téléphone'));
    const te = ww(i, 'euro'); plate(s.cam, '1 EURO !', 14, '#140C1C', '#F2C94C', 540, 690, te); punch(te, 1.12); sparks(s.cam, 790, 940, te, a1(i)); jump(v, te, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, phone('T'), 7, 800, 960, 5);
    const tc = ww(i, 'cher'); plate(s.cam, 'PAS CHER', 14, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'comme'), 30); sparks(s.cam, 800, 940, ww(i, 'comme'), a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const te = ww(i, 'euro'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, te); const ph = sprite(s.cam, phone('T'), 9, 540, 980, 5); pop(ph, ww(i, 'téléphone'));
    const to = ww(i, "l'opérateur"); plate(s.cam, "L'OPÉRATEUR", 11, '#F4F0E8', '#2A4AB0', 540, 1140, to); punch(to, 1.08);
    plate(s.cam, 'TÉLÉPHONE À 1 €', 9, '#140C1C', '#F2C94C', 540, 690, te); punch(te, 1.14); sparks(s.cam, 540, 960, te, a1(i)); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, phone('T'), 9, 540, 980, 5); const tf = ww(i, 'forfait');
    plate(s.cam, 'DANS TON FORFAIT', 8, '#F4F0E8', '#C8302E', 540, 690, tf); punch(tf, 1.12); rainCoins(s.cam, tf + .1);
    const t2 = ww(i, '24'); plate(s.cam, '24 MOIS', 14, '#140C1C', '#F2C94C', 540, 1140, t2); punch(t2, 1.14); shake(t2, 12, .25); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t2 = ww(i, '2012'); big(s.cam, '2012', 16, 'Y', 540, 680, t2, ww(i, 'free')); punch(t2, 1.12);
    const tf = ww(i, 'free'); plate(s.cam, 'FREE MOBILE', 11, '#F4F0E8', '#C8302E', 540, 690, tf, ww(i, 'casse')); punch(tf, 1.1); const ph = sprite(s.cam, phone('T'), 9, 540, 960, 5);
    const tc = ww(i, 'casse'); shake(tc, 18, .35); flash(tc); plate(s.cam, 'PRIX CASSÉS !', 10, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.14);
    const tp = ww(i, 'forfaits'); plate(s.cam, 'FORFAITS PAS CHERS', 7, '#140C1C', '#5AA84A', 540, 1140, tp, ww(i, 'mais')); punch(tp, 1.1);
    const tm = ww(i, 'mais'); plate(s.cam, 'TÉLÉPHONE NON OFFERT', 6, '#F4F0E8', '#C8302E', 540, 1140, tm); const pl = sprite(s.cam, padlock(), 6, 540, 990, 7); pop(pl, tm); punch(tm, 1.14); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const tp = ww(i, 'premier'); plate(s.cam, 'LE 1ER IPHONE', 10, '#140C1C', '#F4F0E8', 540, 690, tp, ww(i, '2007')); punch(tp, 1.08);
    const ph = sprite(s.cam, phone('K'), 9, 540, 960, 5); pop(ph, ww(i, 'iphone')); const t7 = ww(i, '2007'); big(s.cam, '2007', 16, 'Y', 540, 680, t7); punch(t7, 1.12);
    const t4 = ww(i, '499'); plate(s.cam, '499 DOLLARS', 11, '#140C1C', '#5AA84A', 540, 1140, t4); rainCoins(s.cam, t4); punch(t4, 1.14); }
  { const r = angryPig(9, 'combien'); big(r.s.cam, 'COMBIEN ?!', 13, 'Y', 540, 1150, ww(9, 'combien')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); plate(s.cam, 'IPHONE 16 PRO MAX', 7, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.08);
    const ph = sprite(s.cam, phone('T'), 10, 540, 960, 5); pop(ph, ww(i, 'sorti')); const tp = ww(i, '479');
    plate(s.cam, '1 479 €', 15, '#F4F0E8', '#C8302E', 540, 1140, tp); rainCoins(s.cam, tp); punch(tp, 1.18); shake(tp, 16, .3); flash(tp); sparks(s.cam, 540, 960, tp, a1(i));
    const tf = ww(i, 'france'); plate(s.cam, 'EN FRANCE', 9, '#F4F0E8', '#2A4AB0', 540, 690, tf); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const ph = sprite(s.cam, phone('T'), 7, 280, 980, 5); const tr = ww(i, 'propose');
    plate(s.cam, 'ON TE PROPOSE…', 9, '#140C1C', '#F4F0E8', 540, 690, tr, ww(i, 'payer')); const tp = ww(i, 'payer'); plate(s.cam, 'PAIEMENT ÉTALÉ', 9, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.1);
    const t2 = ww(i, '24'); bigNums(s.cam, ['1', '2', '12', '24'], 700, 960, t2 - .3, .1, 15, 'Y'); plate(s.cam, '24 FOIS', 14, '#F4F0E8', '#C8302E', 540, 1140, t2); punch(t2, 1.16); shake(t2, 14, .3); }
  cryPig(12, '24 MOIS ?!', 'mois');
  winkPlan(13);
  { const i = 14, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); sprite(s.cam, phone('T'), 9, 540, 970, 4); const tt = ww(i, 'téléphone');
    plate(s.cam, 'TÉLÉPHONE À 1 €', 9, '#140C1C', '#F2C94C', 540, 690, tt); punch(tt, 1.1); const tc = ww(i, 'changé'); big(s.cam, 'X', 30, 'R', 540, 690, tc); shake(tc, 12, .25);
    const tn = ww(i, 'nom'); plate(s.cam, 'NOUVEAU NOM : 24 FOIS', 6, '#F4F0E8', '#C8302E', 540, 1140, tn); punch(tn, 1.14); sparks(s.cam, 540, 960, tn, a1(i)); }
  endQ('TU PAIES EN 24 FOIS ?', 13);
})();
