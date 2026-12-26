# Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved.
# Pull one book of Apuleius' Metamorphoses out of the Perseus TEI as chapter -> text.
import re, json, sys, unicodedata
SRC = "tools/.corpus/data/phi1212/phi002/phi1212.phi002.perseus-lat1.xml"
book = sys.argv[1] if len(sys.argv) > 1 else "1"
s = open(SRC, encoding="utf-8").read()
m = re.search(r'<div type="textpart" n="%s" subtype="book">(.*?)(?=<div type="textpart" n="\d+" subtype="book">|</div>\s*</body>)' % book, s, re.S)
body = m.group(1)
out = []
for ch in re.finditer(r'<div type="textpart" n="(\d+)" subtype="chapter">(.*?)</div>', body, re.S):
    n, txt = ch.group(1), ch.group(2)
    txt = re.sub(r"<pb[^>]*/>", " ", txt)
    # Perseus marks a footnote twice: a self-closing <note target="..."/> anchor
    # sitting inline in the Latin, and the note body later under a matching
    # xml:id. Strip the anchors first — pairing an anchor with the body's
    # </note> would swallow every word of Latin in between.
    txt = re.sub(r"<note\b[^>]*/>", " ", txt)
    txt = re.sub(r"<note\b[^>]*>.*?</note>", " ", txt, flags=re.S)
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = txt.replace("&amp;", "&")
    txt = re.sub(r"\s+", " ", txt).strip()
    out.append({"ch": int(n), "text": txt})
json.dump(out, open("tools/apuleius-book%s.json" % book, "w"), ensure_ascii=False)
words = sum(len(c["text"].split()) for c in out)
print(f"book {book}: {len(out)} chapters, {words} Latin words")
for c in out[:3]:
    print(f"  ch{c['ch']}: {c['text'][:150]}...")
