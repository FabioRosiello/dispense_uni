#!/usr/bin/env python3
"""Porta nel sito gli enunciati della dispensa: legge ../nuova/*/chapter_*.tex e DispensaAlgebraNuova.pdf
e scrive sorgenti/contenuti/dispensa.js con numero, titolo, pagina e testo di ogni definizione, assioma e teorema.
Uso (da qualunque cartella):  python3 strumenti/dispensa.py      (serve pdftotext, per i numeri di pagina)"""
import glob, json, os, re, subprocess

QUI = os.path.dirname(os.path.abspath(__file__))
ALGEBRA = os.path.join(QUI, "..", "..")
PDF = os.path.join(ALGEBRA, "DispensaAlgebraNuova.pdf")
ESCE = os.path.join(QUI, "..", "sorgenti", "contenuti", "dispensa.js")
OPERATORI = "In Su Bi Map Corr Rel Diag Ker Eq Part OL OS Minor Maggior Div Mult Id".split()
# al posto delle figure: per l'algoritmo di Euclide i passi a parole, per i due reticoli il disegno del sito (campo "f")
AGGIUNTE = {"13.5": {"h": "<ol><li>Se $a = 0$ il massimo comun divisore è $b$, se $b = 0$ è $a$.</li><li>Altrimenti divido, $a = qb + r$ con $0 \\leq r \\lt b$, e metto $b$ al posto di $a$ ed $r$ al posto di $b$.</li><li>Ripeto finché il resto è $0$: il massimo comun divisore è l'ultimo resto diverso da $0$.</li></ol>"}, "17.14": {"f": "m3n5"}}


def chiusa(s, i):
    """posizione della graffa che chiude quella aperta in i"""
    d = 0
    while i < len(s):
        if s[i] == "\\":
            i += 2
            continue
        d += (s[i] == "{") - (s[i] == "}")
        if d == 0:
            return i
        i += 1
    raise ValueError("graffa non chiusa")


def formula(t):
    t = t.replace("\\mbN", "\\N").replace("\\mbZ", "\\Z").replace("\\mbQ", "\\Q").replace("\\mbR", "\\R")
    t = t.replace("\\mcP", "\\pw").replace("\\mcF", "\\mathcal{F}").replace("\\mcA", "\\mathcal{A}")
    t = t.replace("\\imm", "\\im").replace("\\MCD", "\\mcd").replace("\\Delta", "\\triangle").replace("\\Img", "\\operatorname{Im}")
    t = t.replace("\\vero", "\\mathrm{V}").replace("\\falso", "\\mathrm{F}").replace("<", "\\lt ").replace(">", "\\gt ")
    for o in OPERATORI:
        t = re.sub(r"\\%s(?![a-zA-Z])" % o, lambda m: "\\operatorname{%s}" % o, t)
    return re.sub(r"\s+", " ", t).strip()


def elenchi(t):
    """itemize ed enumerate, anche uno dentro l'altro"""
    dentro = re.compile(r"\\begin\{(itemize|enumerate)\}(?:\[[^\]]*\])?((?:(?!\\begin\{(?:itemize|enumerate)\}).)*?)\\end\{\1\}", re.S)
    while True:
        m = dentro.search(t)
        if not m:
            return t
        tag = "ul" if m.group(1) == "itemize" else "ol"
        voci = [v.strip() for v in re.split(r"\\item(?![a-zA-Z])", m.group(2))[1:]]
        t = t[:m.start()] + f"<{tag}>" + "".join(f"<li>{v}</li>" for v in voci) + f"</{tag}>" + t[m.end():]


