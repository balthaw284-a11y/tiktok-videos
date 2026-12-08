  // ======================= PLANS v60 : tu n'achètes plus, tu loues =======================
  const reader = (on = 1) => { const g = grid(30, 42); rect(g, 0, 0, 30, 42, 'K'); rect(g, 3, 3, 24, 32, on ? 'W' : 'G'); if (on) for (let k = 0; k < 7; k++) rect(g, 6, 7 + k * 4, k % 3 == 2 ? 12 : 18, 2, 'G'); disc(g, 15, 38, 2, 2, 'G'); return outline(g, 'W'); };
  const book = (c = 'R') => { const g = grid(18, 26); rect(g, 0, 0, 18, 26, c); rect(g, 2, 0, 2, 26, 'K'); rect(g, 6, 6, 9, 2, 'Y'); rect(g, 6, 10, 7, 2, 'Y'); return outline(g); };
  const shelf = () => { const g = grid(72, 40); rect(g, 0, 34, 72, 6, 'D'); const c = ['R', 'T', 'Y', 'N', '#9B6BFF', 'R', 'W', 'T', 'Y']; for (let k = 0; k < 9; k++) rect(g, 3 + k * 7.5 | 0, 6 + (k % 3) * 3, 6, 28 - (k % 3) * 3, c[k]); return outline(g); };
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const poof = (p, x, y, t) => { for (let k = 0; k < 4; k++) { const pf = sprite(p, puff(), 6, x + (k % 2 ? -90 : 90), y + (k < 2 ? -60 : 60), 9); tl.set(pf, { autoAlpha: 0 }, 0); tl.set(pf, { autoAlpha: 1 }, t + k * .04); tl.set(pf, { autoAlpha: 0 }, t + .35 + k * .04); } };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i)); const r = sprite(s.cam, reader(), 8, 790, 960, 6);
    const tn = ww(i, 'numérique'); plate(s.cam, 'LIVRE NUMÉRIQUE', 9, '#140C1C', '#F2C94C', 540, 690, tn); punch(tn, 1.12); sparks(s.cam, 790, 940, tn, a1(i)); jump(v, ww(i, 'acheter'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, reader(), 9, 800, 960, 5);
    const tm = ww(i, 'moi'); plate(s.cam, 'À MOI !', 13, '#140C1C', '#5AA84A', 540, 690, tm, ww(i, 'toujours')); punch(tm, 1.1);
    const tt = ww(i, 'toujours'); plate(s.cam, 'POUR TOUJOURS', 10, '#140C1C', '#F2C94C', 540, 690, tt); punch(tt, 1.12); sparks(s.cam, 800, 940, tt, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); sprite(s.cam, shelf(), 11, 540, 990, 5);
    const tl_ = ww(i, 'livre'); const b = sprite(s.cam, book('R'), 8, 540, 760, 7); pop(b, tl_); for (let q = 1; q <= 5; q++) tl.set(b, { y: 760 + q * 30 }, tl_ + .2 + q * .05);
    const te = ww(i, 'étagère'); plate(s.cam, 'SUR TON ÉTAGÈRE', 8, '#140C1C', '#F2C94C', 540, 1140, te); punch(te, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, book('T'), 12, 540, 960, 5); const tp = ww(i, 'personne');
    const pl = sprite(s.cam, padlock(), 6, 700, 1060, 7); pop(pl, tp); plate(s.cam, 'À TOI POUR DE BON', 8, '#F4F0E8', '#5AA84A', 540, 690, tp); punch(tp, 1.1);
    const tr = ww(i, 'reprendre'); const c = sprite(s.cam, check(), 8, 380, 1060, 7); pop(c, tr); sparks(s.cam, 540, 960, tr, a1(i)); punch(tr, 1.12); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const t9 = ww(i, '2009'); big(s.cam, '2009', 16, 'Y', 540, 680, t9, ww(i, 'amazon')); punch(t9, 1.12);
    const ta = ww(i, 'amazon'); plate(s.cam, 'AMAZON', 13, '#140C1C', '#F2A93B', 540, 690, ta, ww(i, '1984')); punch(ta, 1.1);
    const r1 = sprite(s.cam, reader(1), 10, 540, 960, 5); const r0 = sprite(s.cam, reader(0), 10, 540, 960, 5); const te = ww(i, 'effacé'); tl.set(r0, { autoAlpha: 0 }, 0); tl.set(r0, { autoAlpha: 1 }, te); tl.set(r1, { autoAlpha: 0 }, te);
    poof(s.cam, 540, 960, te); plate(s.cam, 'EFFACÉ À DISTANCE', 7, '#F4F0E8', '#C8302E', 540, 1140, te); punch(te, 1.16); shake(te, 16, .3); flash(te);
    const t8 = ww(i, '1984'); plate(s.cam, 'LE LIVRE 1984', 10, '#F4F0E8', '#2A4AB0', 540, 690, t8); punch(t8, 1.1); }
  { const i = 8, s = plan(i, shop); trans(i, 'f'); sprite(s.cam, reader(0), 10, 540, 960, 4); const tr = ww(i, 'rembours');
    plate(s.cam, 'REMBOURSÉS', 12, '#140C1C', '#5AA84A', 540, 690, tr); rainCoins(s.cam, tr + .1); punch(tr, 1.1);
    const td = ww(i, 'disparu'); plate(s.cam, 'LIVRE DISPARU', 10, '#F4F0E8', '#C8302E', 540, 1140, td); punch(td, 1.16); shake(td, 14, .3); }
  { const r = angryPig(9, 'reprennent'); big(r.s.cam, 'MES ACHATS ?!', 11, 'Y', 540, 1150, ww(9, 'reprennent')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t4 = ww(i, '2024'); big(s.cam, '2024', 16, 'Y', 540, 680, t4, ww(i, 'ubisoft')); punch(t4, 1.12);
    const tu = ww(i, 'ubisoft'); plate(s.cam, 'UBISOFT', 12, '#F4F0E8', '#2A4AB0', 540, 690, tu); punch(tu, 1.1);
    const g = sprite(s.cam, console_(), 9, 540, 980, 5); const tc = ww(i, 'crew'); plate(s.cam, 'THE CREW', 9, '#140C1C', '#F2C94C', 540, 860, tc); punch(tc, 1.08);
    const tf = ww(i, 'fermé'); plate(s.cam, 'JEU FERMÉ', 11, '#F4F0E8', '#C8302E', 540, 1140, tf, ww(i, 'retiré')); punch(tf, 1.14); shake(tf, 12, .25);
    const tr = ww(i, 'retiré'); const pl = sprite(s.cam, padlock(), 7, 540, 990, 8); pop(pl, tr); plate(s.cam, 'LICENCES RETIRÉES', 7, '#F4F0E8', '#C8302E', 540, 1140, tr); punch(tr, 1.14); flash(tr); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const t5 = ww(i, '2025'); big(s.cam, '2025', 16, 'Y', 540, 680, t5, ww(i, 'amazon')); punch(t5, 1.12);
    const ta = ww(i, 'amazon'); plate(s.cam, 'KINDLE', 13, '#140C1C', '#F2A93B', 540, 690, ta); punch(ta, 1.1); sprite(s.cam, laptop(1), 9, 540, 990, 5);
    const tt = ww(i, 'téléchargement'); plate(s.cam, 'TÉLÉCHARGEMENT', 9, '#140C1C', '#F4F0E8', 540, 1140, tt, ww(i, 'ordinateur')); punch(tt, 1.08);
    const tx = ww(i, 'ordinateur'); big(s.cam, 'X', 34, 'R', 540, 960, tx); plate(s.cam, 'SUPPRIMÉ', 13, '#F4F0E8', '#C8302E', 540, 1140, tx); punch(tx, 1.16); shake(tx, 16, .3); }
  cryPig(12, 'JE LOUE ?!', 'loue');
  winkPlan(13);
  { const i = 14, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); const tp = ww(i, 'produit'); plate(s.cam, 'UN PRODUIT', 12, '#140C1C', '#F4F0E8', 540, 690, tp); punch(tp, 1.1); sprite(s.cam, book('R'), 9, 540, 960, 4);
    const tq = ww(i, 'permission'); big(s.cam, 'X', 30, 'R', 540, 690, tp + .5); const tk = sprite(s.cam, ticket(), 9, 540, 960, 6); pop(tk, tq);
    plate(s.cam, 'UNE PERMISSION', 9, '#F4F0E8', '#C8302E', 540, 1140, tq); punch(tq, 1.14); shake(tq, 12, .25); sparks(s.cam, 540, 960, tq, a1(i)); }
  endQ('TU ACHÈTES EN NUMÉRIQUE ?', 13);
})();
