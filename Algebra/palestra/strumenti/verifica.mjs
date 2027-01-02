// Ricalcola in modo indipendente le risposte della palestra e le confronta con quelle scritte nei contenuti.
// Uso:  node strumenti/verifica.mjs [domande] [esercizi] [teoria] [archivio] [serve] [dispensa] [generatori]     (senza argomenti: tutto)
// Dove si può, la formula si legge dal testo che vede lo studente e si valuta su tutti i casi piccoli.
// Le poche affermazioni su insiemi infiniti che non si possono provare per casi sono elencate alla fine.
import { conto, male, aMano, DOM } from "./verifica/comune.mjs";
import domande from "./verifica/domande.mjs";
import esercizi from "./verifica/esercizi.mjs";
import generatori from "./verifica/generatori.mjs";
import teoria from "./verifica/teoria.mjs";
import archivio from "./verifica/archivio.mjs";
import serve from "./verifica/serve.mjs";
import dispensa from "./verifica/dispensa.mjs";
const cosa = process.argv.slice(2), fai = x => !cosa.length || cosa.includes(x);
if (fai("domande")) { domande(); console.log(`domande: ${DOM.length}, righe ${DOM.reduce((s, q) => s + (q.righe ? q.righe.length : 1), 0)}`); }
if (fai("esercizi")) esercizi();
if (fai("teoria")) teoria();
if (fai("archivio")) archivio();
if (fai("serve")) serve();
if (fai("dispensa")) await dispensa();
if (fai("generatori")) generatori();
if (aMano.length) console.log(`${aMano.length} righe parlano di insiemi infiniti e sono state controllate a mano: ${aMano.join(", ")}`);
console.log(`${conto.ok} controlli superati, ${male.length} errori`);
if (male.length) { console.log(male.slice(0, 40).join("\n") + (male.length > 40 ? `\n… e altri ${male.length - 40}` : "")); process.exitCode = 1; }
