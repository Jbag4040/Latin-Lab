/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks the generated noun, adjective and pronoun tables against forms written by hand.
 *
 * Same reasoning as tests/verbtest.js: generating the declensions keeps them agreeing with
 * each other, but agreement is not correctness. Every ending set below is pinned to a full
 * paradigm from a grammar, and the places where a declension misbehaves — the third
 * declension nominative, the neuter rule, i-stems, the -īus genitives — get their own lines.
 *
 *   node tests/nountest.js
 */
"use strict";

global.window = global;
require("../js/nouns.js");
const N = window.NOUNS;

let checks = 0;
const fails = [];

function eq(got, want, what) {
  checks++;
  if (got !== want) fails.push(`${what}\n      got:  ${got}\n      want: ${want}`);
}

const noun = (key) => {
  const n = N.NOUNS.find((x) => x.key === key);
  return N.decline(n.stem, n.set, n.nom || null).join(" ");
};

/* ── nouns: all twelve forms, singular then plural ─────────────────────────────────── */

eq(noun("1"),
   "puella puellae puellae puellam puellā puella puellae puellārum puellīs puellās puellīs puellae",
   "first declension");
eq(noun("2m"),
   "dominus dominī dominō dominum dominō domine dominī dominōrum dominīs dominōs dominīs dominī",
   "second declension masculine");
eq(noun("2r"),
   "puer puerī puerō puerum puerō puer puerī puerōrum puerīs puerōs puerīs puerī",
   "second declension -r");
eq(noun("2n"),
   "bellum bellī bellō bellum bellō bellum bella bellōrum bellīs bella bellīs bella",
   "second declension neuter");
eq(noun("3c"),
   "rēx rēgis rēgī rēgem rēge rēx rēgēs rēgum rēgibus rēgēs rēgibus rēgēs",
   "third declension consonant");
eq(noun("3n"),
   "corpus corporis corporī corpus corpore corpus corpora corporum corporibus corpora corporibus corpora",
   "third declension neuter");
eq(noun("3i"),
   "cīvis cīvis cīvī cīvem cīve cīvis cīvēs cīvium cīvibus cīvēs cīvibus cīvēs",
   "third declension i-stem");
eq(noun("3in"),
   "mare maris marī mare marī mare maria marium maribus maria maribus maria",
   "third declension i-stem neuter");
eq(noun("4"),
   "manus manūs manuī manum manū manus manūs manuum manibus manūs manibus manūs",
   "fourth declension");
eq(noun("4n"),
   "cornū cornūs cornū cornū cornū cornū cornua cornuum cornibus cornua cornibus cornua",
   "fourth declension neuter");
eq(noun("5"),
   "diēs diēī diēī diem diē diēs diēs diērum diēbus diēs diēbus diēs",
   "fifth declension");

/* The neuter rule, asserted rather than trusted: nom = acc, singular and plural. */
for (const key of ["2n", "3n", "3in", "4n"]) {
  const f = noun(key).split(" ");
  eq(f[0], f[3], `${key}: nominative and accusative singular agree`);
  eq(f[6], f[9], `${key}: nominative and accusative plural agree`);
  checks++;
  if (!/a$/.test(f[6])) fails.push(`${key}: neuter nominative plural should end in -a, got ${f[6]}`);
}

/* Dative and ablative plural are the same in every declension. */
for (const n of N.NOUNS) {
  const f = N.decline(n.stem, n.set, n.nom || null);
  eq(f[8], f[10], `${n.key}: dative and ablative plural agree`);
}

/* ── adjectives ────────────────────────────────────────────────────────────────────── */

const adj = (key, g) => {
  const a = N.ADJ.find((x) => x.key === key);
  return N.decline(a[g][0], a[g][1], a[g][2] || null).join(" ");
};

eq(adj("12", "m"),
   "bonus bonī bonō bonum bonō bone bonī bonōrum bonīs bonōs bonīs bonī", "bonus masculine");
eq(adj("12", "f"),
   "bona bonae bonae bonam bonā bona bonae bonārum bonīs bonās bonīs bonae", "bonus feminine");
eq(adj("12", "n"),
   "bonum bonī bonō bonum bonō bonum bona bonōrum bonīs bona bonīs bona", "bonus neuter");
eq(adj("12r", "m").split(" ")[0], "pulcher", "pulcher masculine nominative");
eq(adj("12r", "m").split(" ")[1], "pulchrī", "pulcher masculine genitive");
eq(adj("12r", "f").split(" ")[0], "pulchra", "pulchra feminine nominative");

eq(adj("3-2", "m"),
   "fortis fortis fortī fortem fortī fortis fortēs fortium fortibus fortēs fortibus fortēs",
   "fortis masculine / feminine");
eq(adj("3-2", "n"),
   "forte fortis fortī forte fortī forte fortia fortium fortibus fortia fortibus fortia",
   "fortis neuter");
