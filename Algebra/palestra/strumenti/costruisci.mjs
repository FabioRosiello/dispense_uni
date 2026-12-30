// Unisce stile, formule, motore e contenuti in un file solo: PalestraAlgebra.html.
// Uso (da qualunque cartella):  node strumenti/costruisci.mjs [--frammento percorso]
//   --frammento scrive anche la pagina senza doctype, html, head e body, per chi la pubblica dentro un'altra pagina.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const radice = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const leggi = f => fs.readFileSync(path.join(radice, "sorgenti", f), "utf8");
const ARCHIVIO = fs.readdirSync(path.join(radice, "sorgenti", "contenuti", "archivio")).filter(f => /^a\d.*\.js$/.test(f)).sort().reverse().map(f => "contenuti/archivio/" + f);   // dalle prove più recenti
export const SCRIPT = ["motore/ordini.js", "motore/generatori.js", "contenuti/prove.js", "contenuti/domande.js", "contenuti/esercizi_nuovi.js", "contenuti/esercizi_anni.js", "contenuti/esercizi_2012_2022.js", "contenuti/guide.js", "contenuti/dispensa.js", "contenuti/teoria.js", "contenuti/archivio/indice.js", ...ARCHIVIO, "contenuti/archivio/fuori.js", "motore/pagine_teoria.js", "motore/app.js"];
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sicuro = s => s.replace(/<\/script/gi, "<\\/script");
  const pezzi = { "/*KATEX.CSS*/": leggi("vendor/katex.css"), "/*STILE.CSS*/": leggi("stile.css"), "/*KATEX.JS*/": sicuro(leggi("vendor/katex.min.js")), "/*SITO.JS*/": sicuro(SCRIPT.map(f => leggi(f)).join("\n")) };
  let corpo = leggi("pagina.html");
  for (const [segno, testo] of Object.entries(pezzi)) { if (!corpo.includes(segno)) throw new Error("manca " + segno); corpo = corpo.replace(segno, () => testo); }
  const taglio = corpo.indexOf('<div id="app">');
  const testa = corpo.slice(0, taglio).replace(/<meta name="claude:search" content="([^"]*)">/, '<meta name="description" content="$1">').replace(/<meta name="claude:[^>]*>\n?/g, "");
  const intera = `<!doctype html>\n<html lang="it">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">\n${testa}</head>\n<body>\n${corpo.slice(taglio)}</body>\n</html>\n`;
  const esce = path.join(radice, "PalestraAlgebra.html");
  fs.writeFileSync(esce, intera);
  console.log("PalestraAlgebra.html", Math.round(intera.length / 1024) + " KB");
  const i = process.argv.indexOf("--frammento");
  if (i > 0) { fs.writeFileSync(process.argv[i + 1], corpo); console.log("frammento:", process.argv[i + 1]); }
}
