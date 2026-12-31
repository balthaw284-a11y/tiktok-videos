
  // ======================= PLANS v104 : les données en voyage =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const tele = () => { const g = grid(34, 30); rect(g, 0, 4, 34, 22, '#7A4A2A'); rect(g, 3, 7, 22, 16, '#8ACAEA'); rect(g, 5, 9, 6, 3, '#F4F0E8'); rect(g, 27, 9, 4, 4, '#F2C94C'); rect(g, 27, 16, 4, 4, '#F2C94C'); rect(g, 10, 0, 2, 4, 'K'); rect(g, 22, 0, 2, 4, 'K'); rect(g, 4, 26, 4, 4, '#5A3A1A'); rect(g, 26, 26, 4, 4, '#5A3A1A'); return outline(g, 'K'); };
  const passeport = () => { const g = grid(24, 32); rect(g, 0, 0, 24, 32, '#8A2A3A'); disc(g, 12, 13, 5, 5, '#F2C94C'); disc(g, 12, 13, 3, 3, '#8A2A3A'); rect(g, 5, 23, 14, 2, '#F2C94C'); rect(g, 7, 27, 10, 1, '#F2C94C'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tt = ww(i, 'tiktok'); const p = sprite(s.cam, phone(), 4, 800, 960, 6); pop(p, ww(i, 'vidéos'));
    plate(s.cam, 'DES VIDÉOS', 13, '#140C1C', '#F2C94C', 540, 690, tt); punch(tt, 1.12); jump(v, tt, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const te = ww(i, 'europe');
    plate(s.cam, 'EN EUROPE', 14, '#F4F0E8', '#2A4AB0', 540, 690, te); punch(te, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(k, ww(i, 'données')); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tt = ww(i, 'télé'); const c = sprite(s.cam, tele(), 6, 540, 950, 5); pop(c, ww(i, 'petit')); plate(s.cam, 'TA TÉLÉ', 15, '#140C1C', '#F4F0E8', 540, 1140, tt); punch(tt, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tr = ww(i, 'rien');
    const c = sprite(s.cam, tele(), 7, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, 'NE SAVAIT', 14, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'RIEN DE TOI', 11, '#140C1C', '#5AA84A', 540, 1140, tr); punch(tr, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, tr); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const td = ww(i, 'données'), tc = ww(i, 'consultables'), tch = ww(i, 'chine');
    plate(s.cam, 'RÉGULATEUR IRLANDAIS', 6, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const sv = sprite(s.cam, server(), 6, 540, 950, 5); pop(sv, a0(i) + .05);
    plate(s.cam, 'DONNÉES', 14, '#140C1C', '#F4F0E8', 540, 1140, td, tc); punch(td, 1.1);
    plate(s.cam, 'CONSULTABLES', 10, '#140C1C', '#F2C94C', 540, 1140, tc, tch); punch(tc, 1.12);
    big(s.cam, 'DEPUIS LA CHINE', 8, 'Y', 540, 1140, tch); punch(tch, 1.16); flash(tch); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tg = ww(i, 'garantie'), te = ww(i, 'équivalente');
    const pl = sprite(s.cam, padlock(), 7, 540, 950, 5); pop(pl, a0(i) + .05);
    plate(s.cam, 'SANS GARANTIE', 10, '#F4F0E8', '#C8302E', 540, 690, tg); punch(tg, 1.12); shake(tg, 12, .3);
    plate(s.cam, 'PROTECTION ÉQUIVALENTE', 5, '#140C1C', '#F4F0E8', 540, 1140, te); punch(te, 1.1); }
  { const r = angryPig(9, 'chine'); big(r.s.cam, 'LA CHINE ?!', 10, 'Y', 540, 1135, ww(9, 'chine')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t5 = ww(i, '530'), tt = ww(i, 'tiktok');
    big(s.cam, 'MAI 2025', 15, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t5 - .1); tl.set(gv, { rotation: 0 }, t5 + .05);
    plate(s.cam, 'TIKTOK', 15, '#F4F0E8', '#140C1C', 540, 1140, tt, t5); punch(tt, 1.1);
    big(s.cam, '530 MILLIONS €', 9, 'Y', 540, 1140, t5); punch(t5, 1.18); shake(t5, 14, .3); flash(t5); rainCoins(s.cam, t5); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'appel');
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'SELON TIKTOK', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'FAIT APPEL', 14, '#140C1C', '#F2C94C', 540, 1140, ta); punch(ta, 1.14); }
  cryPig(12, 'SANS MOI ?!', 'moi');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tf = ww(i, 'fil'), tp = ww(i, 'passeport'); const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05); tl.set(p, { autoAlpha: 0 }, tp);
    const ps = sprite(s.cam, passeport(), 6, 540, 950, 5); pop(ps, tp);
    plate(s.cam, 'TON FIL', 15, '#140C1C', '#F2C94C', 540, 1140, tf, tp); punch(tf, 1.1);
    big(s.cam, 'UN PASSEPORT', 10, 'Y', 540, 1140, tp); punch(tp, 1.18); shake(tp, 14, .3); flash(tp); }
  endQ('OÙ VONT TES DONNÉES ?', 13);
})();
