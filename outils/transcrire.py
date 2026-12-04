#!/usr/bin/env python3
# transcrire.py fichier.wav : écrit fichier.wav.words.json
import sys, json, soundfile as sf, numpy as np
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
x, sr = sf.read(sys.argv[1], always_2d=True); x = x.mean(1)
if sr != 16000: x = resample_poly(x, 16000, sr)
mod = WhisperModel('small', device='cpu', compute_type='int8')
segs, _ = mod.transcribe(x.astype('float32'), language='fr', word_timestamps=True)
W = []
for s in segs:
    print('[%.2f-%.2f] %s' % (s.start, s.end, s.text))
    W += [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for w in s.words]
json.dump(W, open(sys.argv[1] + '.words.json', 'w'), ensure_ascii=False)
