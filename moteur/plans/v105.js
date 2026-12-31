
  // ======================= PLANS v105 : les partages flous =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const enveloppe = () => { const g = grid(34, 22); rect(g, 0, 0, 34, 22, '#F4F0E8'); for (let k = 0; k < 11; k++) { rect(g, k * 1.5 | 0, k, 2, 1, '#9A9AAA'); rect(g, 32 - (k * 1.5 | 0), k, 2, 1, '#9A9AAA'); } rect(g, 26, 2, 5, 6, '#C8302E'); return outline(g, 'K'); };
  const bulle = () => { const g = grid(32, 26); rect(g, 0, 0, 32, 20, '#5AA84A'); rect(g, 4, 20, 6, 3, '#5AA84A'); rect(g, 4, 23, 3, 3, '#5AA84A'); rect(g, 4, 5, 24, 2, '#F4F0E8'); rect(g, 4, 10, 18, 2, '#F4F0E8'); rect(g, 4, 15, 10, 1, '#2A5A2A'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tw = ww(i, 'whatsapp'); const p = sprite(s.cam, bulle(), 5, 800, 960, 6); pop(p, ww(i, 'discute'));
    plate(s.cam, 'MES AMIS', 15, '#140C1C', '#5AA84A', 540, 690, ww(i, 'amis')); punch(ww(i, 'amis'), 1.12); jump(v, tw, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tn = ww(i, 'nous');
    plate(s.cam, 'ENTRE NOUS', 13, '#140C1C', '#F2C94C', 540, 690, tn); punch(tn, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(k, a0(i) + .05); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tf = ww(i, 'facteur'); const c = sprite(s.cam, enveloppe(), 6, 540, 950, 5); pop(c, ww(i, 'petit')); plate(s.cam, 'TON FACTEUR', 12, '#140C1C', '#F4F0E8', 540, 1140, tf); punch(tf, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tr = ww(i, 'rien'), tp = ww(i, 'personne');
    const c = sprite(s.cam, enveloppe(), 7, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'NE RACONTAIT', 11, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'RIEN À PERSONNE', 9, '#140C1C', '#5AA84A', 540, 1140, tr); punch(tp, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, tp); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'clairement'), tp = ww(i, 'partages'), tf = ww(i, 'facebook');
    plate(s.cam, 'RÉGULATEUR IRLANDAIS', 6, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const b = sprite(s.cam, bulle(), 6, 540, 950, 5); pop(b, a0(i) + .05);
    plate(s.cam, 'PAS CLAIREMENT', 9, '#F4F0E8', '#C8302E', 540, 1140, tc, tp); punch(tc, 1.12); shake(tc, 10, .25);
    plate(s.cam, 'SES PARTAGES', 12, '#140C1C', '#F2C94C', 540, 1140, tp, tf); punch(tp, 1.12);
    big(s.cam, 'AVEC FACEBOOK', 9, 'Y', 540, 1140, tf); punch(tf, 1.16); flash(tf); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const te = ww(i, "l'enquête"), tn = ww(i, 'non');
    const sv = sprite(s.cam, server(), 6, 540, 950, 5); pop(sv, a0(i) + .05);
    plate(s.cam, "L'ENQUÊTE", 14, '#140C1C', '#F4F0E8', 540, 690, te); punch(te, 1.1);
    plate(s.cam, 'NON-UTILISATEURS', 7, '#F4F0E8', '#C8302E', 540, 1140, tn); punch(tn, 1.16); shake(tn, 12, .3); }
  { const r = angryPig(9, 'clairement'); big(r.s.cam, 'PAS CLAIR ?!', 10, 'Y', 540, 1135, ww(9, 'clairement')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '225'), tw = ww(i, 'whatsapp');
    big(s.cam, 'SEPTEMBRE 2021', 9, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t2 - .1); tl.set(gv, { rotation: 0 }, t2 + .05);
    plate(s.cam, 'WHATSAPP', 15, '#F4F0E8', '#140C1C', 540, 1140, tw, t2); punch(tw, 1.1);
    big(s.cam, '225 MILLIONS €', 9, 'Y', 540, 1140, t2); punch(t2, 1.18); shake(t2, 14, .3); flash(t2); rainCoins(s.cam, t2); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const td = ww(i, 'disproportionnée'), ta = ww(i, 'appel');
    const b = sprite(s.cam, bulle(), 6, 540, 950, 5); pop(b, a0(i) + .05);
    plate(s.cam, 'SELON WHATSAPP', 9, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'DISPROPORTIONNÉE', 7, '#140C1C', '#F4F0E8', 540, 1140, td, ta); punch(td, 1.1);
    plate(s.cam, 'FAIT APPEL', 14, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.14); }
  cryPig(12, 'FAMILLE ?!', 'famille');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tp = ww(i, 'petit'), tv = ww(i, 'vrai'); const b = sprite(s.cam, bulle(), 6, 540, 950, 5); pop(b, a0(i) + .05);
    plate(s.cam, 'LE PETIT TEXTE', 9, '#140C1C', '#F2C94C', 540, 1140, tp, tv); punch(tp, 1.1);
    big(s.cam, 'LE VRAI MESSAGE', 8, 'Y', 540, 1140, tv); punch(tv, 1.18); shake(tv, 14, .3); flash(tv); }
  endQ('TU LIS LES CONDITIONS ?', 13);
})();
