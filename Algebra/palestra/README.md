# Palestra Algebra

Sito di allenamento per la prova scritta di Algebra per Informatica (6 CFU), con la dispensa dentro. È un file solo,
`PalestraAlgebra.html` (4 MB): si apre con un doppio clic, anche senza connessione (in quel caso cambia solo il carattere
del testo). Progressi e salvaposto restano nel browser di chi lo usa.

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

- **Dispensa**: `../DispensaAlgebraNuova.pdf` intera, mostrata così com'è dentro il sito
  - l'indice salta a capitoli, sezioni, ognuno dei 185 enunciati e la sua dimostrazione; segna anche dove sei
  - «Salva il posto» mette un salvaposto con un nome; li ritrovi nell'indice, nella home e sul bordo delle pagine
  - riapre dove eri rimasto; si cerca una parola in tutto il testo, si ingrandisce, si legge in scuro, si scarica il PDF
  - dalle schede della teoria si arriva al punto esatto, e con «indietro» si torna alla scheda com'era
- **Teoria**: «come si fa ogni esercizio». 41 schede, una per tipo di esercizio, ognuna con come riconoscerlo, gli
  enunciati della dispensa che servono, il metodo passo per passo, un esempio, gli errori tipici e tutti gli esercizi
  dell'archivio di quel tipo. Si cerca per parola o per data e si segna quello che si è capito
- **Che cosa studiare**: ogni punto di ogni esercizio, domanda e prova (2057 in tutto) dice quali definizioni, teoremi e
  capitoli della dispensa servono. Un tocco apre l'enunciato lì sotto, con la dimostrazione e il collegamento al PDF
  - prima di fare un esercizio c'è l'elenco per capitolo; dopo la soluzione resta quello da ripassare, cioè gli enunciati
    dei punti non spuntati; nelle domande gli enunciati stanno sotto ogni riga sbagliata
  - la pagina «Che cosa studiare» raccoglie gli enunciati degli errori fatti e mostra quali servono di più nelle 115 prove
  - da ogni enunciato si torna agli esercizi in cui serve
- **Archivio spiegato**: per ognuna delle 115 prove, ogni esercizio in programma spiegato punto per punto: prima la
  risposta, poi il perché. Sono 377 esercizi in più rispetto a quelli svolti per intero, con 84 diagrammi di Hasse disegnati
- **Definizioni e teoremi**: i 185 enunciati della dispensa con lo stesso numero. Sotto i teoremi c'è la dimostrazione (76
  su 80: per gli altri 4 il programma non la chiede). È lo stesso testo del PDF, messo in modo da leggersi bene anche sul
  telefono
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
  immatricolato prima del 2024/25. Nella pagina di ogni prova questi esercizi (140 in tutto) sono elencati come «non nel
  programma»; degli esercizi misti c'è solo la parte in programma
- Le spiegazioni dell'archivio riassumono la traccia in una riga: vanno lette con il PDF originale aperto accanto, che è
  collegato a ogni esercizio
- La durata della prova non è scritta sulle tracce: i 150 minuti delle simulazioni sono un'ipotesi e si possono cambiare
- Gli enunciati collegati a un punto sono scelti a mano, leggendo la soluzione proposta: chi lo risolve in un altro modo può
  aver bisogno di altri. Dicono che cosa si usa direttamente, non tutto quello che viene prima
- Le frequenze degli argomenti vengono da una ricerca di parole chiave nei testi: sono un ordine di grandezza

## Struttura
- `PalestraAlgebra.html` — il sito, generato: **non si modifica a mano**
- `sorgenti/pagina.html`, `sorgenti/stile.css` — pagina e stile
- `sorgenti/motore/`
  - `ordini.js` — insiemi ordinati finiti: coperture, inf e sup, reticoli, distributività, complementi, disegno del
    diagramma di Hasse
  - `generatori.js` — domande, ordini e congruenze a caso
  - `app.js` — pagine, correzione, area di lavoro, simulazioni
  - `pagine_teoria.js` — schede della teoria, archivio prova per prova, enunciati e dimostrazioni, «che cosa studiare»,
    ricerca, disegno dei diagrammi
  - `lettore.js` — la dispensa in PDF: pagine, indice a salti, salvaposto, ricerca nel testo
- `sorgenti/contenuti/`
  - `prove.js` — argomenti, frequenze, composizione delle cinque prove
  - `domande.js` — le domande
  - `esercizi_nuovi.js`, `esercizi_anni.js`, `esercizi_2012_2022.js` — gli esercizi
  - `guide.js` — le guide
  - `teoria.js` — le schede dei tipi di esercizio e a quali tipi appartengono gli esercizi e le domande del sito
  - `serve.js` — gli enunciati che servono per ogni punto di esercizi, domande e archivio
  - `archivio/` — l'archivio spiegato: `indice.js` (formato delle voci, elenco delle prove), un file per gruppo di anni
    (`a2012.js`, …, `a2025_2026.js`), `fuori.js` (gli esercizi che non sono in programma)
  - `dispensa.js` — enunciati e dimostrazioni, generato da `strumenti/dispensa.py`: **non si modifica a mano**
  - `segnalibri.js` — a che pagina e a che altezza del PDF sta ogni cosa, generato da `strumenti/costruisci.mjs`: **non si
    modifica a mano**
