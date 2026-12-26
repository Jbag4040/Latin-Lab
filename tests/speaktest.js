/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Checks the syllable-nucleus detector in js/speak.js against synthetic speech-shaped audio.
 *
 * The trainer tells a learner "you said four syllables, the word has three". If the detector
 * miscounts, that message is a lie, and a confident one. So we build signals whose syllable
 * count is known by construction — vowel-like bursts separated by quieter consonant gaps —
 * and check that the count comes back right and that the loudest burst is found.
 *
 *   node tests/speaktest.js
 */
"use strict";

global.window = global;
require("../js/phon.js");
require("../js/speak.js");
const S = window.Speak;

const RATE = 16000;
let checks = 0;
const fails = [];
const eq = (got, want, what) => {
  checks++;
  if (got !== want) fails.push(`${what}: got ${got}, want ${want}`);
};

/* A syllable: a burst of voicing at ~120 Hz with formant-ish harmonics, raised and lowered by a
   smooth envelope so it has an onset and a decay rather than clicking on and off. */
function syllable(seconds, gain) {
  const n = Math.round(seconds * RATE);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const ramp = Math.sin((Math.PI * i) / n);              /* 0 → 1 → 0 */
    const voice = Math.sin(2 * Math.PI * 120 * t)
                + 0.5 * Math.sin(2 * Math.PI * 600 * t)
                + 0.3 * Math.sin(2 * Math.PI * 1300 * t);
    out[i] = gain * ramp * ramp * voice / 1.8;
  }
  return out;
}

/* A consonant gap: low-level noise, as a real closure or fricative is not digital silence. */
function gap(seconds, level) {
  const n = Math.round(seconds * RATE);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = (Math.random() * 2 - 1) * level;
  return out;
}

