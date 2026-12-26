/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks how device voices are cast to the six speakers.
 *
 * This cannot be tested in a browser: a headless one has no voices at all, and a real one
 * has whatever that machine happens to have installed, which is different on every
 * machine. So the casting is a pure function over a list of {name, lang} and is checked
 * here against made-up lists that stand for the situations people actually have — a Mac
 * with Italian and Spanish, a Windows box with one Italian voice, a Linux box with
 * nothing but English, and a device with nothing at all.
 *
 *   node tests/voicetest.js
 */
"use strict";

global.window = global;
require("../js/voices.js");
const V = window.Voices;

let checks = 0;
const fails = [];
const eq = (got, want, what) => {
  checks++;
  if (got !== want) fails.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};
const ok = (cond, what) => { checks++; if (!cond) fails.push(what); };

const v = (name, lang) => ({ name, lang });

/* ── reading the sex off a voice name ──────────────────────────────────────────────── */

eq(V.sexOf(v("Alice", "it-IT")), "f", "Alice is female");
eq(V.sexOf(v("Luca", "it-IT")), "m", "Luca is male");
eq(V.sexOf(v("Microsoft Elsa - Italian (Italy)", "it-IT")), "f", "Elsa, inside a long name");
eq(V.sexOf(v("Microsoft Diego Online (Natural) - Spanish", "es-ES")), "m", "Diego, inside a long name");
eq(V.sexOf(v("Spanish (Spain) female", "es-ES")), "f", "an explicit female marker");
eq(V.sexOf(v("Italian male voice", "it-IT")), "m", "an explicit male marker");
/* "male" sits inside "female"; the word test must not read one as the other. */
eq(V.sexOf(v("female narrator", "en-GB")), "f", "female is not read as male");
eq(V.sexOf(v("Google italiano", "it-IT")), null, "a name with no clue returns null");
eq(V.sexOf(v("", "it-IT")), null, "an empty name returns null");

/* ── language ranking ──────────────────────────────────────────────────────────────── */

ok(V.langRank(v("x", "it-IT")) < V.langRank(v("x", "es-ES")), "Italian outranks Spanish");
ok(V.langRank(v("x", "es-ES")) < V.langRank(v("x", "en-US")), "Spanish outranks English");
ok(V.langRank(v("x", "la")) < V.langRank(v("x", "it-IT")), "an actual Latin voice would win");
ok(V.langRank(v("x", "ja-JP")) > V.langRank(v("x", "en-US")), "an unlisted language comes last");
eq(V.langRank(v("x", "it_IT")), V.langRank(v("x", "it-IT")), "underscore and hyphen tags rank the same");

/* ── casting ───────────────────────────────────────────────────────────────────────── */

/* A machine with plenty: everyone should get their own voice, of the right sex. */
{
  const cast = V.assign([
    v("Alice", "it-IT"), v("Luca", "it-IT"), v("Federica", "it-IT"),
    v("Cosimo", "it-IT"), v("Giulia", "it-IT"), v("Mattia", "it-IT"),
    v("Daniel", "en-GB"),
  ]);
  const used = V.PERSONAS.map((p) => cast[p.id].voice.name);
  eq(new Set(used).size, 6, "six voices for six speakers, none repeated");
  for (const p of V.PERSONAS) {
    eq(V.sexOf(cast[p.id].voice), p.sex, `${p.name} gets a ${p.sex === "m" ? "male" : "female"} voice`);
    eq(cast[p.id].matched, true, `${p.name} is matched`);
    eq(cast[p.id].shift, 1, `${p.name} needs no pitch shift`);
  }
  ok(used.every((n) => n !== "Daniel"), "the English voice is left alone while Italian ones remain");
}

