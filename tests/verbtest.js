/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks the generated verb paradigms against forms written out by hand.
 *
 * The cheat sheet builds about five hundred forms from stems and ending sets. That keeps the
 * tables in agreement with each other, but agreement is not the same as being right: one wrong
 * ending set would produce a whole column of consistent nonsense. So every ending set is pinned
 * here by at least one form taken from a grammar, and the awkward corners get their own line.
 *
 *   node tests/verbtest.js
 */
"use strict";

global.window = global;
require("../js/verbs.js");
const V = window.VERBS;

let checks = 0;
const fails = [];

function eq(got, want, what) {
  checks++;
  if (got !== want) fails.push(`${what}\n      got:  ${got}\n      want: ${want}`);
}

/* Pull one row out of a built paradigm. */
function row(built, mood, voice, tense) {
  const found = built[mood][voice].find((r) => r[0] === tense);
  if (!found) throw new Error(`no ${mood}/${voice}/${tense}`);
  return found[1];
}

const byKey = {};
for (const c of V.CONJ) byKey[c.key] = { conj: c, built: V.build(c) };

/* ── indicative active ─────────────────────────────────────────────────────────────── */

eq(row(byKey["1"].built, "indicative", "active", "Present").join(" "),
   "amō amās amat amāmus amātis amant", "1st present active");
eq(row(byKey["2"].built, "indicative", "active", "Present").join(" "),
   "moneō monēs monet monēmus monētis monent", "2nd present active");
eq(row(byKey["3"].built, "indicative", "active", "Present").join(" "),
   "regō regis regit regimus regitis regunt", "3rd present active");
eq(row(byKey["3io"].built, "indicative", "active", "Present").join(" "),
   "capiō capis capit capimus capitis capiunt", "3rd -iō present active");
eq(row(byKey["4"].built, "indicative", "active", "Present").join(" "),
   "audiō audīs audit audīmus audītis audiunt", "4th present active");

eq(row(byKey["1"].built, "indicative", "active", "Imperfect").join(" "),
   "amābam amābās amābat amābāmus amābātis amābant", "1st imperfect active");
eq(row(byKey["3"].built, "indicative", "active", "Imperfect")[0], "regēbam", "3rd imperfect 1sg");
eq(row(byKey["3io"].built, "indicative", "active", "Imperfect")[0], "capiēbam", "3rd -iō imperfect 1sg");
eq(row(byKey["4"].built, "indicative", "active", "Imperfect")[2], "audiēbat", "4th imperfect 3sg");

/* The future splits down the middle of the conjugations: -bō for 1 and 2, -am/-ēs for 3 and 4. */
eq(row(byKey["1"].built, "indicative", "active", "Future").join(" "),
   "amābō amābis amābit amābimus amābitis amābunt", "1st future active");
eq(row(byKey["2"].built, "indicative", "active", "Future")[1], "monēbis", "2nd future 2sg");
eq(row(byKey["3"].built, "indicative", "active", "Future").join(" "),
   "regam regēs reget regēmus regētis regent", "3rd future active");
eq(row(byKey["3io"].built, "indicative", "active", "Future")[0], "capiam", "3rd -iō future 1sg");
eq(row(byKey["4"].built, "indicative", "active", "Future")[2], "audiet", "4th future 3sg");

eq(row(byKey["1"].built, "indicative", "active", "Perfect").join(" "),
   "amāvī amāvistī amāvit amāvimus amāvistis amāvērunt", "1st perfect active");
eq(row(byKey["3"].built, "indicative", "active", "Perfect")[0], "rēxī", "3rd perfect 1sg");
eq(row(byKey["2"].built, "indicative", "active", "Pluperfect")[0], "monueram", "2nd pluperfect 1sg");
eq(row(byKey["1"].built, "indicative", "active", "Future perfect").join(" "),
   "amāverō amāveris amāverit amāverimus amāveritis amāverint", "1st future perfect active");

/* ── indicative passive ────────────────────────────────────────────────────────────── */

eq(row(byKey["1"].built, "indicative", "passive", "Present").join(" "),
   "amor amāris amātur amāmur amāminī amantur", "1st present passive");
