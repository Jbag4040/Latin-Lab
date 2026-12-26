/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for the review scheduler in js/review.js.
 *
 * The scheduler is the one part of the lab whose behaviour you cannot see by using it:
 * whether an interval is right only shows up days later, by which time nobody can tell
 * a bug from a bad memory. So the rules are pinned here instead — the ladder, the
 * same-sitting guard, what a miss costs, how the queue is ordered, and that migrating
 * old records neither resurrects settled work nor loses open work.
 *
 * Pure logic, no DOM, no browser: run with `node tests/reviewtest.js`.
 */
"use strict";
require("../js/review.js");
const R = globalThis.LR;
const DAY = R.DAY;

let problems = 0, checks = 0;
const fail = (m) => { console.log("FAIL " + m); problems++; };
const ok = (c, m) => { checks++; if (!c) fail(m); };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);

const T0 = 1_700_000_000_000;       // a fixed clock; nothing here may call Date.now()
const rec = (over) => Object.assign(R.blank("s1", 0, T0), over || {});
/* A sentence index that accepts everything, for the cases where liveness is not the point. */
const anyIndex = { has: () => true };

/* ─────────────────────────────────────────────────────────────────────────────────
 * The ladder
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  eq(R.LADDER[0], 0, "a freshly missed chunk is due immediately");
  ok(R.LADDER.every((d, i) => i === 0 || d > R.LADDER[i - 1]), "the ladder only ever grows");
  eq(R.GRADUATED, R.LADDER.length, "graduating takes one clean recall per rung");

  /* Walk the whole ladder, always answering after a real gap. */
  const r = rec();
  R.onMiss(r, T0);
  eq(r.reps, 0, "a miss puts a chunk at the bottom");
  ok(R.isDue(r, T0), "and makes it due at once");

  let t = T0;
  const spacing = [];
  for (let i = 1; i <= R.GRADUATED; i++) {
    t = (r.due || t) + DAY;              // always answer a day late, well outside the window
    const before = t;
    R.onPass(r, t);
    eq(r.reps, i, `a clean recall moves to rung ${i}`);
    if (r.due !== null) spacing.push(Math.round((r.due - before) / DAY));
  }
  ok(R.isGraduated(r), "six clean recalls graduate a chunk");
  eq(r.due, null, "a graduated chunk has no next showing");
  eq(R.nextAt(r), null, "and reports none");
  ok(!R.isDue(r, T0 + 10 * 365 * DAY), "a graduated chunk is never due again, however long you leave it");
  eq(JSON.stringify(spacing), JSON.stringify(R.LADDER.slice(1)), "each gap is the rung's own interval");
}

