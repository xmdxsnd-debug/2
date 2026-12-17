"""Every spoken line next to the frame shown while it is heard (middle of the line).
Usage: python linesheet.py <video> <heard.json> <out.jpg>"""
import sys, json, subprocess, io
from PIL import Image, ImageDraw, ImageFont
video, heard_f, out = sys.argv[1:4]
heard = json.load(open(heard_f, encoding="utf-8"))
TW, TH, COLS = 400, 225, 6
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 15)
rows = (len(heard) + COLS - 1) // COLS
sheet = Image.new("RGB", (COLS * TW, rows * (TH + 58)), (20, 16, 20))
for i, s in enumerate(heard):
    t = (s["start"] + s["end"]) / 2
    png = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", video, "-frames:v", "1", "-vf", f"scale={TW}:{TH}",
                          "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
    img = Image.open(io.BytesIO(png)).convert("RGB")
    x, y = (i % COLS) * TW, (i // COLS) * (TH + 58)
    sheet.paste(img, (x, y))
    d = ImageDraw.Draw(sheet)
    words, line, lines = s["text"].split(), "", []
    for w in words:
        if d.textlength(line + " " + w, font=font) > TW - 10: lines.append(line); line = w
        else: line = (line + " " + w).strip()
    lines.append(line)
    d.text((x + 4, y + 2), f"#{s['n']} {s['start']:.1f}s", font=font, fill=(255, 220, 80))
    for k, l in enumerate(lines[:3]): d.text((x + 5, y + TH + 3 + k * 18), l, font=font, fill=(240, 236, 226))
sheet.save(out, quality=88)
print("saved", out, sheet.size)
