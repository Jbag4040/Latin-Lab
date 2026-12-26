/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* tests/plantest.js — Via Rōmāna, the lesson plan.
 *
 * Two things matter here and nothing else much does. First, that every requirement points
 * at work that actually exists and is actually finishable: a stage asking for 40 level-one
 * passages when there are 22 would lock the course permanently, and nobody would find out
 * until they got there. Second, that the gate opens — that doing the work clears the stage,
 * clearing the stage opens the next, and the honours land.
 *
 * Run: node tests/plantest.js
 */
"use strict";
const path = require("path");
global.window = global;

require(path.join(__dirname, "..", "js", "ll.js"));
const fs = require("fs");
for (const f of fs.readdirSync(path.join(__dirname, "..", "js", "data")).sort()) {
  require(path.join(__dirname, "..", "js", "data", f));
}
require(path.join(__dirname, "..", "js", "journey.js"));
for (let i = 1; i <= 6; i++) require(path.join(__dirname, "..", "js", `journey-leg${i}.js`));
require(path.join(__dirname, "..", "js", "talk-data.js"));
require(path.join(__dirname, "..", "js", "plan.js"));

const P = global.Plan;
const J = global.LJ;
const LL = global.LL;

let checks = 0;
const fails = [];
const bad = (m) => fails.push("FAIL: " + m);
const eq = (got, want, what) => {
  checks++;
  if (got !== want) bad(`${what}\n      got:  ${got}\n      want: ${want}`);
};
const ok = (cond, what) => { checks++; if (!cond) bad(what); };

/* ── shape ───────────────────────────────────────────────────────────────────────── */

eq(P.CITIES.length, 12, "there are twelve stages");
eq(P.REGIONS.length, 4, "there are four regions");

const ids = new Set();
for (const c of P.CITIES) {
  checks += 6;
  if (ids.has(c.id)) bad(`two stages share the id ${c.id}`);
  ids.add(c.id);
  if (!/^[a-z-]+$/.test(c.id)) bad(`stage id ${c.id} is not a slug`);
  if (!c.name) bad(`${c.id} has no Latin name`);
  if (!c.modern) bad(`${c.id} has no modern name`);
  if (!c.lede) bad(`${c.id} has no lede`);
  if (!P.REGION_BY_ID[c.region]) bad(`${c.id} is in region ${c.region}, which does not exist`);
  if (!P.HONOURS[c.honour]) bad(`${c.id} awards ${c.honour}, which is not an honour`);
}

/* Every region holds something, and the regions between them account for all twelve. */
let placed = 0;
for (const r of P.REGIONS) {
  const cs = P.citiesOf(r.id);
  checks += 2;
  if (!cs.length) bad(`region ${r.id} is empty`);
  if (!P.STANDARDS[r.standard]) bad(`region ${r.id} awards ${r.standard}, which is not a standard`);
  placed += cs.length;
}
eq(placed, P.CITIES.length, "every stage sits in a region");

/* The stages of a region must be consecutive, or the route doubles back through a region
   it has already left and the picture stops making sense. */
for (const r of P.REGIONS) {
  const idx = P.citiesOf(r.id).map((c) => c.index);
  checks++;
  if (idx.some((v, i) => i > 0 && v !== idx[i - 1] + 1)) bad(`region ${r.id} is not a run of consecutive stages`);
}

/* No honour is given twice: twelve stages, twelve different decorations. */
const honours = P.CITIES.map((c) => c.honour);
eq(new Set(honours).size, honours.length, "no honour is awarded by two stages");
const stds = P.REGIONS.map((r) => r.standard);
eq(new Set(stds).size, stds.length, "no standard is awarded by two regions");

/* ── the picture ─────────────────────────────────────────────────────────────────── */

/* Bubbles must not overlap, or the diagram is unreadable and unclickable. The view's
   viewBox is 1000 x 600; everything has to sit inside it with its label. */
for (let i = 0; i < P.CITIES.length; i++) {
  for (let j = i + 1; j < P.CITIES.length; j++) {
    const a = P.CITIES[i], b = P.CITIES[j];
    checks++;
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d < a.r + b.r + 6) bad(`${a.name} and ${b.name} overlap on the map (${d.toFixed(0)}px apart, radii ${a.r}+${b.r})`);
  }
}
for (const c of P.CITIES) {
  checks += 2;
  if (c.x - c.r < 0 || c.x + c.r > 1000) bad(`${c.name} runs off the map horizontally`);
  /* 46 at the top and 578 at the bottom are where the view puts the region labels. */
  if (c.y - c.r < 60 || c.y + c.r > 556) bad(`${c.name} collides with a region label or the frame`);
}

