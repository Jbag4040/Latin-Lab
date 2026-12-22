# Latin Lab

Practice Latin composition against real passages from Caesar, Cicero, Tacitus, Livy, Sallust, Pliny, Suetonius, Virgil, Ovid, Horace, Catullus, Lucretius, Juvenal and others. **You are given the English and you write the Latin**, and the lab marks it **chunk by chunk** against what the author actually wrote: which words are missing, which are the right word in the wrong form, and why.

- **199 practice passages** in the four difficulty paths: Beginner (22), Intermediate (32), Advanced (43), Expert (102 — about half)
- **Books**: a whole work read in order, page by page. Apuleius' *Golden Ass* is complete through Book 3 — **206 pages, 412 paragraphs, 77,220 letters of Latin**, every one matched against Perseus.
- **Colloquia**: 50 listening-and-answering dialogues in five sections, 250 turns, six selectable voices
- **Speaking journey**: 24 cities in 6 legs, 480 pronunciation drills scored from spelling
- **Vīa Rōmāna**: the whole lab ordered into a 12-stage course with its own rewards
- **Local profiles**: pick a name, optionally set a passcode, and XP, streak and mistake journal are kept per profile in that browser. Export and import as JSON. This is a convenience, not security.
- **Both directions.** English → Latin is the default; a toggle above the answer box switches to Latin → English for reading practice. Progress and XP are tracked separately for each, because composing a sentence is not the same achievement as reading it.
- Tap any chunk for a hint (costs XP; more at higher tiers)
- Every mistake is explained; correct chunks carry a grammar note too
- **Cross-device progress**: signed into the shared account, Latin progress follows you between devices
- **Reading mode** for the books: the Latin as prose, tap any word for its clause's sense and grammar, nothing scored
- **Mistake Journal and review queue** — accuracy by skill, and every missed chunk put on a spaced-repetition ladder that brings it back tomorrow, then at widening gaps
- XP, ranks (Tiro → Imperator) and a daily streak
- Light and dark mode, works on phones
- Static site: plain HTML/CSS/JS, no build step, no server, no tracking

## Audit

Run on 21 December 2026 against the whole program. Everything below is a measured figure,
not an estimate; reproduce it with the commands in each row.

### Content

| | |
|---|---|
| Practice passages | 199 — Beginner 22, Intermediate 32, Advanced 43, Expert 102 |
| Book pages | 206 across three books |
| Sentences (composing units) | 686 |
| Graded chunks | 3,744 |
| Conversations | 50 in 5 sections — 250 turns, 1,000 reply cards |
| Reply cards with a feminine form | 21 across 5 dialogues |
| Speaking drills | 480 items across 24 cities in 6 legs |
| Plan stages | 12 in 4 regions |
| Device voices | 6 personas |
| Routes | 16 |

### Text fidelity

The whole of *The Golden Ass* in the lab is machine-compared to Perseus, letter by letter,
with punctuation and case stripped. Every book matches exactly.

| | Pages | Paragraphs | Letters | `tools/book-coverage.js` |
|---|---|---|---|---|
| Book 1 | 58 | 116 | 23,352 | exact match |
| Book 2 | 70 | 140 | 28,653 | exact match |
| Book 3 | 78 | 156 | 25,215 | exact match |
| **Total** | **206** | **412** | **77,220** | |

`tools/verify-latin.py` checks every sentence in the lab, books and practice passages
alike: **644 verified, 0 not found, 42 skipped.** The 42 are listed with a reason in
`tools/verify-skip.txt` — 25 are texts outside the Perseus corpus (Vulgate, Augustine,
Boethius, Descartes, Newton) checked by hand, and **17 are places where Perseus prints a
corruption or an editorial variant and the lab prints the standard reading**: 2 in Book 1,
6 in Book 2, 9 in Book 3. Each is named in the skip list and in the coverage tool's
`FIXES` table, so the divergence is deliberate and auditable rather than silent.

### Tests

Fifteen suites, **17,559 assertions**, all green, all fifteen run in CI before Pages will
deploy. A failing suite skips the deploy rather than shipping a broken site.

`npm test` runs everything — the suites, both generated manifests, the dictionary and the spec
linter — and finds the suites rather than listing them, so a new one is picked up the moment
it exists. `selftest` also asserts that every suite is named in the workflow: `readtest` and
`glosstest` were each written, passing and absent from CI for days, with the deploy green the
whole time. A test nobody runs is worse than no test, because it looks like coverage on the
way past.

| Suite | Checks | Covers |
|---|---|---|
| `selftest` | 3,471 | every model answer grades 100%, spec/tag validity, duplicates, the length guard from both sides |
| `talktest` | 9,687 | Colloquia: one correct option per turn, syllable pins, speaker pronouns, section table |
| `journeytest` | 1,753 | speaking journey: syllable and stress pins for all 480 drills, metre of the verse cities |
| `plantest` | 655 | every plan requirement exists and is finishable; the gate opens at all twelve steps |
| `readtest` | 460 | reading mode rebuilds all 412 paragraphs word for word; every chunk has a gloss |
| `booksindextest` | 440 | the books manifest matches the real pages, ids and counts; the books stay out of the eager load |
| `contentindextest` | 104 | the plan measures the same from stubs as from the real Colloquia and journey data |
| `synctest` | 45 | the cross-device merge never loses work, and is stable when fed its own output |
| `glosstest` | 43 | the per-word dictionary resolves through the key the view uses, and stays in step with the text |
| `verbtest` | 294 | conjugation tables and the techniques on the verb sheet |
| `phontest` | 171 | spelling → IPA → syllables → stress, including the glide rules |
| `nountest` | 167 | declension tables and the noun/adjective sheet |
| `voicetest` | 126 | voice assignment across whatever voices a device reports |
| `reviewtest` | 81 | the review ladder, the same-sitting guard, queue order, migration |
| `speaktest` | 62 | envelope, syllable-nucleus detection, rhythm scoring |

Three further gates run outside the suites:

- `tools/lint-specs.js` — **0 of 3,647 specs carry a redundant alternative.** Dead
  alternatives are not harmless: they make a spec look stricter than it is.
- `tools/spec-probe.js` — a bench for one spec at a time: what it wrongly accepts, and
  whether a proposed replacement still passes the chunk's own model.
- `tools/audit.js` — content-quality warnings, below.
- A headless contrast sweep over every route in both themes — **0 low-contrast pairs,
  no page errors.**

### Known content warnings

`tools/audit.js` reports **18 warnings across 686 sentences (2.6%)**, down from 56. These
are suggestions, not failures; none blocks CI.

| Kind | Count | What it means |
|---|---|---|
| `TINY` | 16 | a graded chunk is a single short word, so it is nearly free |
| `LONG-MODEL` | 1 | the English is long relative to the Latin shown |
| `DUP-OPEN` | 1 | two passages open with the same words |

`LOOSE` (15), `LOOSE-LA` (3), `SOUP` (13) and `BLOAT` (7) were all closed; how is set out
below. The 16 `TINY` findings are deliberate: in a two-word Latin line a one-word chunk is
the correct unit, and merging them would make the drag-and-drop worse rather than better.

**`BLOAT` — 7 to 0.** A chunk was flagged when one group of its spec listed more than
twenty alternatives. One of the seven was the rule's own fault: `ghost3` uses a hand-written
regex that requires the word *hair* within twenty-five characters of a bristling word, which
is about as tight as a spec gets, and counting its alternations the same way read it as
wide open. The rule now applies only to specs the engine generated from a spec string,
where every `|` really is one more thing the chunk will accept.