def testo(t, rif):
    t = re.sub(r"(?<!\\)%.*", "", t)
    t = re.sub(r"\\begin\{center\}.*?\\end\{center\}", "", t, flags=re.S)
    t = re.sub(r"\\senzadim|\\nobreak|\\par(?![a-z])|\\small(?![a-z])|\\vspace\{[^}]*\}|\\label\{[^}]*\}|\\centering", "", t)
    # le formule si mettono da parte, così le sostituzioni sul testo non le toccano
    messe = []

    def via(m):
        f = formula(m.group(1) or m.group(2))
        if m.group(0).startswith("\\["):      # due formule affiancate vanno una sotto l'altra: sul telefono non ci stanno
            # in un riquadro centrato, ma come formula nel testo: così le più lunghe vanno a capo
            f = " ".join(("$$%s$$" if "\\begin{" in x else '<div class="fo">$\\displaystyle %s$</div>') % x.strip() for x in f.split("\\qquad\\qquad"))
        else:
            f = "$%s$" % f
        messe.append(f)
        return "\x00%d\x00" % (len(messe) - 1)

    t = re.sub(r"\\\[(.*?)\\\]|(?<!\\)\$(.*?)(?<!\\)\$", via, t, flags=re.S)
    t = re.sub(r"\\ref\{([^}]*)\}", lambda m: rif.get(m.group(1), "?"), t)
    t = elenchi(t)
    for _ in range(4):
        t = re.sub(r"\\textbf\{([^{}]*)\}", r"<b>\1</b>", t)
        t = re.sub(r"\\(?:emph|textit)\{([^{}]*)\}", r"<i>\1</i>", t)
        t = re.sub(r"\\mbox\{([^{}]*)\}", r"\1", t)
    t = t.replace("~", " ").replace("\\dots", "…").replace("\\ldots", "…").replace("\\quad", " ").replace("\\ ", " ").replace("\\\\", "<br>")
    t = re.sub(r"\n\s*\n", "<br>", t)
    t = re.sub(r"\s+", " ", t).strip()
    t = re.sub(r"^(?:<br>\s*)+|(?:\s*<br>)+$", "", t)
    return re.sub(r"\x00(\d+)\x00", lambda m: messe[int(m.group(1))], t)


def pagine():
    fuori = subprocess.run(["pdftotext", "-layout", PDF, "-"], capture_output=True, text=True, check=True).stdout
    dove = {}
    for p, t in enumerate(fuori.split("\f"), 1):
        for m in re.finditer(r"^\s*(?:Definizione|Assioma|Teorema|Lemma|Corollario|Proposizione) (\d+\.\d+) — ", t, re.M):
            dove.setdefault(m.group(1), p)
    return dove


def main():
    dove, voci, rif = pagine(), [], {}
    capitoli = {}
    for f in sorted(glob.glob(os.path.join(ALGEBRA, "nuova", "*", "chapter_*.tex")), key=lambda x: int(re.search(r"chapter_(\d+)", x).group(1))):
        cap, s, k = int(re.search(r"chapter_(\d+)", f).group(1)), open(f, encoding="utf-8").read(), 0
        capitoli[cap] = re.search(r"\\chapter\{([^}]*)\}", s).group(1)
        for m in re.finditer(r"\\(dfn|ass)(?:\[([^\]]*)\])?\{|\\begin\{(Teorema|Proposizione|Lemma|Corollario)\}\{", s):
            a = m.end() - 1
            e = chiusa(s, a)
            j = s.index("{", e)
            g = chiusa(s, j)
            k += 1
            num = f"{cap}.{k}"
            if m.group(1):
                tipo, corpo, eti = {"dfn": "Definizione", "ass": "Assioma"}[m.group(1)], s[j + 1:g], ("def:" if m.group(1) == "dfn" else "ass:") + (m.group(2) or "")
            else:
                tipo, corpo, eti = m.group(3), s[g + 1:s.index("\\end{%s}" % m.group(3), g)], {"Teorema": "teo:", "Proposizione": "prop:", "Lemma": "lem:", "Corollario": "cor:"}[m.group(3)] + s[j + 1:g]
            rif[eti] = num
            voci.append((num, cap, tipo, s[a + 1:e], corpo))
    righe = []
    for num, cap, tipo, tit, corpo in voci:
        if num not in dove:
            raise SystemExit("pagina non trovata per " + num)
        v = {"c": cap, "k": tipo, "t": testo(tit, rif), "p": dove[num], "h": testo(corpo, rif)}
        for campo, x in AGGIUNTE.get(num, {}).items():
            v[campo] = v.get(campo, "") + (" " if campo in v else "") + x
        righe.append("  %s: %s" % (json.dumps(num), json.dumps(v, ensure_ascii=False)))
    with open(ESCE, "w", encoding="utf-8") as o:
        o.write("/* GENERATO da strumenti/dispensa.py: enunciati di DispensaAlgebraNuova.pdf. Non modificare a mano.\n   c = capitolo, k = tipo, t = titolo, p = pagina del PDF, h = testo */\n")
        o.write("const DISP_CAP = " + json.dumps({str(c): testo(t, rif) for c, t in capitoli.items()}, ensure_ascii=False) + ";\n")
        o.write("const DISP = {\n" + ",\n".join(righe) + "\n};\n")
    print(len(righe), "enunciati,", os.path.getsize(ESCE) // 1024, "KB")


if __name__ == "__main__":
    main()
