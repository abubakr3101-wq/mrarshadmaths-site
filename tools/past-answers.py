#!/usr/bin/env python3
"""Build content/igcse/pastans.js: the typed-answer checks for the IGCSE past paper questions.

Each paper has a file tools/pastans/<paper>.txt with one line per question:
    7: 252                         one answer box
    9: a=e:x^9; b=e:64y^6          one box per part
    3: a=-; b=12                   "-" = no box (show that, sketch, explain): check with the mark scheme
    10: x=0.45,y=0.35              several named boxes (x = ..., y = ...)
Answer specs:
    12  0.22  -4.5         a number (a decimal allows rounding to the same number of places)
    ~lo..hi                any number in the range (graph readings)
    11|12                  any of these numbers
    q:7/18                 a fraction (or a decimal to 3 significant figures or better)
    e:EXPR  fe:EXPR        expression / factorised expression
    af:NUM|DEN             algebraic fraction
    fo:v=EXPR              rearranged formula with subject v
    cs:a(x+b)^2+c          completed square form
    l:y=2x+1               equation of a line, any form
    r:3+4√2                exact surd answer
    i:x>2  i:x<-1,x>3       inequality (a comma means "or")
    s:3,-5                 solutions of an equation
    (2,-1)  pp:(1,2),(3,4) coordinates
    rt:0.1|0.8,5.2         solutions read from a graph, within 0.1
    set:2,3,5              a list of numbers in any order
    ra:3:2                 ratio in simplest form
    sf:3.2e5               standard form
    pr:2^3*5               product of prime factors in index form
    pw:7^9                 a power
    pi:24400/3             answer in terms of pi
    t:20:30                a time
    w:word                 a word or letter
Run: python3 tools/past-answers.py
"""
import json, os, re
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "pastans")
OUT = os.path.join(ROOT, "content", "igcse", "pastans.js")
PART = re.compile(r"^(?:[a-f](?:i{1,3}|iv)?|i{1,3}|iv)$")
NAMED = re.compile(r"^[A-Za-z]=[^=,]+(,[A-Za-z]=[^=,]+)+$")
SUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def val(s):
    s = s.strip()
    v = float(Fraction(s)) if "/" in s else float(s)
    return int(v) if v == int(v) else v


def fmt(v):
    return f"{v:g}" if abs(v) < 1e6 else str(v)


def nice(s):
    """Spec text -> how the answer is shown to students."""
    s = re.sub(r"\^\((-?\d+)\)|\^(-?\d+)", lambda m: (m.group(1) or m.group(2)).translate(SUP), s)
    s = s.replace("sqrt", "√").replace("*", " × ").replace("-", " − ").replace("+", " + ")
    s = re.sub(r"([(=,]) − ", r"\1−", s)
    s = re.sub(r"^ − ", "−", s)
    s = s.replace("=", " = ").replace(",", ", ")
    return re.sub(r"\s+", " ", s).strip()


def num_field(s):
    """A number spec -> field."""
    s = s.strip()
    if s.startswith("~"):
        lo, hi = map(val, s[1:].split(".."))
        return {"k": "pv", "a": (lo + hi) / 2, "t": (hi - lo) / 2, "s": f"any value from {nice(fmt(lo))} to {nice(fmt(hi))}"}
    if "|" in s:
        vs = [val(x) for x in s.split("|")]
        return {"k": "pv", "a": vs, "s": " or ".join(nice(x) for x in s.split("|"))}
    if "/" in s:
        return {"k": "pv", "a": val(s), "q": 1, "s": nice(s)}
    v = val(s)
    dp = len(s.split(".")[1]) if "." in s else 0
    f = {"k": "pv", "a": v, "s": nice(s)}
    if dp:
        f["t"] = round(0.5 * 10 ** -dp, dp + 2)
    return f


