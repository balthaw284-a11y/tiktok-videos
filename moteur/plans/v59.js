  // ======================= PLANS v59 : fin de Windows 10 =======================
  const desk = (scr = 'T') => { const g = grid(70, 48); rect(g, 2, 0, 46, 32, 'K'); rect(g, 5, 3, 40, 26, scr); rect(g, 20, 32, 10, 6, 'G'); rect(g, 12, 38, 26, 3, 'G'); rect(g, 52, 4, 16, 40, 'h'); rect(g, 54, 8, 12, 3, 'G'); rect(g, 54, 14, 12, 3, 'G'); disc(g, 60, 36, 2, 2, 'N'); return outline(g); };
  const winLogo = (c = 'T') => { const g = grid(20, 20); rect(g, 0, 0, 9, 9, c); rect(g, 11, 0, 9, 9, c); rect(g, 0, 11, 9, 9, c); rect(g, 11, 11, 9, 9, c); return g; };
  const shield = (c = 'N') => { const g = grid(24, 28); poly(g, [[0, 2], [12, 0], [24, 2], [22, 18], [12, 28], [2, 18]], c); line(g, 6, 14, 10, 18, 'W'); line(g, 10, 18, 18, 8, 'W'); return outline(g); };
  const usFlag = () => { const g = grid(42, 28); for (let k = 0; k < 7; k++) rect(g, 0, k * 4, 42, 2, 'R'); for (let k = 0; k < 7; k++) rect(g, 0, k * 4 + 2, 42, 2, 'W'); rect(g, 0, 0, 18, 14, '#2A4AB0'); return outline(g, 'W'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const d = sprite(s.cam, desk(), 7, 790, 980, 6); sprite(s.cam, winLogo('W'), 4, 750, 950, 7);
    plate(s.cam, 'PARFAIT !', 12, '#140C1C', '#5AA84A', 540, 690, ww(i, 'parfaitement')); punch(ww(i, 'parfaitement'), 1.12); sparks(s.cam, 790, 940, ww(i, 'parfaitement'), a1(i), 'N'); jump(v, ww(i, 'marche'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, desk(), 7, 800, 980, 5); const td = ww(i, 'dix');
    bigNums(s.cam, ['1 AN', '5 ANS', '10 ANS !'], 540, 690, td, .2, 12, 'Y'); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ww(i, 'windows')); plate(s.cam, 'WINDOWS XP', 11, '#F4F0E8', '#2A4AB0', 540, 680, ww(i, 'windows'));
    sprite(s.cam, desk('t'), 10, 540, 1010, 4); const tm = ww(i, 'mises'); const sh = sprite(s.cam, shield(), 7, 520, 980, 6); tl.set(sh, { autoAlpha: 0 }, 0); tl.set(sh, { autoAlpha: 1, scale: 1.6 }, tm); tl.set(sh, { scale: 1 }, tm + .08);
    plate(s.cam, 'MISES À JOUR', 10, '#140C1C', '#5AA84A', 540, 1170, tm); punch(tm, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, shield(), 12, 540, 980, 5); const td = ww(i, 'douze');
    bigNums(s.cam, ['2001', '2007', '2014'], 540, 690, a0(i) + .05, .3, 14, 'Y'); plate(s.cam, '+ DE 12 ANS', 12, '#140C1C', '#F2C94C', 540, 1170, td); punch(td, 1.14); sparks(s.cam, 540, 960, td, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, '14 OCTOBRE 2025', 9, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1, ww(i, 'windows')); punch(a0(i) + .1, 1.1);
    const d = sprite(s.cam, desk('T'), 10, 540, 1000, 4); const lg = sprite(s.cam, winLogo('W'), 6, 500, 960, 6); const tp = ww(i, 'perdu');
    tl.set(lg, { autoAlpha: 0 }, tp); plate(s.cam, 'WINDOWS 10', 11, '#F4F0E8', '#2A4AB0', 540, 690, ww(i, 'windows')); plate(s.cam, 'FIN DU SUPPORT', 9, '#F4F0E8', '#C8302E', 540, 1170, tp); punch(tp, 1.16); shake(tp, 16, .3); flash(tp); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); plate(s.cam, 'WINDOWS 11', 12, '#F4F0E8', '#2A4AB0', 540, 690, ww(i, 'windows')); const d = sprite(s.cam, desk('T'), 9, 540, 1000, 4);
    const tr = ww(i, 'refuse'); const pl = sprite(s.cam, padlock(), 7, 500, 960, 7); tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, scale: 1.6 }, tr); tl.set(pl, { scale: 1 }, tr + .08); punch(tr, 1.14); shake(tr, 12, .25);
    plate(s.cam, "REFUSÉ : PC D'AVANT 2018", 6, '#F4F0E8', '#C8302E', 540, 1170, ww(i, '2018')); }
  { const r = angryPig(9, 'marche'); big(r.s.cam, 'IL MARCHE !', 12, 'Y', 540, 1150, ww(9, 'marche')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const fl = sprite(s.cam, usFlag(), 9, 330, 960, 4); tl.set(fl, { autoAlpha: 0 }, 0); tl.set(fl, { autoAlpha: 1, scale: 1.4 }, a0(i) + .1); tl.set(fl, { scale: 1 }, a0(i) + .2);
    const sh = sprite(s.cam, shield(), 9, 790, 960, 5); plate(s.cam, '+1 AN DE SÉCURITÉ', 7, '#140C1C', '#F2C94C', 540, 690, ww(i, 'année')); punch(ww(i, 'année'), 1.1);
    const tt = ww(i, 'trente'); plate(s.cam, '30 DOLLARS', 13, '#F4F0E8', '#C8302E', 540, 1170, tt); rainCoins(s.cam, tt); punch(tt, 1.16); shake(tt, 14, .3); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const fl = sprite(s.cam, euFlag(), 9, 540, 960, 4); const tg = ww(i, 'gratuite'); plate(s.cam, 'GRATUIT', 13, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); sparks(s.cam, 540, 960, tg, ww(i, 'seulement'), 'N');
    const ts = ww(i, 'seulement'); plate(s.cam, 'SEULEMENT 1 AN', 10, '#F4F0E8', '#C8302E', 540, 1170, ts); punch(ts, 1.14); timer(s.cam, 860, 780, ts, 3, .3); }
  cryPig(12, 'IL MARCHE !', 'marche');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tb = sprite(s.cam, trash(), 12, 540, 1000, 4); const td = ww(i, 'deux');
    for (let k = 0; k < 6; k++) { const d = sprite(s.cam, desk(), 3, 300 + k * 96, 600, 6); tl.set(d, { autoAlpha: 0 }, 0); const t = td + k * .12; tl.set(d, { autoAlpha: 1, y: 640 }, t); for (let q = 1; q <= 5; q++) tl.set(d, { y: 640 + q * 60, x: 300 + k * 96 + (540 - 300 - k * 96) * q / 5 }, t + q * .04); tl.set(d, { autoAlpha: 0 }, t + .26); }
    big(s.cam, 'SELON UNE ÉTUDE', 9, 'N', 540, 690, a0(i) + .1, td); plate(s.cam, '240 MILLIONS DE PC', 7, '#F4F0E8', '#C8302E', 540, 690, td); punch(td, 1.14); const tp = ww(i, 'poubelle'); big(s.cam, 'À LA POUBELLE', 10, 'Y', 540, 1170, tp); punch(tp, 1.14); shake(tp, 16, .3); }
  endQ('TU PASSES À WINDOWS 11 ?', 13);
})();
