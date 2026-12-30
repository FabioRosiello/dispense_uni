/* Archivio spiegato: ogni esercizio in programma delle 115 prove, con come si fa punto per punto.
   VOCE(prova, n, sezione, tipi, titolo, in breve, punti, altro)
   prova = "AA-MM-GG" (o "initinere-…"), n = numero dell'esercizio, tipi = id delle schede di teoria.js,
   punti = [[etichetta, spiegazione], …]: prima la risposta in grassetto, poi il perché; altro = { vedi: id } se è svolto per intero nel sito.
   Il diagramma di Hasse si disegna da solo quando nel punto ci sono le coperture, scritte $a$–$b$. Se il testo le dice a parole si
   aggiunge un terzo elemento, dal basso in alto: "a | b c | d" (strati collegati completamente) oppure "a<b a<c d" (coperture; d è
   isolato). ";;" separa due disegni, "::" introduce la didascalia.
   Gli esercizi già presenti tra gli esercizi del sito (ESE) non si ripetono qui: la pagina della prova li collega da sola. */
const ARCH = [];
const VOCE = (prova, n, sez, tipi, tit, breve, punti, altro) => { ARCH.push(Object.assign({ id: prova + "." + n, prova, n, sez, tipi, tit, breve, punti }, altro)); };
/* i diagrammi di un punto: elenco di { nodi, cop: [[sotto, sopra], …], cap } */
const DISEGNI = p => {
  const piano = s => s.trim().replace(/\\varnothing/g, "∅").replace(/\\([{}])/g, "$1").replace(/\^2/g, "²").replace(/-/g, "−"), uno = (cop, soli, cap) => ({ cop, nodi: [...new Set([...cop.flat(), ...soli])], cap: (cap || "").trim() });
  if (!p[2]) { const c = [...p[1].replace(/<\/?[a-z][^>]*>/g, "").matchAll(/\$([^$]+)\$–\$([^$]+)\$/g)].map(m => [piano(m[1]), piano(m[2])]); return c.length > 2 ? [uno(c, [])] : []; }
  return p[2].split(";;").map(d => {
    const [g, cap] = d.split("::"), st = g.split("|").map(s => s.trim().split(/\s+/).map(piano));
    if (st.length > 1) return uno(st.slice(1).flatMap((s, i) => st[i].flatMap(a => s.map(b => [a, b]))), [], cap);
    const c = st[0].map(x => x.split("<")); return uno(c.filter(x => x[1]), c.filter(x => !x[1]).flat(), cap);
  });
};
/* tutte le prove pubblicate dal dipartimento, dalla più vecchia */
const PROVE_TUTTE = "12-01-26 12-02-23 12-05-18 12-09-06 12-10-19 12-11-16 12-12-14 13-01-29 13-02-15 13-03-19 13-05-21 13-06-20 13-07-16 13-09-05 13-10-17 13-11-14 13-12-16 14-01-28 14-02-18 14-03-18 14-05-21 14-06-24 14-07-14 14-09-05 14-10-08 14-11-12 14-12-10 15-01-26 15-02-16 15-03-05 15-05-18 15-06-22 15-07-13 15-09-07 15-10-16 15-11-16 15-12-14 16-01-22 16-02-18 16-03-10 16-05-13 16-06-20 16-07-11 16-09-12 16-10-12 16-11-15 16-12-13 17-01-17 17-02-10 17-03-22 17-05-12 17-06-21 17-07-10 17-09-05 17-10-16 17-11-13 17-12-12 18-01-17 18-02-09 18-03-16 initinere-18-04-20 18-05-21 18-06-20 18-07-09 18-09-04 18-10-10 18-11-12 initinere-18-11-21 19-01-16 19-02-08 19-03-08 19-06-18 19-07-12 19-09-06 19-10-01 20-01-20 20-02-14 22-01-13 22-02-11 22-03-04 22-06-17 22-07-13 22-09-09 22-10-04 23-01-16 23-02-10 23-03-02 23-06-16 23-07-13 23-09-08 23-10-04 23-11-06 24-01-15 24-02-15 24-03-16 24-04-22 24-06-13 24-07-15 24-09-10 24-10-11 25-01-15 25-02-20 25-03-14 25-06-19 25-07-16 25-09-11 25-10-27 26-01-15 26-02-11 26-03-05 26-06-16 26-07-09 26-07-28 26-09-03 26-11-03".split(" ");
