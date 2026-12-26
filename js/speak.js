/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Recording and scoring for the speaking trainer.
 *
 * Two layers, and the first works on its own:
 *
 *  1. Rhythm and stress, measured from the energy envelope. No model, no download, no network.
 *     Syllable nuclei show up as peaks in short-term loudness, so we can count them and see
 *     which one carried the most energy, and compare that against what js/phon.js says the
 *     text requires. This catches the two mistakes that matter most in Latin — the wrong
 *     number of syllables, and the stress on the wrong one.
 *
 *  2. Per-phone scoring, optional. A wav2vec2 model fine-tuned to emit eSpeak IPA phones runs
 *     in the browser through transformers.js. It was never trained on Latin and does not need
 *     to be: its phone inventory is multilingual, and we generate the expected phones from the
 *     spelling ourselves, so the job is forced alignment against a known target rather than
 *     open recognition. Nothing is uploaded; the model is fetched once and cached.
 *
 * Layer 2 is opt-in because the model is a large download, and the page is honest about what
 * layer 1 alone can and cannot tell you.
 */
(function (global) {
  "use strict";

  const MODEL = "onnx-community/wav2vec2-lv-60-espeak-cv-ft-ONNX";
  /* No code comes from anywhere but this site. The library is a verbatim copy of the published
     @huggingface/transformers 3.0.2 (js/vendor/transformers/, Apache 2.0). Its engine is a 21 MB
     WebAssembly file, too big to keep here, so that is fetched as data, compared with the
     fingerprint of the published package, and used only if it matches to the last byte. */
  const LIBRARY = new URL("js/vendor/transformers/transformers.min.js", (global.document || { baseURI: "file:///" }).baseURI).href;
  const ENGINE = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2/dist/ort-wasm-simd-threaded.jsep.wasm";
  const ENGINE_PRINT = "YwmCW7GU1BTwgrsrUCkNkrjIS+MaWJagggJu/w4TBm57XrSs22XKinsV+yEu90CO";
  async function engine() {
    const res = await fetch(ENGINE);
    if (!res.ok) throw new Error("The speech engine could not be fetched (" + res.status + ")");
    const bytes = await res.arrayBuffer(), sum = new Uint8Array(await crypto.subtle.digest("SHA-384", bytes));
    if (btoa(String.fromCharCode(...sum)) !== ENGINE_PRINT) throw new Error("The speech engine is not the file it should be, so it was not used");
    return URL.createObjectURL(new Blob([bytes], { type: "application/wasm" }));
  }
  const SAMPLE_RATE = 16000;

  /* ── recording ───────────────────────────────────────────────────────────────────── */

  let stream = null, ctx = null, recorder = null, chunks = [];

  async function micAvailable() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia &&
      global.MediaRecorder && (global.AudioContext || global.webkitAudioContext));
  }

  async function start() {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: false },
    });
    chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    recorder.start();
    return true;
  }

  /* Resolves to mono Float32 at 16 kHz, which is what both layers want. The blob is dropped
     as soon as it has been decoded: nothing is written to disk or to storage. */
  async function stop() {
    if (!recorder) return null;
    const done = new Promise((res) => { recorder.onstop = res; });
    recorder.stop();
    await done;
    stream.getTracks().forEach((t) => t.stop());
    stream = null; recorder = null;

    const blob = new Blob(chunks, { type: chunks[0] && chunks[0].type ? chunks[0].type : "audio/webm" });
    chunks = [];
    const buf = await blob.arrayBuffer();

    const AC = global.AudioContext || global.webkitAudioContext;
    ctx = ctx || new AC();
    const decoded = await ctx.decodeAudioData(buf);
    return resample(decoded.getChannelData(0), decoded.sampleRate, SAMPLE_RATE);
  }

  function resample(data, from, to) {
    if (from === to) return data;
    const ratio = from / to;
    const out = new Float32Array(Math.floor(data.length / ratio));
    for (let i = 0; i < out.length; i++) {
      const at = i * ratio, lo = Math.floor(at), hi = Math.min(lo + 1, data.length - 1);
      out[i] = data[lo] + (data[hi] - data[lo]) * (at - lo);
    }
    return out;
  }

  /* ── layer 1: rhythm and stress from the envelope ────────────────────────────────── */

  /* Short-term RMS, one value per hop. 10 ms hops over a 25 ms window is the usual choice:
     long enough to smooth out individual glottal pulses, short enough to keep syllables apart. */
  function envelope(audio, rate) {
    const win = Math.round(rate * 0.025), hop = Math.round(rate * 0.010);
    const n = Math.max(0, Math.floor((audio.length - win) / hop) + 1);
    const env = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let k = i * hop; k < i * hop + win; k++) sum += audio[k] * audio[k];
      env[i] = Math.sqrt(sum / win);
    }
    return env;
  }

  function smooth(env, span) {
    const out = new Float32Array(env.length);
    for (let i = 0; i < env.length; i++) {
      let sum = 0, n = 0;
      for (let k = Math.max(0, i - span); k <= Math.min(env.length - 1, i + span); k++) { sum += env[k]; n++; }
      out[i] = sum / n;
    }
    return out;
  }

  /* A syllable nucleus is a peak that stands clear of the dips on either side. Requiring a
     real dip between peaks is what stops one long vowel being counted twice. */
  /* Below this overall level there is no speech to analyse, only room noise — a microphone
     that was never granted, or a learner too far from it. Without the absolute test, the
     relative one would find a loudest bump in pure noise and report it as a syllable. */
  const SILENT = 0.004;

  function nuclei(env, opts) {
    const o = Object.assign({ floor: 0.10, dip: 0.65, minGap: 6, absolute: SILENT }, opts || {});
    let peak = 0;
    for (let i = 0; i < env.length; i++) if (env[i] > peak) peak = env[i];
    if (peak <= 0 || peak < o.absolute) return [];
    const thresh = peak * o.floor;

    const found = [];
    let i = 1;
    while (i < env.length - 1) {
      if (env[i] >= env[i - 1] && env[i] > env[i + 1] && env[i] > thresh) {
        const last = found[found.length - 1];
        if (!last || i - last.at >= o.minGap) {
          /* a genuine dip must separate it from the previous peak */
          let ok = true;
          if (last) {
            let low = Infinity;
            for (let k = last.at; k <= i; k++) low = Math.min(low, env[k]);
            ok = low < Math.min(env[last.at], env[i]) * o.dip;
          }
          if (ok) found.push({ at: i, energy: env[i] });
          else if (last && env[i] > last.energy) { last.at = i; last.energy = env[i]; }
        } else if (last && env[i] > last.energy) { last.at = i; last.energy = env[i]; }
      }
      i++;
    }
    return found;
  }

  /* Compares what was heard against what js/phon.js says the text requires. */
  function scoreRhythm(audio, text, rate) {
    const r = global.Phon.rhythm(text);
    const env = smooth(envelope(audio, rate || SAMPLE_RATE), 2);
    const peaks = nuclei(env);
    const seconds = audio.length / (rate || SAMPLE_RATE);

    const expected = r.count;
    const heard = peaks.length;

    let loud = 0;
    for (let i = 0; i < env.length; i++) if (env[i] > loud) loud = env[i];
    const silent = loud < SILENT || heard === 0;

    /* Which nucleus was loudest, and which the text wanted stressed.
     *
     * This is only a fair test on a single word. A phrase has one stress per word, and which
     * of them a speaker leans on hardest is a matter of emphasis, not of correctness — so
     * picking the single loudest syllable of a phrase and demanding it be the first word's
     * would fail correct readings. On a phrase we therefore report the syllable count and
     * leave the stress to the learner, with the targets shown. */
    const multiword = global.Phon.sentence(text).length > 1;
    const wanted = r.syllables.findIndex((s) => s.stressed);
    let loudest = -1, best = -1;
    peaks.forEach((p, k) => { if (p.energy > best) { best = p.energy; loudest = k; } });

    const countOk = heard === expected;
    /* Only judge stress when the syllable count matched; otherwise the indices do not line up
       and a complaint about stress would be noise on top of a real problem. */
    const stressOk = !multiword && countOk && wanted >= 0 && loudest === wanted;

    return {
      expected, heard, countOk: silent ? false : countOk, stressOk: silent ? false : stressOk, silent,
      multiword, stressJudged: !multiword && !silent && countOk,
      level: loud,
      wantedStress: wanted, heardStress: loudest,
      seconds, syllables: r.syllables,
      peaks: peaks.map((p) => p.at),
      envelope: Array.from(env),
      /* A rough pace figure, for the user rather than the grader. */
      perSecond: seconds > 0 ? heard / seconds : 0,
    };
  }

  /* ── layer 2: per-phone scoring, optional ────────────────────────────────────────── */

  let net = null, id2tok = null, loading = null, blankId = 0;

  function modelReady() { return !!net; }

  /* Why this does not use transformers.js's automatic-speech-recognition pipeline, which is
     what the model card suggests:
     *
     * That pipeline builds an AutoTokenizer, and AutoTokenizer needs tokenizer.json — the
     * fast-tokenizer format. A wav2vec2 CTC model has no fast tokenizer. Its vocabulary is a
     * flat list of symbols in vocab.json, read by the slow Wav2Vec2CTCTokenizer, and this
     * repo ships exactly that: vocab.json, tokenizer_config.json, special_tokens_map.json,
     * and no tokenizer.json. So the pipeline 404s before it ever reaches the weights.
     *
     * The model itself loads fine. We take the logits straight from it and do the CTC decode
     * here, which needs nothing but vocab.json. That is less code than it sounds, and it is
     * the better shape for this job anyway: we want to know which sounds were produced, not
     * to read back a transcript. */
  const VOCAB = "https://huggingface.co/" + MODEL + "/resolve/main/vocab.json";

  /* Downloads and caches the phone model. onProgress gets transformers.js progress events,
     which carry a fraction so the page can show a bar for a download this size. */
  async function loadModel(onProgress) {
    if (net) return net;
    if (loading) return loading;
    loading = (async () => {
      const [t, wasm] = await Promise.all([import(LIBRARY), engine()]);
      t.env.backends.onnx.wasm.wasmPaths = { wasm };
      t.env.allowLocalModels = false;

      /* vocab.json maps symbol -> id; we need the reverse to read the argmax back. */
      const res = await fetch(VOCAB);
      if (!res.ok) throw new Error("vocab.json could not be fetched (" + res.status + ")");
      const vocab = await res.json();
      const table = [];
      for (const sym of Object.keys(vocab)) table[vocab[sym]] = sym;
      /* The CTC blank is <pad>, which is id 0 in this vocabulary. Looking it up rather than
         assuming 0 costs nothing and means a re-export that renumbers cannot silently turn
         every frame's blank into a phone. */
      blankId = typeof vocab["<pad>"] === "number" ? vocab["<pad>"] : 0;

      /* q8 on wasm: 318 MB, and int8 matmul is what the wasm backend is good at. WebGPU
         would want fp16, which is twice the download for clips this short. */
      const model = await t.AutoModelForCTC.from_pretrained(MODEL, {
        dtype: "q8", device: "wasm", progress_callback: onProgress,
      });

      Tensor = t.Tensor;
      id2tok = table;
      net = model;
      return net;
    })().catch((err) => { loading = null; throw err; });
    return loading;
  }

  let Tensor = null;

  /* wav2vec2-lv-60 was trained on zero-mean, unit-variance waveforms. Skipping this does not
     error, it just quietly makes the output worse, so it is not optional. */
  function normalize(audio) {
    let sum = 0;
    for (let i = 0; i < audio.length; i++) sum += audio[i];
    const mean = sum / (audio.length || 1);
    let varsum = 0;
    for (let i = 0; i < audio.length; i++) varsum += (audio[i] - mean) * (audio[i] - mean);
    const sd = Math.sqrt(varsum / (audio.length || 1)) + 1e-7;
    const out = new Float32Array(audio.length);
    for (let i = 0; i < audio.length; i++) out[i] = (audio[i] - mean) / sd;
    return out;
  }

  /* Greedy CTC: take the best symbol per frame, collapse runs, drop the blank. The blank in
     this vocabulary is <pad>, id 0. The angle-bracket specials and the word delimiter are
     not phones and come out too. */
  const SPECIAL = /^<.*>$/;
  function ctcDecode(logits, dims) {
    const [, frames, classes] = dims;
    const out = [];
    let prev = -1;
    for (let tIdx = 0; tIdx < frames; tIdx++) {
      let best = 0, bestAt = 0;
      const base = tIdx * classes;
      for (let c = 0; c < classes; c++) {
        const v = logits[base + c];
        if (c === 0 || v > best) { best = v; bestAt = c; }
      }
      /* A symbol only counts when it differs from the previous frame: that is what makes
         the blank meaningful, since it is how a genuine double letter is distinguished
         from one sound held across several frames. */
      if (bestAt !== prev && bestAt !== blankId) {
        const sym = id2tok[bestAt];
        if (sym && !SPECIAL.test(sym) && sym !== "|") out.push(sym);
      }
      prev = bestAt;
    }
    return out;
  }

  /* The model returns eSpeak IPA. We compare it with the phones js/phon.js derived from the
     spelling, aligned by edit distance, so each expected phone comes back hit, wrong or
     missing. This is not a verdict on the whole utterance, it is a list of what to fix. */
  function alignPhones(expected, heard) {
    const n = expected.length, m = heard.length;
    const d = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
    for (let i = 0; i <= n; i++) d[i][0] = i;
    for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const cost = same(expected[i - 1], heard[j - 1]) ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      }
    }
    const marks = [];
    let i = n, j = m;
    while (i > 0) {
      if (j > 0 && d[i][j] === d[i - 1][j - 1] + (same(expected[i - 1], heard[j - 1]) ? 0 : 1)) {
        marks.unshift({ want: expected[i - 1], got: heard[j - 1], ok: same(expected[i - 1], heard[j - 1]) });
        i--; j--;
      } else if (d[i][j] === d[i - 1][j] + 1) {
        marks.unshift({ want: expected[i - 1], got: null, ok: false });
        i--;
      } else { j--; }
    }
    const hit = marks.filter((x) => x.ok).length;
    return { marks, score: marks.length ? Math.round((hit / marks.length) * 100) : 0 };
  }

  /* Length marks and the laxness of short vowels are not reliably distinguished by a model
     that never heard Latin, so quantity is judged by layer 1's timing, not here. */
  const BASE = (p) => String(p).replace(/[\u02D0\u02C8\u02CC\u032F\u0303]/g, "");
  function same(a, b) {
    if (a === b) return true;
    if (!a || !b) return false;
    if (BASE(a) === BASE(b)) return true;
    const near = [["w", "v"], ["\u026A", "i"], ["\u028A", "u"], ["\u025B", "e"], ["\u0254", "o"],
                  ["k", "c"], ["\u0261", "g"], ["r", "\u027E"], ["j", "i"]];
    return near.some(([x, y]) => (BASE(a) === x && BASE(b) === y) || (BASE(a) === y && BASE(b) === x));
  }

  async function scorePhones(audio, text) {
    if (!net) throw new Error("model not loaded");
    const x = normalize(audio);
    const input = new Tensor("float32", x, [1, x.length]);
    /* The lv-60 models were trained with an attention mask. transformers.js passes on only
       the inputs the graph declares, so sending both is safe either way. */
    const mask = new Tensor("int64", new BigInt64Array(x.length).fill(1n), [1, x.length]);
    const out = await net({ input_values: input, attention_mask: mask });
    const logits = out.logits;
    const heard = ctcDecode(logits.data, logits.dims);
    const expected = global.Phon.phoneSeq(text);
    return Object.assign(alignPhones(expected, heard), { raw: heard.join(" ") });
  }

  /* ── model audio ─────────────────────────────────────────────────────────────────── */

  /* There is no Latin voice. An Italian one reads Latin spelling closely enough to be a useful
     model for rhythm and stress, which is what we are drilling, though it will give church
     values to c and v. The page says so rather than pretending otherwise. */
  function speak(text) {
    if (!global.speechSynthesis) return false;
    const u = new SpeechSynthesisUtterance(text);
    const voices = global.speechSynthesis.getVoices() || [];
    const it = voices.find((v) => /^it/i.test(v.lang));
    if (it) u.voice = it;
    u.lang = it ? it.lang : "it-IT";
    u.rate = 0.75;
    global.speechSynthesis.cancel();
    global.speechSynthesis.speak(u);
    return true;
  }
  const canSpeak = () => !!global.speechSynthesis &&
    (global.speechSynthesis.getVoices() || []).some((v) => /^it/i.test(v.lang));

  global.Speak = {
    micAvailable, start, stop, SAMPLE_RATE,
    envelope, smooth, nuclei, scoreRhythm,
    loadModel, modelReady, scorePhones, alignPhones,
    /* exported for tests/speaktest.js: the decode is pure, so it can be checked without
       the 318 MB download that produces real logits */
    ctcDecode, normalize,
    _setVocab: (v, blank) => { id2tok = v; blankId = blank || 0; },
    speak, canSpeak,
  };
})(typeof window !== "undefined" ? window : globalThis);
