
  // ======================= PLANS v95 : l'abonnement fantôme =======================
  const pop = (e, t) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.6 }, t); tl.set(e, { scale: 1 }, t + .08); };
  const taxi = () => { const g = grid(40, 22); rect(g, 15, 0, 10, 3, 'K'); rect(g, 16, 1, 8, 1, 'Y'); rect(g, 8, 3, 24, 7, '#F2C94C'); rect(g, 11, 4, 8, 5, '#8ACAEA'); rect(g, 21, 4, 8, 5, '#8ACAEA'); rect(g, 1, 10, 38, 7, '#F2C94C'); for (let x = 2; x < 38; x += 4) rect(g, x, 12, 2, 2, 'K'); rect(g, 5, 16, 7, 6, 'K'); rect(g, 28, 16, 7, 6, 'K'); return outline(g, 'K'); };
  const ecrans = () => { const g = grid(36, 40); for (let k = 0; k < 5; k++) { rect(g, k * 4, k * 4, 16, 24, 'K'); rect(g, k * 4 + 1, k * 4 + 2, 14, 19, k === 4 ? '#C8302E' : '#5A5A6A'); } return outline(g, 'K'); };
  { const i = 0, s = plan(i); const v = actor(s.cam, pig, 8, 320, 930, a0(i), a1(i)); const tt = ww(i, 'trajet'); const p = sprite(s.cam, phone(), 4, 800, 960, 6); pop(p, ww(i, 'commande'));
    plate(s.cam, 'UN TRAJET', 15, '#140C1C', '#F2C94C', 540, 690, tt); punch(tt, 1.12); jump(v, tt, 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, workshop); trans(i, 's'); const v = actor(s.cam, pig, 10, 360, 900, a0(i), a1(i)); const tc = ww(i, 'course');
    plate(s.cam, 'JUSTE LA COURSE', 10, '#140C1C', '#5AA84A', 540, 690, tc); punch(tc, 1.12); jump(v, ww(i, 'comme'), 30); const k = sprite(s.cam, check(), 7, 820, 960, 6); pop(k, tc); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .05); punch(a0(i) + .05, 1.1);
    const tt = ww(i, 'taxi'); const t = sprite(s.cam, taxi(), 7, 540, 950, 5); pop(t, ww(i, 'petit')); plate(s.cam, 'LE TAXI', 15, '#140C1C', '#F2C94C', 540, 1140, tt); punch(tt, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); sprite(s.cam, taxi(), 7, 540, 950, 5); const tc = ww(i, 'course'), tb = ww(i, 'basta');
    plate(s.cam, 'LA COURSE', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05); punch(tc, 1.1);
    plate(s.cam, 'ET BASTA', 15, '#140C1C', '#5AA84A', 540, 1140, tb); punch(tb, 1.14); const k = sprite(s.cam, check(), 7, 840, 860, 7); pop(k, tb); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); const ta = ww(i, 'avril'), tf = ww(i, 'ftc'), to = ww(i, 'one');
    big(s.cam, 'AVRIL 2025', 15, 'Y', 540, 680, a0(i) + .05, tf); punch(ta, 1.12);
    plate(s.cam, 'LA FTC ACCUSE', 12, '#F4F0E8', '#2A4AB0', 540, 690, tf); punch(tf, 1.1);
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'ABONNEMENT UBER ONE', 8, '#140C1C', '#F2C94C', 540, 1140, to); punch(to, 1.14); }
  { const i = 8, s = plan(i, workshop); trans(i, 'f'); const tc = ww(i, 'clients'), ta = ww(i, 'accepté');
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'À DES CLIENTS', 12, '#140C1C', '#F4F0E8', 540, 690, tc); punch(tc, 1.1);
    plate(s.cam, 'QUI NE VOULAIENT PAS', 7, '#F4F0E8', '#C8302E', 540, 1140, ta); punch(ta, 1.18); shake(ta, 14, .3); flash(ta); rainCoins(s.cam, ta); }
  { const r = angryPig(9, 'arrêter'); big(r.s.cam, 'POUR ARRÊTER ?!', 9, 'Y', 540, 1135, ww(9, 'arrêter')); }
  { const i = 10, s = plan(i, workshop); trans(i, 's'); const tf = ww(i, 'ftc'), t2 = ww(i, '23'), t3 = ww(i, '32'), tr = ww(i, 'résilier');
    plate(s.cam, 'SELON LA FTC', 12, '#F4F0E8', '#2A4AB0', 540, 690, a0(i) + .05); punch(tf, 1.1);
    const e = sprite(s.cam, ecrans(), 7, 540, 940, 5); pop(e, t2); const p0 = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p0, a0(i) + .05); tl.set(p0, { autoAlpha: 0 }, t2);
    big(s.cam, '23 ÉCRANS', 15, 'Y', 540, 1140, t2, t3); punch(t2, 1.16); shake(t2, 10, .2);
    big(s.cam, '32 ACTIONS', 14, 'Y', 540, 1140, t3); punch(t3, 1.16); shake(t3, 10, .2); flash(tr); }
  { const i = 11, s = plan(i, workshop); trans(i, 'b'); const tu = ww(i, 'uber'), tc = ww(i, 'clair');
    const p = sprite(s.cam, phone(), 5, 540, 950, 5); pop(p, a0(i) + .05);
    plate(s.cam, 'UBER CONTESTE', 12, '#F4F0E8', '#140C1C', 540, 690, tu); punch(tu, 1.12);
    plate(s.cam, 'TOUT EST CLAIR', 11, '#140C1C', '#F2C94C', 540, 1140, tc); punch(tc, 1.14); }
  cryPig(12, 'TOUT SEUL ?!', 'seul');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); plate(s.cam, 'POUR MOI', 15, '#140C1C', '#F4F0E8', 540, 690, a0(i) + .05);
    const ts = ww(i, 'sortie'), tv = ww(i, 'vingt'); const e = sprite(s.cam, ecrans(), 7, 540, 940, 5); pop(e, a0(i) + .05);
    plate(s.cam, 'LA SORTIE', 15, '#140C1C', '#F2C94C', 540, 1140, ts, tv); punch(ts, 1.1);
    big(s.cam, '23E ÉCRAN', 15, 'Y', 540, 1140, tv); punch(tv, 1.18); shake(tv, 14, .3); flash(tv); }
  endQ('ABONNÉ SANS LE VOULOIR ?', 13);
})();
