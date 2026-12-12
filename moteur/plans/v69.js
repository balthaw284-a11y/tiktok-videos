  // ======================= PLANS v69 : ton iPhone ralenti exprès =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  const wob = (e, t, n = 8) => { for (let k = 0; k < n; k++) tl.set(e, { rotation: k % 2 ? -8 : 8 }, t + k * .1); tl.set(e, { rotation: 0 }, t + n * .1); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const p = sprite(s.cam, phone(), 5, 790, 960, 6); pop(p, a0(i) + .1);
    const tr = ww(i, 'rame'); plate(s.cam, 'IL RAME', 14, '#140C1C', '#F2C94C', 540, 690, tr); punch(tr, 1.12); wob(p, tr); jump(v, tr, 30);
    const tm = ww(i, 'mise'); plate(s.cam, 'MISE À JOUR', 9, '#F4F0E8', '#2A4AB0', 540, 1140, tm); punch(tm, 1.1);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const p = sprite(s.cam, phone(), 5, 800, 960, 5); const tv_ = ww(i, 'vieux');
    plate(s.cam, 'IL EST VIEUX', 11, '#140C1C', '#5AA84A', 540, 690, tv_); punch(tv_, 1.12); wob(p, tv_, 4); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tr = ww(i, 'ralentissait'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, tr); const p = sprite(s.cam, phone(), 6, 540, 980, 5); pop(p, ww(i, 'téléphone'));
    plate(s.cam, 'TÉLÉPHONE LENT', 9, '#F4F0E8', '#2A4AB0', 540, 690, tr); punch(tr, 1.1); wob(p, tr, 4); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const p = sprite(s.cam, phone('G'), 6, 540, 980, 5); const td = ww(i, 'dépassé');
    plate(s.cam, 'IL ÉTAIT DÉPASSÉ', 8, '#140C1C', '#F2C94C', 540, 690, td); punch(td, 1.12); poof(s.cam, 540, 980, td); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t7 = ww(i, '2017'); big(s.cam, 'FIN 2017', 14, 'Y', 540, 680, a0(i) + .05, ww(i, 'apple')); punch(t7, 1.12);
    const ta = ww(i, 'apple'); plate(s.cam, 'APPLE RECONNAÎT', 9, '#F4F0E8', '#2A4AB0', 540, 690, ta); punch(ta, 1.1); const p = sprite(s.cam, phone(), 6, 400, 980, 5); pop(p, ta);
    const tr = ww(i, 'ralentir'); plate(s.cam, 'IPHONE RALENTIS', 9, '#F4F0E8', '#C8302E', 540, 1140, tr, ww(i, 'usée')); punch(tr, 1.14); wob(p, tr, 4); shake(tr, 12, .25);
    const tb = ww(i, 'batterie'); const b = sprite(s.cam, battery(.2, 'R'), 8, 720, 980, 6); pop(b, tb);
    const tu = ww(i, 'usée'); plate(s.cam, 'BATTERIE USÉE', 10, '#140C1C', '#F2C94C', 540, 1140, tu); punch(tu, 1.12); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const to = ww(i, 'officiellement'); plate(s.cam, 'OFFICIELLEMENT', 9, '#140C1C', '#F4F0E8', 540, 690, to); punch(to, 1.1);
    const te = ww(i, "s'éteignent"); const p = sprite(s.cam, phone(), 6, 540, 960, 5); const p2 = sprite(s.cam, phone('K'), 6, 540, 960, 6); pop(p2, te); tl.set(p, { autoAlpha: 0 }, te);
    plate(s.cam, "ÉVITER QU'IL S'ÉTEIGNE", 6, '#F4F0E8', '#C8302E', 540, 1140, te); punch(te, 1.14); flash(te); shake(te, 12, .25); }
  { const r = angryPig(9, 'personne'); big(r.s.cam, 'PERSONNE ?!', 10, 'Y', 540, 1150, ww(9, 'prévenu')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t0 = ww(i, '2020'); big(s.cam, '2020', 16, 'Y', 540, 680, t0, ww(i, 'apple')); punch(t0, 1.12);
    const ta = ww(i, 'apple'); plate(s.cam, 'APPLE PAIE', 12, '#F4F0E8', '#2A4AB0', 540, 690, ta); punch(ta, 1.1);
    const t5 = ww(i, '25'); big(s.cam, '25 MILLIONS €', 10, 'Y', 540, 890, t5); punch(t5, 1.16); shake(t5, 16, .3); rainCoins(s.cam, t5);
    const tm = ww(i, 'amende'); const gv = sprite(s.cam, gavel(), 5, 540, 1020, 7); pop(gv, tm); flash(tm);
    const tf = ww(i, 'france'); plate(s.cam, "D'AMENDE EN FRANCE", 7, '#140C1C', '#F2C94C', 540, 1140, tm); punch(tf, 1.1); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const gv = sprite(s.cam, gavel(), 9, 540, 960, 5); const tp = ww(i, 'pratique');
    plate(s.cam, 'PRATIQUE COMMERCIALE', 7, '#140C1C', '#F4F0E8', 540, 690, tp); punch(tp, 1.1); tl.set(gv, { rotation: -25 }, tp); tl.set(gv, { rotation: 0 }, tp + .15);
    const tt = ww(i, 'trompeuse'); plate(s.cam, 'TROMPEUSE', 11, '#F4F0E8', '#C8302E', 540, 1140, tt); punch(tt, 1.18); shake(tt, 16, .3); flash(tt); tl.set(gv, { rotation: -25 }, tt); tl.set(gv, { rotation: 0 }, tt + .15); }
  cryPig(12, 'POUR RIEN ?!', 'rien');
  winkPlan(13);
  { const i = 14, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tb = ww(i, 'batterie'); const b = sprite(s.cam, battery(1, 'N'), 9, 540, 960, 4); pop(b, tb);
    const t2 = ww(i, '29'); plate(s.cam, '29 € SUFFISAIT', 10, '#140C1C', '#5AA84A', 540, 690, t2); punch(t2, 1.14); sparks(s.cam, 540, 940, t2, a1(i));
    const tp = ww(i, 'personne'); plate(s.cam, "PERSONNE NE L'A DIT", 7, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 14, .3); }
  endQ('TON TÉLÉPHONE RAME ?', 13);
})();