function join(parts) {
  const n = parts.reduce((a, p) => a + p.length, 0);
  const out = new Float32Array(n);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

/* gains: one per syllable, so a test can make a chosen syllable the loudest. */
function utterance(gains, dur) {
  const parts = [gap(0.08, 0.002)];
  gains.forEach((g, i) => {
    parts.push(syllable((dur && dur[i]) || 0.16, g));
    if (i < gains.length - 1) parts.push(gap(0.07, 0.004));
  });
  parts.push(gap(0.08, 0.002));
  return join(parts);
}

const count = (audio) => S.nuclei(S.smooth(S.envelope(audio, RATE), 2)).length;

/* ── counting ──────────────────────────────────────────────────────────────────────── */

eq(count(utterance([0.5])), 1, "one syllable");
eq(count(utterance([0.5, 0.5])), 2, "two level syllables");
eq(count(utterance([0.5, 0.5, 0.5])), 3, "three level syllables");
eq(count(utterance([0.5, 0.5, 0.5, 0.5])), 4, "four level syllables");
eq(count(utterance([0.4, 0.7, 0.4])), 3, "three with the middle stressed");
eq(count(utterance([0.7, 0.4, 0.4])), 3, "three with the first stressed");
eq(count(utterance([0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5])), 7, "seven, as in arma virumque cano");

/* An unstressed syllable is quieter, not absent; it must still be counted. */
eq(count(utterance([0.8, 0.25, 0.25])), 3, "quiet unstressed syllables still count");

/* A long vowel is one nucleus even when held, which is the case the dip test guards. */
eq(count(utterance([0.5, 0.5], [0.45, 0.16])), 2, "a held long vowel is one nucleus");
eq(count(utterance([0.6], [0.6])), 1, "a very long single vowel is one nucleus");

/* Silence and noise alone must not invent syllables. */
eq(count(gap(1.0, 0.0)), 0, "silence has no syllables");
eq(count(gap(1.0, 0.003)), 0, "a noise floor alone has no syllables");
eq(count(gap(1.0, 0.0008)), 0, "a very quiet room has no syllables");
eq(S.scoreRhythm(gap(1.0, 0.003), 'domina', RATE).silent, true, "…and the trainer reports nothing heard");
eq(S.scoreRhythm(utterance([0.8, 0.3, 0.3]), 'domina', RATE).silent, false, "real speech is not called silent");

/* ── which syllable was loudest ────────────────────────────────────────────────────── */

function loudest(audio) {
  const peaks = S.nuclei(S.smooth(S.envelope(audio, RATE), 2));
  let at = -1, best = -1;
  peaks.forEach((p, k) => { if (p.energy > best) { best = p.energy; at = k; } });
  return at;
}

eq(loudest(utterance([0.8, 0.3, 0.3])), 0, "stress found on the first syllable");
eq(loudest(utterance([0.3, 0.8, 0.3])), 1, "stress found on the second");
eq(loudest(utterance([0.3, 0.3, 0.8])), 2, "stress found on the third");
eq(loudest(utterance([0.3, 0.8, 0.3, 0.3])), 1, "stress found on the antepenult of four");

/* ── the two layers together ───────────────────────────────────────────────────────── */

require("../js/phon.js");

/* domina is do-mi-na, stressed on the antepenult: say it that way and it should pass. */
let r = S.scoreRhythm(utterance([0.8, 0.3, 0.3]), "domina", RATE);
eq(r.expected, 3, "domina expects three syllables");
eq(r.heard, 3, "…and three were heard");
eq(r.countOk, true, "…count matches");
eq(r.wantedStress, 0, "…stress wanted on the antepenult");
eq(r.stressOk, true, "…and that is where it fell");

/* The same word said with the stress on the penult — the commonest English-speaker error. */
r = S.scoreRhythm(utterance([0.3, 0.8, 0.3]), "domina", RATE);
eq(r.countOk, true, "wrong-stress domina still has three syllables");
eq(r.stressOk, false, "…but the stress is marked wrong");
eq(r.heardStress, 1, "…and the trainer says which one was loudest");

/* amāre is a-mā-re, stressed on the heavy penult. */
r = S.scoreRhythm(utterance([0.3, 0.8, 0.3]), "am\u0101re", RATE);
eq(r.wantedStress, 1, "am\u0101re wants the penult");
eq(r.stressOk, true, "…and the penult was loudest");

/* A dropped syllable is reported as a count problem, and stress is not judged on top of it. */
r = S.scoreRhythm(utterance([0.5, 0.5]), "domina", RATE);
eq(r.countOk, false, "a dropped syllable is caught");
eq(r.heard, 2, "…two heard against three expected");
eq(r.stressOk, false, "…and stress is not separately claimed");

/* A phrase has one stress per word, so the single loudest syllable of the whole utterance is
   emphasis rather than error. Grading it would fail correct readings, so it is not graded. */
r = S.scoreRhythm(utterance([0.5, 0.5, 0.5, 0.8, 0.5]), 'ecce puella', RATE);
eq(r.multiword, true, 'a phrase is recognised as more than one word');
eq(r.expected, 5, 'ecce puella has five syllables: ec-ce pu-el-la');
eq(r.countOk, true, '…and five were heard');
eq(r.stressOk, false, '…stress is not claimed correct on a phrase');
eq(r.stressJudged, false, '…and is explicitly not judged');
r = S.scoreRhythm(utterance([0.8, 0.3, 0.3]), 'domina', RATE);
eq(r.multiword, false, 'a single word is not multiword');
eq(r.stressJudged, true, '…and its stress is judged');

/* ── phone alignment ───────────────────────────────────────────────────────────────── */

let a = S.alignPhones(["a", "m", "o\u02D0"], ["a", "m", "o\u02D0"]);
eq(a.score, 100, "an exact phone match scores 100");
a = S.alignPhones(["a", "m", "o\u02D0"], ["a", "n", "o\u02D0"]);
eq(a.score, 67, "one wrong phone of three scores 67");
eq(a.marks[1].ok, false, "…and the wrong one is flagged");
eq(a.marks[1].got, "n", "…with what was heard instead");
a = S.alignPhones(["a", "m", "o\u02D0"], ["a", "o\u02D0"]);
eq(a.marks.length, 3, "a missing phone still reports three expected");
eq(a.marks.filter((x) => !x.ok).length, 1, "…with exactly one miss");
/* Length and stress marks are layer 1's business, so they must not fail layer 2. */
a = S.alignPhones(["o\u02D0", "\u026A"], ["o", "i"]);
eq(a.score, 100, "length and laxness do not count as wrong phones");

/* ── CTC decoding ──────────────────────────────────────────────────────────── */

/* The model repo has no tokenizer.json, so the lab decodes the logits itself. That decode is
   pure, so it is checked here against frames built by hand — the 318 MB download only
   supplies real logits, it does not change the rule being applied to them. */

S._setVocab(["<pad>", "a", "m", "oː", "|", "<unk>"]);

/* One row of logits per frame, naming the winning class. */
const frames = (...wins) => {
  const classes = 6, data = new Float32Array(wins.length * classes).fill(-10);
  wins.forEach((c, t) => { data[t * classes + c] = 10; });
  return { data, dims: [1, wins.length, classes] };
};
const dec = (...wins) => { const f = frames(...wins); return S.ctcDecode(f.data, f.dims).join(" "); };

eq(dec(1, 2, 3), "a m oː", "one frame per phone decodes straight through");
eq(dec(1, 1, 1, 2, 2, 3), "a m oː", "repeated frames collapse to one phone");
eq(dec(0, 1, 0, 2, 0, 3, 0), "a m oː", "blanks are dropped");
eq(dec(1, 0, 1), "a a", "a blank between repeats keeps both — the point of the CTC blank");
eq(dec(1, 1), "a", "no blank between repeats collapses them");
eq(dec(0, 0, 0), "", "all blank decodes to nothing");
eq(dec(1, 4, 2), "a m", "the word delimiter is not a phone");
eq(dec(1, 5, 2), "a m", "angle-bracket specials are not phones");
eq(dec(), "", "no frames decodes to nothing");

/* The blank is read from vocab.json rather than assumed to be 0, so a vocabulary that
   numbers it elsewhere must still decode. */
S._setVocab(["a", "m", "<pad>", "oː"], 2);
eq(dec(0, 2, 1, 2, 3), "a m oː", "a blank at a non-zero id is still dropped");
eq(dec(2, 2, 2), "", "…and all-blank is still nothing");
S._setVocab(["<pad>", "a", "m", "oː", "|", "<unk>"], 0);

/* ── waveform normalisation ────────────────────────────────────────────── */

/* wav2vec2-lv-60 expects zero mean and unit variance. Getting this wrong does not throw,
   it just quietly degrades the output, so it is worth pinning. */
{
  const raw = new Float32Array([1, 2, 3, 4, 5]);
  const n = S.normalize(raw);
  let sum = 0; for (const v of n) sum += v;
  const mean = sum / n.length;
  let vs = 0; for (const v of n) vs += (v - mean) * (v - mean);
  const sd = Math.sqrt(vs / n.length);
  checks++; if (Math.abs(mean) > 1e-5) fails.push(`normalize: mean is ${mean}, want 0`);
  checks++; if (Math.abs(sd - 1) > 1e-3) fails.push(`normalize: sd is ${sd}, want 1`);
  eq(n.length, 5, "normalize keeps the length");
  /* A flat signal has no variance; it must not come back as NaN. */
  const flat = S.normalize(new Float32Array([2, 2, 2, 2]));
  checks++; if ([...flat].some(Number.isNaN)) fails.push("normalize: a flat signal produced NaN");
  const empty = S.normalize(new Float32Array(0));
  checks++; if (empty.length !== 0) fails.push("normalize: empty input should stay empty");
}

console.log(`${checks} checks`);
if (fails.length) {
  console.log(`${fails.length} failure(s):`);
  for (const f of fails) console.log("  FAIL: " + f);
  process.exit(1);
}
console.log("All good.");
