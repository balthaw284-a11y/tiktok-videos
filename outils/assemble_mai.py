#!/usr/bin/env python3
# assemble_mai.py NN dossier_wav lignes.txt [tempo]
# lignes.txt : une réplique par ligne « P|texte » (cochon) ou « L|texte » (loup) ; « || » dans le texte = nouveau plan
# dossier_wav : l0.wav, l1.wav ... (une par ligne)
import sys, os, json, re, subprocess, difflib, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
nn, D, LF = sys.argv[1], sys.argv[2], sys.argv[3]; tempo = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
A = '/home/user/prod/audio'
lines = [l.rstrip('\n') for l in open(LF, encoding='utf-8') if l.strip()]
mod = WhisperModel('small', device='cpu', compute_type='int8')
norm = lambda w: re.sub(r"[^a-zà-ÿ0-9']", '', w.lower().replace('’', "'"))
SR = 48000; t = 0.1; out = []; words = []; segs = []
for k, ln in enumerate(lines):
    who, txt = ln.split('|', 1)
    src = os.path.join(D, f'l{k}.wav'); c = os.path.join(D, f'c{k}.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', f'silenceremove=start_periods=1:start_threshold=-50dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-50dB,atempo={tempo}', '-ar', str(SR), '-ac', '1', c], check=True)
    x, _ = sf.read(c)
    r, _ = mod.transcribe(resample_poly(x, 16000, SR).astype('float32'), language='fr', word_timestamps=True)
    heard = [w for s in r for w in s.words]
    print('entendu', k, ' '.join(w.word.strip() for w in heard))
    parts = txt.split('||'); tw = []; pidx = []
    for pi, p in enumerate(parts):
        ws = p.split(); pidx.append(len(tw)); tw += ws
    # fusionner la ponctuation seule
    tw2 = []; remap = []
    for w in tw:
        if not norm(w) and tw2: tw2[-1] += ' ' + w
        else: tw2.append(w)
        remap.append(len(tw2) - 1)
    pidx = [remap[i] if i < len(remap) else len(tw2) - 1 for i in pidx]
    tt = [None] * len(tw2)
    sm = difflib.SequenceMatcher(None, [norm(w) for w in tw2], [norm(w.word) for w in heard], autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for q in range(n): tt[a + q] = [heard[b + q].start, heard[b + q].end]
    dur = len(x) / SR
    for i in range(len(tt)):
        if tt[i] is None:
            j = i - 1; pe = tt[j][1] if j >= 0 and tt[j] else 0.0
            nx = next((tt[q][0] for q in range(i + 1, len(tt)) if tt[q]), dur)
            miss = [q for q in range(i, len(tt)) if tt[q] is None and (q == i or tt[q - 1] is None)]
            m = 1; 
            while i + m < len(tt) and tt[i + m] is None: m += 1
            step = (nx - pe) / m
            for q in range(m): tt[i + q] = [pe + q * step, pe + (q + 1) * step]
    for i, w in enumerate(tw2): words.append([w, round(t + tt[i][0], 3), round(t + tt[i][1], 3)])
    for pi, s0 in enumerate(pidx):
        st = t if pi == 0 else t + tt[s0][0] - 0.05
        segs.append([who, round(st, 3)])
    out.append((t, x)); t += dur + 0.12
Dur = t + 0.8
for i in range(len(segs)): segs[i].append(segs[i + 1][1] if i + 1 < len(segs) else round(t - 0.12, 3))
bad = [s for s in segs if s[2] - s[1] <= 0.05]
if bad: print('ATTENTION plans trop courts (mot répété ?) :', bad)
mix = np.zeros(int(Dur * SR)); 
for st, x in out: i = int(st * SR); mix[i:i + len(x)] += x
mix += np.random.default_rng(1).normal(0, 0.0008, len(mix))
sf.write(f'{A}/r2_mix{nn}_raw.wav', np.stack([mix, mix], 1).astype('float32'), SR, subtype='FLOAT')
json.dump(words, open(f'{A}/words{nn}.json', 'w'), ensure_ascii=False)
json.dump(segs, open(f'{A}/segs{nn}.json', 'w'))
print('duree', round(Dur, 2)); print('plans', len(segs)); print(segs)
