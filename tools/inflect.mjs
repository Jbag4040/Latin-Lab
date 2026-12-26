/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Makes the forms of regular words from their dictionary entries, for the puzzles. Every form is
 * then read back by Whitaker's Words, and dropped unless the dictionary finds the same parse
 * under the same headword. Where good Latin has two endings (-e or -i, -um or -ium, -ris or
 * -re), neither is offered, because a puzzle needs one answer. */
import { en, atomsOf } from "./lib-latin.mjs";
import { dictionaryForm } from "whitakers-words/node";

const PERSONS = [["1", "S"], ["2", "S"], ["3", "S"], ["1", "P"], ["2", "P"], ["3", "P"]];
const ORD = { 1: "1st", 2: "2nd", 3: "3rd" }, NUM = { S: "singular", P: "plural" }, SHORT = { S: "sg.", P: "pl." };
const CASE = { NOM: "nominative", GEN: "genitive", DAT: "dative", ACC: "accusative", ABL: "ablative" }, G = { M: "masculine", F: "feminine", N: "neuter" };
const T = { PRES: "present", IMPF: "imperfect", FUT: "future", PERF: "perfect", PLUP: "pluperfect", FUTP: "future perfect" };
const M = { IND: "indicative", SUB: "subjunctive" };
/* Verbs whose passive a Roman really used; the dictionary does not say which take an object. */
const TAKES = new Set(`amo laudo voco porto servo libero dono neco puto rogo paro supero curo doceo habeo moneo teneo video deleo iubeo moveo augeo ago capio cognosco colo dico duco fundo gero iacio lego mitto pello peto pono premo quaero rapio rego relinquo scribo solvo tango tollo trado traho vinco frango carpo condo audio punio vincio aperio munio finio accipio appello expello interficio defendo diligo verbero numero celo creo damno muto narro oppugno demonstro spolio temno contemno sperno compono depono impono propono committo dimitto omitto admitto amitto conduco educo reduco deduco occido caedo cingo claudo cogo confero effundo exigo figo fingo flecto iungo laedo misceo opprimo perdo prodo rumpo spargo sterno subicio tego terreo texo torqueo uro verto veto visito iudico levo mando nomino orno probo pulso purgo simulo tempto turbo vexo violo vito`.split(/\s+/));
const IRREGULAR = /^(eo|fio|fero|volo|nolo|malo|sum|possum|edo|do|aio|inquam|odi|memini|coepi|facio|fido|audeo|soleo|gaudeo)$/;
const strange = /^(sitis|turris|febris|puppis|vis|tussis|securis|tiberis|bos|deus|dea|filia|filius|iter|domus|artus|lacus|tribus|quercus|specus|arcus|nemo|iuppiter|fas|nefas|caro|vas|ficus|colus|os|acus|partus|dies|res|locus|genius|canis|iuvenis|senex|vates|panis|mensis|sedes|parens)$/;

