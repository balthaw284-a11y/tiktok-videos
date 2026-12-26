
  // ======================= PLANS v94 : les fausses promos =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const robe = () => { const g = grid(24, 32); rect(g, 8, 0, 2, 4, '#C8302E'); rect(g, 14, 0, 2, 4, '#C8302E'); rect(g, 7, 4, 10, 9, '#C8302E'); rect(g, 6, 13, 12, 5, '#C8302E'); rect(g, 4, 18, 16, 6, '#C8302E'); rect(g, 2, 24, 20, 8, '#C8302E'); rect(g, 7, 12, 10, 1, 'Y'); return outline(g, 'K'); };
  const etiq = () => { const g = grid(30, 16); rect(g, 4, 0, 26, 16, 'Y'); rect(g, 0, 4, 4, 8, 'Y'); rect(g, 2, 7, 2, 2, 'K'); rect(g, 8, 4, 18, 2, 'K'); rect(g, 8, 10, 14, 2, 'K'); rect(g, 6, 7, 22, 2, '#C8302E'); return outline(g, 'K'); };
  const rouge = () => { const g = grid(12, 30); rect(g, 3, 0, 6, 4, '#C8302E'); rect(g, 2, 4, 8, 10, '#C8302E'); rect(g, 1, 14, 10, 4, 'Y'); rect(g, 1, 18, 10, 12, 'K'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tr = ww(i, 'robe'), tm = ww(i, 'moins'); const r = sprite(s.cam, robe(), 6, 800, 960, 6); pop(r, tr);
    plate(s.cam, 'MOINS 70', 16, '#F4F0E8', '#C8302E', 540, 690, tm); punch(tm, 1.14); shake(tm, 10, .2); jump(v, tm, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tv = ww(i, 'vraie');
    plate(s.cam, 'UNE VRAIE PROMO', 10, '#140C1C', '#5AA84A', 540, 690, tv); punch(tv, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, etiq(), 6, 820, 960, 6); pop(k, tv); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const ts = ww(i, 'soldes'); const e = sprite(s.cam, etiq(), 8, 540, 950, 5); pop(e, ww(i, 'petit')); plate(s.cam, 'LES SOLDES', 13, '#F4F0E8', '#2A4AB0', 540, 1140, ts); punch(ts, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, etiq(), 8, 540, 950, 5); const tb = ww(i, 'barré'), tv = ww(i, 'vrai');
    plate(s.cam, 'LE PRIX BARRÉ', 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tb, 1.1);
    plate(s.cam, 'LE VRAI PRIX', 13, '#140C1C', '#5AA84A', 540, 1140, tv); punch(tv, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tv); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tr = ww(i, 'répression'), ts = ww(i, 'shein'), ty = ww(i, '2022');
    plate(s.cam, 'LES FRAUDES', 13, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tr, 1.1);
    const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05);
    plate(s.cam, 'VÉRIFIENT SHEIN', 10, '#F4F0E8', '#140C1C', 540, 1140, ts, ty); punch(ts, 1.12);
    plate(s.cam, '2022 - 2023', 13, '#140C1C', '#F2C94C', 540, 1140, ty); punch(ty, 1.12); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tm = ww(i, 'moitié'), ta = ww(i, 'aucune');
    const e = sprite(s.cam, etiq(), 8, 540, 950, 5); pop(e, a0(i) + .05);
    big(s.cam, 'PLUS DE LA MOITIÉ', 9, 'Y', 540, 680, tm); punch(tm, 1.12);
    plate(s.cam, 'AUCUNE VRAIE BAISSE', 8, '#F4F0E8', '#C8302E', 540, 1140, ta); punch(ta, 1.18); shake(ta, 14, .3); flash(ta); }
  { const r = angryPig(9, 'aucune'); big(r.s.cam, 'AUCUNE ?!', 12, 'Y', 540, 1135, ww(9, 'aucune')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t1 = ww(i, '11'), th = ww(i, 'hausse');
    const e = sprite(s.cam, etiq(), 8, 540, 950, 5); pop(e, a0(i) + .05);
    big(s.cam, '11 POUR CENT', 12, 'Y', 540, 680, t1); punch(t1, 1.14);
    plate(s.cam, 'UNE HAUSSE !', 13, '#F4F0E8', '#C8302E', 540, 1140, th); punch(th, 1.18); shake(th, 14, .3); flash(th);
    tl.set(e, { y: 950 - 60 }, th + .1); tl.set(e, { y: 950 - 120 }, th + .3); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tj = ww(i, 'juillet'), ts = ww(i, 'shein'), t4 = ww(i, '40');
    big(s.cam, 'JUILLET 2025', 12, 'Y', 540, 680, a0(i) + .05); punch(tj, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t4 - .1); tl.set(gv, { rotation: 0 }, t4 + .05);
    plate(s.cam, 'SHEIN ACCEPTE', 12, '#F4F0E8', '#140C1C', 540, 1140, ts, t4); punch(ts, 1.1);
    plate(s.cam, '40 MILLIONS €', 12, '#140C1C', '#F2C94C', 540, 1140, t4); punch(t4, 1.18); shake(t4, 14, .3); flash(t4); rainCoins(s.cam, t4); }
  cryPig(12, 'MAQUILLAGE ?!', 'maquillage');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tb = ww(i, 'barré'), tm = ww(i, 'méfiance'); const e = sprite(s.cam, etiq(), 8, 540, 950, 5); pop(e, a0(i) + .05);
    plate(s.cam, 'LE SEUL PRIX BARRÉ', 9, '#140C1C', '#F2C94C', 540, 1140, tb, tm); punch(tb, 1.1);
    big(s.cam, 'TA MÉFIANCE', 13, 'Y', 540, 1140, tm); punch(tm, 1.18); shake(tm, 14, .3); flash(tm); }
  endQ('TU CROIS AUX PROMOS ?', 13);
})();
