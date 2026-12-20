
  // ======================= PLANS v82 : Alexa se souvient =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const speaker = () => { const g = grid(18, 26); rect(g, 0, 4, 18, 22, '#2B2B3A'); rect(g, 0, 0, 18, 4, '#3A3A50'); rect(g, 2, 1, 14, 2, '#3FA9F5'); for (let y = 8; y < 24; y += 3) rect(g, 3, y, 12, 1, '#15151F'); return outline(g, 'K'); };
  const recorder = () => { const g = grid(30, 20); rect(g, 0, 0, 30, 20, '#7A5A3A'); rect(g, 3, 2, 24, 12, '#2B2B3A'); disc(g, 9, 8, 4, 4, 'W'); disc(g, 21, 8, 4, 4, 'W'); disc(g, 9, 8, 1.5, 1.5, 'K'); disc(g, 21, 8, 1.5, 1.5, 'K'); rect(g, 4, 16, 4, 2, 'K'); rect(g, 10, 16, 4, 2, 'K'); rect(g, 22, 16, 4, 2, '#C8302E'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const sp = sprite(s.cam, speaker(), 7, 790, 960, 6); const te = ww(i, 'enceinte'); pop(sp, te);
    plate(s.cam, 'UNE ENCEINTE', 12, '#140C1C', '#F2C94C', 540, 690, te); punch(te, 1.12); jump(v, ww(i, "m'écoute"), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const te = ww(i, 'effacer');
    plate(s.cam, 'TOUT EFFACER', 12, '#140C1C', '#5AA84A', 540, 690, te); punch(te, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, te); sparks(s.cam, 820, 940, te, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tm = ww(i, 'magnéto'); const r = sprite(s.cam, recorder(), 8, 540, 950, 5); pop(r, ww(i, 'cochon')); plate(s.cam, 'LE MAGNÉTOPHONE', 10, '#F4F0E8', '#2A4AB0', 540, 1140, tm); punch(tm, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, recorder(), 8, 540, 950, 5); const ta = ww(i, 'appuyais');
    plate(s.cam, 'TU APPUYAIS', 13, '#140C1C', '#F4F0E8', 540, 690, ta); punch(ta, 1.1);
    const tb = ww(i, 'bouton'); plate(s.cam, 'REC', 16, '#F4F0E8', '#C8302E', 540, 1140, tb); punch(tb, 1.16); flash(tb); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'alexa'), tv = ww(i, 'voix'), te = ww(i, 'enfants');
    plate(s.cam, 'ALEXA', 15, '#140C1C', '#F2C94C', 540, 690, ta); punch(ta, 1.12); const sp = sprite(s.cam, speaker(), 7, 540, 940, 5); pop(sp, ta); tl.set(sp, { autoAlpha: 0 }, tv);
    big(s.cam, 'TA VOIX', 16, 'Y', 540, 900, tv); punch(tv, 1.16); shake(tv, 12, .25);
    plate(s.cam, 'ET DES ENFANTS', 11, '#F4F0E8', '#C8302E', 540, 1140, te); punch(te, 1.14); flash(te); }
  { const i = 8, s = plan(i); trans(i, 'f'); const tf = ww(i, 'ftc'), tg = ww(i, 'gardait'), td = ww(i, 'défaut'), tl0 = ww(i, 'limite');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tf, 1.1);
    const sv = sprite(s.cam, server(), 5, 540, 950, 5); pop(sv, tg); tl.set(sv, { autoAlpha: 0 }, tl0);
    plate(s.cam, 'PAR DÉFAUT', 13, '#140C1C', '#F2C94C', 540, 1140, td); punch(td, 1.12);
    big(s.cam, 'SANS LIMITE', 13, 'Y', 540, 870, tl0); punch(tl0, 1.18); shake(tl0, 14, .3); flash(tl0); }
  { const r = angryPig(9, 'enfants'); big(r.s.cam, 'MES ENFANTS ?!', 10, 'Y', 540, 1135, ww(9, 'enfants')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tm = ww(i, 'mai'), tac = ww(i, 'accepte'), t25 = ww(i, '25');
    big(s.cam, 'MAI 2023', 16, 'Y', 540, 680, tm); punch(tm, 1.12);
    plate(s.cam, 'AMAZON PAIE', 13, '#140C1C', '#F2C94C', 540, 1140, tac); punch(tac, 1.1);
    big(s.cam, '25 MILLIONS $', 12, 'Y', 540, 910, t25); punch(t25, 1.18); shake(t25, 14, .3); flash(t25); rainCoins(s.cam, t25, 10); }
  { const i = 11, s = plan(i); trans(i, 'b'); const te = ww(i, "l'effacement"), tp = ww(i, 'pas');
    plate(s.cam, 'SELON LES AUTORITÉS', 8, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .1, 1.08);
    const w = sprite(s.cam, warnBox(), 7, 540, 940, 5); pop(w, te); plate(s.cam, "L'EFFACEMENT", 12, '#140C1C', '#F4F0E8', 540, 1140, te, tp); punch(te, 1.1);
    plate(s.cam, 'PAS TOUJOURS', 11, '#F4F0E8', '#C8302E', 540, 1140, tp); punch(tp, 1.16); shake(tp, 14, .3); flash(tp); }
  cryPig(12, 'EFFACÉ ?!', "n'effa");
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tv = ww(i, 'voix'), tt = ww(i, 'trésor'); const sp = sprite(s.cam, speaker(), 7, 540, 940, 4); pop(sp, tv); tl.set(sp, { autoAlpha: 0 }, tt);
    const c = sprite(s.cam, chest(), 7, 540, 950, 5); pop(c, tt); sparks(s.cam, 540, 920, tt, a1(i));
    plate(s.cam, 'LEUR TRÉSOR', 11, '#140C1C', '#F2C94C', 540, 1140, tt); punch(tt, 1.16); shake(tt, 12, .25); }
  endQ("TON ENCEINTE T'ÉCOUTE ?", 13);
})();
