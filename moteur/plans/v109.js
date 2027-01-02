
  // ======================= PLANS v109 : la boîte vitrine =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const enveloppe = () => { const g = grid(34, 22); rect(g, 0, 0, 34, 22, '#F4F0E8'); for (let k = 0; k < 11; k++) { rect(g, k * 1.5 | 0, k, 2, 1, '#9A9AAA'); rect(g, 32 - (k * 1.5 | 0), k, 2, 1, '#9A9AAA'); } rect(g, 26, 2, 5, 6, '#C8302E'); return outline(g, 'K'); };
  const boite = () => { const g = grid(28, 34); rect(g, 0, 0, 28, 20, '#F2C94C'); rect(g, 4, 5, 20, 3, 'K'); rect(g, 12, 20, 4, 14, '#7A4A2A'); rect(g, 6, 12, 16, 2, '#C89A2A'); return outline(g, 'K'); };
  const vitrine = () => { const g = grid(34, 30); rect(g, 0, 0, 34, 30, '#7A4A2A'); rect(g, 3, 3, 28, 20, '#8ACAEA'); rect(g, 6, 6, 10, 6, '#F2C94C'); rect(g, 18, 6, 10, 6, '#C8302E'); rect(g, 6, 14, 22, 6, '#F4F0E8'); rect(g, 8, 16, 8, 2, 'K'); rect(g, 0, 25, 34, 5, '#5A3A1A'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tg = ww(i, 'gmail'); const p = sprite(s.cam, enveloppe(), 5, 800, 960, 6); pop(p, ww(i, 'boîte'));
    plate(s.cam, 'MA BOÎTE', 15, '#140C1C', '#F2C94C', 540, 690, tg); punch(tg, 1.12); jump(v, tg, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const ta = ww(i, 'amis');
    plate(s.cam, 'MES AMIS', 15, '#140C1C', '#5AA84A', 540, 690, ta); punch(ta, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, enveloppe(), 5, 820, 960, 6); pop(k, a0(i) + .05); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tb = ww(i, 'boîte'); const c = sprite(s.cam, boite(), 6, 540, 950, 5); pop(c, ww(i, 'petit')); plate(s.cam, 'TA BOÎTE AUX LETTRES', 6, '#140C1C', '#F4F0E8', 540, 1140, tb); punch(tb, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tl0 = ww(i, 'lettres');
    const c = sprite(s.cam, boite(), 7, 540, 950, 5); pop(c, a0(i) + .05);
    plate(s.cam, "N'AVAIT QUE", 12, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'TES LETTRES', 11, '#140C1C', '#5AA84A', 540, 1140, tl0); punch(tl0, 1.14); const k = sprite(s.cam, check(), 7, 860, 860, 7); pop(k, tl0); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tp = ww(i, 'pubs'), tc = ww(i, 'courriels'), ts = ww(i, 'sans');
    plate(s.cam, 'LA CNIL', 15, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const l = sprite(s.cam, laptop(1), 6, 540, 950, 5); pop(l, a0(i) + .05);
    plate(s.cam, 'DES PUBS', 15, '#140C1C', '#F2C94C', 540, 1140, tp, tc); punch(tp, 1.12);
    plate(s.cam, 'ENTRE TES COURRIELS', 6, '#140C1C', '#F4F0E8', 540, 1140, tc, ts); punch(tc, 1.1);
    big(s.cam, 'SANS CONSENTEMENT', 7, 'Y', 540, 1140, ts); punch(ts, 1.16); flash(ts); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tc = ww(i, 'cookies'), ta = ww(i, 'accepter'), tr = ww(i, 'refuser');
    const k = sprite(s.cam, check(), 8, 540, 950, 5); pop(k, a0(i) + .05);
    plate(s.cam, 'COOKIES PUB', 11, '#140C1C', '#F4F0E8', 540, 690, tc); punch(tc, 1.1);
    plate(s.cam, 'ACCEPTER : FACILE', 7, '#140C1C', '#5AA84A', 540, 1140, ta, tr); punch(ta, 1.12);
    plate(s.cam, 'REFUSER : DUR', 10, '#F4F0E8', '#C8302E', 540, 1140, tr); punch(tr, 1.16); shake(tr, 12, .3); }
  { const r = angryPig(9, 'consentement'); big(r.s.cam, 'SANS ACCORD ?!', 9, 'Y', 540, 1135, ww(9, 'consentement')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t3 = ww(i, '325'), tg = ww(i, 'google');
    big(s.cam, 'SEPTEMBRE 2025', 9, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.12);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t3 - .1); tl.set(gv, { rotation: 0 }, t3 + .05);
    plate(s.cam, 'LA CNIL', 15, '#F4F0E8', '#2A4AB0', 540, 1140, ww(i, 'cnil'), t3); punch(ww(i, 'cnil'), 1.1);
    big(s.cam, '325 MILLIONS €', 9, 'Y', 540, 1140, t3); punch(t3, 1.18); shake(t3, 14, .3); flash(t3); rainCoins(s.cam, t3); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tr = ww(i, 'record');
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05);
    plate(s.cam, 'UN RECORD', 14, '#140C1C', '#F2C94C', 540, 690, tr); punch(tr, 1.16); shake(tr, 12, .3); sparks(s.cam, 540, 690, tr, tr + .7);
    plate(s.cam, 'POUR LA CNIL', 12, '#F4F0E8', '#2A4AB0', 540, 1140, ww(i, 'cnil.')); }
  cryPig(12, 'BOÎTE ?!', 'boîte…');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tb = ww(i, 'boîte'), tv = ww(i, 'vitrine'); const b = sprite(s.cam, boite(), 6, 540, 950, 5); pop(b, a0(i) + .05); tl.set(b, { autoAlpha: 0 }, tv);
    const vt = sprite(s.cam, vitrine(), 6, 540, 950, 5); pop(vt, tv);
    plate(s.cam, 'TA BOÎTE', 15, '#140C1C', '#F2C94C', 540, 1140, tb, tv); punch(tb, 1.1);
    big(s.cam, 'UNE VITRINE', 11, 'Y', 540, 1140, tv); punch(tv, 1.18); shake(tv, 14, .3); flash(tv); }
  endQ('TU TRIES TES COURRIELS ?', 13);
})();
