/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks the journey: the route's integrity, and the pronunciation of every drill item.
 *
 * The second half is the important one. The lab tells a learner which syllable to stress,
 * and it works that out from the macrons I typed. A macron I left off makes the lab mark a
 * correct pronunciation wrong — the worst failure this feature can have, and a silent one.
 * So every item's syllable division and stressed syllable is written out here by hand,
 * checked against what js/phon.js derives, and frozen.
 *
 *   node tests/journeytest.js
 */
"use strict";

global.window = global;
require("../js/phon.js");
require("../js/journey.js");
require("../js/journey-leg1.js");
require("../js/journey-leg2.js");
require("../js/journey-leg3.js");
require("../js/journey-leg4.js");
require("../js/journey-leg5.js");
require("../js/journey-leg6.js");
const LJ = window.LJ, Phon = window.Phon;

let checks = 0;
const fails = [];
const eq = (got, want, what) => {
  checks++;
  if (got !== want) fails.push(`${what}\n      got:  ${got}\n      want: ${want}`);
};

/* ── the route ─────────────────────────────────────────────────────────────────────── */

eq(LJ.CITIES.length > 0, true, "cities are registered");

{
  const seen = new Set();
  for (const c of LJ.CITIES) {
    checks++;
    if (seen.has(c.id)) fails.push(`duplicate city id: ${c.id}`);
    seen.add(c.id);
    checks++;
    if (!LJ.LEGS.some((l) => l.id === c.leg)) fails.push(`${c.id}: unknown leg "${c.leg}"`);
    checks++;
    if (!c.items.length) fails.push(`${c.id}: no drill items`);
    checks++;
    if (!c.teaches || !c.lede) fails.push(`${c.id}: missing teaches/lede`);
    checks++;
    if (c.lat < 29 || c.lat > 47 || c.lon < -8 || c.lon > 37) {
      fails.push(`${c.id}: coordinates outside the map (${c.lon}, ${c.lat})`);
    }
    checks++;
    if (["sounds", "rhythm", "both"].indexOf(c.graded) === -1) fails.push(`${c.id}: bad graded "${c.graded}"`);
  }
}

/* Cities must be in road order within their leg, and legs must not interleave. */
{
  const order = LJ.CITIES.map((c) => c.leg);
  const firstSeen = new Map();
  order.forEach((leg, i) => { if (!firstSeen.has(leg)) firstSeen.set(leg, i); });
  let ok = true;
  for (let i = 1; i < order.length; i++) {
    if (order[i] !== order[i - 1] && firstSeen.get(order[i]) < i) ok = false;
  }
  eq(ok, true, "legs run in unbroken blocks along the road");
}

/* A waypoint hangs off a city. While the road is still being built, legs that have not
   landed yet leave some waypoints dangling — that is expected, and they are simply not
   drawn. Once all 24 cities are in, a dangling waypoint is a typo and fails. */
const FULL_ROUTE = 24;
{
  const pending = LJ.WAYPOINTS.filter((w) => w.after && !LJ.BY_ID.has(w.after));
  if (LJ.CITIES.length >= FULL_ROUTE) {
    for (const w of pending) { checks++; fails.push(`waypoint ${w.name}: unknown city "${w.after}"`); }
  } else if (pending.length) {
    console.log(`  (${pending.length} waypoints awaiting later legs: ${pending.map((w) => w.name).join(", ")})`);
  }
  checks++;
  if (LJ.CITIES.length > FULL_ROUTE) fails.push(`${LJ.CITIES.length} cities registered; the route is meant to be ${FULL_ROUTE}`);
}

/* Projection sanity: the map is wider than it is tall, and Rome lands inside it. */
eq(LJ.WIDTH > LJ.HEIGHT, true, "the map is landscape");
{
  const [x, y] = LJ.project(12.5, 41.9);
  checks++;
  if (x < 0 || x > LJ.WIDTH || y < 0 || y > LJ.HEIGHT) fails.push(`Rome projects off the map: ${x},${y}`);
}

/* ── unlocking ─────────────────────────────────────────────────────────────────────── */

{
  const first = LJ.CITIES[0], second = LJ.CITIES[1];
  eq(LJ.isOpen(first.id, {}), true, "the first city is open from the start");
  eq(LJ.isOpen(second.id, {}), false, "the second is not");
  const p = {}; p[first.id] = { done: [], cleared: true };
  eq(LJ.isOpen(second.id, p), true, "clearing the first opens the second");
  eq(LJ.reached(p), 1, "one city behind you");
  eq(LJ.reached({}), 0, "none at the start");
  /* The gate must not be reachable by doing nothing. */
  eq(LJ.needed(first) > 0, true, "clearing a city needs at least one item");
  eq(LJ.needed(first), Math.ceil(first.items.length * 0.7), "seven in ten clears a city");
}

/* ── every item, pinned ────────────────────────────────────────────────────────────── */

/* city -> text -> "syllables|stressed".
 *
 * How these are produced matters, so it is worth being exact. Each line is read against the
 * stress rule by hand before it is frozen: the dump of a new leg is checked word by word,
 * and anything that disagrees with the rule is a bug in the macrons or in the engine and is
 * fixed before the pin is written. Leg I's and Leg II's were then typed out; Leg III's were
 * transcribed from the reviewed dump, which removes a source of typing errors but not the
 * need for the review.
 *
 * So this table is not independent of the engine, and it cannot catch an error that slipped
 * past the reading. What it does catch, and what it is for, is drift: a macron lost in an
 * edit, a change to phon.js that moves a stress, an item quietly reworded. That has already
 * paid for itself twice — the eu/ei diphthong bug and the muta cum liquida cases. */
