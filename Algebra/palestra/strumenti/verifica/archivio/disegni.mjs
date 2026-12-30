// Ricalcola i diagrammi di Hasse descritti nel terzo elemento dei punti: per ognuno si dà l'insieme e la relazione della traccia.
import { disegno, ord, perValore, perDiv, card, R, int, mod, divi, uguale, sc, cif } from "./attrezzi.mjs";
const par = t => `(${t})`, ins = L => `{${L}}`, pr = n => n > 1 && divi(n).length === 2, pd = n => divi(n).filter(pr), somma = L => L.reduce((s, x) => s + x, 0), d0 = (a, b) => a === 0 ? b === 0 : b % a === 0;
const esp = n => pd(n).map(p => { let e = 0; while (n % p ** (e + 1) === 0) e++; return e; }), pot = n => pd(n).map((p, i) => p ** esp(n)[i]), sub = (a, b) => a.every(x => b.includes(x)), ss = (a, b) => sub(a, b) && a.length < b.length;
const cp = ([x, y]) => `(${x.length ? ins(x) : "∅"},${y.length ? ins(y) : "∅"})`;

export default function () {
  const S3 = [1, 2, 3], no = x => x.length === 3 ? "S" : x.length ? ins(x) : "∅";
  disegno("25-09-11.4", 4, perValore([[S3, []], [[1], [1]], [[1], [2]], [[1], [1, 2]], [[1], S3], [S3, [1]], [[1, 2], S3], [S3, [1, 2]], [S3, S3]], ([a, b]) => a.length * b.length, ([a, b]) => `(${no(a)},${no(b)})`));
  disegno("25-10-27.3", 3, perDiv([[1, 144], [4, 1], [2, 2], [12, 1], [6, 2], [36, 1], [144, 1], [30, 4]], ([a, b]) => a * b, par));
  { const f = n => somma(esp(n)); disegno("25-02-20.4", 8, perDiv([1, 2, 6, 9, 12, 25, 30], f)); }
  disegno("24-04-22.2", 4, perDiv([[4, 1], [2, 2], [2, 3], [6, 2], [4, 2], [12, 2]], ([a, b]) => a ** b, par));
  disegno("24-06-13.2", 4, perValore([12, 16, 18, 70, 243, 10000], n => Math.max(...esp(n))));
  disegno("24-07-15.1", 0, ord([[0, 12], [0, 16], [1, 2], [2, 4], [2, 8], [4, 6]], (a, b) => uguale(a, b) || a.every(x => b.every(y => d0(x, y))), ins));
  { // 100! e h = 3·10^(100!) come elenco di esponenti di 2, 3, 5, 7 (gli altri primi dividono solo 100!); 0 è divisibile per tutti
    const leg = p => { let t = 0; for (let q = p; q <= 100; q *= p) t += Math.floor(100 / q); return t; }, V = { 1: [0, 0, 0, 0], 3: [0, 1, 0, 0], 4: [2, 0, 0, 0], 5: [0, 0, 1, 0], 300: [2, 1, 2, 0], "100!": [2, 3, 5, 7].map(leg), h: [1e9, 1, 1e9, 0], 0: [Infinity, Infinity, Infinity, Infinity] };
    disegno("24-10-11.6", 0, ord(Object.keys(V), (a, b) => V[a].every((x, i) => x <= V[b][i]))); }
  { const mx = n => Math.max(...pd(n)); disegno("23-10-04.3", 2, ord([1, 6, 10, 11, 21, 24, 32, 81], (a, b) => a === b || (a !== 1 && b !== 1 && mx(a) < mx(b)))); }
  [[1, 2, 4, 3, 9, 36], null, [1, 2, 3, 5, 7, 210], [1, 2, 3, 5, 60, 90, 150, 900], [1, 2, 3, 5, 7]].forEach((X, i) => { if (X) disegno("23-09-08.3", i, ord(X, d0)); });
  { const f = ([m, n]) => pd(m).filter(p => n % p === 0); disegno("22-01-13.3", 7, ord([[1000, 81], [10, 6], [9, 6], [30, 30], [30, 60], [60, 30], [330, 660], [36, 18]], (a, b) => uguale(a, b) || ss(f(a), f(b)), par)); }
  disegno("22-10-04.1", 1, perValore([9999, 103, 200, 4017, 525, 1100, 10100], sc));
  { const f = ([x, y]) => x * x + y * y; disegno("20-01-20.1", 6, perValore([[0, 0], [1, 0], [-1, 0], [0, 1], [1, 2], [-1, 2], [2, 1], [3, 0]], f, par)); disegno("15-07-13.2", 7, perValore([[0, 4], [1, 3], [1, 4], [2, 3], [3, 1], [4, 1], [4, 2]], f, par)); }
  { const f = ([x, y]) => x.length * y.length; disegno("19-02-08.4", 10, perValore([[[], []], [[1], [1]], [[1], [2]], [[1], [1, 2]], [[1], [1, 2, 3]], [[1, 2, 3], [1]], [[1, 2], [1, 2]], [[1], [1, 2, 3, 4, 5]]], f, cp)); }
  { const m1 = x => x.filter(t => t !== 1); disegno("19-06-18.3", 6, ord([[], [0], [0, 2], [0, 3], [0, 4], [0, 2, 3, 4], [5], [0, 2, 3, 4, 5]], (x, y) => uguale(x, y) || ss(m1(x), m1(y)), x => x.length ? ins(x) : "∅")); }
  { const T = [[[1], [1]], [[1], [2]], [[1], [2, 3]], [[1, 2, 3], [4, 5, 6]]], f = ([x, y]) => new Set([...x, ...y]).size; disegno("19-10-01.3", 6, perDiv(T, f, cp)); }
  { const n = [[0, 1], R(4), R(8), R(6), []], et = x => x.length > 2 ? `{0,…,${x.length - 1}}` : x.length ? ins(x) : "∅"; disegno("18-07-09.4", 3, perDiv(n, x => x.length, et)); }
  disegno("17-02-10.3", 5, ord([[], [1], [2], [1, 2]], (x, y) => { const t = z => [1, 2].filter(e => z.includes(e) !== (e === 1)); return sub(t(x), t(y)); }, x => x.length ? ins(x) : "∅"));
  disegno("17-03-22.3", 6, perValore([[0, 0], [1, 1], [-1, -1], [1, 2], [2, 1], [-1, -2], [1, 3]], ([x, y]) => x * y + 1, par));
  { const f = n => somma(pd(n)); disegno("17-06-21.4", 7, perValore([2, 5, 25, 125, 6, 12, 18, 7], f)); disegno("17-06-21.4", 7, perValore([2, 3, 9, 5, 7, 15, 14, 11], f), 1); }
  { const f = ([a, b]) => a + b * b; disegno("17-07-10.4", 6, perValore([[0, 0], [0, 1], [1, 0], [0, 3], [5, 2], [5, 3]], f, par)); disegno("17-07-10.4", 7, perValore([[0, 0], [1, 0], [2, 0], [1, 1], [3, 0], [4, 0], [0, 2], [5, 0]], f, par)); }
  disegno("17-11-13.3", 3, perValore([0, 1, 2, 3, 4, 6, 13, 23], a => mod(a, 5)));
  disegno("16-01-22.2", 3, perValore([5, 21, 32, 44, 101, 771, 906, 2000, 11111], sc)); disegno("16-01-22.2", 4, perValore([101, 21, 5, 32, 44], sc));
  disegno("16-02-18.2", 8, perValore([[1, 1], [1, 6], [2, 3], [3, 2], [1, 7]], ([a, b]) => a * b + 1, par));
  disegno("16-05-13.2", 5, perValore([[0, 0], [0, 3], [1, 2], [2, 1], [3, 0], [4, 0]], somma, par));
  disegno("16-06-20.2", 8, ord([2, 6, 12, 10], (n, m) => n === m || (pd(m)[0] % pd(n)[0] === 0 && pd(n).at(-1) < pd(m).at(-1))));
  disegno("16-07-11.3", 5, perDiv([[1, 2], [2, 3], [4, 5], [3, 4], [0, 1]], ([a, b]) => a % b, par));
  disegno("16-12-13.4", 4, perValore([2, 3, 9, 13, 14, 21, 27, 36], n => somma(pot(n))));
  disegno("15-01-26.3", 4, ord([0, 1, 3, 6, 7, 9, 17], (a, b) => a === b || (a % 10 < b % 10 && a % 5 < b % 5)));
  { const f = X => [...new Set(X.flatMap(a => X.map(b => a + b)))]; disegno("15-02-16.2", 4, ord([[2], [3], [2, 4], [2, 5], [1, 3, 4, 7]], (x, y) => uguale(x, y) || ss(f(x), f(y)), ins)); }
  { const f = n => esp(n).reduce((p, e) => p * e, 1); disegno("15-03-05.3", 5, perValore([2, 4, 9, 25, 8, 16], f)); disegno("15-03-05.3", 5, perValore([2, 4, 9, 8, 16, 32], f), 1); }
  { const L = [["∅", "S"], ["a", "b"], ["b", "a"], ["a", "bc"], ["ab", "c"], ["ab", "a"], ["ab", "ab"], ["ac", "S"]], n = x => x === "∅" ? 0 : x === "S" ? 3 : x.length; disegno("15-06-22.2", 4, perValore(L, ([x, y]) => n(x) * n(y), t => "ABCDEFGH"[L.indexOf(t)])); }
  disegno("15-09-07.4", 2, ord([1, 7, 18, 23, 31, 300], (a, b) => a <= b && d0(a % 3, b % 3)));
  disegno("15-11-16.2", 4, perDiv([2, 5, 10, 13, 18, 20, 22, 40, 50], a => a % 9));
  disegno("14-01-28.2", 6, perValore([[2, 5], [7, 9], [11, 15], [7, 11], [11, 13, 29]], X => Math.min(...X.map(x => pd(x)[0])), ins));
  disegno("14-05-21.1", 6, perValore(int(1, 6), n => divi(n).length)); disegno("14-06-24.2", 7, perValore([12, 16, 18, 49, 77, 80], n => Math.max(...esp(n))));
  disegno("14-09-05.3", 5, ord([[0, 0], [0, 1], [1, 0], [1, 1]], (f, g) => f.every((x, i) => x <= g[i]), par));
  disegno("14-11-12.2", 5, perValore([[[], []], [[0], [0]], [[1], [1]], [[0, 1], [0, 1]]], ([x, y]) => x.filter(t => y.includes(t)).length, cp));
  disegno("13-09-05.4", 3, ord([[], [0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]], (x, y) => sub(x, y) && y.length - x.length !== 1, x => x.length ? ins(x) : "∅"));
  { const f = X => X.slice(1, -1); disegno("13-10-17.1", 6, ord([[], [1, 2, 3, 4], [2, 3, 4], [1, 3, 4], [1, 2, 4], [1, 2, 3]], (x, y) => uguale(x, y) || ss(f(x), f(y)), x => x.length === 4 ? "S" : x.length ? ins(x) : "∅")); }
  disegno("13-11-14.4", 6, perValore([11010001, 123, 31, 40], n => Math.max(...cif(n))));
  { const f = x => [[4], [5, 8], [1, 2, 3], [6, 7, 9, 10]].find(b => b.includes(x)).length; disegno("12-01-26.3", 2, perValore(int(1, 10), f)); disegno("12-01-26.3", 4, perValore([4, 5, 1, 2, 3, 6], f)); }
}
