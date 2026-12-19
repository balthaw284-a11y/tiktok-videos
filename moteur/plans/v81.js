  // ======================= PLANS v81 : bourse, zéro commission =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const chart = () => { const g = grid(32, 24); rect(g, 0, 0, 32, 24, 'K'); const ys = [18, 16, 17, 13, 14, 10, 11, 7, 8, 4]; ys.forEach((y, k) => { rect(g, 2 + k * 3, y, 3, 2, '#5AA84A'); }); rect(g, 1, 22, 30, 1, 'G'); return outline(g, 'G'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const c = sprite(s.cam, chart(), 7, 790, 980, 6); pop(c, a0(i) + .1);
    const ta = ww(i, 'actions'); plate(s.cam, 'MES ACTIONS', 13, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); punch(ta, 1.12); jump(v, ww(i, 'appli'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tf = ww(i, 'frais');
    plate(s.cam, 'SANS FRAIS', 14, '#140C1C', '#5AA84A', 540, 690, a0(i) + .05); punch(tf, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tf); sparks(s.cam, 820, 940, tf, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tco = ww(i, 'courtier'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const t = sprite(s.cam, ticket(), 9, 540, 950, 5); pop(t, tco); const tc = ww(i, 'commission'); plate(s.cam, 'UNE COMMISSION', 12, '#F4F0E8', '#2A4AB0', 540, 1140, tc); punch(tc, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, ticket(), 9, 540, 950, 5); const ts = ww(i, 'savais');
    plate(s.cam, 'TU SAVAIS COMBIEN', 10, '#140C1C', '#5AA84A', 540, 690, a0(i) + .05); punch(ts, 1.12); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, ww(i, 'combien')); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tr = ww(i, 'robinhood'); plate(s.cam, 'ROBINHOOD', 14, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); punch(tr, 1.12);
    const p = sprite(s.cam, phone(), 7, 540, 950, 5); pop(p, tr); const c = sprite(s.cam, chart(), 5, 540, 930, 6); pop(c, tr);
    const tz = ww(i, 'zéro'); plate(s.cam, 'ZÉRO COMMISSION', 11, '#140C1C', '#5AA84A', 540, 1140, tz); punch(tz, 1.14); sparks(s.cam, 540, 900, tz, a1(i)); }
  { const i = 8, s = plan(i); trans(i, 'f'); const tp = ww(i, 'payé'), ts = ww(i, 'sociétés'); plate(s.cam, 'IL EST PAYÉ', 13, '#F4F0E8', '#C8302E', 540, 690, tp, ts); punch(tp, 1.14); rainCoins(s.cam, tp, 10);
    plate(s.cam, 'SOCIÉTÉS DE MARCHÉ', 9, '#140C1C', '#F4F0E8', 540, 690, ts); punch(ts, 1.1); const sv = sprite(s.cam, server(), 5, 540, 950, 5); pop(sv, ts);
    const to = ww(i, 'ordres'); plate(s.cam, 'TES ORDRES ENVOYÉS', 9, '#F4F0E8', '#C8302E', 540, 1140, ww(i, 'envoyer')); punch(to, 1.16); shake(to, 14, .3); }
  { const r = angryPig(9, 'vendent'); big(r.s.cam, 'MES ORDRES ?!', 9, 'Y', 540, 1150, ww(9, 'ordres')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tg = ww(i, 'gendarme'), t6 = ww(i, '65'); big(s.cam, 'DÉCEMBRE 2020', 13, 'Y', 540, 680, a0(i) + .05, tg); punch(a0(i) + .05, 1.12);
    plate(s.cam, 'GENDARME DE LA BOURSE', 8, '#F4F0E8', '#2A4AB0', 540, 690, tg, t6); punch(tg, 1.1);
    const ti = ww(i, 'inflige'); const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, ti); tl.set(gv, { rotation: -25 }, ti + .1); tl.set(gv, { rotation: 0 }, ti + .25);
    big(s.cam, '65 MILLIONS', 14, 'Y', 540, 680, t6); punch(t6, 1.18); shake(t6, 16, .3); flash(t6);
    const td = ww(i, 'dollars'); plate(s.cam, 'DE DOLLARS', 13, '#F4F0E8', '#C8302E', 540, 1140, td); punch(td, 1.14); rainCoins(s.cam, td, 10); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); plate(s.cam, 'SELON LUI', 14, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, ww(i, 'clients'));
    const tm = ww(i, 'moins'); plate(s.cam, 'DE MOINS BONS PRIX', 9, '#140C1C', '#F2C94C', 540, 1140, tm); punch(tm, 1.14); shake(tm, 12, .25); }
  cryPig(12, 'SUR LE PRIX ?!', 'prix');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'ZÉRO COMMISSION', 11, '#140C1C', '#5AA84A', 540, 690, a0(i) + .05); const c = sprite(s.cam, chart(), 8, 540, 950, 4); pop(c, a0(i) + .1);
    const tc = ww(i, 'coût'); plate(s.cam, 'PAS ZÉRO COÛT', 11, '#F4F0E8', '#C8302E', 540, 1140, ww(i, 'mais')); punch(tc, 1.16); shake(tc, 14, .3); rainCoins(s.cam, tc, 10); }
  endQ('TU INVESTIS AVEC UNE APPLI ?', 13);
})();