eq(row(byKey["3"].built, "indicative", "passive", "Present").join(" "),
   "regor regeris regitur regimur regiminī reguntur", "3rd present passive");
eq(row(byKey["3io"].built, "indicative", "passive", "Present")[1], "caperis", "3rd -iō present passive 2sg");
eq(row(byKey["1"].built, "indicative", "passive", "Imperfect")[0], "amābar", "1st imperfect passive 1sg");
eq(row(byKey["1"].built, "indicative", "passive", "Future")[1], "amāberis", "1st future passive 2sg");
eq(row(byKey["3"].built, "indicative", "passive", "Future")[1], "regēris", "3rd future passive 2sg");
eq(row(byKey["1"].built, "indicative", "passive", "Perfect")[0], "amātus sum", "1st perfect passive 1sg");
eq(row(byKey["3"].built, "indicative", "passive", "Pluperfect")[2], "rēctus erat", "3rd pluperfect passive 3sg");
eq(row(byKey["4"].built, "indicative", "passive", "Future perfect")[5], "audītī erunt",
   "4th future perfect passive 3pl");
/* The participle in a compound passive agrees with the subject in number. */
eq(row(byKey["1"].built, "indicative", "passive", "Perfect").join(" "),
   "amātus sum amātus es amātus est amātī sumus amātī estis amātī sunt", "1st perfect passive");
eq(row(byKey["1"].built, "subjunctive", "passive", "Pluperfect")[3], "amātī essēmus",
   "1st pluperfect passive subjunctive 1pl");

/* ── subjunctive ───────────────────────────────────────────────────────────────────── */

eq(row(byKey["1"].built, "subjunctive", "active", "Present").join(" "),
   "amem amēs amet amēmus amētis ament", "1st present subjunctive");
eq(row(byKey["2"].built, "subjunctive", "active", "Present").join(" "),
   "moneam moneās moneat moneāmus moneātis moneant", "2nd present subjunctive");
eq(row(byKey["3"].built, "subjunctive", "active", "Present")[0], "regam", "3rd present subjunctive 1sg");
eq(row(byKey["3io"].built, "subjunctive", "active", "Present")[0], "capiam", "3rd -iō present subjunctive 1sg");
eq(row(byKey["4"].built, "subjunctive", "active", "Present")[0], "audiam", "4th present subjunctive 1sg");

/* The infinitive trick the page teaches, checked on every model including the awkward ones. */
eq(row(byKey["1"].built, "subjunctive", "active", "Imperfect").join(" "),
   "amārem amārēs amāret amārēmus amārētis amārent", "1st imperfect subjunctive");
eq(row(byKey["2"].built, "subjunctive", "active", "Imperfect")[0], "monērem", "2nd imperfect subjunctive 1sg");
eq(row(byKey["3"].built, "subjunctive", "active", "Imperfect")[0], "regerem", "3rd imperfect subjunctive 1sg");
eq(row(byKey["3io"].built, "subjunctive", "active", "Imperfect")[0], "caperem", "3rd -iō imperfect subjunctive 1sg");
eq(row(byKey["4"].built, "subjunctive", "active", "Imperfect")[0], "audīrem", "4th imperfect subjunctive 1sg");

eq(row(byKey["1"].built, "subjunctive", "active", "Perfect")[0], "amāverim", "1st perfect subjunctive 1sg");
eq(row(byKey["1"].built, "subjunctive", "active", "Pluperfect")[0], "amāvissem", "1st pluperfect subjunctive 1sg");
eq(row(byKey["1"].built, "subjunctive", "passive", "Present")[0], "amer", "1st present passive subjunctive 1sg");
eq(row(byKey["3"].built, "subjunctive", "passive", "Present")[0], "regar", "3rd present passive subjunctive 1sg");
eq(row(byKey["1"].built, "subjunctive", "passive", "Imperfect")[0], "amārer", "1st imperfect passive subjunctive 1sg");
eq(row(byKey["1"].built, "subjunctive", "passive", "Perfect")[0], "amātus sim", "1st perfect passive subjunctive 1sg");
eq(row(byKey["1"].built, "subjunctive", "passive", "Pluperfect")[0], "amātus essem", "1st pluperfect passive subjunctive 1sg");

