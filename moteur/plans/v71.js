  // ======================= PLANS v71 : tes photos plus gratuites =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  const photo = () => { const g = grid(26, 22); rect(g, 0, 0, 26, 22, 'W'); rect(g, 2, 2, 22, 15, 'T'); disc(g, 18, 6, 2, 2, 'Y'); poly(g, [[2, 17], [9, 8], [15, 17]], 'N'); poly(g, [[10, 17], [16, 11], [24, 17]], 'N'); return outline(g, 'K'); };
  const cloud = () => { const g = grid(44, 26); disc(g, 12, 16, 10, 8, 'W'); disc(g, 24, 11, 12, 10, 'W'); disc(g, 34, 17, 9, 7, 'W'); rect(g, 6, 18, 32, 7, 'W'); return outline(g, 'K'); };
  const gauge = (lvl, col) => { const g = grid(60, 14); rect(g, 0, 0, 60, 14, 'K'); rect(g, 2, 2, Math.round(56 * lvl), 10, col); return outline(g, 'W'); };
  const swap = (es, ts) => es.forEach((e, k) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1 }, ts[k]); if (k + 1 < es.length) tl.set(e, { autoAlpha: 0 }, ts[k + 1]); });
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tp = ww(i, 'photos');
    for (let k = 0; k < 3; k++) { const p = sprite(s.cam, photo(), 5, 700 + k * 90, 1050 - k * 70, 6 + k); pop(p, a0(i) + .1 + k * .2); }
    plate(s.cam, 'MES PHOTOS', 13, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12); jump(v, tp, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const c = sprite(s.cam, cloud(), 6, 800, 960, 5); const ti = ww(i, 'illimité'); pop(c, a0(i) + .05);
    plate(s.cam, 'ILLIMITÉ !', 14, '#140C1C', '#5AA84A', 540, 690, ti); punch(ti, 1.12); sparks(s.cam, 800, 940, ti, a1(i)); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tg = ww(i, 'google'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ww(i, '2015')); big(s.cam, '2015', 16, 'Y', 540, 680, ww(i, '2015'), tg);
    const c = sprite(s.cam, cloud(), 8, 540, 980, 5); pop(c, tg); plate(s.cam, 'GOOGLE PHOTOS', 10, '#F4F0E8', '#2A4AB0', 540, 690, tg); punch(tg, 1.1); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, cloud(), 8, 540, 900, 5); const ti = ww(i, 'illimité');
    for (let k = 0; k < 6; k++) { const p = sprite(s.cam, photo(), 3, 300 + (k % 3) * 240, k < 3 ? 1010 : 1080, 6); pop(p, a0(i) + .1 + k * .12); }
    plate(s.cam, 'ILLIMITÉ ET GRATUIT', 7, '#140C1C', '#5AA84A', 540, 690, ti); punch(ti, 1.12); sparks(s.cam, 540, 900, ti, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tj = ww(i, 'juin'), tc = ww(i, 'chaque'); big(s.cam, '1ER JUIN 2021', 10, 'Y', 540, 680, a0(i) + .05, tc); punch(tj, 1.12);
    plate(s.cam, 'CHAQUE PHOTO COMPTE', 7, '#F4F0E8', '#C8302E', 540, 690, tc); punch(tc, 1.1); const p = sprite(s.cam, photo(), 6, 540, 900, 5); pop(p, ww(i, 'photo'));
    const t5 = ww(i, '15'); const ga = sprite(s.cam, gauge(.3, 'N'), 9, 540, 1050, 6); pop(ga, t5); plate(s.cam, '15 GIGAS GRATUITS', 7, '#140C1C', '#F2C94C', 540, 1140, t5); punch(t5, 1.14); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const tp = ww(i, 'partagés'); plate(s.cam, 'PARTAGÉS AVEC', 10, '#140C1C', '#F4F0E8', 540, 690, tp); punch(tp, 1.1);
    const tm = ww(i, 'gmail'), td = ww(i, 'drive'); const gs = [gauge(.3, 'N'), gauge(.65, 'Y'), gauge(1, 'R')].map(g => sprite(s.cam, g, 12, 540, 960, 5)); swap(gs, [a0(i) + .05, tm, td]);
    plate(s.cam, 'GMAIL', 11, '#F4F0E8', '#C8302E', 540, 1140, tm, td); punch(tm, 1.12); plate(s.cam, 'ET DRIVE', 11, '#F4F0E8', '#2A4AB0', 540, 1140, td); punch(td, 1.16); shake(td, 14, .3); }
  { const r = angryPig(9, 'plein'); big(r.s.cam, 'PLEIN ?!', 12, 'Y', 540, 1150, ww(9, 'plein')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tp = ww(i, 'paies'); sprite(s.cam, gauge(1, 'R'), 12, 540, 960, 5); plate(s.cam, 'TU PAIES', 14, '#F4F0E8', '#C8302E', 540, 690, tp); punch(tp, 1.18); shake(tp, 16, .3); flash(tp); rainCoins(s.cam, tp); }
  { const i = 11, s = plan(i); trans(i, 'b'); const t1 = ww(i, '100'); big(s.cam, '100 GIGAS', 12, 'W', 540, 690, t1); punch(t1, 1.12); const c = sprite(s.cam, cloud(), 5, 540, 830, 5); pop(c, t1);
    const te = ww(i, 'euro'); big(s.cam, '1,99 €', 16, 'Y', 540, 975, te); punch(te, 1.16); shake(te, 14, .3); sparks(s.cam, 540, 975, te, a1(i));
    const tm = ww(i, 'mois'); plate(s.cam, 'PAR MOIS', 9, '#140C1C', '#F2C94C', 540, 1140, tm); punch(tm, 1.12); }
  cryPig(12, 'MES SOUVENIRS ?!', 'souvenirs');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const c = sprite(s.cam, cloud(), 8, 540, 940, 4); pop(c, a0(i) + .05); const ta = ww(i, "d'abord");
    plate(s.cam, "D'ABORD GRATUIT", 9, '#140C1C', '#5AA84A', 540, 690, ta); punch(ta, 1.12); sparks(s.cam, 540, 920, ta, ww(i, 'ensuite'));
    const te = ww(i, 'ensuite'); const l = sprite(s.cam, padlock(), 6, 540, 940, 6); pop(l, ww(i, 'payer')); plate(s.cam, 'PUIS PAYANT', 11, '#F4F0E8', '#C8302E', 540, 1140, te); punch(te, 1.16); shake(ww(i, 'payer'), 14, .3); rainCoins(s.cam, ww(i, 'payer')); }
  endQ('TU PAIES POUR TES PHOTOS ?', 13);
})();
