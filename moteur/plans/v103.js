
  // ======================= PLANS v103 : les ados affichés =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const carnet = () => { const g = grid(24, 30); rect(g, 0, 0, 24, 30, '#2A4AB0'); rect(g, 3, 3, 18, 24, '#F4F0E8'); for (let y = 6; y < 26; y += 4) rect(g, 5, y, 14, 1, '#5A5A6A'); rect(g, 0, 4, 2, 2, 'Y'); rect(g, 0, 12, 2, 2, 'Y'); rect(g, 0, 20, 2, 2, 'Y'); return outline(g, 'K'); };
  const affiche = () => { const g = grid(26, 32); rect(g, 0, 0, 26, 32, '#F2C94C'); rect(g, 7, 3, 12, 10, '#F2A0A0'); rect(g, 10, 6, 2, 2, 'K'); rect(g, 15, 6, 2, 2, 'K'); rect(g, 3, 16, 20, 2, 'K'); rect(g, 3, 21, 20, 2, '#C8302E'); rect(g, 3, 26, 14, 2, 'K'); rect(g, 12, 0, 2, 2, '#C8302E'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tq = ww(i, 'quinze'); const p = sprite(s.cam, phone(), 4, 800, 960, 6); pop(p, ww(i, 'instagram'));
    plate(s.cam, '15 ANS', 15, '#140C1C', '#F2C94C', 540, 690, tq); punch(tq, 1.12); jump(v, tq, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'privées');
    plate(s.cam, 'INFOS PRIVÉES', 10, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(k, tp); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tn = ww(i, 'numéro'); const c = sprite(s.cam, carnet(), 6, 540, 950, 5); pop(c, ww(i, 'petit')); plate(s.cam, 'TON NUMÉRO', 13, '#140C1C', '#F4F0E8', 540, 1140, tn); punch(tn, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tc = ww(i, 'carnet'), tp = ww(i, 'copains');
    const c = sprite(s.cam, carnet(), 7, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'LE CARNET', 14, '#140C1C', '#F4F0E8', 540, 690, tc); punch(tc, 1.1);
    plate(s.cam, 'DE TES COPAINS', 9, '#140C1C', '#5AA84A', 540, 1140, tp); punch(tp, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t1 = ww(i, '13'), tp = ww(i, 'professionnels');
    plate(s.cam, 'INSTAGRAM', 14, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05, t1); punch(a0(i) + .05, 1.1);
    big(s.cam, 'DE 13 À 17 ANS', 9, 'Y', 540, 680, t1); punch(t1, 1.14);
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'COMPTES PRO', 11, '#140C1C', '#F2C94C', 540, 1140, tp); punch(tp, 1.12); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tc = ww(i, 'courriel'), tt = ww(i, 'téléphone'), ta = ww(i, 'affichés'), tp = ww(i, 'public');
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05); tl.set(p, { autoAlpha: 0 }, ta);
    const af = sprite(s.cam, affiche(), 6, 540, 950, 5); pop(af, ta);
    plate(s.cam, 'COURRIEL', 15, '#140C1C', '#F4F0E8', 540, 690, tc, tt); punch(tc, 1.1);
    plate(s.cam, 'TÉLÉPHONE', 14, '#140C1C', '#F4F0E8', 540, 690, tt); punch(tt, 1.1);
    plate(s.cam, 'EN PUBLIC', 15, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); }
  { const r = angryPig(9, 'public'); big(r.s.cam, 'EN PUBLIC ?!', 10, 'Y', 540, 1135, ww(9, 'public')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ti = ww(i, "l'irlande"), t4 = ww(i, '405');
    big(s.cam, 'SEPTEMBRE 2022', 9, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t4 - .1); tl.set(gv, { rotation: 0 }, t4 + .05);
    plate(s.cam, "L'IRLANDE", 14, '#F4F0E8', '#2A4AB0', 540, 1140, ti, t4); punch(ti, 1.1);
    big(s.cam, '405 MILLIONS €', 9, 'Y', 540, 1140, t4); punch(t4, 1.18); shake(t4, 14, .3); flash(t4); rainCoins(s.cam, t4); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'coopéré'), te = ww(i, 'examine');
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'SELON META', 13, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'A COOPÉRÉ', 14, '#140C1C', '#F4F0E8', 540, 1140, tc, te); punch(tc, 1.1);
    plate(s.cam, 'EXAMINE LA DÉCISION', 6, '#140C1C', '#F2C94C', 540, 1140, te); punch(te, 1.12); }
  cryPig(12, 'TOUS ?!', 'tous');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tp = ww(i, 'profil'), ta = ww(i, 'affiche'); const af = sprite(s.cam, affiche(), 6, 540, 950, 5); pop(af, ta); const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05); tl.set(p, { autoAlpha: 0 }, ta);
    plate(s.cam, 'TON PROFIL', 13, '#140C1C', '#F2C94C', 540, 1140, tp, ta); punch(tp, 1.1);
    big(s.cam, 'UNE AFFICHE', 11, 'Y', 540, 1140, ta); punch(ta, 1.18); shake(ta, 14, .3); flash(ta); }
  endQ('TON COMPTE EST PRIVÉ ?', 13);
})();
