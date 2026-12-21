
  // ======================= PLANS v85 : le coffre au hasard =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const sword = () => { const g = grid(10, 30); rect(g, 4, 0, 2, 20, '#C0C8D8'); rect(g, 0, 20, 10, 2, 'Y'); rect(g, 4, 22, 2, 6, '#7A5A3A'); return outline(g, 'K'); };
  const cartou = () => { const g = grid(26, 28); rect(g, 0, 0, 26, 28, '#6A6A7A'); rect(g, 3, 3, 20, 14, '#C8302E'); rect(g, 5, 6, 16, 2, 'W'); rect(g, 7, 10, 12, 2, 'Y'); rect(g, 3, 22, 20, 2, 'K'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const to = ww(i, 'objet'); const sw = sprite(s.cam, sword(), 8, 790, 960, 6); pop(sw, to);
    plate(s.cam, 'UN OBJET', 15, '#140C1C', '#F2C94C', 540, 690, to); punch(to, 1.12); jump(v, ww(i, 'jeu'), 30); sparks(s.cam, 790, 900, to, a1(i));
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tc = ww(i, 'choisis');
    plate(s.cam, 'JE CHOISIS', 14, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, ww(i, 'veux')); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tj = ww(i, 'jeu'); const c = sprite(s.cam, cartou(), 8, 540, 950, 5); pop(c, ww(i, 'achetais')); plate(s.cam, 'LE JEU', 16, '#F4F0E8', '#2A4AB0', 540, 1140, tj); punch(tj, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, cartou(), 8, 540, 950, 5); const tt = ww(i, 'tout');
    plate(s.cam, 'COMPLET', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.1);
    plate(s.cam, 'TOUT ÉTAIT DEDANS', 9, '#140C1C', '#5AA84A', 540, 1140, tt); punch(tt, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, ww(i, 'dedans')); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'coffre'), ts = ww(i, 'sans'), tq = ww(i, 'contient');
    plate(s.cam, 'UN COFFRE PAYANT', 10, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.12); const c = sprite(s.cam, chest(), 8, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'SANS SAVOIR', 13, '#F4F0E8', '#C8302E', 540, 1140, ts); punch(ts, 1.12);
    big(s.cam, '?', 20, 'Y', 840, 860, tq); punch(tq, 1.16); shake(tq, 10, .2); }
  { const i = 8, s = plan(i); trans(i, 'f'); const tb = ww(i, 'boîte'), th = ww(i, 'hasard');
    plate(s.cam, 'BOÎTE À BUTIN', 11, '#F4F0E8', '#2A4AB0', 540, 690, tb); punch(tb, 1.1); const c = sprite(s.cam, chest(), 7, 540, 950, 5); pop(c, tb); tl.set(c, { autoAlpha: 0 }, th);
    const d = sprite(s.cam, dice(), 9, 540, 950, 5); pop(d, th); tl.set(d, { rotation: 20 }, th + .1); tl.set(d, { rotation: -20 }, th + .2); tl.set(d, { rotation: 0 }, th + .3);
    plate(s.cam, 'LE HASARD DÉCIDE', 10, '#140C1C', '#F2C94C', 540, 1140, th); punch(th, 1.16); shake(th, 12, .25); flash(th); }
  { const r = angryPig(9, 'surprise'); big(r.s.cam, 'UNE SURPRISE ?!', 10, 'Y', 540, 1135, ww(9, 'surprise')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ta = ww(i, 'avril'), tb = ww(i, 'belgique');
    big(s.cam, 'AVRIL 2018', 15, 'Y', 540, 680, ta); punch(ta, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 940, 5); pop(gv, ta); tl.set(gv, { rotation: -25 }, tb + .3); tl.set(gv, { rotation: 0 }, tb + .45);
    plate(s.cam, 'LA BELGIQUE', 13, '#140C1C', '#F2C94C', 540, 1140, tb); punch(tb, 1.14); flash(tb); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'commission'), tco = ww(i, 'coffres'), ta = ww(i, "d'argent");
    plate(s.cam, 'COMMISSION DES JEUX', 8, '#F4F0E8', '#2A4AB0', 540, 690, tc); punch(tc, 1.08);
    const c = sprite(s.cam, chest(), 8, 540, 950, 5); pop(c, tc);
    plate(s.cam, 'COFFRES PAYANTS', 10, '#140C1C', '#F4F0E8', 540, 1140, tco, ta); punch(tco, 1.1);
    plate(s.cam, "JEUX D'ARGENT", 11, '#F4F0E8', '#C8302E', 540, 1140, ta); punch(ta, 1.18); shake(ta, 14, .3); flash(ta); rainCoins(s.cam, ta, 10); }
  cryPig(12, 'UN CASINO ?!', 'casino');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tc = ww(i, 'casino'), t12 = ww(i, '12'); big(s.cam, 'CASINO', 18, 'Y', 540, 900, tc, t12); punch(tc, 1.14); rainCoins(s.cam, tc, 8);
    const d = sprite(s.cam, dice(), 8, 540, 950, 5); pop(d, t12);
    plate(s.cam, 'DÈS 12 ANS', 14, '#F4F0E8', '#C8302E', 540, 1140, t12); punch(t12, 1.16); shake(t12, 12, .25); flash(t12); }
  endQ('TU AS DÉJÀ ACHETÉ UN COFFRE ?', 13);
})();
