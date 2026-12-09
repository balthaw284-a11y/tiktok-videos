  // ======================= PLANS v63 : ta télé te regarde =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const tv = (scr = 'T') => { const g = grid(56, 44); rect(g, 0, 0, 56, 36, 'K'); rect(g, 3, 3, 50, 30, scr); rect(g, 22, 36, 12, 4, 'G'); rect(g, 14, 40, 28, 3, 'G'); return outline(g, 'W'); };
  const crt = () => { const g = grid(50, 44); rect(g, 0, 0, 50, 38, 'D'); rect(g, 4, 4, 32, 28, 'T'); disc(g, 43, 10, 3, 3, 'Y'); disc(g, 43, 20, 3, 3, 'Y'); line(g, 14, 0, 8, -6, 'G'); rect(g, 6, 38, 6, 6, 'D'); rect(g, 38, 38, 6, 6, 'D'); return outline(g); };
  const eye = () => { const g = grid(32, 20); disc(g, 16, 10, 15, 9, 'W'); disc(g, 16, 10, 7, 7, '#3B8BEB'); disc(g, 16, 10, 3, 3, 'K'); rect(g, 19, 6, 2, 2, 'W'); return outline(g); };
  const adbar = () => { const g = grid(56, 12); rect(g, 0, 0, 56, 12, 'Y'); return outline(g, 'W'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const t = sprite(s.cam, tv('T'), 7, 790, 970, 5);
    const tc = ww(i, 'connectée'); plate(s.cam, 'TÉLÉ CONNECTÉE', 9, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.12); sparks(s.cam, 790, 940, tc, a1(i)); jump(v, ww(i, 'nouvelle'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, tv('T'), 7, 800, 960, 5);
    const tf = ww(i, 'films'); plate(s.cam, 'MES FILMS', 13, '#140C1C', '#5AA84A', 540, 690, tf); punch(tf, 1.12); jump(v, ww(i, 'comme'), 30); sparks(s.cam, 800, 940, ww(i, 'comme'), a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); const c = sprite(s.cam, crt(), 11, 540, 990, 5); pop(c, ww(i, 'télé'));
    const ti = ww(i, 'images'); plate(s.cam, 'DES IMAGES', 13, '#140C1C', '#F2C94C', 540, 1140, ti); punch(ti, 1.12); sparks(s.cam, 540, 960, ti, a1(i)); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, crt(), 11, 540, 990, 5); const tt = ww(i, 'tout');
    plate(s.cam, "ET C'EST TOUT", 11, '#F4F0E8', '#5AA84A', 540, 690, a0(i) + .05); const c = sprite(s.cam, check(), 7, 760, 1060, 7); pop(c, tt); punch(tt, 1.12); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); sprite(s.cam, tv('t'), 11, 540, 990, 4); const tr = ww(i, 'reconnaissent');
    const e = sprite(s.cam, eye(), 10, 540, 940, 6); pop(e, tr); for (let k = 0; k < 6; k++) tl.set(e, { x: 540 + (k % 2 ? 40 : -40) }, tr + .3 + k * .25);
    plate(s.cam, 'TÉLÉS CONNECTÉES', 9, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); plate(s.cam, "ANALYSE L'ÉCRAN", 9, '#F4F0E8', '#C8302E', 540, 1140, tr); punch(tr, 1.14); shake(tr, 12, .25); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const t7 = ww(i, '2017'); big(s.cam, '2017', 16, 'Y', 540, 680, t7, ww(i, 'vizio')); punch(t7, 1.12);
    const tz = ww(i, 'vizio'); plate(s.cam, 'VIZIO', 14, '#F4F0E8', '#2A4AB0', 540, 690, tz, ww(i, 'onze')); punch(tz, 1.1); const big1 = sprite(s.cam, tv('T'), 9, 540, 980, 4); tl.set(big1, { autoAlpha: 0 }, ww(i, 'onze'));
    const t2 = ww(i, '2,2'); plate(s.cam, '2,2 MILLIONS DE DOLLARS', 6, '#F4F0E8', '#C8302E', 540, 1140, t2, ww(i, 'sans')); rainCoins(s.cam, t2); punch(t2, 1.14); shake(t2, 12, .25);
    const to = ww(i, 'onze'); plate(s.cam, '11 MILLIONS DE TÉLÉS', 6, '#140C1C', '#F2C94C', 540, 690, to); punch(to, 1.12);
    for (let k = 0; k < 9; k++) { const m = sprite(s.cam, tv('T'), 3, 330 + (k % 3) * 210, 860 + Math.floor(k / 3) * 140, 5); pop(m, to + k * .07); const ey = sprite(s.cam, eye(), 2, 330 + (k % 3) * 210, 850 + Math.floor(k / 3) * 140, 6); pop(ey, ww(i, 'collectaient') + k * .05); }
    const ts = ww(i, 'sans'); plate(s.cam, 'SANS ACCORD CLAIR', 7, '#F4F0E8', '#C8302E', 540, 1140, ts); punch(ts, 1.16); shake(ts, 14, .3); flash(ts); }
  { const r = angryPig(9, 'regarde'); big(r.s.cam, 'ELLE ME REGARDE ?!', 7, 'Y', 540, 1150, ww(9, 'télé')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t3 = ww(i, '2023'); big(s.cam, '2023', 16, 'Y', 540, 680, t3, ww(i, 'gratuite')); punch(t3, 1.12);
    const t = sprite(s.cam, tv('T'), 8, 540, 900, 5); pop(t, ww(i, 'offert')); const tg = ww(i, 'gratuite'); plate(s.cam, 'TÉLÉ GRATUITE', 10, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); sparks(s.cam, 540, 940, tg, ww(i, 'écran'));
    const te = ww(i, 'écran'); const ad = sprite(s.cam, adbar(), 8, 540, 1050, 6); pop(ad, te); plate(s.cam, 'PUB', 8, '#140C1C', '#F2C94C', 540, 1050, te);
    const td = ww(i, 'dessous'); plate(s.cam, 'ÉCRAN DE PUB EN DESSOUS', 6, '#F4F0E8', '#C8302E', 540, 1150, td); punch(td, 1.14); shake(td, 12, .25); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); sprite(s.cam, tv('t'), 9, 540, 980, 4); const td = ww(i, 'données');
    plate(s.cam, 'TES DONNÉES', 12, '#F4F0E8', '#C8302E', 540, 690, td); punch(td, 1.12); rainCoins(s.cam, td + .1);
    const tv_ = ww(i, 'valent'); plate(s.cam, "VALENT PLUS QUE L'ÉCRAN", 7, '#140C1C', '#F2C94C', 540, 1140, tv_); punch(tv_, 1.12); shake(ww(i, "l'écran"), 12, .25); }
  cryPig(12, 'ELLE ME VEND', 'vend');
  winkPlan(13);
  { const i = 14, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); sprite(s.cam, tv('t'), 11, 540, 990, 4); const tr = ww(i, 'regardais');
    plate(s.cam, 'TU REGARDAIS', 11, '#140C1C', '#F4F0E8', 540, 690, tr); punch(tr, 1.1);
    const tq = ww(i, 'regarde'); const e = sprite(s.cam, eye(), 11, 540, 950, 6); pop(e, ww(i, 'elle')); plate(s.cam, 'ELLE TE REGARDE', 9, '#F4F0E8', '#C8302E', 540, 1140, tq); punch(tq, 1.16); shake(tq, 14, .3); flash(tq); }
  endQ("TU AS COUPÉ L'ESPION ?", 13);
})();
