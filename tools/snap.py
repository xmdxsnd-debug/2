"""Snap sentence start times to the real speech onset in the voice track.
Whisper word times drift by up to ~0.6 s; the onset (the moment the sound rises out of a pause) is exact.
For each sentence: look in [start-0.9, start+0.4] for onsets (>=0.12 s below -38 dBFS, then a rise above -30 dBFS);
take the one closest to Whisper's start. Writes <out.json> with start (snapped) and whisperStart.
Usage: python snap.py <voice.wav> <sentences.json> <out.json>"""
import sys, json, wave
import numpy as np
wav, sent_f, out_f = sys.argv[1:4]
with wave.open(wav) as w:
    sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
    a = np.frombuffer(w.readframes(n), np.int16).astype(np.float32) / 32768
a = a.reshape(-1, ch).mean(1)
hop = int(sr * 0.01)
rms = np.sqrt(np.convolve(a ** 2, np.ones(hop) / hop, "same")[::hop] + 1e-12)
db = 20 * np.log10(rms)
quiet = db < -38
onsets = []
for i in range(12, len(db)):
    if db[i] > -30 and db[i - 1] <= -30 and quiet[i - 12:i - 2].mean() > 0.7:
        j = i
        while j > 0 and db[j - 1] > -42: j -= 1   # walk back to where the sound really starts
        onsets.append(j * 0.01)
S = json.load(open(sent_f, encoding="utf-8"))
moved = []
for s in S:
    near = [o for o in onsets if s["start"] - 0.9 <= o <= s["start"] + 0.4]
    s["whisperStart"] = s["start"]
    if near:
        best = min(near, key=lambda o: abs(o - s["start"]))
        moved.append(round(best - s["start"], 2))
        s["start"] = round(best, 2)
json.dump(S, open(out_f, "w", encoding="utf-8"), indent=1)
moved = np.array(moved)
print(f"onsets found {len(onsets)}; sentences snapped {len(moved)}/{len(S)}; shift mean {moved.mean():.2f} s, min {moved.min():.2f}, max {moved.max():.2f}")