The other six were real, and the same thing was wrong with each: a long list is where a
gloss belonging to some *other* sense of the word goes unnoticed. `ab integro` had picked up
*untouched*, *intact*, *whole* and *fresh*, which gloss the adjective *integer* and not the
phrase; *lustrabunt* had *light up* and *illuminate*, a true sense of *lustrare* but not of
shadows crossing a mountain; *praelata* had a bare *before*, which matches almost anything;
and *student* accepted *study*, which is the false friend the chunk exists to catch.

`tools/spec-probe.js` was the bench. It reports which other passages' models a spec wrongly
swallows and whether the chunk's own model still passes, so each trim could be checked both
ways before it was written: wrongly-accepted models fell from 16 to 9, and the nine that
remain all turn on a gloss that has to stay — *charming* for *venustus*, *again* for *ab
integro*. Eighteen hand-written answers were then run against the new specs, six of them
answers that ought now to fail, and all eighteen behaved.

#### How the grading holes were closed

**`LOOSE` — 15 to 0.** A spec was flagged when it accepted a quarter or more of other
passages' model answers. In every case the breadth came from one or two alternatives doing
far too much work: `ego certe` accepted a bare `I`, so it matched 41% of the corpus;
`petebam` accepted `go*`, which catches go, goes, going and gone; `apud me` accepted
`in` + `my`. Narrowing those — `I` **and** an emphatic word together, `make for` rather
than bare `go`, `at my` as a phrase — took the worst from 48% to 1% without any model
answer ceasing to pass. `tools/spec-probe.js` was written for this: it reports what a spec
is wrongly accepting and whether a proposed replacement still passes the chunk's own model,
which is the thing a tightening must never break. It caught two attempts of mine that did
break it.

**`LOOSE-LA` — 3 to 0.** All three were the word *et*. They turned out to be a real
inconsistency rather than a content problem: a chunk marked ungraded with `-` was skipped
when translating into English but still graded when composing into Latin. There are seven
such chunks in the whole corpus and every one is a bare connective — *et*, *est*, *sed* —
so the point was free, and a free point inflates the score it is added to. `-` now means
ungraded in both directions.

**`SOUP` — 13 to 0, by length rather than by spec.** A bag of the 75 commonest English
words scored 50% on most of the short epigrams and 100% on *Immo homines.* No spec can
defend against this: *immo* really does mean "no", so refusing "no" would mark a correct
answer wrong. What gives such an answer away is not which words it contains but how many.
The engine now treats an answer longer than three times the model plus four words as not an
attempt: the chunk-by-chunk marking is still shown, but nothing is scored, no XP is awarded
and nothing reaches the review queue until it is cut down. The shortest model in the lab is
four words, giving a limit of sixteen there; the median is 37 words, giving 115. Both sides
are asserted in `selftest`: the bag must be caught on every sentence where it would
otherwise score, and **no model answer anywhere in the lab is rejected by the guard** — a
guard set too tight would silently mark correct work as uncounted, which nobody would
report as a bug, they would just leave.

### Known limitations

These are design limits or unfinished work, stated rather than hidden.

- **The learner's own Latin assumes a man.** Six correct answers across five dialogues
  (`apud-medicum`, `ad-ianuam`, `ad-delectum`, `sub-fenestra`, `de-rumoribus`) use a
  masculine form for *you*. Some of it is unavoidable — a legionary recruit at a levy is
  necessarily male — but most of it is not, and offering feminine agreement is the one
  outstanding change to Colloquia.
- **No Latin speech recogniser or Latin voice exists.** Pronunciation is scored against
  the pronunciation derived from spelling, and the six voices are the device's own
  Italian and Spanish voices at different pitches. The page says so rather than implying
  six recorded actors.
- **The sound-by-sound model cannot be exercised here.** `huggingface.co` is blocked from
  the build sandbox, so only the failure path has been tested against the real block.
- **Progress is per-browser.** Profiles live in `localStorage`. The shared account syncs
  sign-in with Linux Lab, but the Worker's `progress` table is Linux-Lab-shaped, so Latin
  progress does not follow you to another device.
- **Everything loads eagerly** — 45 scripts, 622 KB of JavaScript gzipped, 18 of those
  files being passage data. Fine on a desktop, heavier than it needs to be on a phone.
  Splitting the book data out behind the route that needs it is the obvious next
  improvement.
- **This audit found three stale claims in this README** — a duplicate empty `## Colloquia`
  heading, a passage count 232 short, and a Perseus figure quoting 297 sentences when
  there are 686. All three are fixed above. The lesson is that prose does not have a test
  suite; treat any number here as true only as of the date at the top of this section.

### Not debt

A grep for `TODO`, `FIXME`, `XXX` and `HACK` returns 10 hits. All ten are the word
`HACKS`, the name of the learning-techniques feature on the two cheat sheets. There are no
abandoned markers in the source.

## The grammar reference

Two pages under one **Grammar** nav entry, switched by the tabs at the top of each:
`#/verbs` and `#/nouns`.

`#/nouns` covers all eleven declension models, the five kinds of adjective, comparison and
adverb formation, the six pronouns worth knowing whole, what each case is actually for with
a Latin example and a translation, and twelve techniques. `js/nouns.js` holds the ending sets
and `decline()` assembles them, the same way the verbs page works. The third declension
nominative singular is unpredictable, so it is always given explicitly; `decline()` also
propagates an explicit nominative into the vocative, and into the accusative of a neuter,
which is what one-termination adjectives like ingēns need.

```
node tests/nountest.js
```

## The verb cheat sheet

`#/verbs` is a reference page: full paradigms for all five conjugation models, the non-finite
forms, the irregular verbs, sequence of tenses, and a set of learning techniques.

The paradigms are **generated**, not typed. `js/verbs.js` holds stems and ending sets, and
`build()` assembles about five hundred forms from them. Typing them out by hand invites the
tables to drift out of agreement with each other; generated, a correction to one ending set
fixes every table at once. Macrons are marked here even though the reading passages are not
macronised — a chart that cannot tell amābō from amabō is not much use.

Consistency is not correctness, though: one wrong ending set would yield a column of
consistent nonsense. `tests/verbtest.js` pins every ending set to forms written out by hand,
and covers the awkward corners (the b-future against the e-future, participle agreement in
the compound passives, perfect subjunctive against future perfect indicative).

```
node tests/verbtest.js
```

The page prints: `@media print` drops the banner, the jump nav and the conjugation picker,
and keeps cards from breaking across pages.

## Speaking practice

`#/speak` records you saying a line and tells you whether you said it right. There is no
speech recogniser for Latin, so nothing here asks one to exist. Instead the lab works out
what the line *should* sound like and measures the recording against that.

`js/phon.js` turns Classical spelling into phonemes, divides the word into syllables and
places the stress. Latin is regular enough that all three follow from the letters: the
digraphs and the consonantal i, the muta cum liquida rule that keeps *ténebrae* off its
penult, and the heavy/light test that decides between penult and antepenult. It needs
macrons, which is why this section drills a curated phrase set rather than the reading
passages — those are unmacronised Perseus text, and without vowel length the stress cannot
be computed at all.

`js/speak.js` has two scoring layers.

