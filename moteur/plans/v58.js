  // ======================= PLANS v58 : streaming =======================
  const tv = (scr = 'T') => { const g = grid(56, 44); rect(g, 0, 0, 56, 36, 'K'); rect(g, 3, 3, 50, 30, scr); rect(g, 22, 36, 12, 4, 'G'); rect(g, 14, 40, 28, 3, 'G'); return outline(g, 'G'); };
  const popcorn = () => { const g = grid(22, 26); poly(g, [[2, 10], [20, 10], [17, 26], [5, 26]], 'W'); for (let k = 0; k < 3; k++) rect(g, 5 + k * 5, 10, 2, 16, 'R'); for (let k = 0; k < 6; k++) disc(g, 4 + k * 3, 7 + (k % 2) * 2, 3, 3, 'Y'); return outline(g); };
  const house = () => { const g = grid(40, 36); poly(g, [[20, 0], [40, 16], [0, 16]], 'R'); rect(g, 4, 16, 32, 20, 'W'); rect(g, 16, 24, 8, 12, 'D'); rect(g, 7, 20, 6, 6, 'T'); rect(g, 27, 20, 6, 6, 'T'); return outline(g); };
  const svc = (p, txt, bg, col, x, y, t) => plate(p, txt, 7, col, bg, x, y, t);
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const t = sprite(s.cam, tv('t'), 7, 790, 970, 5); sprite(s.cam, popcorn(), 6, 640, 1060, 7);
    plate(s.cam, 'NETFLIX', 12, '#F4F0E8', '#C8302E', 540, 690, ww(i, 'netflix')); punch(ww(i, 'netflix'), 1.12); sparks(s.cam, 790, 940, ww(i, 'netflix'), a1(i)); jump(v, ww(i, 'soir'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, tv('T'), 7, 800, 960, 5);
    plate(s.cam, '1 ABONNEMENT', 10, '#140C1C', '#F2C94C', 540, 690, ww(i, 'abonnement')); punch(ww(i, 'abonnement'), 1.1); big(s.cam, "J'AI TOUT !", 10, 'N', 540, 1130, ww(i, 'tout')); punch(ww(i, 'tout'), 1.1); zoomSteps(s, a0(i), a1(i), 1, 1.1); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); sprite(s.cam, tv('T'), 11, 540, 1000, 5);
    const ts = ww(i, 'seul'); plate(s.cam, 'UN SEUL ABONNEMENT', 7, '#140C1C', '#F2C94C', 540, 1170, ts); punch(ts, 1.12); sparks(s.cam, 540, 960, ts, a1(i)); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, house(), 12, 540, 1000, 4); const tf = ww(i, 'famille');
    for (let k = 0; k < 3; k++) { const p = sprite(s.cam, pig(), 3, 380 + k * 160, 1080, 6); tl.set(p, { autoAlpha: 0 }, 0); tl.set(p, { autoAlpha: 1, scale: 1.5 }, tf + k * .1); tl.set(p, { scale: 1 }, tf + k * .1 + .06); }
    plate(s.cam, 'COMPTE PARTAGÉ', 9, '#F4F0E8', '#5AA84A', 540, 690, ww(i, 'partageait')); punch(ww(i, 'partageait'), 1.12); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); big(s.cam, '2023', 16, 'Y', 540, 680, ww(i, '2023'), ww(i, 'netflix')); punch(ww(i, '2023'), 1.12); plate(s.cam, 'NETFLIX', 12, '#F4F0E8', '#C8302E', 540, 680, ww(i, 'netflix'));
    sprite(s.cam, house(), 10, 540, 1000, 4); const tp = ww(i, 'partage'); const pl = sprite(s.cam, padlock(), 6, 540, 1030, 7); tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, scale: 1.6 }, tp); tl.set(pl, { scale: 1 }, tp + .08);
    plate(s.cam, 'PARTAGE PAYANT', 9, '#F4F0E8', '#C8302E', 540, 1170, tp); punch(tp, 1.14); shake(tp, 14, .25); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); sprite(s.cam, tv('t'), 8, 540, 1010, 4); big(s.cam, 'ÉPARPILLÉS', 12, 'Y', 540, 690, a0(i) + .1); punch(ww(i, 'éparpillés'), 1.12);
    [['DISNEY', '#2A4AB0', 'W', 240, 880], ['PRIME', '#7FD8E8', '#140C1C', 820, 880], ['MAX', '#9B6BFF', 'W', 260, 1130], ['APPLE', '#F4F0E8', '#140C1C', 820, 1130]].forEach(([n, bg, c, x, y]) => { const t = ww(i, n.toLowerCase()); svc(s.cam, n, bg, c, x, y, t); punch(t, 1.06); }); }
  { const r = angryPig(9, 'cinq'); big(r.s.cam, '5 ABONNEMENTS ?!', 8, 'Y', 540, 1150, ww(9, 'cinq')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); big(s.cam, '2024', 16, 'Y', 540, 680, ww(i, '2024'), ww(i, 'prime')); plate(s.cam, 'PRIME VIDEO', 11, '#140C1C', '#7FD8E8', 540, 680, ww(i, 'prime'));
    sprite(s.cam, tv('T'), 11, 540, 1000, 4); const tp = ww(i, 'pub'); const pb = plate(s.cam, 'PUB', 18, '#140C1C', '#F2C94C', 540, 960, tp); for (let k = 0; k < 6; k++) tl.set(pb, { rotation: k % 2 ? -6 : 6 }, tp + .15 + k * .12);
    punch(tp, 1.16); shake(tp, 16, .3); flash(tp); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); sprite(s.cam, tv('T'), 9, 540, 1000, 4); const te = ww(i, "l'enlever"); plate(s.cam, 'SANS PUB ?', 12, '#140C1C', '#F4F0E8', 540, 690, te); punch(te, 1.1);
    const tu = ww(i, 'un'); plate(s.cam, '+1,99 €', 15, '#F4F0E8', '#C8302E', 540, 980, tu); rainCoins(s.cam, tu + .1); punch(tu, 1.16); big(s.cam, 'PAR MOIS', 11, 'Y', 540, 1170, ww(i, 'mois')); punch(ww(i, 'mois'), 1.1); }
  cryPig(12, 'PAYER SANS PUB', 'pub');
  winkPlan(13);
  { const i = 14, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const t = sprite(s.cam, tv('t'), 11, 540, 1000, 4); const ts = ww(i, 'streaming'); plate(s.cam, 'STREAMING', 12, '#140C1C', '#7FD8E8', 540, 690, ts); punch(ts, 1.1);
    const tt = ww(i, 'télé'); plate(s.cam, 'TÉLÉ PAYANTE', 9, '#F4F0E8', '#C8302E', 540, 1140, tt); punch(tt, 1.14); shake(tt, 12, .25); sparks(s.cam, 540, 960, tt, a1(i)); }
  endQ("COMBIEN D'ABONNEMENTS ?", 13);
})();
