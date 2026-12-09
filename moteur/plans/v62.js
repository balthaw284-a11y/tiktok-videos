  // ======================= PLANS v62 : prix dynamiques =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poster = () => { const g = grid(36, 48); rect(g, 0, 0, 36, 48, 'W'); rect(g, 3, 3, 30, 20, '#9B6BFF'); disc(g, 18, 13, 7, 7, 'Y'); rect(g, 5, 27, 26, 4, 'K'); rect(g, 8, 35, 20, 8, 'R'); return outline(g); };
  const chart = () => { const g = grid(50, 36); rect(g, 0, 0, 2, 36, 'W'); rect(g, 0, 34, 50, 2, 'W'); const h = [4, 6, 9, 13, 19, 27]; h.forEach((v, k) => rect(g, 5 + k * 7, 33 - v, 5, v, k > 3 ? 'R' : 'N')); return g; };
  const plane = () => { const g = grid(40, 20); rect(g, 4, 8, 32, 5, 'W'); poly(g, [[36, 8], [40, 10], [36, 13]], 'W'); poly(g, [[16, 8], [24, 8], [14, 0], [10, 0]], 'T'); poly(g, [[16, 13], [24, 13], [14, 20], [10, 20]], 'T'); rect(g, 2, 3, 4, 6, 'T'); return outline(g); };
  const car = () => { const g = grid(40, 22); rect(g, 2, 9, 36, 8, 'K'); poly(g, [[9, 9], [13, 2], [27, 2], [31, 9]], 'K'); rect(g, 14, 4, 5, 5, 'T'); rect(g, 21, 4, 5, 5, 'T'); disc(g, 10, 17, 4, 4, 'G'); disc(g, 30, 17, 4, 4, 'G'); return outline(g, 'W'); };
  const loupe = () => { const g = grid(30, 30); ring(g, 11, 11, 10, 'W'); disc(g, 11, 11, 7, 7, 'T'); line(g, 18, 18, 28, 28, 'D'); line(g, 19, 18, 29, 28, 'D'); return outline(g); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const tk = sprite(s.cam, ticket(), 8, 790, 960, 6); pop(tk, ww(i, 'billet'));
    const tc = ww(i, 'concert'); plate(s.cam, 'CONCERT !', 13, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.12); sparks(s.cam, 790, 940, tc, a1(i)); jump(v, tc, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, ticket(), 9, 800, 960, 5);
    const tp = ww(i, 'prix'); plate(s.cam, 'PRIX FIXE', 13, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); sparks(s.cam, 800, 940, ww(i, 'comme'), a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); const p = sprite(s.cam, poster(), 9, 540, 980, 5); pop(p, ww(i, 'prix'));
    const ta = ww(i, "l'affiche"); plate(s.cam, 'PRIX AFFICHÉ', 11, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tm = ww(i, 'même');
    for (let k = 0; k < 4; k++) { const p = sprite(s.cam, pig(), 3, 280 + k * 175, 1000, 6); pop(p, tm + k * .12); }
    plate(s.cam, 'MÊME PRIX POUR TOUS', 7, '#F4F0E8', '#5AA84A', 540, 690, tm); punch(tm, 1.12); const tf = ww(i, 'file'); plate(s.cam, "FILE D'ATTENTE", 9, '#140C1C', '#F2C94C', 540, 1140, tf); punch(tf, 1.08); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const c = sprite(s.cam, chart(), 11, 540, 990, 5); const tm = ww(i, 'monte');
    plate(s.cam, 'PRIX DYNAMIQUE', 9, '#F4F0E8', '#C8302E', 540, 690, a0(i) + .1); for (let q = 0; q < 4; q++) tl.set(c, { y: 990 - q * 12 }, tm + q * .08); punch(tm, 1.12); shake(tm, 10, .2);
    const td = ww(i, 'demande'); plate(s.cam, 'SELON LA DEMANDE', 8, '#140C1C', '#F2C94C', 540, 1140, td); punch(td, 1.1); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const t4 = ww(i, '2024'); big(s.cam, '2024', 16, 'Y', 540, 680, t4, ww(i, 'oasis')); punch(t4, 1.12);
    const to = ww(i, 'oasis'); plate(s.cam, 'OASIS', 14, '#F4F0E8', '#2A4AB0', 540, 690, to); punch(to, 1.1); const tk = sprite(s.cam, ticket(), 10, 540, 960, 5); pop(tk, ww(i, 'billets'));
    const t1 = ww(i, '150'); plate(s.cam, '150 LIVRES', 12, '#140C1C', '#5AA84A', 540, 1140, t1, ww(i, '355')); punch(t1, 1.1);
    const t3 = ww(i, '355'); plate(s.cam, '355 LIVRES', 13, '#F4F0E8', '#C8302E', 540, 1140, t3); rainCoins(s.cam, t3); punch(t3, 1.18); shake(t3, 16, .3); flash(t3); tl.set(tk, { scale: 1.3 }, t3); }
  { const r = angryPig(9, 'attendais'); big(r.s.cam, 'DANS LA FILE ?!', 9, 'Y', 540, 1150, ww(9, 'attendais')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tr = ww(i, 'royaume'); plate(s.cam, 'ROYAUME-UNI', 10, '#F4F0E8', '#2A4AB0', 540, 690, tr); punch(tr, 1.1);
    const lp = sprite(s.cam, loupe(), 10, 420, 980, 5); pop(lp, ww(i, 'enquête')); const gv = sprite(s.cam, gavel(), 8, 720, 980, 6); pop(gv, ww(i, 'ouverte'));
    const te = ww(i, 'enquête'); plate(s.cam, 'ENQUÊTE OUVERTE', 9, '#140C1C', '#F2C94C', 540, 1140, te); punch(te, 1.12); shake(ww(i, 'ouverte'), 12, .25); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const ta = ww(i, "d'avion"); const pl = sprite(s.cam, plane(), 8, 300, 900, 5); pop(pl, ta); plate(s.cam, 'AVION', 9, '#140C1C', '#F4F0E8', 300, 1020, ta);
    const tv = ww(i, 'vtc'); const cr = sprite(s.cam, car(), 8, 780, 900, 5); pop(cr, tv); plate(s.cam, 'VTC', 9, '#140C1C', '#F4F0E8', 780, 1020, tv);
    const tp = ww(i, 'pareil'); plate(s.cam, 'PAREIL', 13, '#F4F0E8', '#C8302E', 540, 690, tp); punch(tp, 1.12); plate(s.cam, 'DEPUIS DES ANNÉES', 7, '#140C1C', '#F2C94C', 540, 1140, ww(i, 'depuis')); }
  cryPig(12, 'PLUS JE PAIE', 'paie');
  winkPlan(13);
  { const i = 14, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); sprite(s.cam, ticket(), 10, 540, 970, 4); const tb = ww(i, 'billet');
    plate(s.cam, 'LE PRIX DU BILLET', 8, '#140C1C', '#F4F0E8', 540, 690, tb); punch(tb, 1.1); big(s.cam, 'X', 30, 'R', 540, 690, ww(i, "c'est"));
    const ti = ww(i, 'impatience'); plate(s.cam, 'TON IMPATIENCE', 9, '#F4F0E8', '#C8302E', 540, 1140, ti); rainCoins(s.cam, ti); punch(ti, 1.16); shake(ti, 14, .3); }
  endQ('DÉJÀ VU LE PRIX MONTER ?', 13);
})();
