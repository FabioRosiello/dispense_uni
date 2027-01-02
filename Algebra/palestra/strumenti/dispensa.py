#!/usr/bin/env python3
"""Porta nel sito enunciati e dimostrazioni della dispensa: legge ../nuova/*/chapter_*.tex e DispensaAlgebraNuova.pdf
e scrive sorgenti/contenuti/dispensa.js con numero, titolo, pagina e testo di ogni definizione, assioma e teorema, e con
le dimostrazioni che lo seguono. I testi sono quelli della dispensa: qui cambia solo il modo di scrivere le formule.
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
        # \item[segno]: il segno al posto del pallino
        voci = [re.sub(r"^\[([^\]]*)\]\s*(.*)$", r'<li class="seg-v"><span>\1</span><div>\2</div></li>', v, flags=re.S) if v.startswith("[") else f"<li>{v}</li>" for v in voci]
        t = t[:m.start()] + f"<{tag}>" + "".join(voci) + f"</{tag}>" + t[m.end():]


def allineate(f):
    """passaggi allineati: su uno schermo stretto (classe al-s) ogni riga sta per conto suo e può andare a capo"""
    m = re.fullmatch(r"\\begin\{aligned\}(.*)\\end\{aligned\}", f, re.S)
    if not m:
        return "$$%s$$" % f
    righe = [r.replace("&", " ").strip() for r in re.split(r"\\\\(?:\[[^\]]*\])?", m.group(1)) if r.strip()]
    return '<div class="al-l">$$%s$$</div><div class="al-s">%s</div>' % (f, "".join("<p>$\\displaystyle %s$</p>" % r for r in righe))


def affiancate(f):
    """formule separate da \\qquad: ognuna in un pezzo suo, così su uno schermo stretto va a capo intera"""
    pz = ["$\\displaystyle %s$" % x.strip() for x in f.split("\\qquad") if x.strip()]
    return pz[0] if len(pz) == 1 else " ".join('<span class="fi">%s</span>' % x for x in pz)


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
            f = " ".join(allineate(x.strip()) if "\\begin{" in x else '<div class="fo">%s</div>' % affiancate(x) for x in f.split("\\qquad\\qquad"))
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


def dimostrazione(t, rif):
    """una dimostrazione: in più ci sono i riquadri dei casi, la targhetta di quelle aggiunte e i rimandi da toccare"""
    t = re.sub(r"\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}", "{{catene}}", t, flags=re.S)           # l'unica figura: le due catene del Teorema 16.1
    t = re.sub(r"\\(?:begin|end)\{minipage\}(?:\[[^\]]*\]\{[^}]*\})?|\\hfill", "", t)
    t = t.replace("\\aggiunta", '<span class="badge">non è negli appunti</span>')
    t = re.sub(r"\\ref\{([^}]*)\}", lambda m: '<a href="#%s">%s</a>' % (("pdf-c" if m.group(1).startswith("cap:") else "d-") + rif[m.group(1)], rif[m.group(1)]), t)
    i = 0
    while (i := t.find("\\begin{caso}", i)) >= 0:                                                       # il titolo può avere graffe dentro
        a = t.index("{", i + len("\\begin{caso}"))
        b = chiusa(t, a)
        t = t[:i] + '<div class="caso"><b class="caso-t">' + t[a + 1:b] + "</b>\n\n" + t[b + 1:]
    t = testo(t.replace("\\end{caso}", "</div>"), rif)
    return re.sub(r"(?:<br>\s*)+(?=</?(?:div|ul|ol)\b)|(?<=</div>)\s*(?:<br>\s*)+|(?<=</b>)\s*(?:<br>\s*)+|(?<=</[uo]l>)\s*(?:<br>\s*)+", "", t).strip()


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
        rif.update((x, str(cap)) for x in re.findall(r"\\label\{(cap:[^}]*)\}", s))
        pulito = re.sub(r"(?<!\\)%.*", lambda m: " " * len(m.group(0)), s)                                 # senza commenti, con le stesse posizioni
        dim = [(m.start(), m.group(1) or "", m.group(2)) for m in re.finditer(r"\\begin\{dimostrazione\}(?:\[((?:[^\[\]]|\{[^}]*\})*)\])?(.*?)\\end\{dimostrazione\}", pulito, re.S)]
        inizi = []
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
            inizi.append(m.start())
            voci.append((num, cap, tipo, s[a + 1:e], corpo, []))
        for dove_d, tit, d in dim:                                     # ogni dimostrazione è dell'ultimo enunciato che la precede
            voci[len(voci) - len(inizi) + sum(x < dove_d for x in inizi) - 1][5].append((tit, d))
    righe = []
    for num, cap, tipo, tit, corpo, dimo in voci:
        if num not in dove:
            raise SystemExit("pagina non trovata per " + num)
        v = {"c": cap, "k": tipo, "t": testo(tit, rif), "p": dove[num], "h": testo(corpo, rif)}
        for campo, x in AGGIUNTE.get(num, {}).items():
            v[campo] = v.get(campo, "") + (" " if campo in v else "") + x
        if dimo:
            v["d"] = [[testo(a, rif), dimostrazione(b, rif)] for a, b in dimo]
        elif "\\senzadim" in corpo:
            v["s"] = 1
        righe.append("  %s: %s" % (json.dumps(num), json.dumps(v, ensure_ascii=False)))
    with open(ESCE, "w", encoding="utf-8") as o:
        o.write("/* GENERATO da strumenti/dispensa.py: enunciati di DispensaAlgebraNuova.pdf. Non modificare a mano.\n   c = capitolo, k = tipo, t = titolo, p = pagina del PDF, h = testo, d = dimostrazioni [[titolo, testo], …], s = il programma non chiede la dimostrazione */\n")
        o.write("const DISP_CAP = " + json.dumps({str(c): testo(t, rif) for c, t in capitoli.items()}, ensure_ascii=False) + ";\n")
        o.write("const DISP = {\n" + ",\n".join(righe) + "\n};\n")
    print(len(righe), "enunciati,", sum(len(v[5]) for v in voci), "dimostrazioni,", os.path.getsize(ESCE) // 1024, "KB")


if __name__ == "__main__":
    main()
