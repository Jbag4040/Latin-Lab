/* ───────────────────────────────────────────────────────────────────────────────────
 * Merging one account's Latin Lab progress across two devices.
 *
 * The account server stores this lab's state as an opaque blob and refuses to let an older
 * one replace a newer one. That is all it can honestly do: it does not know what a best score
 * or a review record means, and teaching it would make every change here a change to a
 * database. So reconciling two live versions happens in this file, where the fields do mean
 * something.
 *
 * The rule throughout is that a merge must never lose work the learner actually did. Where two
 * versions disagree, the one that represents more work wins, field by field:
 *
 *   best      the higher score. A best score is already a maximum, so taking the larger of two
 *             is not a policy decision, it is what the field means.
 *   weak      the review ladder, by whichever record was reviewed more recently, and the
 *             larger miss count.
 *   xp,
 *   streak    the larger. Both are monotonic in practice.
 *   visits,
 *   talk,
 *   journey   union, keeping the earlier timestamp: the first time you did a thing is when you
 *             did it, whichever device remembers.
 *   tier      the one from the version written last, since it is a current choice rather than
 *             an accumulation, and taking "the higher path" would silently promote somebody who
 *             had deliberately dropped to an easier one.
 *
 * Nothing here touches the network; `mergeState` is a pure function of two states, which is
 * what makes it testable and what makes it safe to run on whatever a server hands back.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  const num = (x, d) => (typeof x === "number" && isFinite(x) ? x : d);

  /** Keep every key from both sides; where both have one, `pick` decides. */
  function mergeMap(a, b, pick) {
    const out = {};
    for (const k of Object.keys(a || {})) out[k] = a[k];
    for (const k of Object.keys(b || {})) out[k] = k in out ? pick(out[k], b[k]) : b[k];
    return out;
  }

  /* A best score: the higher percentage, and with it the time it was earned. On a tie keep the
     earlier attempt, because that is when the learner actually reached that score. */
  function bestOfTwo(x, y) {
    if (!isObj(x)) return y;
    if (!isObj(y)) return x;
    const px = num(x.pct, -1), py = num(y.pct, -1);
    if (px !== py) return px > py ? x : y;
    return num(x.at, Infinity) <= num(y.at, Infinity) ? x : y;
  }

  /* A review record. The ladder belongs to whichever device reviewed it last — that device's
     reps and due date describe the most recent evidence — and the miss count is the larger of
     the two.
     Adding them would be the truer answer for two devices that really did diverge, and it is
     what this did first. It is wrong anyway, because a merge happens every time the lab is
     opened and the same record comes back round: a chunk missed twice went 2 → 4 → 7 → 11 over
     four ordinary syncs, until the journal was calling it the worst chunk in the lab. A merge
     has to be stable when it is handed its own output, and `max` is; `sum` is not. The cost is
     understating a chunk that genuinely went wrong on two devices at once, which is a far
     smaller lie than the one it replaces. */
  function weakOfTwo(x, y) {
    if (!isObj(x)) return y;
    if (!isObj(y)) return x;
    const newer = num(x.last, 0) >= num(y.last, 0) ? x : y;
    return { ...newer, misses: Math.max(num(x.misses, 0), num(y.misses, 0)) };
  }

  /* A first visit, or a first completion: the earlier of the two timestamps. */
  const earlier = (x, y) => (num(x, Infinity) <= num(y, Infinity) ? x : y);

  /* Talk and journey progress are maps of id → whatever that module stores. Numbers merge as
     the better result; objects fall back to the one written last, which is the honest answer
     when this file does not know the shape. */
  function progressOfTwo(x, y) {
    if (typeof x === "number" && typeof y === "number") return Math.max(x, y);
    if (isObj(x) && isObj(y)) return mergeMap(x, y, progressOfTwo);
    return y === undefined || y === null ? x : y;
  }

  /**
   * Merge two Latin Lab states. `mine` is this device's; `theirs` is what came back from the
   * account. `theirsNewer` says which was written last, and decides only the fields that are a
   * current choice rather than an accumulation.
   */
  function mergeState(mine, theirs, theirsNewer) {
    if (!isObj(theirs)) return mine;
    if (!isObj(mine)) return theirs;
    const latest = theirsNewer ? theirs : mine;

    return {
      ...mine,
      ...theirs,
      /* A deliberate choice, not a score: take the one from whichever version was written
         last, so dropping to an easier path on one device is not undone by the other. */
      tier: latest.tier !== undefined ? latest.tier : mine.tier,
      last: latest.last !== undefined ? latest.last : mine.last,
      voicePick: latest.voicePick !== undefined ? latest.voicePick : mine.voicePick,

      xp: Math.max(num(mine.xp, 0), num(theirs.xp, 0)),
      streak: Math.max(num(mine.streak, 0), num(theirs.streak, 0)),
      streakDay: Math.max(num(mine.streakDay, 0), num(theirs.streakDay, 0)),

      best: mergeMap(mine.best, theirs.best, bestOfTwo),
      weak: mergeMap(mine.weak, theirs.weak, weakOfTwo),
      talk: mergeMap(mine.talk, theirs.talk, progressOfTwo),
      journey: mergeMap(mine.journey, theirs.journey, progressOfTwo),
      /* Larger, not added, for the reason given at weakOfTwo: these come back round on every
         sync, and adding would inflate them without limit. */
      stats: mergeMap(mine.stats, theirs.stats, (a, b) =>
        isObj(a) && isObj(b) ? { r: Math.max(num(a.r, 0), num(b.r, 0)), w: Math.max(num(a.w, 0), num(b.w, 0)) } : (b || a)),
      plan: {
        ...(mine.plan || {}), ...(theirs.plan || {}),
        visits: mergeMap((mine.plan || {}).visits, (theirs.plan || {}).visits, earlier),
      },
    };
  }

  global.LSync = { mergeState, mergeMap, bestOfTwo, weakOfTwo, progressOfTwo };
})(typeof window !== "undefined" ? window : globalThis);
