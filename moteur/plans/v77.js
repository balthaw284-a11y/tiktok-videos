  // ======================= PLANS v77 : ton moteur déjà choisi =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const loupe = () => { const g = grid(30, 30); ring(g, 12, 12, 10, 'K'); ring(g, 12, 12, 9, 'G'); disc(g, 12, 12, 8, 8, 'T'); rect(g, 8, 7, 3, 2, 'W'); for (let k = 0; k < 9; k++) rect(g, 19 + k, 19 + k, 3, 3, 'D'); return outline(g); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const p = sprite(s.cam, phone(), 6, 790, 980, 6); pop(p, a0(i) + .05);
    plate(s.cam, 'MON IPHONE', 13, '#140C1C', '#F2C94C', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.12);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tg = ww(i, 'google');
    plate(s.cam, 'GOOGLE', 14, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); jump(v, ww(i, 'comme'), 30); const l = sprite(s.cam, loupe(), 7, 820, 960, 6); pop(l, tg); sparks(s.cam, 820, 940, tg, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const ty = ww(i, 'yahoo'), ta = ww(i, 'altavista'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05, ty); punch(a0(i) + .05, 1.1);
    const l = sprite(s.cam, laptop(1), 7, 540, 980, 5); pop(l, ww(i, 'cochon'));
    plate(s.cam, 'YAHOO', 14, '#F4F0E8', '#2A4AB0', 540, 690, ty); punch(ty, 1.12); plate(s.cam, 'ALTAVISTA', 13, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, laptop(1), 7, 540, 980, 5); const tc = ww(i, 'choisissais');
    plate(s.cam, 'TU CHOISISSAIS', 12, '#140C1C', '#F4F0E8', 540, 690, tc); punch(tc, 1.1);
    const tm = ww(i, 'moteur'); plate(s.cam, 'TON MOTEUR', 13, '#140C1C', '#5AA84A', 540, 1140, tm); punch(tm, 1.14); const k = sprite(s.cam, check(), 7, 820, 880, 7); pop(k, tm); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const td = ww(i, 'défaut'); plate(s.cam, 'DÉJÀ LÀ', 14, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1, td);
    plate(s.cam, 'PAR DÉFAUT', 13, '#F4F0E8', '#C8302E', 540, 690, td); punch(td, 1.14); shake(td, 12, .25);
    const p = sprite(s.cam, phone(), 7, 540, 950, 5); pop(p, ww(i, 'google')); const l = sprite(s.cam, loupe(), 5, 540, 930, 6); pop(l, td);
    const ts = ww(i, 'safari'); plate(s.cam, 'DANS SAFARI', 13, '#140C1C', '#F4F0E8', 540, 1140, ts); punch(ts, 1.12); }
  { const i = 8, s = plan(i); trans(i, 'f'); const t20 = ww(i, '20'); plate(s.cam, 'SELON LE PROCÈS', 11, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05, t20);
    const ta = ww(i, 'apple'); plate(s.cam, 'GOOGLE PAIE APPLE', 10, '#140C1C', '#F2C94C', 540, 1140, ta, ww(i, 'dollars')); punch(ta, 1.12);
    big(s.cam, '20 MILLIARDS', 14, 'Y', 540, 680, t20); punch(t20, 1.18); shake(t20, 16, .3); flash(t20); rainCoins(s.cam, t20, 12);
    const td = ww(i, 'dollars'), t22 = ww(i, '2022'); plate(s.cam, 'DE DOLLARS', 13, '#F4F0E8', '#C8302E', 540, 1140, td, t22); punch(td, 1.14);
    plate(s.cam, 'EN 2022', 14, '#F4F0E8', '#2A4AB0', 540, 1140, t22); punch(t22, 1.12); }
  { const r = angryPig(9, 'vingt'); big(r.s.cam, 'UNE CASE ?!', 12, 'Y', 540, 1150, ww(9, 'case')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tj = ww(i, 'juge'); big(s.cam, 'AOÛT 2024', 14, 'Y', 540, 680, a0(i) + .05, tj); punch(a0(i) + .05, 1.12);
    plate(s.cam, 'UN JUGE AMÉRICAIN', 10, '#F4F0E8', '#2A4AB0', 540, 690, tj); punch(tj, 1.1);
    const tdc = ww(i, 'déclare'); const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, tdc); tl.set(gv, { rotation: -25 }, tdc + .1); tl.set(gv, { rotation: 0 }, tdc + .25);
    const tm = ww(i, 'monopole'); plate(s.cam, 'MONOPOLE ILLÉGAL', 11, '#F4F0E8', '#C8302E', 540, 1140, tm); punch(tm, 1.16); shake(tm, 14, .3); flash(tm); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); plate(s.cam, 'CONTRATS PAR DÉFAUT', 9, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, ww(i, 'contrats'));
    const tc = ww(i, 'concurrents'); plate(s.cam, 'CONCURRENTS ÉCARTÉS', 9, '#140C1C', '#F2C94C', 540, 1140, ww(i, 'écartaient')); punch(tc, 1.14); shake(tc, 12, .25); }
  cryPig(12, 'JAMAIS CHOISI ?!', 'choisi');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'choix'); const p = sprite(s.cam, phone(), 7, 540, 950, 4); pop(p, tc);
    plate(s.cam, 'LE CHOIX PAR DÉFAUT', 9, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.12);
    const ta = ww(i, 'acheté'); const c = sprite(s.cam, coinG(), 8, 800, 980, 6); pop(c, ta); plate(s.cam, 'ACHETÉ POUR TOI', 11, '#F4F0E8', '#C8302E', 540, 1140, ta); punch(ta, 1.16); shake(ta, 14, .3); rainCoins(s.cam, ta, 10); }
  endQ('TU AS DÉJÀ CHANGÉ DE MOTEUR ?', 13);
})();