/* Bubbles grow with the work, which is the whole visual argument of the thing. */
for (let i = 1; i < P.CITIES.length; i++) {
  checks++;
  if (P.CITIES[i].r < P.CITIES[i - 1].r) bad(`${P.CITIES[i].name} is drawn smaller than the stage before it`);
}

/* ── the requirements are real and reachable ─────────────────────────────────────── */

const need = { passages: {}, talk: {}, journeyLeg: new Set(), journeyCities: 0, pages: new Set() };

for (const c of P.CITIES) {
  checks++;
  if (!c.tasks || !c.tasks.length) bad(`${c.id} asks for nothing`);
  for (const t of c.tasks) {
    checks++;
    switch (t.kind) {
      case "passages": {
        const have = P.passagesAvailable(t.level);
        if (!have) bad(`${c.id} asks for level ${t.level} passages and there are none`);
        else if (t.n > have) bad(`${c.id} asks for ${t.n} level-${t.level} passages, but only ${have} exist`);
        const prev = need.passages[t.level] || 0;
        if (t.n <= prev) bad(`${c.id} asks for ${t.n} level-${t.level} passages, no more than an earlier stage (${prev})`);
        need.passages[t.level] = t.n;
        break;
      }
      case "talk": {
        const have = (global.TALKS || []).filter((x) => x.group === t.group).length;
        if (!have) bad(`${c.id} asks for conversations in ${t.group}, which holds none`);
        else if (t.n > have) bad(`${c.id} asks for ${t.n} in ${t.group}, but it holds only ${have}`);
        const prev = need.talk[t.group] || 0;
        if (t.n <= prev) bad(`${c.id} asks for ${t.n} in ${t.group}, no more than an earlier stage (${prev})`);
        need.talk[t.group] = t.n;
        break;
      }
      case "journeyLeg": {
        const cs = J.citiesOfLeg(t.leg);
        if (!cs.length) bad(`${c.id} asks for leg ${t.leg}, which has no cities`);
        if (need.journeyLeg.has(t.leg)) bad(`leg ${t.leg} is asked for twice`);
        need.journeyLeg.add(t.leg);
        break;
      }
      case "journeyCities":
        need.journeyCities = Math.max(need.journeyCities, t.n);
        break;
      case "read":
      case "visit":
        if (["verbs", "nouns", "gallery", "journal"].indexOf(t.page) < 0) {
          bad(`${c.id} asks you to visit ${t.page}, which the router does not record`);
        }
        need.pages.add(t.page);
        break;
      default:
        bad(`${c.id} has a task of unknown kind ${t.kind}`);
    }
  }
}

/* Between them the stages should use the whole lab, or something has been forgotten. */
for (const g of global.TALK_GROUPS) {
  checks++;
  if (!(g.id in need.talk)) bad(`no stage asks for anything from the ${g.id} conversations`);
}
for (let lvl = 1; lvl <= 4; lvl++) {
  checks++;
  if (!(lvl in need.passages)) bad(`no stage asks for level-${lvl} passages`);
}
for (const leg of J.LEGS.map((l) => l.id)) {
  checks++;
  if (!need.journeyLeg.has(leg)) bad(`no stage asks for leg ${leg} of the speaking journey`);
}
for (const page of ["verbs", "nouns", "gallery", "journal"]) {
  checks++;
  if (!need.pages.has(page)) bad(`no stage sends you to ${page}`);
}

/* The last stage must ask for every conversation, or finishing the plan leaves some
   unused and the claim that it covers the lab is false. */
for (const g of global.TALK_GROUPS) {
  checks++;
  const have = (global.TALKS || []).filter((x) => x.group === g.id).length;
  if (need.talk[g.id] !== have) bad(`the plan tops out at ${need.talk[g.id]} of the ${have} ${g.id} conversations`);
}

/* Scores are written here exactly as js/app.js writes them: one per SENTENCE. This suite used
   to file them under the passage id, which the app never does, so it passed for as long as the
   real plan could not be finished by anybody. The key is checked against app.js below. */
