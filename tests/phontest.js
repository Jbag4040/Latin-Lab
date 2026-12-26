/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks the Latin phonology engine against words whose division and stress are not in dispute.
 *
 * The speaking trainer scores a recording against what js/phon.js says the learner should have
 * said, so an error here is not cosmetic: it would mark a correct pronunciation wrong. Every
 * rule gets pinned — the stress rule in all three of its branches, muta cum liquida (which is
 * the difference between ténebrae and tenébrae), the digraphs, and the consonantal i.
 *
 *   node tests/phontest.js
 */
"use strict";

global.window = global;
require("../js/phon.js");
const P = window.Phon;

let checks = 0;
const fails = [];
const eq = (got, want, what) => {
  checks++;
  if (got !== want) fails.push(`${what}\n      got:  ${got}\n      want: ${want}`);
};

const syls = (w) => P.word(w).syllables.map((s) => s.text).join("-");
const stressed = (w) => { const a = P.word(w); return a.syllables[a.stress].text; };

/* ── syllable division ─────────────────────────────────────────────────────────────── */

eq(syls("amō"), "a-mō", "amō divides");
eq(syls("amāre"), "a-mā-re", "amāre divides");
eq(syls("domina"), "do-mi-na", "domina divides");
eq(syls("puella"), "pu-el-la", "puella divides: geminate splits");
eq(syls("magister"), "ma-gis-ter", "magister divides: cluster splits");
eq(syls("honestus"), "ho-nes-tus", "honestus divides");
eq(syls("cōnsilium"), "cōn-si-li-um", "cōnsilium divides");
eq(syls("audiō"), "au-di-ō", "audiō divides: diphthong is one nucleus");
eq(syls("rēx"), "rēx", "rēx is one syllable");
eq(syls("aqua"), "a-qua", "aqua divides: qu is one consonant");
eq(syls("Rōma"), "Rō-ma", "Rōma divides");

/* Muta cum liquida sends the whole cluster forward, leaving the penult light. */
eq(syls("tenebrae"), "te-ne-brae", "tenebrae: stop+liquid goes forward");
eq(syls("patrem"), "pa-trem", "patrem: stop+liquid goes forward");
eq(syls("castra"), "cas-tra", "castra: only the last cluster moves");

/* ── stress, all three branches ────────────────────────────────────────────────────── */

eq(stressed("amō"), "a", "two syllables: stress the first");
eq(stressed("Rōma"), "Rō", "two syllables: stress the first");
eq(stressed("amāre"), "mā", "penult heavy by long vowel");
eq(stressed("amīcus"), "mī", "penult heavy by long vowel");
eq(stressed("honestus"), "nes", "penult heavy by closed syllable");
eq(stressed("magister"), "gis", "penult heavy by closed syllable");
eq(stressed("puella"), "el", "penult heavy by geminate");
eq(stressed("domina"), "do", "penult light: stress the antepenult");
eq(stressed("agricola"), "gri", "penult light: stress the antepenult");
eq(stressed("audiō"), "au", "penult light: stress the antepenult");
eq(stressed("tenebrae"), "te", "muta cum liquida leaves the penult light");
eq(stressed("cōnsilium"), "si", "penult light: stress the antepenult");
eq(stressed("rēx"), "rēx", "one syllable is stressed");

/* ── phonemes ──────────────────────────────────────────────────────────────────────── */

const ipa = (w) => P.word(w).ipa;

eq(ipa("amō"), "ˈa.moː", "amō in IPA");
eq(ipa("Caesar"), "ˈkaɪ̯.sar", "Caesar: hard c, ae diphthong, voiceless s");
eq(ipa("vīta"), "ˈwiː.ta", "vīta: v as /w/");
eq(ipa("cīvis"), "ˈkiː.wɪs", "cīvis: hard c and v as /w/");
eq(ipa("rēx"), "reːks", "rēx: x as /ks/");
eq(ipa("aqua"), "ˈa.kʷa", "aqua: qu as a labiovelar");
eq(ipa("philosophia").slice(0, 3), "pʰɪ", "ph as an aspirate");
eq(P.word("iam").phones.join(""), "jam", "initial i before a vowel is /j/");
eq(P.word("maior").phones.join(""), "majɔr", "intervocalic i is /j/");
eq(P.word("magnus").phones.join(""), "maŋnʊs", "gn as /ŋn/");
eq(P.word("sanguis").phones.join(""), "saŋɡʷɪs", "ngu as a labiovelar");
eq(P.word("urbs").phones.join(""), "ʊrps", "b devoices before s");
eq(P.word("poëta").syllables.length, 3, "diaeresis splits what would be a diphthong");

