"""Proof sheet: for each in-shot action, the frame 4 frames AFTER its word starts, labelled with the word and time.
If the action is visible in that frame, the action landed on its word.
Usage: python actionsheet.py <video> <words.json> <out.jpg>"""
import sys, json, subprocess, io
from PIL import Image, ImageDraw, ImageFont
video, words_f, out = sys.argv[1:4]
W = json.load(open(words_f, encoding="utf-8"))
ACTIONS = [(1, "birthday", "date flips to 26"), (2, "guns", "revolver slides in"), (2, "walls", "wall shadow + crack"),
           (5, "infected", "infected in window"), (6, "choice", "fist"), (8, "gun", "gun goes grey"), (9, "beard", "beard goes grey"),
           (10, "scars", "scar goes grey"), (14, "tommy", "TOMMY label"), (16, "fights", "shove"), (17, "trouble", "ball hits window"),
           (20, "sarah", "SARAH label"), (24, "money", "pay stub"), (28, "2013", "26 circled"), (33, "watch", "box open: watch"),
           (35, "on", "watch clicks shut"), (37, "asleep", "head on shoulder"), (45, "over", "brain covered"),
           (46, "smashes", "glass smashes"), (47, "shoot", "muzzle flash")]
TW, TH, COLS = 400, 225, 5
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 16)
rows = (len(ACTIONS) + COLS - 1) // COLS
sheet = Image.new("RGB", (COLS * TW, rows * (TH + 30)), (20, 16, 20))
for i, (n, w, label) in enumerate(ACTIONS):
    t = next(x["t"] for x in W if x["n"] == n and x["w"] == w) + 4 / 30
    png = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1", "-vf", f"scale={TW}:{TH}",
                          "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
    x, y = (i % COLS) * TW, (i // COLS) * (TH + 30)
    sheet.paste(Image.open(io.BytesIO(png)).convert("RGB"), (x, y))
    ImageDraw.Draw(sheet).text((x + 5, y + TH + 5), f'"{w}" {t - 4/30:.2f}s: {label}', font=font, fill=(255, 220, 80))
sheet.save(out, quality=88)
print("saved", out)
