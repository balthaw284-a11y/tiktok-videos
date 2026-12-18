  // ======================= PLANS v78 : pas le même prix selon l'âge =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const heart = () => { const g = grid(22, 20); disc(g, 6, 6, 5.5, 5.5, 'R'); disc(g, 15, 6, 5.5, 5.5, 'R'); poly(g, [[1, 8], [21, 8], [11, 19]], 'R'); rect(g, 4, 3, 2, 2, 'W'); return outline(g, 'K'); };
  const cake = () => { const g = grid(30, 30); rect(g, 2, 14, 26, 14, '#F2C94C'); rect(g, 2, 14, 26, 4, 'W'); for (let k = 0; k < 3; k++) { rect(g, 8 + k * 6, 6, 2, 8, '#3B8BEB'); rect(g, 8 + k * 6, 3, 2, 3, 'R'); } return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const p = sprite(s.cam, phone('R'), 6, 790, 980, 6); pop(p, a0(i) + .1); const h = sprite(s.cam, heart(), 5, 790, 960, 7); pop(h, ww(i, 'rencontre'));
    const to = ww(i, 'option'); plate(s.cam, 'OPTION PAYANTE', 12, '#140C1C', '#F2C94C', 540, 690, to); punch(to, 1.12); jump(v, ww(i, 'rencontre'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tm = ww(i, 'même');
    plate(s.cam, 'MÊME PRIX POUR TOUS', 9, '#140C1C', '#5AA84A', 540, 690, tm); punch(tm, 1.12); jump(v, ww(i, 'comme'), 30); const t = sprite(s.cam, ticket(), 6, 820, 980, 6); pop(t, ww(i, 'prix')); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const te = ww(i, "l'étiquette"); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const t = sprite(s.cam, ticket(), 9, 540, 950, 5); pop(t, ww(i, 'prix')); plate(s.cam, "SUR L'ÉTIQUETTE", 11, '#F4F0E8', '#2A4AB0', 540, 1140, te); punch(te, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, ticket(), 9, 540, 950, 5); plate(s.cam, 'LE MÊME', 14, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tm = ww(i, 'monde'); plate(s.cam, 'POUR TOUT LE MONDE', 8, '#140C1C', '#5AA84A', 540, 1140, ww(i, 'pour')); punch(tm, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tm); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tt = ww(i, 'tinder'), ta = ww(i, 'attaqué'); big(s.cam, 'CALIFORNIE', 14, 'Y', 540, 680, a0(i) + .05, ta); punch(a0(i) + .05, 1.1);
    const h = sprite(s.cam, heart(), 9, 540, 930, 5); pop(h, tt); plate(s.cam, 'TINDER ATTAQUÉ', 12, '#F4F0E8', '#C8302E', 540, 690, ta); punch(ta, 1.12); shake(ta, 12, .25);
    const t3 = ww(i, '30'), td = ww(i, 'deux'); plate(s.cam, 'PLUS DE 30 ANS', 12, '#140C1C', '#F2C94C', 540, 1140, t3, td); punch(t3, 1.12);
    plate(s.cam, 'DEUX FOIS PLUS', 12, '#F4F0E8', '#C8302E', 540, 1140, td); punch(td, 1.18); shake(td, 14, .3); flash(td); rainCoins(s.cam, td, 10); }
  { const i = 8, s = plan(i); trans(i, 'f'); plate(s.cam, 'MÊME ABONNEMENT', 11, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const t1 = sprite(s.cam, ticket(), 7, 330, 950, 5), t2 = sprite(s.cam, ticket(), 9, 750, 950, 5); pop(t1, ww(i, 'abonnement')); const tp = ww(i, 'prix'); pop(t2, tp);
    const tg = ww(i, "l'âge"); plate(s.cam, "PRIX SELON L'ÂGE", 11, '#F4F0E8', '#C8302E', 540, 1140, tg); punch(tg, 1.16); shake(tg, 14, .3); }
  { const r = angryPig(9, 'parce'); big(r.s.cam, 'TROP VIEUX ?!', 9, 'Y', 540, 1150, ww(9, 'vieux')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t6 = ww(i, '60,5'); big(s.cam, '2025', 16, 'Y', 540, 680, a0(i) + .05, t6); punch(a0(i) + .05, 1.12);
    const tac = ww(i, 'accepte'); const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, tac); tl.set(gv, { rotation: -25 }, tac + .1); tl.set(gv, { rotation: 0 }, tac + .25);
    big(s.cam, '60,5 MILLIONS', 13, 'Y', 540, 680, t6); punch(t6, 1.18); shake(t6, 16, .3); flash(t6);
    const td = ww(i, 'dollars'), tr = ww(i, 'reconnaître'); plate(s.cam, 'DE DOLLARS', 13, '#F4F0E8', '#C8302E', 540, 1140, td, tr); punch(td, 1.14); rainCoins(s.cam, td, 10);
    plate(s.cam, 'SANS RECONNAÎTRE', 10, '#140C1C', '#F4F0E8', 540, 1140, tr); punch(tr, 1.1); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const ta = ww(i, 'arrêté'); plate(s.cam, 'PRIX PAR ÂGE', 13, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const k = sprite(s.cam, check(), 9, 540, 950, 5); pop(k, ta); const t2 = ww(i, '2022'); plate(s.cam, 'ARRÊTÉS EN 2022', 11, '#140C1C', '#5AA84A', 540, 1140, ta); punch(t2, 1.14); }
  cryPig(12, 'MON ÂGE ?!', 'anniversaire');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tg = ww(i, 'âge'); const c = sprite(s.cam, cake(), 8, 540, 950, 4); pop(c, a0(i) + .05);
    plate(s.cam, 'TON ÂGE', 14, '#140C1C', '#F2C94C', 540, 690, a0(i) + .05); punch(tg, 1.12);
    const to = ww(i, 'option'); plate(s.cam, 'OPTION PAYANTE', 12, '#F4F0E8', '#C8302E', 540, 1140, to); punch(to, 1.16); shake(to, 14, .3); rainCoins(s.cam, to, 10); }
  endQ('TU PAIES PLUS QUE TES AMIS ?', 13);
})();
