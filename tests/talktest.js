/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks the conversation data.
 *
 * The thing this has to protect against is a dialogue that cannot be answered: no correct
 * option, or two of them, or a distractor that is accidentally identical to the answer. A
 * learner meeting any of those has no way to tell it is the lab's fault and not theirs.
 *
 * It also pins every line's syllable count, as the journey's items are pinned, because
 * these lines are meant to be heard and a dropped macron changes how they are said.
 *
 *   node tests/talktest.js
 */
"use strict";

global.window = global;
require("../js/phon.js");
require("../js/talk-data.js");
const TALKS = window.TALKS, Phon = window.Phon;

let checks = 0;
const fails = [];
const eq = (got, want, what) => {
  checks++;
  if (got !== want) fails.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};
const bad = (msg) => { checks++; fails.push(msg); };

eq(Array.isArray(TALKS) && TALKS.length > 0, true, "dialogues are registered");

const ids = new Set();
for (const t of TALKS) {
  const at = `${t.id}`;
  checks++;
  if (ids.has(t.id)) bad(`duplicate dialogue id: ${t.id}`);
  ids.add(t.id);

  for (const field of ["title", "english", "other", "blurb"]) {
    checks++;
    if (!t[field]) bad(`${at}: missing ${field}`);
  }
  checks++;
  if (!(t.level >= 1 && t.level <= 4)) bad(`${at}: level ${t.level} is outside 1-4`);
  checks++;
  if (!Array.isArray(t.turns) || t.turns.length < 2) bad(`${at}: needs at least two turns`);

  t.turns.forEach((turn, i) => {
    const where = `${at} turn ${i + 1}`;

    checks++;
    if (!turn.say) bad(`${where}: nothing is said`);
    checks++;
    if (!turn.gloss) bad(`${where}: the prompt has no gloss`);

    /* Exactly one right answer. Zero makes the turn unanswerable; two makes the feedback
       a lie, because only one of them will be accepted. */
    const right = (turn.options || []).filter((o) => o.ok);
    eq(right.length, 1, `${where}: correct answers`);

    checks++;
    if (!turn.options || turn.options.length < 3) bad(`${where}: fewer than three options`);

    const seen = new Set();
    for (const o of turn.options || []) {
      checks++;
      if (!o.text) bad(`${where}: an option has no text`);
      checks++;
      if (seen.has(o.text)) bad(`${where}: two options read "${o.text}"`);
      seen.add(o.text);

      /* Every option carries its reason — including the right one, which has to say why
         it is right rather than merely being the one that lit up green. */
      checks++;
      if (!o.why) bad(`${where}: "${o.text}" has no explanation`);
      checks++;
      if (o.why && o.why.length < 20) bad(`${where}: the explanation for "${o.text}" is too short to be one`);
    }

    /* The right answer needs a gloss; it goes into the transcript, which is the record of
       the conversation the learner just held. */
    checks++;
    if (right[0] && !right[0].gloss) bad(`${where}: the correct option has no gloss`);
  });
}

/* ── casting ──────────────────────────────────────────────────────────────────────── */

/* Every dialogue names a speaker and a voice, the voice exists, and the six are used
   rather than five of them sitting idle. */
require("../js/voices.js");
const V = window.Voices;
{
  const used = new Set();
  for (const t of TALKS) {
    checks++;
    if (!t.voice) bad(`${t.id}: no voice cast`);
    checks++;
    if (t.voice && !V.PERSONAS.some((p) => p.id === t.voice)) bad(`${t.id}: unknown voice "${t.voice}"`);
    used.add(t.voice);
  }
  eq(used.size, 6, "all six speakers are cast somewhere");
  const m = TALKS.filter((t) => String(t.voice).startsWith("m")).length;
  eq(m, TALKS.length - m, "the masculine and feminine speakers are evenly split");
  /* And each of the six carries its share, rather than one voice doing half the module. */
  for (const p of V.PERSONAS) {
    checks++;
    const n = TALKS.filter((t) => t.voice === p.id).length;
    if (n > Math.ceil(TALKS.length / 6) + 1) bad(`${p.name} is cast in ${n} dialogues, more than its share`);
  }
}

