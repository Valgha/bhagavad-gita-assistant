"""Build site/verses.js from the raw public dataset (raw/verse.json, raw/translation.json).
English: Swami Sivananda (primary) and Shri Purohit Swami (alternate)."""
import json, re, sys, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
raw = root / "raw"
verses = json.load(open(raw / "verse.json", encoding="utf-8"))
trans = json.load(open(raw / "translation.json", encoding="utf-8"))

by = {}
for t in trans:
    if t["lang"] == "english" and t["authorName"] in ("Swami Sivananda", "Shri Purohit Swami"):
        by[(t["authorName"], t["verse_id"])] = re.sub(r"\s+", " ", t["description"]).strip()

def clean_lines(s):
    return [re.sub(r"\s+", " ", l).strip() for l in s.split("\n") if l.strip()]

out, seen = [], {}
for v in verses:
    sa = clean_lines(v["text"])
    tr = clean_lines(v["transliteration"])
    sp = ""
    if sa and sa[0].rstrip().endswith("उवाच"):
        sa = sa[1:]
    if tr and tr[0].lower().endswith("uvācha"):
        sp = tr[0]
        tr = tr[1:]
    # drop trailing verse-number marker from Sanskrit e.g. ।।1.1।।
    sa = [re.sub(r"।।\s*[\d\.\-]+\s*।।", "।।", l) for l in sa]
    key = f'{v["chapter_number"]}.{v["verse_number"]}'
    if key in seen:
        print("DUPLICATE KEY", key, file=sys.stderr)
    seen[key] = 1
    out.append({
        "c": v["chapter_number"], "v": v["verse_number"],
        "sa": sa, "tr": tr, "sp": sp,
        "en": by.get(("Swami Sivananda", v["id"]), ""),
        "en2": by.get(("Shri Purohit Swami", v["id"]), ""),
    })

missing = [o for o in out if not o["en"]]
print(len(out), "verses;", len(missing), "missing Sivananda text")
(root / "docs").mkdir(exist_ok=True)
with open(root / "docs" / "verses.js", "w", encoding="utf-8") as f:
    f.write("window.GITA_VERSES=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
