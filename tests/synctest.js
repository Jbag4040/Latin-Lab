/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for the cross-device merge (js/sync.js).
 *
 * This is the one piece of the lab that can destroy work rather than merely getting something
 * wrong. A bad merge silently halves somebody's progress the first time they sign in on a
 * second device, and they have no way to tell it happened or to get it back. So the standard
 * here is stricter than elsewhere: for every field, merging must never return less work than
 * either side brought, and merging must not care which side is which.
 *
 * Run with: node tests/synctest.js
 */
"use strict";
require("../js/sync.js");
const S = globalThis.LSync;

let problems = 0, checks = 0;
const fail = (m) => { console.log("FAIL " + m); problems++; };
const ok = (c, m) => { checks++; if (!c) fail(m); };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);
const same = (got, want, m) => ok(JSON.stringify(got) === JSON.stringify(want), `${m}\n   got  ${JSON.stringify(got)}\n   want ${JSON.stringify(want)}`);

/* ───────── best scores ───────── */
{
  const laptop = { best: { "a.1": { pct: 80, at: 100 }, "b.1": { pct: 50, at: 100 } } };
  const phone = { best: { "a.1": { pct: 60, at: 200 }, "c.1": { pct: 90, at: 200 } } };
  const m = S.mergeState(laptop, phone, true);

  eq(m.best["a.1"].pct, 80, "the higher score wins, whichever device was written last");
  eq(m.best["a.1"].at, 100, "and brings its own timestamp with it");
  eq(m.best["b.1"].pct, 50, "a score only one device has is kept");
  eq(m.best["c.1"].pct, 90, "from either side");
  eq(Object.keys(m.best).length, 3, "and nothing else appears");

  /* A tie keeps the earlier attempt: that is when the learner actually reached that score. */
  const tie = S.mergeState({ best: { x: { pct: 70, at: 500 } } }, { best: { x: { pct: 70, at: 100 } } }, true);
  eq(tie.best.x.at, 100, "on a tie the earlier attempt is kept");
}

/* ───────── the review ladder ───────── */
{
  const laptop = { weak: { "a.1:0": { sid: "a.1", idx: 0, misses: 3, reps: 1, due: 500, last: 400 } } };
  const phone = { weak: { "a.1:0": { sid: "a.1", idx: 0, misses: 2, reps: 4, due: 9000, last: 800 } } };
  const m = S.mergeState(laptop, phone, true);

  eq(m.weak["a.1:0"].reps, 4, "the ladder comes from whichever device reviewed it last");
  eq(m.weak["a.1:0"].due, 9000, "with that device's due date");
  eq(m.weak["a.1:0"].misses, 3, "and the larger miss count, not the sum — see the idempotence test below");

  /* The direction of the merge must not change the answer. */
  const flipped = S.mergeState(phone, laptop, true);
  eq(flipped.weak["a.1:0"].reps, 4, "the same ladder whichever way round the merge runs");
  eq(flipped.weak["a.1:0"].misses, 3, "and the same miss count");
}

/* ───────── XP, streak, path ───────── */
{
  const m = S.mergeState({ xp: 900, streak: 3, tier: 2 }, { xp: 400, streak: 7, tier: 4 }, true);
  eq(m.xp, 900, "XP takes the larger");
  eq(m.streak, 7, "so does the streak");
  eq(m.tier, 4, "but the path follows whichever version was written last");

  const mineNewer = S.mergeState({ xp: 900, tier: 2 }, { xp: 400, tier: 4 }, false);
  eq(mineNewer.tier, 2, "and when this device wrote last, its path stands");
  eq(mineNewer.xp, 900, "while XP is still the larger either way");

  /* Somebody who deliberately drops to an easier path must not be promoted back by an old
     record on another device. */
  const dropped = S.mergeState({ tier: 1 }, { tier: 4 }, false);
  eq(dropped.tier, 1, "dropping to an easier path is not undone by the other device");
}

