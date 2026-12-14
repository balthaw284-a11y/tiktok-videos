  // ======================= PLANS v72 : gratuit ? pas vraiment =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  const button = () => { const g = grid(30, 22); rect(g, 0, 14, 30, 8, 'G'); disc(g, 15, 10, 11, 8, 'R'); rect(g, 9, 6, 6, 2, 'W'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const p = sprite(s.cam, pad(), 6, 790, 1000, 6); pop(p, a0(i) + .1);
    const tg = ww(i, 'gratuit'); plate(s.cam, 'GRATUIT !', 14, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12); jump(v, tg, 30); sparks(s.cam, 790, 980, tg, a1(i));
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const c = sprite(s.cam, coinG(), 7, 800, 980, 5); pop(c, a0(i) + .05); const tj = ww(i, 'jamais');
    plate(s.cam, 'JAMAIS RIEN', 12, '#140C1C', '#F2C94C', 540, 690, tj); punch(tj, 1.12); poof(s.cam, 800, 980, tj + .2); tl.set(c, { autoAlpha: 0 }, tj + .2); jump(v, ww(i, 'comme'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const ta = ww(i, 'achetais'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1, ww(i, 'fois')); const b = sprite(s.cam, gbox('R'), 8, 540, 990, 5); pop(b, ta);
    const tf = ww(i, 'fois'); plate(s.cam, 'ACHETÉ UNE FOIS', 9, '#F4F0E8', '#2A4AB0', 540, 690, tf); punch(tf, 1.1); rainCoins(s.cam, ta, 6); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const c = sprite(s.cam, chest(1), 8, 540, 990, 5); pop(c, a0(i) + .05); const tt = ww(i, 'tout');
    plate(s.cam, 'TOUT DEDANS', 12, '#140C1C', '#5AA84A', 540, 690, tt); punch(tt, 1.12); sparks(s.cam, 540, 960, tt, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tf = ww(i, 'fortnite'); plate(s.cam, 'FORTNITE GRATUIT', 8, '#140C1C', '#5AA84A', 540, 690, tf); punch(tf, 1.1);
    const tt = ww(i, 'tenues'), td = ww(i, 'danses'); const sh = sprite(s.cam, shirt(), 7, 400, 960, 5); pop(sh, tt); const sh2 = sprite(s.cam, shirt(), 7, 680, 960, 5); pop(sh2, td);
    const tp = ww(i, 'payantes'); plate(s.cam, 'TENUES PAYANTES', 9, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 14, .3); rainCoins(s.cam, tp); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); const t8 = ww(i, '2018'), t9 = ww(i, '9'); big(s.cam, '2018-2019', 12, 'Y', 540, 680, t8); punch(t8, 1.12);
    big(s.cam, '9 MILLIARDS', 11, 'W', 540, 930, t9); punch(t9, 1.18); shake(t9, 16, .3); flash(t9); rainCoins(s.cam, t9, 14);
    const td = ww(i, 'dollars'); plate(s.cam, 'DE DOLLARS', 9, '#140C1C', '#F2C94C', 540, 1140, td); }
  { const r = angryPig(9, 'milliards'); big(r.s.cam, 'AVEC DES TENUES ?!', 7, 'Y', 540, 1150, ww(9, 'avec')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '2022'); big(s.cam, '2022', 16, 'Y', 540, 680, t2, ww(i, 'epic')); punch(t2, 1.12);
    const te = ww(i, 'epic'); plate(s.cam, 'EPIC REMBOURSE', 9, '#F4F0E8', '#2A4AB0', 540, 690, te); punch(ww(i, 'rembourser'), 1.1);
    const t5 = ww(i, '245'); big(s.cam, '245 MILLIONS', 10, 'Y', 540, 940, t5); punch(t5, 1.18); shake(t5, 16, .3); flash(t5); rainCoins(s.cam, t5);
    const td = ww(i, 'dollars'); plate(s.cam, 'DE DOLLARS', 11, '#140C1C', '#F2C94C', 540, 1140, td); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const tr = ww(i, 'régulateur'); plate(s.cam, 'SELON LE RÉGULATEUR', 7, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tr, 1.1);
    const b = sprite(s.cam, button(), 9, 540, 950, 5); pop(b, tr); const tp = ww(i, 'payaient'); for (let k = 0; k < 3; k++) { tl.set(b, { scaleY: .7 }, tp + k * .3); tl.set(b, { scaleY: 1 }, tp + k * .3 + .12); }
    plate(s.cam, 'PAYÉ SANS LE VOULOIR', 7, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 14, .3); rainCoins(s.cam, tp); }
  cryPig(12, 'PLUS CHER ?!', 'cher');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tg = ww(i, 'gratuit'); const b = sprite(s.cam, gbox('N'), 7, 380, 960, 4); pop(b, ww(i, 'jeu'));
    plate(s.cam, 'JEU GRATUIT', 12, '#140C1C', '#5AA84A', 540, 690, tg); punch(tg, 1.12);
    const tb = ww(i, 'boutique'); const c = sprite(s.cam, cart(), 7, 700, 980, 5); pop(c, tb); plate(s.cam, 'BOUTIQUE PAYANTE', 8, '#F4F0E8', '#C8302E', 540, 1140, tb); punch(tb, 1.16); shake(tb, 14, .3); rainCoins(s.cam, tb); }
  endQ('TU ACHÈTES DES TENUES ?', 13);
})();
