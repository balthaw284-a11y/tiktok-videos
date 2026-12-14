  // ======================= PLANS v73 : ta voiture te dénonce =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  const car = () => { const g = grid(40, 22); rect(g, 2, 9, 36, 8, 'R'); poly(g, [[9, 9], [13, 2], [27, 2], [31, 9]], 'R'); rect(g, 14, 4, 5, 5, 'T'); rect(g, 21, 4, 5, 5, 'T'); disc(g, 10, 17, 4, 4, 'K'); disc(g, 30, 17, 4, 4, 'K'); return outline(g, 'K'); };
  const eye = () => { const g = grid(32, 20); disc(g, 16, 10, 15, 9, 'W'); disc(g, 16, 10, 7, 7, '#3B8BEB'); disc(g, 16, 10, 3, 3, 'K'); rect(g, 19, 6, 2, 2, 'W'); return outline(g); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const c = sprite(s.cam, car(), 6, 780, 1020, 6); pop(c, a0(i) + .1);
    const tv = ww(i, 'voiture'); plate(s.cam, 'MA VOITURE', 13, '#140C1C', '#F2C94C', 540, 690, tv); punch(tv, 1.12); jump(v, ww(i, 'géniale'), 30); sparks(s.cam, 780, 1000, ww(i, 'géniale'), a1(i));
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); sprite(s.cam, car(), 6, 800, 1020, 5); const tr = ww(i, 'rien');
    plate(s.cam, 'ELLE NE DIT RIEN', 8, '#140C1C', '#5AA84A', 540, 690, tr); punch(tr, 1.12); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tv = ww(i, 'voiture'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ww(i, 'roulait')); const c = sprite(s.cam, car(), 8, 540, 1000, 5); pop(c, tv);
    const tr = ww(i, 'roulait'); plate(s.cam, 'ELLE ROULAIT', 11, '#F4F0E8', '#2A4AB0', 540, 690, tr); punch(tr, 1.1); for (let k = 0; k < 6; k++) tl.set(c, { x: k % 2 ? -12 : 12 }, tr + k * .12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, car(), 8, 540, 1000, 5); const ts = ww(i, 'savait');
    plate(s.cam, 'ELLE NE SAVAIT RIEN', 7, '#140C1C', '#5AA84A', 540, 690, ts); punch(ts, 1.12); const k = sprite(s.cam, check(), 7, 800, 1060, 7); pop(k, ww(i, 'rien')); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); big(s.cam, 'ÉTATS-UNIS', 12, 'Y', 540, 680, a0(i) + .05, ww(i, 'general')); punch(a0(i) + .05, 1.1);
    const tg = ww(i, 'general'); plate(s.cam, 'GENERAL MOTORS', 9, '#F4F0E8', '#2A4AB0', 540, 690, tg); punch(tg, 1.1); const c = sprite(s.cam, car(), 8, 540, 960, 5); pop(c, tg);
    const te = ww(i, 'transmis'); const e = sprite(s.cam, eye(), 5, 540, 830, 6); pop(e, te);
    const tf = ww(i, 'freinages'), tv = ww(i, 'vitesse'); plate(s.cam, 'FREINAGES', 12, '#F4F0E8', '#C8302E', 540, 1140, tf, tv); punch(tf, 1.14); shake(tf, 12, .25);
    plate(s.cam, 'VITESSE', 12, '#F4F0E8', '#C8302E', 540, 1140, tv); punch(tv, 1.14); shake(tv, 12, .25); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const td = ww(i, 'données'); plate(s.cam, 'TES DONNÉES', 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(td, 1.1);
    const sv = sprite(s.cam, server(), 5, 540, 960, 5); pop(sv, td); const ta = ww(i, 'assureurs'); plate(s.cam, 'CHEZ DES ASSUREURS', 7, '#F4F0E8', '#C8302E', 540, 1140, ta); punch(ta, 1.16); shake(ta, 14, .3); flash(ta); }
  { const r = angryPig(9, 'freinages'); big(r.s.cam, 'MON ASSUREUR ?!', 8, 'Y', 540, 1150, ww(9, 'assureur')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '2026'); big(s.cam, '2026', 16, 'Y', 540, 680, t2, ww(i, 'régulateur')); punch(t2, 1.12);
    const tr = ww(i, 'régulateur'); plate(s.cam, 'LE RÉGULATEUR', 10, '#F4F0E8', '#2A4AB0', 540, 690, tr); punch(tr, 1.1);
    const ti = ww(i, 'interdit'); const gv = sprite(s.cam, gavel(), 8, 540, 960, 5); pop(gv, ti); flash(ti); tl.set(gv, { rotation: -25 }, ti + .1); tl.set(gv, { rotation: 0 }, ti + .25);
    plate(s.cam, 'INTERDIT 5 ANS', 10, '#F4F0E8', '#C8302E', 540, 1140, ti); punch(ti, 1.16); shake(ti, 14, .3); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); plate(s.cam, 'SELON LUI', 13, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, ww(i, 'beaucoup'));
    const tg = ww(i, 'ignoraient'); plate(s.cam, 'ILS IGNORAIENT', 10, '#140C1C', '#F2C94C', 540, 1140, tg, ww(i, 'oui')); punch(tg, 1.12);
    const to = ww(i, 'oui'); plate(s.cam, 'AVOIR DIT OUI', 10, '#F4F0E8', '#C8302E', 540, 1140, to); punch(to, 1.16); shake(to, 12, .25); }
  cryPig(12, 'ELLE ME DÉNONCE ?!', 'dénonce');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const c = sprite(s.cam, car(), 8, 540, 990, 4); pop(c, ww(i, 'voiture')); const e = sprite(s.cam, eye(), 5, 540, 850, 5);
    plate(s.cam, 'TA VOITURE', 13, '#140C1C', '#F2C94C', 540, 690, ww(i, 'voiture')); const tt = ww(i, 'travaille'); pop(e, tt);
    plate(s.cam, "TRAVAILLE POUR D'AUTRES", 6, '#F4F0E8', '#C8302E', 540, 1140, tt); punch(tt, 1.16); shake(tt, 14, .3); }
  endQ('TA VOITURE EST CONNECTÉE ?', 13);
})();
