# Sorgenti della dispensa di Algebra per Informatica

Questa cartella contiene i sorgenti LaTeX di `DispensaAlgebra.pdf`, la dispensa del corso di Algebra per Informatica
da **6 CFU** (canale 3, prof. Mattia Brescia). Segue le prime sei parti del programma ufficiale: **polinomi e grafi
non fanno parte del corso** e non sono trattati.

## La nuova dispensa
`DispensaAlgebraNuova.pdf` riscrive la dispensa da zero **a partire solo dagli appunti scritti a mano** (quelli delle
lezioni 1–11 sono nella cartella `Appunti/`, gli altri non sono nel repository). Contiene tutti gli appunti: lezioni 1–18 e
le pagine successive, che non hanno il numero della lezione. Rispetto a `DispensaAlgebra.pdf` non ha spiegazioni, esempi
ed esercizi.

- `nuova.tex` — documento principale
- `nuova/stile.tex` — aggiunte a `preamble/algebra.tex`: `\lezione{n}` (targhetta viola con la lezione da cui viene
  l'argomento), `\aggiunta` (targhetta grigia «non è negli appunti»), ambiente `nota` (le «NOTA» in blu degli appunti),
  `\imm{f}` e `\ant{f}` (immagine e antiimmagine), operatori (`\In`, `\Su`, `\Bi`, `\Map`, `\Eq`, `\Part`, `\OL`, `\OS`,
  `\Minor`, `\Maggior`, `\MCD`, …)
- `nuova/prefazione.tex` — tabella che dice in quale capitolo si trova ogni lezione, significato dei riquadri
- `nuova/1. Logica/` — capitolo 1, logica proposizionale (lezioni 1–2); capitolo 2, logica dei predicati (lezioni 2–3)
- `nuova/2. Insiemi/` — capitolo 3, insiemi (lezioni 3–4); capitolo 4, coppie ordinate e corrispondenze (lezioni 5–6);
  capitolo 5, funzioni (lezioni 5–7)
- `nuova/3. Strutture algebriche/` — capitolo 6, semigruppi, monoidi e gruppi (lezioni 8–11); capitolo 7, anelli e campi
  (lezione 11)
- `nuova/4. Relazioni/` — capitolo 8, relazioni binarie, quoziente e partizioni (lezioni 12–13); capitolo 9, insiemi
  ordinati (lezione 14)
- `nuova/5. Combinatoria/` — capitolo 10, numeri naturali e induzione (lezione 15); capitolo 11, insiemi finiti (lezioni
  15–16); capitolo 12, coefficienti binomiali (lezione 16)
- `nuova/6. Aritmetica/` — capitolo 13, divisibilità e numeri primi (lezioni 17–18); capitolo 14, classi di resto e
  strutture quoziente; capitolo 15, equazioni diofantee e congruenziali
- `nuova/7. Reticoli/` — capitolo 16, insiemi ordinati finiti; capitolo 17, reticoli; capitolo 18, algebre di Boole

```bash
lualatex -interaction=nonstopmode nuova.tex    # tre volte, per l'indice e i riferimenti
cp nuova.pdf DispensaAlgebraNuova.pdf
# il PDF e i testi sono anche dentro il sito di allenamento: se cambiano, si aggiorna così
python3 palestra/strumenti/dispensa.py && node palestra/strumenti/costruisci.mjs
```

Quando negli appunti di un teorema c'è solo l'enunciato, la dimostrazione è stata aggiunta e si apre con `\aggiunta`:
- capitolo 5: caratterizzazione delle funzioni suriettive, funzione suriettiva e sezione, funzione biettiva
- capitolo 6: sottogruppi generati
- capitolo 8: proprietà delle classi, proprietà dell'insieme quoziente, funzione come composta di una iniettiva e una
  suriettiva
- capitolo 15: quando un'equazione congruenziale ha soluzione, invertibili di Z_m (un verso)
- capitolo 16: unico minimale di un insieme finito
- capitolo 17: proprietà di ∧ e ∨
- capitolo 18: conseguenze del teorema di Stone; i due lemmi di calcolo (in un anello booleano e in un reticolo booleano)
  completano la dimostrazione dell'equivalenza, negli appunti sono dati per noti

Hanno invece la targhetta `\senzadim`, perché il programma non ne chiede la dimostrazione: infinito e insiemi naturalmente
ordinati, unicità dei naturali, criterio di distributività, teorema di Stone.

## La palestra
`palestra/PalestraAlgebra.html` è un sito di allenamento per la prova scritta, in un file solo: guide con il metodo,
83 domande e 57 esercizi con soluzione punto per punto, diagrammi di Hasse da costruire, congruenze e domande generate
a caso, simulazioni a tempo. La sezione Teoria raggruppa gli esercizi di tutte le prove in 41 tipi, ognuno collegato
agli enunciati della dispensa con le loro dimostrazioni, e spiega uno per uno quelli in programma. Ogni punto di ogni
esercizio dice quali teoremi servono, e il sito raccoglie quelli da ripassare in base agli errori. Dentro c'è anche
`DispensaAlgebraNuova.pdf` intera, con un indice che salta a ogni enunciato e dimostrazione e i salvaposto. Il formato è
quello delle prove dal 16 giugno 2026, la difficoltà è tarata su tutte le 115 prove pubblicate dal 2012. I capitoli citati
sono quelli di `DispensaAlgebraNuova.pdf`. Sorgenti, verifica delle risposte e istruzioni per aggiungere una prova sono in
`palestra/README.md`.

## Struttura
- `main.tex` — documento principale: carica la classe e il preambolo e include i capitoli
- `preamble/algebra.tex` — aggiunte alla classe: riquadri «Spiegazione», passi numerati, targhette, stili TikZ
  (diagrammi di Hasse, di Venn, a frecce, circuiti) e disegni ricorrenti
- `chapters/chapter_0.tex` — Prefazione: il programma, come leggere la dispensa, il significato dei riquadri
- **Parte I — Logica**
  - `chapters/1. Logica/chapter_1.tex` — Logica proposizionale: alfabeto, sintassi, semantica, tavole di verità,
    tautologie notevoli, XOR, NAND e NOR, completezza di NAND e NOR (generato da `strumenti/chapter_1.tpl.tex`)
  - `chapters/1. Logica/chapter_2.tex` — Logica dei predicati: termini, formule, quantificatori, variabili libere,
    negazione dei quantificatori, quantificatori ristretti
- **Parte II — Teoria degli insiemi**
  - `chapters/2. Insiemi/chapter_3.tex` — Insiemi: assiomi, Russell, operazioni, traduzione delle tautologie,
    diagrammi di Venn (generato da `strumenti/chapter_3.tpl.tex`)
  - `chapters/2. Insiemi/chapter_4.tex` — Coppie ordinate, prodotto cartesiano, corrispondenze
  - `chapters/2. Insiemi/chapter_5.tex` — Funzioni: composizione, iniettive, suriettive, biettive, immagine e
    antiimmagine, sezioni, retrazioni e inversa
- **Parte III — Strutture algebriche**
  - `chapters/3. Strutture algebriche/chapter_6.tex` — Semigruppi, monoidi e gruppi: neutri, inversi, sottostrutture
    (proprietà conservate e non), simmetrie del triangolo, cancellabili, tavole di Cayley, omomorfismi e automorfismi
  - `chapters/3. Strutture algebriche/chapter_7.tex` — Anelli e campi: regole di calcolo, automorfismi, divisori dello
    zero, domini di integrità, corpi e campi, anelli booleani
- **Parte IV — Relazioni binarie**
  - `chapters/4. Relazioni/chapter_8.tex` — Relazioni binarie e di equivalenza: proprietà, duale, congruenza modulo m,
    nucleo, classi, quoziente, teorema di omomorfismo per insiemi, partizioni
  - `chapters/4. Relazioni/chapter_9.tex` — Relazioni d'ordine: ordini larghi e stretti, minimi e minimali, buon
    ordine, applicazioni crescenti, diagrammi di Hasse, minoranti e maggioranti
- **Parte V — Numeri naturali e calcolo combinatorio**
  - `chapters/5. Combinatoria/chapter_10.tex` — Numeri naturali e induzione: equipotenza, infinito, induzione di prima
    e seconda forma, potenze e multipli
  - `chapters/5. Combinatoria/chapter_11.tex` — Insiemi finiti e calcolo combinatorio: ordine, inclusione-esclusione,
    numero di funzioni, iniettive, suriettive e biettive, funzioni caratteristiche, monoidi e anelli finiti
  - `chapters/5. Combinatoria/chapter_12.tex` — Coefficienti binomiali: somma, simmetria, formula ricorsiva,
    triangolo di Tartaglia, formula chiusa, teorema binomiale
- **Parte VI — Aritmetica**
  - `chapters/6. Aritmetica/chapter_13.tex` — Divisibilità in Z: MCD e mcm, divisione euclidea, algoritmo di Euclide,
    Bézout, primi, teorema fondamentale dell'aritmetica, sottogruppi di Z
  - `chapters/6. Aritmetica/chapter_14.tex` — Congruenze e anelli Z_m: classi di resto, congruenze nelle strutture,
    strutture quoziente, quando Z_m è un campo
  - `chapters/6. Aritmetica/chapter_15.tex` — Equazioni diofantee e congruenziali, invertibili di Z_m, periodo
- **Parte VII — Insiemi ordinati, reticoli e algebre di Boole**
  - `chapters/7. Reticoli/chapter_16.tex` — Insiemi ordinati: dualità, minimali negli insiemi finiti, Hasse e
    isomorfismi, ordine indotto da una funzione, estremo inferiore e superiore
  - `chapters/7. Reticoli/chapter_17.tex` — Reticoli: limitati e completi, dualità, parti finite, operazioni
    reticolari, equivalenza tra ordine e operazioni, trirettangolo e pentagonale, sottoreticoli, complementi,
    distributività, criterio di Birkhoff
  - `chapters/7. Reticoli/chapter_18.tex` — Algebre di Boole: reticoli booleani, algebre di Boole e anelli booleani,
    teorema di Stone e conseguenze, funzioni caratteristiche, stringhe di bit e operazioni bit a bit
- `strumenti/` — generatore delle tavole di verità: i capitoli 1 e 3 si modificano nei modelli `*.tpl.tex` e poi si
  rigenerano (vedi `strumenti/LEGGIMI.txt`)
- `Appunti/` — appunti scritti a mano (logica, insiemi, strutture algebriche)
- `unina_doc_class.cls`, `fonts/`, `sources/` — template Unina Docs (lo stesso delle altre dispense)

## Come ricompilare
Serve una distribuzione LaTeX con **LuaLaTeX** (con `tikz-cd`, `needspace` e la libreria TikZ `circuits.logic.US`).

```bash
# solo se si è modificato un modello in strumenti/
python3 strumenti/tavole.py strumenti/chapter_1.tpl.tex "chapters/1. Logica/chapter_1.tex"
python3 strumenti/tavole.py strumenti/chapter_3.tpl.tex "chapters/2. Insiemi/chapter_3.tex"

lualatex -interaction=nonstopmode main.tex    # tre volte, per l'indice e i riferimenti
cp main.pdf DispensaAlgebra.pdf
```

## Convenzioni usate
- **Ordine topologico**: ogni risultato compare dopo tutto ciò da cui dipende; nelle dimostrazioni non ci sono
  riferimenti in avanti (solo nelle osservazioni e negli esempi)
- `\dfn[etichetta]{Titolo}{...}` definizione (rosso, etichetta `def:`) · `\ass[...]{...}{...}` assioma (viola)
- ambienti `Teorema`, `Proposizione`, `Lemma`, `Corollario` con `{Titolo}{etichetta}` (etichette `teo:`, `prop:`,
  `lem:`, `cor:`), sempre dentro `concetto` (che non si spezza tra due pagine) e con il riquadro `prerequisiti`,
  dove `\dip{Tipo}{etichetta}` elenca ciò che serve sapere
- ambiente `dimostrazione`, con un riquadro `caso{Titolo}` per ogni direzione, caso o punto
- ambiente `spiegazione` (verde, con la lampadina): **dopo ogni dimostrazione**, la stessa idea con un diagramma o
  un esempio passo per passo; dentro si usa `passi` per l'elenco con i cerchietti numerati
- targhette: `\senzadim` per i risultati che il programma dà «senza dimostrazione», `\facoltativa` per le
  dimostrazioni in più non richieste
- `esempio{Titolo}` numerato per capitolo · `\info{Titolo}{...}` nota · `\warning{Titolo}{...}` attenzione
- `\Needspace{...}` o `\newpage` prima di una sezione quando il titolo resterebbe da solo in fondo alla pagina
- disegni ricorrenti (in `preamble/algebra.tex`):
  - diagrammi di Hasse: stili `hasse`, `hv`, `hv evid` (arancione, i dati), `hv evid2` (verde, i risultati),
    `hv evid3` (rosso), `hv grigio`, `hlato`, `hlato evid`
  - `\cubotre[...]` (le parti di {1, 2, 3}), `\trirettangolo[...]` e `\pentagonale[...]`, con gli stili dei singoli
    nodi modificabili (ad esempio `\cubotre[k1/.style=hv evid]`)
  - grafi di relazioni: `rv`, `rfreccia`, cappi con `to[rcappio]`; classi colorate con `\blocco{classeA}{...}`
  - diagrammi a frecce delle funzioni: `\diagfreccie[opzioni]{dominio}{elementi}{codominio}{elementi}{frecce i/j}`
  - diagrammi di Venn: `\vennUno`, `\vennDue`, `\vennA`, `\vennB`, `\vennC`, con `\vennduecerchi` e `\venntrecerchi`
  - interruttori (`interr`, `filo`) e porte logiche (`circuit logic US`) nel capitolo 1