const keysOf = (p) => p.sentences.map((s, i) => (s.id || `${p.id}.${i + 1}`) + "#la");
const answer = (S, p, pct) => { for (const k of keysOf(p)) S.best[k] = { pct, xp: 1, attempts: 1 }; };
{
  const app = require("fs").readFileSync(require("path").join(__dirname, "..", "js", "app.js"), "utf8");
  checks++;
  if (!/bestKey = \(s, dir\) =>[^\n]*s\.id \+ "#la"/.test(app)) bad("app.js no longer keys composition scores as <sentence id>#la, which this suite assumes");
}
const opensRegion = (i) => i === 0 || P.CITIES[i - 1].region !== P.CITIES[i].region;

/* ── the gate ─────────────────────────────────────────────────────────────────────
   A state that satisfies every task of the first n stages, and nothing beyond. */
function stateFor(upTo) {
  const S = { best: {}, journey: {}, talk: {}, visits: {}, start: "principia" };
  const want = { passages: {}, talk: {}, legs: new Set(), cities: 0, pages: new Set() };
  for (let i = 0; i < upTo; i++) {
    for (const t of P.CITIES[i].tasks) {
      if (t.kind === "passages") want.passages[t.level] = Math.max(want.passages[t.level] || 0, t.n);
      if (t.kind === "talk") want.talk[t.group] = Math.max(want.talk[t.group] || 0, t.n);
      if (t.kind === "journeyLeg") want.legs.add(t.leg);
      if (t.kind === "journeyCities") want.cities = Math.max(want.cities, t.n);
      if (t.kind === "read" || t.kind === "visit") want.pages.add(t.page);
    }
  }
  for (const lvl in want.passages) {
    const ps = LL.passages.filter((p) => !p.book && p.level === Number(lvl)).slice(0, want.passages[lvl]);
    for (const p of ps) answer(S, p, 100);
  }
  for (const g in want.talk) {
    const ts = global.TALKS.filter((t) => t.group === g).slice(0, want.talk[g]);
    for (const t of ts) S.talk[t.id] = { cleared: true, first: 5 };
  }
  const clearCity = (c) => { S.journey[c.id] = { done: c.items.map((_, i) => i), cleared: true }; };
  for (const leg of want.legs) J.citiesOfLeg(leg).forEach(clearCity);
  J.CITIES.slice(0, want.cities).forEach(clearCity);
  for (const pg of want.pages) S.visits[pg] = 1;
  return S;
}

/* Nothing done: only the first stage of each region is open, and it is not cleared. */
{
  const S = stateFor(0);
  eq(P.isOpen(P.CITIES[0].id, S), true, "the first stage is open from the start");
  eq(P.cleared(P.CITIES[0].id, S), false, "the first stage is not cleared from the start");
  for (let i = 1; i < P.CITIES.length; i++) {
    eq(P.isOpen(P.CITIES[i].id, S), opensRegion(i), `${P.CITIES[i].id} is ${opensRegion(i) ? "open" : "locked"} at the start`);
  }
  eq(P.earned(S).honours.length, 0, "no honours at the start");
  eq(P.earned(S).standards.length, 0, "no standards at the start");
  eq(P.current(S).id, P.CITIES[0].id, "the first stage is where you are");
  eq(P.cityFraction(P.CITIES[0].id, S), 0, "the first stage is nothing done");
}

/* Doing the work of the first n stages clears exactly those n, opens the next, and
   leaves everything after it shut. This is the whole mechanism, checked at every step. */
for (let n = 1; n <= P.CITIES.length; n++) {
  const S = stateFor(n);
  for (let i = 0; i < P.CITIES.length; i++) {
    const c = P.CITIES[i];
    eq(P.cleared(c.id, S), i < n, `with ${n} stages' work done, ${c.id} cleared?`);
    eq(P.isOpen(c.id, S), i <= n || opensRegion(i), `with ${n} stages' work done, ${c.id} open?`);
  }
  eq(P.earned(S).honours.length, n, `with ${n} stages' work done, ${n} honours are held`);
  eq(P.cityFraction(P.CITIES[n - 1].id, S), 1, `stage ${n} reads as wholly done`);
  if (n < P.CITIES.length) eq(P.current(S).id, P.CITIES[n].id, `with ${n} done, you are at stage ${n + 1}`);
  else eq(P.current(S), null, "with everything done there is nowhere left to be");
}

