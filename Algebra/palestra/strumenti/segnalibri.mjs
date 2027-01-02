// Ricava dal PDF della dispensa i punti dove saltare: parti, capitoli, sezioni, enunciati e dimostrazioni.
// Il PDF non viene toccato: si leggono l'indice interno, i titoli grandi e i riquadri colorati disegnati in ogni pagina.
// Lo usa costruisci.mjs a ogni costruzione, così i salti corrispondono sempre al PDF che sta dentro il sito.
// Altezze in punti dal bordo alto della pagina (A4: 595 × 842).
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
export function libreria() {                                                  // pdf.js in node avvisa che manca «canvas»: qui non si disegna niente
  const zitto = [console.log, console.warn]; console.log = console.warn = () => {};
  try { globalThis.pdfjsWorker = require("../sorgenti/vendor/pdf.worker.min.js"); return require("../sorgenti/vendor/pdf.min.js"); } finally { [console.log, console.warn] = zitto; }
}
const lettere = s => s.replace(/<[^>]*>/g, "").replace(/ℤ/g, "Z").replace(/[^a-zà-ú]/gi, "");
const DIM = "181,194,225";                                             // barra a sinistra delle dimostrazioni (primary!35!white nella classe)
const per = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];

// riquadri larghi quanto il testo, dall'alto in basso: [colore, inizio, fine]
async function riquadri(pag, O, alto) {
  const { fnArray, argsArray } = await pag.getOperatorList(), out = [], pila = []; let m = [1, 0, 0, 1, 0, 0], colore = "", r = null;
  fnArray.forEach((f, i) => {
    const a = argsArray[i];
    if (f === O.save) pila.push([m, colore]); else if (f === O.restore) { if (pila.length) [m, colore] = pila.pop(); } else if (f === O.transform) m = per(m, a); else if (f === O.setFillRGBColor) colore = Array.from(a).join(",");
    else if (f === O.constructPath) r = Array.from(a[2]);
    else if ((f === O.fill || f === O.eoFill) && r) { const [x0, x1, y0, y1] = r, s = m[0] * x0 + m[4], d = m[0] * x1 + m[4]; r = null; if (Math.abs(s - 21.3) < 0.6 && Math.abs(d - 574) < 0.6) out.push([colore, alto - (m[3] * y1 + m[5]), alto - (m[3] * y0 + m[5])]); }
  });
  return out.sort((a, b) => a[1] - b[1]);
}
// titoli di sezione scritti nella pagina: [testo, altezza]. Serve la posizione vera, l'indice interno a volte punta al fondo della pagina prima
async function titoli(pag, alto) {
  const { items } = await pag.getTextContent(), nome = f => { try { return pag.commonObjs.get(f).name; } catch (e) { return ""; } }, out = [];
  items.forEach((t, i) => {
    if (!/Gobold/.test(nome(t.fontName)) || Math.abs(t.height - 19.9) > 0.5 || t.transform[4] > 30) return;
    let s = t.str; for (const u of items.slice(i + 1)) { if (Math.abs(u.transform[5] - t.transform[5]) > 6) break; const f = nome(u.fontName); if (/icofont/.test(f)) break; if (u.str.trim()) s += /MSBM/.test(f) ? " " + { N: "ℕ", Z: "ℤ", Q: "ℚ", R: "ℝ" }[u.str] : u.height < 17 ? `<sub>${u.str}</sub>` : u.str === "(" ? " (" : u.str === "," ? ", " : u.str === "⋅" ? "·" : u.str; }
    out.push([s.replace(/\( /g, "(").replace(/\s+/g, " ").trim(), alto - t.transform[5] - 22]);
  });
  return out;
}

export async function segnalibri(dati) {
  const L = libreria(), pdf = await L.getDocument({ data: new Uint8Array(dati), isEvalSupported: false, verbosity: 0 }).promise;
  const [, , w, h] = (await pdf.getPage(1)).view, t = Math.round, out = { id: createHash("sha256").update(dati).digest("hex").slice(0, 10), pagine: pdf.numPages, w, h, parti: [], capitoli: {}, sezioni: {}, en: {}, dim: {} };
  const dove = async d => { const [rif, , , y] = await pdf.getDestination(d); return [await pdf.getPageIndex(rif) + 1, h - y]; };
  // parti e capitoli dall'indice interno (cominciano sempre in cima alla pagina)
  const sez = [];
  for (const v of (await pdf.getOutline())) {
    const caps = /^part/.test(v.dest) ? v.items : [v];
    if (caps !== v.items) out.capitoli[0] = [(await dove(v.dest))[0], v.title]; else { const [, num, tit] = /^(\S+) (.*)$/.exec(v.title); out.parti.push([num, tit, (await dove(v.dest))[0], caps.map(c => +c.dest.split(".")[1])]); }
    for (const c of caps) { const k = +c.dest.split(".")[1]; out.capitoli[k] = [(await dove(c.dest))[0], c.title]; c.items.forEach(s => sez.push([k, s.title, s.dest])); }
  }
  // enunciati: il punto interno dà il numero, il riquadro dà inizio e fine; sezioni e dimostrazioni nell'ordine della pagina
  const punti = {}; for (const [k, d] of Object.entries(await pdf.getDestinations())) { const n = /^tcb@cnt@\w+\.(\d+\.\d+)$/.exec(k); if (n) { const p = await pdf.getPageIndex(d[0]) + 1; (punti[p] = punti[p] || []).push([n[1], h - d[3]]); } }
  let ultimo = null, k = 0; const senza = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const pag = await pdf.getPage(p), rq = await riquadri(pag, L.OPS, h), cerca = (punti[p] || []).map(([n, y]) => { const r = rq.find(r => r[0] !== DIM && Math.abs(r[1] - y) < 12); if (!r) senza.push(n); return [n, r]; }).filter(x => x[1]);
    for (const r of rq) { const e = cerca.find(x => x[1] === r); if (e) out.en[ultimo = e[0]] = [p, t(r[1]), t(r[2])]; else if (r[0] === DIM) (out.dim[ultimo] = out.dim[ultimo] || []).push([p, t(r[1]), t(r[2])]); }
    if (p >= out.capitoli[0][0]) for (const [s, y] of await titoli(pag, h)) {            // copertina e indice hanno titoli loro
      const a = sez[k++]; if (!a || lettere(a[1]) !== lettere(s)) throw new Error(`titolo fuori posto a pagina ${p}: «${s}» invece di «${a && a[1]}»`);
      (out.sezioni[a[0]] = out.sezioni[a[0]] || []).push([s, p, Math.max(0, t(y))]);
    }
  }
  if (senza.length || k !== sez.length) throw new Error(`enunciati senza riquadro: ${senza.join(", ") || "nessuno"}; sezioni trovate ${k} su ${sez.length}`);
  return out;
}
