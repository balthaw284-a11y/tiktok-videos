
  // ======================= PLANS v83 : la coche bleue payante =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const badge = () => { const g = grid(22, 22); disc(g, 11, 11, 10, 10, '#3FA9F5'); line(g, 5, 11, 9, 15, 'W'); line(g, 5, 12, 9, 16, 'W'); line(g, 9, 15, 16, 7, 'W'); line(g, 9, 16, 16, 8, 'W'); return outline(g, 'K'); };
  const card = () => { const g = grid(30, 20); rect(g, 0, 0, 30, 20, '#2A4AB0'); rect(g, 0, 4, 30, 3, 'K'); rect(g, 4, 10, 5, 4, 'Y'); rect(g, 12, 15, 14, 1, 'W'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tc = ww(i, 'coche'); const b = sprite(s.cam, badge(), 7, 790, 960, 6); pop(b, tc);
    plate(s.cam, 'LA COCHE BLEUE', 11, '#F4F0E8', '#2A4AB0', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'bleue'), 30); sparks(s.cam, 790, 940, tc, a1(i));
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tv = ww(i, 'vrai');
    plate(s.cam, 'UN VRAI COMPTE', 11, '#140C1C', '#5AA84A', 540, 690, tv); punch(tv, 1.12); jump(v, ww(i, 'comme'), 30); const b = sprite(s.cam, badge(), 6, 820, 960, 6); pop(b, a0(i) + .1); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tc = ww(i, 'coche'); const b = sprite(s.cam, badge(), 9, 540, 950, 5); pop(b, tc); plate(s.cam, 'LA COCHE BLEUE', 11, '#F4F0E8', '#2A4AB0', 540, 1140, tc); punch(tc, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, badge(), 9, 540, 950, 5); const tv = ww(i, 'vérifié');
    plate(s.cam, 'ÇA PROUVAIT', 13, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.1);
    plate(s.cam, 'COMPTE VÉRIFIÉ', 11, '#140C1C', '#5AA84A', 540, 1140, tv); punch(tv, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tv); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tx = ww(i, 'x'), ta = ww(i, "s'achète"), tf = ww(i, 'fin');
    plate(s.cam, 'SUR X', 16, '#F4F0E8', '#140C1C', 540, 690, tx); punch(tx, 1.12); const b = sprite(s.cam, badge(), 7, 540, 950, 5); pop(b, tx); tl.set(b, { autoAlpha: 0 }, ta);
    big(s.cam, "ELLE S'ACHÈTE", 12, 'Y', 540, 900, ta); punch(ta, 1.18); shake(ta, 14, .3); flash(ta); rainCoins(s.cam, ta, 8);
    plate(s.cam, 'DEPUIS FIN 2022', 10, '#140C1C', '#F2C94C', 540, 1140, tf); punch(tf, 1.12); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tn = ww(i, "n'importe"), tp = ww(i, 'payer'), ts = ww(i, 'sans');
    plate(s.cam, 'POUR BRUXELLES', 11, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.08);
    big(s.cam, "N'IMPORTE QUI", 11, 'Y', 540, 900, tn, tp); punch(tn, 1.14);
    const c = sprite(s.cam, card(), 8, 540, 950, 5); pop(c, tp);
    plate(s.cam, 'SANS VÉRIFICATION', 9, '#F4F0E8', '#C8302E', 540, 1140, ts); punch(ts, 1.16); shake(ts, 14, .3); flash(ts); }
  { const r = angryPig(9, "n'importe"); big(r.s.cam, "N'IMPORTE QUI ?!", 9, 'Y', 540, 1135, ww(9, "n'importe")); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const td = ww(i, 'décembre'), te = ww(i, "l'europe"), tm = ww(i, 'millions');
    big(s.cam, 'DÉCEMBRE 2025', 12, 'Y', 540, 680, td); punch(td, 1.12);
    plate(s.cam, "L'EUROPE", 15, '#F4F0E8', '#2A4AB0', 540, 1140, te); punch(te, 1.1); const gv = sprite(s.cam, gavel(), 8, 540, 890, 5); pop(gv, te); tl.set(gv, { autoAlpha: 0 }, tm);
    big(s.cam, '120 MILLIONS €', 11, 'Y', 540, 910, tm); punch(tm, 1.18); shake(tm, 14, .3); flash(tm); rainCoins(s.cam, tm, 10); }
  { const i = 11, s = plan(i); trans(i, 'b'); const tt = ww(i, 'trompe');
    plate(s.cam, 'SELON BRUXELLES', 10, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.08);
    const b = sprite(s.cam, badge(), 9, 540, 950, 5); pop(b, ww(i, 'coche')); tl.set(b, { rotation: -15 }, tt); tl.set(b, { rotation: 15 }, tt + .12); tl.set(b, { rotation: 0 }, tt + .24);
    plate(s.cam, 'TROMPEUSE', 14, '#F4F0E8', '#C8302E', 540, 1140, tt); punch(tt, 1.16); shake(tt, 14, .3); flash(tt); }
  cryPig(12, 'PLUS RIEN ?!', 'rien');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const ti = ww(i, 'identité'), tc = ww(i, 'carte');
    plate(s.cam, 'TON IDENTITÉ', 12, '#F4F0E8', '#2A4AB0', 540, 690, ti); punch(ti, 1.1); const b = sprite(s.cam, badge(), 8, 540, 950, 5); pop(b, ti); tl.set(b, { autoAlpha: 0 }, tc);
    const c = sprite(s.cam, card(), 9, 540, 950, 5); pop(c, tc); sparks(s.cam, 540, 920, tc, a1(i));
    plate(s.cam, 'TA CARTE BANCAIRE', 9, '#140C1C', '#F2C94C', 540, 1140, tc); punch(tc, 1.16); shake(tc, 12, .25); }
  endQ('TU CROIS ENCORE LA COCHE ?', 13);
})();
