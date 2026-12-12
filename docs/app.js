(function () {
  "use strict";

  var eng = new GitaEngine(GITA_VERSES, GITA_TOPICS, GITA_CHAPTERS, GITA_STOP);
  var PAGE = 4; // verses shown at a time
  var $ = function (id) { return document.getElementById(id); };
  var messages = $("messages"), input = $("input"), sidebar = $("sidebar");
  var last = null; // the list the user can page through: {verses:[...], shown:n}

  var topicById = {};
  GITA_TOPICS.forEach(function (t) { topicById[t.id] = t; });

  /* ---------- tiny DOM helper ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function scrollDown() { messages.scrollTop = messages.scrollHeight; }

  function userMsg(text) {
    var m = el("div", "msg user");
    m.appendChild(el("div", "bubble", text));
    messages.appendChild(m);
    scrollDown();
  }

  function botMsg() {
    var m = el("div", "msg bot");
    messages.appendChild(m);
    return m;
  }

  function bubble(m, paras, opts) {
    var b = el("div", "bubble" + (opts && opts.alert ? " alert" : ""));
    if (opts && opts.title) b.appendChild(el("div", "topic-title", opts.title));
    paras.forEach(function (p) { b.appendChild(el("p", null, p)); });
    m.appendChild(b);
    return b;
  }

  function chips(m, items, label) {
    if (!items.length) return;
    if (label) m.appendChild(el("div", "label", label));
    var row = el("div", "chips");
    items.forEach(function (it) {
      var c = el("button", "chip" + (it.solid ? " solid" : ""), it.text);
      c.type = "button";
      c.addEventListener("click", it.run);
      row.appendChild(c);
    });
    m.appendChild(row);
  }

  /* ---------- recitation: the browser's built-in speech, best Hindi female voice ---------- */
  var Voice = (function () {
    var synth = window.speechSynthesis;
    var api = { supported: !!(synth && window.SpeechSynthesisUtterance) };
    if (!api.supported) return api;

    // Preference order. Higher in the list wins.
    var PREFER = [/swara/i, /lekha/i, /kalpana/i, /google.*(hindi|हिन्दी)/i, /heera/i, /neerja/i];
    var MALE = /madhur|hemant|ravi|prabhat|rishi|aarav|kunal|male(?!.*female)/i;
    var picked = null;

    function pick() {
      var all = synth.getVoices();
      var hi = all.filter(function (x) { return /^hi([-_]|$)/i.test(x.lang) && !MALE.test(x.name); });
      var pool = hi.length ? hi : all.filter(function (x) { return /^(mr|sa)([-_]|$)/i.test(x.lang) && !MALE.test(x.name); });
      var best = null, bestRank = 1e9;
      pool.forEach(function (x) {
        var r = PREFER.findIndex(function (re) { return re.test(x.name); });
        if (r < 0) r = PREFER.length;
        if (/natural|online/i.test(x.name)) r -= 0.5; // neural voices sound far better
        if (r < bestRank) { best = x; bestRank = r; }
      });
      picked = best;
      return best;
    }
    pick();
    if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = pick;

    function speakable(v) {
      return v.sa.join(" ").replace(/ऽ/g, "").replace(/।।|॥/g, "।");
    }

    var current = null; // {btn, reset}
    function stop() {
      synth.cancel();
      if (current) { current.reset(); current = null; }
    }
    api.stop = stop;

    api.button = function (v) {
      var btn = el("button", "mini play", "▶ Play");
      btn.type = "button";
      btn.setAttribute("aria-label", "Listen to verse " + v.ref + " in Hindi");
      function reset() { btn.textContent = "▶ Play"; btn.classList.remove("on"); }
      btn.addEventListener("click", function () {
        if (current && current.btn === btn) { stop(); return; }
        stop();
        var voice = picked || pick();
        if (!voice) {
          // An English voice would mangle Devanagari, so say so instead of speaking nonsense.
          btn.textContent = "No Hindi voice on this device";
          btn.title = "Install a Hindi (India) voice in your system's speech settings, or open this page in Microsoft Edge or Chrome.";
          setTimeout(reset, 3500);
          return;
        }
        var u = new SpeechSynthesisUtterance(speakable(v));
        u.lang = voice.lang;
        u.voice = voice;
        u.rate = 0.82; // unhurried, closer to recitation
        u.pitch = 1.05;
        u.onend = u.onerror = function () { if (current && current.btn === btn) { current = null; reset(); } };
        current = { btn: btn, reset: reset };
        btn.textContent = "■ Stop";
        btn.classList.add("on");
        btn.title = "Voice: " + voice.name;
        synth.speak(u);
      });
      return btn;
    };
    return api;
  })();

  /* ---------- verse card ---------- */
  function verseCard(v, host) {
    var card = el("article", "verse");
    var ref = el("div", "ref");
    ref.appendChild(el("span", null, "Bhagavad Gita " + v.ref));
    var ch = GITA_CHAPTERS[v.c];
    ref.appendChild(el("span", "where", "Chapter " + v.c + (ch ? ", " + ch[0] : "") + (v.sp ? " · " + v.sp.charAt(0).toUpperCase() + v.sp.slice(1) : "")));
    card.appendChild(ref);

    card.appendChild(el("p", "sa", v.sa.join("\n")));
    card.lastChild.style.whiteSpace = "pre-line";
    card.appendChild(el("p", "tr", v.tr.join("\n")));
    card.lastChild.style.whiteSpace = "pre-line";
    card.appendChild(el("p", "en", v.en));

    if (v.en2 && v.en2 !== v.en) {
      var d = el("details");
      d.appendChild(el("summary", null, "Another translation (Shri Purohit Swami)"));
      d.appendChild(el("p", null, v.en2));
      card.appendChild(d);
    }

    var acts = el("div", "acts");
    if (Voice.supported) acts.appendChild(Voice.button(v));
    var copy = el("button", "mini", "Copy");
    copy.type = "button";
    copy.addEventListener("click", function () {
      var txt = v.sa.join("\n") + "\n\n" + v.en + "\n\n— Bhagavad Gita " + v.ref;
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(
        function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1400); },
        function () { copy.textContent = "Copy not available"; }
      );
    });
    acts.appendChild(copy);

    var nxt = eng.next(v);
    if (nxt) {
      var nb = el("button", "mini", "Read the next verse (" + nxt.ref + ")");
      nb.type = "button";
      nb.addEventListener("click", function () {
        nb.remove();
        var wrap = card.parentNode;
        var c2 = verseCard(nxt);
        wrap.insertBefore(c2, card.nextSibling);
        c2.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
      acts.appendChild(nb);
    }
    card.appendChild(acts);
    if (host) host.appendChild(card);
    return card;
  }

  /* ---------- paged verse list ---------- */
  function showVerses(m, list, startAt) {
    var from = startAt || 0;
    var slice = list.slice(from, from + PAGE);
    var wrap = m.querySelector(".verses");
    if (!wrap) { wrap = el("div", "msg verses"); wrap.style.margin = "0"; wrap.style.maxWidth = "none"; m.appendChild(wrap); }
    slice.forEach(function (v) { verseCard(v, wrap); });
    var shown = from + slice.length;
    last = { verses: list, shown: shown };
    var old = m.querySelector(".morebtn");
    if (old) old.remove();
    if (shown < list.length) {
      var row = el("div", "chips morebtn");
      var b = el("button", "chip solid", "Show " + Math.min(PAGE, list.length - shown) + " more (" + (list.length - shown) + " left)");
      b.type = "button";
      b.addEventListener("click", function () { showVerses(m, list, shown); scrollDown(); });
      row.appendChild(b);
      m.appendChild(row);
    }
    scrollDown();
  }

  /* ---------- responses ---------- */
  function topicChips(ids) {
    return ids.map(function (id) {
      var t = topicById[id];
      return { text: t.title.split(":")[0].replace(/^The /, ""), run: function () { askTopic(t, true); } };
    });
  }

  function suggestionChips() {
    return [
      { text: "I'm lost", run: function () { ask("I'm lost"); } },
      { text: "I can't stop worrying", run: function () { ask("I can't stop worrying"); } },
      { text: "My mind won't focus", run: function () { ask("My mind won't focus"); } },
      { text: "I lost someone", run: function () { ask("I lost someone I loved"); } },
      { text: "Who am I?", run: function () { ask("Who am I?"); } },
      { text: "Why work without expecting results?", run: function () { ask("Why work without expecting results?"); } },
      { text: "Give me a verse", run: function () { ask("give me a verse"); } }
    ];
  }

  function welcome() {
    var m = botMsg();
    bubble(m, [
      "Namaste. Ask me what is weighing on you, in your own words: “I'm lost”, “I'm angry at my family”, “I can't focus”, “what happens after death”.",
      "I am not an AI. I don't write answers. I match what you say to the situations the Gita itself addresses, and show you the actual verses, in Sanskrit with an English translation, along with a note on where it happens in the story.",
      "You can also type a reference like “2.47” or “chapter 6”, or browse the situations and chapters in the menu."
    ]);
    chips(m, suggestionChips(), "Try one of these:");
  }

  function askTopic(t, echo) {
    if (echo) userMsg(t.title);
    var m = botMsg();
    var isCrisis = t.id === "depression";
    bubble(m, [t.intro], { title: t.title, alert: isCrisis });
    var list = t.refs.map(function (r) { return eng.get(r); }).filter(Boolean);
    showVerses(m, list);
    return m;
  }

  function respond(r, raw) {
    var m;
    switch (r.type) {
      case "greet":
        m = botMsg();
        bubble(m, ["Namaste. What is on your mind today?"]);
        chips(m, suggestionChips());
        return;
      case "thanks":
        m = botMsg();
        bubble(m, ["You are welcome. Ask anything else, or type “more” to see further verses on the last topic."]);
        return;
      case "more":
        m = botMsg();
        if (last && last.shown < last.verses.length) {
          bubble(m, ["Here are more verses from the same topic."]);
          showVerses(m, last.verses, last.shown);
        } else {
          bubble(m, ["That was everything I have on this topic. Ask me something else, or browse the topics on the left."]);
          chips(m, suggestionChips());
        }
        return;
      case "verse":
        m = botMsg();
        bubble(m, ["Here is verse " + r.verse.ref + "."]);
        showVerses(m, [r.verse]);
        return;
      case "badref":
        m = botMsg();
        bubble(m, [r.text]);
        return;
      case "chapter":
        m = botMsg();
        var info = GITA_CHAPTERS[r.n];
        bubble(m, [info[1], "This chapter has " + eng.chapterVerses[r.n].length + " verses. Here is where it begins."], { title: "Chapter " + r.n + ": " + info[0] });
        showVerses(m, eng.chapterVerses[r.n]);
        return;
      case "topic":
        m = askTopic(r.topic, false);
        chips(m, topicChips(r.also.map(function (t) { return t.id; })), r.also.length ? "You may also be asking about:" : "");
        return;
      case "search":
        m = botMsg();
        bubble(m, ["I couldn't tie that to one of the Gita's themes, but these verses use words close to yours. If they don't fit, try describing the feeling or situation in a few plain words."]);
        showVerses(m, r.verses);
        chips(m, suggestionChips());
        return;
      default:
        m = botMsg();
        bubble(m, ["I couldn't find a close match for that. I work best with plain situations or feelings, such as grief, anger, fear, duty, doubt, or restlessness, or with a verse number like 2.47."]);
        chips(m, suggestionChips(), "Try one of these:");
    }
  }

  function ask(text) {
    text = (text || "").trim();
    if (!text) return;
    userMsg(text);
    respond(eng.interpret(text), text);
    closeMenu();
  }

  /* ---------- sidebar ---------- */
  var SKIP = { morning: 1 };
  GITA_TOPICS.forEach(function (t) {
    if (SKIP[t.id]) return;
    var b = el("button", null, t.title);
    b.type = "button";
    b.addEventListener("click", function () { askTopic(t, true); closeMenu(); });
    $("topicList").appendChild(b);
  });
  Object.keys(GITA_CHAPTERS).forEach(function (n) {
    var b = el("button");
    b.type = "button";
    b.appendChild(el("span", "num", n));
    b.appendChild(document.createTextNode(GITA_CHAPTERS[n][0]));
    b.addEventListener("click", function () { ask("chapter " + n); });
    $("chapterList").appendChild(b);
  });

  function closeMenu() { sidebar.classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false"); }
  $("menuBtn").addEventListener("click", function () {
    var open = sidebar.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
  messages.addEventListener("click", closeMenu);

  $("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = "";
    ask(v);
  });
  $("clearBtn").addEventListener("click", function () {
    if (Voice.stop) Voice.stop();
    messages.textContent = "";
    last = null;
    welcome();
    input.focus();
  });

  welcome();
})();
