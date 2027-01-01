
  // ======================= PLANS v107 : payer ou accepter =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const journal = () => { const g = grid(34, 26); rect(g, 0, 0, 34, 26, '#E8E0D0'); rect(g, 2, 2, 30, 4, 'K'); rect(g, 2, 8, 14, 10, '#9A9AAA'); for (let y = 8; y < 24; y += 3) rect(g, 18, y, 14, 1, '#5A5A6A'); for (let y = 20; y < 24; y += 3) rect(g, 2, y, 14, 1, '#5A5A6A'); return outline(g, 'K'); };
  const etiquette = () => { const g = grid(30, 20); rect(g, 6, 0, 24, 20, '#F2C94C'); for (let k = 0; k < 6; k++) rect(g, 6 - k, 4 + k, 1, 12 - 2 * k, '#F2C94C'); disc(g, 9, 10, 2, 2, 'K'); rect(g, 14, 6, 12, 2, 'K'); rect(g, 14, 12, 8, 2, 'K'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tg = ww(i, 'gratuit'); const p = sprite(s.cam, phone(), 4, 800, 960, 6); pop(p, a0(i) + .05);
    plate(s.cam, 'GRATUIT', 15, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); jump(v, tg, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const td = ww(i, 'données');
    plate(s.cam, 'MES DONNÉES', 12, '#140C1C', '#F2C94C', 540, 690, td); punch(td, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(k, a0(i) + .05); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tj = ww(i, 'journal'); const c = sprite(s.cam, journal(), 6, 540, 950, 5); pop(c, ww(i, 'petit')); plate(s.cam, 'TON JOURNAL', 12, '#140C1C', '#F4F0E8', 540, 1140, tj); punch(tj, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tn = ww(i, 'nom');
    const c = sprite(s.cam, journal(), 7, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'NE DEMANDAIT PAS', 8, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'TON NOM', 15, '#140C1C', '#5AA84A', 540, 1140, tn); punch(tn, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, tn); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'accepter'), tp = ww(i, 'payer');
    big(s.cam, 'FIN 2023', 15, 'Y', 540, 680, a0(i) + .05, ta); punch(a0(i) + .05, 1.1);
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05); tl.set(p, { autoAlpha: 0 }, tp);
    const et = sprite(s.cam, etiquette(), 6, 540, 950, 5); pop(et, tp);
    plate(s.cam, 'ACCEPTER LA PUB', 8, '#140C1C', '#F4F0E8', 540, 690, ta); punch(ta, 1.12);
    plate(s.cam, 'OU PAYER', 15, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 12, .3); flash(tp); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const to = ww(i, 'option'), tm = ww(i, 'moins');
    const pl = sprite(s.cam, padlock(), 7, 540, 950, 5); pop(pl, a0(i) + .05);
    plate(s.cam, 'BRUXELLES', 14, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'IL MANQUAIT', 12, '#140C1C', '#F4F0E8', 540, 1140, ww(i, 'manquait'), tm); punch(to, 1.1);
    plate(s.cam, 'MOINS DE DONNÉES', 8, '#140C1C', '#F2C94C', 540, 1140, tm); punch(tm, 1.14); }
  { const r = angryPig(9, 'payer'); big(r.s.cam, 'PAYER ?!', 14, 'Y', 540, 1135, ww(9, 'payer')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '200');
    big(s.cam, 'AVRIL 2025', 13, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t2 - .1); tl.set(gv, { rotation: 0 }, t2 + .05);
    plate(s.cam, 'AMENDE', 15, '#F4F0E8', '#140C1C', 540, 1140, ww(i, 'amende'), t2);
    big(s.cam, '200 MILLIONS €', 9, 'Y', 540, 1140, t2); punch(t2, 1.18); shake(t2, 14, .3); flash(t2); rainCoins(s.cam, t2); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tj = ww(i, 'justice');
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05);
    plate(s.cam, 'META CONTESTE', 10, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'JUSTICE EUROPÉENNE', 7, '#140C1C', '#F2C94C', 540, 1140, tj); punch(tj, 1.12); }
  cryPig(12, 'DONNÉES ?!', 'données');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tp = ww(i, 'prix'), tt = ww(i, 'toi'); const et = sprite(s.cam, etiquette(), 6, 540, 950, 5); pop(et, a0(i) + .05);
    plate(s.cam, 'LE PRIX', 15, '#140C1C', '#F2C94C', 540, 1140, tp, tt); punch(tp, 1.1);
    big(s.cam, "C'ÉTAIT TOI", 11, 'Y', 540, 1140, tt); punch(tt, 1.18); shake(tt, 14, .3); flash(tt); }
  endQ('TU PAIERAIS POUR FACEBOOK ?', 13);
})();
