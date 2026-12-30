// Verifica dell'archivio spiegato: esegue i controlli di ogni blocco e segnala i punti senza controllo. La chiama verifica.mjs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ARCH, DISEGNI, ESE, FUORI, PROVE_TUTTE, SEZ, visti, manuali, disegnati, male, contiVeri } from "./archivio/attrezzi.mjs";
const qui = path.join(path.dirname(fileURLToPath(import.meta.url)), "archivio");
const blocchi = await Promise.all(fs.readdirSync(qui).filter(f => /\.mjs$/.test(f) && f !== "attrezzi.mjs").sort().map(f => import("./archivio/" + f)));

export default function archivio() {
  blocchi.forEach(b => b.default());
  const doppi = new Set(); let conti = 0, fig = 0;
  ARCH.forEach(v => {
    if (doppi.has(v.id)) male.push("archivio: voce doppia " + v.id); doppi.add(v.id);
    if (!SEZ[v.sez]) male.push("archivio: sezione di " + v.id);
    v.punti.forEach((p, i) => { if (!visti.has(v.id + "#" + i)) male.push(`archivio ${v.id}: punto ${p[0] || i + 1} senza controllo`); if (DISEGNI(p).length) { fig += DISEGNI(p).length; if (!disegnati.has(v.id + "#" + i)) male.push(`archivio ${v.id}: punto ${p[0] || i + 1}, disegno senza controllo`); } if ((p[1].match(/\$/g) || []).length % 2) male.push(`archivio ${v.id} ${p[0]}: dollari dispari`); conti += contiVeri(`archivio ${v.id} ${p[0]}`, p[1]); });
  });
  // nessun esercizio dimenticato: su ogni prova i numeri vanno da 1 all'ultimo, tra spiegati, svolti nel sito e fuori programma
  let tutti = 0; const prima = male.length;
  PROVE_TUTTE.forEach(p => {
    const n = [...ARCH.filter(v => v.prova === p).map(v => v.n), ...ESE.filter(e => typeof e.src === "string" && e.src.replace("~", "") === p).map(e => e.n), ...(FUORI[p] || []).map(x => x[0])].filter(x => typeof x === "number"), u = new Set(n);
    tutti += u.size; for (let i = 1; i <= Math.max(...n); i++) if (!u.has(i)) male.push(`archivio ${p}: manca l'esercizio ${i}`);
  });
  console.log(`archivio: ${ARCH.length} esercizi, ${ARCH.reduce((s, v) => s + v.punti.length, 0)} punti (${manuali.length} di definizioni e ragionamenti generali, riletti a mano), ${conti} uguaglianze numeriche rilette, ${fig} diagrammi ricalcolati; sulle ${PROVE_TUTTE.length} prove ${tutti} esercizi${male.length === prima ? ", nessuno dimenticato" : ""}`);
}
