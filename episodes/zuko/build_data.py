import json, re

with open("episodes/zuko/transcript.txt", "r", encoding="utf-8") as f:
    lines = [l.strip() for l in f if l.strip()]

def parse_ts(s):
    m, sec = s.split(":")
    return round(int(m) * 60 + float(sec), 3)

sentences = []
words = []
chapters = []
cur_ch = 0

for idx, line in enumerate(lines):
    m = re.match(r"\[(\d+:\d+\.\d+)\s*-\s*(\d+:\d+\.\d+)\]\s*(.*)", line)
    if not m:
        continue
    t0 = parse_ts(m.group(1))
    t1 = parse_ts(m.group(2))
    text = m.group(3).strip()

    is_ch = False
    for prefix in ["Prologue:", "Chapter ", "Final Chapter:", "Outro:"]:
        if text.startswith(prefix):
            is_ch = True
            cur_ch += 1
            chapters.append({"chapter": cur_ch, "title": text, "t0": t0, "t1": t1})
            break

    sentences.append({
        "i": idx,
        "t0": t0,
        "t1": t1,
        "text": text,
        "chapter": cur_ch,
        "isChapter": is_ch
    })

    toks = text.split()
    dur = max(0.1, t1 - t0)
    step = dur / max(1, len(toks))
    for wi, w in enumerate(toks):
        words.append({
            "s": idx,
            "w": w,
            "t0": round(t0 + wi * step, 3),
            "t1": round(t0 + (wi + 1) * step, 3)
        })

with open("episodes/zuko/sentences.json", "w", encoding="utf-8") as f:
    json.dump(sentences, f, ensure_ascii=False, indent=2)
with open("episodes/zuko/words.json", "w", encoding="utf-8") as f:
    json.dump(words, f, ensure_ascii=False, indent=2)
with open("episodes/zuko/chapters.json", "w", encoding="utf-8") as f:
    json.dump(chapters, f, ensure_ascii=False, indent=2)

print(f"Generated {len(sentences)} sentences, {len(words)} words, {len(chapters)} chapters. End={sentences[-1]['t1']}s")
