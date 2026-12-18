  // ======================= PLANS v79 : les frais surprise =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const t = sprite(s.cam, ticket(), 7, 790, 980, 6); pop(t, a0(i) + .1);
    const tc = ww(i, 'concert'); plate(s.cam, 'UN CONCERT', 13, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); punch(tc, 1.12); jump(v, tc, 30); sparks(s.cam, 790, 960, tc, a1(i));
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'prix');
    plate(s.cam, 'LE PRIX AFFICHÉ', 11, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const t = sprite(s.cam, ticket(), 6, 820, 980, 6); pop(t, tp); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const t = sprite(s.cam, ticket(), 9, 540, 950, 5); pop(t, ww(i, 'cochon')); const tg = ww(i, 'guichet'); plate(s.cam, 'AU GUICHET', 13, '#F4F0E8', '#2A4AB0', 540, 1140, tg); punch(tg, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, ticket(), 9, 540, 950, 5); const ta = ww(i, 'affiché');
    plate(s.cam, 'PRIX AFFICHÉ', 13, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(ta, 1.1);
    const tp = ww(i, 'payé'); plate(s.cam, 'PRIX PAYÉ', 13, '#140C1C', '#5AA84A', 540, 1140, tp); punch(tp, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tf = ww(i, 'frais'); plate(s.cam, 'FRAIS DE SERVICE', 10, '#F4F0E8', '#C8302E', 540, 690, tf); punch(tf, 1.12);
    const c = sprite(s.cam, cart(), 7, 540, 950, 5); pop(c, a0(i) + .1); const tn = ww(i, 'fin');
    plate(s.cam, 'À LA FIN', 14, '#140C1C', '#F2C94C', 540, 1140, tn); punch(tn, 1.16); shake(tn, 12, .25); }
  { const i = 8, s = plan(i); trans(i, 'f'); const tg = ww(i, 'grimpe'); plate(s.cam, 'LE PRIX GRIMPE', 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tg, 1.12);
    const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, tg); rainCoins(s.cam, tg, 10);
    const tp = ww(i, 'payer'); plate(s.cam, 'AVANT DE PAYER', 12, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 14, .3); }
  { const r = angryPig(9, 'ajoutent'); big(r.s.cam, 'EN DOUCE ?!', 12, 'Y', 540, 1150, ww(9, 'douce')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tr = ww(i, 'règle'), tt = ww(i, 'total'); big(s.cam, 'MAI 2025', 14, 'Y', 540, 680, a0(i) + .05, tr); punch(a0(i) + .05, 1.12);
    const te = ww(i, 'états'); plate(s.cam, 'ÉTATS-UNIS', 13, '#F4F0E8', '#2A4AB0', 540, 1140, te, tt); punch(te, 1.1);
    plate(s.cam, 'RÈGLE DE LA FTC', 11, '#F4F0E8', '#2A4AB0', 540, 690, tr, tt); punch(tr, 1.1);
    const ti = ww(i, 'impose'); const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, ti); tl.set(gv, { rotation: -25 }, ti + .1); tl.set(gv, { rotation: 0 }, ti + .25);
    big(s.cam, 'PRIX TOTAL', 16, 'Y', 540, 680, tt); punch(tt, 1.18); shake(tt, 16, .3); flash(tt);
    const td = ww(i, 'début'), tb = ww(i, 'billets'); plate(s.cam, 'DÈS LE DÉBUT', 13, '#140C1C', '#5AA84A', 540, 1140, td, tb); punch(td, 1.14);
    plate(s.cam, 'BILLETS ET LOCATIONS', 8, '#140C1C', '#F2C94C', 540, 1140, tb); punch(tb, 1.12); const t = sprite(s.cam, ticket(), 5, 860, 880, 6); pop(t, tb); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const ti = ww(i, 'interdits'); plate(s.cam, 'PAS INTERDITS', 13, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(ti, 1.1);
    const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, a0(i) + .1); const tv = ww(i, 'visibles');
    plate(s.cam, 'JUSTE VISIBLES', 12, '#140C1C', '#5AA84A', 540, 1140, tv); punch(tv, 1.14); const k = sprite(s.cam, check(), 6, 850, 860, 7); pop(k, tv); }
  cryPig(12, 'TROP TARD ?!', 'tard');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tp = ww(i, 'petit'); const t = sprite(s.cam, ticket(), 9, 540, 950, 4); pop(t, tp);
    plate(s.cam, 'LE PETIT PRIX', 13, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12);
    const tf = ww(i, 'frais'), tg = ww(i, 'piègent'); const pl = sprite(s.cam, padlock(), 6, 820, 880, 6); pop(pl, tg);
    plate(s.cam, 'LES FRAIS TE PIÈGENT', 8, '#F4F0E8', '#C8302E', 540, 1140, tf); punch(tg, 1.16); shake(tg, 14, .3); }
  endQ('DES FRAIS SURPRISE À LA FIN ?', 13);
})();
