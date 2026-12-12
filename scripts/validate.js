// Loads the site data in Node and checks that every topic reference resolves.
const fs = require("fs"), path = require("path");
global.window = global;
const site = path.join(__dirname, "..", "docs");
for (const f of ["verses.js", "topics.js"]) eval(fs.readFileSync(path.join(site, f), "utf8").replace(/^window\./gm, "global."));
const Engine = require(path.join(site, "engine.js"));
const eng = new Engine(GITA_VERSES, GITA_TOPICS, GITA_CHAPTERS, GITA_STOP);
let bad = 0;
for (const t of GITA_TOPICS) for (const r of t.refs) if (!eng.get(r)) { console.log("MISSING", t.id, r); bad++; }
const per = {}; GITA_VERSES.forEach(v => per[v.c] = (per[v.c] || 0) + 1);
console.log("chapters:", Object.keys(per).length, "verses:", GITA_VERSES.length, "bad refs:", bad);
console.log("per chapter:", JSON.stringify(per));
if (process.argv[2] === "print") for (const r of process.argv.slice(3)) { const v = eng.get(r); console.log(r, "|", v ? v.en : "NONE"); }
