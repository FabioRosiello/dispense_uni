// Verifica dei generatori: si estraggono molte domande e si ricalcola la risposta leggendo il testo prodotto,
// senza usare i dati interni del generatore (tranne dove la traccia è una formula in Z_n, riletta comunque dal testo).
import { prova, male, contiVeri, uguale, R, int, mod, mcd, parti, mappe, cart, equiv, ordine, classi, zn, eRet, eDis, eCom, infP, supP, minP, maxP, tav, sempre, insiemi, numero, f$, bin, f_, anello, cif, sc, GEN, ORD, Pdiv } from "./comune.mjs";

const VF = b => b ? "V" : "F", SN = b => b ? "sì" : "no";
const ins = s => JSON.parse(s.replace(/\\varnothing/g, "[]").replace(/\\\{/g, "[").replace(/\\\}/g, "]"));       // da {1,{2}} scritto in TeX a elenchi
const lin = s => { const o = { x: 0, k: 0 }; for (const m of s.replace(/\\,/g, "").matchAll(/([+-]?)(\d*)(x|n)?/g)) { if (!m[0]) continue; const v = (m[1] === "-" ? -1 : 1) * (m[2] === "" ? 1 : +m[2]); if (m[3]) o.x += v; else o.k += v; } return o; };  // ax+b
const cong = s => { const [a, b] = s.split(/\\equiv_\{\d+\}/), m = +/\\equiv_\{(\d+)\}/.exec(s)[1], p = lin(a), q = lin(b); return { m, f: x => mod((p.x - q.x) * x + p.k - q.k, m) }; };
const N = 160;