/* ───────── the streak and the choices ───────── */
{
  const at = (streak, lastDay, more) => ({ streak, lastDay, ...more });
  const run = (a, b) => { const m = S.mergeState(a, b, true), f = S.mergeState(b, a, true); same([f.streak, f.lastDay], [m.streak, m.lastDay], "a streak merges the same both ways"); return [m.streak, m.lastDay]; };
  same(run(at(9, "2026-12-24"), at(3, "2026-12-10")), [9, "2026-12-24"], "a stale device does not drag the last day backwards");
  same(run(at(40, "2026-11-01"), at(2, "2026-12-24")), [2, "2026-12-24"], "a dead streak is not revived");
  same(run(at(9, "2026-12-23"), at(1, "2026-12-24")), [10, "2026-12-24"], "runs that meet end to end are one run");
  same(run(at(5, "2026-12-22"), at(4, "2026-12-24")), [7, "2026-12-24"], "runs that overlap are joined, not added");
  same(run(at(5, "2026-12-24"), {}), [5, "2026-12-24"], "a device with nothing changes nothing");

  const mine = { dir: "en2la", freeCompose: true, persona: "f", plan: { start: "oriens", visits: {} } };
  const old = { dir: "la2en", freeCompose: false, persona: "m", plan: { start: "caput", visits: {} } };
  for (const [m, w] of [[S.mergeState(mine, old, false), "here"], [S.mergeState(old, mine, true), "there"]]) {
    eq(m.dir, "en2la", `direction follows the newer version, ${w}`);
    eq(m.freeCompose, true, `so does free composition, ${w}`);
    eq(m.persona, "f", `so does the speaker's gender, ${w}`);
    eq(m.plan.start, "oriens", `so does where the course begins, ${w}`);
  }
  const st = S.mergeState({ steps: { a: { 1: 100, 2: 50 } } }, { steps: { a: { 2: 75 }, b: { 3: 20 } } }, true);
  same(st.steps, { a: { 1: 100, 2: 75 }, b: { 3: 20 } }, "practice steps keep the best of both devices");
{
  const g = S.mergeState({ games: { c1: { fill: { "0,0": "A" }, at: 5 }, f1: { done: 9, found: [], at: 9 } } }, { games: { c1: { fill: { "0,0": "B" }, at: 7 }, f1: { found: [1], at: 12 }, f2: { found: [0], at: 1 } } }, true).games;
  same([g.c1.fill["0,0"], g.f1.done, g.f1.found, !!g.f2], ["B", 9, [1], true], "a puzzle keeps its latest state, and stays finished");
}
{
  const fresh = { xp: 0, streak: 0, tier: null, best: {}, weak: {}, games: {}, plan: { visits: {} }, stats: { verb: { r: 0, w: 0 } } };
  const good = { xp: 5, streak: 3, tier: 2, best: { a: 90 }, weak: { b: { misses: 1 } }, games: { x1: { fill: { "0,0": "A" } } }, plan: { visits: { c: 1 }, start: "d" }, stats: { verb: { r: 2, w: 1 } }, later: "kept" };
  same(S.sane(good, fresh), good, "a sound state is not touched");
  const bad = JSON.parse('{"xp":"<b>","tier":"x","best":7,"weak":{"b":"x"},"games":{"x1":{"fill":"x"},"f1":{"found":"x"}},"plan":{"visits":"x"},"stats":"x","__proto__":{"p":1}}');
  same(S.sane(bad, fresh), { ...fresh, games: { x1: {}, f1: {} } }, "damaged values are dropped, and only those");
  same(({}).p, undefined, "a file cannot reach other objects");
}
  const w = S.mergeState({ vocab: { a: { sid: "a", reps: 3, last: 9, misses: 1 }, b: { sid: "b", reps: 1, last: 1 } } }, { vocab: { a: { sid: "a", reps: 1, last: 5, misses: 2 }, c: { sid: "c", reps: 0, last: 2 } } }, true);
  eq(Object.keys(w.vocab).join(), "a,b,c", "words from both devices are kept");
  eq(w.vocab.a.reps, 3, "and a word follows the device that reviewed it last");
  const d = S.mergeState({ days: { "2026-12-23": 1 } }, { days: { "2026-12-24": 1 } }, true);
  eq(Object.keys(d.days).length, 2, "days practised are kept from both sides");
}

