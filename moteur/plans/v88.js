
  // ======================= PLANS v88 : le numéro de sécurité =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const envl = () => { const g = grid(28, 20); rect(g, 0, 0, 28, 20, 'W'); for (let k = 0; k < 10; k++) { rect(g, k + 1, k, 2, 1, '#C8302E'); rect(g, 25 - k, k, 2, 1, '#C8302E'); } return outline(g, 'K'); };
  const hookS = () => { const g = grid(16, 30); rect(g, 7, 0, 2, 24, 'W'); rect(g, 2, 24, 7, 2, 'W'); rect(g, 2, 17, 2, 8, 'W'); rect(g, 4, 17, 1, 2, 'W'); rect(g, 6, 0, 4, 3, 'Y'); return outline(g, 'K'); };
  const pubS = () => { const g = grid(32, 24); rect(g, 0, 0, 32, 18, '#F2C94C'); rect(g, 3, 3, 26, 3, '#C8302E'); rect(g, 3, 8, 18, 2, 'K'); rect(g, 3, 12, 22, 2, 'K'); rect(g, 7, 18, 2, 6, 'G'); rect(g, 23, 18, 2, 6, 'G'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tn = ww(i, 'numéro'), ts = ww(i, 'sécuriser'); const p = sprite(s.cam, phone(), 4, 790, 960, 6); pop(p, tn);
    plate(s.cam, 'MON NUMÉRO', 14, '#140C1C', '#F2C94C', 540, 690, tn); punch(tn, 1.12); const l = sprite(s.cam, padlock(), 6, 800, 1120, 7); pop(l, ts); jump(v, ts, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tj = ww(i, 'juste');
    plate(s.cam, 'JUSTE POUR ÇA', 11, '#140C1C', '#5AA84A', 540, 690, tj); punch(tj, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tj); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tn = ww(i, 'numéro'); const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, ww(i, 'petit')); plate(s.cam, 'TON NUMÉRO', 12, '#F4F0E8', '#2A4AB0', 540, 1140, tn); punch(tn, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, phone(), 5, 540, 950, 5); const ta = ww(i, "t'appeler"), tt = ww(i, 'tout');
    plate(s.cam, "T'APPELER", 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(ta, 1.1);
    plate(s.cam, "C'EST TOUT", 13, '#140C1C', '#5AA84A', 540, 1140, tt); punch(tt, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tt); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ty = ww(i, '2014'), tf = ww(i, 'ftc'), tw = ww(i, 'twitter'), ts = ww(i, 'sécurité');
    big(s.cam, '2014 À 2019', 12, 'Y', 540, 680, ty, tf); punch(ty, 1.12);
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, tf); punch(tf, 1.1);
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, ty);
    plate(s.cam, 'TWITTER', 15, '#F4F0E8', '#140C1C', 540, 1140, tw, ts); punch(tw, 1.14);
    plate(s.cam, 'POUR LA SÉCURITÉ', 9, '#140C1C', '#5AA84A', 540, 1140, ts); punch(ts, 1.14); const l = sprite(s.cam, padlock(), 6, 830, 880, 7); pop(l, ts); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tv = ww(i, 'servait'), tc = ww(i, 'cibler'), tp = ww(i, 'pub');
    const b = sprite(s.cam, pubS(), 8, 540, 950, 5); pop(b, a0(i) + .05);
    plate(s.cam, 'AUSSI', 15, '#140C1C', '#F4F0E8', 540, 690, tv); punch(tv, 1.1);
    plate(s.cam, 'CIBLER LA PUB', 11, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); }
  { const r = angryPig(9, 'pub'); big(r.s.cam, 'POUR LA PUB ?!', 9, 'Y', 540, 1135, ww(9, 'pub')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tm = ww(i, 'mai'), tw = ww(i, 'twitter'), t1 = ww(i, '150');
    big(s.cam, 'MAI 2022', 16, 'Y', 540, 680, tm); punch(tm, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, tm); tl.set(gv, { rotation: -25 }, tw + .2); tl.set(gv, { rotation: 0 }, tw + .35);
    plate(s.cam, 'TWITTER PAIE', 12, '#F4F0E8', '#140C1C', 540, 1140, tw, t1); punch(tw, 1.1);
    plate(s.cam, '150 MILLIONS $', 11, '#140C1C', '#F2C94C', 540, 1140, t1); punch(t1, 1.18); shake(t1, 14, .3); flash(t1); rainCoins(s.cam, t1); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const t4 = ww(i, '140'), tu = ww(i, "d'utilisateurs"), tn = ww(i, 'numéro'), te = ww(i, 'mail');
    const p = sprite(s.cam, phone(), 4, 360, 950, 5); pop(p, a0(i) + .05);
    big(s.cam, '+140 MILLIONS', 11, 'Y', 540, 680, t4); punch(t4, 1.14); shake(t4, 10, .2);
    plate(s.cam, "D'UTILISATEURS", 10, '#F4F0E8', '#2A4AB0', 540, 1140, tu, tn); punch(tu, 1.1);
    plate(s.cam, 'NUMÉRO OU MAIL', 10, '#140C1C', '#F2C94C', 540, 1140, tn); punch(tn, 1.12);
    const m = sprite(s.cam, envl(), 6, 740, 950, 5); pop(m, te); }
  cryPig(12, 'UN HAMEÇON ?!', 'hameçon');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tc = ww(i, 'compte'), tl2 = ww(i, 'leur'); const l = sprite(s.cam, padlock(), 7, 540, 950, 5); pop(l, ww(i, 'protéger')); tl.set(l, { autoAlpha: 0 }, tl2);
    plate(s.cam, 'TON COMPTE', 13, '#140C1C', '#F2C94C', 540, 1140, tc, tl2); punch(tc, 1.1);
    const h = sprite(s.cam, hookS(), 11, 540, 930, 5); pop(h, tl2);
    big(s.cam, 'LEUR PUB', 15, 'Y', 540, 1140, tl2); punch(tl2, 1.18); shake(tl2, 14, .3); flash(tl2); }
  endQ('TU AS DONNÉ TON NUMÉRO ?', 13);
})();