// ogni voce: funzione che dal testo della domanda ricalcola le risposte, riga per riga
const RILEGGI = {
  equivalenti: q => { const t = tav(/a \$(.*)\$\./.exec(q.testo)[1]); return q.righe.map(x => +(tav(f$(x[0])) === t)); },
  tautologie: q => q.righe.map(x => ({ "1111": "T", "0000": "C" })[tav(f$(x[0]))] || "X"),
  quantificatori: q => {
    const A = ins(/A=(\\\{.*?\\\})\$/.exec(q.testo)[1]);
    return q.righe.map(x => {
      const [, q1, v1, q2, v2, rel] = /\\(forall|exists) (\w)\\in A\\ \\(forall|exists) (\w)\\in A\\,\((.*)\)\$$/.exec(x[0]), k = +(/\d+$/.exec(rel) || [0])[0];
      const g = rel === "x\\le y" ? (x, y) => x <= y : rel === "x<y" ? (x, y) => x < y : rel === "x\\mid y" ? (x, y) => y % x === 0 : rel === "x\\ne y" ? (x, y) => x !== y : /^x\+y=/.test(rel) ? (x, y) => x + y === k : /pari/.test(rel) ? (x, y) => (x + y) % 2 === 0 : /^xy\\le/.test(rel) ? (x, y) => x * y <= k : null;
      const e = (o, f) => o === "forall" ? A.every(f) : A.some(f); return VF(e(q1, a => e(q2, b => { const u = { [v1]: a, [v2]: b }; return g(u.x, u.y); })));
    });
  },
  relazioneInsiemi: q => { const m = /\$x=(.*?)\$ e \$y=(.*?)\$/.exec(q.testo), xy = [insiemi(m[1]), insiemi(m[2])]; return q.righe.map(x => +sempre(f$(x[0]), xy)); },
  identita: q => q.righe.map(x => +sempre(f$(x[0]))),
  formuleFunzioni: q => { const si = q.tipo[0], pr = si === "I" ? (f, a) => new Set(f).size === a.length : (f, a, b) => new Set(f).size === b.length; return q.righe.map(x => { const c = GEN.FORM.find(z => z[0] === x[0])[1], v = GRANDI.map(t => !!c(...t)), w = GRANDI.map(t => pr(...t)); return v.every((z, i) => z === w[i]) ? si : v.every((z, i) => z !== w[i]) ? "N" : "X"; }); },
  tabella: q => {
    const f = [...q.testo.split("$f(x)$")[1].matchAll(/<td>\$(\d+)\$/g)].map(m => +m[1]), A = f.map((_, i) => i + 1), F = x => f[x - 1];
    return q.righe.map(([t]) => { let m; if (/iniettiva|suriettiva/.test(t)) return VF(new Set(f).size === f.length); if ((m = /ant\{f\}\(\\\{(\d+)\\\}\)=(.*)\$$/.exec(t))) return VF(uguale(ins(m[2]), A.filter(x => F(x) === +m[1]))); if ((m = /im\{f\}\((.*?)\)=(.*)\$$/.exec(t))) return VF(uguale(ins(m[2]), [...new Set(ins(m[1]).map(F))].sort((a, b) => a - b))); if ((m = /ha \$(\d+)\$ class/.exec(t))) return VF(+m[1] === new Set(f).size); if ((m = /circ f\)\((\d+)\)=(\d+)/.exec(t))) return VF(F(F(+m[1])) === +m[2]); if (/fissato/.test(t)) return VF(A.some(x => F(x) === x)); });
  },
  classiParti: q => {
    const A = ins(/A=(\\\{.*?\\\})\$/.exec(q.testo)[1]), [, u, v] = /se e solo se \$(.*?)\$ e \$(.*?)\$\./.exec(q.testo), P = parti(A);
    const c = s => { let m; if ((m = /^\|X\\cap(.*?)\|=\|Y/.exec(s))) { const S = ins(m[1]); return X => X.filter(x => S.includes(x)).length; } if ((m = /^\|X\\cap(.*?)\|\\equiv_2/.exec(s))) { const S = ins(m[1]); return X => X.filter(x => S.includes(x)).length % 2; } if ((m = /^X\\cap(.*?)=Y/.exec(s))) { const S = ins(m[1]); return X => X.filter(x => S.includes(x)).join(); } if (/^\|X\|\\equiv_3/.test(s)) return X => X.length % 3; if (/1\\in X/.test(s)) return X => X.includes(1); throw Error(s); };
    const f = c(u), g = c(v), r = (X, Y) => f(X) === f(Y) && g(X) === g(Y), C = classi(P, r);
    return q.righe.map(([t]) => { let m; if ((m = /\/\\sigma\|=(\d+)/.exec(t))) return VF(C.length === +m[1]); if ((m = /^\$\|\[(.*?)\]_\\sigma\|=(\d+)/.exec(t))) { const X = ins(m[1]); return VF(P.filter(Y => r(X, Y)).length === +m[2]); } if ((m = /^\$(.*?)\\,\\sigma\\,(.*?)\$$/.exec(t))) return VF(r(ins(m[1]), ins(m[2]))); return VF(new Set(C.map(k => k.length)).size === 1); });
  },
  modulo: q => {
    const m = /\\sse (.*?)\\equiv_\{(\d+)\}/.exec(q.testo), M = +m[2], g = { "a^2": a => a * a, "a^2+a": a => a * a + a, "3a": a => 3 * a, "a^3": a => a ** 3, "2a": a => 2 * a }[m[1]], r = (a, b) => mod(g(a) - g(b), M) === 0, I = int(-2 * M, 2 * M);
    return q.righe.map(([t]) => { let k; if ((k = /\\Z\/\\rho\|=(\d+)/.exec(t))) return VF(classi(R(M), r).length === +k[1]); if ((k = /^\$\[(\d+)\]_\\rho=(.*)\$$/.exec(t))) { const S = [...k[2].matchAll(/\[(\d+)\]_/g)].map(z => +z[1]); return VF(I.every(x => r(x, +k[1]) === S.includes(mod(x, M)))); } if ((k = /^\$(-?\d+)\\,\\rho\\,\(?(-?\d+)/.exec(t))) return VF(r(+k[1], +k[2])); return VF(equiv(int(-M, M), r)); });
  },
  partizioni: q => { const A = ins(/A=(\\\{.*?\\\})\$/.exec(q.testo)[1]); return q.righe.map(x => { const B = ins(f$(x[0])); return SN(B.every(b => b.length) && uguale(B.flat().sort((a, b) => a - b), A)); }); },
  divisibilita: q => {
    const S = ins(/S=(\\\{.*?\\\})\$/.exec(q.testo)[1]), P = Pdiv(S), ret = eRet(P);
    return q.righe.map(([t]) => { let m; if (/è un reticolo/.test(t)) return VF(ret); if (/ha minimo/.test(t)) return VF(minP(P) !== undefined); if (/ha massimo/.test(t)) return VF(maxP(P) !== undefined); if ((m = /(inf|sup)\\\{(\d+),(\d+)\\\}=(\d+)/.exec(t))) return VF((m[1] === "inf" ? infP : supP)(P, [+m[2], +m[3]]) === +m[4]); if (/distributivo/.test(t)) return VF(ret && eDis(P)); if (/complementato/.test(t)) return VF(ret && eCom(P)); });
  },
  sottoreticoli: q => q.righe.map(x => { const F = ins(f$(x[0])), k = F.map(String); return SN(F.every(X => F.every(Y => k.includes(String(X.filter(z => Y.includes(z)))) && k.includes(String([1, 2, 3].filter(z => X.includes(z) || Y.includes(z))))))); }),
  relazioniOrdine: q => { const si = ["\\N|a=b\\lor s(a)<s(b)", "\\Z|a=b\\lor a^2<b^2", "\\N|a=b\\lor2a<b", "\\N|a\\mid b", "\\N|a\\mid b\\land a\\equiv_3b", "\\N|a\\le b\\land a\\equiv_2b", "\\N|a=b\\lor(a\\text{ è pari}\\land b\\text{ è dispari})", "\\N|a=b\\lor s(a)\\text{ è un divisore proprio di }s(b)", "\\N|a^2\\le b^2"]; return q.righe.map(x => { const m = /^in \$(\\\w)\$: \$a\\,\\rho\\,b\\sse (.*)\$$/.exec(x[0]); return SN(si.includes(m[1] + "|" + m[2])); }); },
  lineare: q => {
    const [, n, e] = /\\Z_\{(\d+)\}\$ definita.*\(a\*b=(.*)\)\$/.exec(q.testo), p = { a: 0, b: 0, k: 0 }; e.split("+").forEach(t => { const m = /^(?:\\overline\{(\d+)\})?([ab]?)$/.exec(t); p[m[2] || "k"] = m[1] === undefined ? 1 : +m[1]; });
    const S = zn(+n, (a, b) => p.a * a + p.b * b + p.k); return [S.ass, S.comm, S.sx.length > 0, S.dx.length > 0, S.id.length === +/\$(\d+)\$\?/.exec(q.righe[4][0])[1]].map(SN);
  },
  bilineare: q => {
    const [, n, e] = /\\Z_\{(\d+)\}.*a\*b=(.*?)\$/.exec(q.testo), num = s => s === undefined ? 1 : +s, m = /^(?:\\overline\{(\d+)\})?ab\+(?:a\+b|\\overline\{(\d+)\}\(a\+b\))(?:\+\\overline\{(\d+)\})?$/.exec(e), S = zn(+n, (a, b) => num(m[1]) * a * b + num(m[2]) * (a + b) + (m[3] ? +m[3] : 0)), u = S.Z.find(x => S.Z.every(b => S.op(x, b) === b && S.op(b, x) === b)), inv = S.Z.filter(a => S.Z.some(b => S.op(a, b) === u));
    prova("bilineare: associativa e commutativa", S.ass && S.comm, q.testo);
    return q.righe.map(([t]) => { const k = +(/overline\{(\d+)\}/.exec(t) || [0, -1])[1]; return SN(/^Il neutro/.test(t) ? k === u : /monoide/.test(t) ? u !== undefined : /gruppo/.test(t) ? u !== undefined && inv.length === S.Z.length : /invertibile/.test(t) ? inv.includes(k) : S.id.includes(k)); });
  },
  monoide: q => { const k = +/x\^\{(\d+)\}=t/.exec(q.testo)[1]; return q.righe.map(([t]) => { let m; if ((m = /^\$x\^\{(\d+)\}=(x|t)\$/.exec(t))) return (+m[1] - (m[2] === "x" ? 1 : 0)) % k === 0 ? "V" : "?"; if ((m = /l'inverso di \$x\$ è \$x\^\{(\d+)\}/.exec(t))) return (+m[1] + 1) % k === 0 ? "V" : "?"; if (/non è cancellabile|nessuna potenza/.test(t)) return "F"; if (/invertibile|cancellabile/.test(t)) return "V"; return "?"; }); },
  anelli: q => q.righe.map(x => anello(+/\\Z_\{(\d+)\}/.exec(x[0])[1])),
  invertibili: q => { const a = +/\$\[(\d+)\]_m/.exec(q.testo)[1]; return q.righe.map(x => { const m = +/m=(\d+)/.exec(x[0])[1]; return SN(R(m).some(y => a * y % m === 1)); }); },
  tipoSoluzioni: q => q.righe.map(x => { const { m, f } = cong(f$(x[0])), s = R(m).filter(y => f(y) === 0).length; return !s ? "∅" : s === 1 ? "u" : "m"; }),
  insiemeSoluzioni: q => {
    const [, b, m, c, d] = /\$x\+(\d+)\\equiv_\{(\d+)\}(\d+)\(x\+(\d+)\)\$/.exec(q.testo).map(Number), I = int(-200, 200), S = I.filter(x => mod(x + b - c * (x + d), m) === 0), v = q.righe.map(([t]) => { const k = /\[(\d+)\]_\{(\d+)\}/.exec(t); return k ? +uguale(S, I.filter(x => mod(x - +k[1], +k[2]) === 0)) : t === "$\\varnothing$" ? +(S.length === 0) : null; });
    return v.map(x => x === null ? +!v.some(Boolean) : x);
  },
  divisori: q => {
    const fa = s => { const o = {}; s.replace(/^-/, "").split("\\cdot").forEach(t => { const m = /^(\d+)(?:\^\{(\d+)\})?$/.exec(t); if (+m[1] > 1) o[m[1]] = m[2] ? +m[2] : 1; }); return o; }, n = fa(/n=(.*?)\$\./.exec(q.testo)[1]), pr = Object.keys(n).map(Number), D = cart(...pr.map(p => R(n[p] + 1)));
    return q.righe.map(([t]) => { const v = [...t.matchAll(/\$([^$]+)\$/g)].map(m => m[1]); if (/mcm/.test(t)) { const b = fa(v[2]), c = fa(v[0]), ks = [...new Set([...Object.keys(n), ...Object.keys(b), ...Object.keys(c)])]; return VF(ks.every(p => (c[p] || 0) === Math.max(n[p] || 0, b[p] || 0))); } const val = numero(v[v.length - 1]); if (/multipli/.test(t)) { const k = +v[2]; return VF(BigInt(D.filter(e => { let r = k; pr.forEach((p, i) => { for (let j = 0; j < e[i] && r % p === 0; j++) r /= p; }); return r === 1; }).length) === val); } return VF(BigInt(D.length) * (/\\Z/.test(v[1]) ? 2n : 1n) === val); });
  },
  contaParti: q => {
    const n = +/\$(\d+)\$/.exec(q.testo)[1], P = parti(R(n)), L = P.map(p => p.length), q_ = f => BigInt(P.filter(f).length);
    return q.righe.map(([t]) => { const v = numero([...t.matchAll(/\$([^$]+)\$/g)].pop()[1]), k = +(/cardinalità (?:almeno )?\$(\d+)\$/.exec(t) || [0, 0])[1]; let c; if (/relazioni/.test(t)) c = 2n ** BigInt(n * n); else if (/\\pw\(s\)/.test(t)) c = bin(P.length, k); else if (/almeno/.test(t)) c = BigInt(L.filter(x => x >= k).length); else if (/pari/.test(t)) c = BigInt(L.filter(x => x % 2 === 0).length); else if (/e non/.test(t)) c = q_(p => p.includes(0) && !p.includes(1)); else if (/contengono/.test(t)) c = q_(p => p.length === k && p.includes(0)); else c = BigInt(L.filter(x => x === k).length); return VF(v === c); });
  },
  binomiali: q => q.righe.map(([t]) => { const s = f$(t); if (s.startsWith("\\sum")) { const m = /\\sum_\{i=0\}\^\{(\d+)\}\\binom\{(\d+)\}\{i\}=2\^\{(\d+)\}/.exec(s); return VF(R(+m[1] + 1).reduce((a, i) => a + bin(+m[2], i), 0n) === 2n ** BigInt(m[3])); } const [, a, o, b] = /^(.*?)(=|<|>|\\le)(.*)$/.exec(s), x = numero(a), y = numero(b); return VF(o === "=" ? x === y : o === "<" ? x < y : o === ">" ? x > y : x <= y); }),
  contaFunzioni: q => {
    const [, m, n] = /\|a\|=(\d+)\$ e \$\|b\|=(\d+)/.exec(q.testo).map(Number), c = { a: m, b: n }, disp = (N, k) => { let p = 1n; for (let i = 0; i < k; i++) p *= BigInt(Math.max(0, N - i)); return p; };
    return q.righe.map(([t]) => { const v = numero([...t.matchAll(/\$([^$]+)\$/g)].pop()[1]), z = /da \$(\w)\$ ad? \$(\w)\$/.exec(t); let w; if (/in sé/.test(t)) w = disp(m, m); else if (/costanti/.test(t)) w = BigInt(n); else if (/iniettive/.test(t)) w = disp(c[z[2]], c[z[1]]); else if (/suriettive/.test(t)) { prova("suriettive solo quando sono zero", c[z[1]] < c[z[2]]); w = 0n; } else { w = 1n; for (let i = 0; i < c[z[1]]; i++) w *= BigInt(c[z[2]]); } return VF(v === w); });
  },
  contaStringhe: q => {
    const L = +/lunghezza \$(\d+)\$/.exec(q.testo)[1], k = ins(/alfabeto \$(.*?)\$/.exec(q.testo)[1].replace(/[a-h]/g, c => "\"" + c + "\"")).length;
    const occ = (() => { let v = [1n]; for (let i = 0; i < L; i++) { const w = Array(v.length + 1).fill(0n); v.forEach((x, j) => { w[j] += x * BigInt(k - 1); w[j + 1] += x; }); v = w; } return v; })(), tot = occ.reduce((a, b) => a + b, 0n);      // stringhe per numero di a, contate una posizione alla volta
    return q.righe.map(([t]) => { const s = [...t.matchAll(/\$([^$]+)\$/g)].map(m => m[1]), v = numero(s[s.length - 1]); let w; if (/esattamente/.test(t)) w = occ[+s[1]]; else if (/almeno/.test(t)) w = tot - occ[0]; else if (/iniziano/.test(t)) w = tot / BigInt(k * k); else if (/distinti/.test(t)) { w = 1n; for (let i = 0; i < L; i++) w *= BigInt(Math.max(0, k - i)); } else if (/senza/.test(t)) w = occ[0]; else w = tot; return VF(v === w); });
  }
};
const GRANDI = cart([1, 2, 3, 4], [1, 2, 3, 4]).flatMap(([m, n]) => mappe(R(m), R(n)).map(f => [f, R(m), R(n)]));

export default function generatori() {
  const Rn = ORD.rng(20260616); let dom = 0, righe = 0;
  for (const g of new Set(Object.values(GEN.PER).flat())) {
    if (!RILEGGI[g.name]) { male.push("generatore senza verifica: " + g.name); continue; }
    const t0 = Date.now();
    for (let i = 0; i < N; i++) {
      const q = g(Rn); if (!q) { male.push(g.name + ": nessuna domanda"); break; } dom++;
      let v; try { v = RILEGGI[g.name](q); } catch (e) { male.push(`${g.name}: non riesco a rileggere «${q.testo.slice(0, 120)}» (${e.message})`); break; }
      q.righe.forEach((x, j) => { righe++; prova(g.name, uguale(v[j], x[1]), `${q.testo.replace(/<[^>]+>/g, " ").slice(0, 160)} | ${JSON.stringify(x[0])} scritto ${JSON.stringify(x[1])}, calcolato ${JSON.stringify(v[j])}`); contiVeri(g.name, x[2]); });
      if (q.nota) contiVeri(g.name, q.nota); if (process.env.TEMPI && i === N - 1) console.log(g.name.padEnd(20), Date.now() - t0, "ms"); prova(g.name + " formato", !/\bundefined\b|\bNaN\b|\bnull\b|\$\{/.test(q.testo + JSON.stringify(q.righe) + (q.nota || "")), q.testo.slice(0, 100));
    }
  }
  // diagrammi di Hasse: la relazione si rilegge dal testo, le proprietà si ricontrollano con le definizioni
  const P5 = [2, 3, 5, 7], pro = (x, y) => x !== y && (y === 0 || (x !== 0 && y % x === 0)), mc = n => Math.max(...cif(n)); let hs = 0, ret = 0;
  for (const liv of [1, 2, 3]) for (let i = 0; i < 120; i++) {
    const h = GEN.hasse(liv, Rn), t = h.testo; let el, r, m; const L = /L=(\\\{.*?\\\})\$, /.exec(t)[1]; hs++;
    if (/\(\d/.test(L)) { el = [...L.matchAll(/\((\d+),(\d+)\)/g)].map(z => [+z[1], +z[2]]); const giu = /b\\ge d/.test(t); r = (p, q) => p[0] <= q[0] && (giu ? p[1] >= q[1] : p[1] <= q[1]); }
    else { el = ins(L.replace(/−/g, "-")); r = /inclusione/.test(t) ? (a, b) => a.every(x => b.includes(x)) : /per divisibilità/.test(t) ? (a, b) => b % a === 0 : /divisore proprio/.test(t) ? (() => { const f = /massima cifra/.test(t) ? mc : sc; return (a, b) => a === b || pro(f(a), f(b)); })() : /s\(a\)<s\(b\)/.test(t) ? (a, b) => a === b || sc(a) < sc(b) : (m = /lor(\d)a\^2<b\^2/.exec(t)) ? (a, b) => a === b || +m[1] * a * a < b * b : (m = /rest\}\(a,(\d)\)/.exec(t)) ? (a, b) => b % a === 0 && a % m[1] <= b % m[1] : /exists c/.test(t) ? (a, b) => b === 0 || (a !== 0 && b % a === 0 && !P5.includes(b / a)) : null; }
    const Q = { Z: R(el.length), r: (a, b) => r(el[a], el[b]) }, A = ORD.analisi(h.P), k = eRet(Q), s = (x, y) => uguale(x.slice().sort((a, b) => a - b), y); ret += k;
    prova("hasse: stesso ordine", ordine(Q.Z, Q.r) && Q.Z.every(a => Q.Z.every(b => Q.r(a, b) === h.P.L[a][b])), t);
    const cop = Q.Z.flatMap(a => Q.Z.filter(b => a !== b && Q.r(a, b) && !Q.Z.some(c => c !== a && c !== b && Q.r(a, c) && Q.r(c, b))).map(b => a + "," + b)).sort();
    prova("hasse: coperture", uguale(ORD.coperture(h.P).map(String).sort(), cop), t); prova("hasse: minimali e massimali", s(A.mi, Q.Z.filter(b => !Q.Z.some(a => a !== b && Q.r(a, b)))) && s(A.ma, Q.Z.filter(b => !Q.Z.some(a => a !== b && Q.r(b, a)))), t);
    prova("hasse: reticolo", A.R.ok === k, t); if (k) prova("hasse: proprietà", A.D.ok === eDis(Q) && A.compl === eCom(Q) && A.bool === (eDis(Q) && eCom(Q)), t);
    if (i % 4) continue;                                                  // il disegno è la parte lenta: uno su quattro
    const p = ORD.posizioni(h.P); prova("hasse: disegno", ORD.coperture(h.P).every(([a, b]) => p.y[a] < p.y[b]) && Q.Z.every(a => Q.Z.every(b => a >= b || Math.abs(p.x[a] - p.x[b]) + Math.abs(p.y[a] - p.y[b]) > 0.45)), t);
  }
  // congruenze: soluzioni provate una per una, e tutti i conti dello svolgimento riletti
  let cg = 0, vuote = 0, conti = 0;
  for (const liv of [1, 2, 3]) for (let i = 0; i < 150; i++) {
    const c = GEN.congruenza(liv, Rn), { m, f } = cong(c.testo), S = R(m).filter(x => f(x) === 0); cg++; if (!S.length) vuote++;
    prova("congruenza", c.sol ? R(m).every(x => (f(x) === 0) === (mod(x - c.sol.r, c.sol.m) === 0)) && c.sol.r < c.sol.m && m % c.sol.m === 0 : !S.length, c.testo); c.passi.forEach(p => { conti += contiVeri("congruenza", p); });
  }
  console.log(`generatori: ${Object.keys(RILEGGI).length}, domande estratte ${dom} (${righe} righe); diagrammi ${hs} (${ret} reticoli); congruenze ${cg} (${vuote} senza soluzioni, ${conti} conti riletti)`);
}
