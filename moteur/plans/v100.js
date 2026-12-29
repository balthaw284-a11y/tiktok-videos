
  // ======================= PLANS v100 : le jouet à deux euros =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const jouet = () => { const g = grid(24, 26); rect(g, 2, 0, 6, 6, '#C88A4A'); rect(g, 16, 0, 6, 6, '#C88A4A'); rect(g, 4, 2, 16, 12, '#C88A4A'); rect(g, 8, 6, 2, 2, 'K'); rect(g, 14, 6, 2, 2, 'K'); rect(g, 10, 9, 4, 3, '#F2D0A0'); rect(g, 11, 9, 2, 1, 'K'); rect(g, 3, 14, 18, 10, '#C88A4A'); rect(g, 8, 16, 8, 6, '#F2D0A0'); rect(g, 1, 15, 3, 5, '#C88A4A'); rect(g, 20, 15, 3, 5, '#C88A4A'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tj = ww(i, 'jouet'), td = ww(i, 'deux'); const p = sprite(s.cam, jouet(), 6, 800, 960, 6); pop(p, tj);
    plate(s.cam, 'DEUX EUROS', 13, '#140C1C', '#F2C94C', 540, 690, td); punch(td, 1.12); jump(v, td, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const ts = ww(i, 'sûr');
    plate(s.cam, 'IL EST SÛR', 13, '#140C1C', '#5AA84A', 540, 690, ts); punch(ts, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, ts); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tm = ww(i, 'magasin'); const sh = sprite(s.cam, register(), 6, 540, 950, 5); pop(sh, ww(i, 'petit')); plate(s.cam, 'AU MAGASIN', 13, '#140C1C', '#F4F0E8', 540, 1140, tm); punch(tm, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const tc = ww(i, 'contrôles');
    const p = sprite(s.cam, jouet(), 7, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'LE JOUET', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(ww(i, 'jouet'), 1.1);
    plate(s.cam, 'CONTRÔLÉ', 15, '#140C1C', '#5AA84A', 540, 1140, tc); punch(tc, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tc); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tb = ww(i, 'bruxelles'), tt = ww(i, 'temu'), td = ww(i, 'dangereux');
    big(s.cam, 'MAI 2026', 15, 'Y', 540, 680, a0(i) + .05, tb); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'BRUXELLES', 14, '#F4F0E8', '#2A4AB0', 540, 690, tb); punch(tb, 1.1);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, tt - .1); tl.set(gv, { rotation: 0 }, tt + .05);
    plate(s.cam, 'SANCTIONNE TEMU', 8, '#140C1C', '#F2C94C', 540, 1140, tt, td); punch(tt, 1.12);
    plate(s.cam, 'DANGEREUX', 14, '#F4F0E8', '#C8302E', 540, 1140, td); punch(td, 1.16); shake(td, 12, .3); flash(td); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tj = ww(i, 'jouets'), tc = ww(i, 'chargeurs');
    const p = sprite(s.cam, jouet(), 6, 380, 950, 5); pop(p, tj); const w = sprite(s.cam, warnBox(), 5, 380, 820, 6); pop(w, tj + .3);
    const pl = sprite(s.cam, plug(), 6, 720, 950, 5); pop(pl, tc); sparks(s.cam, 720, 950, tc, tc + .6);
    plate(s.cam, 'JOUETS POUR BÉBÉS', 7, '#F4F0E8', '#C8302E', 540, 690, tj); punch(tj, 1.12);
    plate(s.cam, 'CHARGEURS DÉFECTUEUX', 6, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tc, 1.16); shake(tc, 12, .3); }
  { const r = angryPig(9, 'dangereux'); big(r.s.cam, 'DANGEREUX ?!', 10, 'Y', 540, 1135, ww(9, 'dangereux')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '200');
    plate(s.cam, "L'AMENDE", 15, '#F4F0E8', '#140C1C', 540, 690, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const gv = sprite(s.cam, gavel(), 8, 540, 900, 5); pop(gv, a0(i) + .05); tl.set(gv, { rotation: -25 }, t2 - .1); tl.set(gv, { rotation: 0 }, t2 + .05);
    big(s.cam, '200 MILLIONS €', 9, 'Y', 540, 1140, t2); punch(t2, 1.18); shake(t2, 14, .3); flash(t2); rainCoins(s.cam, t2); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tc = ww(i, 'conteste'), td = ww(i, 'disproportionnée');
    const p = sprite(s.cam, jouet(), 6, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'TEMU CONTESTE', 10, '#F4F0E8', '#2A4AB0', 540, 690, tc); punch(tc, 1.12);
    plate(s.cam, 'DISPROPORTIONNÉE', 7, '#140C1C', '#F2C94C', 540, 1140, td); punch(td, 1.14); }
  cryPig(12, 'DANGER ?!', 'danger');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const tp = ww(i, 'prix'), tc = ww(i, 'contrôle'), tt = ww(i, 'toi'); const p = sprite(s.cam, jouet(), 6, 540, 950, 5); pop(p, tp);
    plate(s.cam, 'À CE PRIX-LÀ', 10, '#140C1C', '#F2C94C', 540, 1140, tp, tc); punch(tp, 1.1);
    plate(s.cam, 'LE CONTRÔLE', 11, '#140C1C', '#F4F0E8', 540, 1140, tc, tt); punch(tc, 1.1);
    big(s.cam, "C'ÉTAIT TOI", 12, 'Y', 540, 1140, tt); punch(tt, 1.18); shake(tt, 14, .3); flash(tt); }
  endQ('TU COMMANDES SUR TEMU ?', 13);
})();