eq(adj("3-3", "m").split(" ")[0], "ācer", "ācer masculine nominative");
eq(adj("3-3", "f").split(" ")[0], "ācris", "ācris feminine nominative");
eq(adj("3-3", "n").split(" ")[0], "ācre", "ācre neuter nominative");
eq(adj("3-1", "m").split(" ")[0], "ingēns", "ingēns nominative");
eq(adj("3-1", "m").split(" ")[1], "ingentis", "ingēns genitive");
eq(adj("3-1", "n").split(" ")[6], "ingentia", "ingēns neuter nominative plural");

/* Third declension adjectives take -ī in the ablative singular, unlike third declension nouns. */
eq(adj("3-2", "m").split(" ")[4], "fortī", "third declension adjective ablative singular");
eq(noun("3c").split(" ")[4], "rēge", "third declension consonant noun ablative singular");

/* Comparatives decline as consonant stems: -e in the ablative, -um in the genitive plural. */
const cmpMf = N.decline("alt", "cmpMf", null);
const cmpN = N.decline("alt", "cmpN", null);
eq(cmpMf.join(" "),
   "altior altiōris altiōrī altiōrem altiōre altior altiōrēs altiōrum altiōribus altiōrēs altiōribus altiōrēs",
   "comparative masculine / feminine");
eq(cmpN.join(" "),
   "altius altiōris altiōrī altius altiōre altius altiōra altiōrum altiōribus altiōra altiōribus altiōra",
   "comparative neuter");
eq(cmpN[0], cmpN[3], "comparative neuter: nominative and accusative singular agree");

/* ── pronouns ──────────────────────────────────────────────────────────────────────── */

const pron = (key) => N.PRONOUNS.find((p) => p.key === key);
const prow = (key, c) => pron(key).rows.find((r) => r[0] === c).slice(1).join(" ");

eq(prow("is", "Nominative"), "is ea id eī (iī) eae ea", "is: nominative");
eq(prow("is", "Genitive"), "eius eius eius eōrum eārum eōrum", "is: genitive");
eq(prow("is", "Accusative"), "eum eam id eōs eās ea", "is: accusative");
eq(prow("hic", "Nominative"), "hic haec hoc hī hae haec", "hic: nominative");
eq(prow("hic", "Accusative"), "hunc hanc hoc hōs hās haec", "hic: accusative");
eq(prow("hic", "Dative"), "huic huic huic hīs hīs hīs", "hic: dative");
eq(prow("ille", "Nominative"), "ille illa illud illī illae illa", "ille: nominative");
eq(prow("ille", "Genitive"), "illīus illīus illīus illōrum illārum illōrum", "ille: genitive");
eq(prow("qui", "Nominative"), "quī quae quod quī quae quae", "quī: nominative");
eq(prow("qui", "Genitive"), "cuius cuius cuius quōrum quārum quōrum", "quī: genitive");
eq(prow("qui", "Dative"), "cui cui cui quibus quibus quibus", "quī: dative");
eq(prow("qui", "Accusative"), "quem quam quod quōs quās quae", "quī: accusative");
eq(prow("ego", "Dative"), "mihi tibi nōbīs vōbīs", "personal: dative");
eq(prow("se", "Accusative"), "sē (sēsē)", "reflexive: accusative");

/* Neuter pronouns obey the neuter rule too. */
for (const [key, col] of [["is", 2], ["hic", 2], ["ille", 2], ["qui", 2]]) {
  const p = pron(key);
  const nom = p.rows.find((r) => r[0] === "Nominative");
  const acc = p.rows.find((r) => r[0] === "Accusative");
  eq(nom[col + 1], acc[col + 1], `${key}: neuter nominative and accusative singular agree`);
  eq(nom[6], acc[6], `${key}: neuter nominative and accusative plural agree`);
}

/* ── shape of the data ─────────────────────────────────────────────────────────────── */

for (const n of N.NOUNS) {
  const f = N.decline(n.stem, n.set, n.nom || null);
  checks++;
  if (f.length !== 12) fails.push(`${n.key}: ${f.length} forms, want 12`);
  checks++;
  if (f.some((x) => !x || /null|undefined/.test(x))) fails.push(`${n.key}: empty form in ${f.join(" ")}`);
  checks++;
  if (!n.note || !n.head || !n.gloss) fails.push(`${n.key}: missing a field`);
}
for (const a of N.ADJ) {
  for (const g of ["m", "f", "n"]) {
    const f = N.decline(a[g][0], a[g][1], a[g][2] || null);
    checks++;
    if (f.length !== 12 || f.some((x) => !x || /null|undefined/.test(x))) {
      fails.push(`${a.key} ${g}: bad forms ${f.join(" ")}`);
    }
  }
}
for (const p of N.PRONOUNS) {
  for (const r of p.rows) {
    checks++;
    if (r.length !== p.cols.length + 1) {
      fails.push(`${p.key} ${r[0]}: ${r.length - 1} cells, want ${p.cols.length}`);
    }
  }
}
checks++;
if (N.USES.length !== 7) fails.push(`expected seven cases in USES, got ${N.USES.length}`);
checks++;
if (N.HACKS.length < 10) fails.push("expected at least ten techniques");
for (const h of N.HACKS) {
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
