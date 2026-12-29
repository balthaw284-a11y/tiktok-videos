
  // ======================= PLANS v101 : la valise payante =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const valise = () => { const g = grid(20, 30); rect(g, 7, 0, 6, 2, 'K'); rect(g, 8, 2, 1, 4, 'K'); rect(g, 11, 2, 1, 4, 'K'); rect(g, 1, 6, 18, 20, '#2A8A9A'); rect(g, 6, 6, 1, 20, '#1A5A6A'); rect(g, 13, 6, 1, 20, '#1A5A6A'); rect(g, 3, 26, 3, 3, 'K'); rect(g, 14, 26, 3, 3, 'K'); return outline(g, 'K'); };
  const avion = () => { const g = grid(40, 20); rect(g, 2, 8, 34, 5, '#F4F0E8'); rect(g, 36, 9, 3, 3, '#F4F0E8'); rect(g, 2, 3, 5, 6, '#C8302E'); rect(g, 14, 2, 8, 6, '#D8D8E0'); rect(g, 14, 13, 8, 6, '#D8D8E0'); for (let x = 10; x < 34; x += 4) rect(g, x, 9, 2, 2, '#2A4AB0'); return outline(g, 'K'); };
  const siege = () => { const g = grid(18, 26); rect(g, 2, 0, 12, 16, '#2A4AB0'); rect(g, 2, 16, 15, 5, '#2A4AB0'); rect(g, 0, 12, 3, 8, '#1A2A70'); rect(g, 4, 21, 2, 5, 'K'); rect(g, 13, 21, 2, 5, 'K'); rect(g, 4, 2, 8, 3, '#F4F0E8'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tv = ww(i, 'valise'); const a = sprite(s.cam, avion(), 4, 760, 820, 6); pop(a, ww(i, "l'avion")); const p = sprite(s.cam, valise(), 6, 820, 1020, 6); pop(p, tv);
    plate(s.cam, 'MA VALISE', 14, '#140C1C', '#F2C94C', 540, 690, tv); punch(tv, 1.12); jump(v, tv, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tc = ww(i, 'comprise');
    plate(s.cam, 'COMPRISE', 15, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tc); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tb = ww(i, 'billet'); const k = sprite(s.cam, ticket(), 7, 540, 950, 5); pop(k, ww(i, 'petit')); plate(s.cam, 'TON BILLET', 13, '#140C1C', '#F4F0E8', 540, 1140, tb); punch(tb, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tb = ww(i, 'bagage');
    const k = sprite(s.cam, ticket(), 6, 400, 950, 5); pop(k, a0(i) + .05); const p = sprite(s.cam, valise(), 6, 700, 950, 5); pop(p, tb);
    plate(s.cam, 'BAGAGE À MAIN', 10, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(ww(i, 'comprenait'), 1.1);
    plate(s.cam, 'COMPRIS', 15, '#140C1C', '#5AA84A', 540, 1140, tb); punch(tb, 1.14); const c = sprite(s.cam, check(), 7, 860, 860, 7); pop(c, tb); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'cinq'), tp = ww(i, 'payer'), tb = ww(i, 'bagage'), ts = ww(i, 'siège');
    big(s.cam, 'EN ESPAGNE', 13, 'Y', 540, 680, a0(i) + .05, tp); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'PAYANT', 15, '#F4F0E8', '#C8302E', 540, 690, tp); punch(tp, 1.16); shake(tp, 10, .2);
    const a = sprite(s.cam, avion(), 6, 540, 940, 5); pop(a, a0(i) + .05); tl.set(a, { autoAlpha: 0 }, tb);
    const p = sprite(s.cam, valise(), 6, 400, 950, 5); pop(p, tb); const se = sprite(s.cam, siege(), 6, 700, 950, 5); pop(se, ts);
    plate(s.cam, '5 COMPAGNIES', 11, '#140C1C', '#F4F0E8', 540, 1140, tc, tb); punch(tc, 1.1);
    plate(s.cam, 'BAGAGE CABINE', 10, '#140C1C', '#F2C94C', 540, 1140, tb, ts); punch(tb, 1.12);
    plate(s.cam, 'ET LE SIÈGE', 12, '#140C1C', '#F2C94C', 540, 1140, ts); punch(ts, 1.12); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tn = ww(i, 'novembre'), t1 = ww(i, '179');
    big(s.cam, 'NOVEMBRE 2024', 9, 'Y', 540, 680, a0(i) + .05); punch(tn, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t1 - .1); tl.set(gv, { rotation: 0 }, t1 + .05);
    plate(s.cam, 'LE GOUVERNEMENT', 8, '#F4F0E8', '#2A4AB0', 540, 1140, ww(i, 'gouvernement'), t1); punch(ww(i, 'gouvernement'), 1.1);
    big(s.cam, '179 MILLIONS €', 9, 'Y', 540, 1140, t1); punch(t1, 1.18); shake(t1, 14, .3); flash(t1); rainCoins(s.cam, t1); }
  { const r = angryPig(9, 'ryanair'); big(r.s.cam, 'RYANAIR ?!', 12, 'Y', 540, 1135, ww(9, 'ryanair')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t1 = ww(i, '108');
    plate(s.cam, 'ENVIRON', 15, '#F4F0E8', '#140C1C', 540, 690, a0(i) + .05);
    const a = sprite(s.cam, avion(), 6, 540, 940, 5); pop(a, a0(i) + .05);
    big(s.cam, '108 MILLIONS', 10, 'Y', 540, 1140, t1); punch(t1, 1.18); shake(t1, 14, .3); flash(t1); sparks(s.cam, 540, 940, t1, t1 + .6); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const ti = ww(i, 'illégales'), ta = ww(i, 'appel');
    const p = sprite(s.cam, valise(), 6, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'SELON RYANAIR', 10, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'AMENDES ILLÉGALES', 7, '#140C1C', '#F2C94C', 540, 1140, ti, ta); punch(ti, 1.12);
    big(s.cam, 'IL FAIT APPEL', 11, 'Y', 540, 1140, ta); punch(ta, 1.14); }
  cryPig(12, 'PAYÉE ?!', 'place');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tb = ww(i, 'billet'), ta = ww(i, "l'app"); const k = sprite(s.cam, ticket(), 7, 540, 950, 5); pop(k, tb);
    plate(s.cam, 'LE BILLET PAS CHER', 7, '#140C1C', '#F2C94C', 540, 1140, tb, ta); punch(tb, 1.1);
    big(s.cam, "L'APPÂT", 15, 'Y', 540, 1140, ta); punch(ta, 1.18); shake(ta, 14, .3); flash(ta); }
  endQ('TU PAIES TA VALISE ?', 13);
})();
