#!/usr/bin/env python3
# norm.py entree.wav sortie.wav : volume vers -14.5 LUFS, crête -1.5 dB (limiteur doux)
import sys, numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy.ndimage import maximum_filter1d, uniform_filter1d
x, sr = sf.read(sys.argv[1], always_2d=True)
m = pyln.Meter(sr); lim = 10 ** (-1.5 / 20)
y = x.copy()
for _ in range(4):
    y = y * 10 ** ((-14.5 - m.integrated_loudness(y)) / 20)
    env = maximum_filter1d(np.abs(y).max(1), int(sr * .01))
    gr = np.minimum(1, lim / np.maximum(env, 1e-9))
    gr = np.minimum(gr, uniform_filter1d(gr, int(sr * .02)))
    y = y * gr[:, None]
y = np.clip(y, -lim, lim)
sf.write(sys.argv[2], y.astype('float32'), sr, subtype='PCM_16')
print('LUFS %.1f peak dB %.1f' % (m.integrated_loudness(y), 20 * np.log10(np.abs(y).max())))
