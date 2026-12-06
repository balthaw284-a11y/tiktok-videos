  // ======================= PLANS v57 : objets morts quand le serveur ferme =======================
  const hub = (on = 1) => { const g = grid(30, 30); disc(g, 15, 15, 14, 14, 'h'); disc(g, 15, 15, 11, 11, 'w'); disc(g, 15, 15, 4, 4, on ? 'N' : 'R'); return outline(g); };
  const radio = () => { const g = grid(44, 30); rect(g, 0, 6, 44, 24, 'D'); rect(g, 0, 6, 44, 3, 'd'); disc(g, 12, 18, 8, 8, 'b'); for (let k = 0; k < 4; k++) rect(g, 6, 13 + k * 3, 12, 1, 'D'); rect(g, 26, 12, 14, 6, 'Y'); disc(g, 30, 24, 2, 2, 'K'); disc(g, 37, 24, 2, 2, 'K'); line(g, 30, 6, 40, 0, 'g'); return outline(g); };
  const tomb = () => { const g = grid(26, 32); rect(g, 2, 10, 22, 22, 'g'); disc(g, 13, 10, 11, 9, 'g'); rect(g, 11, 8, 4, 14, 'h'); rect(g, 7, 12, 12, 4, 'h'); rect(g, 0, 29, 26, 3, 'N'); return outline(g); };
  const auto = () => { const g = grid(70, 30); poly(g, [[4, 14], [16, 14], [24, 4], [48, 4], [58, 14], [68, 16], [68, 24], [2, 24]], 'T'); rect(g, 26, 6, 9, 8, 'W'); rect(g, 37, 6, 9, 8, 'W'); disc(g, 16, 25, 5, 5, 'K'); disc(g, 52, 25, 5, 5, 'K'); return outline(g); };
  const wire = (p, x0, x1, y, t, cut) => { const w = el(p, `<div style="width:${x1 - x0}px;height:10px;background:#F2C94C;border:4px solid #140C1C"></div>`, { x: (x0 + x1) / 2, y, z: 4 }); tl.set(w, { autoAlpha: 0 }, 0); tl.set(w, { autoAlpha: 1 }, t); if (cut) { tl.set(w, { autoAlpha: 0 }, cut); } return w; };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i), { mood: 1 }); const h1 = sprite(s.cam, hub(1), 8, 790, 980, 6); const h0 = sprite(s.cam, hub(0), 8, 790, 980, 6);
    const te = ww(i, 'éteint'); tl.set(h0, { autoAlpha: 0 }, 0); for (let k = 0; k < 4; k++) tl.set(h0, { autoAlpha: k % 2 ? 0 : 1 }, te + k * .08); tl.set(h0, { autoAlpha: 1 }, te + .35);
    big(s.cam, 'ÉTEINT !', 14, '#C8302E', 540, 690, te); punch(te, 1.16); shake(te, 16, .3);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); sprite(s.cam, hub(0), 7, 800, 980, 5); const tp = ww(i, 'payé');
    plate(s.cam, 'PAYÉ', 14, '#140C1C', '#5AA84A', 800, 760, tp); punch(tp, 1.1); rainCoins(s.cam, tp, 6); big(s.cam, 'À MOI !', 13, 'Y', 540, 1170, ww(i, 'moi')); punch(ww(i, 'moi'), 1.1); jump(v, ww(i, 'grave'), 30); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); const rd = sprite(s.cam, radio(), 11, 540, 1000, 5);
    const tm = ww(i, 'marchait'); for (let k = 0; k < 6; k++) { const n = el(s.cam, pxText('+', 8, 'Y').svg, { x: 640 + k * 30, y: 820, z: 7 }); tl.set(n, { autoAlpha: 0 }, 0); tl.set(n, { autoAlpha: 1, y: 820 }, tm + k * .15); tl.set(n, { y: 760 - k * 10 }, tm + k * .15 + .1); tl.set(n, { autoAlpha: 0 }, tm + k * .15 + .3); }
    plate(s.cam, 'ÇA MARCHE', 11, '#F4F0E8', '#5AA84A', 540, 1170, tm); punch(tm, 1.1); zoomSteps(s, a0(i), a1(i), 1, 1.1); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, radio(), 11, 540, 1000, 5); const tc = ww(i, 'cassé');
    plate(s.cam, "TANT QUE C'EST PAS CASSÉ", 6, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); punch(a0(i) + .1, 1.1); big(s.cam, '10 ANS, 20 ANS', 7, 'W', 540, 1170, tc); punch(tc, 1.12); sparks(s.cam, 540, 960, tc, a1(i)); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const sv = sprite(s.cam, server(), 7, 800, 960, 5); const hb = sprite(s.cam, hub(1), 6, 260, 980, 5); const td = ww(i, 'dépendent');
    wire(s.cam, 330, 700, 980, td); plate(s.cam, 'SERVEURS DE LA MARQUE', 6, '#140C1C', '#F2C94C', 540, 690, ww(i, 'serveurs')); punch(ww(i, 'serveurs'), 1.1); big(s.cam, 'DÉPENDANT', 11, 'Y', 540, 1170, td); punch(td, 1.12); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); big(s.cam, '2016', 16, 'Y', 540, 680, ww(i, '2016'), ww(i, 'nest')); punch(ww(i, '2016'), 1.12); plate(s.cam, 'NEST (GOOGLE)', 10, '#F4F0E8', '#2A4AB0', 540, 680, ww(i, 'nest'));
    const sv = sprite(s.cam, server(), 7, 800, 960, 5); const h1 = sprite(s.cam, hub(1), 6, 260, 980, 5); const tc = ww(i, 'coupé'); wire(s.cam, 330, 700, 980, a0(i), tc); ledsOff(sv, tc, .04);
    const h0 = sprite(s.cam, hub(0), 6, 260, 980, 6); tl.set(h0, { autoAlpha: 0 }, 0); tl.set(h0, { autoAlpha: 1 }, tc + .1); punch(tc, 1.16); shake(tc, 16, .3); flash(tc);
    plate(s.cam, 'REVOLV : 300 DOLLARS', 7, '#F4F0E8', '#C8302E', 540, 1170, ww(i, 'revolv')); }
  { const r = angryPig(9, 'payés'); big(r.s.cam, 'PAYÉS !', 13, 'Y', 540, 1150, ww(9, 'payés')); }
  { const i = 10, s = plan(i, shop); trans(i, 's'); big(s.cam, 'FIN 2024', 13, 'Y', 540, 680, ww(i, 'fin'), ww(i, 'spotify')); plate(s.cam, 'SPOTIFY', 13, '#140C1C', '#5AA84A', 540, 680, ww(i, 'spotify'));
    const au = sprite(s.cam, auto(), 9, 540, 1010, 4); const bx = sprite(s.cam, hub(1), 4, 560, 960, 6); const td = ww(i, 'désactivé'); const b0 = sprite(s.cam, hub(0), 4, 560, 960, 7); tl.set(b0, { autoAlpha: 0 }, 0); tl.set(b0, { autoAlpha: 1 }, td);
    plate(s.cam, 'DÉSACTIVÉ', 12, '#F4F0E8', '#C8302E', 540, 1170, td); punch(td, 1.14); shake(td, 14, .3); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); const tr = ww(i, 'remboursé'); plate(s.cam, 'REMBOURSÉ', 12, '#140C1C', '#5AA84A', 540, 690, tr); punch(tr, 1.1); rainCoins(s.cam, tr, 6);
    const tm = ww(i, 'mort'); const tb = sprite(s.cam, tomb(), 11, 540, 990, 5); tl.set(tb, { autoAlpha: 0 }, 0); tl.set(tb, { autoAlpha: 1, y: 1300 }, tm); for (let k = 1; k <= 5; k++) tl.set(tb, { y: 1300 - k * 62 }, tm + k * .04);
    big(s.cam, 'OBJET MORT', 11, '#C8302E', 540, 1170, tm); punch(tm, 1.16); shake(tm, 14, .3); }
  cryPig(12, 'IL PEUT MOURIR', 'éteindre');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const sv = sprite(s.cam, server(), 7, 800, 960, 5); const hb = sprite(s.cam, hub(1), 6, 260, 980, 5); const ts = ww(i, "s'arrête"); wire(s.cam, 330, 700, 980, a0(i), ts); ledsOff(sv, ts, .04);
    plate(s.cam, 'SERVEUR ARRÊTÉ', 9, '#F4F0E8', '#C8302E', 540, 690, ts); punch(ts, 1.12); const to = ww(i, 'objet'); const h0 = sprite(s.cam, hub(0), 6, 260, 980, 6); tl.set(h0, { autoAlpha: 0 }, 0); tl.set(h0, { autoAlpha: 1 }, to);
    big(s.cam, 'OBJET AUSSI', 11, 'Y', 540, 1170, to); punch(to, 1.14); shake(to, 14, .3); }
  endQ("ÇA T'EST DÉJÀ ARRIVÉ ?", 13);
})();
