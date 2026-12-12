/* Gita matching engine. No AI, no network: plain keyword/phrase scoring over a
   hand-curated topic index, with a word-frequency (TF-IDF) search over the verse text as a fallback. */
(function (root) {
  "use strict";

  function stem(w) {
    w = w.replace(/'/g, "");
    if (w.length > 4) {
      if (/ies$/.test(w)) w = w.slice(0, -3) + "y";
      else if (/ing$/.test(w) && w.length > 5) w = w.slice(0, -3);
      else if (/ed$/.test(w) && w.length > 4) w = w.slice(0, -2);
      else if (/es$/.test(w) && w.length > 4) w = w.slice(0, -2);
      else if (/s$/.test(w) && !/ss$/.test(w) && !/us$/.test(w)) w = w.slice(0, -1);
    }
    if (w.length > 3 && /([bdgmnprt])\1$/.test(w)) w = w.slice(0, -1);
    if (w.length > 3 && /e$/.test(w)) w = w.slice(0, -1);
    return w;
  }

  function tokens(s) {
    return s
      .toLowerCase()
      .replace(/[‘’`]/g, "'")
      .replace(/[^a-z0-9' ]+/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map(stem);
  }

  function containsRun(hay, needle) {
    if (!needle.length || needle.length > hay.length) return false;
    for (var i = 0; i <= hay.length - needle.length; i++) {
      var ok = true;
      for (var j = 0; j < needle.length; j++) {
        if (hay[i + j] !== needle[j]) { ok = false; break; }
      }
      if (ok) return true;
    }
    return false;
  }

  function Engine(verses, topics, chapters, stopSet) {
    var self = this;
    this.verses = verses;
    this.topics = topics;
    this.chapters = chapters;
    this.stop = stopSet;
    this.byRef = {};
    this.chapterVerses = {};
    verses.forEach(function (v, i) {
      v.ref = v.c + "." + v.v;
      v.idx = i;
      self.byRef[v.ref] = v;
      (self.chapterVerses[v.c] = self.chapterVerses[v.c] || []).push(v);
    });

    // Pre-stem topic keys once.
    topics.forEach(function (t) {
      t._k = t.keys.map(function (k) { return tokens(k); }).filter(function (k) { return k.length; });
    });

    // Build TF-IDF index over English text.
    var stopStems = new Set();
    stopSet.forEach(function (w) { stopStems.add(stem(w)); });
    this.stopStems = stopStems;
    this.df = {};
    this.docs = verses.map(function (v) {
      var toks = tokens(v.en + " " + v.en2).filter(function (t) { return !stopStems.has(t) && t.length > 2; });
      var tf = {};
      toks.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
      Object.keys(tf).forEach(function (t) { self.df[t] = (self.df[t] || 0) + 1; });
      return { tf: tf, len: toks.length };
    });
    this.N = verses.length;
  }

  Engine.prototype.get = function (ref) { return this.byRef[ref] || null; };
  Engine.prototype.next = function (v) { return this.verses[v.idx + 1] || null; };

  Engine.prototype.scoreTopics = function (q) {
    var qt = tokens(q);
    var out = [];
    this.topics.forEach(function (t) {
      var score = 0, hits = [];
      t._k.forEach(function (k, i) {
        if (containsRun(qt, k)) {
          score += k.length === 1 ? 2 : 2 + k.length * 1.5;
          hits.push(t.keys[i]);
        }
      });
      if (score > 0) out.push({ topic: t, score: score, hits: hits });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  };

  Engine.prototype.search = function (q, limit) {
    var self = this;
    var qt = tokens(q).filter(function (t) { return !self.stopStems.has(t) && t.length > 2; });
    if (!qt.length) return [];
    var scored = [];
    this.docs.forEach(function (d, i) {
      var s = 0, matched = 0;
      qt.forEach(function (t) {
        if (d.tf[t]) {
          matched++;
          s += Math.log(1 + self.N / self.df[t]) * (1 + Math.log(d.tf[t]));
        }
      });
      if (matched) scored.push({ v: self.verses[i], score: (s * matched) / Math.sqrt(d.len + 10) });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, limit || 3);
  };

  /* Interpret a message. Returns one of:
     {type:'greet'|'thanks'|'more'|'none'}
     {type:'verse', verse} | {type:'badref', text}
     {type:'chapter', n}
     {type:'topic', topic, also:[topic...]}
     {type:'search', verses:[...]} */
  Engine.prototype.interpret = function (raw) {
    var q = raw.trim();
    var low = q.toLowerCase().replace(/[‘’]/g, "'");
    if (!low) return { type: "none" };

    if (/^(hi+|hello+|hey+|hola|namaste|namaskar|pranam|hare krishna|radhe radhe|jai shri krishna|jai shree krishna|good (morning|afternoon|evening)|sup|yo)\b[\s!.,]*$/.test(low))
      return { type: "greet" };
    if (/^(thanks?|thank you|thx|ty|dhanyavad|dhanyawad|shukriya|great|awesome|nice|ok|okay|cool|got it)[\s!.,]*$/.test(low))
      return { type: "thanks" };
    if (/^(more|next|another|show more|continue|go on|keep going|more verses|another one|next verse|what next|and then)[\s!.?]*$/.test(low))
      return { type: "more" };

    // Chapter + verse: "chapter 2 verse 47", "ch 2 v 47", "gita 2:47", "bg 2.47", "2.47"
    var mm = low.match(/(?:chapter|ch\.?|adhyaya)\s*(\d{1,2})\s*(?:,|-)?\s*(?:verse|v\.?|shloka|sloka|shlok|text)\s*(\d{1,3})/);
    var mv = low.match(/(?:verse|shloka|sloka|shlok)\s*(\d{1,3})\s*(?:of|in|from)\s*(?:chapter|ch\.?)\s*(\d{1,2})/);
    var c, v;
    if (mm) {
      c = +mm[1]; v = +mm[2];
    } else if (mv) {
      v = +mv[1]; c = +mv[2];
    } else {
      var mr = low.match(/(?:^|[^\d])(\d{1,2})\s*[.:]\s*(\d{1,3})(?!\d)/);
      if (mr) { c = +mr[1]; v = +mr[2]; }
    }
    if (c && v) {
      var verse = this.byRef[c + "." + v];
      if (verse) return { type: "verse", verse: verse };
      var cv = this.chapterVerses[c];
      return {
        type: "badref",
        text: cv
          ? "Chapter " + c + " has verses 1 to " + cv[cv.length - 1].v + ", so there is no verse " + v + "."
          : "The Gita has 18 chapters, so there is no chapter " + c + "."
      };
    }

    var mc = low.match(/(?:chapter|ch\.?|adhyaya)\s*(\d{1,2})\b/);
    if (mc) {
      var n = +mc[1];
      if (this.chapters[n]) return { type: "chapter", n: n };
      return { type: "badref", text: "The Gita has 18 chapters, so there is no chapter " + n + "." };
    }

    var scored = this.scoreTopics(q);
    if (scored.length) {
      var top = scored[0];
      var also = scored
        .slice(1, 4)
        .filter(function (s) { return s.score >= Math.max(2, top.score * 0.4); })
        .map(function (s) { return s.topic; });
      return { type: "topic", topic: top.topic, also: also, hits: top.hits };
    }

    var found = this.search(q, 3);
    if (found.length && found[0].score >= 1.2) return { type: "search", verses: found.map(function (f) { return f.v; }) };
    return { type: "none" };
  };

  root.GitaEngine = Engine;
  if (typeof module !== "undefined" && module.exports) module.exports = Engine;
})(typeof window !== "undefined" ? window : globalThis);