**Rhythm and stress** is the default and needs no network. A short-term RMS envelope turns
the recording into loudness over time; syllable nuclei appear as peaks, so they can be
counted, and the loudest one is taken as the stressed syllable. That catches the two
mistakes that matter most — the wrong number of syllables, and the stress in the wrong
place — and the page draws the envelope so a disputed count can be checked by eye.

Stress is graded on single words only. In a phrase each word carries its own stress and
which one a speaker leans on hardest is emphasis, not error; grading the loudest syllable
of a whole phrase would fail correct readings, so it isn't done.

**Sound by sound** is opt-in. `onnx-community/wav2vec2-lv-60-espeak-cv-ft-ONNX` runs in the
browser through transformers.js and emits eSpeak IPA phones. It was never trained on Latin
and does not need to be: the lab supplies the expected phones from the spelling, so the job
is alignment against a known target rather than open recognition. 318 MB on first use
(`onnx/model_quantized.onnx`), then cached; free, no key, no server. Length and stress
marks are stripped before comparison, because quantity is layer one's business.

Note that this does **not** go through the `automatic-speech-recognition` pipeline, even
though the model card suggests it. That pipeline builds an `AutoTokenizer`, which needs
`tokenizer.json` — the fast-tokenizer format. A wav2vec2 CTC model has no fast tokenizer;
its vocabulary is a flat symbol list in `vocab.json`, and that repo ships `vocab.json`,
`tokenizer_config.json` and `special_tokens_map.json` but no `tokenizer.json`. The pipeline
therefore 404s before it ever reaches the weights. `js/speak.js` instead loads
`AutoModelForCTC` directly, normalises the waveform to zero mean and unit variance (which
is what lv-60 was trained on), and does the greedy CTC decode itself against `vocab.json`
— blank is `<pad>`, id 0. That needs no tokenizer, and it is the better shape for the job:
we want to know which sounds came out, not to read back a transcript.

The decode and the normalisation are pure functions and are covered by `speaktest.js`
against hand-built frames, so the rule being applied to the logits is tested even though
the logits themselves need the download.

Nothing is uploaded and nothing is kept. The audio is decoded, measured and dropped.

```
node tests/phontest.js     # syllabification and stress, against words not in dispute
node tests/speaktest.js    # the nucleus detector, against synthetic speech-shaped audio
```

`speaktest.js` builds signals whose syllable count is known by construction — voiced bursts
separated by quieter gaps — so the detector can be checked without a microphone. It covers
held long vowels (one nucleus, not two), quiet unstressed syllables (still counted), and
silence (no syllables at all, rather than one imaginary one).

The model layer cannot be exercised offline and is written to fail soft: if the download or
the pipeline fails, the page says so and the rhythm checks carry on working.

## The journey

`#/speak` is a route through the empire: 24 cities in 6 legs, each city one lesson, each
opening when the one before it is cleared. `#/speak/<city>` is a lesson, `#/speak/practice`
the older free drills.

The curriculum is ordered by what the grader can actually mark. Layer 1 marks syllable
count and stress and needs no download; layer 2 marks individual sounds and needs the
model. So quantity and the stress rule come first — they are gradeable for everyone, and
the stress rule depends on vowel length anyway — and the consonant lessons follow. A city
declares `graded: "sounds" | "rhythm" | "both"`, and a sounds lesson prints a line saying
the sound itself is only machine-checked with the model loaded. It still marks the rhythm:
the subject needing the model is no reason to stop marking what can be marked.

| Leg | Cities | Teaches |
| --- | --- | --- |
| I Latium | Roma, Ostia, Tibur, Praeneste | vowels, quantity, diphthongs, syllables |
| II Via Appia | Aricia, Anxur, Capua, Beneventum | the stress rule, in its three branches |

Leg II follows the stops Horace made in *Satires* 1.5, the one Roman road trip we have a
first-hand account of. Its four cities split the stress rule the way the rule itself
splits: two syllables take the first (Aricia); three or more take the penult when it is
heavy, which happens either by a long vowel (Anxur) or by a closing consonant (Capua); and
a light penult throws the stress back one further (Beneventum), including the muta cum
liquida cases where a stop plus l or r runs forward and leaves the penult open.
| III Graecia | Brundisium, Dyrrachium, Athenae, Corinthus | the consonants, and the Greek layer |

Leg III is the first run of "sounds" lessons, and every word in it is chosen so its stress
follows a rule already taught on the Via Appia: the point is to put an unfamiliar sound
into a shape the learner can already hold. Brundisium does the single most useful consonant
rule in Latin (c and g never soften), Dyrrachium does v-as-w and consonantal i, Athenae the
Greek aspirates, and Corinthus the two letters Rome added to the end of its alphabet to
spell Greek with — plus `gn` as /ŋn/ and `x` as /ks/.
| IV Oriens | Ephesus, Antiochia, Alexandria, Cyrene | longer words, prefixes, enclitics |

Leg IV put real work into `js/phon.js`. An enclitic — `-que`, `-ne`, `-ve` — drags the
accent onto the last syllable of its host whatever that syllable weighs, so *arma* plus
*-que* is ar-MA-que though *arma* alone is AR-ma. That cannot be read off the spelling:
*quoque*, *neque*, *atque*, *itaque*, *dēnique*, *undique*, *bene*, *grave* all end the
same way without being compounds, and a suffix test would wreck every one of them.

So the join is marked in the source with `=`, as in `arma=que`. The mark is for the
analysis only and never reaches the reader, because what gets displayed is the syllables,
which are cut from the cleaned text. `Phon.word()` reports `enclitic: true` when it fires.
Alexandria's lesson puts both kinds side by side — *itaque* against *armaque* is the whole
point of the city.
| V Africa and Hispania | Carthago, Madauros, Gades, Corduba | phrases, elision, breath groups |

From Carthago on, items are phrases and sentences, so only the syllable count is graded —
in a phrase, which word a speaker leans on is emphasis rather than error.

Madauros teaches elision, which is the one thing about connected Latin that changes what
the lab counts: a word ending in a vowel, a diphthong, or a vowel plus m loses that ending
before a word beginning with a vowel or h, and the line comes out a syllable shorter than
the spelling. Marked in the source with `_`, as in `multum_ille`. Unlike the enclitic join
this *is* readable from the spelling, but it stays explicit because elision is a convention
of verse and careful speech rather than a law: the same two words may be said either way in
prose, and the lab should test what the lesson asked for.

`Phon.elidable(a, b)` says whether a join is legal, and `journeytest.js` checks every mark.
That caught two of my own: `mors_est` and `līber_est`, where the first word ends in a
consonant so nothing is lost. Without the check the engine just glued them into `morsest`
and divided wrongly — and both happened to yield the right *total*, so the error would have
survived a count-based test.
| VI Reditus | Verona, Mantua, Arpinum, Roma | verse, prose rhythm, the return |

Verse is where the whole journey pays off: it is built not from stress but from quantity,
the long and short syllables Leg I spent four cities on, and it will not come out right
unless Leg V's elisions are made too. A city with a `metre` shows the weight of every
syllable above the text (— heavy, ∪ light), worked out from the macrons the same way the
stress is, and suppresses the stress underline, because marking the accent under every word
would contradict what the lesson says about it.

