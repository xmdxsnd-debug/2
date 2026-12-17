import json

with open("episodes/zuko/sentences.json", "r", encoding="utf-8") as f:
    sentences = json.load(f)

shots = []
sent_rows = []
for idx, s in enumerate(sentences):
    i = idx + 1
    is_ch = s.get("isChapter", False)
    sent_rows.append({"n": i, "start": s["t0"]})
    shots.append({
        "from": i,
        "to": i,
        "loc": "PALACE",
        "out": "cut",
        "start": s["t0"],
        "end": s["t1"],
        "chapter": s["text"] if is_ch else f"Ch {s.get('chapter', 0)}",
    })

with open("episodes/zuko/shots.json", "w", encoding="utf-8") as f:
    json.dump(shots, f, ensure_ascii=False, indent=2)
with open("episodes/zuko/sentences_film.json", "w", encoding="utf-8") as f:
    json.dump(sent_rows, f, ensure_ascii=False, indent=2)

print(f"Updated {len(shots)} shots and {len(sent_rows)} sentence rows")