def field(spec):
    spec = spec.strip()
    m = re.match(r"^([a-z]{1,3}):(.*)$", spec)
    if spec.startswith("(") and not m:
        x, y = spec[1:-1].split(",")
        return {"k": "pp", "a": [[val(x), val(y)]], "s": nice(spec)}
    if not m:
        return num_field(spec)
    k, b = m.group(1), m.group(2).strip()
    if k == "q":
        return {"k": "pv", "a": val(b), "q": 1, "s": nice(b)}
    if k == "e":
        return {"k": "nx", "a": b, "s": nice(b)}
    if k == "fe":
        return {"k": "expr", "a": b, "factor": 1, "s": nice(b)}
    if k == "af":
        n, d = b.split("|")
        return {"k": "afrac", "a": [n, d], "s": f"({nice(n)})/({nice(d)})" if len(n) > 1 or len(d) > 1 else f"{n}/{d}"}
    if k == "fo":
        v, e = b.split("=", 1)
        return {"k": "formula", "v": v, "a": e, "s": nice(b)}
    if k == "cs":
        return {"k": "csq", "a": b, "s": nice(b)}
    if k == "l":
        L, R = b.split("=")
        return {"k": "line", "a": f"{L}-({R})", "s": nice(b)}
    if k == "r":
        return {"k": "surd", "a": b, "s": nice(b), **({"loose": 1} if re.search(r"√(\d+)", b) and any(int(n) % (d * d) == 0 for n in re.findall(r"√(\d+)", b) for d in range(2, 20)) else {})}
    if k == "i":
        return {"k": "iq", "a": b.split(","), "s": " or ".join(nice(x) for x in b.split(","))}
    if k == "s":
        vs = b.split(",")
        return {"k": "sl", "a": [val(x) for x in vs], "s": " or ".join(nice(x) for x in vs)}
    if k == "rt":
        t, vs = b.split("|")
        return {"k": "sl", "a": [float(x) for x in vs.split(",")], "t": float(t), "s": " and ".join(vs.split(",")) + f" (within {t})"}
    if k == "pp":
        pts = re.findall(r"\(([^)]*)\)", b)
        return {"k": "pp", "a": [[val(p.split(",")[0]), val(p.split(",")[1])] for p in pts], "s": " and ".join(nice(f"({p})") for p in pts)}
    if k == "set":
        return {"k": "set", "a": [val(x) for x in b.split(",")], "s": nice(b)}
    if k == "ra":
        return {"k": "ratio", "a": [val(x) for x in b.split(":")], "s": " : ".join(b.split(":"))}
    if k == "sf":
        a, n = b.lower().split("e")
        return {"k": "stdf", "a": [float(a), int(n)], "s": f"{a} × 10{n.translate(SUP)}"}
    if k == "pr":
        n = 1
        for t in b.split("*"):
            bb, ee = (t.split("^") + ["1"])[:2]
            n *= int(bb) ** int(ee)
        fs, m, d = [], n, 2
        while m > 1:
            e = 0
            while m % d == 0:
                m //= d
                e += 1
            if e:
                fs.append(f"{d}^{e}" if e > 1 else str(d))
            d += 1
        return {"k": "primes", "a": n, "s": nice("*".join(fs))}
    if k == "pw":
        bb, ee = b.split("^")
        return {"k": "pow", "a": [int(bb), int(ee)], "s": nice(b)}
    if k == "pi":
        return {"k": "pq", "a": val(b), "s": nice(b) + "π"}
    if k == "t":
        return {"k": "time", "a": b, "s": b}
    if k == "w":
        return {"k": "word", "a": b, "s": b}
    raise ValueError("unknown spec " + spec)


def named(spec):
    out = []
    for bit in spec.split(","):
        n, v = bit.split("=")
        f = num_field(v)
        f["l"] = n
        out.append(f)
    return out


def part(label, spec):
    spec = spec.strip()
    if spec == "-":
        return {"p": label, "self": 1}
    if spec == "?":
        raise ValueError("unresolved ?")
    fs = named(spec) if NAMED.match(spec) else [field(spec)]
    return {"p": label, "f": fs}


def line(rest):
    rest = rest.strip()
    if NAMED.match(rest) and ";" not in rest:
        return [part("", rest)]
    out = []
    for bit in rest.split(";"):
        bit = bit.strip()
        m = re.match(r"^([a-z]{1,4})=(.*)$", bit)
        if m and PART.match(m.group(1)):
            out.append(part(m.group(1), m.group(2)))
        else:
            out.append(part("", bit))
    return out


def main():
    data = {}
    for fn in sorted(os.listdir(SRC)):
        if not fn.endswith(".txt"):
            continue
        pid = fn[:-4]
        for ln in open(os.path.join(SRC, fn), encoding="utf-8"):
            ln = ln.strip()
            if not ln or ln.startswith("#"):
                continue
            n, rest = ln.split(":", 1)
            try:
                parts = line(rest)
            except Exception as e:
                raise SystemExit(f"{pid} Q{n}: {e}")
            if all(p.get("self") for p in parts):
                continue  # nothing to type: the student marks it with the mark scheme
            data[f"{pid}-{n}"] = parts
    js = "// Typed-answer checks for the IGCSE past paper questions. Built by tools/past-answers.py from tools/pastans/*.txt (do not edit by hand).\n"
    js += "window.IGPA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    open(OUT, "w", encoding="utf-8").write(js)
    boxes = sum(len(p.get("f", [])) for v in data.values() for p in v)
    print(f"{len(data)} questions with answer boxes, {boxes} boxes -> {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
