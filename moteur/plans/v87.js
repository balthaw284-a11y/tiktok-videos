
  // ======================= PLANS v87 : plus qu'une chambre =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const hotel = () => { const g = grid(24, 30); rect(g, 0, 4, 24, 26, '#7A5A3A'); rect(g, 0, 0, 24, 4, '#C8302E'); for (let y = 7; y < 24; y += 5) [3, 10, 17].forEach(x => rect(g, x, y, 4, 3, 'Y')); rect(g, 9, 25, 6, 5, 'K'); return outline(g, 'K'); };
  const catal = () => { const g = grid(26, 32); rect(g, 0, 0, 26, 32, '#2A4AB0'); rect(g, 22, 2, 3, 28, 'W'); rect(g, 4, 6, 14, 3, 'Y'); rect(g, 4, 11, 10, 2, 'W'); rect(g, 0, 0, 3, 32, '#1A2A70'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const th = ww(i, 'hôtel'); const h = sprite(s.cam, hotel(), 6, 790, 960, 6); pop(h, th);
    plate(s.cam, 'UN HÔTEL', 15, '#140C1C', '#F2C94C', 540, 690, th); punch(th, 1.12); jump(v, ww(i, 'ligne'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tt = ww(i, 'temps');
    plate(s.cam, 'MON TEMPS', 15, '#140C1C', '#5AA84A', 540, 690, tt); punch(tt, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tt); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tc = ww(i, 'catalogue'); const b = sprite(s.cam, catal(), 8, 540, 950, 5); pop(b, ww(i, "l'agence")); plate(s.cam, 'LE CATALOGUE', 11, '#F4F0E8', '#2A4AB0', 540, 1140, tc); punch(tc, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, catal(), 8, 540, 950, 5); const tr = ww(i, 'réfléchissais'), tq = ww(i, 'tranquille');
    plate(s.cam, 'TU RÉFLÉCHIS', 12, '#140C1C', '#F4F0E8', 540, 690, tr); punch(tr, 1.1);
    plate(s.cam, 'TRANQUILLE', 13, '#140C1C', '#5AA84A', 540, 1140, tq); punch(tq, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tq); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ts = ww(i, 'site'), tp = ww(i, 'plus'), tc = ww(i, 'chambre');
    plate(s.cam, 'LE SITE AFFICHE', 10, '#140C1C', '#F4F0E8', 540, 690, ts); punch(ts, 1.1); const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, ts);
    plate(s.cam, "PLUS QU'UNE CHAMBRE", 8, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tc, 1.18); shake(tc, 14, .3); flash(tc); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const td = ww(i, 'dix'), tr = ww(i, 'regardent'), tm = ww(i, 'moment');
    big(s.cam, '10 PERSONNES', 12, 'Y', 540, 900, td); punch(td, 1.14); shake(td, 10, .2);
    plate(s.cam, 'REGARDENT', 15, '#F4F0E8', '#2A4AB0', 540, 690, tr); punch(tr, 1.1);
    plate(s.cam, 'EN CE MOMENT !', 11, '#F4F0E8', '#C8302E', 540, 1140, tm); punch(tm, 1.16); shake(tm, 14, .3); flash(tm); }
  { const r = angryPig(9, 'vite'); big(r.s.cam, 'VITE ?!', 14, 'Y', 540, 1135, ww(9, 'vite')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ty = ww(i, '2019'), tg = ww(i, 'gendarme'), tb = ww(i, 'britannique');
    big(s.cam, '2019', 18, 'Y', 540, 680, ty); punch(ty, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 940, 5); pop(gv, ty); tl.set(gv, { rotation: -25 }, tb + .2); tl.set(gv, { rotation: 0 }, tb + .35);
    plate(s.cam, 'ROYAUME-UNI', 13, '#F4F0E8', '#2A4AB0', 540, 1140, tb); punch(tb, 1.14); flash(tb); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const t6 = ww(i, 'six'), tb = ww(i, 'booking'), tx = ww(i, 'expedia'), te = ww(i, "s'engagent"), tp = ww(i, 'presser');
    plate(s.cam, 'SIX SITES', 15, '#140C1C', '#F2C94C', 540, 690, t6); punch(t6, 1.1);
    big(s.cam, 'BOOKING', 15, 'Y', 540, 900, tb, tx); punch(tb, 1.14);
    big(s.cam, 'EXPEDIA', 15, 'Y', 540, 900, tx, te); punch(tx, 1.14);
    const k = sprite(s.cam, check(), 9, 540, 930, 5); pop(k, te);
    plate(s.cam, 'NE PLUS TE PRESSER', 8, '#140C1C', '#5AA84A', 540, 1140, te); punch(tp, 1.14); }
  cryPig(12, 'DU THÉÂTRE ?!', 'théâtre');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tv = ww(i, 'vite'), tp = ww(i, 'panique'); const h = sprite(s.cam, hotel(), 7, 540, 950, 5); pop(h, ww(i, 'seul')); tl.set(h, { autoAlpha: 0 }, tp);
    plate(s.cam, 'QUI PART VITE', 11, '#140C1C', '#F2C94C', 540, 1140, tv, tp); punch(tv, 1.1);
    big(s.cam, 'TA PANIQUE', 15, 'Y', 540, 900, tp); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); }
  endQ("TU T'ES DÉJÀ FAIT PRESSER ?", 13);
})();
