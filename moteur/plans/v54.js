  // ======================= PLANS v54 : stockage local vs cloud =======================
  const sdCard = () => { const g = grid(20, 26); poly(g, [[0, 0], [14, 0], [20, 6], [20, 26], [0, 26]], 'S'); rect(g, 2, 12, 16, 12, 'R'); rect(g, 4, 14, 12, 3, 'W'); for (let k = 0; k < 5; k++) rect(g, 2 + k * 3, 1, 2, 5, 'Y'); return outline(g); };
  const cloud = () => { const g = grid(44, 26); disc(g, 12, 16, 10, 9, 'W'); disc(g, 24, 11, 12, 10, 'W'); disc(g, 34, 16, 9, 8, 'W'); rect(g, 10, 16, 26, 9, 'W'); rect(g, 6, 22, 34, 3, 'w'); return outline(g); };
  const fullPhone = () => { const g = grid(30, 56); rect(g, 0, 0, 30, 56, 'K'); rect(g, 2, 4, 26, 46, 'T'); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) rect(g, 4 + c * 8, 7 + r * 8, 6, 6, ['O', 'N', 'Y', 'V', 'R'][(r + c) % 5]); rect(g, 4, 46, 22, 3, 'R'); rect(g, 11, 1, 8, 2, 'G'); return outline(g, 'G'); };
  const photo = () => { const g = grid(16, 13); rect(g, 0, 0, 16, 13, 'W'); rect(g, 1, 1, 14, 11, 'T'); poly(g, [[1, 12], [6, 5], [10, 12]], 'N'); disc(g, 11, 4, 2, 2, 'Y'); return outline(g); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i), { mood: 1 }); const ph = sprite(s.cam, fullPhone(), 8, 790, 960, 6);
    const tp = ww(i, 'plein'); plate(s.cam, 'MÉMOIRE PLEINE', 9, '#F4F0E8', '#C8302E', 540, 690, tp); punch(tp, 1.14); shake(tp, 16, .3); for (let k = 0; k < 4; k++) tl.set(ph, { autoAlpha: k % 2 }, tp + .2 + k * .12); tl.set(ph, { autoAlpha: 1 }, tp + .7);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); const ph = sprite(s.cam, phone('T'), 8, 800, 960, 5);
    const tc = ww(i, 'carte'); const sd = sprite(s.cam, sdCard(), 7, 800, 700, 7); tl.set(sd, { autoAlpha: 0 }, 0); tl.set(sd, { autoAlpha: 1, y: 640 }, tc); for (let k = 0; k <= 5; k++) tl.set(sd, { y: 640 + k * 60 }, tc + k * .05); tl.set(sd, { autoAlpha: 0 }, tc + .35);
    plate(s.cam, '+ CARTE MÉMOIRE', 8, '#140C1C', '#F2C94C', 540, 1170, tc); punch(tc + .3, 1.12); sparks(s.cam, 800, 960, tc + .3, a1(i)); jump(v, ww(i, 'grave'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); sprite(s.cam, phone('T'), 8, 440, 1030, 4);
    const tp = ww(i, 'port'); const sd = sprite(s.cam, sdCard(), 9, 760, 1000, 6); tl.set(sd, { autoAlpha: 0 }, 0); tl.set(sd, { autoAlpha: 1, x: 1200 }, tp); for (let k = 0; k <= 5; k++) tl.set(sd, { x: 1200 - k * 88 }, tp + k * .04);
    plate(s.cam, 'PORT CARTE MÉMOIRE', 7, '#140C1C', '#F2C94C', 540, 1170, tp); punch(tp + .2, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const sd = sprite(s.cam, sdCard(), 14, 540, 980, 5);
    const tg = ww(i, 'gigas'); big(s.cam, '128 GO', 15, 'Y', 540, 690, a0(i) + .1); punch(a0(i) + .1, 1.12);
    const te = ww(i, 'quinze'); plate(s.cam, '15 €', 16, '#140C1C', '#5AA84A', 540, 1160, te); punch(te, 1.14); rainCoins(s.cam, te); sparks(s.cam, 540, 900, te, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); big(s.cam, '2021', 16, 'Y', 540, 680, ww(i, '2021'), ww(i, 'galaxy')); punch(ww(i, '2021'), 1.12);
    plate(s.cam, 'GALAXY S21', 11, '#F4F0E8', '#2A4AB0', 540, 680, ww(i, 'galaxy')); sprite(s.cam, phone('T'), 10, 540, 1000, 4); const tr = ww(i, 'retiré');
    const sd = sprite(s.cam, sdCard(), 8, 700, 1000, 6); tl.set(sd, { x: 1400, rotation: 90 }, tr + .05); speedLines(s.cam, tr, tr + .4); plate(s.cam, 'PORT RETIRÉ', 12, '#F4F0E8', '#C8302E', 540, 1170, tr); punch(tr, 1.14); shake(tr + .05, 14, .25); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); sprite(s.cam, phone('T'), 10, 540, 980, 4); const ta = ww(i, 'apple'); plate(s.cam, 'APPLE', 13, '#140C1C', '#F4F0E8', 540, 690, ta); punch(ta, 1.1);
    const tj = ww(i, 'jamais'); big(s.cam, 'JAMAIS !', 14, '#C8302E', 540, 1150, tj); punch(tj, 1.14); shake(tj, 12, .25); }
  { const r = angryPig(9, 'photos'); big(r.s.cam, 'MES PHOTOS ?!', 10, 'Y', 540, 1150, ww(9, 'photos')); }
  { const i = 10, s = plan(i, shop); trans(i, 'b'); const cl = sprite(s.cam, cloud(), 11, 540, 940, 5); tl.set(cl, { y: 400 }, a0(i)); for (let k = 0; k <= 5; k++) tl.set(cl, { y: 400 + k * 108 }, a0(i) + k * .05);
    plate(s.cam, 'LE CLOUD', 12, '#140C1C', '#7FD8E8', 540, 690, ww(i, 'cloud')); punch(ww(i, 'cloud'), 1.12);
    const tc = ww(i, 'cinq'); for (let k = 0; k < 5; k++) { const p = sprite(s.cam, photo(), 6, 330 + k * 105, 1000, 7); tl.set(p, { autoAlpha: 0 }, 0); tl.set(p, { autoAlpha: 1 }, tc + k * .06); }
    plate(s.cam, '5 GO GRATUITS', 9, '#F4F0E8', '#5AA84A', 540, 1170, tc); punch(tc, 1.1); }
  { const i = 11, s = plan(i, workshop); trans(i, 's'); sprite(s.cam, cloud(), 11, 540, 960, 4); const pl = sprite(s.cam, padlock(), 6, 540, 960, 6); const td = ww(i, 'deux');
    tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, scale: 1.6 }, td); tl.set(pl, { scale: 1 }, td + .08);
    plate(s.cam, '2,99 €', 15, '#C8302E', '#F4F0E8', 540, 700, td); rainCoins(s.cam, td + .1); punch(td, 1.16); flash(td + .02);
    big(s.cam, 'PAR MOIS !', 11, 'Y', 540, 1170, ww(i, 'mois')); punch(ww(i, 'mois'), 1.1); }
  cryPig(12, 'TOUS LES MOIS', 'mois');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'trois'); bigNums(s.cam, ['1 AN : 36 €', '2 ANS : 72 €', '3 ANS : 108 €'], 540, 960, ta - .3, .35, 9, 'W');
    const tc = ww(i, 'cent'); plate(s.cam, '+100 €', 16, '#F4F0E8', '#C8302E', 540, 690, tc); rainCoins(s.cam, tc); punch(tc, 1.16); shake(tc, 16, .3); }
  endQ('CARTE MÉMOIRE OU CLOUD ?', 13);
})();