const PINS = {
  roma: {
    "aqua": "a-qua|a", "amat": "a-mat|a", "canis": "ca-nis|ca", "mare": "ma-re|ma",
    "bene": "be-ne|be", "tenet": "te-net|te", "genus": "ge-nus|ge", "ego": "e-go|e",
    "liber": "li-ber|li", "timet": "ti-met|ti", "piscis": "pis-cis|pis", "nisi": "ni-si|ni",
    "bonus": "bo-nus|bo", "novus": "no-vus|no", "rogat": "ro-gat|ro", "modus": "mo-dus|mo",
    "lupus": "lu-pus|lu", "humus": "hu-mus|hu", "puer": "pu-er|pu", "super": "su-per|su",
  },
  ostia: {
    "malus": "ma-lus|ma", "mālus": "mā-lus|mā",
    "liber": "li-ber|li", "līber": "lī-ber|lī",
    "levis": "le-vis|le", "lēvis": "lē-vis|lē",
    "os": "os|os", "ōs": "ōs|ōs",
    "venit": "ve-nit|ve", "vēnit": "vē-nit|vē",
    "fugit": "fu-git|fu", "fūgit": "fū-git|fū",
    "latus": "la-tus|la", "lātus": "lā-tus|lā",
    "solum": "so-lum|so", "sōlum": "sō-lum|sō",
    "rosa": "ro-sa|ro", "rosā": "ro-sā|ro",
    "puella": "pu-el-la|el", "puellā": "pu-el-lā|el",
  },
  tibur: {
    "aequus": "ae-quus|ae", "equus": "e-quus|e", "caelum": "cae-lum|cae",
    "Caesar": "Cae-sar|Cae", "saepe": "sae-pe|sae", "quaerit": "quae-rit|quae",
    "praeda": "prae-da|prae", "aestās": "aes-tās|aes", "aurum": "au-rum|au",
    "audit": "au-dit|au", "causa": "cau-sa|cau", "nauta": "nau-ta|nau",
    "pauper": "pau-per|pau", "laus": "laus|laus", "poena": "poe-na|poe",
    "foedus": "foe-dus|foe", "coepit": "coe-pit|coe", "proelium": "proe-li-um|proe",
    "Eurōpa": "Eu-rō-pa|rō", "heu": "heu|heu",
  },
  aricia: {
    "R\u014Dma": "R\u014D-ma|R\u014D", "am\u014D": "a-m\u014D|a", "d\u012Bc\u014D": "d\u012B-c\u014D|d\u012B", "scr\u012Bb\u014D": "scr\u012B-b\u014D|scr\u012B",
    "pater": "pa-ter|pa", "m\u0101ter": "m\u0101-ter|m\u0101", "fr\u0101ter": "fr\u0101-ter|fr\u0101", "soror": "so-ror|so",
    "deus": "de-us|de", "terra": "ter-ra|ter", "ventus": "ven-tus|ven", "ignis": "ig-nis|ig",
    "n\u014Dmen": "n\u014D-men|n\u014D", "corpus": "cor-pus|cor", "tempus": "tem-pus|tem",
    "virt\u016Bs": "vir-t\u016Bs|vir", "sal\u016Bs": "sa-l\u016Bs|sa", "amor": "a-mor|a", "labor": "la-bor|la",
    "aud\u012Bs": "au-d\u012Bs|au",
  },
  anxur: {
    "am\u012Bcus": "a-m\u012B-cus|m\u012B", "am\u0101re": "a-m\u0101-re|m\u0101", "voc\u0101re": "vo-c\u0101-re|c\u0101",
    "laud\u0101re": "lau-d\u0101-re|d\u0101", "vid\u0113re": "vi-d\u0113-re|d\u0113", "hab\u0113re": "ha-b\u0113-re|b\u0113",
    "mon\u0113re": "mo-n\u0113-re|n\u0113", "doc\u0113re": "do-c\u0113-re|c\u0113", "aud\u012Bre": "au-d\u012B-re|d\u012B",
    "sent\u012Bre": "sen-t\u012B-re|t\u012B", "nat\u016Bra": "na-t\u016B-ra|t\u016B", "fort\u016Bna": "for-t\u016B-na|t\u016B",
    "reg\u012Bna": "re-g\u012B-na|g\u012B", "sen\u0101tus": "se-n\u0101-tus|n\u0101", "R\u014Dm\u0101nus": "R\u014D-m\u0101-nus|m\u0101",
    "d\u012Bv\u012Bnus": "d\u012B-v\u012B-nus|v\u012B", "mar\u012Btus": "ma-r\u012B-tus|r\u012B", "be\u0101tus": "be-\u0101-tus|\u0101",
    "\u014Dr\u0101tor": "\u014D-r\u0101-tor|r\u0101", "imper\u0101tor": "im-pe-r\u0101-tor|r\u0101",
  },
  capua: {
    "magister": "ma-gis-ter|gis", "sagitta": "sa-git-ta|git", "ancilla": "an-cil-la|cil",
    "columna": "co-lum-na|lum", "taberna": "ta-ber-na|ber", "lucerna": "lu-cer-na|cer",
    "caterva": "ca-ter-va|ter", "Minerva": "Mi-ner-va|ner", "fenestra": "fe-nes-tra|nes",
    "sepulcrum": "se-pul-crum|pul", "argentum": "ar-gen-tum|gen", "adventus": "ad-ven-tus|ven",
    "contentus": "con-ten-tus|ten", "perfectus": "per-fec-tus|fec", "superbus": "su-per-bus|per",
    "modestus": "mo-des-tus|des", "honestus": "ho-nes-tus|nes", "venustus": "ve-nus-tus|nus",
    "triumphus": "tri-um-phus|um", "experimentum": "ex-pe-ri-men-tum|men",
  },
  beneventum: {
    "domina": "do-mi-na|do", "dominus": "do-mi-nus|do", "f\u0113mina": "f\u0113-mi-na|f\u0113",
    "animus": "a-ni-mus|a", "\u012Bnsula": "\u012Bn-su-la|\u012Bn", "f\u012Blia": "f\u012B-li-a|f\u012B",
    "gl\u014Dria": "gl\u014D-ri-a|gl\u014D", "memoria": "me-mo-ri-a|mo", "vict\u014Dria": "vic-t\u014D-ri-a|t\u014D",
    "imperium": "im-pe-ri-um|pe", "per\u012Bculum": "pe-r\u012B-cu-lum|r\u012B",
    "discipulus": "dis-ci-pu-lus|ci", "agricola": "a-gri-co-la|gri", "integer": "in-te-ger|in",
    "celeber": "ce-le-ber|ce", "patria": "pa-tri-a|pa", "lacrima": "la-cri-ma|la",
    "cerebrum": "ce-re-brum|ce", "volucris": "vo-lu-cris|vo", "tenebrae": "te-ne-brae|te",
  },
  brundisium: {
    "Cicer\u014D": "Ci-ce-r\u014D|Ci",
    "centum": "cen-tum|cen",
    "c\u0113na": "c\u0113-na|c\u0113",
    "c\u012Bvis": "c\u012B-vis|c\u012B",
    "circus": "cir-cus|cir",
    "decem": "de-cem|de",
    "medicus": "me-di-cus|me",
    "g\u0113ns": "g\u0113ns|g\u0113ns",
    "regit": "re-git|re",
    "agit": "a-git|a",
    "magis": "ma-gis|ma",
    "gelidus": "ge-li-dus|ge",
    "quis": "quis|quis",
    "quattuor": "quat-tu-or|quat",
    "qu\u012Bnque": "qu\u012Bn-que|qu\u012Bn",
    "relinquit": "re-lin-quit|lin",
    "ant\u012Bquus": "an-t\u012B-quus|t\u012B",
    "lingua": "lin-gua|lin",
    "sanguis": "san-guis|san",
    "languidus": "lan-gui-dus|lan",
  },
  dyrrachium: {
    "v\u012Bta": "v\u012B-ta|v\u012B",
    "v\u012Bvit": "v\u012B-vit|v\u012B",
    "v\u014Dx": "v\u014Dx|v\u014Dx",
    "vincit": "vin-cit|vin",
    "servus": "ser-vus|ser",
    "v\u012Bnum": "v\u012B-num|v\u012B",
    "vir": "vir|vir",
    "volvit": "vol-vit|vol",
    "iam": "iam|iam",
    "iubet": "iu-bet|iu",
    "i\u016Bdex": "i\u016B-dex|i\u016B",
    "Iuppiter": "Iup-pi-ter|Iup",
    "maior": "ma-ior|ma",
    "cuius": "cu-ius|cu",
    "i\u0101nua": "i\u0101-nu-a|i\u0101",
    "m\u0113nsa": "m\u0113n-sa|m\u0113n",
    "miser": "mi-ser|mi",
    "n\u0101sus": "n\u0101-sus|n\u0101",
    "c\u0101sus": "c\u0101-sus|c\u0101",
    "Asia": "A-si-a|A",
  },
  athenae: {
    "Ath\u0113nae": "A-th\u0113-nae|th\u0113",
    "the\u0101trum": "the-\u0101-trum|\u0101",
    "th\u0113saurus": "th\u0113-sau-rus|sau",
    "thermae": "ther-mae|ther",
    "cithara": "ci-tha-ra|ci",
    "philosophia": "phi-lo-so-phi-a|so",
    "philosophus": "phi-lo-so-phus|lo",
    "Philippus": "Phi-lip-pus|lip",
    "amphora": "am-pho-ra|am",
    "elephantus": "e-le-phan-tus|phan",
    "chorus": "cho-rus|cho",
    "schola": "scho-la|scho",
    "machina": "ma-chi-na|ma",
    "pulcher": "pul-cher|pul",
    "Achill\u0113s": "A-chil-l\u0113s|chil",
    "bracchium": "brac-chi-um|brac",
    "rh\u0113tor": "rh\u0113-tor|rh\u0113",
    "rh\u0113torica": "rh\u0113-to-ri-ca|to",
    "Rhodus": "Rho-dus|Rho",
    "rhythmus": "rhyth-mus|rhyth",
  },
  corinthus: {
    "Corinthus": "Co-rin-thus|rin",
    "Aegyptus": "Ae-gyp-tus|gyp",
    "tyrannus": "ty-ran-nus|ran",
    "lyra": "ly-ra|ly",
    "myrtus": "myr-tus|myr",
    "Olympus": "O-lym-pus|lym",
    "syllaba": "syl-la-ba|syl",
    "hymnus": "hym-nus|hym",
    "physica": "phy-si-ca|phy",
    "z\u014Dna": "z\u014D-na|z\u014D",
    "gaza": "ga-za|ga",
    "Byzantium": "By-zan-ti-um|zan",
    "zephyrus": "ze-phy-rus|ze",
    "dignus": "dig-nus|dig",
    "signum": "sig-num|sig",
    "r\u0113gnum": "r\u0113g-num|r\u0113g",
    "cogn\u014Dscit": "cog-n\u014Ds-cit|n\u014Ds",
    "l\u016Bx": "l\u016Bx|l\u016Bx",
    "maximus": "max-i-mus|max",
    "exemplum": "ex-em-plum|em",
  },
  ephesus: {
    "biblioth\u0113ca": "bi-bli-o-th\u0113-ca|th\u0113",
    "architectus": "ar-chi-tec-tus|tec",
    "amphithe\u0101trum": "am-phi-the-\u0101-trum|\u0101",
    "c\u014Dnsu\u0113t\u016Bd\u014D": "c\u014Dn-su\u0113-t\u016B-d\u014D|t\u016B",
    "calamit\u0101s": "ca-la-mi-t\u0101s|la",
    "d\u012Bligentia": "d\u012B-li-gen-ti-a|gen",
    "immort\u0101lis": "im-mor-t\u0101-lis|t\u0101",
    "necess\u0101rius": "ne-ces-s\u0101-ri-us|s\u0101",
    "auct\u014Drit\u0101s": "auc-t\u014D-ri-t\u0101s|t\u014D",
    "l\u012Bbert\u0101tem": "l\u012B-ber-t\u0101-tem|t\u0101",
    "magnit\u016Bd\u014D": "mag-ni-t\u016B-d\u014D|t\u016B",
    "multit\u016Bd\u014D": "mul-ti-t\u016B-d\u014D|t\u016B",
    "sollicit\u016Bd\u014D": "sol-li-ci-t\u016B-d\u014D|t\u016B",
    "imper\u0101t\u014Dr\u0113s": "im-pe-r\u0101-t\u014D-r\u0113s|t\u014D",
    "adul\u0113scentia": "a-du-l\u0113s-cen-ti-a|cen",
    "opport\u016Bnit\u0101s": "op-por-t\u016B-ni-t\u0101s|t\u016B",
    "discipl\u012Bna": "dis-ci-pl\u012B-na|pl\u012B",
    "experientia": "ex-pe-ri-en-ti-a|en",
    "intellegentia": "in-tel-le-gen-ti-a|gen",
    "benevolentia": "be-ne-vo-len-ti-a|len",
  },
  antiochia: {
    "accipit": "ac-ci-pit|ac",
    "affer\u014D": "af-fe-r\u014D|af",
    "offer\u014D": "of-fe-r\u014D|of",
    "effer\u014D": "ef-fe-r\u014D|ef",
    "differ\u014D": "dif-fe-r\u014D|dif",
    "colligit": "col-li-git|col",
    "corrumpit": "cor-rum-pit|rum",
    "imp\u014Dnit": "im-p\u014D-nit|p\u014D",
    "imperat": "im-pe-rat|im",
    "c\u014Dnficit": "c\u014Dn-fi-cit|c\u014Dn",
    "c\u014Dnsistit": "c\u014Dn-sis-tit|sis",
    "attingit": "at-tin-git|tin",
    "appellat": "ap-pel-lat|pel",
    "succ\u0113dit": "suc-c\u0113-dit|c\u0113",
    "suscipit": "sus-ci-pit|sus",
    "d\u0113scendit": "d\u0113s-cen-dit|cen",
    "interficit": "in-ter-fi-cit|ter",
    "reficit": "re-fi-cit|re",
    "perficit": "per-fi-cit|per",
    "\u0113greditur": "\u0113-gre-di-tur|gre",
  },
  alexandria: {
    "arma=que": "ar-ma-que|ma",
    "R\u014Dma=que": "R\u014D-ma-que|ma",
    "terra=que": "ter-ra-que|ra",
    "aqua=que": "a-qua-que|qua",
    "dea=que": "de-a-que|a",
    "f\u012Blia=que": "f\u012B-li-a-que|a",
    "virum=que": "vi-rum-que|rum",
    "populus=que": "po-pu-lus-que|lus",
    "sen\u0101tus=que": "se-n\u0101-tus-que|tus",
    "bona=que": "bo-na-que|na",
    "t\u016B=ne": "t\u016B-ne|t\u016B",
    "vid\u0113s=ne": "vi-d\u0113s-ne|d\u0113s",
    "potes=ne": "po-tes-ne|tes",
    "aud\u012Bs=ne": "au-d\u012Bs-ne|d\u012Bs",
    "quoque": "quo-que|quo",
    "neque": "ne-que|ne",
    "atque": "at-que|at",
    "itaque": "i-ta-que|i",
    "d\u0113nique": "d\u0113-ni-que|d\u0113",
    "undique": "un-di-que|un",
  },
  cyrene: {
    "bellum": "bel-lum|bel",
    "flamma": "flam-ma|flam",
    "gemma": "gem-ma|gem",
    "summus": "sum-mus|sum",
    "puppis": "pup-pis|pup",
    "currit": "cur-rit|cur",
    "ossa": "os-sa|os",
    "nummus": "num-mus|num",
    "villa": "vil-la|vil",
    "cella": "cel-la|cel",
    "mollis": "mol-lis|mol",
    "ferrum": "fer-rum|fer",
    "gutta": "gut-ta|gut",
    "vacca": "vac-ca|vac",
    "collum": "col-lum|col",
    "littera": "lit-te-ra|lit",
    "callidus": "cal-li-dus|cal",
    "committit": "com-mit-tit|mit",
    "puella": "pu-el-la|el",
    "aquila": "a-qui-la|a",
  },
  carthago: {
    "bonus vir": "bo-nus vir|bo vir",
    "magnus r\u0113x": "mag-nus r\u0113x|mag r\u0113x",
    "pr\u012Bma l\u016Bx": "pr\u012B-ma l\u016Bx|pr\u012B l\u016Bx",
    "nox longa": "nox lon-ga|nox lon",
    "ars longa": "ars lon-ga|ars lon",
    "v\u012Bta brevis": "v\u012B-ta bre-vis|v\u012B bre",
    "pater meus": "pa-ter me-us|pa me",
    "f\u012Blia mea": "f\u012B-li-a me-a|f\u012B me",
    "magna terra": "mag-na ter-ra|mag ter",
    "longa via": "lon-ga vi-a|lon vi",
    "bellum longum": "bel-lum lon-gum|bel lon",
    "domina nostra": "do-mi-na nos-tra|do nos",
    "in for\u014D": "in fo-r\u014D|in fo",
    "ad urbem": "ad ur-bem|ad ur",
    "per viam": "per vi-am|per vi",
    "post bellum": "post bel-lum|post bel",
    "ante port\u0101s": "an-te por-t\u0101s|an por",
    "sub arbore": "sub ar-bo-re|sub ar",
    "sine tim\u014Dre": "si-ne ti-m\u014D-re|si m\u014D",
    "magna cum laude": "mag-na cum lau-de|mag cum lau",
  },
  madauros: {
    "multum_ille": "mul-til-le|til",
    "atque_ego": "at-que-go|at",
    "monstrum_horrendum": "mons-tror-ren-dum|ren",
    "magna_est": "mag-nest|mag",
    "v\u012Bta_est": "v\u012B-test|v\u012B",
    "causa_erat": "cau-se-rat|cau",
    "R\u014Dma_ant\u012Bqua": "R\u014D-man-t\u012B-qua|t\u012B",
    "forum_est": "fo-rest|fo",
    "templum_altum": "tem-plal-tum|plal",
    "bellum_est": "bel-lest|bel",
    "s\u014Dla_erat": "s\u014D-le-rat|s\u014D",
    "d\u012Bcere_aude\u014D": "d\u012B-ce-rau-de-\u014D|rau",
    "t\u0113_am\u014D": "ta-m\u014D|ta",
    "quae_est": "quest|quest",
    "ille_hom\u014D": "il-lo-m\u014D|il",
    "aqua_alta": "a-qual-ta|qual",
    "bona_h\u014Dra": "bo-n\u014D-ra|n\u014D",
    "ante_ocul\u014Ds": "an-to-cu-l\u014Ds|to",
    "saepe_aud\u012Bv\u012B": "sae-pau-d\u012B-v\u012B|d\u012B",
    "n\u016Blla_est": "n\u016Bl-lest|n\u016Bl",
  },
  gades: {
    "v\u0113n\u012B v\u012Bd\u012B v\u012Bc\u012B": "v\u0113-n\u012B v\u012B-d\u012B v\u012B-c\u012B|v\u0113 v\u012B v\u012B",
    "carpe diem": "car-pe di-em|car di",
    "dum sp\u012Br\u014D sp\u0113r\u014D": "dum sp\u012B-r\u014D sp\u0113-r\u014D|dum sp\u012B sp\u0113",
    "fest\u012Bn\u0101 lent\u0113": "fes-t\u012B-n\u0101 len-t\u0113|t\u012B len",
    "tempus fugit": "tem-pus fu-git|tem fu",
    "ad astra per aspera": "ad as-tra per as-pe-ra|ad as per as",
    "s\u012B v\u012Bs p\u0101cem par\u0101 bellum": "s\u012B v\u012Bs p\u0101-cem pa-r\u0101 bel-lum|s\u012B v\u012Bs p\u0101 pa bel",
    "n\u014Dn omnia possumus omn\u0113s": "n\u014Dn om-ni-a pos-su-mus om-n\u0113s|n\u014Dn om pos om",
    "gutta cavat lapidem": "gut-ta ca-vat la-pi-dem|gut ca la",
    "labor omnia vincit": "la-bor om-ni-a vin-cit|la om vin",
    "v\u012Bta brevis ars longa": "v\u012B-ta bre-vis ars lon-ga|v\u012B bre ars lon",
    "n\u014Dn d\u016Bcor d\u016Bc\u014D": "n\u014Dn d\u016B-cor d\u016B-c\u014D|n\u014Dn d\u016B d\u016B",
    "audent\u0113s fort\u016Bna iuvat": "au-den-t\u0113s for-t\u016B-na iu-vat|den t\u016B iu",
    "in v\u012Bn\u014D v\u0113rit\u0101s": "in v\u012B-n\u014D v\u0113-ri-t\u0101s|in v\u012B v\u0113",
    "alea iacta_est": "a-le-a iac-test|a iac",
    "c\u014Dgit\u014D_erg\u014D sum": "c\u014D-gi-ter-g\u014D sum|ter sum",
    "err\u0101re_h\u016Bm\u0101num_est": "er-r\u0101-r\u016B-m\u0101-nest|m\u0101",
    "n\u014Dsce t\u0113_ipsum": "n\u014Ds-ce tip-sum|n\u014Ds tip",
    "panem_et circ\u0113ns\u0113s": "pa-net cir-c\u0113n-s\u0113s|pa c\u0113n",
    "dulce_et dec\u014Drum_est": "dul-cet de-c\u014D-rest|dul c\u014D",
  },
  corduba: {
    "d\u012Bsce gaud\u0113re": "d\u012Bs-ce gau-d\u0113-re|d\u012Bs d\u0113",
    "v\u012Bvere m\u012Blit\u0101re_est": "v\u012B-ve-re m\u012B-li-t\u0101-rest|v\u012B t\u0101",
    "homin\u0113s dum docent discunt": "ho-mi-n\u0113s dum do-cent dis-cunt|ho dum do dis",
    "dum differtur v\u012Bta tr\u0101nscurrit": "dum dif-fer-tur v\u012B-ta tr\u0101ns-cur-rit|dum fer v\u012B cur",
    "\u014Dtium sine litter\u012Bs mors est": "\u014D-ti-um si-ne lit-te-r\u012Bs mors est|\u014D si lit mors est",
    "n\u014Dn v\u012Btae sed scholae discimus": "n\u014Dn v\u012B-tae sed scho-lae dis-ci-mus|n\u014Dn v\u012B sed scho dis",
    "t\u014Dta v\u012Bta discendum_est mor\u012B": "t\u014D-ta v\u012B-ta dis-cen-dest mo-r\u012B|t\u014D v\u012B cen mo",
    "n\u0113m\u014D l\u012Bber est qu\u012B corpor\u012B servit": "n\u0113-m\u014D l\u012B-ber est qu\u012B cor-po-r\u012B ser-vit|n\u0113 l\u012B est qu\u012B cor ser",
    "longum_iter est per praecepta": "lon-gi-ter est per prae-cep-ta|lon est per cep",
    "breve_et effic\u0101x per exempla": "bre-vet ef-fi-c\u0101x per ex-em-pla|bre ef per em",
    "omnia_ali\u0113na sunt": "om-ni-a-li-\u0113-na sunt|\u0113 sunt",
    "tempus tantum nostrum_est": "tem-pus tan-tum nos-trest|tem tan nos",
    "n\u014Dn est ad astra mollis \u0113 terr\u012Bs via": "n\u014Dn est ad as-tra mol-lis \u0113 ter-r\u012Bs vi-a|n\u014Dn est ad as mol \u0113 ter vi",
    "magna_est v\u0113rit\u0101s": "mag-nest v\u0113-ri-t\u0101s|mag v\u0113",
    "d\u012Bvide_et imper\u0101": "d\u012B-vi-det im-pe-r\u0101|d\u012B im",
    "aquila n\u014Dn capit musc\u0101s": "a-qui-la n\u014Dn ca-pit mus-c\u0101s|a n\u014Dn ca mus",
    "verba volant scr\u012Bpta manent": "ver-ba vo-lant scr\u012Bp-ta ma-nent|ver vo scr\u012Bp ma",
    "pr\u012Bmum n\u014Dn noc\u0113re": "pr\u012B-mum n\u014Dn no-c\u0113-re|pr\u012B n\u014Dn c\u0113",
    "n\u0101t\u016Bram_expell\u0101s furc\u0101 tamen \u016Bsque recurret": "n\u0101-t\u016B-rex-pel-l\u0101s fur-c\u0101 ta-men \u016Bs-que re-cur-ret|pel fur ta \u016Bs cur",
    "omnia m\u016Btantur n\u014Ds et m\u016Bt\u0101mur": "om-ni-a m\u016B-tan-tur n\u014Ds et m\u016B-t\u0101-mur|om tan n\u014Ds et t\u0101",
  },
  verona: {
    "v\u012Bv\u0101mus mea Lesbia_atque_am\u0113mus": "v\u012B-v\u0101-mus me-a Les-bi-at-qua-m\u0113-mus|v\u0101 me m\u0113",
    "s\u014Dl\u0113s occidere_et red\u012Bre possunt": "s\u014D-l\u0113s oc-ci-de-ret re-d\u012B-re pos-sunt|s\u014D ci d\u012B pos",
    "n\u014Db\u012Bs cum semel occidit brevis l\u016Bx": "n\u014D-b\u012Bs cum se-mel oc-ci-dit bre-vis l\u016Bx|n\u014D cum se oc bre l\u016Bx",
    "nox est perpetua_\u016Bna dormienda": "nox est per-pe-tu-\u016B-na dor-mi-en-da|nox est \u016B en",
    "d\u0101 m\u012B b\u0101sia m\u012Blle deinde centum": "d\u0101 m\u012B b\u0101-si-a m\u012Bl-le dein-de cen-tum|d\u0101 m\u012B b\u0101 m\u012Bl dein cen",
    "dein m\u012Blle_altera dein secunda centum": "dein m\u012Bl-lal-te-ra dein se-cun-da cen-tum|dein lal dein cun cen",
    "r\u016Bm\u014Dr\u0113s=que senum sev\u0113ri\u014Drum": "r\u016B-m\u014D-r\u0113s-que se-num se-v\u0113-ri-\u014D-rum|r\u0113s se \u014D",
    "\u014Dd\u012B_et am\u014D": "\u014D-det a-m\u014D|\u014D a",
    "pl\u016Bs qu\u0101m s\u0113_atque su\u014Ds am\u0101vit omn\u0113s": "pl\u016Bs qu\u0101m sat-que su-\u014Ds a-m\u0101-vit om-n\u0113s|pl\u016Bs qu\u0101m sat su m\u0101 om",
    "passer d\u0113liciae meae puellae": "pas-ser d\u0113-li-ci-ae me-ae pu-el-lae|pas li me el",
    "l\u016Bgete_\u014D Vener\u0113s Cup\u012Bdin\u0113sque": "l\u016B-ge-t\u014D Ve-ne-r\u0113s Cu-p\u012B-di-n\u0113s-que|l\u016B Ve n\u0113s",
    "qu\u0101re_id faciam fortasse requ\u012Bris": "qu\u0101-rid fa-ci-am for-tas-se re-qu\u012B-ris|qu\u0101 fa tas qu\u012B",
    "omn\u0113s \u016Bnius aestim\u0113mus assis": "om-n\u0113s \u016B-ni-us aes-ti-m\u0113-mus as-sis|om \u016B m\u0113 as",
    "v\u012Bv\u0101mus atque_am\u0113mus": "v\u012B-v\u0101-mus at-qua-m\u0113-mus|v\u0101 m\u0113",
    "mea puella": "me-a pu-el-la|me el",
    "mille_et altera mille": "mil-let al-te-ra mil-le|mil al mil",
    "brevis l\u016Bx": "bre-vis l\u016Bx|bre l\u016Bx",
    "nox perpetua": "nox per-pe-tu-a|nox pe",
    "\u014Dd\u012B_atque_am\u014D": "\u014D-dat-qua-m\u014D|dat",
    "s\u014Dl\u0113s red\u012Bre possunt": "s\u014D-l\u0113s re-d\u012B-re pos-sunt|s\u014D d\u012B pos",
  },
  mantua: {
    "\u014Dmnia": "\u014Dm-ni-a|\u014Dm",
    "c\u0101rmina": "c\u0101r-mi-na|c\u0101r",
    "l\u012Btora": "l\u012B-to-ra|l\u012B",
    "t\u0113mpora": "t\u0113m-po-ra|t\u0113m",
    "virt\u016Bs": "vir-t\u016Bs|vir",
    "R\u014Dm\u0101": "R\u014D-m\u0101|R\u014D",
    "mont\u0113s": "mon-t\u0113s|mon",
    "c\u0101str\u012Bs": "c\u0101s-tr\u012Bs|c\u0101s",
    "arma virumque can\u014D Tr\u014Diae qu\u012B pr\u012Bmus ab \u014Dr\u012Bs": "ar-ma vi-rum-que ca-n\u014D Tr\u014D-iae qu\u012B pr\u012B-mus ab \u014D-r\u012Bs|ar rum ca Tr\u014D qu\u012B pr\u012B ab \u014D",
    "T\u012Btyre t\u016B patulae recub\u0101ns sub tegmine f\u0101g\u012B": "T\u012B-ty-re t\u016B pa-tu-lae re-cu-b\u0101ns sub teg-mi-ne f\u0101-g\u012B|T\u012B t\u016B pa re sub teg f\u0101",
    "tantae m\u014Dlis erat R\u014Dm\u0101nam condere gentem": "tan-tae m\u014D-lis e-rat R\u014D-m\u0101-nam con-de-re gen-tem|tan m\u014D e m\u0101 con gen",
    "omnia vincit Amor et n\u014Ds c\u0113d\u0101mus Am\u014Dr\u012B": "om-ni-a vin-cit A-mor et n\u014Ds c\u0113-d\u0101-mus A-m\u014D-r\u012B|om vin A et n\u014Ds d\u0101 m\u014D",
    "sunt lacrimae r\u0113rum_et mentem mort\u0101lia tangunt": "sunt la-cri-mae r\u0113-ret men-tem mor-t\u0101-li-a tan-gunt|sunt la r\u0113 men t\u0101 tan",
    "flectere s\u012B neque\u014D super\u014Ds Acheronta mov\u0113b\u014D": "flec-te-re s\u012B ne-que-\u014D su-pe-r\u014Ds A-che-ron-ta mo-v\u0113-b\u014D|flec s\u012B ne su ron v\u0113",
    "f\u0113l\u012Bx qu\u012B potuit r\u0113rum cogn\u014Dscere caus\u0101s": "f\u0113-l\u012Bx qu\u012B po-tu-it r\u0113-rum cog-n\u014Ds-ce-re cau-s\u0101s|f\u0113 qu\u012B po r\u0113 n\u014Ds cau",
    "forsan et haec \u014Dlim meminisse iuv\u0101bit": "for-san et haec \u014D-lim me-mi-nis-se iu-v\u0101-bit|for et haec \u014D nis v\u0101",
    "t\u016B n\u0113 c\u0113de mal\u012Bs sed contr\u0101_audentior \u012Bt\u014D": "t\u016B n\u0113 c\u0113-de ma-l\u012Bs sed con-trau-den-ti-or \u012B-t\u014D|t\u016B n\u0113 c\u0113 ma sed den \u012B",
    "\u012Bnfandum r\u0113g\u012Bna iub\u0113s renov\u0101re dol\u014Drem": "\u012Bn-fan-dum r\u0113-g\u012B-na iu-b\u0113s re-no-v\u0101-re do-l\u014D-rem|fan g\u012B iu v\u0101 l\u014D",
    "quidquid id est time\u014D Dana\u014Ds et d\u014Dna ferent\u0113s": "quid-quid id est ti-me-\u014D Da-na-\u014Ds et d\u014D-na fe-ren-t\u0113s|quid id est ti Da et d\u014D ren",
    "\u014D fort\u016Bn\u0101t\u014Ds nimium sua s\u012B bona n\u014Drint": "\u014D for-t\u016B-n\u0101-t\u014Ds ni-mi-um su-a s\u012B bo-na n\u014D-rint|\u014D n\u0101 ni su s\u012B bo n\u014D",
  },
  arpinum: {
    "qu\u014D_\u016Bsque tandem_ab\u016Bt\u0113re Catil\u012Bna patienti\u0101 nostr\u0101": "qu\u016Bs-que tan-da-b\u016B-t\u0113-re Ca-ti-l\u012B-na pa-ti-en-ti-\u0101 nos-tr\u0101|qu\u016Bs t\u0113 l\u012B en nos",
    "\u014D tempora_\u014D m\u014Dr\u0113s": "\u014D tem-po-r\u014D m\u014D-r\u0113s|\u014D tem m\u014D",
    "c\u012Bvis R\u014Dm\u0101nus sum": "c\u012B-vis R\u014D-m\u0101-nus sum|c\u012B m\u0101 sum",
    "c\u0113dant arma togae": "c\u0113-dant ar-ma to-gae|c\u0113 ar to",
    "summum i\u016Bs summa_ini\u016Bria": "sum-mum i\u016Bs sum-mi-ni-\u016B-ri-a|sum i\u016Bs \u016B",
    "silent enim l\u0113g\u0113s inter arma": "si-lent e-nim l\u0113-g\u0113s in-ter ar-ma|si e l\u0113 in ar",
    "salv\u012Bs l\u0113gibus": "sal-v\u012Bs l\u0113-gi-bus|sal l\u0113",
    "historia magistra v\u012Btae": "his-to-ri-a ma-gis-tra v\u012B-tae|to gis v\u012B",
    "n\u014Dn n\u014Db\u012Bs s\u014Dlum n\u0101t\u012B sumus": "n\u014Dn n\u014D-b\u012Bs s\u014D-lum n\u0101-t\u012B su-mus|n\u014Dn n\u014D s\u014D n\u0101 su",
    "patria_est commisc\u0113nda": "pa-tri-est com-mis-c\u0113n-da|pa c\u0113n",
    "qu\u012B sentit amat": "qu\u012B sen-tit a-mat|qu\u012B sen a",
    "esse quam vid\u0113r\u012B": "es-se quam vi-d\u0113-r\u012B|es quam d\u0113",
    "v\u012Bvere_est c\u014Dgit\u0101re": "v\u012B-ve-rest c\u014D-gi-t\u0101-re|v\u012B t\u0101",
    "nesc\u012Bre_autem quid antequam n\u0101tus s\u012Bs acciderit": "nes-c\u012B-rau-tem quid an-te-quam n\u0101-tus s\u012Bs ac-ci-de-rit|rau quid an n\u0101 s\u012Bs ci",
    "id est semper esse puerum": "id est sem-per es-se pu-e-rum|id est sem es pu",
    "\u014Drati\u014D n\u0113 longior fiat": "\u014D-ra-ti-\u014D n\u0113 lon-gi-or fi-at|ra n\u0113 lon fi",
    "cum dign\u012Bt\u0101te_\u014Dtium": "cum dig-n\u012B-t\u0101-t\u014D-ti-um|cum t\u014D",
    "s\u012B v\u012Bs m\u0113 fl\u0113re dolendum_est": "s\u012B v\u012Bs m\u0113 fl\u0113-re do-len-dest|s\u012B v\u012Bs m\u0113 fl\u0113 len",
    "n\u016Bllum magnum ingenium sine mixt\u016Br\u0101 d\u0113mentiae": "n\u016Bl-lum mag-num in-ge-ni-um si-ne mix-t\u016B-r\u0101 d\u0113-men-ti-ae|n\u016Bl mag ge si t\u016B men",
    "ipse s\u0113 nesciat": "ip-se s\u0113 nes-ci-at|ip s\u0113 nes",
  },
  "roma-reditus": {
    "m\u0101lus": "m\u0101-lus|m\u0101",
    "aequus": "ae-quus|ae",
    "tenebrae": "te-ne-brae|te",
    "magister": "ma-gis-ter|gis",
    "fort\u016Bna": "for-t\u016B-na|t\u016B",
    "Cicer\u014D": "Ci-ce-r\u014D|Ci",
    "c\u012Bvis": "c\u012B-vis|c\u012B",
    "philosophus": "phi-lo-so-phus|lo",
    "Aegyptus": "Ae-gyp-tus|gyp",
    "biblioth\u0113ca": "bi-bli-o-th\u0113-ca|th\u0113",
    "accipit": "ac-ci-pit|ac",
    "arma=que": "ar-ma-que|ma",
    "puella": "pu-el-la|el",
    "aquila": "a-qui-la|a",
    "magna cum laude": "mag-na cum lau-de|mag cum lau",
    "multum_ille": "mul-til-le|til",
    "v\u0113n\u012B v\u012Bd\u012B v\u012Bc\u012B": "v\u0113-n\u012B v\u012B-d\u012B v\u012B-c\u012B|v\u0113 v\u012B v\u012B",
    "d\u012Bsce gaud\u0113re": "d\u012Bs-ce gau-d\u0113-re|d\u012Bs d\u0113",
    "\u014Dd\u012B_et am\u014D": "\u014D-det a-m\u014D|\u014D a",
    "arma virumque can\u014D": "ar-ma vi-rum-que ca-n\u014D|ar rum ca",
  },
  praeneste: {
    "aqua": "a-qua|a", "mare": "ma-re|ma", "castra": "cas-tra|cas", "patrem": "pa-trem|pa",
    "templum": "tem-plum|tem", "annus": "an-nus|an", "ille": "il-le|il", "mittit": "mit-tit|mit",
    "stella": "stel-la|stel", "rēx": "rēx|rēx", "pāx": "pāx|pāx", "urbs": "urbs|urbs",
    "puella": "pu-el-la|el", "magister": "ma-gis-ter|gis", "fīlius": "fī-li-us|fī",
    "omnia": "om-ni-a|om", "audiō": "au-di-ō|au", "puerī": "pu-e-rī|pu",
    "tenebrae": "te-ne-brae|te", "cōnsilium": "cōn-si-li-um|si",
  },
};

