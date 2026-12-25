
  // ======================= PLANS v92 : l'assistant qui écoute =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const enceinte = () => { const g = grid(20, 30); rect(g, 1, 2, 18, 27, '#3A3A4A'); rect(g, 3, 0, 14, 3, '#5A5A6A'); rect(g, 4, 1, 12, 1, '#5AC8FA'); for (let y = 8; y < 26; y += 3) for (let x = 4; x < 16; x += 3) rect(g, x, y, 1, 1, 'K'); return outline(g, 'K'); };
  const magneto = () => { const g = grid(34, 22); rect(g, 0, 4, 34, 18, '#5A5A6A'); rect(g, 3, 7, 28, 9, 'K'); rect(g, 7, 9, 5, 5, 'W'); rect(g, 22, 9, 5, 5, 'W'); rect(g, 3, 17, 5, 3, '#C8302E'); rect(g, 10, 17, 5, 3, 'G'); rect(g, 17, 17, 5, 3, 'G'); rect(g, 24, 17, 5, 3, 'G'); rect(g, 6, 0, 22, 3, 'K'); return outline(g, 'K'); };
  const oreille = () => { const g = grid(20, 28); rect(g, 4, 1, 12, 3, '#F2A0A0'); rect(g, 2, 3, 14, 18, '#F2A0A0'); rect(g, 15, 4, 3, 12, '#F2A0A0'); rect(g, 6, 7, 6, 10, '#C87070'); rect(g, 8, 9, 3, 6, '#F2A0A0'); rect(g, 6, 21, 8, 5, '#F2A0A0'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const ta = ww(i, 'assistant'), tp = ww(i, 'appelle'); const e = sprite(s.cam, enceinte(), 6, 800, 960, 6); pop(e, ta);
    plate(s.cam, 'MON ASSISTANT', 12, '#140C1C', '#F2C94C', 540, 690, ta); punch(ta, 1.12); jump(v, tp, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tp = ww(i, 'privé');
    plate(s.cam, "C'EST PRIVÉ", 14, '#140C1C', '#5AA84A', 540, 690, tp); punch(tp, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, padlock(), 6, 820, 960, 6); pop(k, tp); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tm = ww(i, 'magnétophone'); const m = sprite(s.cam, magneto(), 8, 540, 950, 5); pop(m, ww(i, 'petit')); plate(s.cam, 'LE MAGNÉTO', 13, '#F4F0E8', '#2A4AB0', 540, 1140, tm); punch(tm, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, magneto(), 8, 540, 950, 5); const te = ww(i, "n'enregistrait"), tb = ww(i, 'bouton');
    plate(s.cam, 'SEULEMENT SI', 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(te, 1.1);
    plate(s.cam, 'TU APPUIES', 13, '#140C1C', '#5AA84A', 540, 1140, ww(i, 'appuyais')); punch(tb, 1.14); flash(tb); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tb); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ty = ww(i, '2019'), ts = ww(i, 'sous-traitant'), tg = ww(i, 'guardian'), te = ww(i, 'écoutait');
    big(s.cam, '2019', 18, 'Y', 540, 680, ty, ts); punch(ty, 1.12);
    plate(s.cam, 'UN SOUS-TRAITANT', 9, '#F4F0E8', '#2A4AB0', 540, 690, ts); punch(ts, 1.1);
    const e = sprite(s.cam, enceinte(), 7, 540, 950, 5); pop(e, ty);
    plate(s.cam, 'AU GUARDIAN', 13, '#F4F0E8', '#140C1C', 540, 1140, tg, te); punch(tg, 1.12);
    plate(s.cam, "IL ÉCOUTAIT SIRI", 9, '#140C1C', '#F2C94C', 540, 1140, te); punch(te, 1.16); shake(te, 12, .3); flash(te); const o = sprite(s.cam, oreille(), 5, 820, 880, 7); pop(o, te); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const td = ww(i, 'déclenchements'), tc = ww(i, 'conversations');
    const e = sprite(s.cam, enceinte(), 7, 540, 950, 5); pop(e, a0(i) + .05);
    plate(s.cam, 'PAR ERREUR', 14, '#F4F0E8', '#C8302E', 540, 690, td); punch(td, 1.12); shake(td, 10, .2);
    plate(s.cam, 'CONVERSATIONS PRIVÉES', 7, '#140C1C', '#F4F0E8', 540, 1140, tc); punch(tc, 1.16); flash(tc); }
  { const r = angryPig(9, 'inconnus'); big(r.s.cam, 'DES INCONNUS ?!', 9, 'Y', 540, 1135, ww(9, 'inconnus')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const ts = ww(i, 'suspend'), te = ww(i, "s'excuse");
    const e = sprite(s.cam, enceinte(), 7, 540, 950, 5); pop(e, a0(i) + .05);
    plate(s.cam, 'APPLE SUSPEND', 12, '#F4F0E8', '#140C1C', 540, 690, ts); punch(ts, 1.12);
    plate(s.cam, "ET S'EXCUSE", 13, '#140C1C', '#F2C94C', 540, 1140, te); punch(te, 1.14); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'accepte'), t9 = ww(i, '95'), tf = ww(i, 'faute');
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t9 - .1); tl.set(gv, { rotation: 0 }, t9 + .05);
    big(s.cam, '95 MILLIONS $', 12, 'Y', 540, 680, t9); punch(t9, 1.18); shake(t9, 14, .3); flash(t9); rainCoins(s.cam, t9);
    plate(s.cam, 'APPLE ACCEPTE', 12, '#F4F0E8', '#2A4AB0', 540, 1140, ta, tf); punch(ta, 1.1);
    plate(s.cam, 'SANS FAUTE RECONNUE', 7, '#F4F0E8', '#C8302E', 540, 1140, tf); punch(tf, 1.14); }
  cryPig(12, 'OREILLES ?!', 'oreilles');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const td = ww(i, 'dis'), tt = ww(i, 'dire') + .25; const e = sprite(s.cam, enceinte(), 7, 540, 950, 5); pop(e, a0(i) + .05); tl.set(e, { autoAlpha: 0 }, tt);
    plate(s.cam, 'DIS SIRI', 15, '#140C1C', '#F2C94C', 540, 1140, td, tt); punch(td, 1.1);
    const o = sprite(s.cam, oreille(), 9, 540, 930, 5); pop(o, tt);
    big(s.cam, 'DIS TOUT', 16, 'Y', 540, 1140, tt); punch(tt, 1.18); shake(tt, 14, .3); flash(tt); }
  endQ('TON ASSISTANT T\'ÉCOUTE ?', 13);
})();
