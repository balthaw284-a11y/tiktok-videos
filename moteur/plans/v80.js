  // ======================= PLANS v80 : la livraison à un centime =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const book = () => { const g = grid(26, 32); rect(g, 0, 0, 26, 32, '#2A4AB0'); rect(g, 22, 2, 3, 28, 'W'); rect(g, 4, 6, 14, 3, 'Y'); rect(g, 4, 11, 10, 2, 'W'); rect(g, 0, 0, 3, 32, '#1A2A70'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const b = sprite(s.cam, book(), 7, 790, 980, 6); pop(b, ww(i, 'livre'));
    const tl0 = ww(i, 'livre'); plate(s.cam, 'UN LIVRE EN LIGNE', 10, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); punch(tl0, 1.12); jump(v, ww(i, 'ligne'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tg = ww(i, 'gratuite');
    plate(s.cam, 'LIVRAISON GRATUITE', 9, '#140C1C', '#5AA84A', 540, 690, a0(i) + .05); punch(tg, 1.12); jump(v, ww(i, 'comme'), 30); const c = sprite(s.cam, cart(), 6, 820, 980, 6); pop(c, tg); sparks(s.cam, 820, 960, tg, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const b = sprite(s.cam, book(), 8, 540, 950, 5); pop(b, ww(i, 'cochon')); const tl0 = ww(i, 'librairie'); plate(s.cam, 'EN LIBRAIRIE', 13, '#F4F0E8', '#2A4AB0', 540, 1140, tl0); punch(tl0, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, book(), 8, 540, 950, 5); const tp = ww(i, 'prix');
    plate(s.cam, 'MÊME PRIX', 14, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tp, 1.1);
    const tt = ww(i, 'partout'); plate(s.cam, 'PARTOUT', 14, '#140C1C', '#5AA84A', 540, 1140, tt); punch(tt, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tt); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'amazon'), tc = ww(i, 'centime'); plate(s.cam, 'AMAZON', 14, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); punch(ta, 1.12);
    const c = sprite(s.cam, cart(), 7, 540, 950, 5); pop(c, ta); tl.set(c, { autoAlpha: 0 }, tc);
    big(s.cam, '1 CENTIME', 16, 'Y', 540, 900, tc); punch(tc, 1.18); shake(tc, 14, .3); flash(tc); const g = sprite(s.cam, coinG(), 7, 540, 1080, 6); pop(g, tc); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tf = ww(i, 'france'); plate(s.cam, 'LA FRANCE IMPOSE', 11, '#F4F0E8', '#2A4AB0', 540, 690, tf); punch(tf, 1.1);
    const t3 = ww(i, '3'); big(s.cam, '3 EUROS', 18, 'Y', 540, 920, t3); punch(t3, 1.18); shake(t3, 14, .3); flash(t3);
    const t35 = ww(i, '35'); plate(s.cam, 'SOUS 35 EUROS', 12, '#140C1C', '#F2C94C', 540, 1140, t35); punch(t35, 1.12); }
  { const r = angryPig(9, 'loi'); big(r.s.cam, 'LA LOI ?!', 12, 'Y', 540, 1150, ww(9, 'livraison')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const to = ww(i, 'octobre'); big(s.cam, 'OCTOBRE 2023', 14, 'Y', 540, 680, to); punch(to, 1.12);
    const b = sprite(s.cam, book(), 7, 540, 950, 5); pop(b, to); const tv = ww(i, 'vigueur'); plate(s.cam, 'EN VIGUEUR', 13, '#140C1C', '#5AA84A', 540, 1140, tv); punch(tv, 1.14); const k = sprite(s.cam, check(), 6, 820, 880, 6); pop(k, tv); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const tco = ww(i, 'contesté'), tce = ww(i, 'conseil'), tm = ww(i, 'mai'), tf = ww(i, 'confirmé');
    plate(s.cam, 'AMAZON CONTESTE', 11, '#F4F0E8', '#C8302E', 540, 690, a0(i) + .05, tce); punch(tco, 1.12); shake(tco, 10, .2);
    plate(s.cam, 'MAI 2026', 14, '#140C1C', '#F2C94C', 540, 1140, tm, tf); punch(tm, 1.1);
    plate(s.cam, "CONSEIL D'ÉTAT", 12, '#F4F0E8', '#2A4AB0', 540, 690, tce); punch(tce, 1.1);
    const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, tce); tl.set(gv, { rotation: -25 }, tf + .05); tl.set(gv, { rotation: 0 }, tf + .2);
    plate(s.cam, 'RÈGLE CONFIRMÉE', 11, '#140C1C', '#5AA84A', 540, 1140, tf); punch(tf, 1.16); flash(tf); }
  cryPig(12, 'TROP BEAU ?!', 'beau');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR LA LOI', 13, '#140C1C', '#F2C94C', 540, 690, a0(i) + .05); const b = sprite(s.cam, book(), 8, 540, 950, 4); pop(b, a0(i) + .1);
    const tc = ww(i, 'centime'); const g = sprite(s.cam, coinG(), 6, 820, 880, 6); pop(g, tc);
    const tm = ww(i, 'menaçait'); plate(s.cam, 'MENACE LES LIBRAIRIES', 8, '#F4F0E8', '#C8302E', 540, 1140, tm); punch(tm, 1.16); shake(tm, 14, .3); }
  endQ('TU ACHÈTES TES LIVRES OÙ ?', 13);
})();