function verb(head, dep) {
  const p = head.split(", "), first = p[0], inf = p[1], out = [];
  if (!inf || IRREGULAR.test(first)) return out;
  const put = (w, t, v, m, k) => out.push({ w, atom: `V ${t} ${v} ${m} ${PERSONS[k].join(" ")}`, t, m, v: dep ? "DEP" : v, per: PERSONS[k][0], num: PERSONS[k][1],
    what: `${ORD[PERSONS[k][0]]} person ${NUM[PERSONS[k][1]]}, ${T[t]}${dep ? "" : v === "ACTIVE" ? " active" : " passive"} ${M[m]}`,
    brief: `${ORD[PERSONS[k][0]]} ${SHORT[PERSONS[k][1]]} ${{ PRES: "pres.", IMPF: "impf.", FUT: "fut.", PERF: "perf.", PLUP: "plupf.", FUTP: "fut. perf." }[t]}${dep ? "" : v === "ACTIVE" ? " act." : " pass."} ${m === "IND" ? "indic." : "subj."}` });
  const act = dep ? { ari: "are", eri: "ere", iri: "ire" }[inf.slice(-3)] || (inf.endsWith("i") ? inf.slice(0, -1) + "ere" : null) : inf;
  const full = dep && act && act.length === 3 ? inf.slice(0, -3) + act : act;
  if (!full || !/(are|ere|ire)$/.test(full)) return out;
  const st = full.slice(0, -3), v = full.slice(-3), one = dep ? first.slice(0, -1) : first;
  const conj = v === "are" ? 1 : v === "ire" ? 4 : one === st + "eo" ? 2 : one === st + "io" ? 5 : 3;
  if (conj === 4 && one !== st + "io") return out;
  if (one !== st + { 1: "o", 2: "eo", 3: "o", 4: "io", 5: "io" }[conj]) return out;
  const i = conj >= 4 ? "i" : "";
  const A = ["m", "s", "t", "mus", "tis", "nt"], P = ["r", "ris", "tur", "mur", "mini", "ntur"];
  const row = (stem, ends) => ends.map((e) => stem + e);
  const pres = { 1: row(st, ["o", "as", "at", "amus", "atis", "ant"]), 2: row(st, ["eo", "es", "et", "emus", "etis", "ent"]), 3: row(st, ["o", "is", "it", "imus", "itis", "unt"]), 4: row(st, ["io", "is", "it", "imus", "itis", "iunt"]), 5: row(st, ["io", "is", "it", "imus", "itis", "iunt"]) }[conj];
  const presP = { 1: row(st, ["or", "", "atur", "amur", "amini", "antur"]), 2: row(st, ["eor", "", "etur", "emur", "emini", "entur"]), 3: row(st, ["or", "", "itur", "imur", "imini", "untur"]), 4: row(st, ["ior", "", "itur", "imur", "imini", "iuntur"]), 5: row(st, ["ior", "", "itur", "imur", "imini", "iuntur"]) }[conj];
  const ba = st + { 1: "aba", 2: "eba", 3: "eba", 4: "ieba", 5: "ieba" }[conj], sub = st + { 1: "e", 2: "ea", 3: "a", 4: "ia", 5: "ia" }[conj], imp = full;
  const fut = conj <= 2 ? row(st + (conj === 1 ? "a" : "e"), ["bo", "bis", "bit", "bimus", "bitis", "bunt"]) : row(st + i, ["am", "es", "et", "emus", "etis", "ent"]);
  const futP = conj <= 2 ? row(st + (conj === 1 ? "a" : "e"), ["bor", "", "bitur", "bimur", "bimini", "buntur"]) : row(st + i, ["ar", "", "etur", "emur", "emini", "entur"]);
  const passive = dep || TAKES.has(first);
  if (!dep) {
    pres.forEach((w, k) => k && put(w, "PRES", "ACTIVE", "IND", k)); row(ba, A).forEach((w, k) => put(w, "IMPF", "ACTIVE", "IND", k)); fut.forEach((w, k) => put(w, "FUT", "ACTIVE", "IND", k));
    row(sub, A).forEach((w, k) => put(w, "PRES", "ACTIVE", "SUB", k)); row(imp, A).forEach((w, k) => put(w, "IMPF", "ACTIVE", "SUB", k));
    const pf = (p[2] || "").replace(/i$/, "");
    if (pf && /i$/.test(p[2])) {
      row(pf, ["i", "isti", "it", "imus", "istis", "erunt"]).forEach((w, k) => k && put(w, "PERF", "ACTIVE", "IND", k));
      row(pf + "era", A).forEach((w, k) => put(w, "PLUP", "ACTIVE", "IND", k)); row(pf + "er", ["o", "is", "it", "imus", "itis", "int"]).forEach((w, k) => put(w, "FUTP", "ACTIVE", "IND", k));
      row(pf + "isse", A).forEach((w, k) => put(w, "PLUP", "ACTIVE", "SUB", k)); put(pf + "erim", "PERF", "ACTIVE", "SUB", 0);
      out.push({ w: pf + "isse", atom: "V PERF ACTIVE INF", t: "PERF", m: "INF", v: "ACTIVE", what: "perfect active infinitive", brief: "perf. act. infin." });
    }
  }
  if (passive) {
    const some = (r, t, m) => r.forEach((w, k) => { if (w && k !== 1 && !(k === 0 && t === "PRES" && m === "IND")) put(w, t, "PASSIVE", m, k); });
    some(presP, "PRES", "IND"); some(row(ba, P), "IMPF", "IND"); some(futP, "FUT", "IND"); some(row(sub, P), "PRES", "SUB"); some(row(imp, P), "IMPF", "SUB");
    if (!dep) out.push({ w: conj === 1 || conj === 2 || conj === 4 ? full.slice(0, -1) + "i" : st + "i", atom: "V PRES PASSIVE INF", t: "PRES", m: "INF", v: "PASSIVE", what: "present passive infinitive", brief: "pres. pass. infin." });
  }
  const part = (stem, t, v, name, short, third) => {
    for (const [c, n, g, e] of third ? [["GEN", "S", "M", "is"], ["ACC", "S", "M", "em"], ["DAT", "S", "F", "i"], ["ACC", "P", "F", "es"], ["DAT", "P", "M", "ibus"], ["NOM", "P", "N", "ia"], ["GEN", "P", "M", "ium"]] : ADJ)
      out.push({ w: stem + e, atom: `P ${t} ${v} ${c} ${n} ${g}`, part: name, what: `${name}, ${CASE[c]} ${NUM[n]} ${G[g]}`, brief: `${short} ${CASE[c].slice(0, 3)}. ${SHORT[n]} ${G[g][0]}.` });
  };
  part(st + { 1: "ant", 2: "ent", 3: "ent", 4: "ient", 5: "ient" }[conj], "PRES", "ACTIVE", "present participle", "pres. part.", true);
  const pp = dep ? (p[2] || "").replace(/us sum$/, "") : /us$/.test(p[3] || "") ? p[3].slice(0, -2) : "";
  if (pp && (passive || dep)) part(pp, "PERF", "PASSIVE", "perfect participle", "perf. part.");
  if (pp) part(pp + "ur", "FUT", "ACTIVE", "future participle", "fut. part.");
  if (passive && !dep) part(st + { 1: "and", 2: "end", 3: "end", 4: "iend", 5: "iend" }[conj], "FUT", "PASSIVE", "gerundive", "gerundive");
  out.forEach((x) => { x.conj = conj; x.dep = dep; });
  return out;
}
const ADJ = [["GEN", "S", "M", "i"], ["GEN", "S", "F", "ae"], ["ACC", "S", "M", "um"], ["ACC", "S", "F", "am"], ["ABL", "S", "M", "o"], ["NOM", "P", "M", "i"], ["NOM", "P", "F", "ae"], ["GEN", "P", "M", "orum"], ["GEN", "P", "F", "arum"], ["DAT", "P", "F", "is"], ["ACC", "P", "M", "os"], ["ACC", "P", "F", "as"], ["ACC", "P", "N", "a"]];

