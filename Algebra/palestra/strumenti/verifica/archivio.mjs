// Verifica dell'archivio spiegato: esegue i controlli di ogni blocco e segnala i punti senza controllo. La chiama verifica.mjs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ARCH, SEZ, visti, manuali, male, contiVeri } from "./archivio/attrezzi.mjs";
const qui = path.join(path.dirname(fileURLToPath(import.meta.url)), "archivio");
const blocchi = await Promise.all(fs.readdirSync(qui).filter(f => /^a\d.*\.mjs$/.test(f)).sort().map(f => import("./archivio/" + f)));

export default function archivio() {
  blocchi.forEach(b => b.default());
  const doppi = new Set(); let conti = 0;
  ARCH.forEach(v => {
    if (doppi.has(v.id)) male.push("archivio: voce doppia " + v.id); doppi.add(v.id);
    if (!SEZ[v.sez]) male.push("archivio: sezione di " + v.id);
    v.punti.forEach((p, i) => { if (!visti.has(v.id + "#" + i)) male.push(`archivio ${v.id}: punto ${p[0] || i + 1} senza controllo`); if ((p[1].match(/\$/g) || []).length % 2) male.push(`archivio ${v.id} ${p[0]}: dollari dispari`); conti += contiVeri(`archivio ${v.id} ${p[0]}`, p[1]); });
  });
  console.log(`archivio: ${ARCH.length} esercizi, ${ARCH.reduce((s, v) => s + v.punti.length, 0)} punti (${manuali.length} di definizioni e ragionamenti generali, riletti a mano), ${conti} uguaglianze numeriche rilette`);
}
