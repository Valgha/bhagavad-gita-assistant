const fs=require("fs"),path=require("path");global.window=global;
const site=path.join(__dirname,"..","docs");
for(const f of ["verses.js","topics.js"]) eval(fs.readFileSync(path.join(site,f),"utf8").replace(/^window\./gm,"global."));
const E=require(path.join(site,"engine.js"));const eng=new E(GITA_VERSES,GITA_TOPICS,GITA_CHAPTERS,GITA_STOP);
const qs=process.argv.slice(2);
for(const q of qs){const r=eng.interpret(q);
 const d=r.type==="topic"?`topic:${r.topic.id} also:[${r.also.map(t=>t.id)}]`:r.type==="verse"?`verse ${r.verse.ref}`:r.type==="search"?`search ${r.verses.map(v=>v.ref)}`:r.type==="chapter"?`chapter ${r.n}`:r.type;
 console.log(q.padEnd(55),"=>",d)}
