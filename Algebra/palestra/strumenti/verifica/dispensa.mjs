// La dispensa dentro il sito: il PDF incorporato, i punti dove saltare, e i testi di enunciati e dimostrazioni confrontati con il PDF.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { DISPENSA } from "../costruisci.mjs";
import { segnalibri, libreria } from "../segnalibri.mjs";
import { DISP, DISP_CAP, PDFI, SEZ, prova, uguale } from "./comune.mjs";
const qui = path.dirname(fileURLToPath(import.meta.url)), katex = createRequire(import.meta.url)("../../sorgenti/vendor/katex.min.js");
// le stesse abbreviazioni di app.js
const MACRO = { "\\N": "\\mathbb{N}", "\\Z": "\\mathbb{Z}", "\\Q": "\\mathbb{Q}", "\\R": "\\mathbb{R}", "\\pw": "\\mathcal{P}", "\\im": "\\overrightarrow{#1}", "\\ant": "\\overleftarrow{#1}", "\\ba": "\\overline{#1}", "\\mcd": "\\operatorname{MCD}", "\\mcm": "\\operatorname{mcm}" };
const parole = s => (s.normalize("NFC").replace(/[’‘]/g, "'").toLowerCase().match(/[a-zà-úè]{2,}/g) || []);
// testo senza formule e senza tag; delle formule restano le parole scritte con \text. I passaggi allineati ci sono due volte (al-s: per il telefono)
const soloTesto = h => h.replace(/<div class="al-s">.*?<\/div>/g, "").replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (_, a, b) => " " + [...(a || b).matchAll(/\\text\{([^}]*)\}/g)].map(x => x[1]).join(" ") + " ").replace(/\{\{\w+\}\}/g, " ").replace(/<\/?[a-z][^>]*>/g, " ").replace(/&lt;/g, "<");

