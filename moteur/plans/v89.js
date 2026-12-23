
  // ======================= PLANS v89 : le faux bout en bout =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const fixe = () => { const g = grid(32, 22); rect(g, 2, 9, 28, 13, '#8A3A2A'); rect(g, 0, 3, 32, 5, 'K'); rect(g, 0, 1, 6, 6, 'K'); rect(g, 26, 1, 6, 6, 'K'); for (let y = 11; y < 20; y += 3) for (let x = 9; x < 23; x += 5) rect(g, x, y, 3, 2, 'W'); return outline(g, 'G'); };
  const cle = () => { const g = grid(30, 12); rect(g, 0, 1, 10, 10, 'Y'); rect(g, 3, 4, 4, 4, 'K'); rect(g, 10, 5, 20, 2, 'Y'); rect(g, 22, 7, 2, 4, 'Y'); rect(g, 27, 7, 2, 3, 'Y'); return outline(g, 'K'); };
  const porte = () => { const g = grid(24, 36); rect(g, 0, 0, 24, 36, '#7A5A3A'); rect(g, 3, 3, 18, 13, '#6A4A2A'); rect(g, 3, 19, 18, 14, '#6A4A2A'); rect(g, 8, 16, 8, 2, '#F2C94C'); rect(g, 9, 12, 2, 5, '#F2C94C'); rect(g, 13, 12, 2, 5, '#F2C94C'); rect(g, 9, 11, 6, 2, '#F2C94C'); rect(g, 7, 17, 10, 8, '#F2C94C'); rect(g, 11, 20, 2, 3, 'K'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tm = ww(i, 'mamie'), tv = ww(i, 'visio'); const l = sprite(s.cam, laptop(1), 5, 790, 960, 6); pop(l, tv);
    plate(s.cam, 'MAMIE EN VISIO', 11, '#140C1C', '#F2C94C', 540, 690, tm); punch(tv, 1.12); jump(v, tv, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'personne');
    plate(s.cam, "PERSONNE N'ÉCOUTE", 9, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(k, tp); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tt = ww(i, 'téléphone'); const f = sprite(s.cam, fixe(), 8, 540, 950, 5); pop(f, ww(i, 'petit')); plate(s.cam, 'LE TÉLÉPHONE FIXE', 9, '#F4F0E8', '#2A4AB0', 540, 1140, tt); punch(ww(i, 'fixe'), 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, fixe(), 8, 540, 950, 5); const tp = ww(i, 'promesse'), tm = ww(i, 'marketing');
    plate(s.cam, 'PAS UNE PROMESSE', 9, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tp, 1.1);
    plate(s.cam, 'MARKETING', 14, '#F4F0E8', '#C8302E', 540, 1140, tm); punch(tm, 1.14); shake(tm, 10, .2); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tz = ww(i, 'zoom'), tc = ww(i, 'chiffrement'), tb = ww(i, 'bout');
    plate(s.cam, 'ZOOM PROMETTAIT', 9, '#F4F0E8', '#2A4AB0', 540, 690, tz); punch(tz, 1.1); const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05);
    const k = sprite(s.cam, padlock(), 7, 820, 900, 7); pop(k, tc);
    plate(s.cam, 'DE BOUT EN BOUT', 10, '#140C1C', '#5AA84A', 540, 1140, tb); punch(tb, 1.16); flash(tb); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tf = ww(i, 'ftc'), ts = ww(i, 'serveurs'), tk = ww(i, 'clés'), to = ww(i, 'ouvrir');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tf, 1.1);
    const sv = sprite(s.cam, server(), 7, 540, 950, 5); pop(sv, ts); tl.set(sv, { autoAlpha: 0 }, tk);
    plate(s.cam, 'LEURS SERVEURS', 10, '#140C1C', '#F4F0E8', 540, 1140, ts, tk); punch(ts, 1.1);
    const c = sprite(s.cam, cle(), 9, 540, 950, 5); pop(c, tk);
    plate(s.cam, 'GARDAIENT LES CLÉS', 8, '#F4F0E8', '#C8302E', 540, 1140, tk); punch(tk, 1.16); shake(to, 14, .3); flash(to); }
  { const r = angryPig(9, 'appels'); big(r.s.cam, 'MES APPELS ?!', 10, 'Y', 540, 1135, ww(9, 'appels')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ty = ww(i, '2021'), t8 = ww(i, '85'), tu = ww(i, 'utilisateurs');
    big(s.cam, '2021', 18, 'Y', 540, 680, ty); punch(ty, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, ty); tl.set(gv, { rotation: -25 }, t8 - .1); tl.set(gv, { rotation: 0 }, t8 + .05);
    plate(s.cam, '85 MILLIONS $', 12, '#140C1C', '#F2C94C', 540, 1140, t8, tu); punch(t8, 1.18); shake(t8, 14, .3); flash(t8); rainCoins(s.cam, t8);
    plate(s.cam, 'AUX UTILISATEURS', 9, '#F4F0E8', '#2A4AB0', 540, 1140, tu); punch(tu, 1.1); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const ts = ww(i, 'sans'), tf = ww(i, 'faute');
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05);
    big(s.cam, 'SANS RECONNAÎTRE', 9, 'Y', 540, 680, ts); punch(ts, 1.12);
    plate(s.cam, 'DE FAUTE', 15, '#F4F0E8', '#C8302E', 540, 1140, tf); punch(tf, 1.16); shake(tf, 10, .2); }
  cryPig(12, 'UN SLOGAN ?!', 'slogan');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tc = ww(i, 'cadenas'), tp = ww(i, 'peint'); const lp = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(lp, a0(i) + .05); tl.set(lp, { autoAlpha: 0 }, tc); const l = sprite(s.cam, padlock(), 7, 540, 950, 5); pop(l, tc); tl.set(l, { autoAlpha: 0 }, tp);
    plate(s.cam, 'LE CADENAS', 13, '#140C1C', '#F2C94C', 540, 1140, tc, tp); punch(tc, 1.1);
    const d = sprite(s.cam, porte(), 7, 540, 930, 5); pop(d, tp);
    plate(s.cam, 'PEINT SUR LA PORTE', 8, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); }
  endQ('TU UTILISES ZOOM ?', 13);
})();