The metre check in `journeytest.js` is the strongest test in the project. An item marked
`line: true` in a city with a metre must come out to the right length — eleven syllables for
a hendecasyllable, twelve to seventeen for a hexameter — and it only lands there if the
macrons are right *and* every elision has been marked. On its first run it caught five bad
lines: two that were not hendecasyllables at all, one missing elision, one line where I had
marked two elisions that were both illegal, and a typo (`nequeeō`) that pushed a hexameter
to eighteen syllables.

Madauros, Corduba and Arpinum are chosen for who lived there: the lesson is reading
Apuleius, Seneca and Cicero aloud. Madauros ties back to the Golden Ass the lab already
reads. Places the road passes without stopping — Formiae, Tarentum, Delphi and the rest —
are drawn as small marks; one whose city is not on the road yet is simply not drawn, so a
half-built route never shows a waypoint beside a road that does not exist.

### The map

Cities sit at their true longitude and latitude through an equirectangular projection
squeezed by cos(38°), so the road has the shape it really had.

The coastline is real. `tools/build-map.js` takes Natural Earth 1:10m land (public domain,
via the `world-atlas` npm package), clips it to the map's extent with Sutherland–Hodgman,
projects it with the same function `js/journey.js` uses for the cities, simplifies it with
Douglas–Peucker and writes `js/journey-map.js`. The output is checked in, so the site keeps
its no-build-step promise and has no run-time dependency; re-run the tool only to change
the resolution or the extent. 86 landmasses, about 3,400 points, 40 kB.

The first version was a coastline I drew from memory — about a hundred points for the whole
Mediterranean. It read as roughly the right shape at a glance and fell apart on inspection.

Classical region names (HISPANIA, GRAECIA, AEGYPTVS …) are placed by hand in open country.
Their boxes seed the label-collision list, so city labels steer around them.

The map does not zoom to a leg. It used to, and that was wrong twice over: Latium's four
cities sit within half a degree of each other and still collided at any useful zoom, and a
coastline this coarse is honest at basin scale and merely crude close up. So the map shows
where you are in the empire and the list underneath does the navigating. Labels are placed
only where they fit — four names stacked on one another is worse than none, since the dot
still marks the place and the list names it.

### Clearing a city

Seven items in ten, counted on syllables and stress. Not ten in ten: the grader hears
syllables, and a cough or a clipped recording should not strand anyone on a city they can
plainly say. Progress lives in the profile beside everything else, so it follows the
account.

### A bug the pins caught

Writing Leg II turned up a real error in `js/phon.js`: `deus` came out as one syllable.
Both `eu` and `ei` were in the diphthong table unconditionally, and in Latin they are
diphthongs in only a handful of words — interjections and Greek borrowings. Everywhere
else the vowels are separate: *deus*, *meus*, *eunt*, every `-eus` adjective, *meī*, *deī*.
Treating every `eu` as one sound mis-syllabified a large slice of the language.

They are now diphthongs only for an explicit list (`heu`, `seu`, `neu`, `deinde`, stems
`neut-`, `eur-` and friends) checked by `Phon.rareIsDiphthong`. `ae`, `au` and `oe` keep
their unconditional treatment, which is right: those really are diphthongs wherever they
meet, and the exceptions are written with a diaeresis. `phontest.js` pins both directions.

Adding to that list is cheap and safe precisely because every drill item is pinned — an
omission fails a test rather than quietly teaching the wrong stress.

### Macrons are the risk

Every drill item is macronised, and an unmarked vowel is a claim that it is short, not an
omission — `js/phon.js` reads it that way and places the stress accordingly. A macron I
leave off makes the lab mark a *correct* pronunciation wrong, which is the worst failure
this feature can have and a silent one.

So `tests/journeytest.js` writes out the syllable division and stressed syllable of every
single item by hand, from the rule, and checks them against what the engine derives. It
also fails a stale pin for an item that no longer exists, an item with no gloss, a contrast
pointing at a word that is not in the same city, and — the subtle one — a minimal pair
whose two halves are rhythmically identical sitting in a lesson that claims to mark it.
That last check is what keeps Ostia honest: `malus` and `mālus` are both two syllables
stressed on the first, so layer 1 cannot tell them apart, and the lesson has to say so
rather than award a false pass.

```
node tests/journeytest.js
```

## What the browser downloads

Deferring the books cut the first load roughly in half:

| | Scripts | Raw | Gzipped |
|---|---|---|---|
| Before | 48 | 1,794 KB | 636 KB |
| After | 34 | 678 KB | **242 KB** |

Four bodies of content came out of the eager load, each wanted on one route and nowhere else:
the three Golden Ass books (302 KB gzipped, 47% of everything the site shipped), `js/talk-data.js`
(43 KB, Colloquia), the speaking journey's map and six leg files (38 KB), and the views that
draw Colloquia and the journey together with the pronunciation engine and voice picker behind
them (38 KB, none of it wanted outside those two routes). Each now arrives the first time its
own route asks.

A bundle is only ready when both halves of it are here. The data arrives before the view that
draws it, so a readiness check that looked at the data alone would call a half-finished
download finished and render "failed to load" over a perfectly good one — `haveBundle` asks for
the view global too.

What could not be deferred is knowing the books exist. `js/data/books-index.js` — generated by
`tools/build-books-index.js`, 2.4 KB gzipped — carries each book's metadata and, for each page,
its id and how many composing units it holds. That is deliberately enough to answer the two
questions the rest of the app asks about a book it has not loaded:

- **How far through am I?** Sentence ids are `<page id>.<n>` and progress is keyed by sentence
  id, so the shelf scores a book correctly without a page of it in memory.
- **Does this sentence exist?** The review queue drops entries whose sentence it cannot find.
  Without the manifest, a chunk you missed on page 40 of Book 2 would vanish from the queue
  until you happened to open Book 2 — and a review count that falls when you reload looks
  exactly like lost work. The queue counts from the manifest and fetches the book when the run
  reaches it.

A manifest is a second copy of facts the data files already hold, and a second copy drifts.
`tests/booksindextest.js` checks every id and count against the real passages, and
`tools/build-books-index.js --check` runs in CI so forgetting to regenerate fails the build.

Colloquia and the journey needed the same treatment for a less obvious reason. Via Rōmāna asks
how many conversations are in a group and how many cities are on a leg, and it asks on its own
page, which loads neither. Deferred without a manifest the plan would have reported every one
of those tasks as 0 of 0 and quietly called them finished. `js/data/content-index.js` —
generated, 2.3 KB gzipped — carries each group's dialogue ids and each city's leg, position and
item count, and registers stubs that the real data replaces in place when it arrives.

The item count is the number that matters and the one that would fail silently. A city is
cleared when answers given reach `ceil(items × 0.8)`, so a city stubbed with half its items
would report itself finished halfway through, open the next stage early, and log nothing.
`tests/contentindextest.js` loads the stubs in a child process with no leg file present and
checks every city needs the same number of answers stubbed as loaded.

What is left in the eager load is code rather than content: the four view modules behind
Colloquia and Speaking are about 37 KB gzipped and could follow the same path, taking the first
load to roughly 240 KB.

## Cross-device progress

Signed into the shared account, this lab's state also lives on the account server, so a
passage finished on a laptop is finished on a phone.

The server stores it as **one opaque blob per lab** — `labs.latin` in the `progress` table —
and never looks inside. Latin Lab's state is a different shape from Linux Lab's and will change
again; a column per lab, or a worker that knows what a passage score is, would make every
change to a lab a change to the database. What the server does enforce is that a blob never
goes backwards: a PUT carrying an older timestamp than the stored one is ignored for that lab,
so a device that has been offline for a week cannot overwrite what was written yesterday.

