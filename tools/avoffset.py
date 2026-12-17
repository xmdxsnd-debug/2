"""Measure the offset between the voice track and the audio inside the finished video, every 10 s,
by cross-correlating loudness envelopes (10 ms). 0 everywhere = picture timeline and voice are in sync.
Usage: python avoffset.py <voice.wav> <final-audio.wav>"""
import sys, wave
import numpy as np
def env(path):
    with wave.open(path) as w:
        sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
        a = np.frombuffer(w.readframes(n), np.int16).astype(np.float32).reshape(-1, ch).mean(1)
    hop = sr // 100
    m = len(a) // hop
    return np.sqrt((a[: m * hop].reshape(m, hop) ** 2).mean(1))
v, f = env(sys.argv[1]), env(sys.argv[2])
for start in range(0, min(len(v), len(f)) - 1000, 1000):
    a = v[start:start + 1000]; a = (a - a.mean()) / (a.std() + 1e-9)
    best, lag = -1e9, 0
    for L in range(-80, 81):
        if start + L < 0 or start + L + 1000 > len(f): continue
        b = f[start + L:start + L + 1000]; b = (b - b.mean()) / (b.std() + 1e-9)
        c = float((a * b).mean())
        if c > best: best, lag = c, L
    print(f"{start / 100:6.1f}s  final audio is {lag * 10:+4d} ms vs voice  (match {best:.2f})")