function noun(head) {
  const m = head.match(/^([a-z]+), ([a-z]+) \(([mfn])\.\)$/); if (!m || strange.test(m[1])) return [];
  const [, nom, gen, g] = m, out = [], put = (w, c, n) => out.push({ w, atom: `N ${c} ${n}`, c, num: n, what: `${CASE[c]} ${NUM[n]}`, brief: `${CASE[c].slice(0, 3)}. ${SHORT[n]}` });
  const go = (stem, d, set) => { for (const [c, n, e] of set) put(stem + e, c, n); out.forEach((x) => { x.decl = d; x.g = g; }); return out; };
  if (/a$/.test(nom) && /ae$/.test(gen)) return go(gen.slice(0, -2), 1, [["ACC", "S", "am"], ["DAT", "S", "ae"], ["NOM", "P", "ae"], ["GEN", "P", "arum"], ["ACC", "P", "as"], ["DAT", "P", "is"], ["ABL", "P", "is"]]);
  if (/(us|er|um)$/.test(nom) && /i$/.test(gen) && !/ei$/.test(gen)) { const st = gen.slice(0, -1); return go(st, 2, g === "n" ? [["DAT", "S", "o"], ["ABL", "S", "o"], ["NOM", "P", "a"], ["GEN", "P", "orum"], ["ACC", "P", "a"], ["ABL", "P", "is"]] : [["ACC", "S", "um"], ["DAT", "S", "o"], ["ABL", "S", "o"], ["NOM", "P", "i"], ["GEN", "P", "orum"], ["ACC", "P", "os"], ["DAT", "P", "is"]]); }
  if (/us$/.test(nom) && /us$/.test(gen)) return g === "n" ? [] : go(nom.slice(0, -2), 4, [["ACC", "S", "um"], ["DAT", "S", "ui"], ["ABL", "S", "u"], ["GEN", "P", "uum"], ["ABL", "P", "ibus"]]);
  if (/es$/.test(nom) && /ei$/.test(gen)) return go(nom.slice(0, -2), 5, [["ACC", "S", "em"], ["ABL", "S", "e"], ["DAT", "S", "ei"]]);
  if (/is$/.test(gen)) { const odd = g === "n" && /(e|al|ar)$/.test(nom); return go(gen.slice(0, -2), 3, g === "n" ? [["DAT", "S", "i"], ...(odd ? [] : [["NOM", "P", "a"], ["ACC", "P", "a"], ["ABL", "S", "e"]]), ["ABL", "P", "ibus"], ["DAT", "P", "ibus"]] : [["ACC", "S", "em"], ["DAT", "S", "i"], ["NOM", "P", "es"], ["ACC", "P", "es"], ["DAT", "P", "ibus"], ["ABL", "P", "ibus"]]); }
  return [];
}
function adjective(head) {
  const p = head.split(", "), out = [];
  const put = (stem, set, three) => { for (const [c, n, g, e] of set) out.push({ w: stem + e, atom: `A POS ${c} ${n} ${g}`, c, num: n, g: g.toLowerCase(), three, what: `${CASE[c]} ${NUM[n]} ${G[g]}`, brief: `${CASE[c].slice(0, 3)}. ${SHORT[n]} ${G[g][0]}.` }); };
  if (p.length === 3 && /a$/.test(p[1]) && /um$/.test(p[2]) && !/gen/.test(head)) put(p[1].slice(0, -1), ADJ, false);
  else if (p.length === 2 && /is$/.test(p[0]) && /e$/.test(p[1])) put(p[0].slice(0, -2), [["ACC", "S", "M", "em"], ["DAT", "S", "F", "i"], ["NOM", "P", "M", "es"], ["ACC", "P", "F", "es"], ["GEN", "P", "M", "ium"], ["NOM", "P", "N", "ia"], ["ACC", "P", "N", "ia"], ["DAT", "P", "M", "ibus"], ["ABL", "P", "F", "ibus"]], true);
  return out;
}

