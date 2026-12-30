
  // ======================= PLANS v102 : le comparateur maison =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const loupe = () => { const g = grid(26, 26); rect(g, 2, 2, 14, 14, '#8ACAEA'); rect(g, 4, 4, 4, 3, '#F4F0E8'); outline(g, 'K'); rect(g, 15, 15, 4, 4, '#7A4A2A'); rect(g, 18, 18, 7, 7, '#7A4A2A'); return outline(g, 'K'); };
  const podium = () => { const g = grid(36, 22); rect(g, 12, 0, 12, 22, '#F2C94C'); rect(g, 0, 8, 12, 14, '#B8B8C8'); rect(g, 24, 12, 12, 10, '#C88A4A'); rect(g, 17, 4, 2, 8, 'K'); rect(g, 5, 12, 2, 6, 'K'); rect(g, 29, 15, 2, 5, 'K'); return outline(g, 'K'); };
  const stand = () => { const g = grid(34, 28); for (let x = 0; x < 34; x += 6) rect(g, x, 0, 3, 7, '#C8302E'); for (let x = 3; x < 34; x += 6) rect(g, x, 0, 3, 7, '#F4F0E8'); rect(g, 2, 7, 2, 21, '#7A4A2A'); rect(g, 30, 7, 2, 21, '#7A4A2A'); rect(g, 0, 18, 34, 5, '#9A6A3A'); rect(g, 6, 15, 4, 3, '#C8302E'); rect(g, 13, 15, 4, 3, '#5AA84A'); rect(g, 20, 15, 4, 3, '#F2C94C'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tp = ww(i, 'prix'); const p = sprite(s.cam, loupe(), 6, 800, 960, 6); pop(p, ww(i, 'compare'));
    plate(s.cam, 'LES PRIX', 15, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12); jump(v, tp, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'premier');
    plate(s.cam, 'EN PREMIER', 13, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, podium(), 5, 800, 980, 6); pop(k, ww(i, 'meilleur')); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tm = ww(i, 'marché'); const st = sprite(s.cam, stand(), 6, 540, 950, 5); pop(st, ww(i, 'petit')); plate(s.cam, 'AU MARCHÉ', 14, '#140C1C', '#F4F0E8', 540, 1140, tm); punch(tm, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tt = ww(i, 'toi'), ts = ww(i, 'stands');
    const st = sprite(s.cam, stand(), 6, 540, 950, 5); pop(st, a0(i) + .05);
    plate(s.cam, 'TOI-MÊME', 15, '#140C1C', '#F4F0E8', 540, 690, tt); punch(tt, 1.1);
    plate(s.cam, 'LE TOUR DES STANDS', 7, '#140C1C', '#5AA84A', 540, 1140, ts); punch(ts, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, ts); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'comparateur'), th = ww(i, 'haut');
    plate(s.cam, 'BRUXELLES', 14, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(ww(i, 'bruxelles'), 1.1);
    const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05); tl.set(l, { autoAlpha: 0 }, th);
    const pd = sprite(s.cam, podium(), 6, 540, 950, 5); pop(pd, th);
    plate(s.cam, 'SON COMPARATEUR', 8, '#140C1C', '#F2C94C', 540, 1140, tc, th); punch(tc, 1.12);
    big(s.cam, 'EN HAUT', 15, 'Y', 540, 1140, th); punch(th, 1.16); flash(th); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tc = ww(i, 'concurrents'), tb = ww(i, 'bas');
    const pd = sprite(s.cam, podium(), 6, 540, 950, 5); pop(pd, a0(i) + .05);
    plate(s.cam, 'LES CONCURRENTS', 8, '#F4F0E8', '#140C1C', 540, 690, tc); punch(tc, 1.1);
    plate(s.cam, 'PLUS BAS', 15, '#F4F0E8', '#C8302E', 540, 1140, tb); punch(tb, 1.16); shake(tb, 12, .3); tl.set(pd, { y: 950 + 60 }, tb + .05); }
  { const r = angryPig(9, 'propre'); big(r.s.cam, 'SON PROPRE ?!', 9, 'Y', 540, 1135, ww(9, 'propre')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '2,42');
    big(s.cam, 'EN 2017', 15, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t2 - .1); tl.set(gv, { rotation: 0 }, t2 + .05);
    plate(s.cam, 'AMENDE', 15, '#F4F0E8', '#140C1C', 540, 1140, ww(i, 'amende'), t2);
    plate(s.cam, '2,42 MILLIARDS €', 8, '#140C1C', '#F2C94C', 540, 1140, t2); punch(t2, 1.18); shake(t2, 14, .3); flash(t2); rainCoins(s.cam, t2); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tj = ww(i, 'justice'), tc = ww(i, 'confirme');
    big(s.cam, 'SEPTEMBRE 2024', 9, 'Y', 540, 680, a0(i) + .05, tj); punch(a0(i) + .05, 1.1);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05);
    plate(s.cam, 'JUSTICE EUROPÉENNE', 7, '#F4F0E8', '#2A4AB0', 540, 690, tj); punch(tj, 1.1);
    plate(s.cam, 'CONFIRMÉ', 15, '#140C1C', '#5AA84A', 540, 1140, tc); punch(tc, 1.16); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tc); }
  cryPig(12, 'À LUI ?!', 'lui');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tm = ww(i, 'moteur'), tl0 = ww(i, 'lui'); const l = sprite(s.cam, loupe(), 6, 540, 950, 5); pop(l, a0(i) + .05);
    plate(s.cam, 'LE MOTEUR', 12, '#140C1C', '#F2C94C', 540, 1140, tm, tl0); punch(tm, 1.1);
    big(s.cam, 'POUR LUI', 15, 'Y', 540, 1140, tl0); punch(tl0, 1.18); shake(tl0, 14, .3); flash(tl0); }
  endQ('TU CLIQUES LE PREMIER LIEN ?', 13);
})();
