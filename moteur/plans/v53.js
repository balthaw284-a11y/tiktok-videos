  // ======================= PLANS v53 : pièces appairées =======================
  const crack = () => { const g = grid(30, 56); rect(g, 0, 0, 30, 56, 'K'); rect(g, 2, 4, 26, 46, 'T'); line(g, 15, 20, 4, 8, 'W'); line(g, 15, 20, 26, 10, 'W'); line(g, 15, 20, 6, 44, 'W'); line(g, 15, 20, 24, 40, 'W'); line(g, 15, 20, 15, 48, 'W'); line(g, 9, 32, 3, 30, 'W'); rect(g, 11, 1, 8, 2, 'G'); return outline(g, 'G'); };
  const screenP = () => { const g = grid(26, 46); rect(g, 0, 0, 26, 46, 'T'); rect(g, 0, 0, 26, 3, 't'); return outline(g); };
  const chip = () => { const g = grid(18, 18); rect(g, 3, 3, 12, 12, 'K'); for (let k = 0; k < 4; k++) { rect(g, 0, 4 + k * 3, 3, 1, 'h'); rect(g, 15, 4 + k * 3, 3, 1, 'h'); rect(g, 4 + k * 3, 0, 1, 3, 'h'); rect(g, 4 + k * 3, 15, 1, 3, 'h'); } rect(g, 6, 6, 6, 6, 'Y'); return g; };
  const face = () => { const g = grid(24, 24); rect(g, 0, 0, 6, 2, 'W'); rect(g, 0, 0, 2, 6, 'W'); rect(g, 18, 0, 6, 2, 'W'); rect(g, 22, 0, 2, 6, 'W'); rect(g, 0, 22, 6, 2, 'W'); rect(g, 0, 18, 2, 6, 'W'); rect(g, 18, 22, 6, 2, 'W'); rect(g, 22, 18, 2, 6, 'W'); rect(g, 8, 8, 2, 3, 'W'); rect(g, 14, 8, 2, 3, 'W'); line(g, 8, 16, 11, 18, 'W'); line(g, 12, 18, 15, 16, 'W'); return g; };
  const chain = (p, x0, x1, y, t) => { for (let k = 0; k < 6; k++) { const g = grid(10, 8); ring(g, 5, 4, 3, 'Y'); ring(g, 5, 4, 2, 'Y'); const c = sprite(p, outline(g), 9, x0 + (x1 - x0) * k / 5, y, 8); tl.set(c, { autoAlpha: 0 }, 0); tl.set(c, { autoAlpha: 1 }, t + k * .05); } };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i), { mood: 1 }); const ph = sprite(s.cam, crack(), 8, 790, 960, 6);
    const tc = ww(i, 'cassé'); big(s.cam, 'CASSÉ !', 14, '#C8302E', 540, 690, tc); punch(tc, 1.16); shake(tc, 18, .35); flash(tc);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); const ir = sprite(s.cam, iron(), 8, 800, 1000, 6); sprite(s.cam, crack(), 6, 800, 840, 5);
    const tr = ww(i, 'réparateur'); plate(s.cam, 'RÉPARATEUR DU COIN', 7, '#140C1C', '#F2C94C', 540, 690, tr); punch(tr, 1.1); sparks(s.cam, 800, 900, tr, a1(i)); jump(v, ww(i, 'grave'), 30);
    big(s.cam, 'FACILE !', 10, 'N', 540, 1170, ww(i, 'changer')); zoomSteps(s, a0(i), a1(i), 1, 1.1); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); sprite(s.cam, phone('K'), 10, 540, 1000, 4);
    const sc = sprite(s.cam, screenP(), 10, 540, 1000, 5); const tc = ww(i, 'changeait'); tl.set(sc, { autoAlpha: 0 }, 0); tl.set(sc, { autoAlpha: 1, x: 1300 }, tc); for (let k = 0; k <= 5; k++) tl.set(sc, { x: 1300 - k * 152 }, tc + k * .04);
    plate(s.cam, "N'IMPORTE QUEL RÉPARATEUR", 6, '#140C1C', '#F2C94C', 540, 1170, ww(i, "n'importe")); punch(ww(i, "n'importe"), 1.1); punch(tc + .2, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, phone('T'), 11, 540, 980, 5); const ck = sprite(s.cam, check(), 10, 540, 960, 6); const tr = ww(i, 'remarchait');
    tl.set(ck, { autoAlpha: 0 }, 0); tl.set(ck, { autoAlpha: 1, scale: 1.6 }, tr); tl.set(ck, { scale: 1 }, tr + .08); big(s.cam, 'ÇA MARCHE !', 11, 'N', 540, 690, tr); punch(tr, 1.12); sparks(s.cam, 540, 900, tr, a1(i), 'N'); }
  todayPig(6);
  { const i = 7, s = plan(i, shop); trans(i, 'b'); sprite(s.cam, screenP(), 8, 260, 960, 5); sprite(s.cam, phone('K'), 8, 820, 960, 5); const tl2 = ww(i, 'liées');
    chain(s.cam, 380, 700, 960, tl2); big(s.cam, 'LIÉES', 15, 'Y', 540, 690, tl2); punch(tl2, 1.12);
    const tn = ww(i, 'numéro'); const cp = sprite(s.cam, chip(), 8, 540, 1060, 7); tl.set(cp, { autoAlpha: 0 }, 0); tl.set(cp, { autoAlpha: 1, scale: 1.6 }, tn); tl.set(cp, { scale: 1 }, tn + .08);
    plate(s.cam, 'NUMÉRO DE SÉRIE', 8, '#140C1C', '#F2C94C', 540, 1165, tn); punch(tn, 1.1); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const pl = sprite(s.cam, padlock(), 12, 540, 980, 5); const ta = ww(i, "l'appairage");
    tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, scale: 1.5 }, ta); tl.set(pl, { scale: 1 }, ta + .08); big(s.cam, 'APPAIRAGE', 13, 'Y', 540, 690, ta); punch(ta, 1.16); shake(ta, 14, .3); sparks(s.cam, 540, 900, ta, a1(i)); }
  { const r = angryPig(9); big(r.s.cam, "L'APPAIRAGE ?!", 9, 'Y', 540, 1150, a0(9) + .1); }
  { const i = 10, s = plan(i, shop); trans(i, 's'); big(s.cam, '2021', 16, 'Y', 540, 680, ww(i, '2021'), ww(i, 'iphone')); punch(ww(i, '2021'), 1.12);
    plate(s.cam, 'IPHONE 13', 12, '#F4F0E8', '#3A3A4A', 540, 680, ww(i, 'iphone') + .05); sprite(s.cam, phone('K'), 10, 540, 1000, 4); const fc = sprite(s.cam, face(), 9, 540, 980, 6);
    const tb = ww(i, 'bloquer'); tl.set(fc, { autoAlpha: 0 }, tb); const pl = sprite(s.cam, padlock(), 8, 540, 980, 7); tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, scale: 1.6 }, tb); tl.set(pl, { scale: 1 }, tb + .08);
    plate(s.cam, 'FACE ID BLOQUÉ', 9, '#F4F0E8', '#C8302E', 540, 1165, tb); punch(tb, 1.15); shake(tb + .05, 16, .3); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); sprite(s.cam, phone('T'), 10, 540, 980, 4); const tc = ww(i, 'corrigé'); const ck = sprite(s.cam, check(), 9, 540, 960, 6);
    tl.set(ck, { autoAlpha: 0 }, 0); tl.set(ck, { autoAlpha: 1, scale: 1.6 }, tc); tl.set(ck, { scale: 1 }, tc + .08); plate(s.cam, 'CORRIGÉ', 13, '#F4F0E8', '#5AA84A', 540, 690, tc); punch(tc, 1.1);
    const tco = ww(i, 'colère'); for (let k = 0; k < 6; k++) { const pf = sprite(s.cam, puff(), 7, 180 + k * 145, 1100, 8); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1, y: 1100 }, tco + k * .06); tl.set(pf, { y: 1040 }, tco + k * .06 + .12); tl.set(pf, { autoAlpha: 0 }, tco + k * .06 + .3); }
    plate(s.cam, 'COLÈRE DES RÉPARATEURS', 6, '#F4F0E8', '#C8302E', 540, 1165, tco); punch(tco, 1.12); shake(tco, 10, .3); }
  cryPig(12, 'QUI RÉPARE ?', 'répare');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'OREGON', 13, '#F4F0E8', '#2E8A3A', 540, 680, ww(i, "l'oregon"), ww(i, 'interdit')); punch(ww(i, "l'oregon"), 1.1);
    const gv = sprite(s.cam, gavel(), 11, 540, 990, 5); const ti = ww(i, 'interdit'); for (let k = 0; k < 3; k++) { tl.set(gv, { rotation: -25, y: 960 }, ti + k * .3); tl.set(gv, { rotation: 0, y: 990 }, ti + k * .3 + .12); shake(ti + k * .3 + .12, 12, .12); }
    big(s.cam, 'INTERDIT !', 13, '#C8302E', 540, 690, ti); punch(ti, 1.14); plate(s.cam, 'DEPUIS 2025', 10, '#140C1C', '#F2C94C', 540, 1165, ww(i, '2025')); punch(ww(i, '2025'), 1.1); }
  endQ('TU RÉPARES OU TU RACHÈTES ?', 13);
})();