/* Pronouns for the SPEAKER must match the voice they are cast with.

   The first version of this check flagged any he, him or his in a dialogue with a female
   speaker. That was the wrong rule: most third-person pronouns in these explanations gloss
   a verb FORM ("scit is he knows") or point at somebody else in the scene entirely — the
   fellow soldier who carried you, the messenger who was sent. It produced five false
   positives and caught nothing. What actually matters is narrower: where an explanation
   refers to the person you are talking to, it must use their pronoun and not the other.
   So the check looks only at phrases that can only be about the speaker. */
const SPEAKER_PHRASE = new RegExp(
  "\\b(he|she)\\s+(asked|said|told|invited|gave|keeps|means|wants|is sending|is the one|already said|" +
  "is asking|ordered|gave the order|has|does|offered|sent you|warned|named|set|is sending you|is doing)\\b" +
  "|\\bit is (his|her)\\b" +
  "|\\b(his|her) (field|medicine|stall|beard|guest|order|question|homework|letter|turn)\\b", "i");

for (const t of TALKS) {
  const fem = String(t.voice).startsWith("f");
  for (const [i, turn] of t.turns.entries()) {
    for (const o of turn.options) {
      checks++;
      const m = SPEAKER_PHRASE.exec(o.why || "");
      if (!m) continue;
      const usesFem = /\b(she|her)\b/i.test(m[0]);
      if (fem !== usesFem) {
        bad(`${t.id} turn ${i + 1}: "${o.why}" refers to ${t.other} as ` +
            `${usesFem ? "a woman" : "a man"}, but ${t.other} is cast as ` +
            `${fem ? "a woman" : "a man"}`);
      }
    }
  }
}

/* Every dialogue must explain the speaker with a pronoun at least once somewhere, or the
   check above has nothing to bite on and a miscast would pass unnoticed. */
for (const t of TALKS) {
  checks++;
  const any = t.turns.some((turn) => turn.options.some((o) => SPEAKER_PHRASE.test(o.why || "")));
  if (!any) bad(`${t.id}: no explanation refers to ${t.other} by pronoun, so a miscast would go unseen`);
}

/* A learner addressing the speaker as amīce is addressing a man. The vocative distractor
   amīcus/amīce only works for a second-declension masculine, so a dialogue that uses it
   cannot be recast to a woman without the Latin going wrong. */
for (const t of TALKS) {
  /* A learner who addresses the speaker by a second-declension masculine vocative is
     addressing a man, and some of those vocatives are the point of a distractor. */
  const MALE_VOCATIVE = /\b(amīce|amīcus|magister|magistre|domine|dominus|puer)\b/;
  const addressesMale = t.turns.some((turn) =>
    turn.options.some((o) => MALE_VOCATIVE.test(o.text)));
  if (!addressesMale) continue;
  checks++;
  if (String(t.voice).startsWith("f")) {
    bad(`${t.id}: the learner says amīce, so ${t.other} cannot be a woman`);
  }
}

/* ── speaking as a woman ───────────────────────────────────────────────────────────── */

/* Five dialogues carry feminine forms of the learner's own lines. The checks below are not
   about Latin so much as about half-finished edits: a turn where only some of the cards
   were converted would show a woman a mixed hand, and the only visible difference between
   two cards might then be the thing she is not being asked about. */
const MASC = /\b(d\u0113fess|monit|cupid|\u012Br\u0101t|miser|par\u0101t|laet|cert|content)[a-z\u0100-\u017F]*(us|um|\u014D|\u012B)\b/i;
for (const t of TALKS) {
  if (t.stub) continue;
  t.turns.forEach((turn, i) => {
    const opts = turn.options || [];
    const withFem = opts.filter((o) => o.fem);
    if (!withFem.length && !turn.femSay) return;
    const where = `${t.id} turn ${i + 1}`;

    /* All of the cards, or none of them. */
    checks++;
    if (withFem.length !== opts.length) {
      bad(`${where}: ${withFem.length} of ${opts.length} options have a feminine form — a mixed hand`);
    }
    /* A woman must not be shown two cards that read the same. */
    const seenFem = new Set();
    for (const o of opts) {
      const line = o.fem || o.text;
      checks++;
      if (seenFem.has(line)) bad(`${where}: two options read "${line}" when the learner answers as a woman`);
      seenFem.add(line);
      /* and the conversion has to be complete within the line it converted */
      if (!o.fem) continue;
      checks++;
      if (MASC.test(o.fem)) bad(`${where}: "${o.fem}" still carries a masculine form`);
      /* an explanation that names the masculine form needs its own feminine version */
      checks++;
      if (o.why && MASC.test(o.why) && !o.femWhy) {
        bad(`${where}: the explanation for "${o.fem}" names a masculine form but has no femWhy`);
      }
      checks++;
      if (o.femWhy && MASC.test(o.femWhy)) bad(`${where}: femWhy for "${o.fem}" still carries a masculine form`);
    }
    /* If the other speaker describes the learner, the prompt has to follow too. */
    checks++;
    if (withFem.length && MASC.test(turn.say) && !turn.femSay) {
      bad(`${where}: "${turn.say}" describes the learner as a man but has no femSay`);
    }
    checks++;
    if (turn.femSay && MASC.test(turn.femSay)) bad(`${where}: femSay "${turn.femSay}" still carries a masculine form`);
  });
}

