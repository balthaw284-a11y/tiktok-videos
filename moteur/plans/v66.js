  // ======================= PLANS v66 : le conseiller est un robot =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const robot = () => { const g = grid(30, 32); rect(g, 14, 0, 2, 5, 'G'); disc(g, 15, 1, 2, 2, 'R'); rect(g, 3, 5, 24, 18, 'G'); rect(g, 7, 10, 5, 5, '#3B8BEB'); rect(g, 18, 10, 5, 5, '#3B8BEB'); rect(g, 9, 18, 12, 2, 'K'); rect(g, 0, 11, 3, 6, 'G'); rect(g, 27, 11, 3, 6, 'G'); rect(g, 8, 24, 14, 8, 'G'); return outline(g); };
  const human = () => { const g = grid(30, 32); disc(g, 15, 12, 10, 11, '#F2C9A0'); rect(g, 5, 2, 20, 6, 'D'); disc(g, 11, 12, 1, 2, 'K'); disc(g, 19, 12, 1, 2, 'K'); rect(g, 11, 18, 8, 2, 'R'); ring(g, 15, 12, 12, 'K'); rect(g, 2, 10, 3, 7, 'K'); rect(g, 25, 10, 3, 7, 'K'); rect(g, 6, 24, 18, 8, '#2A4AB0'); return outline(g); };
  const handset = () => { const g = grid(36, 26); rect(g, 2, 12, 32, 14, 'R'); poly(g, [[0, 6], [36, 6], [32, 12], [4, 12]], 'R'); rect(g, 13, 15, 10, 8, 'W'); disc(g, 18, 19, 3, 3, 'K'); rect(g, 0, 2, 8, 6, 'K'); rect(g, 28, 2, 8, 6, 'K'); rect(g, 6, 2, 24, 3, 'K'); return outline(g); };
  const plane = () => { const g = grid(40, 20); rect(g, 4, 8, 32, 5, 'W'); poly(g, [[36, 8], [40, 10], [36, 13]], 'W'); poly(g, [[16, 8], [24, 8], [14, 0], [10, 0]], 'R'); poly(g, [[16, 13], [24, 13], [14, 20], [10, 20]], 'R'); rect(g, 2, 3, 4, 6, 'R'); return outline(g); };
  const down = () => { const g = grid(50, 36); rect(g, 0, 0, 2, 36, 'W'); rect(g, 0, 34, 50, 2, 'W'); const h = [27, 22, 17, 12, 8, 4]; h.forEach((v, k) => rect(g, 5 + k * 7, 33 - v, 5, v, k > 2 ? 'R' : 'N')); return g; };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const h = sprite(s.cam, handset(), 7, 790, 980, 6); pop(h, a0(i) + .1); for (let k = 0; k < 8; k++) tl.set(h, { rotation: k % 2 ? -8 : 8 }, a0(i) + .3 + k * .1);
    const ts = ww(i, 'service'); plate(s.cam, 'SERVICE CLIENT', 9, '#140C1C', '#F2C94C', 540, 690, ts); punch(ts, 1.12); jump(v, ts, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); const hu = sprite(s.cam, human(), 8, 800, 960, 5); const th = ww(i, 'humain'); pop(hu, th);
    plate(s.cam, 'UN HUMAIN !', 12, '#140C1C', '#5AA84A', 540, 690, th); punch(th, 1.12); sparks(s.cam, 800, 940, th, a1(i)); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tc = ww(i, 'conseiller'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, tc); const hu = sprite(s.cam, human(), 10, 540, 980, 5); pop(hu, tc);
    plate(s.cam, 'UN CONSEILLER', 10, '#F4F0E8', '#2A4AB0', 540, 690, tc); punch(tc, 1.1); const td = ww(i, 'décrochait'); const h = sprite(s.cam, handset(), 5, 760, 1060, 7); pop(h, td); plate(s.cam, 'IL DÉCROCHE', 10, '#140C1C', '#F2C94C', 540, 1140, td); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, human(), 10, 540, 980, 5); const tr = ww(i, 'réglait');
    const c = sprite(s.cam, check(), 8, 760, 1000, 7); pop(c, tr); plate(s.cam, 'PROBLÈME RÉGLÉ', 9, '#140C1C', '#5AA84A', 540, 690, tr); punch(tr, 1.12); sparks(s.cam, 540, 960, tr, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t4 = ww(i, '2024'); big(s.cam, '2024', 16, 'Y', 540, 680, t4, ww(i, 'klarna')); punch(t4, 1.12);
    const tk = ww(i, 'klarna'); plate(s.cam, 'KLARNA', 14, '#140C1C', '#F5A3C7', 540, 690, tk); punch(tk, 1.1); const rb = sprite(s.cam, robot(), 9, 540, 960, 5); pop(rb, ww(i, 'robot'));
    const t7 = ww(i, '700'); for (let k = 0; k < 10; k++) { const h = sprite(s.cam, human(), 2, 200 + (k % 5) * 170, k < 5 ? 830 : 1060, 6); pop(h, t7 + k * .05); }
    plate(s.cam, '700 CONSEILLERS', 9, '#F4F0E8', '#C8302E', 540, 1140, t7); punch(t7, 1.16); shake(t7, 14, .3); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const ta = ww(i, "d'air"); const pl = sprite(s.cam, plane(), 8, 540, 930, 4); pop(pl, ta); plate(s.cam, 'AIR CANADA', 11, '#F4F0E8', '#C8302E', 540, 690, ta); punch(ta, 1.1);
    const rb = sprite(s.cam, robot(), 6, 800, 1020, 6); pop(rb, ww(i, 'robot')); const ti = ww(i, 'invente'); plate(s.cam, 'REMBOURSEMENT INVENTÉ', 6, '#140C1C', '#F2C94C', 540, 1140, ti, ww(i, 'condamnée')); punch(ti, 1.1); tl.set(rb, { rotation: 15 }, ti); tl.set(rb, { rotation: -15 }, ti + .2); tl.set(rb, { rotation: 0 }, ti + .4);
    const tc = ww(i, 'condamnée'); const gv = sprite(s.cam, gavel(), 8, 280, 1000, 7); pop(gv, tc); plate(s.cam, 'CONDAMNÉE À PAYER', 7, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tc, 1.16); shake(tc, 16, .3); flash(tc); rainCoins(s.cam, ww(i, 'payer')); }
  { const r = angryPig(9, 'raconte'); big(r.s.cam, "N'IMPORTE QUOI ?!", 8, 'Y', 540, 1150, ww(9, 'raconte')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t5 = ww(i, '2025'); big(s.cam, '2025', 16, 'Y', 540, 680, t5, ww(i, 'klarna')); punch(t5, 1.12);
    plate(s.cam, 'KLARNA', 14, '#140C1C', '#F5A3C7', 540, 690, ww(i, 'klarna')); const rb = sprite(s.cam, robot(), 8, 340, 980, 5); const th = ww(i, 'humain'); const hu = sprite(s.cam, human(), 8, 740, 980, 5); pop(hu, th);
    plate(s.cam, 'RETOUR DES HUMAINS', 7, '#140C1C', '#5AA84A', 540, 1140, th); punch(th, 1.14); sparks(s.cam, 740, 960, th, a1(i)); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const tp = ww(i, 'patron'); plate(s.cam, 'LE PATRON', 13, '#F4F0E8', '#2A4AB0', 540, 690, tp); punch(tp, 1.1);
    const tq = ww(i, 'qualité'); const c = sprite(s.cam, down(), 10, 540, 980, 5); pop(c, tq); plate(s.cam, 'QUALITÉ EN BAISSE', 7, '#F4F0E8', '#C8302E', 540, 1140, ww(i, 'baissé')); punch(ww(i, 'baissé'), 1.16); shake(ww(i, 'baissé'), 14, .3); }
  cryPig(12, 'POUR ÉCONOMISER', 'économisent');
  winkPlan(13);
  { const i = 14, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const hu = sprite(s.cam, human(), 10, 540, 980, 4); const td = ww(i, 'disparu');
    plate(s.cam, "L'HUMAIN", 13, '#140C1C', '#F4F0E8', 540, 690, ww(i, "l'humain")); plate(s.cam, 'PAS DISPARU', 12, '#140C1C', '#5AA84A', 540, 690, td); punch(td, 1.1);
    const to = ww(i, 'option'); plate(s.cam, 'DEVENU UNE OPTION', 7, '#F4F0E8', '#C8302E', 540, 1140, to); punch(to, 1.16); shake(to, 14, .3); rainCoins(s.cam, to); }
  endQ('TU PRÉFÈRES UN HUMAIN ?', 13);
})();
