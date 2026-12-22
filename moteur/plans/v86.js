
  // ======================= PLANS v86 : la caméra pas si privée =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const cam = () => { const g = grid(24, 18); rect(g, 0, 4, 24, 14, '#2B2B3A'); disc(g, 12, 11, 5, 5, '#15151F'); disc(g, 12, 11, 3, 3, '#3FA9F5'); rect(g, 18, 0, 4, 4, '#2B2B3A'); rect(g, 19, 6, 2, 2, '#C8302E'); return outline(g, 'K'); };
  const vhs = () => { const g = grid(30, 18); rect(g, 0, 0, 30, 18, '#2B2B3A'); rect(g, 4, 3, 22, 7, 'W'); disc(g, 9, 13, 3, 3, '#7A5A3A'); disc(g, 21, 13, 3, 3, '#7A5A3A'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tc = ww(i, 'caméra'); const c = sprite(s.cam, cam(), 7, 790, 960, 6); pop(c, tc);
    plate(s.cam, 'UNE CAMÉRA', 14, '#140C1C', '#F2C94C', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'moi'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'privées');
    plate(s.cam, 'PRIVÉES', 15, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const p = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(p, tp); sparks(s.cam, 820, 940, tp, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tc = ww(i, 'caméra'), tk = ww(i, 'cassette'); const c = sprite(s.cam, cam(), 8, 540, 950, 5); pop(c, tc); tl.set(c, { autoAlpha: 0 }, tk);
    const k = sprite(s.cam, vhs(), 8, 540, 950, 5); pop(k, tk); plate(s.cam, 'UNE CASSETTE', 12, '#F4F0E8', '#2A4AB0', 540, 1140, tk); punch(tk, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, vhs(), 8, 540, 950, 5); const tt = ww(i, 'tiroir');
    plate(s.cam, 'CHEZ TOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.1);
    plate(s.cam, 'DANS TON TIROIR', 9, '#140C1C', '#5AA84A', 540, 1140, tt); punch(tt, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tt); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tr = ww(i, 'ring'), ts = ww(i, 'serveurs');
    plate(s.cam, 'RING', 16, '#140C1C', '#F2C94C', 540, 690, tr); punch(tr, 1.12); const c = sprite(s.cam, cam(), 8, 540, 950, 5); pop(c, tr); tl.set(c, { autoAlpha: 0 }, ts);
    const sv = sprite(s.cam, server(), 5, 540, 950, 5); pop(sv, ts); sparks(s.cam, 540, 920, ts, a1(i));
    plate(s.cam, 'SUR SES SERVEURS', 10, '#F4F0E8', '#2A4AB0', 540, 1140, ts); punch(ts, 1.14); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const te = ww(i, 'employés'), tg = ww(i, 'regardé'), tp = ww(i, 'privées');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.08);
    big(s.cam, 'DES EMPLOYÉS', 12, 'Y', 540, 900, te, tg); punch(te, 1.12); const c8 = sprite(s.cam, cam(), 8, 540, 950, 5); pop(c8, a0(i) + .05); tl.set(c8, { autoAlpha: 0 }, te);
    big(s.cam, 'ONT REGARDÉ', 13, 'Y', 540, 900, tg); punch(tg, 1.16); shake(tg, 12, .25);
    plate(s.cam, 'VIDÉOS PRIVÉES', 11, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); flash(tp); }
  { const r = angryPig(9, 'inconnus'); big(r.s.cam, 'DES INCONNUS ?!', 10, 'Y', 540, 1135, ww(9, 'inconnus')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tm = ww(i, 'mai'), tac = ww(i, 'accepte'), t5 = ww(i, '5');
    big(s.cam, 'MAI 2023', 16, 'Y', 540, 680, tm); punch(tm, 1.12); const c = sprite(s.cam, cam(), 7, 540, 950, 5); pop(c, tm); tl.set(c, { autoAlpha: 0 }, t5);
    plate(s.cam, 'RING PAIE', 14, '#140C1C', '#F2C94C', 540, 1140, tac); punch(tac, 1.1);
    big(s.cam, '5,8 MILLIONS $', 11, 'Y', 540, 910, t5); punch(t5, 1.18); shake(t5, 14, .3); flash(t5); rainCoins(s.cam, t5, 10); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const t19 = ww(i, '2019'), ta = ww(i, 'aucune');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.08);
    big(s.cam, 'AVANT 2019', 15, 'Y', 540, 900, t19, ta); punch(t19, 1.12); const c11 = sprite(s.cam, cam(), 8, 540, 950, 5); pop(c11, a0(i) + .05); tl.set(c11, { autoAlpha: 0 }, t19);
    const w = sprite(s.cam, warnBox(), 7, 540, 940, 5); pop(w, ta);
    plate(s.cam, 'AUCUNE RÈGLE', 12, '#F4F0E8', '#C8302E', 540, 1140, ta); punch(ta, 1.16); shake(ta, 14, .3); flash(ta); }
  cryPig(12, 'POUR EUX ?!', 'eux');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const to = ww(i, "l'œil"), tp = ww(i, 'pas'); const c = sprite(s.cam, cam(), 9, 540, 950, 5); pop(c, to); sparks(s.cam, 540, 920, tp, a1(i));
    plate(s.cam, "PAS QU'À TOI", 12, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 12, .25); }
  endQ('TU AS UNE CAMÉRA CONNECTÉE ?', 13);
})();