/* The army and the arena are left masculine on purpose: there the learner is a recruit at
   the levy or a gladiator in the school. This pins that decision so it reads as a decision
   rather than as the five converted dialogues being all anybody got round to. */
for (const t of TALKS) {
  if (t.stub || (t.group !== "militaris" && t.group !== "ludi")) continue;
  checks++;
  if (t.turns.some((turn) => turn.femSay || (turn.options || []).some((o) => o.fem))) {
    bad(`${t.id}: the army and the arena are deliberately masculine — remove the feminine forms or move the dialogue`);
  }
}

/* ── the lines are sayable ─────────────────────────────────────────────────────────── */

/* Every prompt and every option is run through the phonology engine. This does not prove
   the Latin is right, but it does prove nothing is unpronounceable, and the pinned counts
   below catch a macron lost in a later edit. */
for (const t of TALKS) {
  for (const turn of t.turns) {
    for (const line of [turn.say, turn.femSay, ...turn.options.map((o) => o.text),
      ...turn.options.map((o) => o.fem)].filter(Boolean)) {
      checks++;
      const r = Phon.rhythm(line);
      if (!r.count) bad(`${t.id}: "${line}" produced no syllables`);
      checks++;
      if (r.syllables.some((s) => !s.text)) bad(`${t.id}: "${line}" produced an empty syllable`);
    }
  }
}

/* Syllable counts of the prompts, pinned.
 *
 * Written from memory the first time, and eleven of the thirty were wrong — every one of
 * them my arithmetic rather than the engine's. They are now counted by hand: e.g. Aqua
 * calida an fr\u012Bgida tibi placet is a-qua ca-li-da an fr\u012B-gi-da ti-bi pla-cet, thirteen. */
