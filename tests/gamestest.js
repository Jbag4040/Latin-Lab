/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The puzzles must be solvable, and must print. */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
globalThis.window = globalThis; window.LL = { passages: [], books: [] };
require("../js/data/games.js"); require("../js/games.js");
const G = window.LGames, { finds, crosswords } = window.LL.games;
let n = 0, bad = 0;
const ok = (c, what) => { n++; if (!c) { bad++; console.error("FAIL " + what); } };

const each = (list) => list.length === 120 && [1, 2, 3].every((l) => list.filter((c) => c.level === l).length === 40);
ok(each(finds) && each(crosswords), "120 of each, in three sets of 40");
ok(new Set([...finds, ...crosswords].map((p) => p.id)).size === 240, "ids are unique");
/* Each set is longer than the one before. */
const sizes = (list, f) => [1, 2, 3].map((l) => list.filter((p) => p.level === l).map(f));
for (const [name, list, f] of [["words in a crossword", crosswords, (c) => c.words.length], ["words in a word find", finds, (c) => c.words.length], ["width of a word find", finds, (c) => c.grid.length]]) {
  const [a, b, c] = sizes(list, f); ok(Math.max(...a) < Math.min(...b) && Math.max(...b) < Math.min(...c), `${name}: easy < medium < hard`);
}

for (const f of finds) {
  const size = f.grid.length, count = (w) => {
    let c = 0;
    for (let r = 0; r < size; r++) for (let k = 0; k < size; k++) for (const [dr, dc] of G.DIRS) if ([...w].every((ch, i) => (f.grid[r + dr * i] || "")[k + dc * i] === ch)) c++;
    return c;
  };
  ok(f.grid.every((r) => r.length === size && /^[A-Z]+$/.test(r)), f.id + " is square");
  for (const w of f.words) {
    const L = G.lettersOf(w[0]), at = G.cellsOf(w);
    ok(at.map(([r, c]) => (f.grid[r] || "")[c]).join("") === L, `${f.id} ${w[0]} is where it says`);
    ok(count(L) === 1, `${f.id} ${w[0]} occurs once`);
    ok(f.words[G.wordAt(f, at[at.length - 1], at[0])] === w, `${f.id} ${w[0]} can be marked from its end`);
    ok(f.level > 1 || w[5] === 1 || (w[5] === 0 && w[4] === 1), `${f.id} ${w[0]} reads forwards`);
    ok(!!w[1], `${f.id} ${w[0]} has a meaning`);
  }
  const s = G.lettersOf(f.saying[0]);
  ok(G.leftover(f).slice(0, s.length).map((x) => x.ch).join("") === s, f.id + " leftover letters spell the saying");
}

for (const c of crosswords) {
  const g = G.build(c), fill = {};
  let clash = false;
  g.words.forEach((w) => w.cells.forEach((id, i) => { if (g.cells.get(id).ch !== w.answer[i]) clash = true; }));
  ok(!clash, c.id + " crossings agree");
  ok(c.w <= [15, 19, 23][c.level - 1] && [...g.cells.values()].every((x) => x.r >= 0 && x.c >= 0 && x.r < c.h && x.c < c.w), c.id + " fits its frame");
  ok(new Set(g.words.map((w) => w.answer)).size === g.words.length && g.words.length >= 12, c.id + " has enough different words");
  /* Every run of letters on the grid is an answer: no accidental words side by side. */
  const runs = [];
  for (const [dr, dc] of [[0, 1], [1, 0]]) for (const id of g.cells.keys()) {
    const [r, k] = id.split(",").map(Number); if (g.cells.has(G.key(r - dr, k - dc))) continue;
    let s = "", i = 0; while (g.cells.has(G.key(r + dr * i, k + dc * i))) s += g.cells.get(G.key(r + dr * i, k + dc * i++)).ch;
    if (s.length > 1) runs.push(s);
  }
  ok(runs.sort().join() === g.words.map((w) => w.answer).sort().join(), c.id + " has no stray words");
  const seen = new Set([0]); for (let grew = true; grew;) { grew = false; for (const x of g.cells.values()) if (x.words.some((i) => seen.has(i))) x.words.forEach((i) => { if (!seen.has(i)) { seen.add(i); grew = true; } }); }
  ok(seen.size === g.words.length, c.id + " hangs together");
  for (const w of g.words) {
    ok(w.n > 0 && w.clue.length > 1, `${c.id} ${w.answer} is numbered and has a clue`);
    if (/____/.test(w.clue)) { for (const o of g.words) ok(!w.clue.replace(/\([^()]*\) \u2014.*$/, "").normalize("NFD").toUpperCase().split(/[^A-Z]+/).some((x) => G.same(x, "") ? false : x === o.answer), `${c.id}: the clue for ${w.answer} shows ${o.answer}`); }
  }
  ok(!G.solved(g, fill), c.id + " starts unsolved");
  for (const [id, x] of g.cells) fill[id] = x.ch.replace("U", "v").replace("I", "j");
  ok(G.solved(g, fill), c.id + " accepts V for U and J for I");
}
const g1 = G.build(crosswords[0]), first = g1.across[0].cells[0];
ok(G.step(g1, first, 0, 1) === g1.across[0].cells[1], "arrows move along the word");
ok(G.run([0, 0], [2, 1]) === null && G.run([3, 3], [1, 1]).length === 3, "only straight runs count");

/* The two kinds of puzzle must not go over the same words. */
const hidden = new Set(finds.flatMap((f) => f.words.map((w) => G.lettersOf(w[0]))));
for (const c of crosswords) for (const w of c.words) ok(!hidden.has(w[0]), `${c.id} ${w[0]} is not in a word find`);
for (const lv of [1, 2]) { const a = crosswords.filter((c) => c.level === lv).flatMap((c) => c.words.map((w) => w[0])); ok(new Set(a).size === a.length, `no answer comes twice in set ${lv}`); }

/* Browsers leave CSS backgrounds off the paper, so the drawing must be real images. */
for (const a of ["college", "laurel", "cicero"]) ok(/<svg/.test(fs.readFileSync(path.join(root, "img", a + ".svg"), "utf8")), a + ".svg is there");
ok(!/img\/(college|laurel|cicero)/.test(fs.readFileSync(path.join(root, "css/styles.css"), "utf8")), "the drawing is not a CSS background");
console.log(`${n - bad} of ${n} game checks passed`);
process.exit(bad ? 1 : 0);