Reconciling two live versions is `js/sync.js`, where the fields mean something. Best scores
take the higher — a best score is already a maximum, so that is not a policy, it is what the
field means. XP and streak take the larger, visits and first-completions the earlier timestamp,
and the difficulty path follows whichever version was written last, since dropping to an easier
path is a choice and "take the higher" would silently undo it.

The rule that cost the most to learn is that **a merge must be stable when handed its own
output**. The first version added miss counts across devices, which is the truer answer for a
genuine divergence and quite wrong here: a merge happens every time the lab opens, the same
record comes back round, and a chunk missed twice went 2 → 4 → 7 → 11 over four ordinary syncs.
Nothing failed and nothing was logged; the journal simply began calling it the worst chunk in
the lab. Counters take the larger of the two now, and `tests/synctest.js` merges a result with
itself five times and asserts it does not move. It also checks, across 300 random pairs, that a
merge never returns less work than it was given and never depends on which device asked first.

It is best-effort throughout. The lab works signed out, offline, and against a server that is
down, and in each case the sync does nothing at all — progress is in this browser either way,
and interrupting somebody's practice to report a failed sync would be worse than the failure.

## Reading mode

Every page of the three books is stored the way a practice passage is: paragraphs cut into
graded chunks, each carrying an English sense, a grammar tag and a note. That is the right
shape for translating a page and the wrong shape for reading one, and until now translating
was the only thing on offer — all 412 paragraphs of it, for XP. Fine as an exercise, poor as
a way to read a novel.

`#/read/<page>` is the other way through. The Latin runs as continuous prose, every word is
tappable, and a tap opens that word's clause underneath the paragraph with its English sense,
its grammatical label and the note behind it. Two toggles: the English under each paragraph,
and marks showing where one clause ends and the next begins. Both are off by default and
remembered for the session only — how somebody wants to read one book this evening is not a
standing preference, and writing it to the profile would also mean reading mode wrote
something, which is exactly what it promises not to do.

**Nothing here is scored or recorded.** No XP, no best score, no streak, no review entries.
That is what lets the glosses be free: the lab charges XP for hints, and that cost is what
keeps a hint honest, so a free gloss inside a scored attempt would quietly empty it out.
Keeping reading mode wholly outside the scoring means the practice path does not have to
defend itself against it. `Translate this page →` sits in the toolbar for anyone who wants
to switch.

### Two glosses, at two grains

A tap answers twice.

