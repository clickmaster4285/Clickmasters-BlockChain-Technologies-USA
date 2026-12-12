# Applies `title:` / `description:` front matter from content/gsc-keywords/*.md
# to config/title-overrides-2026.ts and config/description-overrides.ts (keeps each file's line endings).
# Usage: python scripts/keyword-supplements/apply-meta.py
import glob, json, re

NL = "\r\n"


def rd(p):
    return open(p, "rb").read().decode("utf-8")


def wr(p, s):
    open(p, "wb").write(s.encode("utf-8"))


def upsert(p, path, value):
    src = rd(p)
    nl = NL if NL in src else "\n"
    ls = src.split(nl)
    key = f"  {json.dumps(path)}:"
    new = [key, "    " + json.dumps(value, ensure_ascii=False) + ","]
    for k, l in enumerate(ls):
        if l.startswith(key):
            # one-line ("key": "value",) or two-line (key:\n value,) entry
            n = 1 if l.rstrip().endswith(",") else 2
            ls[k:k + n] = new
            break
    else:
        k = next(k for k, l in enumerate(ls) if l.rstrip().endswith("= {")) + 1
        ls[k:k] = new
    wr(p, nl.join(ls))


for f in sorted(glob.glob("content/gsc-keywords/*.md")):
    raw = open(f, encoding="utf-8").read().replace("\r\n", "\n")
    m = re.match(r"---\n([\s\S]*?)\n---\n", raw)
    meta = dict(
        (l.split(":", 1)[0].strip(), l.split(":", 1)[1].strip()) for l in m.group(1).split("\n") if ":" in l
    )
    path = meta["path"]
    if meta.get("title"):
        t = meta["title"] + " | Clickmasters"
        if len(t) > 70:
            print(f"WARN title {len(t)} chars: {path}")
        upsert("config/title-overrides-2026.ts", path, t)
    if meta.get("description"):
        d = meta["description"]
        if not 120 <= len(d) <= 160:
            print(f"WARN description {len(d)} chars: {path}")
        upsert("config/description-overrides.ts", path, d)
    if meta.get("title") or meta.get("description"):
        print("meta", path)
