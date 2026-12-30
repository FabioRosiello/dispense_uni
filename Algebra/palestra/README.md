# Palestra Algebra

Sito di allenamento per la prova scritta di Algebra per Informatica (6 CFU). È un file solo, `PalestraAlgebra.html`:
si apre con un doppio clic, anche senza connessione (in quel caso cambia solo il carattere del testo). I progressi
restano nel browser di chi lo usa.

## Che cosa contiene
Il **formato** è quello delle cinque prove dal 16 giugno 2026 in poi: 6 domande da rispondere sul foglio (vero o falso,
«marcare tutte e sole», sì o no, griglie) e 2 esercizi con molti punti e uno schema sintetico delle risposte. La
**difficoltà** è tarata su tutte le 115 prove pubblicate dal dipartimento, dal 26 gennaio 2012 al 3 novembre 2026.

| Argomento | Capitoli della dispensa | Domande | Esercizi (punti) |
|---|---|---|---|
| Logica | 1, 2 | 12 | – |
| Insiemi | 3, 4 | 10 | – |
| Applicazioni | 5 | 10 | 7 (27) |
| Operazioni, gruppi e anelli | 6, 7 | 11 | 15 (68) |
| Equivalenze e partizioni | 8 | 9 | 8 (30) |
| Ordini e reticoli | 9, 16, 17, 18 | 11 | 13 (72) |
| Contare | 10, 11, 12 | 9 | 8 (30) |
| Aritmetica modulare | 13, 14, 15 | 11 | 6 (13) |

- **Guide**: una per argomento, con il metodo, le tabelle da ricordare e gli errori tipici. I capitoli sono quelli di
  `../DispensaAlgebraNuova.pdf`
- **Domande** (83): 30 sono quelle delle cinque prove nuove, 29 sono adattate da prove precedenti, 24 sono nuove. Ogni
  riga ha la sua spiegazione
- **Esercizi** (57, 240 punti): i 10 delle cinque prove nuove, 30 da luglio 2023 a marzo 2026, 17 dal 2012 al 2022. Per
  ogni punto: risposta breve da schema e svolgimento con le giustificazioni; in più aiuti graduati ed errori tipici
- **Diagrammi di Hasse**: si costruiscono trascinando gli elementi e collegandoli, il sito controlla le linee
- **Allenamenti senza fine**: ordini, congruenze e domande generati a caso
- **Simulazioni a tempo**: una delle cinque prove vere, una prova a caso, solo le domande

## Da sapere
- **Le soluzioni sono proposte, non ufficiali**: il dipartimento pubblica solo le tracce
- **Polinomi e grafi non ci sono**: non fanno parte del corso da 6 CFU e sulle tracce sono riservati a chi si è
  immatricolato prima del 2024/25
- La durata della prova non è scritta sulle tracce: i 150 minuti delle simulazioni sono un'ipotesi e si possono cambiare
- Le frequenze degli argomenti vengono da una ricerca di parole chiave nei testi: sono un ordine di grandezza

## Struttura
- `PalestraAlgebra.html` — il sito, generato: **non si modifica a mano**
- `sorgenti/pagina.html`, `sorgenti/stile.css` — pagina e stile
- `sorgenti/motore/`
  - `ordini.js` — insiemi ordinati finiti: coperture, inf e sup, reticoli, distributività, complementi, disegno del
    diagramma di Hasse
  - `generatori.js` — domande, ordini e congruenze a caso
  - `app.js` — pagine, correzione, area di lavoro, simulazioni
- `sorgenti/contenuti/`
  - `prove.js` — argomenti, frequenze, composizione delle cinque prove
  - `domande.js` — le domande
  - `esercizi_nuovi.js`, `esercizi_anni.js`, `esercizi_2012_2022.js` — gli esercizi
  - `guide.js` — le guide
- `sorgenti/vendor/` — KaTeX 0.16.11 (licenza MIT), con i caratteri incorporati
- `strumenti/costruisci.mjs` — unisce tutto in `PalestraAlgebra.html`
- `strumenti/verifica.mjs`, `strumenti/verifica/` — ricalcolano le risposte

## Ricostruire e verificare
Serve solo Node.js, senza pacchetti da installare.

```bash
node strumenti/costruisci.mjs    # scrive PalestraAlgebra.html
node strumenti/verifica.mjs      # circa 28.700 controlli, una decina di secondi
```

La verifica non si fida di quello che è scritto nel sito. Per le domande rilegge la formula dal testo e la valuta su
tutti i casi piccoli; per gli esercizi rifà i conti provando tutti gli elementi e controlla che la risposta scritta
contenga quel risultato; per i generatori estrae migliaia di domande e le ricalcola. 14 righe che parlano di insiemi
infiniti non si possono provare per casi: sono state controllate a mano e la verifica le elenca.

## Aggiungere una prova
1. Le domande vanno in `domande.js` con `Q(id, argomento, "AA-MM-GG", tipo, testo, righe, nota)`; i tipi sono spiegati
   in testa al file
2. Gli esercizi vanno in `esercizi_nuovi.js`: `testo`, `punti`, `aiuti`, `sol` (per ogni punto `r`, la risposta breve, e
   `h`, lo svolgimento), `err`, `cap`. Con `hasse: { el, le }` compaiono il costruttore e il disegno del diagramma
3. In `prove.js` si aggiunge una riga a `PROVE`; per un formato con un numero diverso di domande basta l'elenco
4. In `strumenti/verifica/` si aggiunge il ricalcolo delle risposte: senza, la verifica segnala che manca
5. Si ricostruisce e si verifica

Nei testi le formule stanno tra `$…$` o `$$…$$`; le abbreviazioni (`\pw`, `\im`, `\ant`, `\ba`, `\meno`, `\sse`, …) sono
definite in `app.js`.
