// Attrezzi comuni della verifica: caricamento dei contenuti, prova di tutti i casi piccoli, lettura delle formule in TeX.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { SCRIPT } from "../costruisci.mjs";
const radice = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "sorgenti");
const amb = vm.createContext({ console, Math, JSON });
vm.runInContext(SCRIPT.filter(f => !/motore\/(app|pagine_teoria|lettore)\.js$/.test(f)).map(f => fs.readFileSync(path.join(radice, f), "utf8")).join("\n") + "\nglobalThis.X={DOM,ESE,GEN,ORD,PROVE,SEZ,GUIDE,ARCH,FUORI,DISP,DISP_CAP,PDFI,TIPI,TIPI_ESE,TIPI_DOM,PROVE_TUTTE,DISEGNI,SERVE,SERVE_GEN};", amb);
const { DOM, ESE, GEN, ORD, PROVE, SEZ, GUIDE, ARCH, FUORI, DISP, DISP_CAP, PDFI, TIPI, TIPI_ESE, TIPI_DOM, PROVE_TUTTE, DISEGNI, SERVE, SERVE_GEN } = amb.X;
const inDispensa = n => (n[0] === "s" ? !!(PDFI.sezioni[n.slice(1).split(".")[0]] || [])[n.split(".")[1] - 1] : !!DISP[n]);   // 9.8 è un enunciato, s1.2 la seconda sezione del capitolo 1
const conto = { ok: 0 }, male = [], aMano = [];                     // controlli superati, errori, righe da controllare a mano
const uguale = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const prova = (dove, c, d) => { if (c) conto.ok++; else male.push(dove + (d ? ": " + d : "")); };

