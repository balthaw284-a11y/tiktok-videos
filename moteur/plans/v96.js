
  // ======================= PLANS v96 : les visages aspirés =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const photo = () => { const g = grid(22, 26); rect(g, 0, 0, 22, 26, '#F4F0E8'); rect(g, 2, 2, 18, 12, '#8ACAEA'); rect(g, 2, 11, 18, 5, '#5AA84A'); rect(g, 14, 4, 3, 3, 'Y'); rect(g, 6, 8, 4, 4, '#F2A0A0'); rect(g, 6, 12, 4, 4, '#2A4AB0'); return outline(g, 'K'); };
  const album = () => { const g = grid(32, 24); rect(g, 0, 0, 32, 24, '#7A4A2A'); rect(g, 15, 0, 2, 24, '#4A2A1A'); rect(g, 3, 4, 10, 8, '#F4F0E8'); rect(g, 4, 5, 8, 5, '#8ACAEA'); rect(g, 19, 12, 10, 8, '#F4F0E8'); rect(g, 20, 13, 8, 5, '#5AA84A'); return outline(g, 'K'); };
  const visage = () => { const g = grid(28, 28); rect(g, 8, 5, 12, 15, '#E8B890'); rect(g, 7, 3, 14, 4, '#4A2A1A'); rect(g, 10, 10, 2, 2, 'K'); rect(g, 16, 10, 2, 2, 'K'); rect(g, 11, 16, 6, 1, '#A04040'); const c = '#5AE04A'; rect(g, 0, 0, 7, 2, c); rect(g, 0, 0, 2, 7, c); rect(g, 21, 0, 7, 2, c); rect(g, 26, 0, 2, 7, c); rect(g, 0, 26, 7, 2, c); rect(g, 0, 21, 2, 7, c); rect(g, 21, 26, 7, 2, c); rect(g, 26, 21, 2, 7, c); return g; };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tp = ww(i, 'photos'); const p = sprite(s.cam, photo(), 6, 800, 960, 6); pop(p, ww(i, 'poste'));
    plate(s.cam, 'MES PHOTOS', 15, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12); jump(v, tp, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const ta = ww(i, 'amis');
    plate(s.cam, 'ENTRE AMIS', 14, '#140C1C', '#5AA84A', 540, 690, ta); punch(ta, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, ta); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tp = ww(i, 'photos'); const p = sprite(s.cam, photo(), 7, 540, 950, 5); pop(p, ww(i, 'petit')); plate(s.cam, 'TES PHOTOS', 15, '#140C1C', '#F4F0E8', 540, 1140, tp); punch(tp, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const ta = ww(i, 'album'), tc = ww(i, 'chez');
    const b = sprite(s.cam, album(), 7, 540, 950, 5); pop(b, a0(i) + .05);
    plate(s.cam, 'UN ALBUM', 15, '#140C1C', '#F4F0E8', 540, 690, ta); punch(ta, 1.1);
    plate(s.cam, 'CHEZ TOI', 15, '#140C1C', '#5AA84A', 540, 1140, tc); punch(tc, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tc); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'clearview'), ta = ww(i, 'aspire'), tv = ww(i, 'visages');
    plate(s.cam, 'CLEARVIEW AI', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tc, 1.1);
    const p = sprite(s.cam, photo(), 6, 540, 950, 5); pop(p, ta); tl.set(p, { autoAlpha: 0 }, tv);
    const f = sprite(s.cam, visage(), 7, 540, 950, 5); pop(f, tv);
    plate(s.cam, 'ASPIRE LES PHOTOS', 8, '#140C1C', '#F2C94C', 540, 1140, ta, tv); punch(ta, 1.12);
    plate(s.cam, 'VISAGES RECONNUS', 8, '#F4F0E8', '#C8302E', 540, 1140, tv); punch(tv, 1.14); flash(tv); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tc = ww(i, 'cnil'), t2 = ww(i, '20');
    const sv = sprite(s.cam, server(), 7, 540, 950, 5); pop(sv, a0(i) + .05);
    plate(s.cam, 'SELON LA CNIL', 11, '#F4F0E8', '#2A4AB0', 540, 690, tc); punch(tc, 1.1);
    big(s.cam, '20 MILLIARDS', 12, 'Y', 540, 1140, t2); punch(t2, 1.18); shake(t2, 14, .3); flash(t2); sparks(s.cam, 540, 950, t2, t2 + .6); }
  { const r = angryPig(9, 'visage'); big(r.s.cam, 'MON VISAGE ?!', 10, 'Y', 540, 1135, ww(9, 'visage')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ty = ww(i, '2022'), t2 = ww(i, 'millions');
    big(s.cam, 'EN 2022', 15, 'Y', 540, 680, a0(i) + .05); punch(ty, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t2 - .1); tl.set(gv, { rotation: 0 }, t2 + .05);
    plate(s.cam, 'AMENDE DE LA CNIL', 8, '#F4F0E8', '#140C1C', 540, 1140, a0(i) + .3, t2); 
    plate(s.cam, '20 MILLIONS €', 11, '#140C1C', '#F2C94C', 540, 1140, t2); punch(t2, 1.18); shake(t2, 14, .3); flash(t2); rainCoins(s.cam, t2); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const te = ww(i, 'effacer'), tf = ww(i, 'france');
    const f = sprite(s.cam, visage(), 7, 540, 950, 5); pop(f, a0(i) + .05); const tr = sprite(s.cam, trash(), 7, 540, 950, 6); pop(tr, te); tl.set(f, { autoAlpha: 0 }, te);
    plate(s.cam, 'ORDRE D\'EFFACER', 10, '#F4F0E8', '#C8302E', 540, 690, te); punch(te, 1.14);
    plate(s.cam, 'EN FRANCE', 15, '#140C1C', '#F4F0E8', 540, 1140, tf); punch(tf, 1.12); }
  cryPig(12, 'MA TÊTE ?!', 'catalogue');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const ts = ww(i, 'sourire'), tf = ww(i, 'fichier'); const f = sprite(s.cam, visage(), 7, 540, 950, 5); pop(f, ts);
    plate(s.cam, 'SOURIRE', 15, '#140C1C', '#F2C94C', 540, 1140, ts, tf); punch(ts, 1.1);
    big(s.cam, 'UN FICHIER', 14, 'Y', 540, 1140, tf); punch(tf, 1.18); shake(tf, 14, .3); flash(tf); }
  endQ('TES PHOTOS SONT PUBLIQUES ?', 13);
})();
