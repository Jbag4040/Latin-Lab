# Latin Lab

Practice Latin by translating real passages from Caesar, Cicero, Tacitus, Pliny, Suetonius, Augustine, Apuleius, Virgil and Ovid. Write your own English translation and the lab marks it **chunk by chunk**, shows exactly which parts went wrong, and explains *why* (tense, case, false friends, constructions).

- 10 passages, 18 sentences, history and fiction/epic, three difficulty levels
- Tap any chunk of Latin for a hint (costs XP)
- Every mistake is explained; correct chunks get a grammar note too
- **Mistake Journal** tracks accuracy by skill (vocabulary, verb forms, cases, constructions) and lists chunks to review
- XP, ranks (Tiro → Imperator) and a daily streak, saved in your browser only
- Light and dark mode, works on phones
- Static site: plain HTML/CSS/JS, no build step, no server, no tracking

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly from disk also works in most browsers.)

## Put it on GitHub Pages

1. Create a new GitHub repository and push this folder to the `main` branch.
2. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push (or re-run the workflow). The included workflow `.github/workflows/pages.yml` runs the content self-test and then deploys. Your site appears at `https://<your-username>.github.io/<repo-name>/`.

Prefer no Actions? Choose **Deploy from a branch → main → / (root)** instead; the `.nojekyll` file is already included.

## How the marking works

Each sentence is split into *parts* (a verb, a noun phrase, a clause). Every part has:

- `accept`: a regular expression for acceptable English renderings
- `mistakes`: known traps, each with an explanatory message (wrong tense, wrong person, `appello` ≠ "appeal", ablative of respect read as "by", `hic` as "here" …)
- `why`: the grammar explanation shown after checking
- optional `tips`: style notes that never cost points

This is keyword-based, **not** a language model, so it can miss valid phrasings. Learners can press **"My wording is right: count it"** (worth half XP). Treat it as a strict but fair study partner, not an examiner.

## Add a passage

Edit `js/passages.js` and append an object to the array. Minimal shape:

```js
{
  id: "my-passage",              // unique, URL-safe
  title: "Friendly title",
  author: "Seneca", work: "Epistulae 1.1", date: "c. AD 63",
  type: "history",               // "history" or "fiction"
  level: 2,                      // 1 beginner, 2 intermediate, 3 advanced
  blurb: "One or two lines for the library card.",
  setup: "Context shown before the first sentence.",
  afterword: "Shown when the passage is finished.",
  sentences: [{
    id: "sen-1",                 // unique across the whole file
    model: "A model English translation.",
    parts: [
      { la: "Ita", hint: "ita: so, thus.", concept: "so",
        cat: "vocab",            // vocab | verb | case | syntax
        accept: /\b(so|thus)\b/,
        mistakes: [{ first: true, re: /\bit\b/, msg: "Ita is an adverb, not a pronoun." }],
        why: "Explanation shown after checking." },
      // …more parts, in Latin word order
    ],
    tests: [{ ans: "A deliberately wrong answer", wrong: [0] }]  // optional regression test
  }]
}
```

Then run the self-test:

```bash
node tests/selftest.js
```

It checks that every model translation scores 100%, that gibberish scores 0%, and that each `tests` entry flags the parts it claims to. The GitHub workflow runs this on every push, so a broken passage can't be deployed.

Tips: `first: true` mistakes run *before* `accept` (use them for traps where the right and wrong answers overlap, e.g. a wrong person: `he came` also contains `came`). Use lookaheads like `/^(?=.*\bchain)(?=.*\brattl)/` when a part needs two ideas present in any order.

## A note on the texts

The Latin is ancient and in the public domain. It was typed out by hand rather than machine-copied from an edition, so **please proofread each passage against a standard text** (for example [Perseus](https://www.perseus.tufts.edu/) or [The Latin Library](https://www.thelatinlibrary.com/)) before relying on it, especially the longer Pliny line and the Apuleius passages. Spelling conventions (`u`/`v`, `i`/`j`) are normalized to the common classroom style. Corrections are very welcome.

English explanations, hints and model translations are original to this project.

## License

MIT for the code and original English content (see `LICENSE`).
