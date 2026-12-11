  // ======================= PLANS v67 : l'artiste payé au millième =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const note = () => { const g = grid(20, 26); rect(g, 12, 0, 3, 20, 'W'); rect(g, 12, 0, 8, 4, 'W'); disc(g, 8, 20, 6, 5, 'W'); return outline(g); };
  const cd = () => { const g = grid(30, 30); disc(g, 15, 15, 14, 14, 'G'); disc(g, 15, 15, 11, 11, '#C9D6E8'); disc(g, 10, 10, 3, 3, 'W'); disc(g, 15, 15, 4, 4, 'K'); disc(g, 15, 15, 2, 2, 'G'); return outline(g); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); sprite(s.cam, phone('N'), 7, 790, 960, 5); const nt = sprite(s.cam, note(), 5, 790, 930, 7); pop(nt, ww(i, 'chanteur'));
    const tb = ww(i, 'boucle'); plate(s.cam, 'EN BOUCLE', 13, '#140C1C', '#5AA84A', 540, 690, tb); punch(tb, 1.12); sparks(s.cam, 790, 940, tb, a1(i)); for (let k = 0; k < 4; k++) jump(v, tb + k * .3, 20);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, note(), 7, 800, 960, 5);
    const ts = ww(i, 'soutiens'); plate(s.cam, 'JE LE SOUTIENS', 9, '#140C1C', '#F2C94C', 540, 690, ts); punch(ts, 1.12); jump(v, ww(i, 'comme'), 30); sparks(s.cam, 800, 940, ww(i, 'comme'), a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const ta = ww(i, 'album'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ta); const c = sprite(s.cam, cd(), 10, 540, 980, 5); pop(c, ww(i, 'achetais'));
    plate(s.cam, 'SON ALBUM', 13, '#140C1C', '#F2C94C', 540, 690, ta); punch(ta, 1.12); sparks(s.cam, 540, 960, ta, a1(i)); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, cd(), 10, 540, 980, 5); const tg = ww(i, 'argent');
    plate(s.cam, 'TON ARGENT', 12, '#140C1C', '#5AA84A', 540, 690, tg); rainCoins(s.cam, tg); punch(tg, 1.1); const td = ww(i, 'disque'); plate(s.cam, 'POUR SON DISQUE', 9, '#140C1C', '#F2C94C', 540, 1140, td); punch(td, 1.12); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); sprite(s.cam, phone('N'), 9, 540, 980, 4); const nt = sprite(s.cam, note(), 6, 540, 950, 6); const te = ww(i, 'écoute'); pop(nt, te);
    plate(s.cam, '1 ÉCOUTE', 14, '#140C1C', '#F4F0E8', 540, 690, te); punch(te, 1.1); const tm = ww(i, 'millièmes'); plate(s.cam, 'QUELQUES MILLIÈMES', 7, '#F4F0E8', '#C8302E', 540, 1140, tm); punch(tm, 1.16); shake(tm, 12, .25); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const tp = ww(i, 'partage'); plate(s.cam, 'LE PARTAGE', 13, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.1);
    const tl_ = ww(i, 'label'); plate(s.cam, 'LABEL', 12, '#F4F0E8', '#2A4AB0', 300, 900, tl_); punch(tl_, 1.06); const te = ww(i, "l'éditeur"); plate(s.cam, 'ÉDITEUR', 12, '#F4F0E8', '#9B6BFF', 780, 900, te); punch(te, 1.06);
    const ta = ww(i, "l'artiste"); plate(s.cam, 'ARTISTE', 5, '#140C1C', '#F4F0E8', 540, 1080, ta); big(s.cam, '?', 10, 'Y', 680, 1060, ta + .3); punch(ta, 1.04); }
  { const r = angryPig(9, 'millièmes'); big(r.s.cam, 'MILLIÈMES ?!', 11, 'Y', 540, 1150, ww(9, 'quelques')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t4 = ww(i, '2024'); big(s.cam, '2024', 16, 'Y', 540, 680, t4, ww(i, 'spotify')); punch(t4, 1.12);
    const ts = ww(i, 'spotify'); plate(s.cam, 'SPOTIFY', 13, '#140C1C', '#5AA84A', 540, 690, ts); punch(ts, 1.1); bigNums(s.cam, ['1', '10', '100', '1 000'], 540, 960, ww(i, 'titre'), .15, 15, 'Y');
    const t1 = ww(i, 'écoutes'); plate(s.cam, '1 000 ÉCOUTES PAR AN', 6, '#140C1C', '#F2C94C', 540, 1140, t1); punch(t1, 1.14); shake(t1, 10, .2); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const tsn = ww(i, 'sinon'); plate(s.cam, 'SINON…', 13, '#F4F0E8', '#C8302E', 540, 690, tsn); punch(tsn, 1.1);
    const tr = ww(i, 'rien'); plate(s.cam, '0 €', 20, '#F4F0E8', '#C8302E', 540, 960, tr); punch(tr, 1.2); shake(tr, 18, .35); flash(tr); plate(s.cam, 'RIEN DU TOUT', 10, '#140C1C', '#F2C94C', 540, 1140, ww(i, 'tout')); }
  cryPig(12, 'RIEN ?!', 'rien');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); sprite(s.cam, phone('N'), 9, 540, 980, 4); const tp = ww(i, 'paies');
    plate(s.cam, 'TU PAIES CHAQUE MOIS', 7, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.1); rainCoins(s.cam, tp + .1);
    const ta = ww(i, "l'artiste"); plate(s.cam, 'PAS FORCÉMENT LUI', 7, '#F4F0E8', '#C8302E', 540, 1140, ta); punch(ta, 1.16); shake(ta, 14, .3); }
  endQ('TU ACHÈTES ENCORE DES CD ?', 13);
})();
