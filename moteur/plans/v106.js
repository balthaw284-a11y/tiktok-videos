
  // ======================= PLANS v106 : le panneau d'annonces =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const velo = () => { const g = grid(40, 24); ring(g, 8, 16, 7, 'K'); ring(g, 32, 16, 7, 'K'); rect(g, 8, 15, 12, 2, '#C8302E'); rect(g, 18, 7, 2, 10, '#C8302E'); rect(g, 18, 7, 14, 2, '#C8302E'); rect(g, 30, 7, 2, 9, '#C8302E'); rect(g, 15, 5, 7, 2, 'K'); rect(g, 30, 3, 6, 2, 'K'); return g; };
  const annonce = () => { const g = grid(26, 30); rect(g, 0, 0, 26, 30, '#F4F0E8'); disc(g, 13, 2, 2, 2, '#C8302E'); rect(g, 4, 7, 18, 3, 'K'); rect(g, 4, 13, 18, 1, '#5A5A6A'); rect(g, 4, 16, 14, 1, '#5A5A6A'); for (let x = 2; x < 24; x += 4) rect(g, x, 22, 2, 8, '#9A9AAA'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const ta = ww(i, "d'annonces"); const p = sprite(s.cam, velo(), 5, 790, 980, 6); pop(p, ww(i, 'vélo'));
    plate(s.cam, 'MON VÉLO', 15, '#140C1C', '#F2C94C', 540, 690, ww(i, 'vélo')); punch(ww(i, 'vélo'), 1.12); jump(v, ta, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tc = ww(i, 'chance');
    plate(s.cam, 'LEUR CHANCE', 12, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, a0(i) + .05); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const ta = ww(i, 'annonce'); const c = sprite(s.cam, annonce(), 6, 540, 950, 5); pop(c, ww(i, 'petit')); plate(s.cam, 'TON ANNONCE', 12, '#140C1C', '#F4F0E8', 540, 1140, ta); punch(ta, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tp = ww(i, 'punaisée'), tb = ww(i, 'boulangerie');
    const c = sprite(s.cam, annonce(), 7, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'PUNAISÉE', 15, '#140C1C', '#F4F0E8', 540, 690, tp); punch(tp, 1.1);
    plate(s.cam, 'À LA BOULANGERIE', 8, '#140C1C', '#5AA84A', 540, 1140, tb); punch(tb, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, tb); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tm = ww(i, 'marketplace'), tf = ww(i, 'facebook'), to = ww(i, "d'office");
    plate(s.cam, 'BRUXELLES', 14, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'MARKETPLACE', 11, '#140C1C', '#F2C94C', 540, 1140, tm, tf); punch(tm, 1.12);
    plate(s.cam, 'LIÉ À FACEBOOK', 9, '#F4F0E8', '#2A4AB0', 540, 1140, tf, to); punch(tf, 1.12);
    big(s.cam, "EXPOSÉS D'OFFICE", 8, 'Y', 540, 1140, to); punch(to, 1.16); flash(to); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tc = ww(i, 'conditions'), td = ww(i, 'déloyales'), tk = ww(i, 'concurrents');
    const sh = sprite(s.cam, annonce(), 6, 540, 950, 5); pop(sh, a0(i) + .05);
    plate(s.cam, 'CONDITIONS', 12, '#140C1C', '#F4F0E8', 540, 690, tc); punch(tc, 1.1);
    plate(s.cam, 'DÉLOYALES', 14, '#F4F0E8', '#C8302E', 540, 1140, td, tk); punch(td, 1.16); shake(td, 12, .3);
    plate(s.cam, 'AUX CONCURRENTS', 8, '#140C1C', '#F2C94C', 540, 1140, tk); punch(tk, 1.12); }
  { const r = angryPig(9, 'déloyales'); big(r.s.cam, 'DÉLOYALES ?!', 10, 'Y', 540, 1135, ww(9, 'déloyales')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t7 = ww(i, '797');
    big(s.cam, 'NOVEMBRE 2024', 9, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t7 - .1); tl.set(gv, { rotation: 0 }, t7 + .05);
    plate(s.cam, 'AMENDE', 15, '#F4F0E8', '#140C1C', 540, 1140, ww(i, 'amende'), t7);
    big(s.cam, '797 MILLIONS €', 9, 'Y', 540, 1140, t7); punch(t7, 1.18); shake(t7, 14, .3); flash(t7); rainCoins(s.cam, t7); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'appel');
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'META CONTESTE', 10, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'FAIT APPEL', 12, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.14); }
  cryPig(12, 'À LUI ?!', 'lui');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tp = ww(i, 'place'), ts = ww(i, 'stand'); const c = sprite(s.cam, annonce(), 6, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'LA PLACE', 15, '#140C1C', '#F2C94C', 540, 1140, tp, ts); punch(tp, 1.1);
    big(s.cam, 'ET LE STAND', 11, 'Y', 540, 1140, ts); punch(ts, 1.18); shake(ts, 14, .3); flash(ts); }
  endQ('TU VENDS OÙ TES AFFAIRES ?', 13);
})();