{
  /* A miss costs the whole ladder, not one rung. Somebody who has recalled a chunk five
     times and then blanks on it does not know it; dropping them one rung would keep
     claiming they almost do. */
  const r = rec();
  R.onMiss(r, T0);
  let t = T0;
  for (let i = 0; i < 4; i++) { t = (r.due || t) + DAY; R.onPass(r, t); }
  eq(r.reps, 4, "four clean recalls, as set up");
  R.onMiss(r, t + 40 * DAY);
  eq(r.reps, 0, "a miss drops a chunk to the bottom of the ladder, not one rung");
  eq(r.misses, 2, "and counts against it");
  ok(R.isDue(r, t + 40 * DAY), "a missed chunk is due again at once");
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * The same-sitting guard — the rule the old resolved flag got wrong
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  const r = rec();
  R.onMiss(r, T0);
  R.onPass(r, T0 + 30_000);                    // the retry, half a minute later
  eq(r.reps, 0, "passing a chunk thirty seconds after missing it does not advance the ladder");
  ok(!R.isDue(r, T0 + 60_000), "but it does leave today's queue, so the run can finish");
  ok(R.isDue(r, T0 + R.SAME_SESSION_MS + 1000), "and it comes straight back in the next sitting");

  /* The abuse this blocks: answering the same chunk over and over in one sitting. */
  const spam = rec();
  R.onMiss(spam, T0);
  for (let i = 1; i <= 20; i++) R.onPass(spam, T0 + i * 1000);
  eq(spam.reps, 0, "twenty passes inside one sitting still prove nothing");
  ok(!R.isGraduated(spam), "so a chunk cannot be graduated by repetition alone");

  /* And the boundary: a pass just outside the window is a real recall. */
  const r2 = rec();
  R.onMiss(r2, T0);
  R.onPass(r2, T0 + R.SAME_SESSION_MS + 1);
  eq(r2.reps, 1, "a pass outside the window counts");
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * The queue
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  const weak = {
    "a:0": { sid: "a", idx: 0, misses: 1, reps: 0, due: T0 - 5 * DAY, last: 0 },   // most overdue
    "a:3": { sid: "a", idx: 3, misses: 9, reps: 0, due: T0 - 1 * DAY, last: 0 },   // same sentence
    "b:1": { sid: "b", idx: 1, misses: 2, reps: 1, due: T0 - 3 * DAY, last: 0 },
    "c:0": { sid: "c", idx: 0, misses: 1, reps: 2, due: T0 + 9 * DAY, last: 0 },   // not yet
    "d:0": { sid: "d", idx: 0, misses: 7, reps: R.GRADUATED, due: null, last: 0 }, // settled
    "z:0": { sid: "z", idx: 0, misses: 3, reps: 0, due: T0 - DAY, last: 0 },       // sentence gone
  };
  const index = { has: (sid) => sid !== "z" };

  const chunks = R.dueChunks(weak, index, T0);
  eq(chunks.length, 3, "only chunks that are live, scheduled and past due are in the queue");
  ok(!chunks.some((x) => x.sid === "z"), "a chunk whose sentence no longer exists is dropped, not offered");
  ok(!chunks.some((x) => x.sid === "c"), "a chunk not yet due is not in the queue");
  ok(!chunks.some((x) => x.sid === "d"), "a graduated chunk is not in the queue");
  eq(chunks[0].sid, "a", "the most overdue chunk comes first");

  const sents = R.dueSentences(weak, index, T0);
  eq(sents.length, 2, "the queue is one entry per sentence, not per chunk");
  eq(sents[0].sid, "a", "ordered by each sentence's most overdue chunk");
  eq(sents[0].chunks.length, 2, "a sentence carries every chunk that put it there");
  eq(sents[0].misses, 10, "and their misses added up");

  /* Two sentences falling due at the same moment are separated by how badly they have
     gone, so a run starts with the worst thing rather than whatever hashed first. */
  const tied = {
    "p:0": { sid: "p", idx: 0, misses: 1, reps: 0, due: T0, last: 0 },
    "q:0": { sid: "q", idx: 0, misses: 8, reps: 0, due: T0, last: 0 },
  };
  eq(R.dueSentences(tied, anyIndex, T0)[0].sid, "q", "a tie is broken by which sentence has gone worse");

  /* Reading a clause and composing it are separate records, and separate turns in a run. */
  eq(R.keyOf("a", 0), "a:0", "a composition record keeps the key it always had");
  eq(R.keyOf("a", 0, "la2en"), "a:0@en", "a reading record has its own");
  const both = {};
  both[R.keyOf("a", 0, "en2la")] = R.blank("a", 0, T0, "en2la");
  both[R.keyOf("a", 0, "la2en")] = R.blank("a", 0, T0, "la2en");
  R.onPass(both["a:0@en"], T0 + DAY);
  ok(R.isDue(both["a:0"], T0 + DAY), "getting it right in reading does not settle it in composition");
  eq(R.dueSentences(both, anyIndex, T0 + DAY).map((q) => q.dir).join(), "en2la", "and the queue says which way to ask");

  const c = R.counts(weak, index, T0);
  eq(c.due, 3, "counts: due");
  eq(c.learning, 1, "counts: on the ladder but not yet due");
  eq(c.graduated, 1, "counts: settled");
  eq(c.total, 5, "the three numbers account for every live record, with none hidden");
  eq(R.counts(weak, index, T0).total + 1, Object.keys(weak).length, "the one not counted is the dead sentence");

  eq(R.nextDueAt(weak, index, T0), T0 - 5 * DAY, "the soonest due is the most overdue when something is owed");
  eq(R.nextDueAt({ "c:0": weak["c:0"] }, index, T0), T0 + 9 * DAY, "and a future date when nothing is");
  eq(R.nextDueAt({ "d:0": weak["d:0"] }, index, T0), null, "a pile of graduated chunks schedules nothing");
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * Empty and malformed input — the queue is read on every header render, so it must
 * never throw, whatever is in storage.
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  for (const empty of [undefined, null, {}]) {
    eq(R.counts(empty, anyIndex, T0).total, 0, "counts survives empty state");
    eq(R.dueSentences(empty, anyIndex, T0).length, 0, "the queue survives empty state");
    eq(R.nextDueAt(empty, anyIndex, T0), null, "nothing scheduled in empty state");
  }
  /* These are the shapes localStorage can actually hand back after an edit or a
     half-written save. A truthiness check let the last two through once. */
  const junk = { "a:0": null, "b:0": "nonsense", "c:0": 42, "d:0": [], "e:0": { sid: 7 }, "f:0": {} };
  eq(R.dueChunks(junk, anyIndex, T0).length, 0, "junk records are skipped rather than thrown on");
  eq(R.counts(junk, anyIndex, T0).total, 0, "and are not counted");
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * Migration from the old resolved flag
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  const weak = {
    "a:0": { sid: "a", idx: 0, misses: 3, resolved: false },
    "b:0": { sid: "b", idx: 0, misses: 1, resolved: true },
    "c:0": { sid: "c", idx: 0, misses: 0, resolved: true },
    "d:0": null,
  };
  const moved = R.migrate(weak, T0);
  eq(moved, 4, "every old record is touched once");

  ok(!("resolved" in weak["a:0"]), "the old flag is removed rather than left to rot beside the new fields");
  eq(weak["a:0"].reps, 0, "an open mistake starts at the bottom of the ladder");
  ok(R.isDue(weak["a:0"], T0), "and is due immediately, which is where it already was");
  eq(weak["a:0"].misses, 3, "its history is kept");

  ok(R.isGraduated(weak["b:0"]), "a chunk the person was told was settled stays settled");
  ok(!R.isDue(weak["b:0"], T0 + 365 * DAY), "and is not dragged back into a queue a year later");
  eq(weak["d:0"], undefined, "a junk record is dropped");

  /* Migration must be safe to run on every load: the app calls it each time a profile
     is read, and a second pass must not reset anybody's progress. */
  const before = JSON.stringify(weak);
  eq(R.migrate(weak, T0 + 5 * DAY), 0, "a second migration finds nothing to do");
  eq(JSON.stringify(weak), before, "and changes nothing");

  /* A record already on the ladder is never re-migrated, even mid-flight. */
  const live = { "x:0": { sid: "x", idx: 0, misses: 2, reps: 3, due: T0 + 7 * DAY, last: T0 } };
  eq(R.migrate(live, T0), 0, "a scheduled record is left alone");
  eq(live["x:0"].reps, 3, "with its rung intact");
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * The wording shown when the queue is empty
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  eq(R.whenWord(T0 - DAY, T0), "now", "something overdue reads as due now");
  eq(R.whenWord(T0 + DAY, T0), "tomorrow", "one day out");
  eq(R.whenWord(T0 + 3 * DAY, T0), "in 3 days", "a few days out");
  eq(R.whenWord(T0 + 7 * DAY, T0), "in a week", "a week out");
  eq(R.whenWord(T0 + 21 * DAY, T0), "in 3 weeks", "further out, rounded to weeks");
  eq(R.whenWord(null, T0), "", "nothing scheduled says nothing");
}

