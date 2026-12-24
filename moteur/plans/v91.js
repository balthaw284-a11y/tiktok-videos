
  // ======================= PLANS v91 : la voiture qui raconte =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const auto = () => { const g = grid(40, 20); rect(g, 8, 2, 22, 7, '#C8302E'); rect(g, 11, 3, 7, 5, '#8ACAEA'); rect(g, 20, 3, 7, 5, '#8ACAEA'); rect(g, 1, 9, 38, 7, '#C8302E'); rect(g, 35, 10, 3, 2, 'Y'); rect(g, 5, 14, 7, 6, 'K'); rect(g, 28, 14, 7, 6, 'K'); rect(g, 7, 16, 3, 2, 'G'); rect(g, 30, 16, 3, 2, 'G'); return outline(g, 'K'); };
  const pin = () => { const g = grid(16, 22); rect(g, 2, 1, 12, 11, '#C8302E'); rect(g, 4, 12, 8, 3, '#C8302E'); rect(g, 6, 15, 4, 3, '#C8302E'); rect(g, 7, 18, 2, 3, '#C8302E'); rect(g, 6, 4, 4, 4, 'W'); return outline(g, 'K'); };
  const assur = () => { const g = grid(24, 30); rect(g, 0, 0, 24, 30, 'W'); rect(g, 3, 3, 18, 3, '#2A4AB0'); for (let y = 9; y < 22; y += 3) rect(g, 3, y, 16, 1, 'G'); rect(g, 13, 23, 8, 4, '#C8302E'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tv = ww(i, 'voiture'); const a = sprite(s.cam, auto(), 5, 790, 980, 6); pop(a, tv);
    plate(s.cam, 'MA VOITURE', 14, '#140C1C', '#F2C94C', 540, 690, tv); punch(tv, 1.12); jump(v, ww(i, 'conduire'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tg = ww(i, 'garde');
    plate(s.cam, 'ELLE GARDE TOUT', 10, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(k, tg); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tv = ww(i, 'voiture'); const a = sprite(s.cam, auto(), 7, 540, 950, 5); pop(a, ww(i, 'petit')); plate(s.cam, 'TA VOITURE', 11, '#F4F0E8', '#2A4AB0', 540, 1140, tv); punch(tv, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, auto(), 7, 540, 950, 5); const tr = ww(i, 'racontait'), tp = ww(i, 'personne');
    plate(s.cam, 'NE RACONTAIT', 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tr, 1.1);
    plate(s.cam, 'RIEN', 16, '#140C1C', '#5AA84A', 540, 1140, tp); punch(tp, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tf = ww(i, 'ftc'), tp = ww(i, 'position'), tm = ww(i, 'millions'), t3 = ww(i, 'trois');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tf, 1.1);
    const a = sprite(s.cam, auto(), 7, 540, 980, 5); pop(a, a0(i) + .05); const p = sprite(s.cam, pin(), 6, 540, 850, 6); pop(p, tp);
    plate(s.cam, 'TA POSITION', 13, '#140C1C', '#F2C94C', 540, 1140, tp, t3); punch(tp, 1.12);
    plate(s.cam, 'TOUTES LES 3 S', 11, '#F4F0E8', '#C8302E', 540, 1140, t3); punch(t3, 1.18); shake(t3, 14, .3); flash(t3);
    for (let k = 0; k < 4; k++) { tl.set(p, { y: 850 - 20 }, t3 + .2 + k * .4); tl.set(p, { y: 850 }, t3 + .4 + k * .4); } }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tf = ww(i, 'freinages'), te = ww(i, 'excès');
    const a = sprite(s.cam, auto(), 7, 540, 960, 5); pop(a, a0(i) + .05);
    plate(s.cam, 'TES FREINAGES', 12, '#140C1C', '#F4F0E8', 540, 690, tf); punch(tf, 1.1); shake(tf, 10, .2);
    plate(s.cam, 'TES EXCÈS DE VITESSE', 7, '#F4F0E8', '#C8302E', 540, 1140, te); punch(te, 1.16); flash(te); sparks(s.cam, 540, 960, te, a1(i)); }
  { const r = angryPig(9, 'quoi'); big(r.s.cam, 'POUR QUOI ?!', 10, 'Y', 540, 1135, ww(9, 'quoi')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tv = ww(i, 'vendait'), tc = ww(i, 'courtiers'), ta = ww(i, 'assureurs');
    plate(s.cam, 'GM VENDAIT', 14, '#F4F0E8', '#C8302E', 540, 690, tv); punch(tv, 1.12); const cg = sprite(s.cam, coinG(), 8, 540, 950, 5); pop(cg, a0(i) + .05); rainCoins(s.cam, tv);
    plate(s.cam, 'À DES COURTIERS', 10, '#140C1C', '#F4F0E8', 540, 1140, tc, ta); punch(tc, 1.1);
    const d = sprite(s.cam, assur(), 7, 540, 940, 6); pop(d, ta); tl.set(cg, { autoAlpha: 0 }, ta);
    plate(s.cam, 'AUX ASSUREURS', 11, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.18); shake(ta, 14, .3); flash(ta); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tj = ww(i, 'janvier'), ti = ww(i, 'interdit'), t5 = ww(i, 'cinq');
    big(s.cam, 'JANVIER 2026', 12, 'Y', 540, 680, a0(i) + .05); punch(tj, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, ti + .1); tl.set(gv, { rotation: 0 }, ti + .25);
    plate(s.cam, 'VENTE INTERDITE', 10, '#F4F0E8', '#C8302E', 540, 1140, ti, t5); punch(ti, 1.14); flash(ti);
    plate(s.cam, 'PENDANT 5 ANS', 11, '#140C1C', '#F2C94C', 540, 1140, t5); punch(t5, 1.14); }
  cryPig(12, 'DÉNONCÉ ?!', 'dénonçait');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const ta = ww(i, 'assureur'), tb = ww(i, 'banquette'); const a = sprite(s.cam, auto(), 8, 540, 960, 5); pop(a, a0(i) + .05);
    const d = sprite(s.cam, assur(), 5, 600, 860, 6); pop(d, ta);
    plate(s.cam, 'TON ASSUREUR', 12, '#140C1C', '#F2C94C', 540, 1140, ta, tb); punch(ta, 1.1);
    plate(s.cam, 'BANQUETTE ARRIÈRE', 9, '#F4F0E8', '#C8302E', 540, 1140, tb); punch(tb, 1.18); shake(tb, 14, .3); flash(tb); }
  endQ('TA VOITURE EST CONNECTÉE ?', 13);
})();
