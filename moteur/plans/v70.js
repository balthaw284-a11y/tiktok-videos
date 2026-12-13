  // ======================= PLANS v70 : le jeu en ligne devenu payant =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  const chart = () => { const g = grid(50, 36); rect(g, 0, 0, 2, 36, 'W'); rect(g, 0, 34, 50, 2, 'W'); const h = [4, 6, 9, 13, 19, 27]; h.forEach((v, k) => rect(g, 5 + k * 7, 33 - v, 5, v, k > 3 ? 'R' : 'N')); return g; };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const p = sprite(s.cam, pad(), 6, 790, 1000, 6); pop(p, a0(i) + .1);
    const tl_ = ww(i, 'ligne'); plate(s.cam, 'EN LIGNE', 14, '#140C1C', '#F2C94C', 540, 690, tl_); punch(tl_, 1.12); jump(v, tl_, 30); for (let k = 0; k < 6; k++) tl.set(p, { rotation: k % 2 ? -8 : 8 }, tl_ + k * .1);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); sprite(s.cam, console_(), 5, 800, 1020, 5); const tg = ww(i, 'gratuit');
    plate(s.cam, 'GRATUIT !', 14, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); sparks(s.cam, 800, 980, tg, a1(i)); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tp = ww(i, 'playstation'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, tp); const c = sprite(s.cam, console_(), 7, 540, 990, 5); pop(c, tp);
    plate(s.cam, 'PLAYSTATION 3', 10, '#F4F0E8', '#2A4AB0', 540, 690, tp); punch(tp, 1.1); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const p = sprite(s.cam, pad(), 7, 540, 980, 5); pop(p, a0(i) + .05); const tg = ww(i, 'gratuit');
    const k = sprite(s.cam, check(), 8, 800, 1040, 7); pop(k, tg); plate(s.cam, 'EN LIGNE GRATUIT', 8, '#140C1C', '#5AA84A', 540, 690, ww(i, 'jouer')); punch(tg, 1.12); sparks(s.cam, 540, 960, tg, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t3 = ww(i, '2013'); big(s.cam, '2013', 16, 'Y', 540, 680, t3, ww(i, 'playstation')); punch(t3, 1.12);
    const tp = ww(i, 'playstation'); plate(s.cam, 'PLAYSTATION 4', 10, '#F4F0E8', '#2A4AB0', 540, 690, tp); punch(tp, 1.1); const c = sprite(s.cam, console_(), 7, 540, 960, 5); pop(c, tp);
    const ty = ww(i, 'payant'); const l = sprite(s.cam, padlock(), 6, 800, 1000, 7); pop(l, ty); plate(s.cam, 'EN LIGNE PAYANT', 9, '#F4F0E8', '#C8302E', 540, 1140, ty); punch(ty, 1.16); shake(ty, 16, .3); flash(ty); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const tp = ww(i, 'playstation'); plate(s.cam, 'PLAYSTATION PLUS', 8, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tp, 1.1);
    const l = sprite(s.cam, padlock(), 6, 540, 860, 5); pop(l, a0(i) + .1); const t5 = ww(i, '50'); big(s.cam, '50 € PAR AN', 11, 'Y', 540, 1040, t5); punch(t5, 1.16); shake(t5, 14, .3); rainCoins(s.cam, t5); }
  { const r = angryPig(9, 'acheté'); big(r.s.cam, 'DÉJÀ ACHETÉ ?!', 8, 'Y', 540, 1150, ww(9, 'acheté')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ts = ww(i, 'septembre'); big(s.cam, 'SEPT. 2023', 14, 'Y', 540, 680, ts, ww(i, 'sony')); punch(ts, 1.12);
    const ty = ww(i, 'sony'); plate(s.cam, 'SONY AUGMENTE', 10, '#F4F0E8', '#2A4AB0', 540, 690, ty); punch(ty, 1.1); const c = sprite(s.cam, chart(), 9, 540, 960, 5); pop(c, ww(i, 'augmente'));
    const ta = ww(i, "l'abonnement"); plate(s.cam, "L'ABONNEMENT 1 AN", 7, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.12); }
  { const i = 11, s = plan(i); trans(i, 'b'); const t5 = ww(i, '59'), t7 = ww(i, '71'); big(s.cam, '59,99 €', 16, 'W', 540, 930, a0(i) + .05, t7); punch(t5, 1.1);
    big(s.cam, '71,99 €', 16, 'R', 540, 930, t7); punch(t7, 1.18); shake(t7, 16, .3); flash(t7); sparks(s.cam, 540, 930, t7, a1(i));
    plate(s.cam, 'PAR AN', 13, '#140C1C', '#F2C94C', 540, 690, a0(i) + .05); }
  cryPig(12, 'MON PROPRE JEU ?!', 'propre');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const b = sprite(s.cam, gbox('N'), 8, 540, 950, 4); pop(b, a0(i) + .05); const ta = ww(i, "l'achètes");
    plate(s.cam, 'ACHETÉ UNE FOIS', 9, '#140C1C', '#5AA84A', 540, 690, ta); punch(ta, 1.12);
    const tc = ww(i, 'chaque'); plate(s.cam, 'PAYÉ CHAQUE ANNÉE', 7, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tc, 1.16); shake(tc, 14, .3); rainCoins(s.cam, tc); }
  endQ('TU PAIES LE JEU EN LIGNE ?', 13);
})();
