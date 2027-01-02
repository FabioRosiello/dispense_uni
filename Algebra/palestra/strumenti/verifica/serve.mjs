// Controlli su «che cosa serve sapere»: ogni punto di ogni esercizio ha i suoi enunciati, e gli enunciati esistono nella dispensa.
import { ARCH, DOM, ESE, GEN, SERVE, SERVE_GEN, inDispensa, prova } from "./comune.mjs";

export default function serve() {
  const gruppo = (dove, ns) => { prova(`serve ${dove}: nessun enunciato`, ns.length > 0); prova(`serve ${dove}: un enunciato è ripetuto`, new Set(ns).size === ns.length, ns.join(" ")); ns.forEach(n => prova(`serve ${dove}: ${n} non esiste`, inDispensa(n))); };
  const attesi = new Map([...ARCH.map(v => [v.id, v.punti.length]), ...ESE.map(e => ["ex-" + e.id, e.sol.length]), ...DOM.map(q => ["dom-" + q.id, q.righe ? q.righe.length : 1])]);
  let punti = 0, rimandi = 0;
  attesi.forEach((n, id) => {
    prova(`serve ${id}: manca la riga`, !!SERVE[id]); if (!SERVE[id]) return;
    const g = SERVE[id].split("|").map(x => x.split(" ").filter(Boolean)); prova(`serve ${id}: ${g.length} gruppi per ${n} punti`, g.length === n);
    g.forEach((ns, i) => { gruppo(`${id}, punto ${i + 1}`, ns); punti++; rimandi += ns.length; });
  });
  Object.keys(SERVE).forEach(id => prova(`serve ${id}: l'esercizio non c'è`, attesi.has(id)));
  const gen = new Set([...Object.values(GEN.PER).flat().map(f => f.name), "hasse", "congruenza"]);
  gen.forEach(f => { prova(`serve, generatore ${f}: manca`, !!SERVE_GEN[f]); gruppo(`generatore ${f}`, (SERVE_GEN[f] || "").split(" ").filter(Boolean)); });
  Object.keys(SERVE_GEN).forEach(f => prova(`serve, generatore ${f}: non esiste`, gen.has(f)));
  const usati = new Set(Object.values(SERVE).join(" ").split(/[ |]+/));
  console.log(`serve: ${attesi.size} esercizi e domande, ${punti} punti, ${rimandi} rimandi a ${usati.size} enunciati, ${gen.size} generatori`);
}