/* Short and long vowels are different phones, which is the whole point of the macrons. */
eq(P.word("malus").phones[1], "a", "short a");
eq(P.word("mālus").phones[1], "aː", "long a");
eq(P.word("liber").phones[1], "ɪ", "short i");
eq(P.word("līber").phones[1], "iː", "long i");

/* eu and ei are diphthongs in only a handful of words. Treating every one as a diphthong
   made deus a monosyllable and meī a monosyllable, which is wrong for a large part of the
   language — every -eus adjective, every e-us and e-ī ending. */

eq(syls("deus"), "de-us", "deus is two syllables, not a diphthong");
eq(syls("meus"), "me-us", "meus likewise");
eq(syls("aureus"), "au-re-us", "aureus: au is a diphthong, eu is not");
eq(syls("eunt"), "e-unt", "eunt is two syllables");
eq(syls("ferreus"), "fer-re-us", "ferreus is three");
eq(stressed("aureus"), "au", "…and its light penult throws the stress back to au");
eq(syls("meī"), "me-ī", "meī is two syllables, not a diphthong");
eq(syls("deī"), "de-ī", "deī likewise");

eq(syls("heu"), "heu", "heu really is one sound");
eq(syls("seu"), "seu", "so is seu");
eq(syls("neuter"), "neu-ter", "and neuter");
eq(syls("Eurōpa"), "Eu-rō-pa", "and Greek names in Eur-");
eq(stressed("Eurōpa"), "rō", "…stressed on its long penult");
eq(syls("deinde"), "dein-de", "deinde keeps its ei");
eq(P.rareIsDiphthong("deus"), false, "the exception list rejects deus");
eq(P.rareIsDiphthong("heu"), true, "…and accepts heu");
eq(P.rareIsDiphthong("Neutrum"), true, "…case-insensitively, by stem");

/* An enclitic drags the accent onto the host's last syllable, whatever it weighs. The join
   is marked with "=" because it cannot be read off the spelling: plenty of ordinary words
   end in -que, -ne or -ve without being compounds, and they keep the normal rule. */

eq(stressed("arma=que"), "ma", "arma=que is stressed on the host's last syllable");
eq(stressed("itaque"), "i", "\u2026but itaque, one word, keeps the ordinary rule");
eq(syls("arma=que"), "ar-ma-que", "the marker does not change the syllables");
eq(P.word("arma=que").text, "armaque", "\u2026and never reaches the reader");
eq(P.word("arma=que").enclitic, true, "the join is reported");
eq(P.word("itaque").enclitic, false, "\u2026and absent when there is none");
eq(stressed("f\u012Blia=que"), "a", "a light final syllable still takes it: f\u012B-li-A-que");
eq(stressed("populus=que"), "lus", "a heavy one likewise");
eq(stressed("t\u016B=ne"), "t\u016B", "a one-syllable host takes it");
eq(stressed("vid\u0113s=ne"), "d\u0113s", "-ne behaves like -que");
eq(stressed("quoque"), "quo", "quoque is not a compound");
eq(stressed("bene"), "be", "nor is bene");
eq(stressed("grave"), "gra", "nor grave");
eq(P.phoneSeq("arma=que").join(""), P.phoneSeq("armaque").join(""), "the marker leaves the phones alone");

/* ── sentence level ────────────────────────────────────────────────────────────────── */

const r = P.rhythm("arma virumque canō");
eq(r.count, 7, "arma virumque canō has seven syllables");
eq(r.syllables.map((s) => s.text).join("-"), "ar-ma-vi-rum-que-ca-nō", "…divided");
eq(r.syllables.filter((s) => s.stressed).map((s) => s.text).join(" "), "ar rum ca",
   "…stressed on ar, rum, canō's antepenult");

eq(P.sentence("ecce puella").length, 2, "sentence splits into words");
eq(P.sentence("Salvē, amīce!")[0].text, "Salvē", "trailing punctuation is stripped");
eq(P.phoneSeq("ecce").join(""), "ɛkkɛ", "geminate is two phones");

