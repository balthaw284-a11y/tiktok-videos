
  // ======================= PLANS v99 : le prix verrouillé =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const hotel = () => { const g = grid(26, 34); rect(g, 0, 4, 26, 30, '#B05A3A'); rect(g, 4, 0, 18, 5, '#2A4AB0'); rect(g, 6, 1, 14, 2, 'Y'); for (let y = 8; y < 26; y += 5) for (let x = 3; x < 24; x += 5) rect(g, x, y, 3, 3, '#F2C94C'); rect(g, 10, 27, 6, 7, '#4A2A1A'); return outline(g, 'K'); };
  const lit = () => { const g = grid(32, 18); rect(g, 0, 0, 4, 18, '#7A4A2A'); rect(g, 28, 6, 4, 12, '#7A4A2A'); rect(g, 4, 8, 24, 5, '#F4F0E8'); rect(g, 5, 5, 7, 4, '#F4F0E8'); rect(g, 12, 6, 16, 3, '#2A4AB0'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const th = ww(i, 'hôtel'); const h = sprite(s.cam, hotel(), 6, 800, 950, 6); pop(h, th);
    plate(s.cam, 'MON HÔTEL', 15, '#140C1C', '#F2C94C', 540, 690, th); punch(th, 1.12); jump(v, th, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tl0 = ww(i, 'libre');
    plate(s.cam, 'PRIX LIBRE', 13, '#140C1C', '#5AA84A', 540, 690, tl0); punch(tl0, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tl0); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const th = ww(i, "l'hôtel"); const h = sprite(s.cam, hotel(), 6, 540, 940, 5); pop(h, ww(i, 'petit')); plate(s.cam, "L'HÔTEL", 15, '#140C1C', '#F4F0E8', 540, 1140, th); punch(th, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tp = ww(i, 'prix'), tv = ww(i, 'voulait');
    const b = sprite(s.cam, lit(), 7, 540, 950, 5); pop(b, a0(i) + .05);
    plate(s.cam, 'SES PRIX', 15, '#140C1C', '#F4F0E8', 540, 690, tp); punch(tp, 1.1);
    plate(s.cam, 'COMME IL VOULAIT', 8, '#140C1C', '#5AA84A', 540, 1140, tv); punch(tv, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tv); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ti = ww(i, 'interdisait'), tm = ww(i, 'moins');
    big(s.cam, 'EN ESPAGNE', 13, 'Y', 540, 680, a0(i) + .05, ti); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'INTERDIT', 15, '#F4F0E8', '#C8302E', 540, 690, ti); punch(ti, 1.16); shake(ti, 10, .2);
    const h = sprite(s.cam, hotel(), 6, 540, 940, 5); pop(h, a0(i) + .05); const pl = sprite(s.cam, padlock(), 6, 780, 1000, 6); pop(pl, ti);
    plate(s.cam, 'PAS MOINS CHER', 9, '#140C1C', '#F2C94C', 540, 1140, tm); punch(tm, 1.12); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const t7 = ww(i, '70'), tm = ww(i, 'marché'), tr = ww(i, 'régulateur');
    const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05);
    big(s.cam, '70 À 90 POUR CENT', 8, 'Y', 540, 680, t7); punch(t7, 1.16); flash(t7);
    plate(s.cam, 'DU MARCHÉ', 14, '#140C1C', '#F4F0E8', 540, 1140, tm, tr); punch(tm, 1.12);
    plate(s.cam, 'SELON LE RÉGULATEUR', 7, '#F4F0E8', '#2A4AB0', 540, 1140, tr); punch(tr, 1.1); }
  { const r = angryPig(9, 'interdit'); big(r.s.cam, 'INTERDIT ?!', 11, 'Y', 540, 1135, ww(9, 'interdit')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tj = ww(i, 'juillet'), t4 = ww(i, '413');
    big(s.cam, 'JUILLET 2024', 11, 'Y', 540, 680, a0(i) + .05); punch(tj, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t4 - .1); tl.set(gv, { rotation: 0 }, t4 + .05);
    plate(s.cam, "L'ESPAGNE SANCTIONNE", 7, '#F4F0E8', '#140C1C', 540, 1140, ww(i, "l'espagne"), t4); punch(ww(i, "l'espagne"), 1.1);
    plate(s.cam, '413 MILLIONS €', 10, '#140C1C', '#F2C94C', 540, 1140, t4); punch(t4, 1.18); shake(t4, 14, .3); flash(t4); rainCoins(s.cam, t4); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'conteste'), ta = ww(i, 'appel');
    const h = sprite(s.cam, hotel(), 6, 540, 940, 5); pop(h, a0(i) + .05);
    plate(s.cam, 'BOOKING CONTESTE', 8, '#F4F0E8', '#2A4AB0', 540, 690, tc); punch(tc, 1.12);
    big(s.cam, 'ET FAIT APPEL', 11, 'Y', 540, 1140, ta); punch(ta, 1.14); }
  cryPig(12, 'BLOQUÉ ?!', 'verrouillé');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const th = ww(i, 'hôtel'), tp = ww(i, 'patron'); const h = sprite(s.cam, hotel(), 6, 540, 940, 5); pop(h, th);
    plate(s.cam, 'TON HÔTEL', 15, '#140C1C', '#F2C94C', 540, 1140, th, tp); punch(th, 1.1);
    big(s.cam, 'UN PATRON CACHÉ', 9, 'Y', 540, 1140, tp); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); }
  endQ('TU RÉSERVES EN DIRECT ?', 13);
})();