**The word**, from `js/data/gloss-book-*.js`: its dictionary headword, every way the form can
be parsed, and what it means. Generated by `tools/build-gloss.mjs` from
[Whitaker's Words](https://archives.nd.edu/whitaker/words.htm) — a public-domain Latin
dictionary and morphological analyser of 39,000 entries — through the MIT-licensed TypeScript
port on npm. **98% of the vocabulary resolves**; the rest is almost entirely proper nouns
(*Byrrhaena*, *Thelyphron*, *Thessaliae*), which the panel says so about rather than showing a
blank.

Nothing in it is invented or chosen. Latin forms are ambiguous — about a third of the words in
these books read more than one way — so every reading the analyser found is shown, commonest
first by the dictionary's own frequency grade. That grading matters: without it `conservi`
offers a rare late verb before "fellow-slave", which is the one Apuleius meant.

**The clause**, from the chunk an author already wrote: its English sense, its grammatical
label and the note behind it. Tapping a word highlights every word of its clause, so the
second gloss's scope is visible as well as stated.

It runs at build time only; the lab is still a static site with no build step, and the
dependency stays in `tools/`. The three dictionary files are 1.1 MB raw and about 100 KB
gzipped each, fetched beside a book's pages the first time reading mode opens that book and
never in the eager load. Interning the ~180 distinct parse phrases and the headwords cut the
raw size by a third, which matters as much for parse time in the browser as for the wire.

### Why the clause gloss is still a clause

The obvious wish is to tap *horrenti* and be told it is the ablative singular of *horrens*.
This data cannot honestly support that, and it is worth saying why rather than quietly
shipping something coarser than it looks.

The word-level gloss above comes from a dictionary. The clause gloss cannot be split the same
way. A chunk's sense does decompose — `Ac dum is` carries "and / now + while / as + he / the
horse", three senses for three words, and lining them up would be right. But those groups
are written to match the **English** model in English order, and Latin word order is free. In
`ore in latus detorto` there are three senses for four words, and *in* has none of its own:
aligning positionally would gloss *in* as "twist / turn". A gloss that is confidently wrong
is worse for a reader than one that is honestly coarser, so a tap answers for the whole
chunk — five or six words on average, a clause — highlights every word of it, and says in
the panel how many words it is covering.

## Review — the spaced-repetition ladder

The lab always recorded mistakes. Every graded chunk you miss lands in `state.weak` under
`<sentence id>:<chunk index>`, and the journal listed the open ones. What it never did was
bring them back: a chunk was marked `resolved` the first time you got it right, which in
practice was thirty seconds later on the retry with the answer still on the screen behind
you. Getting something right while it is still in short-term memory proves nothing about
next week, so the flag was recording the wrong event, and the list was a pile you had to
remember to visit.

`js/review.js` replaces that flag with a schedule.

| Clean recalls in a row | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Days until it comes back | now | 1 | 3 | 7 | 16 | 35 | settled |

A miss drops a chunk to the bottom of the ladder, not one rung: somebody who has recalled
a chunk five times and then blanks does not know it, and dropping them one rung would keep
claiming they almost do. Six clean recalls, the last more than a month after the one
before, is as much as this lab can honestly claim to know, so past that a chunk stops
being scheduled and keeps its history.

Three decisions worth stating, because each could have gone the other way.

**A fixed ladder, not SM-2.** The well-known algorithms tune an ease factor per item from
a four- or five-point self-grade — again / hard / good / easy. There is no such grade
here: a chunk either matched its spec or it did not, and that is one bit. An ease factor
derived from one bit is a number with a decimal point and no information in it.

**The unit is the chunk; the queue is the sentence.** Mistakes are recorded per chunk,
which is the right grain for knowing what you are weak at, but you cannot practise half a
sentence — the grader marks a whole answer. So a sentence is due when any of its chunks
is, and answering it settles several at once. That is why a review run moves more than it
looks like it does.

**Answering again in the same sitting does not count.** A pass within ten minutes of the
last attempt clears the lapse and takes the chunk out of today's queue, but does not
advance the ladder: the point of the schedule is the gap, and there has not been one.
Without this the whole thing collapses back into the old flag, since the retry immediately
after a miss would graduate the chunk. `tests/reviewtest.js` pins it, including the case
of twenty passes inside one sitting leaving a chunk exactly where it started.

An override — "my answer is right, the grader is wrong" — counts as a recall on the same
terms, same-sitting rule included, so a sentence cannot be graduated by overriding it four
times running.

Records written before this existed carry a bare `resolved` flag and are migrated on load.
A resolved chunk is treated as settled rather than dragged back: the person was told it
was done, and resurrecting a few hundred of them on the strength of a change they did not
ask for would be a nasty thing to open the app to. An unresolved one becomes due now,
which is where it already was. Migration runs on every load and is a no-op after the
first.

`#/review` walks the due sentences one at a time, reusing the same `sentencePanel` as the
library so there is one grading path rather than two. The queue is snapshotted when the
run starts and held in memory, never saved: recomputing it between sentences would
reshuffle the list under you, because answering the first sentence settles its chunks and
shrinks the queue. The count beside **Review** in the header is the whole point of giving
it a place in the nav — a queue you have to remember to visit is a queue you do not visit.

## Via Rōmāna — the plan

`#/plan` is the course: everything in the lab except the books, put in the order it is
worth doing. Twelve stages named for Roman provincial capitals, in four regions, drawn as
a bubble diagram rather than a map — the order has nothing to do with distance, so a real
map would mislead. A stage opens when the one before it is cleared.

The stages are defined in `js/plan.js` entirely in terms of work recorded elsewhere:
passages answered at 80% or better in the composition direction, conversations cleared,
legs of the speaking journey finished, and four pages visited. The plan therefore stores
almost nothing of its own — only which of those four pages you have opened, recorded by
the router — and cannot drift out of step with the rest of the lab. Clearing a stage earns
an honour (the real Roman military decorations, in roughly their order of rarity, ending
with the grass crown); clearing a region earns a standard.

Between them the twelve stages require every conversation, every leg of the journey, both
cheat sheets, the gallery, the journal, and 55 of the level-four passages.
`tests/plantest.js` checks that each requirement points at work that exists and is
finishable, that no stage asks for less than one before it, and that doing the work
really does open the next gate.

The books are deliberately outside the plan. They are long-form reading rather than graded
practice, and pinning a chapter count to a stage would turn a pleasure into a chore.

## Colloquia

`#/talk` is a listening-and-answering module: fifty short dialogues, five turns each,
shown in five sections rather than one long list. The
other speaker says a line, you hear it, and you choose your reply by dragging a card into
the slot.

**Three ways in, not one.** HTML5 drag-and-drop does not work on touch screens — `dragstart`
never fires on a phone — so dragging is the enhancement and tapping is the mechanism. Every
option is a `<button>`: tap it, drag it, or focus it and press Enter. All three go through
the same `play()`.

**Word order is never the variable.** A drag-to-arrange exercise is the obvious thing to
build here and it would contradict the rest of the lab, which grades endings and explicitly
does not grade order. What you drag is a whole reply, and the twelve wrong replies in each
dialogue are wrong in their *forms*: a case the verb does not govern, a person that does not
match the question, an infinitive where a finite verb is needed, an adjective where the
adverb belongs. Every one carries its reason, the right answer included — being told which
card was correct teaches nothing.

The Latin shows from the start when no voice is installed that can read it, because
otherwise the exercise is impossible rather than hard; where there is a voice, the line is
hidden until you ask for it, and there is a "listen again without the text" at the end.

The first six are everyday business — the road, the inn, the baths, the market, the
doctor, the journey — and turn on cases and persons. The second six go further: imperatives
that may not be handed back (*In lūdō*), comparatives and superlatives (*Apud tōnsōrem*),
indirect questions and their subjunctive (*Ad portum*), wishes with *utinam* (*In cēnā*),
relative pronouns agreeing in gender and case (*Ad iānuam*), and purpose clauses with *ut*
and *nē* (*In templō*).

The third eight go after constructions a reader meets but rarely has to produce:
indirect commands with *ut* and *nē* (*In culīnā*), the impersonal verbs *licet*, *oportet*
and *taedet* (*Apud argentārium*), the gerund and gerundive (*In hortō*), result clauses
(*Ad lūdōs*), the locative and the no-preposition rule for towns (*Domī*), indirect
statement in all three infinitive tenses (*In bibliothēcā*), the ablative absolute
(*In castrīs*), and the three kinds of conditional (*Apud agricolam*).

Ten of the thirty are set in and around the army, where Latin keeps some of its most
characteristic constructions: the genitive and ablative of description at the levy
(*Ad dēlēctum*), *suus* against *eius* in the oath (*Ad sacrāmentum*), prohibitions with
*nōlī* and *nē* on sentry duty (*In statiōne*), the double dative before the centurion
(*Apud centuriōnem*), the impersonal passive in the line (*In aciē*), fearing clauses
outside the fort (*In canabīs*), *cum* clauses in the hospital tent
(*In valētūdināriō*), the Roman calendar at the trader's (*Apud līxam*), the subjunctive
of characteristic at headquarters (*In praetōriō*), and *quīn* and *quōminus* at the
shrine (*Ad fānum*).

Another ten are set around the arena: the five deponents that take the ablative, at the
training school (*In lūdō gladiātōriō*); the genitive of the charge and the penalty before
the lanista (*Apud lanistam*); the ablative of separation in the armoury
(*In armāmentāriō*); the poets' accusative of respect for wounds (*In arēnā*); both supines,
in a veteran's plea for discharge (*Dē rude*); the correlatives at the procession
(*Ad pompam*); the deliberative subjunctive before a fight (*Ante pugnam*); the potential
subjunctive in an appeal for mercy (*Dē missiōne*); the comparison of adverbs
(*Apud ludiam*); and the ablative of comparison over a wager (*Dē spōnsiōne*).

The last ten are between lovers, and take the constructions a reader meets most often in
the elegists: the accusative of exclamation under a shut window (*Sub fenestrā*),
*nōnne* against *num* (*Prīmum colloquium*), the five impersonal verbs of feeling
(*Dē cōnfessiōne*), sequence of tenses in a letter (*Epistula*), the genitive of value
(*Dē rīvāle*), the three tenses of *utinam* (*Post rixam*), *meminī* and *oblīvīscor*
with the genitive (*Dē memoriā*), the dative of separation (*Discessus*), the dative of
possession (*Dē nūptiīs*), and attraction of mood inside reported speech
(*Dē rūmōribus*).

The sections are `TALK_GROUPS` in `js/talk-data.js`, and each dialogue carries a `group`.
A dialogue whose group is missing from the table falls into a catch-all section on the
page rather than disappearing, and `tests/talktest.js` fails if one is unplaced.

### Six voices

Three masculine, three feminine, chosen in the picker under the Listen button; the choice
sticks across dialogues and reloads. Each dialogue is cast by default — Mārcus, Lūcilla,
Quīntus, Prīma, Antōnia, Viātor — and choosing a voice overrides all of them.

**There is no Latin text-to-speech voice**, on any platform. Nobody has recorded enough
spoken Latin to build one. What `js/voices.js` does is pick, from the voices the device
already has, the ones that do Latin least harm:

| | why |
| --- | --- |
| Italian | real doubled consonants, which Latin needs badly (*ille*, *annus*, *mittit*), and the pronunciation Latin has actually been read with for centuries |
| Spanish | five pure vowels with no reduction, exactly Latin's system, and a trilled r — but no geminates at all |
| Catalan, Romanian, Portuguese | further off, nearer than English |

A *persona* is a device voice plus a pitch and a pace. Where the device has six suitable
voices each persona gets its own; where it has one, all six use it and are told apart by
pitch and speed. The picker names the actual voice behind each one, and the page says this
plainly rather than implying six recorded actors.

The API exposes no sex for a voice, only a name, so it is read off the name — explicit
markers first (`female`, `uomo`, `mujer`), then the given names the platforms ship (Alice,
Luca, Elsa, Diego …). Anything unrecognised is assigned on language alone and pitched.

Casting is a pure function over a list of `{name, lang}`, which is the only way it can be
tested: a headless browser has no voices and a real one has whatever that machine happens
to have. `tests/voicetest.js` runs it against the situations people actually have — a Mac
with Italian and Spanish, a Windows box with one voice, a Linux box with nothing but
English, and a device with nothing at all.

> The first version assigned persona by persona in one pass, and the three men, who come
> first, took every voice on the device before any woman was considered. On a machine with
> one male and one female voice, the women ended up with the man's. It now matches sexes
> across all six before filling gaps.

`tests/talktest.js` checks the part that cannot be left to chance: exactly one correct
option per turn (zero makes the turn unanswerable, two makes the feedback a lie), no two
options reading the same, every option carrying an explanation, and every line's syllable
count pinned.

### Speaking as a woman

Colloquia is the one place in the lab that puts Latin in the learner's mouth rather than
asking them for it, so it is the one place that has to know who is speaking. A woman
dragging *dēfessus sum* into the slot is being taught to get agreement wrong by the only
exercise that never asked her.

Five turns show the speaker's own gender, and each now carries a feminine form of every
card in the hand — not only the right one, because a hand where three cards read *Cupidus*
and one reads *Cupida* would make the gender the visible difference between them, and the
gender is not what the turn is asking about. Where the explanation names the form it also
has a feminine version, and in `de-rumoribus` the prompt follows too: Decimus is describing
the learner, so he says *īrāta essēs*.

| dialogue | the form |
|---|---|
| `apud-medicum` | dēfessus / dēfessa sum |
| `iter-faciens` | monitus / monita sum |
| `in-horto` | cupidus / cupida sum |
| `sub-fenestra` | ō mē miserum / miseram |
| `de-rumoribus` | quia īrātus / īrāta essem |

The army and the arena are left masculine on purpose. There the learner is a recruit at the
levy or a gladiator in the school, and a woman in either is not a kinder dialogue, it is a
different and untrue one; `tests/talktest.js` pins that as a decision rather than an
oversight, and fails if a feminine form appears in those two groups.

Three further checks guard the edit rather than the Latin: a turn must convert all of its
cards or none, no two cards may read the same once converted (the masculine hand being
distinct does not make the feminine one distinct), and a converted line or explanation must
not still carry a masculine ending. Each was confirmed by deliberately breaking it.

> Those pins were written from memory the first time and **eleven of thirty were wrong** —
> every one of them my arithmetic, not the engine's. They are now counted by hand.

## Accounts

Latin Lab sits beside Linux Lab under one origin (`jmayo-dev.com/Latin-Lab/` and
`jmayo-dev.com/linux-lab/`), so the two share one `localStorage` and therefore one signed-in
session. The account belongs to Linux Lab; `js/vendor/linuxlab/` is a **verbatim copy** of its
`auth.js`, `config.js` and `words.js`, so one username and password works in both, with the
same PBKDF2 derivation and the same Worker. Keep that copy in step when those files change
upstream — they are vendored rather than imported so that neither deploy can break the other.

`js/account.js` is the thin classic-script wrapper the app uses: it reads the session
synchronously and only pulls in the vendored module when a sign-in actually has to happen.

A signed-in account is just a profile whose id is `acct:<username>`, so progress keys, the
profile page and deletion all work on it unchanged. Browser-only profiles still work for
anyone who wants one; they are listed under the account card on the login screen.

Progress stays in this browser either way. The Worker's `progress` table is Linux-Lab-shaped,
so there is nowhere to sync a Latin tally yet; see the hub repo's README for the migration
that would change that.

### Admin mode

Typing **`AMIN*3030`** as the username at any of the three sign-in screens — the hub's, Linux
Lab's, or this one — sets `labs-admin` in `sessionStorage`. All three labs read it, so it follows
you between them in the same tab and dies when the tab closes. Here it does three things:

- every Via Rōmāna stage opens, so the whole course can be walked without finishing 199 passages
  first. Only the **gate** is lifted — a stage still reads as cleared or not from the real work, so
  the page shows an honest picture of what has actually been done.
- nothing is written. `save()` is a no-op and the profile it runs under exists only in the tab, so
  reviewing the lab leaves no profile behind and disturbs no real one.
- the stats row carries an "Admin · nothing saved" button, which leaves admin mode.

The string is in a public repository, so it unlocks *content in one browser* and nothing more. It
is not a login, it reaches no server and it cannot see anybody's data. The console that lists
accounts lives on the hub at `admin.html` and is behind a Worker secret instead.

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
- `js/icons.js` — original line-art SVG icons (see below)
- `js/art.js` — the art programme: the picture collection, the lightbox and the frames
- `js/app.js`, `css/styles.css`, `index.html` — the app
- `js/data/*.js` — the passages. After adding a file run `node tools/update-index.js`, which rewrites the script tags in `index.html`.
- `js/data/book-*.js` — books (see below)
- `js/phon.js`, `js/speak.js`, `js/speak-data.js`, `js/speak-view.js` — the speaking trainer (see above)
- `js/journey.js`, `js/journey-leg<N>.js`, `js/journey-view.js` — the journey: map, lessons, route
- `js/plan.js`, `js/plan-view.js` — Via Rōmāna: the stages, the honours, the bubble diagram
- `js/review.js` — the spaced-repetition ladder behind the review queue (see above)
- `js/read.js`, `js/read-view.js` — reading mode: words back to prose, and the gloss panel
- `js/sync.js` — merging one account's progress across two devices (see above)
- `js/data/gloss-book-*.js` — GENERATED: the per-word dictionary, one file per book
- `js/data/books-index.js` — GENERATED: the small half of the books, so they can load on demand
- `js/data/content-index.js` — GENERATED: the countable half of Colloquia and the journey

## Icons and photographs

`js/icons.js` draws about twenty-five classical line-art icons as inline SVG — laurel and wreath, scroll, book, owl, temple, column, helmet, aqueduct, quill, wax tablet, lyre, shield, torch, oil lamp, amphora, coin, eagle, sundial, picture frame, padlock, a check and a cross, a direction compass, a chevron. `Icon(name, {cls, title})` returns a ready `<svg>`; there is no icon font and no network request. They appear in the header bar, the status pills, genre tags, the direction toggle, result marks, and in the **icon rail** that repeats at the foot of every page as a clickable row of destinations.

`js/art.js` is the art programme: eleven Greek and Roman objects and sites, each with a full museum record (object, date, present location, photographer, licence, and a line of commentary).

- Every photograph in the app is **clickable**. It opens a lightbox carrying the museum label and a link to the file page on Wikimedia Commons. Escape or a click outside closes it; focus is trapped while it is open and returned afterwards.
- Files are hotlinked from Commons' stable `Special:FilePath` endpoint, not stored in this repository. All are public domain, CC0, or CC BY-SA with attribution shown on the label.
- `Art.banner(key, {overlay, eyebrow, title, text})` heads each section; `Art.medallion(key, fallbackIcon)` is the circular likeness on cards, tier cards and passage headers; `Art.tile(key)` builds the Antiquities grid at `#/gallery`.
- Behind every photograph sits an original drawn scene. If an image cannot load — offline, or a link gone stale years from now — the drawn panel is what remains and the frame stops being clickable. Nothing renders as a broken image.
- `Art.setBackdrop(key)` holds the section's artwork behind the whole page — softened, drained of colour, masked to fade through the middle, and lifted a little in dark mode. Every reading surface is an opaque panel over it, so nothing costs legibility. The practice page additionally gets a slim clickable strip (`Art.banner(key, {cls:"slim"})`) chosen by `sceneFor(passage)`: the setting, not the author, since the medallion already carries the face.
- `Art.portraitFor(author)` returns a likeness **only** where the collection genuinely holds one (Cicero, Caesar, Augustus, Seneca, Virgil). Everyone else gets a drawn emblem rather than a photograph of somebody else, since a mosaic of Virgil is not a portrait of Ovid.

## Books

A book is a whole work read in order, page by page, instead of excerpted. Pages are ordinary passages — grading, hints, the journal and XP all work unchanged — so they are registered with `LL.book(meta, pages)`, which tags each page with its book and position and keeps it out of the four difficulty paths.

```js
book({ id, title, latinTitle, author, work, date, type, level, unit, blurb, about, sourceNote }, [ P(...), P(...) ])
```

**Units.** `unit: "paragraph"` in the book meta makes each graded unit a whole paragraph: you are shown an English paragraph and you compose the entire Latin paragraph in one box. Nothing in the engine changes — a unit has always been "a model translation plus an ordered list of chunks", and a paragraph is simply a longer one — but the app then says *Paragraph 2 of 2* rather than *Sentence*, gives the answer box room for prose, and labels the prompt accordingly. Leave `unit` out and pages are marked a sentence at a time.

**Several books of one work.** Give a book `series`, `volume` and `volumeLabel` and the Books tab groups its volumes under one heading, with a combined page and paragraph count, and each book's contents page gets previous/next links to its neighbours. A book with no `series` still shows as its own card. The Books tab goes straight to the only book when there is just one, and shows the shelf as soon as there are two.

The chunk strip under a paragraph prompt is the order Apuleius puts things in, not a list of separate exercises. Because chunks are matched anywhere in the answer, a short answer can score deceptively well by accident; the engine's thin-answer check catches that and says so, which matters far more at paragraph length than at sentence length.

**The Golden Ass.** `js/data/book-golden-ass.js` carries the whole of Book 1 — all 26 chapters — as 58 pages of two paragraphs each (116 paragraphs, 873 chunks). `js/data/book-golden-ass-2.js` carries the whole of Book 2 — all 32 chapters — as 70 pages (140 paragraphs). Eight sentences are skipped by the Perseus check and the reason is recorded in `tools/verify-skip.txt`: the corpus prints the corruptions `qua maximi; patebat` and `prater` in Book 1, and in Book 2 a stray `I` inside `Milo I risu secutus` and `mercedi I destinaverat`, `Neci mora` for `Nec mora`, `Nee tamen` and `nee cunctatus` for `Nec`, and `calamistrati` split into two words; the pages give the standard readings instead of teaching a typo. `tools/extract-apuleius.py N` pulls any book of the Metamorphoses out of the Perseus TEI chapter by chapter.

One trap worth knowing if you extract further: Perseus marks an editorial footnote twice, with a self-closing `<note target="..."/>` anchor sitting inline in the Latin and the note body further down under a matching `xml:id`. A regex that pairs the anchor with the body's `</note>` swallows every word of Latin in between — silently, and the verifier had the same bug, so a corrupted chapter would still have reported as verified. Both tools now strip the anchors first.

## Tools

| Command | What it does |
| --- | --- |
| `node tests/selftest.js` | ids, tiers, grammar tags; every model translation must score 100% and nonsense 0% |
| `node tools/lint-specs.js [--write]` | finds alternatives another alternative already matches; `--write` removes them (grading is unaffected) |
| `node tools/audit.js` | content report: duplicate Latin, models that don't match their Latin, and specs loose enough — in either direction — to accept unrelated answers |
| `node tools/verify-latin.py` | checks the Latin against the Perseus corpus (see below) |
| `node tools/update-index.js` | regenerates the data `<script>` tags in `index.html` |
| `node tools/book-coverage.js <prefix> <book> [from] [to]` | checks a book's pages reproduce the source chapters with nothing dropped |
| `node tools/setspec.js` / `rm-passage.js` | rewrite one chunk's spec, or delete whole passages, by id |
| `node tests/phontest.js` | Latin phonology: phonemes, syllable division, the stress rule |
| `node tests/speaktest.js` | the syllable detector, against synthetic audio |
| `node tests/journeytest.js` | the route's integrity, and every drill item's pronunciation |
| `node tests/talktest.js` | the dialogues: one answer per turn, reasons present, lines sayable |
| `node tests/voicetest.js` | casting device voices to the six speakers |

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

### Checking a book is complete

`selftest` proves every page grades correctly and `verify-latin.py` proves each sentence
exists in Perseus. Neither notices a clause quietly dropped between two paragraphs, which
is the easiest mistake to make when cutting a chapter into pages and the hardest to catch
by eye. `tools/book-coverage.js` strips everything but letters and compares a book's whole
run of Latin against the whole run of the source chapters:

```
node tests/selftest.js --dump
python3 tools/extract-apuleius.py 3
node tools/book-coverage.js ga-3 3 1 5
```

All three books currently match exactly. The handful of places where we print a standard
reading against a corrupt Perseus one are listed in `tools/verify-skip.txt` with reasons,
and applied to the source side of this comparison so it stays a test of coverage.

## Free composition

Everything else in the lab is assembly: the chunk row above the answer box gives the number of
clauses, what each one means and the order Latin puts them in, which between them is most of the
work of composing. Free composition hides that row. The prompt is then the English and nothing
else, which is what writing Latin actually is.

It is off by default — the scaffolding is what makes the lab approachable — and the toggle sits
under the answer box whenever you are composing. The row comes back the moment you check, because
then it is the marking rather than the answer.

Checking also lines your Latin up against the author's, word by word (`js/diff.js`). The clause
marks are still the score; the alignment answers the different question you have at that
point, which is what you put that he did not:

```
In principio creavit Deus caelum et ~~terras.~~ → terram.
```

The diff folds exactly what the grader folds — `u`/`v`, `i`/`j`, `qu`/`c`, case, punctuation —
so a word it calls changed is one the grader would also have marked, and `tests/difftest.js`
asserts that agreement on both sides: `uirum/virum`, `creauit/creavit`, `quicquid/quidquid` fold
together, while `dominum/domino`, `amat/amant`, `rex/regis` stay apart. Endings are never folded;
they are the whole point. A 400-pair property test checks that every word of both sentences is
accounted for exactly once, so nothing is silently dropped from the comparison.

It is shown only going into Latin. English has many good translations and marking a learner's
wording as "changed" against the lab's would be wrong in a way that is hard to argue with. The
panel says in as many words that this is what the author wrote, not the only correct Latin.

## About the texts

The Latin was checked against the Perseus Digital Library with `tools/verify-latin.py`, which needs a local copy of the corpus symlinked at `tools/.corpus`. **644 of the 686 sentences match Perseus exactly; 0 were not found.** The rest are listed with a reason in `tools/verify-skip.txt`: passages whose ids begin `nc-` (Vulgate, Augustine, Boethius, Descartes, Newton) are not in that corpus and were checked by hand, as were a handful of places where Perseus prints an editorial variant. Proofread against a standard edition before relying on any of it. Spelling follows the usual classroom convention (`u`/`v`, `i`/`j` normalized).

English explanations, hints and model translations are original to this project. MIT license for code and original content.
