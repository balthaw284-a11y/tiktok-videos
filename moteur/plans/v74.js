  // ======================= PLANS v74 : la taxe des applis =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const door = () => { const g = grid(30, 46); rect(g, 0, 0, 30, 46, 'd'); rect(g, 3, 3, 24, 43, 'D'); rect(g, 6, 6, 18, 14, 'd'); rect(g, 6, 24, 18, 18, 'd'); disc(g, 22, 25, 2, 2, 'Y'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const p = sprite(s.cam, phone(), 6, 790, 980, 6); pop(p, a0(i) + .1);
    const ta = ww(i, 'abonnement'); plate(s.cam, 'MON APPLI', 13, '#140C1C', '#F2C94C', 540, 690, ta); punch(ta, 1.12); jump(v, ww(i, 'appli'), 30); sparks(s.cam, 790, 960, ww(i, 'appli'), a1(i));
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tc = ww(i, 'créateur');
    plate(s.cam, 'TOUT AU CRÉATEUR', 11, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'comme'), 30); const c = sprite(s.cam, coinG(), 8, 820, 980, 6); pop(c, tc); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const to = ww(i, 'ordinateur'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, to);
    const l = sprite(s.cam, laptop(1), 7, 540, 980, 5); pop(l, ww(i, 'mon')); plate(s.cam, 'SUR TON ORDI', 12, '#F4F0E8', '#2A4AB0', 540, 690, to); punch(to, 1.1); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, laptop(1), 7, 540, 980, 5); const ti = ww(i, 'installais');
    plate(s.cam, 'TU INSTALLAIS', 11, '#140C1C', '#F4F0E8', 540, 690, ti); punch(ti, 1.1);
    const tp = ww(i, 'péage'); plate(s.cam, 'SANS PÉAGE', 13, '#140C1C', '#5AA84A', 540, 1140, tp); punch(tp, 1.14); const k = sprite(s.cam, check(), 7, 820, 900, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); big(s.cam, 'IPHONE', 16, 'Y', 540, 680, a0(i) + .05, ww(i, '30')); punch(a0(i) + .05, 1.1);
    const p = sprite(s.cam, phone(), 7, 540, 940, 5); pop(p, ww(i, 'apple'));
    const t3 = ww(i, '30'); tl.set(p, { autoAlpha: 0 }, t3); big(s.cam, '30', 34, 'Y', 540, 880, t3); punch(t3, 1.18); shake(t3, 14, .3); flash(t3);
    plate(s.cam, 'POUR CENT', 13, '#F4F0E8', '#C8302E', 540, 690, t3); const ta = ww(i, 'achats');
    plate(s.cam, 'SUR LES ACHATS', 12, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.12); rainCoins(s.cam, ta, 10); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const tm = ww(i, 'musique'); plate(s.cam, 'APPLIS DE MUSIQUE', 10, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tm, 1.1);
    const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, ww(i, 'interdisait'));
    const ti = ww(i, 'interdisait'), td = ww(i, 'moins'); plate(s.cam, 'INTERDIT DE DIRE', 11, '#F4F0E8', '#C8302E', 540, 1140, ti, td); punch(ti, 1.14); shake(ti, 12, .25);
    plate(s.cam, 'MOINS CHER AILLEURS', 9, '#140C1C', '#5AA84A', 540, 1140, td); punch(td, 1.16); }
  { const r = angryPig(9, 'cachaient'); big(r.s.cam, 'CACHÉS ?!', 12, 'Y', 540, 1150, ww(9, 'prix')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tm = ww(i, 'mars'), t8 = ww(i, '1,8'); big(s.cam, 'MARS 2024', 14, 'Y', 540, 680, tm, t8); punch(tm, 1.12);
    const te = ww(i, "l'europe"); plate(s.cam, "L'EUROPE", 13, '#F4F0E8', '#2A4AB0', 540, 1140, te, ww(i, "d'amende")); punch(te, 1.1);
    const ti = ww(i, 'inflige'); const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, ti); tl.set(gv, { rotation: -25 }, ti + .1); tl.set(gv, { rotation: 0 }, ti + .25);
    big(s.cam, '1,8 MILLIARD', 14, 'Y', 540, 680, t8); punch(t8, 1.18); shake(t8, 16, .3); flash(t8);
    const tam = ww(i, "d'amende"); plate(s.cam, "D'AMENDE", 13, '#F4F0E8', '#C8302E', 540, 1140, tam); punch(tam, 1.14); rainCoins(s.cam, tam, 10); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const tp = ww(i, 'plainte'); plate(s.cam, 'APRÈS UNE PLAINTE', 10, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tp, 1.1);
    const p = sprite(s.cam, phone('G'), 6, 540, 950, 5); pop(p, tp); const ts = ww(i, 'spotify');
    plate(s.cam, 'DE SPOTIFY', 13, '#140C1C', '#5AA84A', 540, 1140, ts); punch(ts, 1.14); shake(ts, 12, .25); }
  cryPig(12, 'PLUS CHER ?!', 'cher');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tp = ww(i, 'porte'); const d = sprite(s.cam, door(), 7, 540, 960, 4); pop(d, ww(i, 'seule'));
    plate(s.cam, 'UNE SEULE PORTE', 11, '#140C1C', '#F2C94C', 540, 690, ww(i, 'seule')); punch(tp, 1.12);
    const tc = ww(i, 'caisse'); const c = sprite(s.cam, chest(1), 6, 800, 1010, 6); pop(c, ww(i, 'apple'));
    plate(s.cam, 'APPLE TIENT LA CAISSE', 8, '#F4F0E8', '#C8302E', 540, 1140, ww(i, 'apple')); punch(tc, 1.16); shake(tc, 14, .3); rainCoins(s.cam, tc, 10); }
  endQ('TU PAIES DANS TES APPLIS ?', 13);
})();
