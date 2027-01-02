/* Domande ed esercizi generati a caso. Le risposte non sono mai scritte a mano: si calcolano sulla
   traccia estratta (tavole di verità, regioni di Venn, prova di tutti i casi in Z_n, diagrammi di Hasse).
   Ogni funzione riceve R, un generatore di numeri casuali in [0, 1), e restituisce una domanda con la stessa
   forma di quelle in contenuti/domande.js. */
const GEN = (() => {
  const r = String.raw;
  // ---------- utilità ----------
  const ri = (R, a, b) => a + Math.floor(R() * (b - a + 1));
  const uno = (R, xs) => xs[Math.floor(R() * xs.length)];
  const mescola = (R, xs) => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const alcuni = (R, xs, k) => mescola(R, xs).slice(0, k);
  const mod = (a, m) => ((a % m) + m) % m;
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const fin = (f, max = 400) => { for (let i = 0; i < max; i++) { const x = f(); if (x) return x; } return null; };
  const ins = xs => xs.length ? r`\{` + xs.join(",") + r`\}` : r`\varnothing`;
  const ba = x => r`\overline{${x}}`;
  const VF = b => b ? "V" : "F", SN = b => b ? "sì" : "no";
  const misto = righe => righe.some(x => x[1] === "V" || x[1] === "sì" || x[1] === 1) && righe.some(x => x[1] === "F" || x[1] === "no" || x[1] === 0);

  // ==================== LOGICA ====================
  const P = { o: "v", n: "p" }, Qq = { o: "v", n: "q" };
  const val = (f, e) => f.o === "v" ? e[f.n] : f.o === "n" ? !val(f.a, e) : f.o === "&" ? val(f.a, e) && val(f.b, e) : f.o === "|" ? val(f.a, e) || val(f.b, e) : f.o === ">" ? !val(f.a, e) || val(f.b, e) : val(f.a, e) === val(f.b, e);
  const SEG = { "&": r`\land`, "|": r`\lor`, ">": r`\to`, "=": r`\leftrightarrow` };
  const tex = (f, dentro) => f.o === "v" ? f.n : f.o === "n" ? r`\neg ` + tex(f.a, true) : (dentro ? "(" : "") + tex(f.a, true) + SEG[f.o] + " " + tex(f.b, true) + (dentro ? ")" : "");
  const RIGHE = [{ p: true, q: true }, { p: true, q: false }, { p: false, q: true }, { p: false, q: false }];
  const tav = f => RIGHE.map(e => val(f, e) ? 1 : 0).join("");
  const nome = i => ["$p$ vera e $q$ vera", "$p$ vera e $q$ falsa", "$p$ falsa e $q$ vera", "$p$ falsa e $q$ falsa"][i];
  const conn = f => f.o === "v" ? 0 : f.o === "n" ? 1 + conn(f.a) : 1 + conn(f.a) + conn(f.b);
  const usa = (f, n) => f.o === "v" ? f.n === n : f.o === "n" ? usa(f.a, n) : usa(f.a, n) || usa(f.b, n);
  function forma(R, d) {
    if (d === 0) { const v = R() < 0.5 ? P : Qq; return R() < 0.3 ? { o: "n", a: v } : v; }
    if (d === 2 && R() < 0.15) return { o: "n", a: forma(R, 1) };
    const o = uno(R, ["&", "|", ">", ">", "|", "&", "="]);
    const g = ri(R, 0, 2);
    return { o, a: forma(R, g === 1 ? 0 : d - 1), b: forma(R, g === 0 ? 0 : d - 1) };
  }
  const vuota = f => f.o === "v" ? false : f.o === "n" ? vuota(f.a) : vuota(f.a) || vuota(f.b) || ["p", "q"].some(n => !usa(f, n));
  function forme(R, n, lo, hi) {
    const m = new Map();
    for (let i = 0; i < n * 8 && m.size < n; i++) { const f = forma(R, 2), c = conn(f); if (c >= lo && c <= hi && usa(f, "p") && usa(f, "q") && !vuota(f)) m.set(tex(f), f); }
    return [...m.values()];
  }
  const DUE = { "1100": "$p$ è vera", "0011": "$p$ è falsa", "1010": "$q$ è vera", "0101": "$q$ è falsa", "1001": "$p$ e $q$ hanno lo stesso valore", "0110": "$p$ e $q$ hanno valori diversi" };
  const quando = t => { const v = [...t].map((x, i) => x === "1" ? i : -1).filter(i => i >= 0); return DUE[t] ? `vera esattamente quando ${DUE[t]}` : v.length === 4 ? "sempre vera" : v.length === 0 ? "sempre falsa" : v.length === 1 ? `vera solo per ${nome(v[0])}` : v.length === 3 ? `falsa solo per ${nome([0, 1, 2, 3].find(i => t[i] === "0"))}` : ""; };
  function equivalenti(R) {
    return fin(() => {
      const F = forme(R, 90, 2, 4), dato = uno(R, F.filter(f => conn(f) >= 3)); if (!dato) return null;
      const t = tav(dato); if (t === "1111" || t === "0000") return null;
      const si = F.filter(f => f !== dato && tav(f) === t), no = F.filter(f => { const u = tav(f); return u !== t; });
      if (si.length < 3) return null;
      const vicini = no.filter(f => [...tav(f)].filter((c, i) => c !== t[i]).length === 1);
      const k = ri(R, 1, 3), xs = mescola(R, [...alcuni(R, si, k), ...alcuni(R, vicini.length > 4 ? vicini : no, 5 - k)]);
      return { sez: "lg", tipo: "segna", testo: `Marcare tutte e sole le forme proposizionali logicamente equivalenti a $${tex(dato)}$.`,
        righe: xs.map(f => { const u = tav(f), i = [0, 1, 2, 3].find(i => u[i] !== t[i]); return [`$${tex(f)}$`, u === t ? 1 : 0, u === t ? `È ${quando(u)}, come la forma data.` : `Per ${nome(i)} è ${u[i] === "1" ? "vera" : "falsa"}, la forma data è ${t[i] === "1" ? "vera" : "falsa"}.`]; }),
        nota: `La forma data è ${quando(t)}.` };
    });
  }
  function tautologie(R) {
    return fin(() => {
      const F = forme(R, 160, 2, 4), T = F.filter(f => tav(f) === "1111"), C = F.filter(f => tav(f) === "0000"), X = F.filter(f => !/^(0000|1111)$/.test(tav(f)));
      if (T.length < 2 || !C.length) return null;
      const k = ri(R, 1, 2), xs = mescola(R, [...alcuni(R, T, k), uno(R, C), ...alcuni(R, X, 4 - k)]);
      return { sez: "lg", tipo: ["T", "C", "X"], testo: "Di ciascuna forma proposizionale dire se è una tautologia (T), una contraddizione (C) o nessuna delle due (X).",
        righe: xs.map(f => { const t = tav(f); return [`$${tex(f)}$`, t === "1111" ? "T" : t === "0000" ? "C" : "X", t === "1111" ? "È vera in tutte e quattro le righe della tavola." : t === "0000" ? "È falsa in tutte e quattro le righe della tavola." : `È vera per ${nome(t.indexOf("1"))}, falsa per ${nome(t.indexOf("0"))}.`]; }) };
    });
  }
  function quantificatori(R) {
    return fin(() => {
      const n = ri(R, 4, 5), A = [...Array(n).keys()].map(i => i + 1), k = ri(R, 4, n + 2);
      const rel = [[r`x\le y`, (x, y) => x <= y], [r`x<y`, (x, y) => x < y], [`x+y=${k}`, (x, y) => x + y === k], [r`x\mid y`, (x, y) => y % x === 0], [r`x\ne y`, (x, y) => x !== y], [r`x+y\text{ è pari}`, (x, y) => (x + y) % 2 === 0], [r`xy\le ${k}`, (x, y) => x * y <= k]];
      const righe = alcuni(R, rel, 5).map(([t, f]) => {
        const ae = R() < 0.5, xprimo = R() < 0.5;                                  // ae: per ogni … esiste …; xprimo: la prima variabile è x
        const [u, v] = xprimo ? ["x", "y"] : ["y", "x"], g = xprimo ? f : (a, b) => f(b, a);
        const testo = `$${ae ? r`\forall ${u}\in A\ \exists ${v}\in A` : r`\exists ${u}\in A\ \forall ${v}\in A`}\\,(${t})$`;
        if (ae) { const no = A.find(a => !A.some(b => g(a, b))); return [testo, VF(no === undefined), no === undefined ? `Per $${u}=${A.join(",")}$ si può prendere, nell'ordine, $${v}=${A.map(a => A.find(b => g(a, b))).join(",")}$.` : `Per $${u}=${no}$ non c'è nessun $${v}$ che va bene.`]; }
        const si = A.find(a => A.every(b => g(a, b)));
        return [testo, VF(si !== undefined), si !== undefined ? `$${u}=${si}$ va bene per tutti i $${v}$.` : `Nessun $${u}$ va bene per tutti: ${A.map(a => `con $${u}=${a}$ fallisce $${v}=${A.find(b => !g(a, b))}$`).join(", ")}.`];
      });
      return misto(righe) ? { sez: "lg", tipo: "vf", testo: `Sia $A=${ins(A)}$. Vero o falso?`, righe, nota: r`Con $\forall\dots\exists\dots$ il secondo elemento può dipendere dal primo; con $\exists\dots\forall\dots$ deve essere lo stesso per tutti.` } : null;
    });
  }

  // ==================== INSIEMI ====================
  // ogni espressione è l'insieme delle regioni di Venn che occupa: 3 bit (sta in a, in b, in c) → 8 regioni
  const BASE = { a: 0b10101010, b: 0b11001100, c: 0b11110000 };
  const OPI = { "∪": [r`\cup`, (x, y) => x | y], "∩": [r`\cap`, (x, y) => x & y], "∖": [r`\smallsetminus`, (x, y) => x & ~y & 255], "△": [r`\triangle`, (x, y) => x ^ y] };
  const masc = e => typeof e === "string" ? BASE[e] : OPI[e.o][1](masc(e.a), masc(e.b));
  const texI = (e, d) => typeof e === "string" ? e : (d ? "(" : "") + texI(e.a, true) + OPI[e.o][0] + " " + texI(e.b, true) + (d ? ")" : "");
  const lett = e => typeof e === "string" ? e : lett(e.a) + lett(e.b);
  function espr(R, d, v = ["a", "b", "c"]) {
    if (d === 0) return uno(R, v);
    const o = uno(R, ["∪", "∩", "∖", "∖", "∪", "∩", "△"]), a = espr(R, d === 1 ? 0 : ri(R, 0, 1), v), b = espr(R, d === 1 ? 0 : (typeof a === "string" ? 1 : ri(R, 0, 1)), v);
    return { o, a, b };
  }
  const buona = e => typeof e !== "string" && masc(e) !== 0 && new Set(lett(e)).size === 3 && JSON.stringify(e.a) !== JSON.stringify(e.b) && [e.a, e.b].every(s => typeof s === "string" || s.a !== s.b);
  const reg = (m) => [0, 1, 2, 3, 4, 5, 6, 7].find(i => m >> i & 1);
  const scelta = i => ["a", "b", "c"].map((s, k) => `$${s}=${i >> k & 1 ? r`\{1\}` : r`\varnothing`}$`).join(", ");
  const contro = (X, Y, nx, ny) => { const i = reg(X & ~Y & 255); return `Con ${scelta(i)} si ha $${nx}=${r`\{1\}`}$ e $${ny}=${r`\varnothing`}$.`; };
  function relazioneInsiemi(R) {
    return fin(() => {
      const x = espr(R, 2), y = espr(R, 2); if (!buona(x) || !buona(y)) return null;
      const X = masc(x), Y = masc(y), su = (X & ~Y & 255) === 0, giu = (Y & ~X & 255) === 0;
      if (texI(x) === texI(y) || (!su && !giu) || (su && giu && R() < 0.5)) return null;
      const tutti = r`Con $a=b=c=\varnothing$ sono tutti e due vuoti, quindi uguali.`;
      return { sez: "in", tipo: "segna", testo: `Assumendo $x=${texI(x)}$ e $y=${texI(y)}$, marcare tutte e sole le formule che sono vere per ogni scelta di $a$, $b$ e $c$.`, righe: [
        [r`$x\subseteq y$`, su ? 1 : 0, su ? "Ogni regione di Venn che sta in $x$ sta anche in $y$." : contro(X, Y, "x", "y")],
        [r`$x\subset y$`, 0, su ? "L'inclusione c'è, ma non sempre stretta: " + tutti.replace("Con", "con") : contro(X, Y, "x", "y")],
        [r`$x=y$`, su && giu ? 1 : 0, su && giu ? "Occupano le stesse regioni di Venn." : su ? contro(Y, X, "y", "x") : contro(X, Y, "x", "y")],
        [r`$x\ne y$`, 0, tutti],
        [r`$y\subseteq x$`, giu ? 1 : 0, giu ? "Ogni regione di Venn che sta in $y$ sta anche in $x$." : contro(Y, X, "y", "x")],
        [r`$y\subset x$`, 0, giu ? "L'inclusione c'è, ma non sempre stretta: " + tutti.replace("Con", "con") : contro(Y, X, "y", "x")]], };
    });
  }
  function identita(R) {
    return fin(() => {
      const pool = []; for (let i = 0; i < 160; i++) { const e = espr(R, 2); if (buona(e)) pool.push(e); }
      const righe = [], visti = new Set(), k = ri(R, 2, 3);
      for (const e of pool) {
        if (righe.length >= 5) break;
        const m = masc(e), t = texI(e), vero = righe.filter(x => x[1]).length < k;
        const alt = pool.filter(g => texI(g) !== t && g.o !== e.o && !visti.has(texI(g)) && (vero ? masc(g) === m : masc(g) !== m && [...Array(8).keys()].filter(i => (masc(g) ^ m) >> i & 1).length === 1));
        if (visti.has(t) || !alt.length) continue;
        const g = uno(R, alt), G = masc(g); visti.add(t); visti.add(texI(g));
        const d = m & ~G & 255 ? [m, G] : [G, m];
        righe.push([`$${t}=${texI(g)}$`, vero ? 1 : 0, vero ? "I due membri occupano le stesse regioni di Venn." : (() => { const i = reg(d[0] & ~d[1] & 255), sx = d[0] === m; return `Con ${scelta(i)} il membro di sinistra è $${sx ? r`\{1\}` : r`\varnothing`}$ e quello di destra $${sx ? r`\varnothing` : r`\{1\}`}$.`; })()]);
      }
      return righe.length === 5 && misto(righe) ? { sez: "in", tipo: "segna", testo: "Dire quali delle seguenti identità valgono per ogni scelta degli insiemi $a$, $b$, $c$.", righe: mescola(R, righe) } : null;
    });
  }

  // ==================== APPLICAZIONI ====================
  // ogni formula ha la sua condizione eseguibile: E, N o X si decide provando tutte le applicazioni tra insiemi piccoli
  const an = (f, z) => f.map((v, i) => v === z ? i : -1).filter(i => i >= 0);
  const FORM = [
    [r`$\forall x,y\in a\,(f(x)=f(y)\Rightarrow x=y)$`, (f, a, b) => a.every(x => a.every(y => f[x] !== f[y] || x === y))],
    [r`$\forall x,y\in a\,(x\ne y\Rightarrow f(x)\ne f(y))$`, (f, a, b) => a.every(x => a.every(y => x === y || f[x] !== f[y]))],
    [r`$\forall x,y\in a\,(x=y\Rightarrow f(x)=f(y))$`, (f, a, b) => a.every(x => a.every(y => x !== y || f[x] === f[y]))],
    [r`$\exists x,y\in a\,(x\ne y\land f(x)=f(y))$`, (f, a, b) => a.some(x => a.some(y => x !== y && f[x] === f[y]))],
    [r`$\exists x,y\in a\,(x\ne y\land f(x)\ne f(y))$`, (f, a, b) => a.some(x => a.some(y => x !== y && f[x] !== f[y]))],
    [r`$\exists x,y\in a\,(x\ne y\lor f(x)=f(y))$`, (f, a, b) => a.some(x => a.some(y => x !== y || f[x] === f[y]))],
    [r`per ogni $z\in b$, $\ant{f}(\{z\})$ ha al più un elemento`, (f, a, b) => b.every(z => an(f, z).length <= 1)],
    [r`per ogni $z\in b$, $\ant{f}(\{z\})\ne\varnothing$`, (f, a, b) => b.every(z => an(f, z).length > 0)],
    [r`esiste $z\in b$ tale che $\ant{f}(\{z\})$ abbia almeno due elementi`, (f, a, b) => b.some(z => an(f, z).length > 1)],
    [r`esiste $z\in b$ tale che $\ant{f}(\{z\})=\varnothing$`, (f, a, b) => b.some(z => !an(f, z).length)],
    [r`per ogni $x\in a$, $\ant{f}(\{f(x)\})=\{x\}$`, (f, a, b) => a.every(x => an(f, f[x]).length === 1)],
    [r`$\forall z\in b\,\exists x\in a\,(f(x)=z)$`, (f, a, b) => b.every(z => f.includes(z))],
    [r`$\forall x\in a\,\exists z\in b\,(f(x)=z)$`, (f, a, b) => a.every(x => b.includes(f[x]))],
    [r`$\exists z\in b\,\forall x\in a\,(f(x)\ne z)$`, (f, a, b) => b.some(z => a.every(x => f[x] !== z))],
    [r`$\exists z\in b\,\exists x\in a\,(f(x)=z)$`, (f, a, b) => b.some(z => f.includes(z))],
    [r`$\exists z\in b\,\forall x\in a\,(f(x)=z)$`, (f, a, b) => b.some(z => a.every(x => f[x] === z))],
    [r`$\im{f}(a)=b$`, (f, a, b) => new Set(f).size === b.length],
    [r`$\ant{f}(b)=a$`, (f, a, b) => a.every(x => b.includes(f[x]))],
    [r`$f$ ha una sezione`, (f, a, b) => b.every(z => f.includes(z))],
    [r`$f$ ha una retrazione`, (f, a, b) => new Set(f).size === a.length],
    [r`il nucleo di equivalenza di $f$ è la relazione di uguaglianza in $a$`, (f, a, b) => a.every(x => a.every(y => (f[x] === f[y]) === (x === y)))],
    [r`il nucleo di equivalenza di $f$ ha una classe con almeno due elementi`, (f, a, b) => b.some(z => an(f, z).length > 1)],
  ];
  const tutteF = (() => { let v = null; return () => { if (v) return v; v = []; for (let m = 1; m <= 3; m++) for (let n = 1; n <= 3; n++) { const a = [...Array(m).keys()], b = [...Array(n).keys()]; for (let c = 0; c < n ** m; c++) { const f = a.map(i => Math.floor(c / n ** i) % n); v.push([f, a, b]); } } return v; }; })();
  const inie = f => new Set(f).size === f.length, surie = (f, b) => new Set(f).size === b.length;
  function formuleFunzioni(R) {
    const ini = R() < 0.5, pr = ini ? f => inie(f) : (f, a, b) => surie(f, b), nm = ini ? "iniettiva" : "suriettiva", E = ini ? "I" : "S";
    return fin(() => {
      const righe = alcuni(R, FORM, 5).map(([t, c]) => {
        const T = tutteF(), v = T.map(x => c(...x)), w = T.map(x => pr(...x));
        const cl = v.every((q, i) => q === w[i]) ? E : v.every((q, i) => q !== w[i]) ? "N" : "X";
        const sempre = v.every(Boolean), altra = !ini ? T.every((x, i) => v[i] === inie(x[0])) : T.every((x, i) => v[i] === surie(x[0], x[2]));
        const altraN = !ini ? T.every((x, i) => v[i] !== inie(x[0])) : T.every((x, i) => v[i] !== surie(x[0], x[2]));
        const perche = cl === E ? `Dice proprio che $f$ è ${nm}.` : cl === "N" ? `È la negazione della ${ini ? "iniettività" : "suriettività"}.` : sempre ? "Vale per ogni applicazione (con dominio non vuoto): non dice nulla su $f$."
          : altra ? `Dice che $f$ è ${ini ? "suriettiva" : "iniettiva"}, che è un'altra proprietà.` : altraN ? `Dice che $f$ non è ${ini ? "suriettiva" : "iniettiva"}, che è un'altra proprietà.` : (() => { const q = T.map((x, i) => [x, v[i], w[i]]), z = q.find(k => k[1] !== k[2]), y = q.find(k => k[1] === k[2]); return "Non equivale né alla proprietà né alla sua negazione."; })();
        return [t, cl, perche];
      });
      return new Set(righe.map(x => x[1])).size === 3 ? { sez: "fn", tipo: [E, "N", "X"], testo: `Siano $a$ e $b$ insiemi non vuoti e $f\\colon a\\to b$ un'applicazione. Di ciascuna condizione dire se equivale a «$f$ è ${nm}» (${E}), a «$f$ non è ${nm}» (N) oppure a nessuna delle due (X).`, righe } : null;
    });
  }
  function tabella(R) {
    return fin(() => {
      const n = ri(R, 6, 7), A = [...Array(n).keys()].map(i => i + 1), perm = R() < 0.25, f = perm ? mescola(R, A) : A.map(() => uno(R, A)), F = x => f[x - 1];
      const im = [...new Set(f)].sort((a, b) => a - b), ant = z => A.filter(x => F(x) === z), t = R() < 0.5;
      const cand = [];
      cand.push([r`$f$ è iniettiva`, VF(im.length === n), im.length === n ? "Sulla seconda riga i valori sono tutti diversi." : (() => { const z = im.find(z => ant(z).length > 1), [x, y] = ant(z); return `$f(${x})=f(${y})=${z}$.`; })()]);
      cand.push([r`$f$ è suriettiva`, VF(im.length === n), im.length === n ? "Tutti gli elementi di $A$ compaiono sulla seconda riga." : `$${A.find(z => !im.includes(z))}$ non compare mai sulla seconda riga.`]);
      { const z = uno(R, A), vero = ant(z), g = R() < 0.5 ? vero : (() => { const y = uno(R, A); return vero.includes(y) ? vero.filter(q => q !== y) : [...vero, y].sort((a, b) => a - b); })();
        cand.push([`$${r`\ant{f}(\{${z}\})`}=${ins(g)}$`, VF(g.join() === vero.join()), `Le colonne con $${z}$ sotto sono quelle di $${ins(vero)}$.`]); }
      { const S = alcuni(R, A, 3).sort((a, b) => a - b), vero = [...new Set(S.map(F))].sort((a, b) => a - b), g = R() < 0.5 ? vero : (() => { const y = uno(R, A); return vero.includes(y) ? vero.filter(q => q !== y) : [...vero, y].sort((a, b) => a - b); })();
        if (g.length) cand.push([`$${r`\im{f}`}(${ins(S)})=${ins(g)}$`, VF(g.join() === vero.join()), `$${S.map(x => `f(${x})=${F(x)}`).join(",\\ ")}$: l'immagine è $${ins(vero)}$.`]); }
      { const k = R() < 0.5 ? im.length : Math.max(1, im.length + uno(R, [-1, 1]));
        cand.push([`Il nucleo di equivalenza di $f$ ha $${k}$ ${k === 1 ? "classe" : "classi"}`, VF(k === im.length), `Le classi sono tante quanti i valori assunti: $${r`\im{f}(A)=`}${ins(im)}$, quindi $${im.length}$.`]); }
      { const x = uno(R, A), y = R() < 0.5 ? F(F(x)) : uno(R, A);
        cand.push([`$(f\\circ f)(${x})=${y}$`, VF(F(F(x)) === y), `$f(${x})=${F(x)}$ e $f(${F(x)})=${F(F(x))}$.`]); }
      { const fi = A.filter(x => F(x) === x);
        cand.push([`$f$ ha almeno un elemento fissato (cioè tale che $f(x)=x$)`, VF(fi.length > 0), fi.length ? `$f(${fi[0]})=${fi[0]}$.` : "Nessuna colonna ha lo stesso numero sopra e sotto."]); }
      const righe = alcuni(R, cand, 5);
      return misto(righe) ? { sez: "fn", tipo: "vf", testo: `Sia $f\\colon A\\to A$, con $A=${ins(A)}$, l'applicazione definita dalla tabella<div class="tw"><table class="t c"><tbody><tr><th>$x$</th>${A.map(x => `<td>$${x}$</td>`).join("")}</tr><tr><th>$f(x)$</th>${f.map(x => `<td>$${x}$</td>`).join("")}</tr></tbody></table></div>Vero o falso?`, righe, dati: { f } } : null;
    });
  }

  // ==================== EQUIVALENZE ====================
  const parti = A => [...Array(1 << A.length).keys()].map(m => A.filter((_, i) => m >> i & 1));
  function classiParti(R) {
    return fin(() => {
      const n = ri(R, 4, 5), A = [...Array(n).keys()].map(i => i + 1), k = ri(R, 2, n - 2), S = A.slice(0, k), T = A.slice(k);
      const inv = [
        [X => X.filter(x => S.includes(x)).length, r`|X\cap${ins(S)}|=|Y\cap${ins(S)}|`],
        [X => X.filter(x => T.includes(x)).length % 2, r`|X\cap${ins(T)}|\equiv_2|Y\cap${ins(T)}|`],
        [X => X.filter(x => S.includes(x)).join(), r`X\cap${ins(S)}=Y\cap${ins(S)}`],
        [X => X.filter(x => T.includes(x)).length, r`|X\cap${ins(T)}|=|Y\cap${ins(T)}|`],
        [X => X.length % 3, r`|X|\equiv_3|Y|`], [X => X.includes(1) ? 1 : 0, r`(1\in X\leftrightarrow1\in Y)`]];
      const [u, v] = alcuni(R, inv, 2), h = X => u[0](X) + "|" + v[0](X), L = parti(A), cl = new Map(); L.forEach(X => cl.set(h(X), [...(cl.get(h(X)) || []), X]));
      const N = cl.size, N1 = R() < 0.55 ? N : N + uno(R, [-1, 1, 2]), X = uno(R, L), q = cl.get(h(X)).length, q1 = R() < 0.55 ? q : Math.max(1, q + uno(R, [-1, 1, 2]));
      const [W, Z] = R() < 0.5 ? alcuni(R, cl.get(h(uno(R, L))).concat(L.slice(0, 1)), 2) : alcuni(R, L, 2);
      if (W.join() === Z.join() || N < 3) return null;
      const altre = [...cl.values()].map(c => c.length), max = Math.max(...altre), min = Math.min(...altre);
      const righe = [
        [`$|${r`\pw(A)/\sigma`}|=${N1}$`, VF(N1 === N), `Le classi corrispondono alle coppie di valori possibili delle due condizioni: sono $${N}$.`],
        [`$|[${ins(X)}]_\\sigma|=${q1}$`, VF(q1 === q), q <= 6 ? `La classe è $${ins(cl.get(h(X)).map(ins))}$.` : `Ci sono $${q}$ parti di $A$ che verificano le stesse condizioni di $${ins(X)}$.`],
        [`$${ins(W)}\\,\\sigma\\,${ins(Z)}$`, VF(h(W) === h(Z)), u[0](W) !== u[0](Z) ? `Non verificano $${u[1].replace(/X/g, ins(W)).replace(/Y/g, ins(Z))}$.` : v[0](W) !== v[0](Z) ? `Non verificano $${v[1].replace(/X/g, ins(W)).replace(/Y/g, ins(Z))}$.` : "Verificano tutte e due le condizioni."],
        [r`Le classi hanno tutte lo stesso numero di elementi`, VF(max === min), max === min ? `Hanno tutte $${max}$ elementi.` : `Ce n'è una con $${min}$ e una con $${max}$ elementi.`]];
      return misto(righe) ? { sez: "eq", tipo: "vf", testo: `Sia $A=${ins(A)}$. In $\\pw(A)$ sia $\\sigma$ la relazione di equivalenza definita da: per ogni $X,Y\\in\\pw(A)$, $X\\,\\sigma\\,Y$ se e solo se $${u[1]}$ e $${v[1]}$. Vero o falso?`, righe } : null;
    });
  }
  function modulo(R) {
    return fin(() => {
      const m = ri(R, 5, 14), [t, g] = uno(R, [[r`a^2\equiv_{${m}}b^2`, x => x * x], [r`a^2+a\equiv_{${m}}b^2+b`, x => x * x + x], [r`3a\equiv_{${m}}3b`, x => 3 * x], [r`a^3\equiv_{${m}}b^3`, x => x * x * x], [r`2a\equiv_{${m}}2b`, x => 2 * x]]);
      const h = x => mod(g(x), m), Z = [...Array(m).keys()], N = new Set(Z.map(h)).size; if (N === m || N < 2) return null;
      const cl = x => Z.filter(y => h(y) === h(x)), un = xs => xs.map(x => `[${x}]_{${m}}`).join(r`\cup`);
      const c = ri(R, 0, m - 1), C = cl(c), C1 = R() < 0.5 ? C : (() => { const y = uno(R, Z); return C.includes(y) ? (C.length > 1 ? C.filter(q => q !== y) : [...C, mod(y + 1, m)].sort((a, b) => a - b)) : [...C, y].sort((a, b) => a - b); })();
      const x = ri(R, -m, 2 * m), y = R() < 0.5 ? uno(R, cl(mod(x, m))) + m * ri(R, -1, 1) : ri(R, -m, 2 * m), N1 = R() < 0.55 ? N : N + uno(R, [-1, 1]);
      if (x === y) return null;
      const righe = [
        [`$[${c}]_\\rho=${un(C1)}$`, VF(C1.join() === C.join()), `Provando i resti da $0$ a $${m - 1}$: $[${c}]_\\rho=${un(C)}$.`],
        [`$${x}\\,\\rho\\,${y < 0 ? `(${y})` : y}$`, VF(h(x) === h(y)), `Modulo $${m}$ i due valori sono $${h(x)}$ e $${h(y)}$.`],
        [`$|\\Z/\\rho|=${N1}$`, VF(N1 === N), `I valori possibili modulo $${m}$ sono $${ins([...new Set(Z.map(h))].sort((a, b) => a - b))}$: le classi sono $${N}$.`],
        [r`$\rho$ è di equivalenza`, "V", "È il nucleo di un'applicazione: «hanno lo stesso valore» è sempre una relazione di equivalenza."]];
      return misto(righe) ? { sez: "eq", tipo: "vf", testo: `Sia $\\rho$ la relazione binaria in $\\Z$ definita da: $a\\,\\rho\\,b\\sse ${t}$. Vero o falso?`, righe: mescola(R, righe) } : null;
    });
  }
  function partizioni(R) {
    return fin(() => {
      const n = ri(R, 5, 6), A = [...Array(n).keys()].map(i => i + 1);
      const casuale = () => { const k = ri(R, 2, n - 1), B = [...Array(k)].map(() => []); mescola(R, A).forEach((x, i) => B[i < k ? i : ri(R, 0, k - 1)].push(x)); return B.map(b => b.sort((a, c) => a - c)).sort((a, b) => a[0] - b[0]); };
      const righe = [...Array(5)].map(() => {
        const B = casuale(), t = R();
        if (t < 0.4) return [`$${ins(B.map(ins))}$`, "sì", "Blocchi non vuoti, a due a due disgiunti, con unione $A$."];
        if (t < 0.6) { const i = B.findIndex(b => b.length > 1); if (i < 0) return null; const x = B[i][0], C = B.map((b, j) => j === i ? b.slice(1) : b); return [`$${ins(C.map(ins))}$`, "no", `Manca $${x}$.`]; }
        if (t < 0.85) { const x = uno(R, A), j = B.findIndex(b => !b.includes(x)); const C = B.map((b, q) => q === j ? [...b, x].sort((a, c) => a - c) : b); return [`$${ins(C.map(ins))}$`, "no", `$${x}$ sta in due blocchi diversi.`]; }
        return [`$${ins([r`\varnothing`, ...B.map(ins)])}$`, "no", "Il vuoto non può essere un blocco di una partizione."];
      });
      return righe.every(Boolean) && misto(righe) && new Set(righe.map(x => x[0])).size === 5 ? { sez: "eq", tipo: "sn", testo: `Sia $A=${ins(A)}$. Quali di questi insiemi sono partizioni di $A$?`, righe } : null;
    });
  }

  // ==================== ORDINI ====================
  const divs = n => [...Array(n).keys()].map(i => i + 1).filter(d => n % d === 0);
  function divisibilita(R) {
    return fin(() => {
      const N = uno(R, [24, 30, 36, 40, 48, 60, 72, 84, 90]), D = divs(N), S = alcuni(R, D, ri(R, 6, 7)).sort((a, b) => a - b), Pz = ORD.crea(S, (a, b) => b % a === 0), A = ORD.analisi(Pz), I = ORD.idx(Pz);
      if (ORD.totale(Pz)) return null;
      const nc = []; I.forEach(i => I.forEach(j => { if (i < j && !ORD.confr(Pz, i, j)) nc.push([i, j]); }));
      const [i, j] = uno(R, nc), f = ORD.inf(Pz, [i, j]), s = ORD.sup(Pz, [i, j]), cand = [];
      cand.push([r`$(S,|)$ è un reticolo`, VF(A.R.ok), A.R.ok ? "Ogni coppia di elementi non confrontabili ha inf e sup in $S$." : testo(A.tRet)]);
      cand.push([r`$(S,|)$ ha minimo`, VF(A.m >= 0), testo(A.tMin)], [r`$(S,|)$ ha massimo`, VF(A.M >= 0), testo(A.tMax)]);
      { const g = mcd(S[i], S[j]); cand.push([`$\\inf\\{${S[i]},${S[j]}\\}=${g}$`, VF(f >= 0 && S[f] === g), f >= 0 && S[f] === g ? `$${g}$ sta in $S$ ed è il massimo dei minoranti.` : f >= 0 ? `$${g}$ è il MCD, ma non sta in $S$: in $S$ l'inf è $${S[f]}$.` : `$${g}$ è il MCD, ma non sta in $S$, e in $S$ l'inf non esiste.`]); }
      { const g = S[i] * S[j] / mcd(S[i], S[j]); cand.push([`$\\sup\\{${S[i]},${S[j]}\\}=${g}$`, VF(s >= 0 && S[s] === g), s >= 0 && S[s] === g ? `$${g}$ sta in $S$ ed è il minimo dei maggioranti.` : s >= 0 ? `$${g}$ è il mcm, ma non sta in $S$: in $S$ il sup è $${S[s]}$.` : `$${g}$ è il mcm, ma non sta in $S$, e in $S$ il sup non esiste.`]); }
      if (A.R.ok) cand.push([r`$(S,|)$ è distributivo`, VF(A.D.ok), testo(A.tDis)], [r`$(S,|)$ è complementato`, VF(A.compl), testo(A.tCom)]);
      const righe = alcuni(R, cand, 5);
      return misto(righe) ? { sez: "or", tipo: "vf", testo: `Sia $S=${ins(S)}$ e consideriamo l'insieme $(S,|)$ ordinato per divisibilità. Vero o falso?`, righe, hasse: { el: S, le: (a, b) => b % a === 0 } } : null;
    });
  }
  const testo = h => h;                                                                    // le spiegazioni di ORD.analisi sono già in HTML
  function sottoreticoli(R) {
    return fin(() => {
      const U = [1, 2, 3], L = parti(U), key = X => X.join(""), et = X => ins(X), righe = [], visti = new Set();
      for (let t = 0; t < 60 && righe.length < 4; t++) {
        const k = ri(R, 3, 6), F = alcuni(R, L, k).sort((a, b) => a.length - b.length || key(a).localeCompare(key(b))), ks = new Set(F.map(key)); if (visti.has([...ks].join())) continue;
        let male = null;
        for (const X of F) for (const Y of F) { if (male) break; const i = X.filter(x => Y.includes(x)), u = U.filter(x => X.includes(x) || Y.includes(x)); if (!ks.has(key(i))) male = [X, Y, r`\cap`, i]; else if (!ks.has(key(u))) male = [X, Y, r`\cup`, u]; }
        const si = !male; if (righe.filter(x => x[1] === SN(si)).length >= 2) continue;
        visti.add([...ks].join());
        righe.push([`$${ins(F.map(et))}$`, SN(si), si ? "Intersezioni e unioni di due suoi elementi restano dentro." : `$${et(male[0])}${male[2]}${et(male[1])}=${et(male[3])}$ non ci sta.`]);
      }
      return righe.length === 4 && misto(righe) ? { sez: "or", tipo: "sn", testo: r`Sia $L=\pw(\{1,2,3\})$, ordinato per inclusione. Quali di questi sono sottoreticoli di $L$?`, righe: mescola(R, righe), nota: r`Un sottoreticolo deve contenere, per ogni coppia di suoi elementi, l'intersezione e l'unione. Ordinata per inclusione una parte può essere un reticolo anche senza essere un sottoreticolo.` } : null;
    });
  }
  const cif = n => String(Math.abs(n)).split("").reduce((s, c) => s + +c, 0);
  const DPr = (x, y) => x !== y && (y === 0 || (x !== 0 && y % x === 0));
  const REL = [
    ["N", r`a=b\lor s(a)<s(b)`, (a, b) => a === b || cif(a) < cif(b), "Con «$a=b$ oppure strettamente minore» si ottiene sempre un ordine."],
    ["N", r`s(a)\le s(b)`, (a, b) => cif(a) <= cif(b), "$1$ e $10$ hanno la stessa somma delle cifre: non è antisimmetrica."],
    ["Z", r`a=b\lor a^2<b^2`, (a, b) => a === b || a * a < b * b, "Con «$a=b$ oppure strettamente minore» si ottiene sempre un ordine."],
    ["Z", r`a^2\le b^2`, (a, b) => a * a <= b * b, "$1$ e $-1$ sono in relazione nei due versi: non è antisimmetrica."],
    ["N", r`a=b\lor2a<b`, (a, b) => a === b || 2 * a < b, "Da $2a<b$ e $2b<c$ segue $2a<c$; $2a<b$ e $2b<a$ sono incompatibili."],
    ["Z", r`a\mid b`, (a, b) => a === 0 ? b === 0 : b % a === 0, "$1\\mid-1$ e $-1\\mid1$: non è antisimmetrica."],
    ["N", r`a\mid b`, (a, b) => a === 0 ? b === 0 : b % a === 0, "In $\\N$ la divisibilità è una relazione d'ordine."],
    ["N", r`a\mid b\land a\equiv_3b`, (a, b) => (a === 0 ? b === 0 : b % a === 0) && (b - a) % 3 === 0, "Tutte e due le condizioni sono transitive, e la divisibilità in $\\N$ è antisimmetrica."],
    ["Z", r`|a-b|\le1`, (a, b) => Math.abs(a - b) <= 1, "Non è antisimmetrica ($0$ e $1$) e nemmeno transitiva ($0$, $1$, $2$)."],
    ["N", r`a\le b\land a\equiv_2b`, (a, b) => a <= b && (b - a) % 2 === 0, "Intersezione di un ordine e di una relazione riflessiva e transitiva: resta un ordine."],
    ["N", r`a=b\lor a+b\text{ è dispari}`, (a, b) => a === b || (a + b) % 2 === 1, "$1$ e $2$ sono in relazione nei due versi: non è antisimmetrica."],
    ["N", r`a=b\lor(a\text{ è pari}\land b\text{ è dispari})`, (a, b) => a === b || (a % 2 === 0 && b % 2 === 1), "Se $a\\ne b$ sono in relazione, $a$ è pari e $b$ è dispari: il verso opposto è impossibile, e non ci sono catene più lunghe da controllare."],
    ["N", r`a=b\lor s(a)\text{ è un divisore proprio di }s(b)`, (a, b) => a === b || DPr(cif(a), cif(b)), "«Divisore proprio» è transitiva e antisimmetrica, e l'uguaglianza dà la riflessività."],
    ["Z", r`a<b`, (a, b) => a < b, "Non è riflessiva: è un ordine stretto."],
    ["N", r`a^2\le b^2`, (a, b) => a * a <= b * b, "In $\\N$ equivale ad $a\\le b$."],
    ["Z", r`a\le b\lor a\equiv_2b`, (a, b) => a <= b || (b - a) % 2 === 0, "$0$ e $2$ sono in relazione nei due versi: non è antisimmetrica."],
  ];
  const DOMINI = { N: [...Array(31).keys()].concat([100, 101]), Z: [...Array(25).keys()].map(i => i - 12) };
  const ordine = (V, f) => V.every(a => f(a, a)) && V.every(a => V.every(b => a === b || !(f(a, b) && f(b, a)))) && V.every(a => V.every(b => !f(a, b) || V.every(c => !f(b, c) || f(a, c))));
  function relazioniOrdine(R) {
    return fin(() => {
      const righe = alcuni(R, REL, 5).map(([d, t, f, p]) => [`in $\\${d}$: $a\\,\\rho\\,b\\sse ${t}$`, SN(ordine(DOMINI[d], f)), p]);
      return misto(righe) ? { sez: "or", tipo: "sn", testo: "Quali delle seguenti sono relazioni d'ordine (largo)? $s(n)$ è la somma delle cifre di $n$ in base $10$.", righe } : null;
    });
  }

  // ==================== OPERAZIONI ====================
  const co = (k, x) => k === 0 ? "" : k === 1 ? x : `${ba(k)}${x}`;
  const somma = xs => { const v = xs.filter(Boolean); return v.length ? v.join("+") : ba(0); };
  const Zn = n => [...Array(n).keys()];
  function lineare(R) {
    return fin(() => {
      const n = uno(R, [6, 8, 10, 12, 14, 15, 20, 21]), al = ri(R, 1, n - 1), be = ri(R, 1, n - 1), ga = R() < 0.6 ? 0 : ri(R, 1, n - 1), Z = Zn(n), op = (a, b) => mod(al * a + be * b + ga, n);
      const ass = Z.every(a => Z.every(b => Z.every(c => op(op(a, b), c) === op(a, op(b, c))))); if ((!ass && R() < 0.75) || (al === 1 && be === 1)) return null;
      const comm = Z.every(a => Z.every(b => op(a, b) === op(b, a))), sx = Z.filter(e => Z.every(b => op(e, b) === b)), dx = Z.filter(e => Z.every(a => op(a, e) === a)), id = Z.filter(a => op(a, a) === a);
      const A = mod(al * al - al, n), C = mod(be - be * be, n), G = mod((al - be) * ga, n), cx = ass ? null : fin(() => { const [a, b, c] = [uno(R, Z), uno(R, Z), uno(R, Z)]; return op(op(a, b), c) !== op(a, op(b, c)) ? [a, b, c] : null; }) || [];
      const k = R() < 0.5 ? id.length : Math.max(0, id.length + uno(R, [-1, 1]));
      const lista = xs => xs.map(x => `$${ba(x)}$`).join(", ");
      const righe = [
        [`$*$ è associativa?`, SN(ass), `$(a*b)*c-a*(b*c)=${somma([co(A, "a"), co(C, "c"), G ? ba(G) : ""])}$${ass ? ", sempre nulla." : cx.length ? `: per esempio con $a=${ba(cx[0])}$, $b=${ba(cx[1])}$, $c=${ba(cx[2])}$ non è nulla.` : ", non sempre nulla."}`],
        [`$*$ è commutativa?`, SN(comm), comm ? "Scambiando $a$ e $b$ la formula non cambia." : (() => { const [a, b] = fin(() => { const a = uno(R, Z), b = uno(R, Z); return op(a, b) !== op(b, a) ? [a, b] : null; }) || [1, 0]; return `$${ba(a)}*${ba(b)}=${ba(op(a, b))}$ e $${ba(b)}*${ba(a)}=${ba(op(b, a))}$.`; })()],
        [`Ci sono neutri a sinistra?`, SN(sx.length > 0), sx.length ? `${lista(sx)}: verificano $e*b=b$ per ogni $b$.` : be !== 1 ? `Servirebbe $${somma([co(al, "e"), co(be, "b"), ga ? ba(ga) : ""])}=b$ per ogni $b$, cioè $${co(al, "e")}${ga ? "+" + ba(ga) : ""}=${co(mod(1 - be, n), "b")}$: il secondo membro cambia con $b$.` : `Servirebbe $${co(al, "e")}=${ba(mod(-ga, n))}$, che non ha soluzioni in $\\Z_{${n}}$.`],
        [`Ci sono neutri a destra?`, SN(dx.length > 0), dx.length ? `${lista(dx)}: verificano $a*e=a$ per ogni $a$.` : al !== 1 ? `Servirebbe $${co(be, "e")}${ga ? "+" + ba(ga) : ""}=${co(mod(1 - al, n), "a")}$ per ogni $a$: il secondo membro cambia con $a$.` : `Servirebbe $${co(be, "e")}=${ba(mod(-ga, n))}$, che non ha soluzioni in $\\Z_{${n}}$.`],
        [`Gli elementi idempotenti sono $${k}$?`, SN(k === id.length), id.length ? `$a*a=a$ vale per ${id.length > 8 ? `$${id.length}$ elementi` : lista(id)}: ${id.length === 1 ? "è uno solo" : `sono $${id.length}$`}.` : "$a*a=a$ non vale per nessun elemento."]];
      return misto(righe) ? { sez: "op", tipo: "sn", testo: `Sia $*$ l'operazione binaria in $\\Z_{${n}}$ definita da: $\\forall a,b\\in\\Z_{${n}}\\,(a*b=${somma([co(al, "a"), co(be, "b"), ga ? ba(ga) : ""])})$.`, righe, dati: { n, al, be, ga } } : null;
    });
  }
  function bilineare(R) {
    return fin(() => {
      const n = uno(R, [6, 8, 9, 10, 12, 15, 25]), al = ri(R, 1, n - 1), be = R() < 0.5 ? 1 : ri(R, 2, n - 1), ga = R() < 0.7 ? 0 : ri(R, 1, n - 1), Z = Zn(n), op = (a, b) => mod(al * a * b + be * (a + b) + ga, n);
      const ass = Z.every(a => Z.every(b => Z.every(c => op(op(a, b), c) === op(a, op(b, c))))); if (!ass) return null;
      const e = Z.find(x => Z.every(b => op(x, b) === b)); if (e === undefined && R() < 0.8) return null;
      const u = e === undefined ? uno(R, Z) : R() < 0.5 ? e : mod(e + ri(R, 1, n - 1), n), inv = e === undefined ? [] : Z.filter(a => Z.some(b => op(a, b) === e)), x = uno(R, Z), ix = e === undefined ? undefined : Z.find(b => op(x, b) === e);
      const id = Z.filter(a => op(a, a) === a), pr = `${co(al, "ab")}+${be === 1 ? "a+b" : `${ba(be)}(a+b)`}${ga ? "+" + ba(ga) : ""}`;
      const righe = [
        [`Il neutro è $${ba(u)}$?`, SN(u === e), e === undefined ? "Non c'è elemento neutro." : `Il neutro è $${ba(e)}$: $${ba(e)}*b=b$ per ogni $b$.`],
        [`$(\\Z_{${n}},*)$ è un monoide?`, SN(e !== undefined), e === undefined ? "Manca il neutro." : `È associativa e ha il neutro $${ba(e)}$.`],
        [`$(\\Z_{${n}},*)$ è un gruppo?`, SN(e !== undefined && inv.length === n), e === undefined ? "Manca il neutro." : inv.length === n ? "Ogni elemento è invertibile." : `Per esempio $${ba(Z.find(a => !inv.includes(a)))}$ non è invertibile.`],
        e === undefined ? null : [`$${ba(x)}$ è invertibile?`, SN(ix !== undefined), ix !== undefined ? `$${ba(x)}*${ba(ix)}=${ba(e)}$.` : `$${ba(x)}*b=${ba(e)}$ non ha soluzioni in $\\Z_{${n}}$.`],
        [`$${ba(0)}$ è idempotente?`, SN(id.includes(0)), `$${ba(0)}*${ba(0)}=${ba(op(0, 0))}$.`]].filter(Boolean);
      return misto(righe) ? { sez: "op", tipo: "sn", testo: `In $\\Z_{${n}}$ si consideri l'operazione $a*b=${pr}$, che è associativa e commutativa.`, righe, dati: { n, al, be, ga } } : null;
    });
  }
  function monoide(R) {
    const k = uno(R, [ri(R, 3, 12), ri(R, 20, 200)]), j = k * ri(R, 2, 60) + 1, m = k * ri(R, 2, 9), h = fin(() => { const h = ri(R, 2, 3 * k); return h % k ? h : null; });
    const cand = [
      [`$x$ è invertibile in $M$`, "V", `$x\\cdot x^{${k - 1}}=t$.`], [`l'inverso di $x$ è $x^{${k - 1}}$`, "V", `$x^{${k - 1}}\\cdot x=x^{${k}}=t$.`], [`$x^{${j}}=x$`, "V", `$${j}=${k}\\cdot${(j - 1) / k}+1$.`], [`$x^{${m}}=t$`, "V", `$${m}$ è multiplo di $${k}$.`],
      [`$x=t$`, "?", `Vera se $x=t$; falsa in $(\\Z_{${k}},+)$ con $x=${ba(1)}$.`], [`$M$ è un gruppo`, "?", "Aggiungendo a un gruppo un nuovo elemento assorbente si ottiene un monoide che non è un gruppo, con lo stesso $x$."], [`$x^{${h}}=t$`, "?", `$${k}\\nmid${h}$: vera se $x=t$, falsa in $(\\Z_{${k}},+)$ con $x=${ba(1)}$.`], [`$M$ è commutativo`, "?", "Di $M$ non si sa nulla, a parte $x$."],
      [`$x$ non è cancellabile`, "F", "Gli elementi invertibili sono cancellabili."], [`nessuna potenza di $x$ è uguale a $t$`, "F", `$x^{${k}}=t$.`], [`$x$ è cancellabile`, "V", "Gli elementi invertibili sono cancellabili."]];
    return fin(() => { const righe = alcuni(R, cand, 5); return new Set(righe.map(x => x[1])).size >= 2 && righe.some(x => x[1] === "?") && !(righe.some(x => x[0].includes("non è canc")) && righe.some(x => x[0] === "$x$ è cancellabile")) ? { sez: "op", tipo: ["V", "F", "?"], testo: `Supposti dati un monoide $M$ con elemento neutro $t$ ed un suo elemento $x$ tale che $x^{${k}}=t$, dire se ciascuna affermazione è certamente vera (V), certamente falsa (F) oppure dipende dalla scelta di $M$ e $x$ (?).`, righe } : null; });
  }
  function anelli(R) {
    const ms = fin(() => { const v = alcuni(R, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 19, 21, 25], 5); return R() < 0.5 || v.includes(2) ? v : null; }) || [2, 3, 4, 6, 7];
    return { sez: "op", tipo: { col: ["campo", "dominio di integrità", "booleano", "divisori dello zero non nulli"] }, testo: "Per ciascuno degli anelli qui elencati, indicare tutte e sole le proprietà vere.",
      righe: ms.map(m => { const Z = Zn(m), campo = Z.slice(1).every(a => Z.some(b => a * b % m === 1)), dz = [Z.slice(1).find(a => Z.slice(1).some(b => a * b % m === 0))], bo = Z.every(a => a * a % m === a), nb = Z.find(a => a * a % m !== a);
        return [`$(\\Z_{${m}},+,\\cdot)$`, [campo ? 1 : 0, dz[0] === undefined ? 1 : 0, bo ? 1 : 0, dz[0] === undefined ? 0 : 1], (dz[0] === undefined ? `$${m}$ è primo` : `$${ba(dz[0])}\\cdot${ba(Z.slice(1).find(b => dz[0] * b % m === 0))}=${ba(0)}$`) + (bo ? `; ogni elemento è uguale al suo quadrato.` : `; $${ba(nb)}^2=${ba(nb * nb % m)}$, quindi non è booleano.`)]; }),
      nota: r`$\Z_m$ è un campo se e solo se $m$ è primo; se non lo è, ha divisori dello zero non nulli.` };
  }

  // ==================== ARITMETICA ====================
  const inv = (a, m) => { a = mod(a, m); for (let x = 1; x < m; x++) if (a * x % m === 1) return x; return m === 1 ? 0 : null; };
  function invertibili(R) {
    return fin(() => {
      const a = uno(R, [6, 9, 10, 12, 14, 15, 18, 20, 21, 22, 24, 30, 35]), ms = alcuni(R, [7, 8, 9, 10, 11, 13, 14, 15, 16, 20, 21, 25, 26, 27, 28, 33, 35, 39, 49, 55, 100, 121, 300, 1000, 3000], 5);
      const righe = ms.map(m => { const g = mcd(a, m); return [`$m=${m}$`, SN(g === 1), g === 1 ? `$\\mcd(${a},${m})=1$${m < 200 ? `: l'inverso è $[${inv(a, m)}]_{${m}}$` : ""}.` : `$\\mcd(${a},${m})=${g}$.`]; });
      return misto(righe) ? { sez: "ar", tipo: "sn", testo: `Per ciascuno dei valori di $m$ elencati, dire se $[${a}]_m$ è un elemento invertibile di $(\\Z_m,\\cdot)$.`, righe, nota: r`$[a]_m$ è invertibile se e solo se $\mcd(a,m)=1$.` } : null;
    });
  }
  const eqx = (R, a, b, m) => {                                       // scrive ax ≡ b (mod m) in modo un po' camuffato
    const t = R(); if (t < 0.45) return `${a}x\\equiv_{${m}}${b}`;
    const k = ri(R, 1, 6), c = mod(a, m) + k; if (t < 0.75) return `${c === 1 ? "" : c}x\\equiv_{${m}}${k === 1 ? "" : k}x+${b}`;
    const d = ri(R, 1, m - 1); return `${a}x+${d}\\equiv_{${m}}${mod(b + d, m)}`;
  };
  const risolvi = (a, b, m) => { const d = mcd(a, m); if (mod(b, d)) return null; const m1 = m / d, a1 = mod(a / d, m1), b1 = mod(b / d, m1); return { d, m1, r: m1 === 1 ? 0 : mod(b1 * inv(a1, m1), m1) }; };
  function tipoSoluzioni(R) {
    return fin(() => {
      const m = uno(R, [10, 12, 14, 15, 18, 20, 21, 24, 26, 30]);
      const righe = [...Array(4)].map(() => { const a = ri(R, 2, 3 * m), b = ri(R, 0, 2 * m); if (a % m === 0) return null; const s = risolvi(a, b, m), d = mcd(a, m), n = mod(a, m), e = eqx(R, a, b, m);
        return [`$${e}$`, !s ? "∅" : s.d === 1 ? "u" : "m", !s ? `Si riduce a $${n}x\\equiv_{${m}}${mod(b, m)}$ e $\\mcd(${n},${m})=${d}$ non divide $${mod(b, m)}$.` : s.d === 1 ? `$\\mcd(${n},${m})=1$: una sola classe, $[${s.r}]_{${m}}$.` : `$\\mcd(${n},${m})=${d}$ divide $${mod(b, m)}$: $${d}$ classi modulo $${m}$, cioè $[${s.r}]_{${s.m1}}$.`]; });
      return righe.every(Boolean) && new Set(righe.map(x => x[1])).size === 3 && new Set(righe.map(x => x[0])).size === 4 ? { sez: "ar", tipo: ["∅", "u", "m"], testo: `Per ciascuna equazione congruenziale dire se l'insieme delle sue soluzioni in $\\Z$ è vuoto (∅), è una classe di resto modulo $${m}$ (u), è unione di più di una classe di resto modulo $${m}$ (m).`, righe } : null;
    });
  }
  function insiemeSoluzioni(R) {
    return fin(() => {
      const m = uno(R, [16, 18, 20, 24, 27, 30, 32, 36, 40, 45, 48]), c = ri(R, 3, 15), b = ri(R, 1, 9), d = ri(R, 1, 5), a = c - 1, t = b - c * d, s = risolvi(a, t, m);    // x+b ≡ c(x+d)
      if (!s && R() < 0.8) return null; if (s && (s.d === 1 || s.m1 < 3)) return null;
      const ver = s ? `$[${s.r}]_{${s.m1}}$` : r`$\varnothing$`, opz = new Set(s ? [ver, `$[${s.r}]_{${m}}$`] : [`$[${ri(R, 1, 4)}]_{${m}}$`, `$[${ri(R, 1, 3)}]_{${m / mcd(a, m)}}$`]);
      const M1 = s ? s.m1 : m / 2; for (const q of [2 * M1, M1 % 2 === 0 ? M1 / 2 : 3 * M1]) if (q !== m && q > 1 && Number.isInteger(q)) opz.add(`$[${s ? mod(s.r, q) : 1}]_{${q}}$`);
      if (s) opz.add(`$[${mod(s.r + 1, s.m1)}]_{${s.m1}}$`);
      const xs = mescola(R, [...opz].filter(o => o !== ver)).slice(0, 3), nasc = R() < 0.15, tutte = mescola(R, nasc ? xs : [...xs, ver].filter(o => o !== r`$\varnothing$`)).concat([r`$\varnothing$`, "nessuna delle precedenti"]);
      const g = mcd(a, m), tt = mod(t, m), perche = s ? `L'equazione si riduce a $${a}x\\equiv_{${m}}${tt}$; $\\mcd(${a},${m})=${g}$ divide $${tt}$ e, dividendo anche il modulo, $${a / g}x\\equiv_{${s.m1}}${mod(tt / g, s.m1)}$, cioè $x\\equiv_{${s.m1}}${s.r}$.` : `L'equazione si riduce a $${a}x\\equiv_{${m}}${tt}$, e $\\mcd(${a},${m})=${g}$ non divide $${tt}$.`;
      const giusta = !s ? r`$\varnothing$` : nasc ? "nessuna delle precedenti" : ver;
      return { sez: "ar", tipo: "segna", testo: `L'insieme delle soluzioni (in $\\Z$) dell'equazione congruenziale $x+${b}\\equiv_{${m}}${c}(x+${d})$ è:`,
        righe: tutte.map(o => [o, o === giusta ? 1 : 0, o === giusta ? perche : o === "nessuna delle precedenti" ? "La risposta giusta è tra quelle elencate." : o === r`$\varnothing$` ? "Le soluzioni ci sono: il MCD divide il termine noto." : `Non è l'insieme di tutte e sole le soluzioni${s ? `, che è ${ver}` : ""}.`]), dati: { a, t, m } };
    });
  }
  function divisori(R) {
    return fin(() => {
      const pr = alcuni(R, [2, 3, 5, 7], 3).sort((a, b) => a - b), e = pr.map((p, i) => i === 0 ? uno(R, [ri(R, 3, 9), 100, 50]) : ri(R, 1, 3)), fatt = (E, S = pr) => S.map((p, i) => E[i] === 0 ? "" : E[i] === 1 ? `${p}` : `${p}^{${E[i]}}`).filter(Boolean).join(r`\cdot`) || "1";
      const prod = xs => xs.map(x => `(${x})`).join(""), N = e.reduce((s, x) => s * (x + 1), 1), E1 = e.map((x, i) => i === 0 ? ri(R, 1, 3) : ri(R, 0, 1)), q = pr.reduce((s, p, i) => s * p ** E1[i], 1);
      const giusto = e.map((x, i) => x - E1[i] + 1), falso = e.map((x, i) => i === 0 ? x - E1[i] : x - E1[i] + 1), B = e.map((x, i) => i === 0 ? x : x + uno(R, [-1, 1])).map(x => Math.max(0, x)), mc = e.map((x, i) => Math.max(x, B[i])), md = e.map((x, i) => Math.min(x, B[i]));
      const v = R() < 0.5, w = R() < 0.5, z = R() < 0.5, k = R() < 0.5;
      const righe = [
        [`Il numero dei divisori di $n$ in $\\N$ è $${prod(e.map(x => v ? `${x}+1` : `${x}`))}$`, VF(v), `Ogni esponente va da $0$ al massimo: esponente più uno, quindi $${prod(e.map(x => `${x}+1`))}=${N}$.`],
        [`Il numero dei divisori di $n$ in $\\N$ multipli di $${q}$ è $${(k ? giusto : falso).join(r`\cdot`)}$`, VF(k || giusto.join() === falso.join()), `$${q}=${fatt(E1)}$: gli esponenti partono da $${E1.join(", ")}$, quindi le scelte sono $${giusto.join(r`\cdot`)}$.`],
        [`Il numero dei divisori di $n$ in $\\Z$ è $${z ? `2\\cdot${N}` : `${N}^2`}$`, VF(z), `Sono il doppio di quelli in $\\N$, che sono $${N}$: ogni divisore e il suo opposto.`],
        [`$${w ? "-" : ""}${fatt(w ? mc : md)}$ è un mcm tra $n$ e $${fatt(B)}$ in $(\\Z,\\cdot)$`, VF(w || mc.join() === md.join()), `Il mcm prende il massimo esponente di ogni primo: $${fatt(mc)}$; in $\\Z$ va bene anche il suo opposto.`]];
      return misto(righe) ? { sez: "ar", tipo: "vf", testo: `Sia $n=${fatt(e)}$. Vero o falso?`, righe, dati: { pr, e, q, giusto, falso, k } } : null;
    });
  }

  // ==================== CONTARE ====================
  const Bz = BigInt, fatt = n => { let p = 1n; for (let i = 2; i <= n; i++) p *= Bz(i); return p; }, bin = (n, k) => k < 0 || k > n ? 0n : fatt(n) / (fatt(k) * fatt(n - k));
  const pot = (a, b) => Bz(a) ** Bz(b), bt = (n, k) => r`\binom{${n}}{${k}}`;
  // ogni voce: [frase, [formula giusta, valore], [[formula sbagliata, valore], …], perché]
  const scegli = (R, voci) => voci.map(([f, ok, ko, p]) => { const k = ko.filter(x => x[1] !== ok[1]), v = R() < 0.5 || !k.length, u = v ? ok : uno(R, k); return [`${f} $${u[0]}$`, VF(u[1] === ok[1]), v ? p : `${p} La formula giusta è $${ok[0]}$.`]; });
  function contaParti(R) {
    return fin(() => {
      const n = ri(R, 7, 12), k = ri(R, 2, 4), h = ri(R, 2, 4), q = ri(R, 2, n - 3), s = [...Array(n + 1).keys()];
      const voci = [
        [`Il numero delle parti di $s$ di cardinalità $${k}$ è`, [bt(n, k), bin(n, k)], [[`${n}^{${k}}`, pot(n, k)], [r`\frac{${n}!}{${k}!}`, fatt(n) / fatt(k)]], "È la definizione di coefficiente binomiale."],
        [`Il numero delle parti di $s$ di cardinalità almeno $${n - 2}$ è`, [`${bt(n, n - 2)}+${bt(n, n - 1)}+${bt(n, n)}`, bin(n, n - 2) + bin(n, n - 1) + 1n], [[bt(n, n - 2), bin(n, n - 2)], [`${bt(n, n - 2)}\\cdot${bt(n, n - 1)}\\cdot${bt(n, n)}`, bin(n, n - 2) * bin(n, n - 1)]], `Le cardinalità possibili sono $${n - 2}$, $${n - 1}$ e $${n}$: casi disgiunti, si somma.`],
        [`Il numero delle parti di $s$ di cardinalità pari è`, [`2^{${n - 1}}`, pot(2, n - 1)], [[s.filter(i => i % 2 === 0).map(i => `2^{${i}}`).join("+"), s.filter(i => i % 2 === 0).reduce((t, i) => t + pot(2, i), 0n)], [`2^{${n}}`, pot(2, n)]], `Sono la metà di tutte le $2^{${n}}$ parti.`],
        [`Il numero delle parti di $\\pw(s)$ di cardinalità $${h}$ è`, [bt(`2^{${n}}`, h), (() => { let p = 1n; for (let i = 0; i < h; i++) p = p * (pot(2, n) - Bz(i)); return p / fatt(h); })()], [[`2^{${bt(n, h)}}`, pot(2, Number(bin(n, h)))], [bt(n, h), bin(n, h)]], `$|\\pw(s)|=2^{${n}}$, e se ne scelgono $${h}$ elementi.`],
        [`Fissato $t\\in s$, il numero delle parti di $s$ di cardinalità $${q}$ che contengono $t$ è`, [bt(n - 1, q - 1), bin(n - 1, q - 1)], [[bt(n, q - 1), bin(n, q - 1)], [bt(n - 1, q), bin(n - 1, q)]], `$t$ è già scelto: restano $${q - 1}$ elementi da prendere tra gli altri $${n - 1}$.`],
        [`Fissati $t,u\\in s$ diversi, il numero delle parti di $s$ che contengono $t$ e non $u$ è`, [`2^{${n - 2}}`, pot(2, n - 2)], [[`2^{${n - 1}}`, pot(2, n - 1)], [bt(n, 2), bin(n, 2)]], `Per gli altri $${n - 2}$ elementi si sceglie liberamente se metterli o no.`],
        [`Il numero delle relazioni binarie in $s$ è`, [`2^{${n * n}}`, pot(2, n * n)], [[`2^{${2 * n}}`, pot(2, 2 * n)], [`${n}^{${n}}`, pot(n, n)]], `Sono le parti di $s\\times s$, che ha $${n * n}$ elementi.`]];
      const righe = scegli(R, alcuni(R, voci, 5)); return misto(righe) ? { sez: "ct", tipo: "vf", testo: `Sia $s$ un insieme di cardinalità $${n}$. Vero o falso?`, righe } : null;
    });
  }
  function binomiali(R) {
    return fin(() => {
      const n = ri(R, 8, 40) * uno(R, [1, 1, 5, 10]), k = ri(R, 2, Math.floor(n / 2) - 1), b = bt, eq = (f, u, g, v, p) => [`$${f}=${g}$`, VF(u === v), p];
      const p1 = R() < 0.5 ? eq(b(n + 1, k + 1), bin(n + 1, k + 1), `${b(n, k)}+${b(n, k + 1)}`, bin(n, k) + bin(n, k + 1), "Formula ricorsiva: tutti e due i termini hanno sopra $n$ e sotto $k$ e $k+1$.") : eq(b(n + 1, k + 1), bin(n + 1, k + 1), `${b(n, k)}+${b(n + 1, k)}`, bin(n, k) + bin(n + 1, k), `La formula ricorsiva è $${b(n + 1, k + 1)}=${b(n, k)}+${b(n, k + 1)}$.`);
      const cmp = uno(R, [">", "<", "="]), x = bin(n, k), y = bin(n, n - k), j = k + ri(R, 1, 2), z = bin(n, j);
      const righe = mescola(R, [p1,
        [`$${b(n, k)}${cmp}${b(n, n - k)}$`, VF(cmp === "=" ? x === y : false), `Sono uguali: $${k}+${n - k}=${n}$ (simmetria).`],
        [`$2^{${n}}\\le${b(n, k)}+${b(n, n - k)}$`, VF(pot(2, n) <= x + y), `$2^{${n}}$ è la somma di tutti i $${b(n, "i")}$, che sono positivi: è più grande della somma di due soli.`],
        [`$${b(n, k)}<${b(n, j)}$`, VF(x < z), `Fino a metà riga i binomiali crescono: $${k}<${j}\\le\\frac{${n}}2$.`],
        [`$\\sum_{i=0}^{${n}}${b(n, "i")}=2^{${n}}$`, "V", `Si contano tutte le parti di un insieme di $${n}$ elementi.`]]).slice(0, 4);
      return 2 * j <= n && misto(righe) ? { sez: "ct", tipo: "vf", testo: "Vero o falso?", righe } : null;
    });
  }
  const verso = x => x === "a" ? "ad $a$" : `a $${x}$`;
  function contaFunzioni(R) {
    return fin(() => {
      const m = ri(R, 5, 30), n = ri(R, 5, 40); if (Math.abs(m - n) < 2) return null;
      const g = Math.max(m, n), p = Math.min(m, n), A = m > n ? "a" : "b", Bb = m > n ? "b" : "a";                        // A è il più grande
      const voci = [
        [`Le applicazioni da $a$ ${verso("b")} sono`, [`${n}^{${m}}`, pot(n, m)], [[`${m}^{${n}}`, pot(m, n)], [r`${m}\cdot${n}`, Bz(m * n)]], `$${n}$ scelte per ognuno dei $${m}$ elementi di $a$.`],
        [`Le applicazioni iniettive da $${Bb}$ ${verso(A)} sono`, [r`\frac{${g}!}{${g - p}!}`, fatt(g) / fatt(g - p)], [[bt(g, p), bin(g, p)], [`${p}!`, fatt(p)]], `$${g}\\cdot${g - 1}\\cdots${g - p + 1}$: $${p}$ fattori.`],
        [`Le applicazioni iniettive da $${A}$ ${verso(Bb)} sono`, ["0", 0n], [[`${p}!`, fatt(p)], [r`\frac{${g}!}{${g - p}!}`, fatt(g) / fatt(g - p)]], `$${A}$ ha più elementi di $${Bb}$: due devono avere la stessa immagine.`],
        [`Le applicazioni suriettive da $${Bb}$ ${verso(A)} sono`, ["0", 0n], [[`${p}!`, fatt(p)]], `L'immagine ha al più $${p}$ elementi.`],
        [r`Le applicazioni biettive da $a$ in sé sono`, [`${m}!`, fatt(m)], [[`${m}^{${m}}`, pot(m, m)]], "Sono le permutazioni di $a$."],
        [r`Le applicazioni costanti da $a$ a $b$ sono`, [`${n}`, Bz(n)], [[`${m}`, Bz(m)]], "Basta scegliere il valore."]];
      const righe = scegli(R, alcuni(R, voci, 5)); return misto(righe) ? { sez: "ct", tipo: "vf", testo: `Siano $|a|=${m}$ e $|b|=${n}$. Vero o falso?`, righe } : null;
    });
  }
  function contaStringhe(R) {
    return fin(() => {
      const k = ri(R, 4, 8), L = ri(R, 4, 8), j = ri(R, 2, L - 2), al = "abcdefgh".slice(0, k).split("");
      const voci = [
        [`Sono in tutto`, [`${k}^{${L}}`, pot(k, L)], [[`${L}^{${k}}`, pot(L, k)], [bt(k + L, L), bin(k + L, L)]], `$${k}$ scelte per ognuna delle $${L}$ posizioni.`],
        [`Quelle in cui $a$ appare esattamente $${j}$ volte sono`, [`${bt(L, j)}\\cdot${k - 1}^{${L - j}}`, bin(L, j) * pot(k - 1, L - j)], [[`${bt(L, j)}\\cdot${k}^{${L - j}}`, bin(L, j) * pot(k, L - j)], [`${k - 1}^{${L - j}}`, pot(k - 1, L - j)]], `Si scelgono le $${j}$ posizioni di $a$, poi le altre $${L - j}$ prendono lettere diverse da $a$.`],
        [`Quelle in cui $a$ appare almeno una volta sono`, [`${k}^{${L}}-${k - 1}^{${L}}`, pot(k, L) - pot(k - 1, L)], [[`${L}\\cdot${k}^{${L - 1}}`, Bz(L) * pot(k, L - 1)]], "Tutte meno quelle senza $a$."],
        [`Quelle che iniziano con $a$ e finiscono con $b$ sono`, [`${k}^{${L - 2}}`, pot(k, L - 2)], [[`${k}^{${L}}-2`, pot(k, L) - 2n], [`2\\cdot${k}^{${L - 1}}`, 2n * pot(k, L - 1)]], `Restano libere $${L - 2}$ posizioni.`],
        [`Quelle con caratteri a due a due distinti sono`, k > L ? [r`\frac{${k}!}{${k - L}!}`, fatt(k) / fatt(k - L)] : k === L ? [`${k}!`, fatt(k)] : ["0", 0n], k >= L ? [[bt(k, L), bin(k, L)], [`${k}^{${L}}`, pot(k, L)]] : [[`${k}!`, fatt(k)]], k >= L ? "La prima lettera ha tutte le scelte, poi ogni volta una in meno." : `Le lettere sono solo $${k}$ e le posizioni $${L}$: qualcuna si ripete.`],
        [`Quelle senza la lettera $b$ sono`, [`${k - 1}^{${L}}`, pot(k - 1, L)], [[`${k}^{${L - 1}}`, pot(k, L - 1)]], `Per ogni posizione restano $${k - 1}$ lettere.`]];
      const righe = scegli(R, alcuni(R, voci, 5)); return misto(righe) ? { sez: "ct", tipo: "vf", testo: `Si considerano le stringhe di lunghezza $${L}$ nell'alfabeto $${ins(al)}$. Vero o falso?`, righe } : null;
    });
  }

  const PER = {
    lg: [equivalenti, tautologie, quantificatori], in: [relazioneInsiemi, relazioneInsiemi, identita], fn: [formuleFunzioni, tabella], eq: [classiParti, modulo, partizioni],
    or: [divisibilita, sottoreticoli, relazioniOrdine], op: [lineare, bilineare, monoide, anelli], ar: [invertibili, tipoSoluzioni, insiemeSoluzioni, divisori], ct: [contaParti, binomiali, contaFunzioni, contaStringhe] };
  let conta = 0;
  function domanda(sez, R = Math.random) { let f; const q = fin(() => (f = uno(R, PER[sez]))(R), 20); if (q) { q.gen = f.name; q.id = "g" + (++conta) + "-" + Math.floor(Math.random() * 1e6).toString(36); q.src = "gen"; } return q; }

  // ==================== DIAGRAMMI DI HASSE SENZA FINE ====================
  const cifreMax = n => Math.max(...String(n).split("").map(Number));
  function hasse(liv = 2, R = Math.random) {
    const n = liv === 1 ? 5 : liv === 2 ? ri(R, 6, 7) : 8;
    const fam = [
      () => { const N = uno(R, [24, 30, 36, 48, 60, 72, 90, 120, 180, 210]), D = divs(N); return { t: `ordinato per divisibilità`, d: "|", el: alcuni(R, D, Math.min(n, D.length)), le: (a, b) => b % a === 0 }; },
      () => { const g = R() < 0.5, k = g ? cif : cifreMax, el = alcuni(R, [...Array(98).keys()].map(i => i + 1).concat([0, 100, 111, 121, 210, 1000]), n); return { t: r`con la relazione d'ordine $a\,\rho\,b\sse(a=b\lor f(a)$ è un divisore proprio di $f(b))$, dove $f(n)$ è la ${g ? "somma delle cifre" : "massima cifra"} di $n$ in base $10$`.replace("${g ? \"somma delle cifre\" : \"massima cifra\"}", g ? "somma delle cifre" : "massima cifra"), d: r`\rho`, el, le: (a, b) => a === b || DPr(k(a), k(b)), val: k, vn: "f" }; },
      () => { const el = alcuni(R, [...Array(60).keys()].map(i => i + 1).concat([0, 100, 200]), n); return { t: r`con la relazione d'ordine $a\,\rho\,b\sse(a=b\lor s(a)<s(b))$, dove $s(n)$ è la somma delle cifre di $n$ in base $10$`, d: r`\rho`, el, le: (a, b) => a === b || cif(a) < cif(b), val: cif, vn: "s" }; },
      () => { const k = uno(R, [2, 3, 4]), el = alcuni(R, [0, 1, -1, 2, -2, 3, -3, 4, 5, -5, 6, 7, 9, 10, 20], n); return { t: `con la relazione d'ordine $a\\,\\rho\\,b\\sse(a=b\\lor${k}a^2<b^2)$`, d: r`\rho`, el, le: (a, b) => a === b || k * a * a < b * b, val: a => a * a, vn: "q" }; },
      () => { const k = uno(R, [3, 4, 5]), D = divs(uno(R, [60, 72, 84, 90, 120, 180])); return { t: `con la relazione d'ordine $a\\,\\rho\\,b\\sse(a\\mid b\\land\\operatorname{rest}(a,${k})\\le\\operatorname{rest}(b,${k}))$, dove $\\operatorname{rest}(n,${k})$ è il resto della divisione di $n$ per $${k}$`, d: r`\rho`, el: alcuni(R, D, Math.min(n, D.length)), le: (a, b) => b % a === 0 && a % k <= b % k, val: a => a % k, vn: r`\operatorname{rest}` }; },
      () => { const C = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) C.push([i, j]); const su = R() < 0.5; return { t: su ? r`con la relazione d'ordine $(a,b)\,\rho\,(c,d)\sse(a\le c\land b\ge d)$` : r`con la relazione d'ordine $(a,b)\,\rho\,(c,d)\sse(a\le c\land b\le d)$`, d: r`\rho`, el: alcuni(R, C, n), le: su ? (p, q) => p[0] <= q[0] && p[1] >= q[1] : (p, q) => p[0] <= q[0] && p[1] <= q[1], et: p => `(${p[0]},${p[1]})` }; },
      () => { const L = parti([1, 2, 3, 4]); return { t: `ordinato per inclusione`, d: r`\subseteq`, el: alcuni(R, L, n), le: (a, b) => a.every(x => b.includes(x)), et: a => a.length ? `{${a.join(",")}}` : "∅", tx: ins }; },
      () => { const Pp = [2, 3, 5, 7], D = divs(uno(R, [48, 72, 96, 120, 144, 192, 240])); return { t: r`con la relazione d'ordine $a\,\rho\,b\sse\exists c\in\N\meno\{2,3,5,7\}\,(b=ac)$`, d: r`\rho`, el: alcuni(R, D.concat([0]), n), le: (a, b) => b === 0 || (a !== 0 && b % a === 0 && !Pp.includes(b / a)) }; }];
    const vuole = R() < (liv === 1 ? 0.6 : 0.72);
    const q = fin(() => {
      const h = uno(R, fam)(); if (h.el.length < n) return null;
      const ch = x => Array.isArray(x) ? x.length * (h.tx === ins ? 1e6 : 0) + x.reduce((s, v) => s * 100 + v, 0) : Math.abs(x) * 2 + (x < 0 ? 1 : 0); h.el.sort((a, b) => ch(a) - ch(b));
      h.et = h.et || (x => String(x).replace("-", "−")); h.tx = h.tx || (x => Array.isArray(x) ? `(${x.join(",")})` : String(x));
      const p = ORD.crea(h.el, h.le, h.et), c = ORD.coperture(p); if (ORD.totale(p) || c.length < n - 2 || c.length > 14) return null;
      const rt = ORD.reticolo(p).ok; if (rt !== vuole) return null;
      if (!rt && (ORD.minimali(p).length > n - 2 || c.length < n - 1)) return null;
      h.P = p; return h;
    }, 4000);
    if (!q) return hasse(liv, R);
    q.testo = `Sia $L=${ins(q.el.map(q.tx))}$, ${q.t}.`;
    return q;
  }

  // ==================== CONGRUENZE SENZA FINE ====================
  function euclide(a, b) { const righe = []; while (b) { const q = Math.floor(a / b), s = a % b; righe.push([a, b, q, s]); [a, b] = [b, s]; } return { d: a, righe }; }
  function bezout(a, m) {                                              // 1 = a·x + m·y, con i passaggi
    let [r0, r1, x0, x1] = [m, a, 0, 1]; while (r1 > 1) { const q = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - q * r1]; [x0, x1] = [x1, x0 - q * x1]; }
    return x1;
  }
  function congruenza(liv = 2, R = Math.random) {
    return fin(() => {
      const m = liv === 1 ? ri(R, 7, 24) : liv === 2 ? ri(R, 20, 90) : ri(R, 90, 400), c = ri(R, 2, liv === 1 ? 20 : 3 * m), e = liv === 1 ? 0 : ri(R, 0, m), b0 = ri(R, 0, m), b1 = ri(R, 1, 2 * m);
      const A = c - e, B = b1 - b0, a = mod(A, m), b = mod(B, m); if (a < 2 || c === e) return null;
      const d = mcd(a, m), s = risolvi(a, b, m); if (d === 1 && R() < 0.45) return null; if (d > m / 3) return null; if (!s && R() < 0.8) return null;
      const X = (k, t) => k === 0 ? `${t}` : `${k === 1 ? "" : k}n${t ? "+" + t : ""}`;
      const testo = `${X(c, b0)}\\equiv_{${m}}${X(e, b1)}`, passi = [];
      passi.push(e || b0 || a !== c || b !== b1 ? `Si portano le $n$ a sinistra e i numeri a destra: $${A}n\\equiv_{${m}}${B}$${A !== a || B !== b ? `, cioè (riducendo modulo $${m}$) $${a}n\\equiv_{${m}}${b}$` : ""}.` : `L'equazione è già nella forma $an\\equiv_m b$.`);
      const E = euclide(m, a); passi.push(`MCD con l'algoritmo di Euclide: $${E.righe.map(([x, y, q, z]) => `${x}=${q}\\cdot${y}${z ? "+" + z : ""}`).join(",\\ ")}$. Quindi $\\mcd(${a},${m})=${d}$.`);
      if (!s) { passi.push(`$${d}$ non divide $${b}$: <b>nessuna soluzione</b>.`); return { testo, m, c, e, b0, b1, sol: null, passi }; }
      const { m1, r: x } = s, a1 = mod(a / d, m1), b2 = mod(b / d, m1);
      passi.push(d === 1 ? "Il MCD è $1$: c'è una sola classe di soluzioni." : `$${d}$ divide $${b}$: si divide tutto per $${d}$, <b>anche il modulo</b>. Resta $${a / d}n\\equiv_{${m1}}${b / d}$.`);
      if (m1 === 1) passi.push("Il modulo è diventato $1$: ogni intero è soluzione.");
      else if (a1 === 1) passi.push(`Il coefficiente è già $1$: $n\\equiv_{${m1}}${b2}$.`);
      else { const v = inv(a1, m1), z = bezout(a1, m1); passi.push(`Inverso di $${a1}$ modulo $${m1}$: risalendo le divisioni si trova $1=${a1}\\cdot${z < 0 ? `(${z})` : z}+${m1}\\cdot${(1 - a1 * z) / m1 < 0 ? `(${(1 - a1 * z) / m1})` : (1 - a1 * z) / m1}$, quindi l'inverso è $${z}${z !== v ? `\\equiv_{${m1}}${v}` : ""}$.`); passi.push(`Si moltiplica per l'inverso: $n\\equiv_{${m1}}${b2}\\cdot${v}=${b2 * v}${b2 * v !== x ? `\\equiv_{${m1}}${x}` : ""}$.`); }
      const S1 = c * x + b0, S2 = e * x + b1; passi.push(`Verifica con $n=${x}$: a sinistra $${S1}$, a destra $${S2}$; la differenza è $${S1 - S2}=${m}\\cdot${(S1 - S2) / m < 0 ? `(${(S1 - S2) / m})` : (S1 - S2) / m}$.`);
      return { testo, m, c, e, b0, b1, sol: { r: x, m: m1 }, passi };
    });
  }
  return { domanda, PER, hasse, congruenza, mcd, mod, ins, inv, bin, mescola, uno, FORM, tutteF };
})();
