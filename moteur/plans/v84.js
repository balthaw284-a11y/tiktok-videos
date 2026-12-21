
  // ======================= PLANS v84 : l'antivirus qui vendait l'historique =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const shield = () => { const g = grid(20, 24); poly(g, [[0, 0], [20, 0], [20, 12], [10, 24], [0, 12]], '#2A8A4A'); rect(g, 8, 4, 4, 12, 'W'); rect(g, 4, 8, 12, 4, 'W'); return outline(g, 'K'); };
  const virus = () => { const g = grid(18, 18); disc(g, 9, 9, 6, 6, '#5AA84A'); rect(g, 8, 0, 2, 3, '#5AA84A'); rect(g, 8, 15, 2, 3, '#5AA84A'); rect(g, 0, 8, 3, 2, '#5AA84A'); rect(g, 15, 8, 3, 2, '#5AA84A'); rect(g, 6, 7, 2, 2, 'K'); rect(g, 10, 7, 2, 2, 'K'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const ta = ww(i, 'antivirus'); const b = sprite(s.cam, shield(), 7, 790, 960, 6); pop(b, ta);
    plate(s.cam, 'ANTIVIRUS GRATUIT', 9, '#140C1C', '#F2C94C', 540, 690, ta); punch(ww(i, 'gratuit'), 1.12); jump(v, ww(i, 'gratuit'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'protège');
    plate(s.cam, 'IL ME PROTÈGE', 11, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const b = sprite(s.cam, shield(), 6, 820, 960, 6); pop(b, tp); sparks(s.cam, 820, 940, tp, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const ta = ww(i, 'antivirus'); const b = sprite(s.cam, shield(), 8, 540, 950, 5); pop(b, ww(i, 'cochon')); plate(s.cam, 'TON ANTIVIRUS', 11, '#F4F0E8', '#2A4AB0', 540, 1140, ta); punch(ta, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const ts = ww(i, 'seulement'), tv = ww(i, 'virus');
    plate(s.cam, 'SEULEMENT', 14, '#140C1C', '#F4F0E8', 540, 690, ts); punch(ts, 1.1);
    const vr = sprite(s.cam, virus(), 9, 540, 950, 5); pop(vr, tv); plate(s.cam, 'LES VIRUS', 14, '#140C1C', '#5AA84A', 540, 1140, tv); punch(tv, 1.14); shake(tv, 10, .2); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ty = ww(i, '2014'), tf = ww(i, 'ftc'), ta = ww(i, 'avast'), th = ww(i, "l'historique");
    big(s.cam, '2014-2020', 15, 'Y', 540, 680, ty, ta); punch(ty, 1.1); const sh = sprite(s.cam, shield(), 7, 540, 950, 5); pop(sh, a0(i) + .05); tl.set(sh, { autoAlpha: 0 }, ta);
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 1140, tf, th); punch(tf, 1.1);
    plate(s.cam, 'AVAST', 16, '#140C1C', '#F2C94C', 540, 690, ta); punch(ta, 1.14); const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, ta);
    plate(s.cam, "L'HISTORIQUE", 12, '#F4F0E8', '#C8302E', 540, 1140, th); punch(th, 1.16); shake(th, 12, .25); flash(th); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tj = ww(i, 'jumpshot'), tv = ww(i, 'vendu'), tc = ww(i, '100');
    plate(s.cam, 'SA FILIALE', 14, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05, tj); punch(a0(i) + .1, 1.08);
    plate(s.cam, 'JUMPSHOT', 14, '#F4F0E8', '#2A4AB0', 540, 690, tj); punch(tj, 1.1); const sv = sprite(s.cam, server(), 5, 540, 950, 5); pop(sv, tj); tl.set(sv, { autoAlpha: 0 }, tv);
    big(s.cam, 'VENDU', 18, 'Y', 540, 900, tv); punch(tv, 1.18); shake(tv, 14, .3); flash(tv); rainCoins(s.cam, tv, 10);
    plate(s.cam, '+100 ENTREPRISES', 10, '#140C1C', '#F2C94C', 540, 1140, tc); punch(tc, 1.12); }
  { const r = angryPig(9, 'vendait'); big(r.s.cam, 'MON ANTIVIRUS ?!', 10, 'Y', 540, 1135, ww(9, 'vendait')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ty = ww(i, '2024'), tac = ww(i, 'accepte'), t16 = ww(i, '16');
    big(s.cam, '2024', 18, 'Y', 540, 680, ty); punch(ty, 1.12); const sh = sprite(s.cam, shield(), 7, 540, 950, 5); pop(sh, ty); tl.set(sh, { autoAlpha: 0 }, t16);
    plate(s.cam, 'AVAST PAIE', 14, '#140C1C', '#F2C94C', 540, 1140, tac); punch(tac, 1.1);
    big(s.cam, '16,5 MILLIONS $', 10, 'Y', 540, 910, t16); punch(t16, 1.18); shake(t16, 14, .3); flash(t16); rainCoins(s.cam, t16, 10); }
  { const i = 11, s = plan(i); trans(i, 'b'); const td = ww(i, 'droit'), tv = ww(i, 'vendre'), tp = ww(i, 'pub');
    plate(s.cam, 'PLUS LE DROIT', 11, '#F4F0E8', '#C8302E', 540, 690, td); punch(td, 1.12); shake(td, 10, .2);
    const p = sprite(s.cam, padlock(), 8, 540, 950, 5); pop(p, tv);
    plate(s.cam, 'VENDRE POUR LA PUB', 8, '#140C1C', '#F4F0E8', 540, 1140, tv); punch(tp, 1.12); }
  cryPig(12, "L'ESPION ?!", "l'espion");
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tg = ww(i, 'gratuit'), tp = ww(i, 'produit'); big(s.cam, 'GRATUIT', 16, 'Y', 540, 900, tg, tp); punch(tg, 1.12);
    const v = actor(s.cam, pig, 7, 540, 930, tp, a1(i) + 1); 
    plate(s.cam, 'LE PRODUIT : TOI', 10, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 12, .25); flash(tp); }
  endQ('TON ANTIVIRUS EST GRATUIT ?', 13);
})();