// ---------- attrezzi ----------
const R = n => [...Array(n).keys()], int = (a, b) => R(b - a + 1).map(i => i + a), mod = (a, m) => ((a % m) + m) % m;
const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); let g = Math.max(a, b); if (!a || !b) return g; g = Math.min(a, b); while (a % g || b % g) g--; return g; };
const parti = A => A.reduce((P, x) => P.concat(P.map(p => [...p, x])), [[]]);
const tutti = (xs, f) => xs.every(f), VF = b => b ? "V" : "F", SN = b => b ? "sì" : "no";
const cart = (...L) => L.reduce((A, B) => A.flatMap(a => B.map(b => [...a, b])), [[]]);
const mappe = (A, B) => cart(...A.map(() => B));                       // applicazioni A = {0..n-1} -> B come elenchi
const bin = (n, k) => { if (k < 0 || k > n) return 0n; let p = 1n; for (let i = 1; i <= k; i++) p = p * BigInt(n - k + i) / BigInt(i); return p; };
const f_ = n => { let p = 1n; for (let i = 2n; i <= BigInt(n); i++) p *= i; return p; };
// equivalenza e ordine, dalle definizioni
const rifl = (V, r) => tutti(V, a => r(a, a)), simm = (V, r) => tutti(V, a => tutti(V, b => !r(a, b) || r(b, a))), tran = (V, r) => tutti(V, a => tutti(V, b => !r(a, b) || tutti(V, c => !r(b, c) || r(a, c)))), anti = (V, r) => tutti(V, a => tutti(V, b => a === b || !r(a, b) || !r(b, a)));
const equiv = (V, r) => rifl(V, r) && simm(V, r) && tran(V, r), ordine = (V, r) => rifl(V, r) && anti(V, r) && tran(V, r);
const classi = (V, r) => { const c = []; V.forEach(x => { const k = c.find(k => r(k[0], x)); if (k) k.push(x); else c.push([x]); }); return c; };
// lettura di formule scritte in TeX: connettivi, operazioni tra insiemi, espressioni numeriche
function lettore(simboli, nega) {                                      // simboli: { "\\land": (x, y) => ... }
  return src => {
    const t = src.replace(/\\(,|;|!|quad)/g, " ").match(/\\[a-zA-Z]+|[a-zA-Z]|[()]/g); let i = 0;
    const atomo = () => { const x = t[i++]; if (x === "(") { const v = espr(); if (t[i++] !== ")") throw Error("parentesi " + src); return v; } if (nega && x === "\\neg") { const v = atomo(); return e => nega(v(e)); } if (/^[a-zA-Z]$/.test(x)) return e => e[x]; throw Error("simbolo " + x + " in " + src); };
    const espr = () => { let v = atomo(); while (i < t.length && simboli[t[i]]) { const f = simboli[t[i++]], a = v, b = atomo(); v = e => f(a(e), b(e)); } return v; };
    const v = espr(); if (i !== t.length) throw Error("resto " + t.slice(i).join(" ") + " in " + src); return v;
  };
}
const logica = lettore({ "\\land": (x, y) => x && y, "\\lor": (x, y) => x || y, "\\to": (x, y) => !x || y, "\\leftrightarrow": (x, y) => x === y }, x => !x);
const insiemi = lettore({ "\\cup": (x, y) => x | y, "\\cap": (x, y) => x & y, "\\meno": (x, y) => x & ~y, "\\smallsetminus": (x, y) => x & ~y, "\\triangle": (x, y) => x ^ y });
const PQ = cart([true, false], [true, false]).map(([p, q]) => ({ p, q })), tav = s => { const f = logica(s); return PQ.map(e => f(e) ? 1 : 0).join(""); };
const f$ = s => s.replace(/^\$|\$$/g, "");
const TER = cart(R(4), R(4), R(4)).map(([a, b, c]) => ({ a, b, c, A: a, B: b, C: c }));                // tutte le terne di parti di un insieme con 2 elementi
const relIns = s => { const m = /^(.*?)(=|\\(?:subseteq|subset|ne)(?![a-z]))(.*)$/.exec(s), f = insiemi(m[1]), g = insiemi(m[3]); return e => { const x = f(e), y = g(e), su = (x & ~y) === 0; return m[2] === "=" ? x === y : m[2] === "\\ne" ? x !== y : m[2] === "\\subseteq" ? su : su && x !== y; }; };
const sempre = (s, xy) => { const f = relIns(s); return TER.every(e => f(xy ? Object.assign({}, e, { x: xy[0](e), y: xy[1](e) }) : e)); };
function numero(s) {                                                   // valore di un'espressione con ^, \binom, \frac, !, \cdot, +, -
  let i = 0; const t = s.replace(/\s+/g, "").replace(/\\left|\\right/g, "");
  const gr = () => { if (t[i] === "{") { i++; const v = somma(); if (t[i++] !== "}") throw Error("graffa in " + s); return v; } return BigInt(t[i++]); };
  const atomo = () => {
    let v; if (t.startsWith("\\binom", i)) { i += 6; const n = gr(), k = gr(); v = 1n; if (k < 0n || k > n) v = 0n; else for (let j = 1n; j <= k; j++) v = v * (n - k + j) / j; }
    else if (t.startsWith("\\frac", i)) { i += 5; const a = gr(), b = gr(); if (a % b) throw Error("frazione " + s); v = a / b; } else if (t[i] === "(") { i++; v = somma(); i++; } else { const m = /^\d+/.exec(t.slice(i)); if (!m) throw Error("numero? " + t.slice(i) + " in " + s); i += m[0].length; v = BigInt(m[0]); }
    for (;;) { if (t[i] === "!") { i++; let p = 1n; for (let j = 2n; j <= v; j++) p *= j; v = p; } else if (t[i] === "^") { i++; v = v ** gr(); } else return v; }
  };
  const prodotto = () => { let v = atomo(); for (;;) { if (t.startsWith("\\cdots", i)) throw Error("puntini"); if (t.startsWith("\\cdot", i)) { i += 5; v *= atomo(); } else if (t[i] === "(" || t.startsWith("\\binom", i)) v *= atomo(); else return v; } };
  const somma = () => { let v; if (t[i] === "-") { i++; v = -prodotto(); } else v = prodotto(); while (t[i] === "+" || t[i] === "-") { const m = t[i++] === "-"; const w = prodotto(); v = m ? v - w : v + w; } return v; };
  const v = somma(); if (i !== t.length) throw Error("resto " + t.slice(i) + " in " + s); return v;
}
// controlla ogni formula fatta solo di numeri: catene di =, \ne, <, >, \le, \equiv_m
function contiVeri(dove, html) {
  let n = 0;
  for (const m of String(html).matchAll(/\$([^$]+)\$/g)) {
    if (/servirebbe $/.test(html.slice(0, m.index)) || / è falso/.test(html.slice(m.index + m[0].length, m.index + m[0].length + 9))) continue;   // detto apposta: è falso
    const f = m[1].replace(/\\,|\\;|\\ /g, " "), pz = f.split(/(=|\\ne(?![a-z])|<|>|\\le(?![a-z])|\\equiv_(?:\{\d+\}|\d))/);
    if (pz.length < 3 || !pz.every((x, i) => i % 2 || (/\d/.test(x) && /^(?:[\d+\-!{}()^\s]|\\cdot(?!s)|\\binom|\\frac)*$/.test(x)))) continue;
    try { const v = pz.map((x, i) => i % 2 ? x : numero(x.trim())); for (let i = 1; i < v.length; i += 2) { const [a, o, b] = [v[i - 1], v[i], v[i + 1]], c = /equiv/.exec(o) ? BigInt(/\d+/.exec(o)[0]) : 0n; n++; prova(dove + " conto", o === "=" ? a === b : c ? (a - b) % c === 0n : o === "<" ? a < b : o === ">" ? a > b : o.startsWith("\\le") ? a <= b : a !== b, m[1]); } } catch (e) { /* non è un conto */ }
  }
  return n;
}
// strutture: tutte le operazioni su {0,1} e {0,1,2} che danno un monoide
const MON = [2, 3].flatMap(n => { const Z = R(n), out = []; for (const v of mappe(R(n * n), Z)) { const op = (a, b) => v[a * n + b], e = Z.find(e => tutti(Z, x => op(e, x) === x && op(x, e) === x)); if (e === undefined || !tutti(Z, a => tutti(Z, b => tutti(Z, c => op(op(a, b), c) === op(a, op(b, c)))))) continue; out.push({ Z, op, e }); } return out; }).concat([{ Z: [0], op: () => 0, e: 0 }]);
const inver = M => M.Z.filter(x => M.Z.some(y => M.op(x, y) === M.e && M.op(y, x) === M.e)), canc = M => M.Z.filter(x => new Set(M.Z.map(y => M.op(x, y))).size === M.Z.length && new Set(M.Z.map(y => M.op(y, x))).size === M.Z.length);
const zn = (n, f) => { const Z = R(n), op = (a, b) => mod(f(a, b), n); return { Z, op, comm: tutti(Z, a => tutti(Z, b => op(a, b) === op(b, a))), ass: tutti(Z, a => tutti(Z, b => tutti(Z, c => op(op(a, b), c) === op(a, op(b, c))))), sx: Z.filter(e => tutti(Z, b => op(e, b) === b)), dx: Z.filter(e => tutti(Z, a => op(a, e) === a)), id: Z.filter(a => op(a, a) === a) }; };
const anello = m => { const Z = R(m), N = Z.slice(1), dz = N.some(a => N.some(b => a * b % m === 0)); return [tutti(N, a => N.some(b => a * b % m === 1)), !dz, tutti(Z, a => a * a % m === a), dz].map(Number); };
// ordini piccoli: tutte le relazioni d'ordine su insiemi con al più 4 elementi, più un esempio con 6
const POS = [1, 2, 3, 4].flatMap(n => { const Z = R(n), cop = cart(Z, Z).filter(([a, b]) => a !== b), out = []; for (let m = 0; m < 1 << cop.length; m++) { const L = Z.map(i => Z.map(j => i === j)); cop.forEach(([a, b], k) => { if (m >> k & 1) L[a][b] = true; }); const r = (a, b) => L[a][b]; if (anti(Z, r) && tran(Z, r)) out.push({ Z, r }); } return out; });
POS.push({ Z: R(6), r: (a, b) => a === b || a === 0 || b === 5 || (a < 3 && b > 2) });
const infP = ({ Z, r }, X) => { const m = Z.filter(z => tutti(X, x => r(z, x))); return m.find(z => tutti(m, w => r(w, z))); }, supP = ({ Z, r }, X) => { const m = Z.filter(z => tutti(X, x => r(x, z))); return m.find(z => tutti(m, w => r(z, w))); };
const minP = ({ Z, r }, X = Z) => X.find(z => tutti(X, x => r(z, x))), maxP = ({ Z, r }, X = Z) => X.find(z => tutti(X, x => r(x, z)));
const eRet = P => tutti(P.Z, a => tutti(P.Z, b => infP(P, [a, b]) !== undefined && supP(P, [a, b]) !== undefined)), eTot = P => tutti(P.Z, a => tutti(P.Z, b => P.r(a, b) || P.r(b, a)));
const eCom = P => { const m = minP(P), M = maxP(P); return m !== undefined && M !== undefined && tutti(P.Z, a => P.Z.some(b => infP(P, [a, b]) === m && supP(P, [a, b]) === M)); };
const eDis = P => { const i = (a, b) => infP(P, [a, b]), s = (a, b) => supP(P, [a, b]); return tutti(P.Z, a => tutti(P.Z, b => tutti(P.Z, c => i(a, s(b, c)) === s(i(a, b), i(a, c))))); };
const divi = n => int(1, n).filter(d => n % d === 0), Pdiv = E => ({ Z: E, r: (a, b) => a === 0 ? b === 0 : b % a === 0 });
const FUN = cart([1, 2, 3], [1, 2, 3]).flatMap(([m, n]) => mappe(R(m), R(n)).map(f => ({ f, a: R(m), b: R(n) })));
const inie = ({ f }) => new Set(f).size === f.length, surie = ({ f, b }) => new Set(f).size === b.length, ant = (f, z) => R(f.length).filter(x => f[x] === z);
const classifica = (cond, prop, si) => { const v = FUN.map(cond), w = FUN.map(prop); return tutti(v, (x, i) => x === w[i]) ? si : tutti(v, (x, i) => x !== w[i]) ? "N" : "X"; };
const cif = n => String(Math.abs(n)).split("").map(Number), sc = n => cif(n).reduce((s, c) => s + c, 0);
export { inDispensa, ARCH, FUORI, DISEGNI, SERVE, SERVE_GEN, contiVeri, DISP, DISP_CAP, PDFI, DOM, TIPI, TIPI_ESE, TIPI_DOM, PROVE_TUTTE, ESE, FUN, GEN, GUIDE, MON, ORD, POS, PQ, PROVE, Pdiv, R, SEZ, SN, TER, VF, aMano, anello, ant, anti, bin, canc, cart, cif, classi, classifica, conto, divi, eCom, eDis, eRet, eTot, equiv, f$, f_, infP, inie, insiemi, int, inver, lettore, logica, male, mappe, maxP, mcd, minP, mod, numero, ordine, parti, prova, relIns, rifl, sc, sempre, simm, supP, surie, tav, tran, tutti, uguale, zn };
