# Latin Lab

Practice Latin by translating real passages from Caesar, Cicero, Tacitus, Pliny, Livy, Sallust, Virgil, Ovid, Horace, Catullus, Lucretius, Juvenal and more. Write your own English translation and the lab marks it **chunk by chunk**, shows exactly which parts went wrong, and explains *why* (tense, case, false friends, constructions).

- **200 passages, 273 sentences** across four difficulty tiers: Beginner (22), Intermediate (32), Advanced (43) and Expert (103, about half the library)
- **Local profiles**: pick a name (optional passcode), and your XP, streak and mistake journal are saved per profile in this browser. Export and import profiles as JSON. This is a convenience, not real security.
- Tap any chunk of Latin for a hint (costs XP; more at higher tiers)
- Every mistake is explained; correct chunks get a grammar note too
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

Push this folder to the `main` branch. In **Settings → Pages → Source** choose **GitHub Actions**. The workflow `.github/workflows/pages.yml` runs `node tests/selftest.js` and deploys. Site: `https://<user>.github.io/<repo>/`.

## File layout

- `js/ll.js`, `js/grammar.js`, `js/engine.js`: helpers, grammar notes, marking engine
- `js/app.js`, `css/styles.css`, `index.html`: the app
- `js/data/*.js`: the passages (batch files). After adding a data file run `node tools/update-index.js`, which rewrites the script tags in `index.html`.
- `tests/selftest.js`: checks ids, tiers, grammar tags, that every model translation scores 100% and nonsense scores 0%
- `tools/verify-latin.py`: checks the Latin against the Perseus corpus (see below)

## Adding a passage

In a file in `js/data/`:

```js
LL.add([
  LL.P("my-id", 3, "Title", "Author", "Work 1.1", "c. 50 BC", "h",   // level 1-4, 'h' history / 'f' fiction & poetry
    "Blurb for the library card.",
    [
      LL.S("Model English translation.", [
        // [latin chunk, spec, grammar tag, optional note]
        ["Latin chunk", "alt one|alt two|stem* & other|group", "pres", "optional note"],
      ]),
    ]),
]);
```

Spec rules: alternatives are separated by `|` and match whole words, unless they end in `*` (any ending, e.g. `start*`). Groups joined by ` & ` must **all** match something in the learner's answer. Do not use regex characters; write both spellings (`color|colour`). `~ trap` and `~~ trap` add known-mistake checks; `-` leaves a chunk ungraded. Grammar tags must exist in `js/grammar.js` or the self-test fails.

Learners can press **"My wording is right: count it"** (half XP), because keyword marking can miss valid phrasings.

## About the texts

Latin was checked against the Perseus Digital Library text with `tools/verify-latin.py` (needs a local copy of the corpus in `tools/.corpus`). Sentences not found there are listed with a reason in `tools/verify-skip.txt`. Passages whose ids begin `nc-` (Vulgate, Augustine, Boethius, Descartes, Newton) are not in that corpus and were checked by hand. Please still proofread against a standard edition. Spelling follows the classroom convention.

English explanations, hints and model translations are original to this project. MIT license for code and original content.
