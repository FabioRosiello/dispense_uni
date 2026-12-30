/* Sezioni del sito, composizione delle prove nel nuovo formato e frequenza degli argomenti.
   freq: [in quante delle 5 prove nuove compare, in quante delle 115 prove dal 26 gennaio 2012 al 3 novembre 2026].
   Il secondo numero viene da una ricerca automatica di parole chiave nei testi (senza polinomi e grafi): è un ordine di grandezza. */
const SEZ = {
  lg: { nome: "Logica", lungo: "Logica", cap: [1, 2], pill: "Sempre, tra le domande", freq: [5, 24], breve: "Tavole, equivalenze, negazioni, quantificatori" },
  in: { nome: "Insiemi", lungo: "Insiemi", cap: [3, 4], pill: "Spesso, tra le domande", freq: [3, 65], breve: "Inclusioni, identità, insieme delle parti" },
  fn: { nome: "Applicazioni", lungo: "Applicazioni", cap: [5], pill: "Quasi sempre", freq: [4, 98], breve: "Iniettive, suriettive, immagini e antiimmagini" },
  op: { nome: "Operazioni", lungo: "Operazioni, gruppi e anelli", cap: [6, 7], pill: "Sempre", freq: [5, 104], breve: "Neutri, invertibili, strutture, anelli" },
  eq: { nome: "Equivalenze", lungo: "Equivalenze e partizioni", cap: [8], pill: "Sempre", freq: [5, 100], breve: "Nuclei, classi, quozienti, partizioni" },
  or: { nome: "Ordini", lungo: "Ordini e reticoli", cap: [9, 16, 17, 18], pill: "Sempre: il più frequente", freq: [5, 110], breve: "Hasse, minimali, reticoli, booleani" },
  ct: { nome: "Contare", lungo: "Contare", cap: [10, 11, 12], pill: "Quasi sempre", freq: [4, 62], breve: "Parti, applicazioni, binomiali, stringhe" },
  ar: { nome: "Aritmetica", lungo: "Aritmetica modulare", cap: [13, 14, 15], pill: "Sempre", freq: [5, 67], breve: "Congruenze, invertibili, divisori" }
};
const ORDINE = ["lg", "in", "fn", "op", "eq", "or", "ct", "ar"];
const PROVE = [
  { id: "26-06-16", dom: ["a1", "a2", "a3", "a4", "a5", "a6"], es: ["n1", "n2"] },
  { id: "26-07-09", dom: ["b1", "b2", "b3", "b4", "b5", "b6"], es: ["n3", "n4"] },
  { id: "26-07-28", dom: ["c1", "c2", "c3", "c4", "c5", "c6"], es: ["n5", "n6"] },
  { id: "26-09-03", dom: ["d1", "d2", "d3", "d4", "d5", "d6"], es: ["n7", "n8"] },
  { id: "26-11-03", dom: ["e1", "e2", "e3", "e4", "e5", "e6"], es: ["n9", "n10"] }
];
