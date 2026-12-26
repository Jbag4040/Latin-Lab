/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The rules of the two puzzles, with no DOM: numbering a crossword, moving round it, checking
 * it, and finding a drag's word in a word find. The puzzles are in js/data/games.js. */
(function (global) {
  "use strict";
  const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  /* U and V are one letter in Latin, and so are I and J. Nobody loses a square over that. */
  const same = (a, b) => { const f = (x) => String(x || "").toUpperCase().replace("V", "U").replace("J", "I"); return !!a && f(a) === f(b); };
  const key = (r, c) => r + "," + c;

  /** A crossword ready to draw: its squares, its numbers, and its clues across and down. */
  function build(cw) {
    const cells = new Map(), words = [];
    cw.words.forEach(([answer, r, c, down, clue], i) => {
      const at = [...answer].map((ch, k) => { const y = r + (down ? k : 0), x = c + (down ? 0 : k), id = key(y, x); if (!cells.has(id)) cells.set(id, { r: y, c: x, ch, words: [] }); cells.get(id).words.push(i); return id; });
      words.push({ i, answer, down: !!down, clue, cells: at });
    });
    let n = 0;
    [...cells.values()].sort((a, b) => a.r - b.r || a.c - b.c).forEach((cell) => {
      const id = key(cell.r, cell.c), starts = words.filter((w) => w.cells[0] === id);
      if (starts.length) { cell.n = ++n; starts.forEach((w) => { w.n = n; }); }
    });
    const list = (d) => words.filter((w) => w.down === d).sort((a, b) => a.n - b.n);
    return { cells, words, across: list(false), down: list(true) };
  }
  const solved = (g, fill) => [...g.cells].every(([id, c]) => same(fill[id], c.ch));
  const wordRight = (g, w, fill) => w.cells.every((id) => same(fill[id], g.cells.get(id).ch));

  /** The next square in an arrow's direction, over any gap; null at the edge. */
  function step(g, id, dr, dc) {
    let [r, c] = id.split(",").map(Number);
    for (let k = 0; k < 16; k++) { r += dr; c += dc; if (g.cells.has(key(r, c))) return key(r, c); }
    return null;
  }

  /* ───────── word find ───────── */
  /** The straight run between two squares, or null if they are not in line. */
  function run(a, b) {
    const dr = b[0] - a[0], dc = b[1] - a[1], n = Math.max(Math.abs(dr), Math.abs(dc));
    if (n && dr && dc && Math.abs(dr) !== Math.abs(dc)) return null;
    return Array.from({ length: n + 1 }, (_, i) => [a[0] + Math.sign(dr) * i, a[1] + Math.sign(dc) * i]);
  }
  const lettersOf = (w) => w.normalize("NFD").replace(/[^A-Za-z]/g, "").toUpperCase().replace(/J/g, "I");
  const cellsOf = (w) => [...lettersOf(w[0])].map((_, i) => [w[2] + w[4] * i, w[3] + w[5] * i]);
  /** Which word lies between two squares, whichever end was touched first; -1 if none. */
  const wordAt = (wf, a, b) => wf.words.findIndex((w) => { const c = cellsOf(w), f = c[0], l = c[c.length - 1]; const eq = (x, y) => x[0] === y[0] && x[1] === y[1]; return (eq(f, a) && eq(l, b)) || (eq(f, b) && eq(l, a)); });
  /** The letters no word uses, in reading order. */
  function leftover(wf) {
    const used = new Set(wf.words.flatMap((w) => cellsOf(w).map(([r, c]) => key(r, c))));
    return wf.grid.flatMap((row, r) => [...row].map((ch, c) => ({ r, c, ch }))).filter((x) => !used.has(key(x.r, x.c)));
  }

  global.LGames = { DIRS, same, key, build, solved, wordRight, step, run, lettersOf, cellsOf, wordAt, leftover };
})(typeof window !== "undefined" ? window : globalThis);
