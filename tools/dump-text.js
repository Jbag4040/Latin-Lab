/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
const fs=require("fs"),path=require("path"),root=path.join(__dirname,"..");
require(path.join(root,"js","ll.js"));require(path.join(root,"js","grammar.js"));
const Engine=require(path.join(root,"js","engine.js"));
const d=path.join(root,"js","data");
for(const f of fs.readdirSync(d).filter(f=>f.endsWith(".js")).sort())require(path.join(d,f));
const only=process.argv[2];
for(const p of globalThis.LL.passages.map(Engine.expandPassage)){
  if(only&&!p.id.includes(only))continue;
  console.log(`\n### ${p.id} [L${p.level}] ${p.author}, ${p.work}`);
  for(const s of p.sentences){
    console.log(`  LA: ${Engine.latinOf(s)}`);
    console.log(`  EN: ${s.model}`);
  }
}
