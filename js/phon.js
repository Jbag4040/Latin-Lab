/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Classical Latin phonology: spelling → phonemes → syllables → stress.
 *
 * All three steps are deterministic. Latin orthography is very nearly phonemic, syllable
 * division follows fixed rules, and the stress rule has no exceptions at all once you know
 * vowel length. That is what makes a speaking trainer possible without a Latin speech model:
 * we can work out exactly what the learner is supposed to say and score the recording against
 * it, rather than asking a recogniser to guess at a language it was never taught.
 *
 * Macrons are therefore load-bearing here, not decoration. Without them the weight of an open
 * penult is unknown and the stress cannot be placed, which is why the drill set is macronised
 * and the (unmacronised) reading passages are not yet offered for speaking.
 *
 * Values follow the usual reconstruction (Allen, Vox Latina): short vowels laxer than long,
 * c and g always hard, v as /w/, s always voiceless, aspirates in Greek loans.
 *
 * tests/phontest.js pins the output against words whose syllabification and stress are not
 * in dispute.
 */
(function () {
  "use strict";

  /* ── vowels ──────────────────────────────────────────────────────────────────────── */

  const VOWEL = {
    a: ["a", 1], "\u0101": ["a\u02D0", 2],
    e: ["\u025B", 1], "\u0113": ["e\u02D0", 2],
    i: ["\u026A", 1], "\u012B": ["i\u02D0", 2],
    o: ["\u0254", 1], "\u014D": ["o\u02D0", 2],
    u: ["\u028A", 1], "\u016B": ["u\u02D0", 2],
    y: ["y", 1], "\u0233": ["y\u02D0", 2],
  };

  /* Diphthongs count as one nucleus and are always heavy.
   *
   * ae, au and oe are reliable: where those letters meet they are nearly always one sound,
   * and the exceptions are written with a diaeresis.
   *
   * eu and ei are not, and treating them as diphthongs by default was a real error. In
   * Latin eu is a diphthong in a handful of interjections and Greek borrowings, and
   * nowhere else: deus, meus, aureus and eunt are all two or three syllables, and calling
   * every eu a diphthong made deus a monosyllable. ei is rarer still — meī, deī and reī
   * are all two syllables. So those two are diphthongs only in the words listed below. */
  const DIPH = {
    ae: "a\u026A\u032F", au: "a\u028A\u032F", oe: "\u0254\u026A\u032F",
    eu: "\u025B\u028A\u032F", ei: "\u025B\u026A\u032F",
  };
  const RARE = { eu: true, ei: true };

  /* Words in which eu or ei really is one sound. Exact forms first, then stems that cover
     inflections. Adding to this list is cheap and safe: every drill item in the journey has
     its syllable count pinned by tests/journeytest.js, so an omission fails loudly. */
  const ONE_SOUND = new Set(["heu", "heus", "eheu", "seu", "ceu", "neu", "euge", "hei", "dein", "deinde"]);
  const ONE_SOUND_STEM = ["neut", "eur", "eub", "euph", "eucl", "eud"];

  /* Stems in which the u of su is consonantal. Deliberately short: these are the words the
     grammars list, and every other su + vowel keeps two syllables. */
  const CONSONANTAL_SU = ["su\u0101d", "su\u0101v", "su\u0113sc", "su\u0113t", "su\u0113v"];

  /* A word-initial i before a vowel is consonantal, and it stays consonantal when a prefix
     is bolted on in front of it: iuvat is iu-vat, and adiuvat is ad-iu-vat, which is how
     Ovid scans it. Without this the i was read as a vowel the moment it stopped being the
     first letter, giving a-di-u-vat. Both lists are kept to forms that can be checked
     against the verse: coniunx is two syllables, ini\u016Bria four, adi\u016Btor three. */
  const I_PREFIX = /^(ad|con|in|per|sub|dis|ob|prae|re|ex|\u0113|tr\u0101)/;
  const I_STEM = ["iuv", "i\u016Bv", "iung", "iunx", "i\u016Bnx", "i\u016Br", "iug", "i\u016Bt", "i\u016Bd"];
  function prefixedConsonantalI(w, at) {
    const p = I_PREFIX.exec(w);
    if (!p || p[1].length !== at) return false;
    return I_STEM.some((st) => w.indexOf(st, at) === at);
  }
  function rareIsDiphthong(word) {
    const w = String(word).toLowerCase();
    if (ONE_SOUND.has(w)) return true;
    return ONE_SOUND_STEM.some((st) => w.indexOf(st) === 0);
  }

  /* A diaeresis splits what would otherwise be read as a diphthong: po\u00EBta → po-e-ta. */
  const SPLIT = { "\u00EB": "e", "\u00EF": "i", "\u00F6": "o", "\u00FC": "u", "\u00E4": "a" };

  const CONS = {
    b: "b", d: "d", f: "f", g: "\u0261", h: "h", k: "k", l: "l", m: "m",
    n: "n", p: "p", r: "r", s: "s", t: "t", c: "k", v: "w", w: "w", j: "j",
  };

  const isVowelChar = (ch) => Object.prototype.hasOwnProperty.call(VOWEL, ch);

  /* ── spelling → phonemes ─────────────────────────────────────────────────────────── */

  /* Each phone carries what the syllabifier needs: its symbol, whether it is a nucleus,
     its weight contribution, and the letters it came from (for highlighting in the UI). */
  function phones(word) {
    const w = word.toLowerCase();
    const orig = String(word);          /* so the UI can show Rōma, not rōma */
    const at = (k, n) => orig.slice(k, k + n);
    const out = [];
    let i = 0;

    const prevIsVowel = () => out.length && out[out.length - 1].nucleus;
    const nextChar = (k) => w[i + k] || "";

    while (i < w.length) {
      const c = w[i], c2 = w.slice(i, i + 2), c3 = w.slice(i, i + 3);

      /* diaeresis: force a separate vowel */
      if (SPLIT[c]) {
        const base = SPLIT[c];
        out.push({ p: VOWEL[base][0], nucleus: true, len: VOWEL[base][1], src: at(i, 1) });
        i += 1; continue;
      }

      /* qu and the gu of sanguis are single labiovelar consonants */
      if (c2 === "qu") { out.push({ p: "k\u02B7", nucleus: false, src: at(i, 2) }); i += 2; continue; }
      if (c2 === "gu" && isVowelChar(nextChar(2)) && out.length && /^[n\u014B]$/.test(out[out.length - 1].p)) {
        out.push({ p: "\u0261\u02B7", nucleus: false, src: at(i, 2) }); i += 2; continue;
      }

      /* Consonantal u after s, as in suādeō and suāvis, where the u is a glide and not a
         syllable of its own: Virgil scans suādent as two syllables, not three. This is the
         narrow case. suus, suī and suā keep their u as a vowel (su-us, su-ī, su-ā), so the
         rule is restricted to the handful of stems below, checked at this position so that
         compounds are caught too: persuādeō, cōnsuētūdō, mānsuētus. */
      if (c2 === "su" && isVowelChar(nextChar(2)) && CONSONANTAL_SU.some((st) => w.indexOf(st, i) === i)) {
        out.push({ p: "s\u02B7", nucleus: false, src: at(i, 2) });
        i += 2; continue;
      }

      /* Greek aspirates, and rh which is just r */
      if (c2 === "ch") { out.push({ p: "k\u02B0", nucleus: false, src: at(i, 2) }); i += 2; continue; }
      if (c2 === "ph") { out.push({ p: "p\u02B0", nucleus: false, src: at(i, 2) }); i += 2; continue; }
      if (c2 === "th") { out.push({ p: "t\u02B0", nucleus: false, src: at(i, 2) }); i += 2; continue; }
      if (c2 === "rh") { out.push({ p: "r", nucleus: false, src: at(i, 2) }); i += 2; continue; }

      /* diphthongs, but only where a third vowel does not pull them apart, and for eu and
         ei only in the few words where they are genuinely one sound */
      if (DIPH[c2] && !(c3 === "aeu") && !(RARE[c2] && !rareIsDiphthong(w))) {
        out.push({ p: DIPH[c2], nucleus: true, len: 2, src: at(i, 2) });
        i += 2; continue;
      }

      /* x and z are clusters */
      if (c === "x") {
        out.push({ p: "k", nucleus: false, src: at(i, 1), half: true });
        out.push({ p: "s", nucleus: false, src: "", half: true });
        i += 1; continue;
      }
      if (c === "z") { out.push({ p: "dz", nucleus: false, src: at(i, 1) }); i += 1; continue; }

      /* consonantal i: initial before a vowel, or between vowels */
      if (c === "i" && isVowelChar(nextChar(1)) &&
          (out.length === 0 || prevIsVowel() || prefixedConsonantalI(w, i))) {
        out.push({ p: "j", nucleus: false, src: at(i, 1) }); i += 1; continue;
      }

      if (isVowelChar(c)) {
        out.push({ p: VOWEL[c][0], nucleus: true, len: VOWEL[c][1], src: at(i, 1) });
        i += 1; continue;
      }

      if (CONS[c]) {
        let p = CONS[c];
        /* n assimilates before a velar; b devoices before s and t */
        if (c === "n" && /^[ckgq]/.test(nextChar(1))) p = "\u014B";
        if (c === "g" && nextChar(1) === "n") p = "\u014B";
        if (c === "b" && /^[st]/.test(nextChar(1))) p = "p";
        out.push({ p, nucleus: false, src: at(i, 1) });
        i += 1; continue;
      }

      i += 1;   /* anything else (punctuation inside a token) is dropped */
    }
    return out;
  }

  /* ── syllabification ─────────────────────────────────────────────────────────────── */

  const STOP = ["p", "b", "t", "d", "k", "\u0261", "k\u02B7", "p\u02B0", "t\u02B0", "k\u02B0", "f"];
  const LIQUID = ["l", "r"];

  /* Stop + liquid belongs to the following syllable, which is why it is t\u00E9nebrae and not
     ten\u00E9brae: the cluster moves on and leaves the penult open and light. */
  const mutaCumLiquida = (a, b) => STOP.indexOf(a) !== -1 && LIQUID.indexOf(b) !== -1;

  function syllabify(ps) {
    const nuclei = [];
    ps.forEach((p, k) => { if (p.nucleus) nuclei.push(k); });
    if (!nuclei.length) return [];

    const syls = [];
    for (let n = 0; n < nuclei.length; n++) {
      const here = nuclei[n];
      const next = nuclei[n + 1];

      const start = n === 0 ? 0 : syls[n - 1].end;
      let end;
      if (next === undefined) {
        end = ps.length;                       /* last syllable takes everything left */
      } else {
        const between = next - here - 1;       /* consonants between this nucleus and the next */
        if (between <= 1) {
          end = here + 1;                      /* none, or one that goes forward */
        } else if (between === 2 && mutaCumLiquida(ps[here + 1].p, ps[here + 2].p)) {
          end = here + 1;                      /* the whole cluster goes forward */
        } else {
          end = next - 1;                      /* all but the last consonant stay here */
          if (between > 2 && mutaCumLiquida(ps[next - 2].p, ps[next - 1].p)) end = next - 2;
        }
      }
      syls.push({ start, end, nucleusAt: here });
    }

    return syls.map((s) => {
      const parts = ps.slice(s.start, s.end);
      const nuc = ps[s.nucleusAt];
      const codaLen = s.end - s.nucleusAt - 1;
      return {
        phones: parts,
        ipa: parts.map((p) => p.p).join(""),
        text: parts.map((p) => p.src).join(""),
        long: nuc.len === 2,
        closed: codaLen > 0,
        heavy: nuc.len === 2 || codaLen > 0,
        end: s.end,
      };
    });
  }

  /* ── stress ──────────────────────────────────────────────────────────────────────── */

  /* One syllable: it. Two: the first. Three or more: the penult if heavy, else the
     antepenult. There are no exceptions once vowel length is known. */
  function stressOf(syls) {
    const n = syls.length;
    if (n <= 1) return 0;
    if (n === 2) return 0;
    return syls[n - 2].heavy ? n - 2 : n - 3;
  }

  /* ── public ──────────────────────────────────────────────────────────────────────── */

  /* An enclitic — -que, -ne, -ve — is written onto the end of its host and drags the stress
   * with it: the accent goes on the host's last syllable whatever that syllable weighs.
   * arma becomes arm\u00E1que, not \u00E1rmaque.
   *
   * This cannot be detected from the spelling. Plenty of ordinary words end in those same
   * letters without being compounds — quoque, neque, atque, itaque, d\u0113nique, undique,
   * bene, sine, grave \u2014 and they follow the normal rule, so a suffix test would wreck them.
   * So the join is marked in the source with "=", as in "arma=que". The mark is for the
   * analysis only; it never reaches the reader, because what gets displayed is the
   * syllables, which are cut from the cleaned text.
   */
  function hostSyllable(raw, syls) {
    const cut = raw.indexOf("=");
    if (cut <= 0) return -1;
    let seen = 0;
    for (let i = 0; i < syls.length; i++) {
      seen += syls[i].text.length;
      if (seen >= cut) return i;
    }
    return -1;
  }

  function word(w) {
    const raw = String(w);
    const clean = raw.replace(/=/g, "");
    const ps = phones(clean);
    const syls = syllabify(ps);
    const host = hostSyllable(raw, syls);
    const stress = host >= 0 ? host : stressOf(syls);
    syls.forEach((s, k) => { s.stressed = k === stress; });
    return {
      text: clean,
      syllables: syls,
      stress,
      enclitic: host >= 0,
      ipa: syls.map((s, k) => (k === stress && syls.length > 1 ? "\u02C8" : "") + s.ipa).join("."),
      phones: ps.map((p) => p.p),
    };
  }

  /* Elision: a word ending in a vowel, a diphthong, or a vowel plus m loses that ending
   * before a word beginning with a vowel or h. Two words become one run of sound, and the
   * line loses a syllable — which is exactly what the rhythm grader counts, so it cannot be
   * ignored in anything longer than a word.
   *
   * Unlike the enclitic join, elision IS readable from the spelling. It is still marked
   * explicitly, with "_", because it is a convention of verse and careful speech rather
   * than a law of the language: in ordinary prose the same two words may be said either
   * way, and the lab should test what the lesson asked for, not what a rule inferred.
   *
   * The join is done on the spelling, not on the syllables: strip the ending from the first
   * word, strip a silent h from the second, concatenate, and run the result through the
   * ordinary machinery. That way the syllable division, the weights and the IPA all come
   * out right at the seam instead of being patched together.
   */
  const ELIDE_END = /(?:ae|au|oe|[aeiouy\u0101\u0113\u012B\u014D\u016B\u0233])m?$/i;

  /* Whether a join is legal: the first word must end in a vowel, a diphthong, or a vowel
     plus m, and the second must begin with a vowel or h. Marking "mors_est" is a mistake —
     mors ends in a consonant and nothing is lost — and without this the join would quietly
     concatenate into "morsest" and divide wrongly. tests/journeytest.js checks every mark. */
  function elidable(a, b) {
    const x = String(a).replace(/=/g, "");
    const y = String(b).replace(/=/g, "").replace(/^h/i, "");
    return ELIDE_END.test(x) && /^[aeiouy\u0101\u0113\u012B\u014D\u016B\u0233]/i.test(y);
  }

  function elideJoin(parts) {
    let acc = parts[0].replace(/=/g, "");
    for (let i = 1; i < parts.length; i++) {
      acc = acc.replace(ELIDE_END, "") + parts[i].replace(/=/g, "").replace(/^h/i, "");
    }
    return acc;
  }

  /* Splits on whitespace, keeps trailing punctuation out of the analysis. */
  function sentence(text) {
    return String(text).split(/\s+/).filter(Boolean).map((tok) => {
      const bare = tok.replace(/^[^\p{L}=_]+|[^\p{L}=_]+$/gu, "");
      const src = bare || tok;
      if (src.indexOf("_") > 0) {
        const parts = src.split("_");
        const a = word(elideJoin(parts));
        a.elided = true;
        a.written = parts.map((p) => p.replace(/=/g, "")).join(" ");
        a.raw = tok;
        return a;
      }
      const a = word(src);
      a.raw = tok;
      return a;
    });
  }

  /* Every phone in the sentence, in order — the target for forced alignment. */
  function phoneSeq(text) {
    return sentence(text).flatMap((w) => w.phones);
  }

  /* Expected syllable count and the stressed positions, which is what the on-device
     rhythm check compares the recording against. */
  function rhythm(text) {
    const ws = sentence(text);
    const syls = [];
    ws.forEach((w) => w.syllables.forEach((s, k) => {
      syls.push({ text: s.text, heavy: s.heavy, long: s.long, stressed: k === w.stress && w.syllables.length > 1 });
    }));
    return { count: syls.length, syllables: syls };
  }

  window.Phon = { word, sentence, phoneSeq, rhythm, phones, syllabify, stressOf, VOWEL, DIPH, rareIsDiphthong, elidable };
})();