for (const c of LJ.CITIES) {
  const pins = PINS[c.id];
  checks++;
  if (!pins) { fails.push(`${c.id}: no pinned pronunciations — add them to tests/journeytest.js`); continue; }

  for (const it of c.items) {
    const words = Phon.sentence(it.text);
    const syl = words.map((w) => w.syllables.map((s) => s.text).join("-")).join(" ");
    const str = words.map((w) => w.syllables[w.stress].text).join(" ");
    eq(`${syl}|${str}`, pins[it.text], `${c.id} / ${it.text}`);

    /* Each item must carry a gloss, or the learner is saying a noise. */
    checks++;
    if (!it.gloss) fails.push(`${c.id} / ${it.text}: no gloss`);
    /* A named contrast must exist in the same city, or the button goes nowhere. */
    if (it.pair) {
      checks++;
      if (!c.items.some((x) => x.text === it.pair)) {
        fails.push(`${c.id} / ${it.text}: pair "${it.pair}" is not in this city`);
      }
    }
  }

  /* Pins for items that no longer exist are stale and would hide a deletion. */
  for (const text of Object.keys(pins)) {
    checks++;
    if (!c.items.some((x) => x.text === text)) fails.push(`${c.id}: pinned "${text}" is no longer an item`);
  }
}

/* ── elision marks ─────────────────────────────────────────────────────────────────── */

