
  // ======================= PLANS v98 : ton CV, vitrine à pub =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const cv = () => { const g = grid(22, 28); rect(g, 0, 0, 22, 28, '#F4F0E8'); rect(g, 2, 2, 7, 8, '#8ACAEA'); rect(g, 4, 3, 3, 3, '#E8B890'); rect(g, 3, 6, 5, 4, '#2A4AB0'); rect(g, 11, 3, 9, 2, 'K'); rect(g, 11, 7, 7, 1, '#5A5A6A'); for (let y = 13; y < 26; y += 3) rect(g, 2, y, 18, 1, '#5A5A6A'); return outline(g, 'K'); };
  const tiroir = () => { const g = grid(34, 24); rect(g, 0, 0, 34, 24, '#7A4A2A'); rect(g, 2, 2, 30, 9, '#9A6A3A'); rect(g, 2, 13, 30, 9, '#9A6A3A'); rect(g, 14, 5, 6, 2, 'Y'); rect(g, 14, 16, 6, 2, 'Y'); return outline(g, 'K'); };
  const cible = () => { const g = grid(28, 28); for (let r = 0; r < 4; r++) { const m = r * 3; rect(g, m + 2, m + 2, 24 - 2 * m, 24 - 2 * m, r % 2 ? '#F4F0E8' : '#C8302E'); } rect(g, 13, 13, 2, 2, 'K'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tc = ww(i, 'cv'); const p = sprite(s.cam, cv(), 6, 800, 960, 6); pop(p, tc);
    plate(s.cam, 'MON CV', 15, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.12); jump(v, tc, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tt = ww(i, 'travail');
    plate(s.cam, 'UN TRAVAIL', 13, '#140C1C', '#5AA84A', 540, 690, tt); punch(tt, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tt); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tc = ww(i, 'cv'); const p = sprite(s.cam, cv(), 7, 540, 950, 5); pop(p, ww(i, 'petit')); plate(s.cam, 'TON CV', 15, '#140C1C', '#F4F0E8', 540, 1140, tc); punch(tc, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tt = ww(i, 'tiroir'), tr = ww(i, 'recruteur');
    const d = sprite(s.cam, tiroir(), 7, 540, 950, 5); pop(d, a0(i) + .05);
    plate(s.cam, 'DANS UN TIROIR', 10, '#140C1C', '#F4F0E8', 540, 690, tt); punch(tt, 1.1);
    plate(s.cam, 'CHEZ UN RECRUTEUR', 8, '#140C1C', '#5AA84A', 540, 1140, tr); punch(tr, 1.14); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tl0 = ww(i, 'linkedin'), tc = ww(i, 'comportement'), tb = ww(i, 'cibler');
    plate(s.cam, 'LINKEDIN', 15, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tl0, 1.1);
    const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05); tl.set(l, { autoAlpha: 0 }, tb);
    const c = sprite(s.cam, cible(), 7, 540, 950, 5); pop(c, tb);
    plate(s.cam, 'COMPORTEMENT', 11, '#140C1C', '#F2C94C', 540, 1140, tc, tb); punch(tc, 1.12);
    plate(s.cam, 'PUB CIBLÉE', 13, '#F4F0E8', '#C8302E', 540, 1140, tb); punch(tb, 1.16); flash(tb); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const ts = ww(i, 'sans'), tr = ww(i, 'régulateur');
    const w = sprite(s.cam, warnBox(), 8, 540, 950, 5); pop(w, ts);
    plate(s.cam, 'SANS BASE LÉGALE', 8, '#F4F0E8', '#C8302E', 540, 1140, ts); punch(ts, 1.16); shake(ts, 12, .3);
    plate(s.cam, 'RÉGULATEUR IRLANDAIS', 7, '#F4F0E8', '#2A4AB0', 540, 690, tr); punch(tr, 1.1); }
  { const r = angryPig(9, 'sans'); big(r.s.cam, 'SANS BASE ?!', 10, 'Y', 540, 1135, ww(9, 'sans')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const to = ww(i, 'octobre'), t3 = ww(i, '310');
    big(s.cam, 'OCTOBRE 2024', 11, 'Y', 540, 680, a0(i) + .05); punch(to, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t3 - .1); tl.set(gv, { rotation: 0 }, t3 + .05);
    plate(s.cam, 'LINKEDIN ÉCOPE', 11, '#F4F0E8', '#140C1C', 540, 1140, ww(i, 'linkedin'), t3); punch(ww(i, 'linkedin'), 1.1);
    plate(s.cam, '310 MILLIONS €', 10, '#140C1C', '#F2C94C', 540, 1140, t3); punch(t3, 1.18); shake(t3, 14, .3); flash(t3); rainCoins(s.cam, t3); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tp = ww(i, 'plainte'), t8 = ww(i, '2018');
    const p = sprite(s.cam, cv(), 6, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'PLAINTE EN FRANCE', 8, '#F4F0E8', '#2A4AB0', 540, 690, tp); punch(tp, 1.12);
    big(s.cam, 'EN 2018', 15, 'Y', 540, 1140, t8); punch(t8, 1.14); }
  cryPig(12, 'LA PUB ?!', 'pub');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tv = ww(i, 'vitrine'), tt = ww(i, 'toi'); const p = sprite(s.cam, cv(), 6, 540, 950, 5); pop(p, ww(i, 'réseau'));
    plate(s.cam, 'EN VITRINE', 13, '#140C1C', '#F2C94C', 540, 1140, tv, tt); punch(tv, 1.1);
    big(s.cam, "C'ÉTAIT TOI", 13, 'Y', 540, 1140, tt); punch(tt, 1.18); shake(tt, 14, .3); flash(tt); }
  endQ('TON CV EST SUR LINKEDIN ?', 13);
})();
