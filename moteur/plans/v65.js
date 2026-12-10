  // ======================= PLANS v65 : l'abonnement monte en douce =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const note = () => { const g = grid(20, 26); rect(g, 12, 0, 3, 20, 'W'); rect(g, 12, 0, 8, 4, 'W'); disc(g, 8, 20, 6, 5, 'W'); return outline(g); };
  const chart = () => { const g = grid(50, 36); rect(g, 0, 0, 2, 36, 'W'); rect(g, 0, 34, 50, 2, 'W'); const h = [4, 6, 9, 13, 19, 27]; h.forEach((v, k) => rect(g, 5 + k * 7, 33 - v, 5, v, k > 3 ? 'R' : 'N')); return g; };
  const price = (p, txt, bg, col, y, t, t1 = null) => plate(p, txt, 15, col, bg, 540, y, t, t1);
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); sprite(s.cam, phone('N'), 7, 790, 960, 5); const nt = sprite(s.cam, note(), 5, 790, 930, 7); pop(nt, ww(i, 'musique'));
    plate(s.cam, 'MUSIQUE', 13, '#140C1C', '#5AA84A', 540, 690, ww(i, 'musique')); const td = ww(i, '10'); plate(s.cam, '10 € !', 13, '#140C1C', '#F2C94C', 540, 690, td); punch(td, 1.12); sparks(s.cam, 790, 940, td, a1(i)); jump(v, td, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, note(), 7, 800, 960, 5);
    plate(s.cam, 'MÊME PRIX', 13, '#140C1C', '#5AA84A', 540, 690, ww(i, 'même'), ww(i, 'toujours')); const tt = ww(i, 'toujours'); plate(s.cam, 'POUR TOUJOURS', 10, '#140C1C', '#F2C94C', 540, 690, tt); punch(tt, 1.12); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const ts = ww(i, 'spotify'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ts); plate(s.cam, 'SPOTIFY', 13, '#140C1C', '#5AA84A', 540, 690, ts); punch(ts, 1.1);
    const nt = sprite(s.cam, note(), 9, 540, 960, 5); pop(nt, a0(i) + .2); const t9 = ww(i, '9'); price(s.cam, '9,99 €', '#5AA84A', '#140C1C', 1140, t9); punch(t9, 1.14); sparks(s.cam, 540, 960, t9, a1(i)); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); price(s.cam, '9,99 €', '#5AA84A', '#140C1C', 690, a0(i) + .05); bigNums(s.cam, ['2012', '2016', '2020', '2022'], 540, 960, a0(i) + .2, .3, 14, 'Y');
    const ta = ww(i, 'années'); plate(s.cam, 'PENDANT DES ANNÉES', 7, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.1); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t3 = ww(i, '2023'); big(s.cam, '2023', 16, 'Y', 540, 680, t3, ww(i, 'spotify')); punch(t3, 1.12);
    const ts = ww(i, 'spotify'); plate(s.cam, 'SPOTIFY', 13, '#140C1C', '#5AA84A', 540, 690, ts); const c = sprite(s.cam, chart(), 9, 540, 980, 4); pop(c, ts);
    const td = ww(i, '10'); price(s.cam, '10,99 €', '#C8302E', '#F4F0E8', 1140, td); punch(td, 1.16); shake(td, 14, .3); rainCoins(s.cam, td); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const t4 = ww(i, '2024'); big(s.cam, '2024', 16, 'Y', 540, 680, t4, ww(i, 'france')); punch(t4, 1.12);
    const t1 = ww(i, '11'); price(s.cam, '11,12 €', '#C8302E', '#F4F0E8', 960, t1); punch(t1, 1.16); shake(t1, 14, .3); flash(t1);
    const tx = ww(i, 'taxe'); plate(s.cam, 'NOUVELLE TAXE', 10, '#140C1C', '#F2C94C', 540, 1140, tx); punch(tx, 1.1);
    const tf = ww(i, 'france'); plate(s.cam, 'EN FRANCE', 12, '#F4F0E8', '#2A4AB0', 540, 690, tf); }
  { const r = angryPig(9, 'monte'); big(r.s.cam, 'ÇA MONTE ?!', 12, 'Y', 540, 1150, ww(9, 'monte')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); plate(s.cam, 'AMAZON PRIME', 10, '#140C1C', '#F2A93B', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const b = sprite(s.cam, gbox('Y'), 9, 540, 960, 5); pop(b, ww(i, 'prime')); const t4 = ww(i, '49'); plate(s.cam, '49 € PAR AN', 11, '#140C1C', '#5AA84A', 540, 1140, t4); punch(t4, 1.12);
    sparks(s.cam, 540, 960, t4, a1(i)); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); plate(s.cam, 'AMAZON PRIME', 10, '#140C1C', '#F2A93B', 540, 690, a0(i) + .05, ww(i, '2022')); sprite(s.cam, gbox('Y'), 8, 540, 950, 4);
    const t6 = ww(i, '69'); price(s.cam, '69,90 €', '#C8302E', '#F4F0E8', 960, t6); rainCoins(s.cam, t6); punch(t6, 1.18); shake(t6, 16, .3);
    const t9 = ww(i, '90'); plate(s.cam, '+20,90 € PAR AN', 9, '#140C1C', '#F2C94C', 540, 1140, t9 + .2); big(s.cam, '2022', 16, 'Y', 540, 680, ww(i, '2022')); punch(ww(i, '2022'), 1.1); }
  cryPig(12, 'ÇA GRIMPE', 'grimpent');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tp = ww(i, 'petit'); plate(s.cam, 'PETIT PRIX', 13, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.1);
    const c = sprite(s.cam, chart(), 11, 540, 980, 4); const tm = ww(i, 'monte'); pop(c, ww(i, 'ensuite')); plate(s.cam, 'ET ÇA MONTE', 12, '#F4F0E8', '#C8302E', 540, 1140, tm); punch(tm, 1.16); shake(tm, 14, .3); rainCoins(s.cam, tm); }
  endQ('TON ABONNEMENT A MONTÉ ?', 13);
})();
