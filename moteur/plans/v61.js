  // ======================= PLANS v61 : le gratuit devient payant =======================
  const fb = () => { const g = grid(24, 24); rect(g, 0, 0, 24, 24, '#2A4AB0'); rect(g, 12, 5, 3, 19, 'W'); rect(g, 12, 4, 7, 3, 'W'); rect(g, 9, 10, 10, 3, 'W'); return outline(g); };
  const badge = () => { const g = grid(22, 22); disc(g, 11, 11, 11, 11, '#3B8BEB'); line(g, 6, 11, 9, 14, 'W'); line(g, 9, 14, 16, 7, 'W'); line(g, 6, 12, 9, 15, 'W'); line(g, 9, 15, 16, 8, 'W'); return outline(g); };
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); sprite(s.cam, phone('T'), 8, 790, 960, 5); const f = sprite(s.cam, fb(), 5, 790, 930, 7); pop(f, a0(i) + .1);
    const tg = ww(i, 'gratuit'); plate(s.cam, 'GRATUIT !', 13, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); sparks(s.cam, 790, 940, tg, a1(i), 'N'); jump(v, tg, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, fb(), 8, 800, 960, 5);
    const tt = ww(i, 'toujours'); plate(s.cam, 'POUR TOUJOURS', 10, '#140C1C', '#F2C94C', 540, 690, tt); punch(tt, 1.12); sparks(s.cam, 800, 940, tt, a1(i)); jump(v, ww(i, 'gratuit'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); sprite(s.cam, laptop(1), 10, 540, 990, 5); const f = sprite(s.cam, fb(), 4, 540, 950, 7);
    const tp = ww(i, 'page'); pop(f, tp); plate(s.cam, "PAGE D'ACCUEIL", 9, '#F4F0E8', '#2A4AB0', 540, 1140, tp); punch(tp, 1.1); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, fb(), 12, 540, 960, 5); const tg = ww(i, 'gratuit');
    plate(s.cam, "C'EST GRATUIT", 10, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); const tr = ww(i, 'restera');
    plate(s.cam, 'ET ÇA LE RESTERA TOUJOURS', 6, '#140C1C', '#F2C94C', 540, 1140, tr); punch(tr, 1.12); sparks(s.cam, 540, 960, tr, a1(i)); const c = sprite(s.cam, check(), 6, 820, 860, 8); pop(c, ww(i, 'toujours')); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t9 = ww(i, '2019'); big(s.cam, '2019', 16, 'Y', 540, 680, t9); punch(t9, 1.12); sprite(s.cam, laptop(1), 10, 540, 990, 5);
    const td = ww(i, 'disparu'); plate(s.cam, "C'EST GRATUIT", 10, '#140C1C', '#5AA84A', 540, 1140, a0(i) + .1, td); poof(s.cam, 540, 1140, td);
    plate(s.cam, 'PHRASE DISPARUE', 9, '#F4F0E8', '#C8302E', 540, 1140, td + .05); punch(td, 1.16); shake(td, 14, .3); flash(td); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const t3 = ww(i, '2023'); big(s.cam, '2023', 16, 'Y', 540, 680, t3, ww(i, 'meta')); punch(t3, 1.12);
    const tm = ww(i, 'meta'); plate(s.cam, 'META', 14, '#F4F0E8', '#2A4AB0', 540, 690, tm); punch(tm, 1.1);
    const te = ww(i, 'europe'); const fl = sprite(s.cam, euFlag(), 9, 540, 960, 4); pop(fl, te);
    const ta = ww(i, 'abonnement'); plate(s.cam, 'ABONNEMENT', 12, '#140C1C', '#F2C94C', 540, 1140, ta, ww(i, 'sans')); punch(ta, 1.12);
    const ts = ww(i, 'sans'); plate(s.cam, 'SANS PUB', 13, '#F4F0E8', '#C8302E', 540, 1140, ts); punch(ts, 1.14); shake(ts, 12, .25); }
  { const r = angryPig(9, 'payer'); big(r.s.cam, 'PAYER ?!', 14, 'Y', 540, 1150, ww(9, 'payer')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); sprite(s.cam, laptop(1), 9, 540, 1000, 4); const tn = a0(i) + .05;
    plate(s.cam, '9,99 €', 16, '#F4F0E8', '#C8302E', 540, 960, tn); rainCoins(s.cam, tn + .1); punch(tn, 1.16); shake(tn, 14, .3);
    big(s.cam, 'PAR MOIS', 11, 'Y', 540, 1140, ww(i, 'mois')); punch(ww(i, 'mois'), 1.1); plate(s.cam, 'AU DÉBUT', 11, '#140C1C', '#F4F0E8', 540, 690, ww(i, 'début')); punch(ww(i, 'début'), 1.08); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const tw = ww(i, 'twitter'); plate(s.cam, 'TWITTER', 13, '#F4F0E8', '#3B8BEB', 540, 690, tw); punch(tw, 1.1);
    const tb = ww(i, 'badge'); const b = sprite(s.cam, badge(), 11, 540, 960, 5); pop(b, tb); sparks(s.cam, 540, 960, tb, ww(i, 'disparu'));
    const tg = ww(i, 'gratuit'); plate(s.cam, 'GRATUIT', 13, '#140C1C', '#5AA84A', 540, 1140, tg, ww(i, 'disparu')); punch(tg, 1.1);
    const td = ww(i, 'disparu'); tl.set(b, { autoAlpha: 0 }, td); poof(s.cam, 540, 960, td); plate(s.cam, '2023 : RETIRÉ', 11, '#F4F0E8', '#C8302E', 540, 1140, td, ww(i, 'paie')); punch(td, 1.14); shake(td, 12, .25);
    const tp = ww(i, 'paie'); tl.set(b, { autoAlpha: 1, scale: 1.5 }, tp); tl.set(b, { scale: 1 }, tp + .08); plate(s.cam, 'PAYANT', 14, '#140C1C', '#F2C94C', 540, 1140, tp); rainCoins(s.cam, tp); punch(tp, 1.16); }
  cryPig(12, 'DEVIENT PAYANT', 'payant');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); sprite(s.cam, phone('T'), 10, 540, 980, 4); const f = sprite(s.cam, fb(), 6, 540, 950, 6); pop(f, a0(i) + .1);
    const tp = ww(i, 'produit'); plate(s.cam, 'TOI : LE PRODUIT', 9, '#140C1C', '#F2C94C', 540, 690, tp); punch(tp, 1.12); jump(f, tp, 30);
    const tq = ww(i, 'paies'); plate(s.cam, 'ET TU PAIES', 12, '#F4F0E8', '#C8302E', 540, 1140, tq); rainCoins(s.cam, tq); punch(tq, 1.16); shake(tq, 14, .3); }
  endQ('TU PAIERAIS FACEBOOK ?', 13);
})();