const headOf = new Map();
/** Does the dictionary read this form with this parse, under this headword? */
function real(w, atom, first) {
  const seen = [...(en.parseWord(w).results || [])];
  const flat = (s) => s.replace(/j/g, "i").replace(/v/g, "u");
  return seen.some((r) => {
    if (!r || !r.de || r.ir.age === "A" || !atomsOf(r.ir.qual).some((a) => a.replace(/^A \S+ /, "A POS ") === atom || a.startsWith(atom + " "))) return false;
    if (!headOf.has(r.entryIndex)) { let l = ""; try { l = String(dictionaryForm(r.de)).trim().split(/[ ,]/)[0]; } catch { /* no headword */ } headOf.set(r.entryIndex, flat(l.toLowerCase())); }
    return headOf.get(r.entryIndex) === flat(first);
  });
}

/** Every safe form of the words in `heads` ("amo, amare, amavi, amatus|V"), checked. */
export function formsOf(heads) {
  const out = [];
  for (const key of heads) {
    const [head, pos] = key.split("|"), first = head.split(/[ ,]/)[0];
    if (!/^[a-z]/.test(head) || first.length < 2) continue;
    const made = pos === "V" ? verb(head, /r$/.test(first)) : pos === "N" ? noun(head) : pos === "ADJ" ? adjective(head) : [];
    for (const x of made) if (/^[a-z]{4,}$/.test(x.w) && x.w !== first) {
      const alt = x.dep || x.v === "DEP" ? x.atom.replace("PASSIVE", "ACTIVE") : null;
      if (real(x.w, x.atom, first) || (alt && real(x.w, alt, first))) out.push({ ...x, head, pos, first });
      else miss[pos] = (miss[pos] || 0) + 1;
    }
  }
  return out;
}
export const miss = {};
