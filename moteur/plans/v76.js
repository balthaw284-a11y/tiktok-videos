  // ======================= PLANS v76 : résilier, le labyrinthe =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const door = () => { const g = grid(30, 46); rect(g, 0, 0, 30, 46, 'd'); rect(g, 3, 3, 24, 43, 'D'); rect(g, 6, 6, 18, 14, 'd'); rect(g, 6, 24, 18, 18, 'd'); disc(g, 22, 25, 2, 2, 'Y'); return outline(g, 'K'); };
  const maze = () => { const g = grid(34, 34); rect(g, 0, 0, 34, 34, '#2A4AB0'); const wl = [[0,0,34,2],[0,32,34,2],[0,0,2,34],[32,0,2,28],[6,6,22,2],[6,6,2,20],[12,12,16,2],[26,12,2,16],[12,12,2,14],[6,26,16,2],[18,18,2,10]]; wl.forEach(([x, y, w, h]) => rect(g, x, y, w, h, 'Y')); return outline(g, 'K'); };
  const sword = () => { const g = grid(14, 40); rect(g, 6, 0, 3, 28, 'W'); rect(g, 7, 1, 1, 26, '#D8D8D8'); rect(g, 1, 28, 13, 3, 'Y'); rect(g, 6, 31, 3, 7, 'D'); disc(g, 7, 38, 2, 2, 'Y'); return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const p = sprite(s.cam, phone(), 6, 790, 980, 6); pop(p, a0(i) + .1);
    const ta = ww(i, 'abonnement'); plate(s.cam, 'MON ABONNEMENT', 12, '#140C1C', '#F2C94C', 540, 690, a0(i) + .1); punch(ta, 1.12); jump(v, ww(i, 'résilie'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tc = ww(i, 'clic');
    plate(s.cam, 'UN CLIC', 14, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.14); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tc); sparks(s.cam, 820, 940, tc, a1(i)); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const p = sprite(s.cam, phone('G'), 7, 540, 960, 5); pop(p, a0(i) + .4); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, phone('G'), 7, 540, 960, 5); const ta = ww(i, 'appelais');
    plate(s.cam, 'TU APPELAIS', 13, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(ta, 1.1);
    const ts = ww(i, 'stop'), tf = ww(i, 'fini'); plate(s.cam, 'STOP', 16, '#F4F0E8', '#C8302E', 540, 1140, ts, tf); punch(ts, 1.16); shake(ts, 12, .25);
    plate(s.cam, "C'ÉTAIT FINI", 12, '#140C1C', '#5AA84A', 540, 1140, tf); punch(tf, 1.12); const k = sprite(s.cam, check(), 7, 820, 880, 7); pop(k, tf); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const tf = ww(i, 'ftc'); big(s.cam, 'ÉTATS-UNIS', 12, 'Y', 540, 680, a0(i) + .05, tf); punch(a0(i) + .05, 1.1);
    plate(s.cam, 'LA FTC', 14, '#F4F0E8', '#2A4AB0', 540, 690, tf); punch(tf, 1.1); const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, tf);
    const ta = ww(i, 'amazon'), tc = ww(i, 'compliqué'); plate(s.cam, 'ACCUSE AMAZON', 12, '#140C1C', '#F2C94C', 540, 1140, ta, tc); punch(ta, 1.12);
    plate(s.cam, 'SORTIE COMPLIQUÉE', 10, '#F4F0E8', '#C8302E', 540, 1140, tc); punch(tc, 1.16); shake(tc, 12, .25); }
  { const i = 8, s = plan(i); trans(i, 'f'); plate(s.cam, 'EN INTERNE', 13, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const ti = ww(i, 'iliade'); big(s.cam, 'ILIADE', 20, 'Y', 540, 900, ti); punch(ti, 1.18); flash(ti);
    const tg = ww(i, 'guerre'); const sw = sprite(s.cam, sword(), 6, 975, 900, 6); pop(sw, tg); tl.set(sw, { rotation: -30 }, tg + .1); tl.set(sw, { rotation: 0 }, tg + .25);
    plate(s.cam, 'GUERRE DE TROIE', 11, '#F4F0E8', '#C8302E', 540, 1140, tg); punch(tg, 1.14); shake(tg, 12, .25); }
  { const r = angryPig(9, 'appelé'); big(r.s.cam, 'UNE GUERRE ?!', 11, 'Y', 540, 1150, ww(9, 'guerre')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const t2 = ww(i, '2,5'); big(s.cam, 'SEPTEMBRE 2025', 12, 'Y', 540, 680, a0(i) + .05, t2); punch(a0(i) + .05, 1.1);
    const tac = ww(i, 'accepte'); const gv = sprite(s.cam, gavel(), 8, 540, 950, 5); pop(gv, tac); tl.set(gv, { rotation: -25 }, tac + .1); tl.set(gv, { rotation: 0 }, tac + .25);
    big(s.cam, '2,5 MILLIARDS', 13, 'Y', 540, 680, t2); punch(t2, 1.18); shake(t2, 16, .3); flash(t2);
    const td = ww(i, 'dollars'); plate(s.cam, 'DE DOLLARS', 13, '#F4F0E8', '#C8302E', 540, 1140, td); punch(td, 1.14); rainCoins(s.cam, td, 10); }
  { const i = 11, s = plan(i, shop); trans(i, 'b'); plate(s.cam, 'SANS RECONNAÎTRE', 11, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); const w = sprite(s.cam, warnBox(), 7, 540, 950, 5); pop(w, a0(i) + .1);
    const tf = ww(i, 'faute'); plate(s.cam, 'DE FAUTE', 14, '#140C1C', '#F2C94C', 540, 1140, tf); punch(tf, 1.14); shake(tf, 12, .25); }
  cryPig(12, 'EXPRÈS ?!', 'exprès');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); const tp = ww(i, 'porte'), tl3 = ww(i, 'labyrinthe');
    const d = sprite(s.cam, door(), 7, 540, 960, 4); pop(d, ww(i, "l'entrée")); plate(s.cam, 'UNE PORTE', 14, '#140C1C', '#5AA84A', 540, 690, a0(i) + .05, ww(i, 'sortie')); punch(tp, 1.12);
    tl.set(d, { autoAlpha: 0 }, ww(i, 'sortie')); const mz = sprite(s.cam, maze(), 7, 540, 920, 5); pop(mz, ww(i, 'sortie'));
    plate(s.cam, 'LA SORTIE', 14, '#F4F0E8', '#2A4AB0', 540, 690, ww(i, 'sortie')); plate(s.cam, 'UN LABYRINTHE', 10, '#F4F0E8', '#C8302E', 540, 1140, tl3); punch(tl3, 1.16); shake(tl3, 14, .3); }
  endQ('TU AS GALÉRÉ À RÉSILIER ?', 13);
})();
