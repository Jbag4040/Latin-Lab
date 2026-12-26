#!/usr/bin/env python3
# Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""
Check every Latin sentence in the library against the Perseus Digital Library corpus
(PerseusDL/canonical-latinLit on GitHub). Developer tool; the site itself does not need it.

  node tests/selftest.js --dump          # writes tools/latin-dump.json
  python3 tools/verify-latin.py          # clones the corpus into tools/.corpus (first run, ~100 MB)

Spelling is normalised (case, macrons, u/v, i/j, punctuation) before matching.
Sentences not found are reported with the point where they diverge from the closest match.
Passages whose id starts with "nc-" (not in the Perseus corpus: Vulgate, medieval, neo-Latin) are skipped.
"""
import glob, html, json, os, re, subprocess, sys, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
CORPUS = os.path.join(HERE, ".corpus")

def norm(s):
    s = s.replace("æ", "ae").replace("Æ", "ae").replace("œ", "oe").replace("Œ", "oe")
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if not unicodedata.combining(c)).lower().replace("j", "i").replace("v", "u")
    s = re.sub("[^a-z]", "", s)
    return s.replace("uolg", "uulg").replace("uolt", "uult").replace("quom", "cum").replace("quidecimae", "quix").replace("inprob", "improb").replace("uoln", "uuln").replace("hautf", "haudf").replace("opstat", "obstat")

def ensure_corpus():
    if glob.glob(os.path.join(CORPUS, "data", "*", "*", "*-lat*.xml")):
        return
    print("Fetching Perseus Latin corpus (one-off)…")
    subprocess.check_call(["git", "clone", "--depth", "1", "--filter=blob:none", "--no-checkout",
                           "https://github.com/PerseusDL/canonical-latinLit.git", CORPUS])
    files = subprocess.check_output(["git", "-C", CORPUS, "ls-tree", "-r", "--name-only", "HEAD"], text=True).split("\n")
    files = [f for f in files if re.match(r"^data/.*-lat\d*\.xml$", f)]
    for i in range(0, len(files), 400):
        subprocess.check_call(["git", "-C", CORPUS, "checkout", "HEAD", "--"] + files[i:i + 400])

def load_corpus():
    works = []
    for p in sorted(glob.glob(os.path.join(CORPUS, "data", "*", "*", "*-lat*.xml"))):
        x = open(p, encoding="utf-8", errors="ignore").read()
        t = re.search(r"<title[^>]*>([^<]+)</title>", x); a = re.search(r"<author[^>]*>([^<]+)</author>", x)
        body = x.split("<text", 1)[-1] if "<text" in x else x
        body = re.sub(r"<note\b[^>]*/>", " ", body)
        body = re.sub(r"<note\b[^>]*>.*?</note>", " ", body, flags=re.S)
        body = re.sub(r"<(del|surplus)\b.*?</\1>", " ", body, flags=re.S)
        body = html.unescape(re.sub(r"<[^>]+>", " ", body))
        works.append((f"{(a.group(1) if a else '?').strip()}: {(t.group(1) if t else '?').strip()}", norm(body)))
    return works

def main():
    dump = json.load(open(os.path.join(HERE, "latin-dump.json")))
    ensure_corpus()
    works = load_corpus()
    bad = 0; skipped = 0
    skip = {}
    sk = os.path.join(HERE, "verify-skip.txt")
    if os.path.exists(sk):
        for line in open(sk, encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#"):
                sid, _, why = line.partition("#"); skip[sid.strip()] = why.strip()
    for d in dump:
        if d["pid"].startswith("nc-") or d["sid"] in skip:
            skipped += 1; continue
        n = norm(d["latin"])
        hit = next((title for title, text in works if n in text), None)
        if hit: continue
        bad += 1
        # locate the longest matching prefix to show where the text diverges
        best = (0, None, 0)
        for title, text in works:
            for L in range(len(n), 11, -4):
                k = text.find(n[:L])
                if k >= 0:
                    if L > best[0]: best = (L, title, k)
                    break
        L, title, k = best
        print(f"✗ {d['sid']}  ({d['author']}, {d['work']})\n    ours : {d['latin']}")
        if title:
            ctx = next(t for tt, t in works if tt == title)[k + L: k + L + 40]
            print(f"    match: {title}; diverges after {L} letters; corpus continues: …{ctx}")
        else:
            print("    no similar text found in the corpus")
    print(f"\n{len(dump) - skipped - bad} verified, {bad} not found, {skipped} skipped (non-Perseus).")
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    main()
