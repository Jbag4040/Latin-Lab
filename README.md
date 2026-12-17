# Latin Lab

Practice Latin composition against real passages from Caesar, Cicero, Tacitus, Livy, Sallust, Pliny, Suetonius, Virgil, Ovid, Horace, Catullus, Lucretius, Juvenal and others. **You are given the English and you write the Latin**, and the lab marks it **chunk by chunk** against what the author actually wrote: which words are missing, which are the right word in the wrong form, and why.

- **200 passages, 275 sentences** over four tiers: Beginner (22), Intermediate (32), Advanced (43), Expert (103 — about half the library)
- **Local profiles**: pick a name, optionally set a passcode, and XP, streak and mistake journal are kept per profile in that browser. Export and import as JSON. This is a convenience, not security.
- **Both directions.** English → Latin is the default; a toggle above the answer box switches to Latin → English for reading practice. Progress and XP are tracked separately for each, because composing a sentence is not the same achievement as reading it.
- Tap any chunk for a hint (costs XP; more at higher tiers)
- Every mistake is explained; correct chunks carry a grammar note too
- **Mistake Journal** tracks accuracy by skill and lists chunks to review
- XP, ranks (Tiro → Imperator) and a daily streak
- Light and dark mode, works on phones
- Static site: plain HTML/CSS/JS, no build step, no server, no tracking

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Put it on GitHub Pages

Push this folder to `main`. In **Settings → Pages → Source** choose **GitHub Actions**. The workflow runs the content tests and deploys to `https://<user>.github.io/<repo>/`.

## How the marking works

Each sentence is split into *chunks* in Latin word order. A chunk carries a grammar tag, a note, and a spec of the English that counts as right.

**English → Latin (the default).** You get the English sentence; the chunks show English cues in Latin word order. A chunk is right when your Latin contains its words in the right forms. Word order is **not** graded, because Latin word order is free. Macrons are optional, `u`/`v` and `i`/`j` are treated as the same letters, `-que` may be written attached or separate, `et`/`atque`/`ac` are interchangeable with it, and a handful of orthographic variants (`quicquid`/`quidquid`, `consili`/`consilii`, `nihil`/`nil`) are folded away. What is left being tested is the endings. Use the author's word but inflect it wrongly and the lab names the form you wrote, the form it wanted, and why — it distinguishes that from not knowing the word at all.

The target is the author's own wording, so a different word that means the same thing is often perfectly good Latin and will still be marked missing. That is what **"My Latin is right: count it"** (half XP) is for.

**Latin → English.** You get the Latin and write English. A chunk's spec is searched anywhere in your answer, which keeps the grader from punishing legitimate English word order. The cost is that a clause you skip can still score if its key words appear elsewhere, so the result flags an answer far shorter than a full translation. Keyword marking will sometimes reject a valid phrasing: press **"My wording is right: count it"**.

Treat it as a strict study partner, not an examiner.

## File layout

- `js/ll.js`, `js/grammar.js`, `js/engine.js` — authoring helpers, grammar notes, marking engine
- `js/app.js`, `css/styles.css`, `index.html` — the app
- `js/data/*.js` — the passages. After adding a file run `node tools/update-index.js`, which rewrites the script tags in `index.html`.

## Tools

| Command | What it does |
| --- | --- |
| `node tests/selftest.js` | ids, tiers, grammar tags; every model translation must score 100% and nonsense 0% |
| `node tools/lint-specs.js [--write]` | finds alternatives another alternative already matches; `--write` removes them (grading is unaffected) |
| `node tools/audit.js` | content report: duplicate Latin, models that don't match their Latin, and specs loose enough — in either direction — to accept unrelated answers |
| `node tools/verify-latin.py` | checks the Latin against the Perseus corpus (see below) |
| `node tools/update-index.js` | regenerates the data `<script>` tags in `index.html` |
| `node tools/setspec.js` / `rm-passage.js` | rewrite one chunk's spec, or delete whole passages, by id |

The first three run in CI on every push, so a broken or sloppy passage cannot deploy.

## Adding a passage

In a file under `js/data/`:

```js
LL.add([
  LL.P("my-id", 3, "Title", "Author", "Work 1.1", "c. 50 BC", "h",   // level 1-4; 'h' history & prose, 'f' poetry & fiction
    "Blurb for the library card.",
    [
      LL.S("Model English translation.", [
        // [latin chunk, spec, grammar tag, note?, extra why?]
        ["Latin chunk", "alt one|stem* & other|group", "pres", "optional note"],
      ]),
    ]),
]);
```

Spec rules:

- `|` separates alternatives; each matches a whole word unless it ends in `*` (`start*` matches "started", "starting").
- A space inside an alternative matches a space or a hyphen, so `fellow slave*` also accepts "fellow-slaves".
- Groups joined by ` & ` must **all** match. Over-specifying groups is the usual reason a model translation fails the self-test.
- Alternatives are literal: no regex characters. Write both spellings (`color|colour`).
- `~ trap` flags a known mistake when the spec fails; `~~ trap` flags it before the spec is tried.
- `-` leaves a chunk unscored in the reading direction but still shows its grammar note — use it for bare connectives like *et*, which cannot be tested on their own in English. Write `- and` to give the chunk an English cue for the composition direction, which still grades it.
- Grammar tags must exist in `js/grammar.js`.

Before committing, run `node tools/lint-specs.js --write` and `node tests/selftest.js`.

## About the texts

The Latin was checked against the Perseus Digital Library with `tools/verify-latin.py`, which needs a local copy of the corpus symlinked at `tools/.corpus`. 249 of the 275 sentences match Perseus exactly. The rest are listed with a reason in `tools/verify-skip.txt`: passages whose ids begin `nc-` (Vulgate, Augustine, Boethius, Descartes, Newton) are not in that corpus and were checked by hand, as were a handful of places where Perseus prints an editorial variant. Proofread against a standard edition before relying on any of it. Spelling follows the usual classroom convention (`u`/`v`, `i`/`j` normalized).

English explanations, hints and model translations are original to this project. MIT license for code and original content.
