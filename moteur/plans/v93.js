
  // ======================= PLANS v93 : les frais cachés =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const guichet = () => { const g = grid(32, 30); rect(g, 0, 0, 32, 6, '#C8302E'); rect(g, 2, 2, 28, 2, 'Y'); rect(g, 0, 6, 32, 24, '#7A5A3A'); rect(g, 6, 9, 20, 11, '#8ACAEA'); rect(g, 13, 20, 6, 3, 'K'); rect(g, 0, 23, 32, 2, '#5A3A1A'); return outline(g, 'K'); };
  const scen = () => { const g = grid(36, 24); rect(g, 0, 0, 36, 4, '#C8302E'); rect(g, 0, 4, 5, 20, '#C8302E'); rect(g, 31, 4, 5, 20, '#C8302E'); rect(g, 5, 4, 26, 16, '#2A1A3A'); rect(g, 0, 20, 36, 4, '#7A5A3A'); rect(g, 16, 8, 4, 4, 'Y'); rect(g, 15, 12, 6, 8, 'Y'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tb = ww(i, 'billet'), tc = ww(i, 'cher'); const k = sprite(s.cam, ticket(), 6, 800, 960, 6); pop(k, tb);
    plate(s.cam, 'PAS CHER !', 15, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.12); jump(v, tc, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'paie');
    plate(s.cam, 'CE PRIX-LÀ', 14, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tp); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tg = ww(i, 'guichet'); const g = sprite(s.cam, guichet(), 8, 540, 950, 5); pop(g, ww(i, 'petit')); plate(s.cam, 'LE GUICHET', 13, '#F4F0E8', '#2A4AB0', 540, 1140, tg); punch(tg, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, guichet(), 8, 540, 950, 5); const ta = ww(i, 'affiché'), tp = ww(i, 'payé');
    plate(s.cam, 'PRIX AFFICHÉ', 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(ta, 1.1);
    plate(s.cam, '= PRIX PAYÉ', 13, '#140C1C', '#5AA84A', 540, 1140, tp); punch(tp, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tf = ww(i, 'ftc'), tt = ww(i, 'ticketmaster'), tb = ww(i, 'bas');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tf, 1.1);
    const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05);
    plate(s.cam, 'TICKETMASTER', 11, '#F4F0E8', '#140C1C', 540, 1140, tt, tb); punch(tt, 1.12);
    plate(s.cam, 'PRIX BAS', 15, '#140C1C', '#5AA84A', 540, 1140, tb); punch(tb, 1.14); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const ta = ww(i, 'ajoutait'), tf = ww(i, 'frais'), tn = ww(i, 'fin');
    const r = sprite(s.cam, register(), 7, 540, 950, 5); pop(r, a0(i) + .05);
    plate(s.cam, 'PUIS À LA FIN', 12, '#140C1C', '#F4F0E8', 540, 690, ta); punch(ta, 1.1);
    plate(s.cam, '+ FRAIS OBLIGATOIRES', 7, '#F4F0E8', '#C8302E', 540, 1140, tf); punch(tn, 1.18); shake(tn, 14, .3); flash(tn); }
  { const r = angryPig(9, 'combien'); big(r.s.cam, 'COMBIEN ?!', 12, 'Y', 540, 1135, ww(9, 'combien')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tf = ww(i, 'ftc'), t4 = ww(i, '44'), tb = ww(i, 'billet');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tf, 1.1);
    const k = sprite(s.cam, ticket(), 7, 540, 950, 5); pop(k, a0(i) + .05); tl.set(k, { autoAlpha: 0 }, t4);
    big(s.cam, '44 POUR CENT', 12, 'Y', 540, 920, t4); punch(t4, 1.18); shake(t4, 14, .3); flash(t4); sparks(s.cam, 540, 920, t4, a1(i));
    plate(s.cam, 'DU PRIX DU BILLET', 9, '#140C1C', '#F2C94C', 540, 1140, tb); punch(tb, 1.12); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const ts = ww(i, 'septembre'), tp = ww(i, 'plainte'), tc = ww(i, 'conteste');
    big(s.cam, 'SEPT. 2025', 15, 'Y', 540, 680, a0(i) + .05); punch(ts, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, tp - .1); tl.set(gv, { rotation: 0 }, tp + .05);
    plate(s.cam, 'LA FTC PORTE PLAINTE', 7, '#F4F0E8', '#C8302E', 540, 1140, tp, tc); punch(tp, 1.14); flash(tp);
    plate(s.cam, 'TICKETMASTER CONTESTE', 7, '#140C1C', '#F4F0E8', 540, 1140, tc); punch(tc, 1.12); }
  cryPig(12, 'À LA CAISSE ?!', 'caisse');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const ts = ww(i, 'spectacle'), tp = ww(i, 'paiement'); const sc = sprite(s.cam, scen(), 8, 540, 950, 5); pop(sc, a0(i) + .05); tl.set(sc, { autoAlpha: 0 }, tp);
    plate(s.cam, 'LE VRAI SPECTACLE', 9, '#140C1C', '#F2C94C', 540, 1140, ts, tp); punch(ts, 1.1);
    const r = sprite(s.cam, register(), 8, 540, 950, 5); pop(r, tp);
    big(s.cam, 'AU PAIEMENT', 14, 'Y', 540, 1140, tp); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); rainCoins(s.cam, tp); }
  endQ('TU T\'ES FAIT AVOIR ?', 13);
})();