const PINS = {
  "in-via":        [5, 2, 5, 6, 7],
  "apud-cauponem": [4, 6, 8, 7, 4],
  "in-thermis":    [9, 13, 9, 4, 9],
  "in-foro":       [5, 7, 5, 9, 5],
  "apud-medicum":  [5, 6, 4, 7, 7],
  "iter-faciens":  [6, 9, 8, 7, 5],
  "in-ludo":       [7, 7, 7, 8, 9],
  "apud-tonsorem": [9, 8, 10, 8, 11],
  "ad-portum":     [11, 8, 13, 10, 5],
  "in-cena":       [8, 8, 5, 4, 7],
  "ad-ianuam":     [9, 6, 12, 10, 11],
  "in-templo":     [7, 6, 8, 9, 6],
  "in-culina":        [11, 9, 8, 11, 7],
  "apud-argentarium": [15, 9, 11, 8, 8],
  "in-horto":         [7, 9, 6, 9, 9],
  "ad-ludos":         [11, 12, 16, 11, 6],
  "domi":             [10, 7, 8, 8, 8],
  "in-bibliotheca":   [9, 14, 17, 12, 11],
  "in-castris":       [10, 10, 10, 9, 11],
  "apud-agricolam":   [9, 10, 13, 12, 8],
  "ad-delectum":        [5, 6, 8, 10, 9],
  "ad-sacramentum":     [11, 16, 11, 12, 9],
  "in-statione":        [6, 8, 9, 8, 11],
  "apud-centurionem":   [5, 12, 6, 9, 12],
  "in-acie":            [6, 6, 5, 7, 6],
  "in-canabis":         [13, 12, 10, 9, 8],
  "in-valetudinario":   [12, 14, 10, 10, 12],
  "apud-lixam":         [10, 6, 14, 11, 10],
  "in-praetorio":       [10, 8, 5, 11, 12],
  "ad-fanum":           [13, 12, 11, 15, 6],
  "in-ludo-gladiatorio": [6, 10, 9, 11, 10],
  "apud-lanistam":       [5, 6, 9, 11, 10],
  "in-armamentario":     [4, 6, 10, 6, 15],
  "in-arena":            [13, 8, 10, 8, 8],
  "de-rude":             [7, 9, 10, 9, 7],
  "ad-pompam":           [10, 8, 5, 16, 8],
  "ante-pugnam":         [7, 11, 8, 6, 7],
  "de-missione":         [7, 10, 12, 11, 11],
  "apud-ludiam":         [11, 7, 6, 5, 7],
  "de-sponsione":        [9, 12, 12, 6, 12],
  "sub-fenestra":        [6, 5, 9, 4, 4],
  "primum-colloquium":   [5, 7, 8, 4, 7],
  "de-confessione":      [9, 10, 7, 11, 6],
  "epistula":            [10, 5, 8, 7, 16],
  "de-rivale":           [6, 10, 10, 12, 8],
  "post-rixam":          [8, 6, 9, 9, 5],
  "de-memoria":          [10, 8, 12, 11, 8],
  "discessus":           [9, 9, 7, 8, 10],
  "de-nuptiis":          [5, 6, 8, 8, 10],
  "de-rumoribus":        [11, 14, 15, 11, 9],
};
for (const t of TALKS) {
  const pin = PINS[t.id];
  checks++;
  if (!pin) { bad(`${t.id}: no pinned syllable counts — add them to tests/talktest.js`); continue; }
  checks++;
  if (pin.length !== t.turns.length) bad(`${t.id}: ${pin.length} pins for ${t.turns.length} turns`);
  t.turns.forEach((turn, i) => {
    eq(Phon.rhythm(turn.say).count, pin[i], `${t.id} turn ${i + 1} "${turn.say}"`);
  });
}


/* ── the group table ─────────────────────────────────────────────────────────────── */

/* Fifty dialogues are shown in sections. A dialogue whose group is missing from the table
   falls into the catch-all section on the page rather than vanishing, but it should not
   happen at all, so it fails here. */
const GROUPS = require("../js/talk-data.js") && global.TALK_GROUPS;
checks++;
if (!Array.isArray(GROUPS) || !GROUPS.length) bad("no group table was exported");

const groupIds = new Set((GROUPS || []).map((g) => g.id));
for (const g of GROUPS || []) {
  checks += 3;
  if (!g.id || !/^[a-z-]+$/.test(g.id)) bad(`group id ${JSON.stringify(g.id)} is not a slug`);
  if (!g.title) bad(`group ${g.id} has no Latin title`);
  if (!g.english) bad(`group ${g.id} has no English gloss`);
}
checks++;
if (groupIds.size !== (GROUPS || []).length) bad("two groups share an id");

for (const t of TALKS) {
  checks++;
  if (!t.group) bad(`${t.id} has no group, so it would fall out of its section`);
  else if (!groupIds.has(t.group)) bad(`${t.id} is in group ${t.group}, which the table does not define`);
}

/* Every group must actually hold something, or the page draws an empty heading. */
for (const g of GROUPS || []) {
  checks++;
  const n = TALKS.filter((t) => t.group === g.id).length;
  if (!n) bad(`group ${g.id} is empty, so its heading would stand alone`);
}

/* And the sections must add up to the whole set, with nothing counted twice. */
checks++;
const placed = (GROUPS || []).reduce((a, g) => a + TALKS.filter((t) => t.group === g.id).length, 0);
if (placed !== TALKS.length) bad(`${placed} dialogues are placed in sections, but there are ${TALKS.length}`);

console.log(`${checks} checks`);
if (fails.length) {
  console.log(`${fails.length} failure(s):`);
  for (const f of fails) console.log("  FAIL: " + f);
  process.exit(1);
}
console.log("All good.");