/* ── shape ─────────────────────────────────────────────────────────────────────────── */

for (const w of ["amō", "amāre", "domina", "puella", "cōnsilium", "tenebrae", "rēx", "aqua"]) {
  const a = P.word(w);
  checks++;
  if (!a.syllables.length) fails.push(`${w}: no syllables`);
  checks++;
  if (a.stress < 0 || a.stress >= a.syllables.length) fails.push(`${w}: stress out of range`);
  checks++;
  if (a.syllables.filter((s) => s.stressed).length !== 1) fails.push(`${w}: not exactly one stressed syllable`);
  checks++;
  if (a.syllables.map((s) => s.text).join("") !== w) {
    fails.push(`${w}: syllables do not reassemble (${a.syllables.map((s) => s.text).join("")})`);
  }
}


/* --- consonantal su --- */
for (const [w, n, div] of [
  ["persu\u0101d\u0113", 3, "per-su\u0101-d\u0113"],
  ["su\u0101de\u014D", 3, "su\u0101-de-\u014D"],
  ["su\u0101vis", 2, "su\u0101-vis"],
  ["su\u0101vit\u0101s", 3, "su\u0101-vi-t\u0101s"],
  ["dissu\u0101det", 3, "dis-su\u0101-det"],
  ["c\u014Dnsu\u0113t\u016Bd\u014D", 4, "c\u014Dn-su\u0113-t\u016B-d\u014D"],
  ["m\u0101nsu\u0113tus", 3, "m\u0101n-su\u0113-tus"],
  ["c\u014Dnsu\u0113vit", 3, "c\u014Dn-su\u0113-vit"],
  /* and the words the rule must not touch */
  ["suus", 2, "su-us"],
  ["su\u012B", 2, "su-\u012B"],
  ["su\u0101", 2, "su-\u0101"],
  ["su\u014Drum", 3, "su-\u014D-rum"],
  ["sua", 2, "su-a"],
  ["su\u014Ds", 2, "su-\u014Ds"],
]) {
  const o = Phon.word(w);
  eq(o.syllables.length, n, `${w} has ${n} syllables`);
  eq(o.syllables.map((s) => s.text).join("-"), div, `${w} divides ${div}`);
}


/* A word-initial consonantal i stays consonantal behind a prefix. iuvat is iu-vat and
   adiuvat is ad-iu-vat, as Ovid scans it; before this the i turned back into a vowel the
   moment it stopped being the first letter. The second half of the list is the words the
   rule must leave alone. */
for (const [w, n, div] of [
  ["adiuv\u0101bis", 4, "ad-iu-v\u0101-bis"],
  ["adiuvat", 3, "ad-iu-vat"],
  ["coniunx", 2, "con-iunx"],
  ["coniugis", 3, "con-iu-gis"],
  ["ini\u016Bria", 4, "in-i\u016B-ri-a"],
  ["peri\u016Brium", 4, "per-i\u016B-ri-um"],
  ["adi\u016Btor", 3, "ad-i\u016B-tor"],
  ["subiungit", 3, "sub-iun-git"],
  ["iuvat", 2, "iu-vat"],
  ["ade\u014D", 3, "a-de-\u014D"],
  ["adest", 2, "a-dest"],
  ["inim\u012Bcus", 4, "i-ni-m\u012B-cus"],
  ["initium", 4, "i-ni-ti-um"],
  ["exiit", 3, "ex-i-it"],
  ["medius", 3, "me-di-us"],
]) {
  const o = Phon.word(w);
  eq(o.syllables.length, n, `${w} has ${n} syllables`);
  eq(o.syllables.map((s) => s.text).join("-"), div, `${w} divides ${div}`);
}

console.log(`${checks} checks`);
if (fails.length) {
  console.log(`${fails.length} failure(s):`);
  for (const f of fails) console.log("  FAIL: " + f);
  process.exit(1);
}
console.log("All good.");

/* Consonantal u after s. suādeō and its kin take a glide, so the u is no syllable of its
   own; suus, suī and suā keep theirs as a vowel. Virgil's sua and suōs must stay two
   syllables or every hexameter that holds them stops scanning. */