/* ───────── visits, talk, journey ───────── */
{
  const m = S.mergeState(
    { plan: { visits: { verbs: 500, nouns: 700 } }, talk: { "ad-ianuam": 2 }, journey: { roma: { score: 60 } } },
    { plan: { visits: { verbs: 100, gallery: 900 } }, talk: { "ad-ianuam": 5, "apud-medicum": 1 }, journey: { roma: { score: 90 } } },
    true);

  eq(m.plan.visits.verbs, 100, "a first visit is the earlier of the two");
  eq(m.plan.visits.nouns, 700, "a visit only one device has is kept");
  eq(m.plan.visits.gallery, 900, "from either side");
  eq(m.talk["ad-ianuam"], 5, "talk progress takes the better result");
  eq(m.talk["apud-medicum"], 1, "and keeps what only one side has");
  eq(m.journey.roma.score, 90, "nested journey scores merge by value, not by whole object");
}

/* ───────── accuracy counters ───────── */
{
  const m = S.mergeState({ stats: { verb: { r: 10, w: 2 } } }, { stats: { verb: { r: 5, w: 3 }, case: { r: 1, w: 1 } } }, true);
  eq(m.stats.verb.r, 10, "answers right take the larger, not the sum");
  eq(m.stats.verb.w, 3, "and so do answers wrong");
  eq(m.stats.case.r, 1, "a category only one device has is kept");
}

/* ───────── the property that matters most ─────────
   Whatever the inputs, a merge must never come back with less work than either side had. */
{
  const rand = (seed) => { let x = seed; return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648; };
  const r = rand(7);
  let worse = 0, asym = 0;
  for (let trial = 0; trial < 300; trial++) {
    const mk = () => {
      const st = { xp: Math.floor(r() * 5000), streak: Math.floor(r() * 50), best: {}, weak: {}, stats: {} };
      for (let i = 0; i < 12; i++) {
        if (r() > 0.4) st.best["s" + i] = { pct: Math.floor(r() * 101), at: Math.floor(r() * 1e6) };
        if (r() > 0.7) st.weak["s" + i + ":0"] = { sid: "s" + i, idx: 0, misses: Math.floor(r() * 6), reps: Math.floor(r() * 7), due: Math.floor(r() * 1e6), last: Math.floor(r() * 1e6) };
      }
      return st;
    };
    const a = mk(), b = mk();
    const m = S.mergeState(a, b, r() > 0.5);

    /* No score may come back lower than the best either side had. */
    for (const k of new Set([...Object.keys(a.best), ...Object.keys(b.best)])) {
      const want = Math.max(a.best[k] ? a.best[k].pct : -1, b.best[k] ? b.best[k].pct : -1);
      if (!m.best[k] || m.best[k].pct !== want) worse++;
    }
    /* No chunk either side knew about may vanish. */
    for (const k of new Set([...Object.keys(a.weak), ...Object.keys(b.weak)])) if (!m.weak[k]) worse++;
    if (m.xp !== Math.max(a.xp, b.xp)) worse++;

    /* And the result must not depend on which device happened to ask. */
    const flipped = S.mergeState(b, a, r() > 0.5);
    for (const k of Object.keys(m.best)) {
      if (!flipped.best[k] || flipped.best[k].pct !== m.best[k].pct) asym++;
    }
    if (flipped.xp !== m.xp) asym++;
  }
  checks += 2;
  eq(worse, 0, "across 300 random pairs, no merge ever returned less work than it was given");
  eq(asym, 0, "and no merge depended on which device asked first");
}

