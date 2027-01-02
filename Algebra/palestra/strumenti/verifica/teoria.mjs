// Controlli sulle schede della teoria: rimandi esistenti e regola degli strati (scheda or-val) provata su tutti i casi piccoli.
import { inDispensa, ARCH, DISP, DOM, ESE, PROVE, SEZ, TIPI, TIPI_DOM, TIPI_ESE, prova, cart, int, eRet, eDis, eCom } from "./comune.mjs";

export default function teoria() {
  const id = new Set(TIPI.map(t => t.id)), voci = new Set([...ARCH.map(v => v.id), ...ESE.map(e => "ex-" + e.id), ...PROVE.flatMap(p => p.dom.map(d => "dom-" + d))]), usi = {};
  const usa = (dove, t) => { prova(`teoria: ${dove} rimanda al tipo ${t}`, id.has(t)); usi[t] = (usi[t] || 0) + 1; };
  ARCH.forEach(v => v.tipi.forEach(t => usa(v.id, t)));
  Object.entries(TIPI_ESE).forEach(([e, t]) => { prova(`teoria: esercizio ${e}`, ESE.some(x => x.id === e)); t.split(" ").filter(Boolean).forEach(x => usa(e, x)); });
  Object.entries(TIPI_DOM).forEach(([d, t]) => { prova(`teoria: domanda ${d}`, DOM.some(x => x.id === d)); t.split(" ").filter(Boolean).forEach(x => usa(d, x)); });
  TIPI.forEach(t => {
    prova(`teoria ${t.id}: sezione`, !!SEZ[t.sez] && t.id.startsWith(t.sez + "-")); prova(`teoria ${t.id}: nessun esercizio`, usi[t.id] > 0); prova(`teoria ${t.id}: parti mancanti`, t.chiede && t.idea && t.passi.length > 1 && t.err.length > 0);
    t.disp.forEach(n => prova(`teoria ${t.id}: l'enunciato ${n} non esiste`, inDispensa(n))); prova(`teoria ${t.id}: l'esempio ${t.es[0]} non esiste`, voci.has(t.es[0]));
  });
  // ordini «uguali oppure f(x) < f(y)»: conta solo quanti elementi ha ogni strato
  let casi = 0;
  int(1, 5).forEach(k => cart(...int(1, k).map(() => [1, 2, 3])).forEach(n => {
    const f = n.flatMap((q, i) => Array(q).fill(i)), P = { Z: f.map((_, i) => i), r: (a, b) => a === b || f[a] < f[b] }, tot = f.length, nome = `strati ${n.join(",")}`; casi++;
    const ret = n[0] === 1 && n[k - 1] === 1 && n.every((q, i) => !i || q === 1 || n[i - 1] === 1), dis = Math.max(...n) < 3, com = tot <= 2 || (k === 3 && n[1] >= 2);
    prova(nome + " reticolo", eRet(P) === ret); if (!ret) return;
    prova(nome + " distributivo", eDis(P) === dis); prova(nome + " complementato", eCom(P) === com); prova(nome + " booleano", (eDis(P) && eCom(P)) === (tot <= 2 || n.join() === "1,2,1"));
  }));
  console.log(`teoria: ${TIPI.length} schede, ${Object.keys(DISP).length} enunciati della dispensa, regola degli strati provata su ${casi} ordini`);
}