/* The common case: one Italian voice, and it is female. The three men must still exist,
   shifted down, rather than three of the six silently vanishing. */
{
  const cast = V.assign([v("Alice", "it-IT")]);
  for (const p of V.PERSONAS) {
    ok(cast[p.id].voice !== null, `${p.name} still has a voice`);
    eq(cast[p.id].voice.name, "Alice", `${p.name} uses the only voice there is`);
  }
  eq(cast.m1.matched, false, "the men are not matched");
  ok(cast.m1.shift < 1, "…so they are pitched down");
  eq(cast.f1.matched, true, "the women are matched");
  eq(cast.f1.shift, 1, "…so they are left alone");
}

/* Nothing but English, and no clue to sex in the names. */
{
  const cast = V.assign([v("Google US English", "en-US")]);
  for (const p of V.PERSONAS) ok(cast[p.id].voice !== null, `${p.name} has a voice`);
  ok(cast.m2.shift < 1 && cast.f2.shift > 1, "unknown sex is handled by shifting both ways");
}

/* No voices at all: every persona resolves, with nothing behind it. */
{
  const cast = V.assign([]);
  eq(Object.keys(cast).length, 6, "six personas even with no voices");
  for (const p of V.PERSONAS) {
    eq(cast[p.id].voice, null, `${p.name} has no voice`);
    eq(cast[p.id].matched, false, `${p.name} is not matched`);
  }
}

/* Junk in the list must not throw or be chosen. */
{
  const cast = V.assign([null, undefined, { lang: "it-IT" }, v("Luca", "it-IT")]);
  for (const p of V.PERSONAS) eq(cast[p.id].voice.name, "Luca", `${p.name} skips the junk entries`);
}

/* Italian is preferred over Spanish even when Spanish has the better sex match. The
   language does more damage to the Latin than the pitch does. */
{
  const cast = V.assign([v("Luca", "it-IT"), v("Monica", "es-ES")]);
  eq(cast.m1.voice.name, "Luca", "the man takes the Italian male voice");
  eq(cast.f1.voice.name, "Monica", "the woman takes the Spanish female voice, there being no Italian one");
}

/* ── the personas themselves ───────────────────────────────────────────────────────── */

eq(V.PERSONAS.length, 6, "six speakers");
eq(V.PERSONAS.filter((p) => p.sex === "m").length, 3, "three masculine");
eq(V.PERSONAS.filter((p) => p.sex === "f").length, 3, "three feminine");
{
  const ids = new Set(V.PERSONAS.map((p) => p.id));
  eq(ids.size, 6, "the ids are distinct");
  for (const p of V.PERSONAS) {
    ok(p.pitch > 0 && p.pitch <= 2, `${p.name}: pitch is inside the API's range`);
    ok(p.rate > 0.1 && p.rate <= 2, `${p.name}: rate is sane`);
    ok(!!p.note, `${p.name}: has a description`);
  }
  /* The three of each sex must be audibly different, or offering three is a pretence. */
  const m = V.PERSONAS.filter((p) => p.sex === "m").map((p) => p.pitch).sort();
  const f = V.PERSONAS.filter((p) => p.sex === "f").map((p) => p.pitch).sort();
  ok(m[1] - m[0] > 0.08 && m[2] - m[1] > 0.08, "the three men are spread apart in pitch");
  ok(f[1] - f[0] > 0.08 && f[2] - f[1] > 0.08, "the three women are spread apart in pitch");
}

/* Pitch after shifting must stay inside what the API accepts. */
for (const voices of [[], [v("Alice", "it-IT")], [v("Luca", "it-IT")], [v("Google US English", "en-US")]]) {
  const cast = V.assign(voices);
  for (const p of V.PERSONAS) {
    const pitch = cast[p.id].persona.pitch * cast[p.id].shift;
    ok(pitch > 0 && pitch <= 2, `${p.name}: pitch ${pitch.toFixed(2)} is within 0-2`);
  }
}

console.log(`${checks} checks`);
if (fails.length) {
  console.log(`${fails.length} failure(s):`);
  for (const f of fails) console.log("  FAIL: " + f);
  process.exit(1);
}
console.log("All good.");