/* ───────── idempotence: the property this got wrong first ─────────
 * A merge is not a one-off. Every time the lab opens it pulls the account's blob and merges
 * it with what is here, and what it pushes back is what it will be handed next time. So
 * merging must be stable when fed its own output. The first version of this added miss counts
 * across devices, which is the truer answer for a genuine divergence and quite wrong here: a
 * chunk missed twice went 2 → 4 → 7 → 11 over four ordinary syncs. Nothing failed, no error
 * was logged, and the journal slowly started calling it the worst chunk in the lab.
 */
{
  const a = {
    xp: 500, streak: 4, tier: 2,
    best: { "a.1": { pct: 90, at: 100 }, "a.2": { pct: 70, at: 100 } },
    weak: { "a.1:0": { sid: "a.1", idx: 0, misses: 2, reps: 1, due: 10, last: 50 } },
    stats: { verb: { r: 20, w: 4 } },
    plan: { visits: { verbs: 500 } },
    talk: { "ad-ianuam": 3 },
  };
  const b = {
    xp: 200, streak: 9, tier: 4,
    best: { "a.1": { pct: 60, at: 9 }, "b.1": { pct: 80, at: 9 } },
    weak: { "a.1:0": { sid: "a.1", idx: 0, misses: 3, reps: 0, due: 11, last: 20 } },
    stats: { verb: { r: 5, w: 9 } },
    plan: { visits: { gallery: 900 } },
    talk: { "ad-ianuam": 1, "apud-medicum": 2 },
  };

  const once = S.mergeState(a, b, true);
  /* Four more syncs, exactly as the app does them: merge the account's copy back in again. */
  let n = once;
  for (let i = 0; i < 4; i++) n = S.mergeState(n, once, i % 2 === 0);
  same(n, once, "merging a result with itself four more times changes nothing");

  /* And re-merging with the original inputs must not drift either, which is what happens on a
     device that has been offline and still holds an old copy. */
  let m = once;
  for (let i = 0; i < 4; i++) { m = S.mergeState(m, a, false); m = S.mergeState(m, b, false); }
  eq(m.weak["a.1:0"].misses, once.weak["a.1:0"].misses, "a stale device re-merging its old copy does not inflate misses");
  eq(m.stats.verb.r, once.stats.verb.r, "nor the accuracy counters");
  eq(m.xp, once.xp, "nor XP");
  eq(m.best["a.1"].pct, 90, "and the best score is still the best score");
}

/* ───────── missing and malformed input ───────── */
{
  const st = { xp: 10, best: { a: { pct: 50, at: 1 } } };
  same(S.mergeState(st, null, true), st, "merging with nothing returns what we have");
  same(S.mergeState(st, undefined, false), st, "however it is missing");
  same(S.mergeState(null, st, true), st, "and a device with no state takes the account's");
  same(S.mergeState(undefined, st, true), st, "however that is missing");

  const empty = S.mergeState({}, {}, true);
  eq(empty.xp, 0, "two empty states merge to an empty one rather than NaN");
  eq(Object.keys(empty.best).length, 0, "with nothing invented");

  /* Junk in a stored blob must not throw: it arrives over the network. */
  const junk = S.mergeState({ best: { a: "nonsense" } }, { best: { a: { pct: 90, at: 5 } } }, true);
  eq(junk.best.a.pct, 90, "a junk score loses to a real one");
  const junk2 = S.mergeState({ best: { a: { pct: 90, at: 5 } } }, { best: { a: null } }, true);
  eq(junk2.best.a.pct, 90, "and a null one does too");
  const junkWeak = S.mergeState({ weak: { k: null } }, { weak: { k: { misses: 2, last: 9 } } }, true);
  eq(junkWeak.weak.k.misses, 2, "a junk review record loses to a real one");
  eq(S.mergeState({ xp: "lots" }, { xp: 5 }, true).xp, 5, "a non-numeric XP counts as nothing rather than poisoning the max");
}

console.log(problems ? `sync: ${checks} checks, ${problems} problems` : "All good.");
process.exit(problems ? 1 : 0);
