  // ======================= PLANS v75 : les cookies =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const cookie = () => { const g = grid(24, 24); disc(g, 12, 12, 11, 11, '#C98A3C'); disc(g, 12, 12, 9, 9, '#D9A25A'); [[7, 8], [15, 6], [16, 14], [9, 16], [12, 11]].forEach(([x, y]) => rect(g, x, y, 2, 2, '#4A2A14')); return outline(g); };
  const banner = (big = 1) => { const g = grid(56, 30); rect(g, 0, 0, 56, 30, 'W'); rect(g, 4, 4, 48, 2, 'G'); rect(g, 4, 8, 36, 2, 'G'); rect(g, 4, 15, big ? 32 : 22, 11, '#5AA84A'); rect(g, 8, 19, big ? 24 : 14, 3, 'W'); rect(g, big ? 42 : 30, 22, big ? 10 : 22, 4, big ? '#D8D8D8' : '#C8302E'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const l = sprite(s.cam, laptop(1), 6, 790, 1000, 6); pop(l, a0(i) + .1);
    const ts = ww(i, 'site'); plate(s.cam, 'UN SITE INTERNET', 11, '#140C1C', '#F2C94C', 540, 690, ts); punch(ts, 1.12); jump(v, ww(i, 'internet'), 30); sparks(s.cam, 790, 980, ww(i, 'internet'), a1(i));
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tt = ww(i, 'tranquille');
    plate(s.cam, 'JE LIS TRANQUILLE', 10, '#140C1C', '#5AA84A', 540, 690, tt); punch(tt, 1.12); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tp = ww(i, 'page'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, tp);
    const l = sprite(s.cam, laptop(1), 7, 540, 980, 5); pop(l, ww(i, 'mon')); plate(s.cam, "UNE PAGE S'OUVRAIT", 9, '#F4F0E8', '#2A4AB0', 540, 690, tp); punch(tp, 1.1); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, laptop(1), 7, 540, 980, 5); const tl2 = ww(i, 'lisais');
    plate(s.cam, 'TU LISAIS', 13, '#140C1C', '#F4F0E8', 540, 690, tl2); punch(tl2, 1.1);
    const tp = ww(i, 'point'); plate(s.cam, 'POINT', 14, '#140C1C', '#5AA84A', 540, 1140, tp); punch(tp, 1.16); const k = sprite(s.cam, check(), 7, 820, 900, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tb = ww(i, 'bandeau'); plate(s.cam, 'UN BANDEAU', 13, '#140C1C', '#F2C94C', 540, 690, tb); punch(tb, 1.1);
    const b = sprite(s.cam, banner(1), 7, 540, 940, 5); pop(b, tb); const tc = ww(i, 'cookies');
    plate(s.cam, 'COOKIES', 14, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tc, 1.14); shake(tc, 12, .25);
    for (let k = 0; k < 2; k++) { const c = sprite(s.cam, cookie(), 5, k ? 910 : 170, 940, 7); pop(c, tc + k * .12); } }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const ta = ww(i, 'tout'); plate(s.cam, 'TOUT ACCEPTER', 12, '#140C1C', '#5AA84A', 540, 690, ta); punch(ta, 1.12);
    const b = sprite(s.cam, banner(1), 7, 540, 940, 5); pop(b, ta); const tr = ww(i, 'refuser'), tc = ww(i, 'chercher');
    plate(s.cam, 'POUR REFUSER', 13, '#F4F0E8', '#2A4AB0', 540, 1140, tr, tc); punch(tr, 1.1);
    plate(s.cam, 'IL FAUT CHERCHER', 11, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tc, 1.16); shake(tc, 12, .25); }
  { const r = angryPig(9, 'cachent'); big(r.s.cam, 'CACHÉ ?!', 12, 'Y', 540, 1150, ww(9, 'bouton')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tj = ww(i, 'janvier'), tn = ww(i, 'cnil'); big(s.cam, 'JANVIER 2022', 14, 'Y', 540, 680, tj, tn); punch(tj, 1.12);
    plate(s.cam, 'LA CNIL', 13, '#F4F0E8', '#2A4AB0', 540, 690, tn); punch(tn, 1.1);
    const ti = ww(i, 'inflige'); const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, ti); tl.set(gv, { rotation: -25 }, ti + .1); tl.set(gv, { rotation: 0 }, ti + .25);
    const t1 = ww(i, '150'), t6 = ww(i, '60'); plate(s.cam, 'GOOGLE 150 MILLIONS', 9, '#F4F0E8', '#C8302E', 540, 1140, t1, t6); punch(t1, 1.16); shake(t1, 14, .3); flash(t1); rainCoins(s.cam, t1, 10);
    plate(s.cam, 'FACEBOOK 60 MILLIONS', 8, '#F4F0E8', '#C8302E', 540, 1140, t6); punch(t6, 1.16); shake(t6, 14, .3); flash(t6); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); plate(s.cam, 'REFUSER', 14, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); const b = sprite(s.cam, banner(1), 7, 540, 940, 5); pop(b, a0(i) + .1);
    const ts = ww(i, 'simple'); plate(s.cam, 'PAS AUSSI SIMPLE', 11, '#140C1C', '#F2C94C', 540, 1140, ts); punch(ts, 1.14); shake(ts, 12, .25); }
  cryPig(12, "J'ACCEPTE ?!", 'accepte');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tg = ww(i, 'gros'); const b = sprite(s.cam, banner(1), 8, 540, 950, 4); pop(b, ww(i, 'bouton'));
    plate(s.cam, 'LE PLUS GROS BOUTON', 9, '#140C1C', '#5AA84A', 540, 690, ww(i, 'bouton')); punch(tg, 1.12);
    const ta = ww(i, 'arrange'); plate(s.cam, 'CELUI QUI LES ARRANGE', 8, '#F4F0E8', '#C8302E', 540, 1140, ww(i, 'celui')); punch(ta, 1.16); shake(ta, 14, .3); }
  endQ('TU CLIQUES TOUT ACCEPTER ?', 13);
})();