/* Perfect subjunctive and future perfect indicative differ only in the 1st singular. */
for (const k of ["1", "2", "3", "3io", "4"]) {
  const fp = row(byKey[k].built, "indicative", "active", "Future perfect");
  const ps = row(byKey[k].built, "subjunctive", "active", "Perfect");
  checks++;
  if (fp[0] === ps[0]) fails.push(`${k}: future perfect and perfect subjunctive 1sg should differ`);
  for (let i = 2; i < 6; i += 3) {
    checks++;
    if (fp[i].replace(/ī/g, "i") !== ps[i].replace(/ī/g, "i")) {
      fails.push(`${k}: future perfect vs perfect subjunctive mismatch at ${i}: ${fp[i]} / ${ps[i]}`);
    }
  }
}

/* ── non-finite forms ──────────────────────────────────────────────────────────────── */

function nf(k, label) {
  const r = byKey[k].built.nonFinite.find((x) => x[0] === label);
  if (!r) throw new Error("no " + label);
  return r;
}
eq(nf("1", "Present infinitive")[1], "amāre", "1st present infinitive active");
eq(nf("1", "Present infinitive")[2], "amārī", "1st present infinitive passive");
eq(nf("3", "Present infinitive")[2], "regī", "3rd present infinitive passive");
eq(nf("3io", "Present infinitive")[2], "capī", "3rd -iō present infinitive passive");
eq(nf("1", "Perfect infinitive")[1], "amāvisse", "1st perfect infinitive active");
eq(nf("1", "Perfect infinitive")[2], "amātus esse", "1st perfect infinitive passive");
eq(nf("1", "Future infinitive")[1], "amātūrus esse", "1st future infinitive active");
eq(nf("1", "Future infinitive")[2], "amātum īrī", "1st future infinitive passive");
eq(nf("1", "Imperative")[1], "amā · amāte", "1st imperative");
eq(nf("3", "Imperative")[1], "rege · regite", "3rd imperative");
eq(nf("1", "Gerund")[1], "amandī, -ō, -um, -ō", "1st gerund");
eq(nf("1", "Supine")[1], "amātum, amātū", "1st supine");
eq(nf("2", "Perfect participle")[2], "monitus, -a, -um", "2nd perfect participle");
eq(nf("1", "Future participle")[1], "amātūrus, -a, -um", "1st future participle");
eq(nf("3", "Gerundive")[2], "regendus, -a, -um", "3rd gerundive");
eq(nf("3io", "Gerundive")[2], "capiendus, -a, -um", "3rd -iō gerundive");
eq(nf("4", "Gerundive")[2], "audiendus, -a, -um", "4th gerundive");

/* ── irregulars and the shape of the data ──────────────────────────────────────────── */

const sum = V.IRREGULAR.find((x) => x.v === "sum");
eq(sum.pres.join(" "), "sum es est sumus estis sunt", "sum present");
eq(V.IRREGULAR.find((x) => x.v === "ferō").pres.join(" "),
   "ferō fers fert ferimus fertis ferunt", "ferō present");
eq(V.IRREGULAR.find((x) => x.v === "volō").pres[2], "vult", "volō 3sg");

for (const c of V.CONJ) {
  const b = V.build(c);
  for (const mood of ["indicative", "subjunctive"]) {
    for (const voice of ["active", "passive"]) {
      for (const [tense, forms] of b[mood][voice]) {
        checks++;
        if (forms.length !== 6) fails.push(`${c.key} ${mood} ${voice} ${tense}: ${forms.length} forms, want 6`);
        checks++;
        if (forms.some((f) => !f || /undefined/.test(f))) {
          fails.push(`${c.key} ${mood} ${voice} ${tense}: empty or undefined form`);
        }
      }
    }
  }
}

checks++;
if (V.HACKS.length < 10) fails.push("expected at least ten techniques on the page");
for (const h of V.HACKS) {
  checks++;
  if (!h.id || !h.title || !h.body) fails.push(`technique ${h.id || "?"} is missing a field`);
}

/* ── report ────────────────────────────────────────────────────────────────────────── */

console.log(`${checks} checks`);
if (fails.length) {
  console.log(`${fails.length} failure(s):`);
  for (const f of fails) console.log("  FAIL: " + f);
  process.exit(1);
}
console.log("All good.");