- `sorgenti/vendor/` — KaTeX 0.16.11 (licenza MIT), con i caratteri incorporati, e pdf.js 3.11.174 (licenza Apache 2.0,
  versione «legacy», per funzionare anche su telefoni meno recenti)
- `strumenti/costruisci.mjs` — unisce tutto in `PalestraAlgebra.html`, PDF della dispensa compreso
- `strumenti/segnalibri.mjs` — ricava dal PDF i punti dove saltare, dai titoli e dai riquadri colorati
- `strumenti/dispensa.py` — legge i sorgenti LaTeX della dispensa e scrive `dispensa.js` (serve `pdftotext`)
- `strumenti/verifica.mjs`, `strumenti/verifica/` — ricalcolano le risposte; `verifica/archivio/` ha un file per ogni
  gruppo di anni, più `disegni.mjs` per i diagrammi; `verifica/dispensa.mjs` confronta il sito con il PDF

## Ricostruire e verificare
Serve solo Node.js, senza pacchetti da installare.

```bash
node strumenti/costruisci.mjs    # scrive PalestraAlgebra.html
node strumenti/verifica.mjs      # circa 44.500 controlli, meno di mezzo minuto
node strumenti/verifica.mjs archivio    # solo una parte: domande, esercizi, teoria, archivio, serve, dispensa, generatori
```

**Se cambia la dispensa**, dopo aver aggiornato `../DispensaAlgebraNuova.pdf`:

```bash
python3 strumenti/dispensa.py       # enunciati e dimostrazioni dai sorgenti LaTeX
node strumenti/costruisci.mjs       # nuovo PDF e nuovi salti
node strumenti/verifica.mjs dispensa
```

La verifica non si fida di quello che è scritto nel sito. Per le domande rilegge la formula dal testo e la valuta su
tutti i casi piccoli; per gli esercizi rifà i conti provando tutti gli elementi e controlla che la risposta scritta
contenga quel risultato; per i generatori estrae migliaia di domande e le ricalcola. 14 righe che parlano di insiemi
infiniti non si possono provare per casi: sono state controllate a mano e la verifica le elenca.

Per l'archivio ogni punto di ogni voce ha il suo controllo: `C(voce, punto, condizione, …)` rifà il conto da capo,
`M(voce, punti)` segna i punti che sono definizioni o ragionamenti generali, riletti a mano (292 su 1419). La verifica
segnala un punto senza controllo, un diagramma diverso da quello calcolato e un esercizio dimenticato in una prova.

Per «che cosa studiare» controlla che ogni punto abbia i suoi enunciati e che ogni numero esista nella dispensa. Che siano
quelli giusti non lo può sapere: sono stati scelti leggendo i punti e poi confrontati con le domande originali delle prove,
cercando quelle che nominano una cosa (per esempio «iniettiva») senza il suo enunciato e gli enunciati di cui la domanda non
parla. Su 2057 punti qualcuno discutibile può essere rimasto: si corregge in `serve.js`.

Per la dispensa controlla che il PDF dentro il sito sia quello della cartella, che ogni salto arrivi sul titolo giusto,
che enunciati e dimostrazioni abbiano le stesse parole del PDF nello stesso ordine e che tutte le formule si compilino.

## Aggiungere una prova
1. Le domande vanno in `domande.js` con `Q(id, argomento, "AA-MM-GG", tipo, testo, righe, nota)`; i tipi sono spiegati
   in testa al file
2. Gli esercizi vanno in `esercizi_nuovi.js`: `testo`, `punti`, `aiuti`, `sol` (per ogni punto `r`, la risposta breve, e
   `h`, lo svolgimento), `err`, `cap`. Con `hasse: { el, le }` compaiono il costruttore e il disegno del diagramma
3. In `prove.js` si aggiunge una riga a `PROVE`; per un formato con un numero diverso di domande basta l'elenco
4. In `strumenti/verifica/` si aggiunge il ricalcolo delle risposte: senza, la verifica segnala che manca
5. Per l'archivio: la data va in fondo a `PROVE_TUTTE` (`archivio/indice.js`), gli esercizi che non sono già tra quelli
   del sito vanno nel file dell'anno con `VOCE(…)`, quelli su polinomi e grafi in `fuori.js`; i controlli in
   `strumenti/verifica/archivio/`. In `teoria.js`, in fondo, si dice a quali tipi appartengono domande ed esercizi nuovi
6. In `serve.js` si aggiunge una riga per ogni domanda ed esercizio nuovo, con i numeri degli enunciati che servono per
   ogni punto: senza, la verifica segnala che manca
7. Si ricostruisce e si verifica

Nei testi le formule stanno tra `$…$` o `$$…$$`; le abbreviazioni (`\pw`, `\im`, `\ant`, `\ba`, `\meno`, `\sse`, …) sono
definite in `app.js`.
