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
    "c\u014Dnsu\u0113t\u016Bd\u014D": "c\u014Dn-su-\u0113-t\u016B-d\u014D|t\u016B",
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
