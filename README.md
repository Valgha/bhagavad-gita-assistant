# Ghadvat Gita Assisstant

A chat assistant for the Bhagavad Gita that is **not AI**. You describe what is on your mind
("I'm lost", "I can't focus", "I lost my father") and it replies with the actual verses
(Sanskrit, transliteration, English) plus a short note on where that situation appears in the story.

## How it works

- `docs/verses.js`: all 700 verses. English by Swami Sivananda, alternate by Shri Purohit Swami.
- `docs/topics.js`: ~40 hand-written situations. Each has the phrases people actually say,
  a note on where it appears in the Gita, and the verses that address it.
- `docs/engine.js`: matches your message to a topic with plain keyword and phrase scoring.
  Falls back to a word-frequency search over the verse text. Also understands `2.47`,
  `chapter 6`, `verse 20 of chapter 2`, `more`, and greetings.
- `docs/index.html`, `style.css`, `app.js`: the chat page. No backend, no network calls,
  so it can be hosted on any static host (GitHub Pages works).

## Run it

```powershell
python -m http.server 8765 --directory docs
```

Then open http://127.0.0.1:8765/.

## Maintain it

- Add or tune a situation: edit `docs/topics.js`, then run `node scripts/validate.js`
  (checks every verse reference resolves).
- Try questions without the browser: `node scripts/try.js "I'm lost" "2.47"`.
- Rebuild verses from the raw dataset: `python -I -X utf8 scripts/build_verses.py`
  (raw data from github.com/gita/gita, kept in `raw/`).