/* ─────────────────────────────────────────────────────────────────────────────────
 * A whole life, start to finish: the shape a real chunk takes over a month of use.
 * ───────────────────────────────────────────────────────────────────────────────── */
{
  const r = rec();
  let t = T0;
  R.onMiss(r, t);                             // day 0: got it wrong
  R.onPass(r, t + 20_000);                    // day 0: right on the retry — proves nothing
  eq(r.reps, 0, "the retry does not count");
  ok(R.isDue(r, t + DAY), "so it is waiting the next day");

  t += DAY; R.onPass(r, t);                   // day 1: recalled
  t += DAY; R.onMiss(r, t);                   // day 2: blanked again
  eq(r.reps, 0, "a lapse undoes the recall");
  eq(r.misses, 2, "two misses on the record");

  t += DAY; R.onPass(r, t);                   // day 3
  t += DAY; R.onPass(r, t);                   // day 4
  t += 3 * DAY; R.onPass(r, t);               // day 7
  t += 7 * DAY; R.onPass(r, t);               // day 14
  eq(r.reps, 4, "four clean recalls since the lapse");
  ok(!R.isDue(r, t + 15 * DAY), "and it is now quiet for a fortnight");
  ok(R.isDue(r, t + 17 * DAY), "but comes back after that");
  eq(r.misses, 2, "the two old misses are still on the record after all that");
}

console.log(problems ? `review: ${checks} checks, ${problems} problems` : "All good.");
process.exit(problems ? 1 : 0);
