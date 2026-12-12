  // ======================= PLANS v68 : tu paies et tu as la pub =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  const tv = (scr = 'T') => { const g = grid(56, 44); rect(g, 0, 0, 56, 36, 'K'); rect(g, 3, 3, 50, 30, scr); rect(g, 22, 36, 12, 4, 'G'); rect(g, 14, 40, 28, 3, 'G'); return outline(g, 'W'); };
  const crt = () => { const g = grid(50, 44); rect(g, 0, 0, 50, 38, 'D'); rect(g, 4, 4, 32, 28, 'T'); disc(g, 43, 10, 3, 3, 'Y'); disc(g, 43, 20, 3, 3, 'Y'); line(g, 14, 0, 8, -6, 'G'); rect(g, 6, 38, 6, 6, 'D'); rect(g, 38, 38, 6, 6, 'D'); return outline(g); };
  const ad = () => { const g = grid(40, 16); rect(g, 0, 0, 40, 16, 'Y'); rect(g, 3, 4, 6, 8, 'R'); rect(g, 12, 4, 6, 8, 'R'); rect(g, 21, 4, 6, 8, 'R'); rect(g, 30, 4, 6, 8, 'R'); return outline(g, 'K'); };
  const adOn = (p, x, y, t, sc = 4) => { const a = sprite(p, ad(), sc, x, y, 8); pop(a, t); return a; };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 300, 930, a0(i), a1(i)); const t = sprite(s.cam, tv(), 6, 790, 960, 6); pop(t, a0(i) + .1);
    const ts = ww(i, 'série'); plate(s.cam, 'MA SÉRIE', 13, '#140C1C', '#F2C94C', 540, 690, ts); punch(ts, 1.12); jump(v, ts, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); sprite(s.cam, tv(), 5, 800, 980, 5); const tp = ww(i, 'sans');
    plate(s.cam, 'SANS PUB !', 13, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); sparks(s.cam, 800, 960, tp, a1(i)); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const ta = ww(i, 'abonnement'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ta); const c = sprite(s.cam, crt(), 8, 540, 990, 5); pop(c, ww(i, 'payais'));
    plate(s.cam, 'TON ABONNEMENT', 9, '#F4F0E8', '#2A4AB0', 540, 690, ta); punch(ta, 1.1); rainCoins(s.cam, ww(i, 'payais')); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, crt(), 8, 540, 990, 5); const tz = ww(i, 'aucune');
    const k = sprite(s.cam, check(), 8, 780, 1040, 7); pop(k, tz); plate(s.cam, 'ZÉRO PUB', 14, '#140C1C', '#5AA84A', 540, 690, tz); punch(tz, 1.12); sparks(s.cam, 540, 960, tz, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t2 = ww(i, '2022'); big(s.cam, 'NOV. 2022', 14, 'Y', 540, 680, a0(i) + .05, ww(i, 'netflix')); punch(t2, 1.12);
    const tn = ww(i, 'netflix'); plate(s.cam, 'NETFLIX', 14, '#F4F0E8', '#C8302E', 540, 690, tn); punch(tn, 1.1); const t = sprite(s.cam, tv(), 7, 540, 960, 5); pop(t, tn);
    const tp = ww(i, 'pub'); adOn(s.cam, 540, 930, tp, 5); plate(s.cam, 'OFFRE AVEC PUB', 9, '#140C1C', '#F2C94C', 540, 1140, ww(i, 'offre')); shake(tp, 12, .25); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const t9 = ww(i, '9'); big(s.cam, '9 AVRIL 2024', 11, 'Y', 540, 680, t9, ww(i, 'prime')); punch(t9, 1.12);
    const tp = ww(i, 'prime'); plate(s.cam, 'PRIME VIDEO', 12, '#F4F0E8', '#2A4AB0', 540, 690, tp); punch(tp, 1.1); const t = sprite(s.cam, tv(), 7, 540, 960, 5); pop(t, tp);
    const tu = ww(i, 'pub'); [[400, 880], [680, 880], [540, 980], [400, 1040], [680, 1040]].forEach(([x, y], k) => adOn(s.cam, x, y, tu + k * .12, 3));
    const td = ww(i, 'défaut'); plate(s.cam, 'PUB PAR DÉFAUT', 9, '#F4F0E8', '#C8302E', 540, 1140, td); punch(td, 1.16); shake(td, 16, .3); flash(td); }
  { const r = angryPig(9, 'paient'); big(r.s.cam, 'DÉJÀ ?!', 12, 'Y', 540, 1150, ww(9, 'déjà')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const te = ww(i, "l'enlever"); plate(s.cam, "POUR L'ENLEVER", 9, '#140C1C', '#F4F0E8', 540, 690, te); punch(te, 1.1);
    const t = sprite(s.cam, tv(), 6, 540, 900, 5); const a = adOn(s.cam, 540, 880, a0(i), 4); poof(s.cam, 540, 880, te); tl.set(a, { autoAlpha: 0 }, te + .1); tl.set(t, { autoAlpha: 0 }, ww(i, '1'));
    const t1 = ww(i, '1'); big(s.cam, '1,99 €', 16, 'Y', 540, 960, t1); punch(t1, 1.16); shake(t1, 14, .3); rainCoins(s.cam, t1);
    const tm = ww(i, 'mois'); plate(s.cam, 'EN PLUS PAR MOIS', 8, '#F4F0E8', '#C8302E', 540, 1140, tm); punch(tm, 1.12); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const ta = ww(i, 'abonnement'); plate(s.cam, 'TON ABONNEMENT', 9, '#F4F0E8', '#2A4AB0', 540, 690, ta); punch(ta, 1.1);
    const t6 = ww(i, '6'), t8 = ww(i, '8'); big(s.cam, '6,99 €', 16, 'W', 540, 930, t6, t8); punch(t6, 1.1);
    big(s.cam, '8,98 €', 16, 'R', 540, 930, t8); punch(t8, 1.18); shake(t8, 16, .3); flash(t8); sparks(s.cam, 540, 930, t8, a1(i));
    plate(s.cam, 'SANS PUB', 10, '#140C1C', '#5AA84A', 540, 1140, t8); }
  cryPig(12, 'PAYER SANS PUB ?!', 'paie');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const t = sprite(s.cam, tv(), 7, 540, 940, 4); adOn(s.cam, 540, 920, a0(i), 5); const td = ww(i, 'deux');
    plate(s.cam, 'PAYER DEUX FOIS', 9, '#F4F0E8', '#C8302E', 540, 690, td); punch(td, 1.12); shake(td, 12, .25);
    const ta = ww(i, 'argent'), tt = ww(i, 'temps'); plate(s.cam, 'TON ARGENT', 9, '#140C1C', '#F2C94C', 540, 1140, ta, tt); rainCoins(s.cam, ta); punch(ta, 1.1);
    plate(s.cam, 'ET TON TEMPS', 9, '#140C1C', '#F2C94C', 540, 1140, tt); punch(tt, 1.16); flash(tt); }
  endQ('TU SUPPORTES LA PUB ?', 13);
})();
