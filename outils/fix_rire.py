#!/usr/bin/env python3
# fix_rire.py NN : recale « Comme avant ? / Ha ha ha ! / Avant » (réplique 1) d'après les silences de c1.wav
# (whisper rate souvent le rire). À lancer après assemble_mai.py.
import sys, json, re, subprocess
nn = sys.argv[1]; A = '/home/user/prod/audio'
S = json.load(open(f'{A}/segs{nn}.json')); W = json.load(open(f'{A}/words{nn}.json'))
out = subprocess.run(['ffmpeg', '-i', f'{A}/n/v{nn}/c1.wav', '-af', 'silencedetect=n=-35dB:d=0.08', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', out)]; en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', out)]
sil = list(zip(st, en))
t1 = S[2][1]
s0 = next(s for s in sil if s[1] - s[0] > .2)
laugh = s0[1]; av = next(e for s, e in sil if e > laugh + .5)
first = W.index(next(w for w in W if w[1] >= t1 - .01))
for q, (a, b) in enumerate([(0, .14), (.14, s0[0])]): W[first + q][1:] = [round(t1 + a, 3), round(t1 + b, 3)]
L = (av - .12 - laugh) / 3
for q in range(3): W[first + 2 + q][1:] = [round(t1 + laugh + q * L, 3), round(t1 + laugh + (q + 1) * L, 3)]
W[first + 5][1] = round(t1 + av + .03, 3); W[first + 5][2] = max(W[first + 5][2], W[first + 5][1] + .2)
S[2][2] = S[3][1] = round(t1 + laugh - .05, 3); S[3][2] = S[4][1] = round(t1 + av - .05, 3)
json.dump(S, open(f'{A}/segs{nn}.json', 'w')); json.dump(W, open(f'{A}/words{nn}.json', 'w'), ensure_ascii=False)
print('rire', S[2:5], W[first:first + 6])
