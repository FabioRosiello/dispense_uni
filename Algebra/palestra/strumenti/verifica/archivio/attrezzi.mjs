// Attrezzi per controllare l'archivio spiegato. Per ogni punto di ogni voce ci vuole una riga:
//   C(voce, i, condizione, ...pezzi)  la condizione è un conto rifatto da capo; i pezzi devono comparire nella spiegazione
//   M(voce, i, ...)                   punti che sono definizioni o ragionamenti generali, riletti a mano
import * as T from "../comune.mjs";
export * from "../comune.mjs";
const { ARCH, DISEGNI, R, prova, male, tutti, infP, supP, minP, maxP, eRet, eDis, eCom, ordine, uguale, mod, cart } = T;
export const E = Object.fromEntries(ARCH.map(v => [v.id, v])), visti = new Set(), manuali = [], disegnati = new Set();
const norma = s => s.replace(/\\(?:Bigg?|bigg?)[lr]?/g, "").replace(/<\/?[a-z][^>]*>/g, "").replace(/\s+/g, " ");
const punto = (id, i) => { const v = E[id], p = v && v.punti[i]; if (!p) male.push(`archivio ${id}: il punto ${i} non esiste`); visti.add(id + "#" + i); return p; };
export const C = (id, i, cond, ...pezzi) => { const p = punto(id, i); if (!p) return; prova(`archivio ${id} ${p[0]}`, cond); const t = norma(p[1]); pezzi.forEach(x => prova(`archivio ${id} ${p[0]}`, t.includes(norma(String(x))), `manca «${x}»`)); };
export const M = (id, ...is) => is.forEach(i => { if (punto(id, i)) manuali.push(id + "#" + i); });
// insiemi ordinati: elementi, relazione, etichette
export const ord = (el, le, et = String) => ({ Z: R(el.length), r: (a, b) => le(el[a], el[b]), el, et: el.map(et) });
const nomi = (P, f) => P.Z.filter(f).map(i => P.et[i]);
export const mins = P => nomi(P, i => !P.Z.some(j => j !== i && P.r(j, i))), maxs = P => nomi(P, i => !P.Z.some(j => j !== i && P.r(i, j)));
export const minm = P => { const m = minP(P); return m === undefined ? null : P.et[m]; }, maxm = P => { const m = maxP(P); return m === undefined ? null : P.et[m]; };
export const cop = P => P.Z.flatMap(a => P.Z.filter(b => a !== b && P.r(a, b) && !P.Z.some(c => c !== a && c !== b && P.r(a, c) && P.r(c, b))).map(b => P.et[a] + "–" + P.et[b]));
export const eOrd = P => ordine(P.Z, P.r);
export const sup = (P, xs) => { const s = supP(P, xs.map(x => P.et.indexOf(String(x)))); return s === undefined ? null : P.et[s]; }, inf = (P, xs) => { const s = infP(P, xs.map(x => P.et.indexOf(String(x)))); return s === undefined ? null : P.et[s]; };
export const maggiori = (P, xs) => { const I = xs.map(x => P.et.indexOf(String(x))); return nomi(P, z => I.every(x => P.r(x, z))); }, minori = (P, xs) => { const I = xs.map(x => P.et.indexOf(String(x))); return nomi(P, z => I.every(x => P.r(z, x))); };
export const compl = (P, x) => { const i = P.et.indexOf(String(x)), m = minP(P), M_ = maxP(P); return nomi(P, j => infP(P, [i, j]) === m && supP(P, [i, j]) === M_); };
// "r" reticolo, "d" distributivo, "c" complementato; "-" se non è un reticolo
export const tipo = P => { if (!eOrd(P)) return "non ordine"; if (!eRet(P)) return "-"; return "r" + (eDis(P) ? "d" : "") + (eCom(P) ? "c" : ""); };
export const stessi = (a, b) => uguale(a.map(String).sort(), b.map(String).sort());
// le coperture scritte come $a$–$b$ nella spiegazione sono proprio quelle calcolate
export const legami = (id, i, P, da = x => x) => { const p = punto(id, i); if (!p) return; const s = [...norma(p[1]).matchAll(/\$([^$]+)\$[⁠]?–[⁠]?\$([^$]+)\$/g)].map(m => da(m[1]) + "–" + da(m[2])); prova(`archivio ${id} ${p[0]} coperture`, stessi(s, cop(P)), `scritte ${s.join(" ")} calcolate ${cop(P).join(" ")}`); disegnati.add(id + "#" + i); if (!p[2]) prova(`archivio ${id} ${p[0]} elementi del diagramma`, P.et.every(e => s.some(c => c.split("–").includes(e))), "manca un elemento isolato"); };
// il diagramma scritto nel terzo elemento del punto (o il k-esimo, se sono di più) è quello dell'insieme P, le cui etichette sono quelle del disegno
export const disegno = (id, i, P, k = 0) => { const p = punto(id, i), d = p && DISEGNI(p)[k], pl = x => x.replace(/-/g, "−"); if (!d) return void male.push(`archivio ${id}: punto ${i} senza il disegno ${k + 1}`); disegnati.add(id + "#" + i); prova(`archivio ${id} ${p[0]} disegno`, eOrd(P) && stessi(d.nodi, P.et.map(pl)) && stessi(d.cop.map(c => c.join("–")), cop(P).map(pl)), `disegnato ${d.cop.map(c => c.join("–")).join(" ")} calcolato ${cop(P).join(" ")}`); };
// una divide propriamente l'altra (0 sta sopra a tutti)
export const dp = (a, b) => a !== b && a !== 0 && b % a === 0;
export const perValore = (el, f, et) => ord(el, (x, y) => x === y || f(x) < f(y), et), perDiv = (el, f, et) => ord(el, (x, y) => x === y || dp(f(x), f(y)), et);
// soluzioni di a x = b (mod m) come insieme di resti modulo m
export const cong = (a, b, m) => R(m).filter(x => mod(a * x - b, m) === 0), classe = (r, k, m) => R(m).filter(x => mod(x - r, k) === 0);
export const mask = n => R(1 << n), card = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
export const sette = (n, f, s = {}) => { const Z = R(n), g = Z.map(f).map(x => mod(x, n)); return { f: g, inie: new Set(g).size === n }; };
