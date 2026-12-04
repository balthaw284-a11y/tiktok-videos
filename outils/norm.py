#!/usr/bin/env python3
# norm.py entree.wav sortie.wav : volume vers -14.5 LUFS, crête -1.5 dB
import sys, numpy as np, soundfile as sf, pyloudnorm as pyln
x, sr = sf.read(sys.argv[1], always_2d=True)
m = pyln.Meter(sr)
l = m.integrated_loudness(x)
y = x * 10 ** ((-14.5 - l) / 20)
pk = np.abs(y).max(); lim = 10 ** (-1.5 / 20)
if pk > lim: y = y * lim / pk
sf.write(sys.argv[2], y.astype('float32'), sr, subtype='PCM_16')
print('LUFS %.1f peak dB %.1f' % (m.integrated_loudness(y), 20 * np.log10(np.abs(y).max())))