/* The standards land on the last stage of each region and not before. */
for (const r of P.REGIONS) {
  const last = P.citiesOf(r.id).slice(-1)[0];
  checks += 2;
  if (!P.regionCleared(r.id, stateFor(last.index + 1))) bad(`${r.id} is not won by clearing ${last.id}`);
  if (last.index > 0 && P.regionCleared(r.id, stateFor(last.index))) bad(`${r.id} is won before ${last.id} is cleared`);
}
{
  const all = stateFor(P.CITIES.length);
  eq(P.earned(all).standards.length, P.REGIONS.length, "all four standards are held at the end");
  eq(P.earned(all).honours.length, 12, "all twelve honours are held at the end");
}

/* A stage with one task left undone must not clear. Checked by knocking out each task of
   each stage in turn, which is what catches a requirement that is quietly impossible to
   fail — for instance one measured against a counter that is already full. */
for (let i = 0; i < P.CITIES.length; i++) {
  const c = P.CITIES[i];
  for (let k = 0; k < c.tasks.length; k++) {
    const S = stateFor(i + 1);
    const t = c.tasks[k];
    if (t.kind === "passages") {
      const held = LL.passages.filter((p) => !p.book && p.level === t.level && keysOf(p).every((k) => S.best[k]));
      /* One sentence short of a passage is a passage not done. */
      if (held.length) delete S.best[keysOf(held[held.length - 1])[0]];
    } else if (t.kind === "talk") {
      const held = global.TALKS.filter((x) => x.group === t.group && S.talk[x.id]);
      if (held.length) delete S.talk[held[held.length - 1].id];
    } else if (t.kind === "journeyLeg") {
      delete S.journey[J.citiesOfLeg(t.leg)[0].id];
    } else if (t.kind === "journeyCities") {
      for (const jc of J.CITIES) delete S.journey[jc.id];
    } else {
      delete S.visits[t.page];
    }
    checks++;
    if (P.cleared(c.id, S)) bad(`${c.id} clears with task ${k + 1} (${t.kind}) undone`);
  }
}

/* A passage answered below the pass mark does not count. */
{
  const S = stateFor(0);
  const p = LL.passages.find((x) => !x.book && x.level === 1);
  answer(S, p, P.PASS - 1);
  eq(P.passagesDone(1, S), 0, "a passage under the pass mark does not count");
  answer(S, p, P.PASS);
  eq(P.passagesDone(1, S), 1, "a passage at the pass mark counts");
}

/* Reading in the other direction is not the exercise the plan is counting. */
{
  const S = stateFor(0);
  const p = LL.passages.find((x) => !x.book && x.level === 1);
  for (const k of keysOf(p)) S.best[k.replace("#la", "")] = { pct: 100, xp: 1, attempts: 1 };
  eq(P.passagesDone(1, S), 0, "a passage read Latin-to-English does not count towards the plan");
}

/* The books are deliberately outside the plan. */
{
  const S = stateFor(0);
  for (const p of LL.passages.filter((x) => x.book)) answer(S, p, 100);
  let any = 0;
  for (let lvl = 1; lvl <= 4; lvl++) any += P.passagesDone(lvl, S);
  eq(any, 0, "finishing every book counts for nothing in the plan");
}

/* Where the course points you. By default that is region II; region I is a warm-up. */
{
  const S = stateFor(0);
  delete S.start;
  eq(P.current(S).region, P.START, "a new learner is pointed past the warm-up");
  for (const r of P.REGIONS) eq(P.current({ ...S, start: r.id }).id, P.citiesOf(r.id)[0].id, `choosing ${r.id} starts there`);
  eq(P.current({ ...S, start: "nonsense" }).region, P.START, "an unknown region falls back to the default");
  /* Finishing the end of the road leads back to what was skipped, not to nowhere. */
  const all = stateFor(P.CITIES.length);
  delete all.visits.verbs;
  eq(P.current({ ...all, start: "caput" }).id, "narbo", "a stage skipped at the beginning is offered at the end");
}

console.log(`${checks} checks`);
if (fails.length) { console.log(`${fails.length} failure(s):`); fails.forEach((f) => console.log("  " + f)); process.exit(1); }
console.log("All good.");