/* A "_" claims that the first word loses its ending before the second. If that is not
   legal — the first ends in a consonant, or the second begins with one — nothing is lost
   and the two just get glued together, which divides wrongly and can still produce the
   right total by luck. Exactly that slipped through in "mors_est" and "l\u012Bber_est". */
for (const c of LJ.CITIES) {
  for (const it of c.items) {
    for (const tok of String(it.text).split(/\s+/)) {
      if (tok.indexOf("_") < 0) continue;
      const parts = tok.split("_");
      for (let i = 0; i < parts.length - 1; i++) {
        checks++;
        if (!Phon.elidable(parts[i], parts[i + 1])) {
          fails.push(`${c.id} / ${it.text}: "${parts[i]}_${parts[i + 1]}" cannot elide`);
        }
      }
    }
  }
}

/* ── metre ─────────────────────────────────────────────────────────────────────────── */

/* A line marked `line: true` in a city with a metre has to come out to the right length.
   This is the strongest check in the file: a hendecasyllable is eleven syllables and a
   hexameter is twelve to seventeen, and the count only lands there if the macrons are
   right AND every elision has been marked. It caught five bad lines on the first run. */
const METRE = { hendecasyllable: [11, 11], hexameter: [12, 17], pentameter: [12, 14] };
for (const c of LJ.CITIES) {
  if (!c.metre || !METRE[c.metre]) continue;
  const [lo, hi] = METRE[c.metre];
  for (const it of c.items) {
    if (!it.line) continue;
    checks++;
    const n = Phon.rhythm(it.text).count;
    if (n < lo || n > hi) {
      fails.push(`${c.id} / ${it.text}: ${n} syllables, but a ${c.metre} needs ` +
        (lo === hi ? `${lo}` : `${lo}\u2013${hi}`));
    }
  }
}

/* A verse city with no lines at all would pass the check above vacuously. */
for (const c of LJ.CITIES) {
  if (!c.metre || c.metre === "prose") continue;
  checks++;
  if (!c.items.some((i) => i.line)) fails.push(`${c.id}: a ${c.metre} city with no lines marked`);
}

/* A minimal pair whose two halves cannot be told apart by the rhythm grader must sit in a
   lesson that says so, rather than in one that claims to mark it. */
for (const c of LJ.CITIES) {
  for (const it of c.items) {
    if (!it.pair) continue;
    const a = Phon.rhythm(it.text), b = Phon.rhythm(it.pair);
    const same = a.count === b.count &&
      a.syllables.findIndex((s) => s.stressed) === b.syllables.findIndex((s) => s.stressed);
    if (same) {
      checks++;
      if (c.graded === "rhythm") {
        fails.push(`${c.id} / ${it.text}: pair is rhythmically identical, so a "rhythm" lesson cannot mark it`);
      }
    }
  }
}

console.log(`${checks} checks`);
if (fails.length) {
  console.log(`${fails.length} failure(s):`);
  for (const f of fails) console.log("  FAIL: " + f);
  process.exit(1);
}
console.log("All good.");