export default async function dispensa() {
  const dati = fs.readFileSync(DISPENSA), html = fs.readFileSync(path.join(qui, "..", "..", "PalestraAlgebra.html"), "utf8");
  const dentro = /<script type="text\/plain" id="pdf-dati">([^<]*)<\/script>/.exec(html);
  prova("il PDF dentro il sito è quello della cartella", dentro && Buffer.from(dentro[1], "base64").equals(dati));
  prova("i punti dove saltare sono quelli del PDF", uguale(await segnalibri(dati), JSON.parse(JSON.stringify(PDFI))));
  const pdf = await libreria().getDocument({ data: new Uint8Array(dati), isEvalSupported: false, verbosity: 0 }).promise, PAG = [];
  for (let p = 1; p <= pdf.numPages; p++) { const g = await pdf.getPage(p); await g.getOperatorList(); PAG[p] = (await g.getTextContent()).items.map(t => { let f = ""; try { f = g.commonObjs.get(t.fontName).name; } catch (e) { /* spazio */ } return { s: t.str, y: PDFI.h - t.transform[5], a: t.hasEOL, f }; }); }
  // parole del PDF dentro un riquadro: solo quelle nel carattere del testo, le formule ne usano altri
  const nel = ([p, a, b]) => { let s = ""; for (const t of PAG[p]) { if (t.y < a || t.y > b + 2) continue; if (!t.f || /LMRoman/.test(t.f)) s += t.s; else s += " "; if (t.a) s = /[a-zà-ú]-$/.test(s) ? s.slice(0, -1) : s + " "; } return s; };
  const pezzi = ([p, a, b]) => PAG[p].filter(t => t.y >= a && t.y <= b + 2 && t.s.trim());
  let nf = 0; const formule = (dove, h) => { for (const m of h.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g)) { nf++; try { katex.renderToString(m[1] || m[2], { throwOnError: true, displayMode: !!m[1], macros: Object.assign({}, MACRO), strict: false }); } catch (e) { prova(`${dove} formula`, false, (m[1] || m[2]).slice(0, 80) + " " + String(e).slice(0, 90)); } } prova(dove + " formule", true); };
  let nd = 0, np = 0;
  for (const [n, d] of Object.entries(DISP)) {
    const r = PDFI.en[n]; prova(`${n} ha il suo punto`, !!r); if (!r) continue; prova(`${n} pagina`, r[0] === d.p, [r[0], d.p]);
    const su = [r[0], r[1] - 12, r[2]], t = nel(su), testa = `${d.k} ${n} `; prova(`${n} titolo nel punto giusto`, t.trim().replace(/\s+/g, " ").startsWith(testa), t.slice(0, 60));
    const a = parole(t), b = parole(`${d.k} ${soloTesto(d.t)} ${soloTesto(d.h)}`), via = d.s ? ["senza", "dimostrazione"] : []; np += b.length;
    if (!["13.5", "17.14"].includes(n)) prova(`${n} testo come nel PDF`, uguale(a.filter(x => !via.includes(x)), b.filter(x => !via.includes(x))), diverso(a, b));   // queste due hanno una figura: nel sito è descritta o ridisegnata
    formule(n, d.t + " " + d.h);
    const dd = d.d || [], rr = PDFI.dim[n] || []; prova(`${n} dimostrazioni`, dd.length === rr.length, [dd.length, rr.length]); prova(`${n} dimostrata o dichiarata senza`, /Definizione|Assioma/.test(d.k) || dd.length > 0 || d.s === 1);
    dd.forEach(([tit, h], i) => {
      if (!rr[i]) return; nd++; const xs = pezzi(rr[i]), p = parole(nel(rr[i])), q = parole(`${tit ? soloTesto(tit) : "Dimostrazione"} ${soloTesto(h)}`); np += q.length;
      prova(`${n} dim. ${i + 1} comincia lì`, /BoldItalic/.test(xs[0].f) && xs[0].y - rr[i][1] < 16, [xs[0].s, xs[0].y, rr[i][1]]); prova(`${n} dim. ${i + 1} finisce lì`, xs.some(t => /MSAM/.test(t.f) && rr[i][2] - t.y < 30));
      prova(`${n} dim. ${i + 1} testo come nel PDF`, uguale(p, q), diverso(p, q)); formule(`${n} dim. ${i + 1}`, tit + " " + h);
      for (const m of h.matchAll(/href="#(d|pdf)-([^"]+)"/g)) prova(`${n} rimando ${m[2]}`, m[1] === "d" ? !!DISP[m[2]] : !!PDFI.capitoli[m[2].slice(1)], m[0]);
    });
    prova(`${n} dimostrazione dopo l'enunciato`, rr.every(x => x[0] > r[0] || (x[0] === r[0] && x[1] >= r[2])));
  }
  for (const [c, [p, t]] of Object.entries(PDFI.capitoli)) { prova(`capitolo ${c}`, c === "0" || parole(t).join() === parole(DISP_CAP[c]).join(), t); prova(`capitolo ${c} nella sua pagina`, parole(PAG[p].filter(x => /Gobold/.test(x.f)).map(x => x.s).join(" ")).join().startsWith(parole(t).join()), t); }
  for (const xs of Object.values(PDFI.sezioni)) for (const [t, p, y] of xs) prova(`sezione ${t}`, PAG[p].some(x => /Gobold/.test(x.f) && x.y > y && x.y - y < 30 && parole(t).join().startsWith(parole(x.s).join()) && parole(x.s).length), [p, y]);
  for (const s of Object.values(SEZ)) for (const c of s.cap) prova(`capitolo ${c} citato`, !!PDFI.capitoli[c]);
  console.log(`dispensa: ${pdf.numPages} pagine, ${Object.keys(PDFI.en).length} enunciati e ${nd} dimostrazioni (${np} parole uguali al PDF, ${nf} formule compilate), ${Object.values(PDFI.sezioni).flat().length} sezioni`);
}
function diverso(a, b) { let i = 0; while (i < a.length && a[i] === b[i]) i++; return `PDF «${a.slice(Math.max(0, i - 2), i + 6).join(" ")}» sito «${b.slice(Math.max(0, i - 2), i + 6).join(" ")}»`; }
