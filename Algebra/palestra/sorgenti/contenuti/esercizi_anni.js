/* Esercizi dalle prove degli anni precedenti (stessa struttura di esercizi_nuovi.js), scelti per argomento e difficoltà. */
(() => {
  const r = String.raw;
  const E = o => ESE.push(o);

  // ==================== ORDINI E RETICOLI ====================
  E({
    id: "or3", sez: "or", src: "26-02-11", n: 3, tit: "La massima cifra", liv: 2, min: 40,
    testo: r`<p>Per ogni $n\in\N$ sia $m(n)$ la massima cifra che appare nella consueta rappresentazione di $n$ in base $10$. Definiamo in $\N$ la relazione d'ordine $\sigma$ ponendo: per ogni $a,b\in\N$, $a\,\sigma\,b\sse({a=b}\lor m(a)$ è un divisore proprio di $m(b))$. In $(\N,\sigma)$ determinare:</p>`,
    punti: [
      r`gli eventuali minimo, massimo, elementi minimali, elementi massimali;`,
      r`(dopo aver dato le definizioni di minorante e di estremo inferiore di una parte in un insieme ordinato) gli eventuali minoranti ed estremo inferiore di $X:=\{16,208\}$;`,
      r`se possibile, sottoinsiemi totalmente ordinati di cardinalità $4$, $5$, $6$.`,
      r`Dopo aver dato la definizione di reticolo, stabilire se $(\N,\sigma)$ è o non è un reticolo.`,
      r`Posto $L=\{0,11,21,23,33,43,53\}$, disegnare il diagramma di Hasse di $(L,\sigma)$, stabilire se $(L,\sigma)$ è un reticolo e, in caso di risposta affermativa, se è distributivo, se è complementato e trovare in esso tutti i complementi di $23$ e di $43$.`],
    hasse: { el: [0, 11, 21, 23, 33, 43, 53], le: (a, b) => a === b || DP(Math.max(...cifre(a)), Math.max(...cifre(b))) },
    aiuti: [
      r`Le cifre da $1$ a $9$ sono tutte divisori propri di $0$: chi ha massima cifra $0$?`,
      r`I minoranti di $X$ dipendono solo da $m$: servono i divisori propri comuni a $6$ e a $8$.`,
      r`In una catena le massime cifre formano una catena di divisori propri: qual è la più lunga tra $1,2,\dots,9,0$?`,
      r`Accanto a ogni elemento di $L$ scrivi $m$: $0,1,2,3,3,4,5$. Poi disegna la divisibilità, con $23$ e $33$ separati.`],
    sol: [
      { r: r`Massimo $0$ (unico massimale); minimali i numeri con massima cifra $1$; nessun minimo.`, h: r`<p>$m(0)=0$ e nessun altro naturale ha massima cifra $0$. Ogni $d\in\{1,\dots,9\}$ è un divisore proprio di $0$, quindi $a\,\sigma\,0$ per ogni $a$: $0$ è il massimo e l'unico massimale.</p><p>Se $m(a)=1$, $1$ non ha divisori propri in $\N$ e $a$ è minimale. Se $m(a)\ne1$, $1$ è un divisore proprio di $m(a)$ e $1\,\sigma\,a$: $a$ non è minimale. I minimali sono quindi $1,10,11,100,\dots$ (cifre solo $0$ e $1$, numero diverso da $0$): sono più di uno, quindi non c'è minimo.</p>` },
      { r: r`Minoranti: i numeri con massima cifra $1$ o $2$; nessun estremo inferiore.`, h: r`<p>$c$ è un <b>minorante</b> di $X$ se $c\,\sigma\,x$ per ogni $x\in X$; $\inf X$ è il massimo dell'insieme dei minoranti, se esiste.</p><p>$m(16)=6$ e $m(208)=8$ non si dividono, quindi $16$ e $208$ non sono confrontabili. Un minorante $c$ ha $m(c)$ divisore proprio sia di $6$ sia di $8$: $m(c)\in\{1,2\}$. Tra questi, quelli con massima cifra $2$ sono massimali e sono infiniti ($2,12,20,\dots$), a due a due non confrontabili: non c'è un massimo, quindi non c'è $\inf X$.</p>` },
      { r: r`$\{1,2,4,8\}$; $\{1,2,4,8,0\}$; di cardinalità $6$ non ce ne sono.`, h: r`<p>In una catena due elementi diversi hanno massime cifre diverse, l'una divisore proprio dell'altra. Le cifre formano quindi una catena per la divisibilità, e la più lunga è $1,2,4,8,0$, con $5$ elementi ($1,2,6,0$ e $1,3,9,0$ sono più corte). Con $6$ elementi è impossibile.</p>` },
      { r: r`Non è un reticolo.`, h: r`<p>Un insieme ordinato è un <b>reticolo</b> se ogni coppia di elementi ha estremo inferiore ed estremo superiore. Per il punto (ii) la coppia $\{16,208\}$ non ha estremo inferiore.</p>` },
      { r: r`Coperture: $11$–$21$, $11$–$23$, $11$–$33$, $11$–$53$, $21$–$43$, e $43$, $23$, $33$, $53$ sotto $0$. Reticolo non distributivo, complementato. Complementi di $23$: $21,33,43,53$; di $43$: $23,33,53$.`, h: r`<p>Le massime cifre di $11,21,23,33,43,53,0$ sono $1,2,3,3,4,5,0$. L'unica catena lunga è $11,21,43,0$; $23$ e $33$ hanno la stessa massima cifra e non sono confrontabili.</p><p><b>Reticolo</b>: minimo $11$, massimo $0$, e ogni coppia non confrontabile ha inf $11$ e sup $0$.</p><p><b>Complementi</b>: allora due elementi non confrontabili sono sempre l'uno complemento dell'altro. $23$ ha per complementi $21,33,43,53$; $43$ ha $23,33,53$. Tutti ne hanno almeno uno: è complementato. Poiché $23$ ne ha più di uno, <b>non è distributivo</b> (si vede anche dal sottoreticolo trirettangolo $\{11,23,33,53,0\}$).</p>`, fig: 1 }],
    err: [r`Dimenticare che ogni numero divide $0$: è proprio $0$ il massimo.`, r`Mettere $23$ e $33$ in relazione perché hanno la stessa massima cifra: serve un divisore <b>proprio</b>.`],
    cap: [9, 13, 16, 17]
  });

  E({
    id: "or4", sez: "or", src: "25-06-19", n: 4, tit: "La somma delle cifre", liv: 2, min: 45,
    testo: r`<p>Per ogni $a\in\N$, sia $s_a$ la somma delle cifre di $a$ nella sua rappresentazione in base $10$. Sia $\tau$ la relazione d'ordine definita in $\N$ ponendo, per ogni $a,b\in\N$, $a\,\tau\,b\sse({a=b}\lor s_a$ è un divisore proprio di $s_b)$.</p>`,
    punti: [
      r`Determinare in $(\N,\tau)$ eventuali minimo, massimo, elementi minimali, elementi massimali.`,
      r`Sempre in $(\N,\tau)$, determinare l'insieme dei minoranti di $\{21,22\}$; stabilire se esiste $\inf\{21,22\}$.`,
      r`$(\N,\tau)$ non è un reticolo; perché?`,
      r`Sia $M=\{13,15,22,31,66,5106,10001,24288\}$. Disegnare un diagramma di Hasse di $(M,\tau)$.`,
      r`Individuare in $(M,\tau)$ una catena massimale (cioè un elemento massimale in $(C,\subseteq)$ dove $C$ è l'insieme delle parti $X$ di $M$ tali che $(X,\tau)$ sia totalmente ordinato).`,
      r`Stabilire se $(M,\tau)$ è o meno un reticolo e, nel caso, se è distributivo e se è complementato.`,
      r`Determinare $a\in M$ tale che $(M\meno\{a\},\tau)$ sia un reticolo. Questo reticolo è distributivo? È complementato?`],
    hasse: { el: [13, 15, 22, 31, 66, 5106, 10001, 24288], le: (a, b) => a === b || DP(cifre(a).reduce((s, c) => s + c, 0), cifre(b).reduce((s, c) => s + c, 0)) },
    aiuti: [
      r`Quali numeri hanno somma delle cifre $1$? E somma $0$?`,
      r`Scrivi la somma delle cifre degli elementi di $M$: $4,6,4,4,12,12,2,24$.`,
      r`Due elementi con la stessa somma non sono confrontabili: nel diagramma stanno affiancati, con gli stessi collegamenti.`,
      r`Per il punto (vii) guarda i due elementi con somma $12$: che problema creano?`],
    sol: [
      { r: r`Massimo $0$ (unico massimale); minimali le potenze di $10$; nessun minimo.`, h: r`<p>$s_a=0$ solo per $a=0$, e ogni $d\ge1$ è un divisore proprio di $0$: $0$ è il massimo, quindi l'unico massimale. $s_a=1$ se e solo se $a=10^k$ con $k\in\N$: questi sono minimali perché $1$ non ha divisori propri in $\N$, e se $s_a\ne1$ allora $1\,\tau\,a$. I minimali sono infiniti, quindi il minimo non c'è.</p>` },
      { r: r`$\{10^k\mid k\in\N\}$; non esiste $\inf\{21,22\}$.`, h: r`<p>$s_{21}=3$ e $s_{22}=4$: non sono confrontabili e l'unico divisore proprio comune è $1$. I minoranti sono le potenze di $10$, a due a due non confrontabili: non c'è un massimo.</p>` },
      { r: r`Perché la coppia $\{21,22\}$ non ha estremo inferiore.`, h: r`<p>In un reticolo ogni coppia ha estremo inferiore ed estremo superiore: per il punto (ii) $\{21,22\}$ non ha estremo inferiore.</p>` },
      { r: r`$10001$ sotto $13,22,31,15$; ciascuno di questi sotto $66$ e $5106$; $66$ e $5106$ sotto $24288$.`, h: r`<p>Somme delle cifre: $10001\to2$; $13,22,31\to4$; $15\to6$; $66,5106\to12$; $24288\to24$. $4$ e $6$ non si dividono; $2\mid4,6$; $4\mid12$ e $6\mid12$; $12\mid24$.</p>`, fig: 1 },
      { r: r`$\{10001,13,66,24288\}$`, h: r`<p>Le somme sono $2,4,12,24$, ognuna divisore proprio della successiva. Non si può aggiungere nessun altro elemento di $M$: ogni altro ha la stessa somma di uno di questi (e non è confrontabile con lui) oppure ha somma $6$, non confrontabile con $4$.</p>` },
      { r: r`Non è un reticolo.`, h: r`<p>$\{13,22\}$ ha per maggioranti $66$, $5106$, $24288$, e tra questi $66$ e $5106$ sono minimali e non confrontabili: non c'è estremo superiore.</p>` },
      { r: r`$a=66$ (oppure $a=5106$): reticolo non distributivo e non complementato.`, h: r`<p>Tolto $66$, resta $10001$ sotto $13,22,31,15$, tutti sotto $5106$, che sta sotto $24288$. Le coppie non confrontabili sono quelle tra $13,22,31,15$: hanno inf $10001$ e sup $5106$. È un reticolo.</p><p><b>Non distributivo</b>: $\{10001,13,22,31,5106\}$ è un sottoreticolo trirettangolo. <b>Non complementato</b>: $5106$ è confrontabile con tutti; ha inf $10001$ solo con $10001$, ma $\sup\{5106,10001\}=5106\ne24288$.</p>` }],
    err: [r`Scrivere che $(M,\tau)$ è un reticolo perché ha minimo e massimo: non basta.`, r`Fare un solo nodo per $13,22,31$: sono tre elementi diversi.`],
    cap: [9, 13, 16, 17]
  });

  E({
    id: "or5", sez: "or", src: "25-07-16", n: 3, tit: "Un ordine sulle coppie", liv: 3, min: 45,
    testo: r`<p>Sia $\theta$ la relazione binaria definita in $S:=\N\times\N$ da: $\forall a,b,c,d\in\N$, $$(a,b)\,\theta\,(c,d)\sse(a\le c\land b\ge d).$$</p>`,
    punti: [
      r`Verificare che $\theta$ è d'ordine; determinarne eventuali elementi minimali, massimali, minimo, massimo;`,
      r`descrivere gli insiemi dei minoranti e dei maggioranti di $H:=\{8,11\}\times\{2n+1\mid n\in\N\}$ in $(S,\theta)$;`,
      r`stabilire se $(S,\theta)$ è un reticolo.`,
      r`Dare la definizione di sottoreticolo ed enunciare il criterio di distributività di Birkhoff.`,
      r`Posto $T=\{(0,9),(1,7),(1,8),(2,7),(2,9),(4,6),(5,5),(5,8)\}$, disegnare un diagramma di Hasse di $(T,\theta)$, stabilire se $(T,\theta)$ è un reticolo e, nel caso, se è distributivo e se è complementato.`,
      r`Se $(S,\theta)$ è un reticolo, stabilire se $(T,\theta)$ ne è un sottoreticolo.`],
    hasse: { el: [[0, 9], [1, 7], [1, 8], [2, 7], [2, 9], [4, 6], [5, 5], [5, 8]], le: (p, q) => p[0] <= q[0] && p[1] >= q[1], et: p => `(${p[0]},${p[1]})` },
    aiuti: [
      r`Nella prima coordinata l'ordine è quello usuale, nella seconda è rovesciato: «salire» vuol dire aumentare la prima o diminuire la seconda.`,
      r`Per i minoranti di $H$ la seconda coordinata dovrebbe essere $\ge$ di tutti i dispari.`,
      r`Il sup di due coppie si fa coordinata per coordinata: massimo della prima e … della seconda.`,
      r`In $T$ cerca due elementi con due maggioranti minimali: guarda chi sta sopra $(1,8)$ e $(2,9)$.`],
    sol: [
      { r: r`È d'ordine; nessun minimale, nessun massimale, quindi né minimo né massimo.`, h: r`<p><b>Riflessiva</b>: $a\le a$ e $b\ge b$. <b>Antisimmetrica</b>: $a\le c\le a$ e $b\ge d\ge b$ danno $(a,b)=(c,d)$. <b>Transitiva</b>: $a\le c\le e$ e $b\ge d\ge f$.</p><p>$(a,b+1)\,\theta\,(a,b)$: nessun elemento è minimale. $(a,b)\,\theta\,(a+1,b)$: nessuno è massimale. Quindi non ci sono nemmeno minimo e massimo.</p>` },
      { r: r`Minoranti: $\varnothing$. Maggioranti: $\{(x,y)\mid x\ge11\land y\in\{0,1\}\}$.`, h: r`<p>$(x,y)$ è un minorante se $x\le8$ e $y\ge2n+1$ per ogni $n$: impossibile. È un maggiorante se $x\ge8$, $x\ge11$ e $y\le2n+1$ per ogni $n$, cioè $x\ge11$ e $y\le1$. (Il più piccolo dei maggioranti è $(11,1)$, che è $\sup H$.)</p>` },
      { r: r`Sì.`, h: r`<p>Per ogni coppia di elementi: $\inf\{(a,b),(c,d)\}=(\min\{a,c\},\max\{b,d\})$ e $\sup\{(a,b),(c,d)\}=(\max\{a,c\},\min\{b,d\})$. Infatti $(x,y)$ è un minorante di tutti e due se e solo se $x\le\min\{a,c\}$ e $y\ge\max\{b,d\}$, cioè se e solo se $(x,y)\,\theta\,(\min\{a,c\},\max\{b,d\})$; per il sup si ragiona allo stesso modo.</p>` },
      { r: r`Sottoreticolo: parte chiusa per $\land$ e $\lor$. Birkhoff: distributivo se e solo se nessun sottoreticolo è trirettangolo o pentagonale.`, h: r`<p>$T\subseteq S$ è un <b>sottoreticolo</b> del reticolo $(S,\theta)$ se per ogni $x,y\in T$ anche $x\land y$ e $x\lor y$, calcolati in $S$, stanno in $T$.</p><p><b>Criterio</b>: un reticolo è distributivo se e solo se non ha sottoreticoli isomorfi al reticolo trirettangolo o al reticolo pentagonale.</p>` },
      { r: r`Coperture: $(0,9)$–$(1,8)$, $(0,9)$–$(2,9)$, $(1,8)$–$(1,7)$, $(1,8)$–$(5,8)$, $(2,9)$–$(2,7)$, $(2,9)$–$(5,8)$, $(1,7)$–$(2,7)$, $(2,7)$–$(4,6)$, $(4,6)$–$(5,5)$, $(5,8)$–$(5,5)$. Non è un reticolo.`, h: r`<p>$\{(1,8),(2,9)\}$ ha per maggioranti in $T$ le coppie con prima coordinata $\ge2$ e seconda $\le8$: $(2,7)$, $(4,6)$, $(5,8)$, $(5,5)$. Tra queste $(2,7)$ e $(5,8)$ sono minimali e non confrontabili ($2\le5$ ma $7\not\ge8$): non c'è estremo superiore. Non essendo un reticolo, le altre domande non si pongono.</p>`, fig: 1 },
      { r: r`No.`, h: r`<p>In $S$ si ha $(1,8)\lor(2,9)=(2,8)\notin T$. (E un sottoreticolo sarebbe un reticolo, mentre $T$ non lo è.)</p>` }],
    err: [r`Usare $\le$ su tutte e due le coordinate: nella seconda il verso è rovesciato.`, r`Confondere «$T$ è un reticolo» con «$T$ è un sottoreticolo di $S$»: per il secondo inf e sup si calcolano in $S$.`],
    cap: [9, 16, 17]
  });

  E({
    id: "or6", sez: "or", src: "24-01-15", n: 6, tit: "Minimo più massimo", liv: 3, min: 50,
    testo: r`<p>Siano $F$ l'insieme delle parti finite non vuote di $\N$ e $f$ l'applicazione $x\in F\mapsto\min x+\max x\in\N$.</p>`,
    punti: [
      r`Spiegare perché $f$ è ben definita come applicazione;`,
      r`determinare $\ant{f}(\{2\})$ e $|\ant{f}(\{2\})|$;`,
      r`$f$ è iniettiva, suriettiva, biettiva?`,
      r`Detto $\sigma$ il nucleo di equivalenza di $f$, determinare $[\{2\}]_\sigma$.`,
      r`Sia ora $\tau$ la relazione d'ordine in $F$ definita da: $\forall x,y\in F$ $\big(x\,\tau\,y\sse(x=y\lor f(x)$ è un divisore proprio di $f(y))\big)$. Determinare in $(F,\tau)$ eventuali elementi minimali, massimali, minimo, massimo. $(F,\tau)$ è un reticolo?`,
      r`Posto $M=\{\{1\},\{2\},\{2,3,4\},\{1,3,5,7\},\{5,6,7\},\{9\},\{10,11,15,60,62\}\}$, disegnare un diagramma di Hasse di $(M,\tau)$, verificare se questo è un reticolo e, nel caso, se è distributivo, complementato, booleano.`,
      r`Determinare in $(M,\tau)$ una catena massimale $C$ ed un sottoreticolo booleano massimale $B$.`],
    hasse: { el: [2, 4, 6, 8, 12, 18, 72], le: (a, b) => a === b || DP(a, b), et: v => ({ 2: "{1}", 4: "{2}", 6: "{2,3,4}", 8: "{1,3,5,7}", 12: "{5,6,7}", 18: "{9}", 72: "{10,…,62}" })[v] },
    aiuti: [
      r`Se $\min x+\max x=2$, le possibilità per (min, max) sono $(1,1)$ e $(0,2)$. Per $4$ sono $(2,2)$, $(1,3)$, $(0,4)$.`,
      r`Fissati minimo e massimo diversi, gli elementi in mezzo sono liberi.`,
      r`Quante parti hanno $f(x)=1$? E $f(x)=0$?`,
      r`Per $M$ scrivi accanto a ogni insieme il valore di $f$: $2,4,6,8,12,18,72$. Il diagramma è quello della divisibilità.`],
    sol: [
      { r: r`Ogni parte finita non vuota di $\N$ ha un solo minimo e un solo massimo, e la loro somma è in $\N$.`, h: r`<p>$(\N,\le)$ è totalmente ordinato, quindi una sua parte finita non vuota ha minimo e massimo, unici. Dunque a ogni $x\in F$ corrisponde uno e un solo naturale.</p>` },
      { r: r`$\{\{1\},\{0,2\},\{0,1,2\}\}$, con $3$ elementi.`, h: r`<p>$\min x+\max x=2$ con $\min x\le\max x$: $(1,1)$ dà $\{1\}$; $(0,2)$ dà $\{0,2\}$ e $\{0,1,2\}$.</p>` },
      { r: r`Suriettiva, non iniettiva, non biettiva.`, h: r`<p>$f(\{1\})=2=f(\{0,2\})$: non è iniettiva. $f(\{0\})=0$ e, per $n>0$, $f(\{0,n\})=n$: è suriettiva.</p>` },
      { r: r`$\{2\}$; $\{1,3\}$, $\{1,2,3\}$; $\{0,4\}\cup y$ con $y\subseteq\{1,2,3\}$: $11$ elementi.`, h: r`<p>$f(\{2\})=4$. Le coppie (min, max) con somma $4$ sono $(2,2)$, con un insieme; $(1,3)$, con $2$ insiemi; $(0,4)$, con $2^3=8$ insiemi. In tutto $1+2+8=11$: $\{2\}$, $\{1,3\}$, $\{1,2,3\}$, $\{0,4\}$, $\{0,1,4\}$, $\{0,2,4\}$, $\{0,3,4\}$, $\{0,1,2,4\}$, $\{0,1,3,4\}$, $\{0,2,3,4\}$, $\{0,1,2,3,4\}$.</p>` },
      { r: r`Minimo $\{0,1\}$ (unico minimale), massimo $\{0\}$ (unico massimale); non è un reticolo.`, h: r`<p>$f(x)=1$ solo per $x=\{0,1\}$, e $1$ è un divisore proprio di ogni naturale diverso da $1$: $\{0,1\}$ è il minimo. $f(x)=0$ solo per $x=\{0\}$, e ogni naturale non nullo è un divisore proprio di $0$: $\{0\}$ è il massimo.</p><p>Non è un reticolo: $\{1\}$ e $\{0,2\}$ hanno $f=2$, quindi non sono confrontabili; i loro maggioranti sono gli $x$ con $f(x)$ multiplo di $2$ diverso da $2$, e tra questi $\{2\}$ e $\{1,3\}$, con $f=4$, sono minimali e non confrontabili. Manca l'estremo superiore.</p>` },
      { r: r`Con i valori di $f$: $2$–$4$, $2$–$6$, $4$–$8$, $4$–$12$, $6$–$12$, $6$–$18$, e $8,12,18$ sotto $72$. Reticolo non distributivo, non complementato, non booleano.`, h: r`<p>I valori di $f$ sono, nell'ordine, $2,4,6,8,12,18,72$, tutti diversi: $(M,\tau)$ è isomorfo a quei numeri ordinati per divisibilità.</p><p><b>Reticolo</b>: le coppie non confrontabili sono $\{4,6\}$ (inf $2$, sup $12$), $\{8,12\}$ (inf $4$), $\{12,18\}$ (inf $6$), $\{4,18\}$, $\{6,8\}$, $\{8,18\}$ (inf $2$), tutte con sup $72$ tranne la prima.</p><p><b>Non distributivo</b>: $8$ ha due complementi, $6$ e $18$. <b>Non complementato</b>: $12$, cioè $\{5,6,7\}$, ha inf $2$ solo con $2$, ma $\sup\{12,2\}=12$. Quindi non è booleano.</p>`, fig: 1 },
      { r: r`$C=\{\{1\},\{2\},\{1,3,5,7\},\{10,11,15,60,62\}\}$; $B=\{\{1\},\{2\},\{2,3,4\},\{5,6,7\}\}$.`, h: r`<p>$C$ ha valori $2,4,8,72$: è una catena e non si può inserire nessun altro elemento. $B$ ha valori $2,4,6,12$: è chiuso per inf e sup ($\inf\{4,6\}=2$, $\sup\{4,6\}=12$) ed è booleano con $4$ elementi. È massimale perché un sottoreticolo booleano più grande avrebbe almeno $8$ elementi, e $|M|=7$.</p>` }],
    err: [r`Scrivere $[\{2\}]_\sigma$ con solo $\{2\}$, $\{1,3\}$, $\{0,4\}$: in mezzo a minimo e massimo si può mettere quello che si vuole.`, r`Dire che $\{0\}$ è il minimo perché $f$ vale $0$: per la divisibilità $0$ sta in cima.`],
    cap: [5, 8, 9, 16, 17, 18]
  });

  E({
    id: "or7", sez: "or", src: "23-11-06", n: 4, tit: "Sette parti di ℕ", liv: 3, min: 35,
    testo: r`<p>Sia $S=\{a,b,c,d,e,f,g\}$, dove $a=\varnothing$, $b=\{1\}$, $c=\{2,3\}$, $d=\{4\}$, $e=\N\meno2\N$, $f=\{2^n\mid n\in\N\}$ e $g=\N$.</p>`,
    punti: [
      r`Disegnare il diagramma di Hasse di $(S,\subseteq)$.`,
      r`$(S,\subseteq)$ è un reticolo? Nel caso lo sia, è distributivo, complementato, booleano?`,
      r`$(S,\subseteq)$ è un sottoreticolo di $(\pw(\N),\subseteq)$?`,
      r`Determinare, se esiste, un $h\in\pw(\N)$ tale che $(S\cup\{h\},\subseteq)$ sia un reticolo booleano.`],
    hasse: { el: ["a", "b", "c", "d", "e", "f", "g"], le: (x, y) => { const U = [...Array(33).keys()], I = { a: [], b: [1], c: [2, 3], d: [4], e: U.filter(n => n % 2), f: [1, 2, 4, 8, 16, 32], g: U }; return I[x].every(t => I[y].includes(t)); } },
    aiuti: [
      r`$1=2^0$: $b$ è contenuto sia in $e$ sia in $f$.`,
      r`$2\in f$ ma $3\notin f$; $3\in e$ ma $2\notin e$: chi contiene $c$?`,
      r`Per il sottoreticolo calcola $b\cup d$ in $\pw(\N)$.`,
      r`Un reticolo booleano con $8$ elementi è il «cubo»: ogni elemento centrale è confrontabile con quanti altri elementi centrali?`],
    sol: [
      { r: r`$a$ sotto $b,c,d$; $b$ sotto $e$ e $f$; $d$ sotto $f$; $c,e,f$ sotto $g$.`, h: r`<p>$1$ è dispari ed è $2^0$, quindi $b\subseteq e$ e $b\subseteq f$. $4=2^2$ è pari: $d\subseteq f$ ma $d\not\subseteq e$. $c=\{2,3\}$ non è contenuto in $e$ (c'è $2$) né in $f$ (c'è $3$): sta solo sotto $g$. $e$ e $f$ non sono contenuti l'uno nell'altro.</p>`, fig: 1 },
      { r: r`Reticolo complementato, non distributivo, non booleano.`, h: r`<p><b>Reticolo</b>: $\inf\{e,f\}=b$, $\sup\{b,d\}=f$; tutte le altre coppie non confrontabili hanno inf $a$ e sup $g$.</p><p><b>Complementato</b>: $c$ è un complemento di $b,d,e,f$; quindi anche $c$ ne ha.</p><p><b>Non distributivo</b>: $c$ ha più di un complemento; oppure $\{a,b,f,c,g\}$ è un sottoreticolo pentagonale ($b\subset f$). Quindi non è booleano (del resto ha $7$ elementi, che non è una potenza di $2$).</p>` },
      { r: r`No.`, h: r`<p>In $\pw(\N)$ il sup di $b$ e $d$ è $b\cup d=\{1,4\}\notin S$: $S$ non è chiuso rispetto a $\cup$. (In $S$ il sup di $b$ e $d$ è $f$, diverso.)</p>` },
      { r: r`Non esiste.`, h: r`<p>Se $h\in S$ gli elementi restano $7$, che non è una potenza di $2$. Se $h\notin S$, $S\cup\{h\}$ ha $8$ elementi e dovrebbe essere isomorfo a $\pw(\{1,2,3\})$. Lì il minimo e il massimo sono $\varnothing$ e l'insieme intero, qui $a=\varnothing$ e $g=\N$ comunque si scelga $h$; gli altri sei elementi sono tre atomi e tre coatomi, e ognuno di loro è confrontabile con esattamente due degli altri cinque. Ma $c$ non è confrontabile con nessuno tra $b,d,e,f$: l'unico altro elemento centrale con cui potrebbe esserlo è $h$, quindi al più uno. Dunque $h$ non esiste.</p>` }],
    err: [r`Dimenticare che $1$ è una potenza di $2$.`, r`Dire «è un sottoreticolo perché è un reticolo ordinato per inclusione»: contano le operazioni $\cup$ e $\cap$ di $\pw(\N)$.`],
    cap: [3, 9, 17, 18]
  });

  E({
    id: "or8", sez: "or", src: "26-01-15", n: 3, tit: "Somma dei primi 2, 5 e 11", liv: 2, min: 35,
    testo: r`<p>Sia $P=\{2,5,11\}$. Per ogni $n\in\N^*=\N\meno\{0\}$, sia $g(n)=\sum_{p\in P}p\,v_p(n)$, dove $v_p(n)$ è l'esponente di $p$ nella decomposizione in fattori primi di $n$. Definiamo in $\N^*$ la relazione $\preceq$ ponendo, per ogni $a,b\in\N^*$, $a\preceq b$ se e solo se $g(a)\mid g(b)$.</p>`,
    punti: [
      r`Stabilire se $\preceq$ è o non è una relazione d'ordine e se è una relazione d'ordine totale. (Suggerimento: $g(2^5)=g(5^2)$?)`,
      r`Sia $X=\{1,2,10,25,121\}$. $X$ con la relazione indotta da $\preceq$ è un insieme ordinato? Se sì, disegnare il diagramma di Hasse relativo a $(X,\preceq)$ e determinarne gli elementi minimali e massimali.`,
      r`Stabilire se $(X,\preceq)$ è un reticolo; se lo è, determinare in esso gli estremi inferiore e superiore di $\{10,25\}$. $(X,\preceq)$ è un reticolo distributivo? Complementato?`],
    hasse: { el: [1, 2, 10, 25, 121], le: (a, b) => { const g = n => { let s = 0; for (const p of [2, 5, 11]) while (n % p === 0) { s += p; n /= p; } return s; }, x = g(a), y = g(b); return y === 0 || (x !== 0 && y % x === 0); } },
    aiuti: [
      r`Calcola $g(32)$ e $g(25)$: che cosa ne deduci sull'antisimmetria?`,
      r`Una relazione può non essere d'ordine in $\N^*$ ma esserlo su una parte: basta che $g$ sia iniettiva su $X$.`,
      r`$g(1)=0$, e tutti i naturali dividono $0$.`],
    sol: [
      { r: r`Non è una relazione d'ordine, quindi nemmeno d'ordine totale.`, h: r`<p>$g(2^5)=2\cdot5=10$ e $g(5^2)=5\cdot2=10$: $32\preceq25$ e $25\preceq32$, ma $32\ne25$. Non è antisimmetrica.</p>` },
      { r: r`Sì. Coperture: $2$–$25$, $2$–$121$, $10$–$1$, $25$–$1$, $121$–$1$. Minimali $2$ e $10$; massimale $1$, che è il massimo.`, h: r`<p>I valori di $g$ su $1,2,10,25,121$ sono $0,2,7,10,22$. Sono tutti diversi, quindi su $X$ la relazione è anche antisimmetrica: $(X,\preceq)$ è isomorfo a $\{0,2,7,10,22\}$ ordinato per divisibilità.</p><p>$2$ divide $10$ e $22$; $7$ divide solo $0$; $10$ e $22$ non si dividono; tutti dividono $0$.</p>`, fig: 1 },
      { r: r`Non è un reticolo; le altre domande non si pongono.`, h: r`<p>I minimali $2$ e $10$ (valori $2$ e $7$) non hanno minoranti comuni in $X$, quindi $\{2,10\}$ non ha estremo inferiore. Anche $\{10,25\}$ non ha minoranti comuni, mentre ha estremo superiore $1$. «Distributivo» e «complementato» sono definiti solo per i reticoli.</p>` }],
    err: [r`Rispondere «è d'ordine perché la divisibilità lo è»: si confrontano i valori di $g$, e $g$ non è iniettiva.`, r`Mettere $1$ in basso: $g(1)=0$, che per la divisibilità è il massimo.`],
    cap: [9, 13, 16, 17]
  });

  E({
    id: "or9", sez: "or", src: "26-03-05", n: 3, tit: "Divisibilità e congruenza insieme", liv: 2, min: 30,
    testo: r`<p>In $S=\Z\meno3\Z$, l'insieme dei numeri interi non multipli di $3$, sia $\rho$ la relazione d'ordine definita da: $\forall u,v\in S\,\big(u\,\rho\,v\sse(u\mid v\land u\equiv_3v)\big)$. In $(S,\rho)$:</p>`,
    punti: [
      r`determinare gli elementi minimali, massimali, minimo, massimo. $(S,\rho)$ è un reticolo?`,
      r`Trovare (ove esistano) gli estremi inferiore e superiore di $[1]_3$.`,
      r`Sia $D$ l'insieme dei numeri naturali divisori di $20$. Disegnare il diagramma di Hasse del sottoinsieme ordinato $(D,\rho)$, determinandone gli elementi minimali, massimali, minimo, massimo. $(D,\rho)$ è un reticolo?`,
      r`La relazione binaria $\sigma$ definita in $S$ da $\forall u,v\in S\,\big(u\,\sigma\,v\sse(u\mid v\land u\equiv_2v)\big)$ è d'ordine?`],
    hasse: { el: [1, 2, 4, 5, 10, 20], le: (a, b) => b % a === 0 && (b - a) % 3 === 0 },
    aiuti: [
      r`Ogni elemento di $S$ è congruo a $1$ o a $-1$ modulo $3$: chi sta sotto a tutti quelli della stessa classe?`,
      r`Per mostrare che non ci sono massimali cerca, dato $v$, un multiplo di $v$ congruo a $v$ modulo $3$: per quale numero lo moltiplichi?`,
      r`I divisori di $20$ sono $1,2,4,5,10,20$, con resti modulo $3$: $1,2,1,2,1,2$.`,
      r`Per (iv) prova con $1$ e $-1$.`],
    sol: [
      { r: r`Minimali $1$ e $-1$; nessun massimale; né minimo né massimo; non è un reticolo.`, h: r`<p>Se $v\equiv_31$, allora $1\mid v$ e $1\equiv_3v$, quindi $1\,\rho\,v$. Se $v\equiv_3-1$, allora $-1\,\rho\,v$. I soli minimali possibili sono quindi $1$ e $-1$, e lo sono: i loro divisori sono $\pm1$, e $1\not\equiv_3-1$. Due minimali: nessun minimo.</p><p>$v\,\rho\,4v$, perché $v\mid4v$ e $4v\equiv_3v$, e $4v\ne v$: nessun massimale, quindi nessun massimo.</p><p>Non è un reticolo: $\{1,-1\}$ non ha minoranti.</p>` },
      { r: r`$\inf[1]_3=1$; $\sup[1]_3$ non esiste.`, h: r`<p>$1\in[1]_3$ e $1\,\rho\,v$ per ogni $v\in[1]_3$: è il minimo di $[1]_3$, quindi l'estremo inferiore. Un maggiorante dovrebbe essere multiplo di tutti gli interi congrui a $1$ modulo $3$: solo $0$ lo è, e $0\notin S$. Senza maggioranti non c'è estremo superiore.</p>` },
      { r: r`Coperture: $1$–$4$, $1$–$10$, $2$–$20$, $5$–$20$. Minimali $1,2,5$; massimali $4,10,20$; né minimo né massimo; non è un reticolo.`, h: r`<p>Resti modulo $3$: $1,4,10$ danno $1$; $2,5,20$ danno $2$. Tra quelli con resto $1$: $1\mid4$, $1\mid10$, $4\nmid10$. Tra quelli con resto $2$: $2\mid20$, $5\mid20$, $2\nmid5$. Non ci sono altre relazioni. Non è un reticolo: $\{1,2\}$ non ha né minoranti né maggioranti.</p>`, fig: 1 },
      { r: r`No.`, h: r`<p>$1\mid-1$ e $-1\mid1$, e $1\equiv_2-1$: $1\,\sigma\,-1$ e $-1\,\sigma\,1$ con $1\ne-1$. Non è antisimmetrica. (Con il modulo $3$ invece funziona, perché $v\not\equiv_3-v$ se $3\nmid v$.)</p>` }],
    err: [r`Dimenticare gli interi negativi in $S$: il minimale $-1$ è quello che rompe il reticolo.`, r`Collegare $2$ con $4$ o $5$ con $10$: si dividono, ma non sono congrui modulo $3$.`],
    cap: [9, 13, 14, 16]
  });

  // ==================== OPERAZIONI ====================
  E({
    id: "op4", sez: "op", src: "26-02-11", n: 4, tit: "Cinque numeri modulo 25", liv: 1, min: 25,
    testo: r`<p>Sia $S=\{1,6,11,16,21\}$ e sia $*$ l'operazione binaria su $S$ definita da $a*b=(ab)\bmod25$ per ogni $a,b\in S$.</p>`,
    punti: [
      r`Verificare che $*$ è davvero un'operazione ben definita su $S$.`,
      r`Costruire la tavola di Cayley di $*$.`,
      r`Stabilire se $(S,*)$ è un semigruppo, un monoide, un gruppo.`,
      r`Determinare, in $(S,*)$, l'eventuale elemento neutro e i simmetrici degli elementi simmetrizzabili.`],
    aiuti: [
      r`Gli elementi di $S$ sono i numeri $5k+1$ con $k=0,1,2,3,4$.`,
      r`$(5h+1)(5k+1)=25hk+5(h+k)+1$: che resto dà modulo $25$?`,
      r`L'associatività non va verificata caso per caso: da dove si eredita?`],
    sol: [
      { r: r`Sì: il prodotto di due numeri della forma $5k+1$ ha resto della forma $5k+1$.`, h: r`<p>$(5h+1)(5k+1)=25hk+5(h+k)+1$. Il resto modulo $25$ è $5t+1$, dove $t$ è il resto di $h+k$ modulo $5$: è un elemento di $S$.</p>` },
      { r: r`Vedi tavola.`, h: r`<div class="tw"><table class="t c"><tbody><tr><th>$*$</th><th>$1$</th><th>$6$</th><th>$11$</th><th>$16$</th><th>$21$</th></tr><tr><th>$1$</th><td>$1$</td><td>$6$</td><td>$11$</td><td>$16$</td><td>$21$</td></tr><tr><th>$6$</th><td>$6$</td><td>$11$</td><td>$16$</td><td>$21$</td><td>$1$</td></tr><tr><th>$11$</th><td>$11$</td><td>$16$</td><td>$21$</td><td>$1$</td><td>$6$</td></tr><tr><th>$16$</th><td>$16$</td><td>$21$</td><td>$1$</td><td>$6$</td><td>$11$</td></tr><tr><th>$21$</th><td>$21$</td><td>$1$</td><td>$6$</td><td>$11$</td><td>$16$</td></tr></tbody></table></div><p>Con la regola del punto (i) basta sommare gli indici $h$ e $k$ modulo $5$.</p>` },
      { r: r`Gruppo abeliano.`, h: r`<p>$a*b$ corrisponde al prodotto in $\Z_{25}$: associativa e commutativa. C'è il neutro $1$, e in ogni riga della tavola compare $1$: ogni elemento è simmetrizzabile.</p>` },
      { r: r`Neutro $1$; $1\leftrightarrow1$, $6\leftrightarrow21$, $11\leftrightarrow16$.`, h: r`<p>Dalla tavola: $6\cdot21=126=5\cdot25+1$ e $11\cdot16=176=7\cdot25+1$.</p>` }],
    err: [r`Verificare solo qualche prodotto: per il punto (i) serve un argomento che valga per tutti (o la tavola completa).`],
    cap: [6, 14]
  });

  E({
    id: "op5", sez: "op", src: "26-01-15", n: 4, tit: "Un'operazione tra parti di ℕ", liv: 2, min: 30,
    testo: r`<p>Definiamo un'operazione binaria $*$ su $\pw(\N)$ ponendo, per ogni $X,Y\subseteq\N$, $X*Y=(X\meno\{1\})\cup(Y\meno\{2\})$.</p>`,
    punti: [
      r`Verificare se $*$ è commutativa e se è associativa.`,
      r`Determinare in $(\pw(\N),*)$ gli elementi neutri a sinistra o a destra (se ne esistono).`,
      r`Stabilire se $(\pw(\N),*)$ è un semigruppo, un monoide, un gruppo.`,
      r`Determinare gli elementi idempotenti rispetto a $*$.`],
    aiuti: [
      r`Prova con $\varnothing$ e $\{1\}$ nei due ordini.`,
      r`Per l'associatività: $1$ e $2$ sono gli unici elementi che possono sparire. Sviluppa con $(A\cup B)\meno C=(A\meno C)\cup(B\meno C)$.`,
      r`Un neutro a sinistra $L$ deve verificare $L*\varnothing=\varnothing$ e $L*\{2\}=\{2\}$.`],
    sol: [
      { r: r`Non commutativa; associativa.`, h: r`<p>$\varnothing*\{1\}=\{1\}\meno\{2\}=\{1\}$, $\{1\}*\varnothing=\{1\}\meno\{1\}=\varnothing$: non è commutativa.</p><p>$(X*Y)*Z=\Big(\big((X\meno\{1\})\cup(Y\meno\{2\})\big)\meno\{1\}\Big)\cup(Z\meno\{2\})=(X\meno\{1\})\cup(Y\meno\{1,2\})\cup(Z\meno\{2\})$.</p><p>$X*(Y*Z)=(X\meno\{1\})\cup\Big(\big((Y\meno\{1\})\cup(Z\meno\{2\})\big)\meno\{2\}\Big)=(X\meno\{1\})\cup(Y\meno\{1,2\})\cup(Z\meno\{2\})$. Sono uguali: è associativa.</p>` },
      { r: r`Nessuno, da nessun lato.`, h: r`<p><b>A sinistra</b>: $L*\varnothing=L\meno\{1\}$ deve essere $\varnothing$, quindi $L\subseteq\{1\}$; $L*\{2\}=L\meno\{1\}$ deve essere $\{2\}$, quindi $2\in L$. Impossibile.</p><p><b>A destra</b>: $\varnothing*R=R\meno\{2\}$ deve essere $\varnothing$, quindi $R\subseteq\{2\}$; $\{1\}*R=R\meno\{2\}$ deve essere $\{1\}$, quindi $1\in R$. Impossibile.</p>` },
      { r: r`Semigruppo, non monoide (quindi non gruppo).`, h: r`<p>È associativa e non ha elemento neutro.</p>` },
      { r: r`Tutti gli elementi di $\pw(\N)$.`, h: r`<p>$X*X=(X\meno\{1\})\cup(X\meno\{2\})=X\meno(\{1\}\cap\{2\})=X\meno\varnothing=X$ (De Morgan).</p>` }],
    err: [r`Provare l'associatività con un esempio: un esempio serve solo per negarla.`, r`Proporre $\varnothing$ come neutro: $\{1\}*\varnothing=\varnothing$.`],
    cap: [3, 6]
  });

  E({
    id: "op6", sez: "op", src: "25-10-27", n: 4, tit: "5ab + a + b in ℤ₂₅", liv: 2, min: 25,
    testo: r`<p>In $\Z_{25}$ si consideri l'operazione definita da $a*b=\ba5ab+a+b$ per ogni $a,b\in\Z_{25}$.</p>`,
    punti: [
      r`Determinare in $(\Z_{25},*)$ l'eventuale elemento neutro e l'insieme di quelli simmetrizzabili. Che tipo di struttura (semigruppo, monoide, gruppo) è $(\Z_{25},*)$?`,
      r`Determinare, se la domanda ha senso, il simmetrico di $\ba5$ in $(\Z_{25},*)$.`],
    aiuti: [
      r`L'operazione è commutativa: basta un lato solo.`,
      r`$a*x=\ba0$ diventa $(\ba5a+\ba1)x=-a$. Quando $\ba5a+\ba1$ è invertibile in $\Z_{25}$?`,
      r`Gli invertibili di $\Z_{25}$ sono le classi dei numeri non multipli di $5$.`],
    sol: [
      { r: r`Neutro $\ba0$; tutti simmetrizzabili; gruppo abeliano.`, h: r`<p><b>Associativa</b>: $(a*b)*c=\ba5(\ba5ab+a+b)c+\ba5ab+a+b+c=\ba{25}abc+\ba5(ab+ac+bc)+a+b+c$, che è simmetrica in $a,b,c$: con la commutatività si ottiene lo stesso risultato per $a*(b*c)$.</p><p><b>Neutro</b>: $a*\ba0=a$.</p><p><b>Simmetrizzabili</b>: $a*x=\ba0$ equivale a $(\ba5a+\ba1)x=-a$. $5a+1$ non è mai multiplo di $5$, quindi $\ba5a+\ba1$ è invertibile in $\Z_{25}$ e $x=-a(\ba5a+\ba1)^{-1}$ esiste per ogni $a$.</p><p>È un gruppo abeliano.</p>` },
      { r: r`$\ba{20}$`, h: r`<p>$\ba5a+\ba1$ con $a=\ba5$ vale $\ba{26}=\ba1$, quindi $x=-\ba5=\ba{20}$. Verifica: $5\cdot5\cdot20+5+20=525=21\cdot25$.</p>` }],
    err: [r`Dire che gli elementi con $\ba5a+\ba1=\ba0$ non sono simmetrizzabili: non ce ne sono, $5a\equiv_{25}-1$ non ha soluzioni.`],
    cap: [6, 14, 15]
  });

  E({
    id: "op7", sez: "op", src: "25-09-11", n: 5, tit: "a + 7b in ℤ₂₁ e due sue parti", liv: 2, min: 30,
    testo: r`<p>Sia $*$ l'operazione binaria in $\Z_{21}$ definita da: $\forall a,b\in\Z_{21}\,(a*b=a+\ba7b)$.</p>`,
    punti: [
      r`Che tipo di struttura (semigruppo, monoide, gruppo, …) è $(\Z_{21},*)$?`,
      r`Determinare in $(\Z_{21},*)$ gli elementi neutri a destra e quelli neutri a sinistra.`,
      r`$A=\{\ba0,\ba6,\ba9,\ba{15}\}$ è una parte stabile (ovvero chiusa) in $(\Z_{21},*)$? Se lo è, che tipo di struttura è $(A,*)$? Rispondere alle stesse domande per $B=\{\ba0,\ba7,\ba{14}\}$ al posto di $A$.`],
    aiuti: [
      r`$a*(b*c)=a+\ba7b+\ba{49}c$: quanto vale $\ba{49}$ in $\Z_{21}$?`,
      r`In $A$ sono tutti multipli di $3$: quanto fa $\ba7b$?`,
      r`In $B$ scrivi $a=\ba7h$ e $b=\ba7k$ e semplifica $\ba{49}k$.`],
    sol: [
      { r: r`Semigruppo non commutativo, non monoide.`, h: r`<p>$(a*b)*c=a+\ba7b+\ba7c$ e $a*(b*c)=a+\ba7b+\ba{49}c$, uguali perché $49-7=42=2\cdot21$. $\ba1*\ba0=\ba1$ e $\ba0*\ba1=\ba7$: non è commutativa. Il neutro non c'è (punto successivo).</p>` },
      { r: r`A destra: $\ba0,\ba3,\ba6,\ba9,\ba{12},\ba{15},\ba{18}$; a sinistra nessuno.`, h: r`<p>$a+\ba7r=a$ se e solo se $21\mid7r$, cioè $3\mid r$. A sinistra: $l+\ba7b=b$ per ogni $b$; con $b=\ba0$ viene $l=\ba0$, ma $\ba0*\ba1=\ba7\ne\ba1$.</p>` },
      { r: r`$A$: chiusa, semigruppo con $a*b=a$. $B$: chiusa, gruppo abeliano.`, h: r`<p><b>$A$</b>: se $b$ è multiplo di $3$, $\ba7b=\ba0$ e $a*b=a\in A$. È associativa, non commutativa, senza neutro a sinistra: semigruppo, non monoide.</p><p><b>$B$</b>: se $a=\ba7h$ e $b=\ba7k$, $a*b=\ba7h+\ba{49}k=\ba7h+\ba7k=a+b$. In $B$ l'operazione coincide con la somma: $(B,*)=(B,+)$ è un gruppo abeliano, con neutro $\ba0$ e $\ba7,\ba{14}$ inversi l'uno dell'altro.</p>` }],
    err: [r`Pensare che una parte chiusa di un semigruppo non commutativo non possa essere un gruppo: $B$ mostra il contrario.`],
    cap: [6, 14]
  });

  E({
    id: "op8", sez: "op", src: "24-01-15", n: 4, tit: "6a + b in ℤ₁₀: pari e dispari", liv: 2, min: 30,
    testo: r`<p>Si consideri l'operazione $*\colon(a,b)\in\Z_{10}\times\Z_{10}\mapsto\ba6a+b\in\Z_{10}$.</p>`,
    punti: [
      r`Decidere se $*$ è associativa, se è commutativa, se $(\Z_{10},*)$ ha elementi neutri a sinistra o a destra e, nel caso la domanda abbia senso, quali suoi elementi sono simmetrizzabili. Che tipo di struttura algebrica è $(\Z_{10},*)$?`,
      r`Siano $P=\{\ba2a\mid a\in\Z_{10}\}$ e $D=\Z_{10}\meno P$. Per ciascuno di $P$ e $D$ decidere se è una parte chiusa rispetto a $*$ e, nel caso, rispondere, per la corrispondente struttura indotta, alle stesse domande poste al punto precedente per $(\Z_{10},*)$.`],
    aiuti: [
      r`$6^2=36\equiv_{10}6$.`,
      r`$\ba6a=\ba5a+a$: quanto vale $\ba5a$ se $a$ è pari? E se è dispari?`,
      r`In $D$ l'operazione diventa $a+b+\ba5$: il neutro è quello che annulla il $\ba5$.`],
    sol: [
      { r: r`Associativa, non commutativa; neutri a sinistra $\ba0,\ba5$, nessuno a destra; semigruppo.`, h: r`<p>$(a*b)*c=\ba6(\ba6a+b)+c=\ba{36}a+\ba6b+c=\ba6a+\ba6b+c$ e $a*(b*c)=\ba6a+\ba6b+c$: associativa. $\ba1*\ba0=\ba6$, $\ba0*\ba1=\ba1$: non commutativa.</p><p><b>A sinistra</b>: $\ba6l+b=b$ se e solo se $10\mid6l$, cioè $5\mid l$: $\ba0$ e $\ba5$. <b>A destra</b>: con due neutri a sinistra diversi non può essercene nessuno a destra (se $r$ lo fosse, sarebbe uguale a tutti e due). Senza neutro la domanda sui simmetrizzabili non ha senso. È un semigruppo.</p>` },
      { r: r`Chiuse tutte e due e gruppi abeliani. In $P$ è $a*b=a+b$, neutro $\ba0$, simmetrico $-a$; in $D$ è $a*b=a+b+\ba5$, neutro $\ba5$, simmetrico $-a$.`, h: r`<p><b>$P$</b>: se $a$ è pari, $\ba5a=\ba0$ e $\ba6a=a$, quindi $a*b=a+b$, che è pari. $(P,*)=(P,+)$ è un gruppo abeliano: tutti gli elementi sono simmetrizzabili.</p><p><b>$D$</b>: se $a$ è dispari, $\ba5a=\ba5$ e $\ba6a=a+\ba5$, quindi $a*b=a+b+\ba5$: dispari più dispari più $5$ è dispari, $D$ è chiusa. È commutativa e associativa; il neutro è $\ba5$ ($a+\ba5+\ba5=a$); il simmetrico di $a$ è $-a$, perché $a-a+\ba5=\ba5$, ed è dispari. È un gruppo abeliano.</p>` }],
    err: [r`Concludere «$D$ non è chiusa perché dispari più dispari fa pari»: l'operazione è $\ba6a+b$, non $a+b$.`],
    cap: [6, 14]
  });

  E({
    id: "op9", sez: "op", src: "25-01-15", n: 3, tit: "Un anello su ℚ × ℚ senza unità", liv: 2, min: 35,
    testo: r`<p>Definiamo, in $A=\Q\times\Q$, le operazioni binarie $\oplus$ e $*$ ponendo, per ogni $a,b,x,y\in\Q$: $$(a,b)\oplus(x,y)=(a+x,b+y);$$ $$(a,b)*(x,y)=(0,ax).$$</p>`,
    punti: [
      r`Verificare che $(A,\oplus,*)$ è un anello.`,
      r`Decidere se $(A,\oplus,*)$ è unitario, se è commutativo, se è booleano, se è integro.`,
      r`Di ciascuno tra $(5,3)$ e $(5,0)$ stabilire se è un divisore dello zero in $(A,\oplus,*)$.`,
      r`$B:=\{0\}\times\Z$ è un sottoanello di $(A,\oplus,*)$? Nel caso, $B$ è isomorfo all'anello $(\Z,+,\cdot)$ degli interi? Rispondere alle stesse domande per $C:=\Z\times\{0\}$ al posto di $B$.`],
    aiuti: [
      r`Il prodotto di tre elementi, comunque si mettano le parentesi, fa $(0,0)$: perché?`,
      r`La prima coordinata di un prodotto è sempre $0$: può esserci un'unità?`,
      r`Per $B$: quanto fa il prodotto di due suoi elementi? In $\Z$ succede la stessa cosa?`],
    sol: [
      { r: r`È un anello.`, h: r`<p>$(A,\oplus)$ è un gruppo abeliano: si opera coordinata per coordinata in $(\Q,+)$, il neutro è $(0,0)$, l'opposto di $(a,b)$ è $(-a,-b)$.</p><p><b>Associatività di $*$</b>: $\big((a,b)*(x,y)\big)*(u,v)=(0,ax)*(u,v)=(0,0)$ e $(a,b)*\big((x,y)*(u,v)\big)=(a,b)*(0,xu)=(0,0)$.</p><p><b>Distributività</b>: $(a,b)*(x+u,y+v)=(0,ax+au)=(a,b)*(x,y)\oplus(a,b)*(u,v)$; dall'altro lato si usa la commutatività ($ax=xa$).</p>` },
      { r: r`Commutativo; non unitario, non booleano, non integro.`, h: r`<p>$(a,b)*(x,y)=(0,ax)=(x,y)*(a,b)$: commutativo. Ogni prodotto ha prima coordinata $0$, quindi nessun $u$ verifica $u*(1,0)=(1,0)$: non è unitario, e quindi nemmeno booleano (inoltre $(1,0)*(1,0)=(0,1)$). $(0,1)*(0,1)=(0,0)$ con $(0,1)\ne(0,0)$: non vale la legge di annullamento del prodotto.</p>` },
      { r: r`Tutti e due sì.`, h: r`<p>$(5,3)*(0,1)=(0,0)$ e $(5,0)*(0,1)=(0,0)$, con $(0,1)\ne(0,0)$. In questo anello tutti gli elementi sono divisori dello zero.</p>` },
      { r: r`$B$ è un sottoanello, non isomorfo a $\Z$; $C$ non è un sottoanello.`, h: r`<p><b>$B$</b>: la differenza $(0,m-n)$ sta in $B$ e $(0,m)*(0,n)=(0,0)\in B$: è un sottoanello. Non è isomorfo a $(\Z,+,\cdot)$: in $B$ tutti i prodotti sono zero, mentre in $\Z$ $1\cdot1\ne0$.</p><p><b>$C$</b>: $(1,0)*(1,0)=(0,1)\notin C$: non è chiuso rispetto al prodotto.</p>` }],
    err: [r`Rispondere «$B$ è isomorfo a $\Z$» perché $(0,n)\mapsto n$ è biettiva: conserva la somma ma non il prodotto.`, r`Prendere $(1,1)$ o $(1,0)$ come unità senza controllare la prima coordinata.`],
    cap: [6, 7]
  });

  // ==================== EQUIVALENZE ====================
  E({
    id: "eq4", sez: "eq", src: "26-03-05", n: 2, tit: "Classi di un nucleo e due congruenze insieme", liv: 1, min: 25,
    testo: r`<p>Rispondere alle seguenti domande.</p>`,
    punti: [
      r`Se $\rho$ è il nucleo di equivalenza di un'applicazione $f\colon U\to V$ e $s\in U$, è vero che vale $[s]_\rho=\ant{f}(W)$ per qualche $W\subseteq V$? Nel caso, qual è un tale $W$? Fornirne una dimostrazione.`,
      r`Stabilire se la relazione binaria $\sim$ definita in $\Z$ da $\forall a,b\in\Z\,\big(a\sim b\sse(a\equiv_7b\land a+b\text{ è pari})\big)$ è di equivalenza. Se lo è: a) descrivere in modo quanto più esplicito possibile $[37]_\sim$; b) se $B=\{n\in\N\mid n<55\}$, elencare gli elementi di $A=[37]_\sim\cap B$ e calcolare $|A\triangle B|$.`],
    aiuti: [
      r`Scrivi che cosa vuol dire $x\in[s]_\rho$ e che cosa vuol dire $x\in\ant{f}(W)$: quale $W$ li fa coincidere?`,
      r`$a+b$ è pari se e solo se $a$ e $b$ hanno la stessa parità, cioè $a\equiv_2b$.`,
      r`$2$ e $7$ sono coprimi: essere congrui modulo $2$ e modulo $7$ equivale a esserlo modulo $14$.`],
    sol: [
      { r: r`Sì, con $W=\{f(s)\}$.`, h: r`<p>Per ogni $x\in U$: $x\in[s]_\rho\sse f(x)=f(s)\sse f(x)\in\{f(s)\}\sse x\in\ant{f}(\{f(s)\})$. Quindi $[s]_\rho=\ant{f}(\{f(s)\})$.</p>` },
      { r: r`Sì: $a\sim b\sse a\equiv_{14}b$. $[37]_\sim=[9]_{14}$; $A=\{9,23,37,51\}$; $|A\triangle B|=51$.`, h: r`<p>$a+b$ è pari se e solo se $a\equiv_2b$. Quindi $a\sim b$ se e solo se $7$ e $2$ dividono $a-b$, cioè (sono coprimi) se e solo se $14\mid a-b$: $\sim$ è la congruenza modulo $14$, che è di equivalenza.</p><p>a) $[37]_\sim=[37]_{14}=[9]_{14}=\{9+14k\mid k\in\Z\}$.</p><p>b) I naturali minori di $55$ in questa classe sono $9,23,37,51$. Poiché $A\subseteq B$, $A\triangle B=B\meno A$ e $|A\triangle B|=55-4=51$.</p>` }],
    err: [r`Contare $54$ elementi in $B$: c'è anche lo $0$.`, r`Fermarsi a «è riflessiva, simmetrica, transitiva» senza riconoscere la congruenza modulo $14$: poi la classe non si riesce a descrivere.`],
    cap: [5, 8, 14]
  });

  E({
    id: "eq5", sez: "eq", src: "26-02-11", n: 2, tit: "Equivalenze con una classe di quattro elementi", liv: 2, min: 25,
    testo: r`<p>Sia $A=\{1,2,3,4,5,6\}$. Sia $R$ l'insieme formato da tutte le relazioni d'equivalenza su $A$ che hanno una classe di equivalenza con esattamente quattro elementi.</p>`,
    punti: [
      r`Calcolare $|R|$.`,
      r`Dare un esempio esplicito di una partizione di $A$ con tre elementi, di cui almeno uno di cardinalità $2$, e descrivere la relazione d'equivalenza corrispondente. Esiste in $R$ una tale relazione?`,
      r`Esiste un elemento di $R$ che sia una funzione da $A$ ad $A$? E nell'insieme delle relazioni di equivalenza su $A$?`],
    aiuti: [
      r`Contare relazioni di equivalenza è contare partizioni: scegli il blocco da quattro, poi sistema gli altri due elementi.`,
      r`Tre blocchi, uno da quattro e uno da due: quanti elementi servirebbero almeno?`,
      r`Una relazione di equivalenza contiene tutte le coppie $(x,x)$; una funzione associa a ogni $x$ un solo elemento.`],
    sol: [
      { r: r`$\binom64\cdot2=30$`, h: r`<p>Per il teorema fondamentale su equivalenze e partizioni si contano le partizioni di $A$ con un blocco di $4$ elementi. Il blocco si sceglie in $\binom64=15$ modi; i due elementi rimasti stanno in un blocco solo oppure in due blocchi separati: $2$ modi. In tutto $30$.</p>` },
      { r: r`Per esempio $\{\{1,2\},\{3,4\},\{5,6\}\}$; in $R$ no.`, h: r`<p>La relazione corrispondente: $x\sim y$ se e solo se $x$ e $y$ stanno nello stesso blocco, cioè $\{(1,1),(1,2),(2,1),(2,2),(3,3),(3,4),(4,3),(4,4),(5,5),(5,6),(6,5),(6,6)\}$.</p><p>In $R$ non ce ne sono: con un blocco di $4$ elementi e uno di $2$ si è già esaurito $A$, e i blocchi sarebbero due, non tre.</p>` },
      { r: r`In $R$ no; tra tutte le equivalenze sì, solo l'uguaglianza.`, h: r`<p>Una relazione di equivalenza $\rho$ contiene $(x,x)$ per ogni $x\in A$. Se è una funzione, ogni $x$ è in relazione con un solo elemento, che deve essere $x$ stesso: $\rho$ è l'uguaglianza ($\id_A$). Le sue classi hanno tutte un elemento, quindi non sta in $R$.</p>` }],
    err: [r`Rispondere $15$: ogni scelta del blocco da quattro dà due partizioni diverse.`],
    cap: [5, 8, 12]
  });

  E({
    id: "eq6", sez: "eq", src: "24-02-15", n: 5, tit: "Quattro relazioni in P(ℤ) e in ℚ", liv: 3, min: 40,
    testo: r`<p>Rispondere alle seguenti domande.</p>`,
    punti: [
      r`Siano $\alpha$ e $\beta$ le relazioni binarie definite in $\pw(\Z)$ da: $\forall x,y\in\pw(\Z)$, $x\,\alpha\,y\sse x\cup y\in\pw(\N)$ e $x\,\beta\,y\sse x\triangle y\in\pw(\N)$. Decidere quali tra $\alpha$ e $\beta$ sono di equivalenza e, rispetto a quelle che lo sono, descrivere esplicitamente la classe di equivalenza di $\{2,15,87\}$, stabilendo anche se questa classe è finita o infinita.`,
      r`Siano $\gamma$ e $\delta$ le relazioni binarie definite in $\Q$ da: $\forall x,y\in\Q$, $x\,\gamma\,y\sse x-y\in\N$ e $x\,\delta\,y\sse x+y\in\N$. Decidere quali tra $\gamma$ e $\delta$ sono relazioni d'ordine e, rispetto a quelle che lo sono, determinare l'insieme dei minoranti di $\{0,1/2\}$, gli eventuali elementi massimali, minimali, minimo, massimo dell'insieme ordinato descritto da questa relazione in $\Q$ ed infine se questo insieme ordinato è un reticolo.`],
    aiuti: [
      r`$x\,\alpha\,x$ vuol dire $x\subseteq\N$: vale per tutti gli $x$?`,
      r`$x\triangle y\subseteq\N$ vuol dire che $x$ e $y$ hanno gli stessi elementi negativi.`,
      r`In $\gamma$ attenzione al verso: $x\,\gamma\,y$ vuol dire $x=y+n$ con $n\in\N$, quindi «sotto» ci sta il numero più grande.`,
      r`Un minorante di $0$ e di $1/2$ sarebbe un numero la cui distanza da tutti e due è intera.`],
    sol: [
      { r: r`$\alpha$ no; $\beta$ sì, $[\{2,15,87\}]_\beta=\pw(\N)$, infinita.`, h: r`<p><b>$\alpha$</b> non è riflessiva: per $x=\Z$ si ha $x\cup x=\Z\notin\pw(\N)$.</p><p><b>$\beta$</b>: $x\triangle y\subseteq\N$ se e solo se nessun intero negativo sta in uno solo dei due, cioè $x\meno\N=y\meno\N$. È il nucleo di equivalenza dell'applicazione $x\in\pw(\Z)\mapsto x\meno\N$, quindi è di equivalenza.</p><p>$\{2,15,87\}$ non ha elementi negativi: la sua classe è formata dalle parti di $\Z$ senza elementi negativi, cioè è $\pw(\N)$, che è infinito.</p>` },
      { r: r`$\gamma$ sì, $\delta$ no. In $(\Q,\gamma)$: minoranti di $\{0,1/2\}$ $\varnothing$; né minimali né massimali, quindi né minimo né massimo; non è un reticolo.`, h: r`<p><b>$\delta$</b> non è riflessiva: $\frac13+\frac13=\frac23\notin\N$.</p><p><b>$\gamma$</b>: riflessiva ($x-x=0\in\N$); antisimmetrica ($x-y$ e $y-x$ naturali opposti, quindi $0$); transitiva ($x-z=(x-y)+(y-z)$).</p><p><b>Minoranti</b>: $x\,\gamma\,0$ vuol dire $x\in\N$, $x\,\gamma\,\frac12$ vuol dire $x-\frac12\in\N$: impossibile insieme. L'insieme dei minoranti è vuoto.</p><p>$(x+1)\,\gamma\,x$ e $x\,\gamma\,(x-1)$ per ogni $x$: nessun elemento è minimale o massimale, quindi non ci sono né minimo né massimo. Non è un reticolo: $\{0,\frac12\}$ non ha minoranti, quindi non ha estremo inferiore.</p>` }],
    err: [r`Dire che $\alpha$ è di equivalenza perché è simmetrica e transitiva: manca la riflessività.`, r`Scambiare il verso di $\gamma$: il minorante è quello a sinistra.`],
    cap: [3, 8, 9, 17]
  });

  E({
    id: "eq7", sez: "eq", src: "23-11-06", n: 6, tit: "Una congruenza su ℕ × ℕ", liv: 2, min: 35,
    testo: r`<p>Sia $\rho$ la relazione binaria su $\N\times\N$ definita ponendo, per ogni $(a,b),(c,d)\in\N\times\N$, $(a,b)\,\rho\,(c,d)\longleftrightarrow a+d=b+c$.</p>`,
    punti: [
      r`Mostrare che $\rho$ è una relazione di equivalenza e descrivere $[(2,2)]_\rho$.`,
      r`Dare la definizione di congruenza e dimostrare che $\rho$ è una congruenza rispetto all'operazione $+\colon((a,b),(c,d))\in(\N\times\N)\times(\N\times\N)\mapsto(a+c,b+d)\in\N\times\N$.`,
      r`Stabilire se l'operazione $\widetilde+$ indotta da $+$ su $(\N\times\N)/\rho$ è commutativa e se è associativa, …`,
      r`… se $\big((\N\times\N)/\rho,\widetilde+\big)$ ha un elemento neutro, e …`,
      r`… quali suoi elementi sono simmetrizzabili e quali cancellabili.`,
      r`Che tipo di struttura algebrica è $\big((\N\times\N)/\rho,\widetilde+\big)$?`],
    aiuti: [
      r`$a+d=b+c$ in $\Z$ diventa $a-b=c-d$: di quale applicazione è il nucleo?`,
      r`Congruenza: se sostituisco gli operandi con altri equivalenti, il risultato resta equivalente.`,
      r`Per il simmetrico di $[(a,b)]$ prova a scambiare le coordinate.`],
    sol: [
      { r: r`È di equivalenza; $[(2,2)]_\rho=\{(n,n)\mid n\in\N\}$.`, h: r`<p>In $\Z$, $a+d=b+c$ equivale a $a-b=c-d$: $\rho$ è il nucleo dell'applicazione $(a,b)\in\N\times\N\mapsto a-b\in\Z$, quindi è di equivalenza. $[(2,2)]_\rho$ è formata dalle coppie con differenza $0$, cioè $(n,n)$.</p>` },
      { r: r`$\rho$ è compatibile con $+$.`, h: r`<p>Una relazione di equivalenza $\rho$ in $(S,*)$ è una <b>congruenza</b> se per ogni $x,x',y,y'\in S$ da $x\,\rho\,x'$ e $y\,\rho\,y'$ segue $(x*y)\,\rho\,(x'*y')$.</p><p>Siano $(a,b)\,\rho\,(a',b')$ e $(c,d)\,\rho\,(c',d')$, cioè $a-b=a'-b'$ e $c-d=c'-d'$. Sommando, $(a+c)-(b+d)=(a'+c')-(b'+d')$, cioè $(a+c,b+d)\,\rho\,(a'+c',b'+d')$.</p>` },
      { r: r`Commutativa e associativa.`, h: r`<p>$[(a,b)]\,\widetilde+\,[(c,d)]=[(a+c,b+d)]$: le due proprietà si ereditano da $+$, che le ha perché si somma coordinata per coordinata in $\N$.</p>` },
      { r: r`Sì: $[(0,0)]_\rho$.`, h: r`<p>$[(a,b)]\,\widetilde+\,[(0,0)]=[(a,b)]$. È la stessa classe di $(2,2)$: $\{(n,n)\mid n\in\N\}$.</p>` },
      { r: r`Tutti simmetrizzabili (il simmetrico di $[(a,b)]$ è $[(b,a)]$) e tutti cancellabili.`, h: r`<p>$[(a,b)]\,\widetilde+\,[(b,a)]=[(a+b,a+b)]=[(0,0)]$. In un monoide ogni elemento simmetrizzabile è cancellabile.</p>` },
      { r: r`Gruppo abeliano.`, h: r`<p>È isomorfo a $(\Z,+)$ tramite $[(a,b)]\mapsto a-b$: è così che si costruiscono gli interi a partire dai naturali.</p>` }],
    err: [r`Descrivere $[(2,2)]$ con la sola coppia $(2,2)$.`, r`Dimostrare che $\rho$ è di equivalenza e fermarsi: per la congruenza serve anche la compatibilità con l'operazione.`],
    cap: [6, 8, 14]
  });

  // ==================== APPLICAZIONI ====================
  E({
    id: "fn2", sez: "fn", src: "26-01-15", n: 2, tit: "Cardinalità, con o senza lo zero", liv: 2, min: 30,
    testo: r`<p>Sia $A=\{n\in\N\mid n<9\}$ e sia $f$ l'applicazione $\pw(A)\to\N$ definita da: per ogni $X\in\pw(A)$, $$f(X)=\begin{cases}|X|&\text{se }0\in X;\\2|X|+1&\text{se }0\notin X.\end{cases}$$</p>`,
    punti: [
      r`$f$ è iniettiva? È suriettiva? È biettiva?`,
      r`Definire il nucleo di equivalenza $\sim$ associato a $f$ e descrivere le classi $[\{0,4\}]_\sim$ e $[\{5\}]_\sim$, calcolandone le cardinalità.`,
      r`Qual è la cardinalità di $\pw(A)/\!\sim$?`],
    aiuti: [
      r`Il numero $0$ può essere un valore di $f$?`,
      r`$f(\{0,4\})=2$: tra gli insiemi senza $0$, i valori sono sempre dispari.`,
      r`$f(\{5\})=3$: si può ottenere in due modi, con $0$ (tre elementi) e senza $0$ (un elemento).`,
      r`Le classi sono tante quanti i valori assunti: elencali nei due casi e fai l'unione.`],
    sol: [
      { r: r`Nessuna delle tre.`, h: r`<p>$f(\{0,1\})=2=f(\{0,2\})$: non è iniettiva. $0$ non è un valore: se $0\in X$ allora $|X|\ge1$, altrimenti $2|X|+1\ge1$. Quindi non è suriettiva, e non è biettiva.</p>` },
      { r: r`$[\{0,4\}]=\{\{0,k\}\mid1\le k\le8\}$, $8$ elementi; $[\{5\}]$: i singoletti $\{k\}$ con $k\ne0$ e gli insiemi di $3$ elementi che contengono $0$, $8+28=36$ elementi.`, h: r`<p>$X\sim Y\sse f(X)=f(Y)$.</p><p>$f(\{0,4\})=2$, che è pari, quindi si ottiene solo con $0\in X$ e $|X|=2$: $\{0,k\}$ con $k\in\{1,\dots,8\}$, $8$ insiemi.</p><p>$f(\{5\})=3$: con $0\in X$ serve $|X|=3$, cioè $\binom82=28$ insiemi; con $0\notin X$ serve $|X|=1$, cioè $8$ insiemi. In tutto $36$.</p>` },
      { r: r`$13$`, h: r`<p>$|\pw(A)/\!\sim|=|\im{f}(\pw(A))|$. Con $0\in X$ i valori sono $1,\dots,9$. Con $0\notin X$, $|X|$ va da $0$ a $8$ e i valori sono $1,3,5,\dots,17$. L'unione è $\{1,\dots,9\}\cup\{11,13,15,17\}$, che ha $13$ elementi.</p>` }],
    err: [r`Dimenticare che $f(\{5\})=3$ si ottiene anche con insiemi che contengono $0$.`, r`Sommare $9+9=18$ valori: cinque sono in comune.`],
    cap: [5, 8, 12]
  });

  E({
    id: "fn3", sez: "fn", src: "25-06-19", n: 3, tit: "Moltiplicare per 30 in ℤₙ", liv: 2, min: 30,
    testo: r`<p>Per ogni numero intero $n$ si consideri l'applicazione $f_n\colon[a]_n\in\Z_n\mapsto[30a]_n\in\Z_n$.</p>`,
    punti: [
      r`Determinare l'unico $n$ in $\{85,86,87,88,89\}$ tale che $f_n$ sia biettiva.`,
      r`Per tale $n$, si determini $(f_n)^{-1}$.`,
      r`Calcolare $\im{f_{40}}(\Z_{40})$, $\im{f_{40}}(\varnothing)$, $\ant{f_{40}}(\varnothing)$, $\ant{f_{40}}(\Z_{40})$, $\ant{f_{40}}(\{[20]_{40}\})$, $\ant{f_{40}}(\{[2]_{40}\})$.`],
    aiuti: [
      r`Moltiplicare per $[30]_n$ è biettivo se e solo se $[30]_n$ è invertibile.`,
      r`$30=2\cdot3\cdot5$: basta controllare chi non è divisibile né per $2$, né per $3$, né per $5$.`,
      r`$30\cdot3=90$.`,
      r`Le ultime due antiimmagini sono le equazioni $30a\equiv_{40}20$ e $30a\equiv_{40}2$.`],
    sol: [
      { r: r`$n=89$`, h: r`<p>$f_n$ è biettiva se e solo se $[30]_n$ è invertibile, cioè $\mcd(30,n)=1$. $85=5\cdot17$, $86$ è pari, $87=3\cdot29$, $88$ è pari; $89$ è primo e non divide $30$.</p>` },
      { r: r`$[a]_{89}\mapsto[3a]_{89}$`, h: r`<p>$30\cdot3=90\equiv_{89}1$: l'inverso di $[30]_{89}$ è $[3]_{89}$, e l'inversa di «moltiplicare per $30$» è «moltiplicare per $3$».</p>` },
      { r: r`$\{[0],[10],[20],[30]\}$; $\varnothing$; $\varnothing$; $\Z_{40}$; $\{[a]_{40}\mid a\equiv_42\}$; $\varnothing$.`, h: r`<p><b>Immagine</b>: $[30a]_{40}$ è multiplo di $\mcd(30,40)=10$, e si ottengono tutti: $30\cdot1=30$, $30\cdot2\equiv20$, $30\cdot3\equiv10$, $30\cdot4\equiv0$.</p><p>Immagine e antiimmagine di $\varnothing$ sono $\varnothing$; l'antiimmagine di tutto il codominio è tutto il dominio.</p><p>$30a\equiv_{40}20$ equivale a $3a\equiv_42$, cioè $a\equiv_42$: sono le $10$ classi $[2],[6],[10],\dots,[38]$ di $\Z_{40}$. $30a\equiv_{40}2$ non ha soluzioni, perché $10\nmid2$.</p>` }],
    err: [r`Scrivere $\ant{f_{40}}(\{[20]_{40}\})=[2]_4$: gli elementi sono classi di $\Z_{40}$, non interi.`],
    cap: [5, 14, 15]
  });

  E({
    id: "fn4", sez: "fn", src: "25-10-27", n: 2, tit: "Potenza e prodotto", liv: 2, min: 30,
    testo: r`<p>Data l'applicazione $f\colon(a,b)\in\N^*\times\N\mapsto(a^b,ab)\in\N^*\times\N$, dove $\N^*=\N\meno\{0\}$, determinare:</p>`,
    punti: [
      r`$\ant{f}(\{(2,3)\})$, $\ant{f}(\{(1,1)\})$ e $\ant{f}(\{(3,3)\})$;`,
      r`$\im{f}(\{1\}\times\N)$ e $\im{f}(\N^*\times\{1\})$.`,
      r`$f$ è iniettiva? È suriettiva? È invertibile?`,
      r`Indicata con $\Re_f$ la relazione di equivalenza associata ad $f$ (cioè il nucleo di equivalenza di $f$), determinare $[(5,1)]_{\Re_f}$.`],
    aiuti: [
      r`Parti dalla seconda coordinata: se $ab=3$, le coppie possibili sono solo due.`,
      r`Attenzione a $b=0$: $a^0=1$ e $a\cdot0=0$ per ogni $a$.`,
      r`$[(5,1)]$ è l'antiimmagine di $\{f(5,1)\}$.`],
    sol: [
      { r: r`$\varnothing$; $\{(1,1)\}$; $\{(3,1)\}$.`, h: r`<p>Se $ab=3$, allora $(a,b)$ è $(1,3)$ o $(3,1)$; $f(1,3)=(1,3)$ e $f(3,1)=(3,3)$. Quindi $(2,3)$ non è mai raggiunta e $(3,3)$ solo da $(3,1)$. Se $ab=1$, l'unica coppia è $(1,1)$, e $f(1,1)=(1,1)$.</p>` },
      { r: r`$\{1\}\times\N$; $\{(a,a)\mid a\in\N^*\}$.`, h: r`<p>$f(1,b)=(1,b)$ e $f(a,1)=(a,a)$.</p>` },
      { r: r`No, no, no.`, h: r`<p>$f(1,0)=(1,0)=f(2,0)$: non è iniettiva. $(2,3)$ non è nell'immagine: non è suriettiva. Quindi non è invertibile.</p>` },
      { r: r`$\{(5,1)\}$`, h: r`<p>$f(5,1)=(5,5)$. Se $f(a,b)=(5,5)$ allora $ab=5$: $(5,1)$ va bene, $(1,5)$ dà $(1,5)$. La classe ha un solo elemento.</p>` }],
    err: [r`Dire che $f$ è iniettiva perché le antiimmagini calcolate hanno al più un elemento: basta $b=0$ per smentirlo.`],
    cap: [5, 8]
  });

  E({
    id: "fn5", sez: "fn", src: "25-09-11", n: 2, tit: "Un'applicazione tra coppie di insiemi", liv: 2, min: 30,
    testo: r`<p>Si consideri l'applicazione $f\colon(x,y)\in\pw(S)\times\pw(S)\mapsto(x\triangle\{1\},x\cap\{1\})\in\pw(S)\times\pw(S)$, dove $S=\{1,2,3\}$. Determinare:</p>`,
    punti: [
      r`$\ant{f}(\{(\varnothing,\varnothing)\})$, $\ant{f}(\{(\{1\},\varnothing)\})$ e $\ant{f}(\{(\varnothing,\{1\})\})$;`,
      r`$\im{f}(\pw(S)\times\{\{2\}\})$ e $\im{f}(\{\{2\}\}\times\pw(S))$.`,
      r`$f$ è iniettiva? È suriettiva? È invertibile?`,
      r`Indicata con $\Re_f$ la relazione di equivalenza associata ad $f$ (cioè il nucleo di equivalenza di $f$), determinare $[(S,\{2,3\})]_{\Re_f}$ e $\big|[(S,\{2,3\})]_{\Re_f}\big|$.`],
    aiuti: [
      r`Guarda bene la formula: $y$ non compare mai.`,
      r`$x\triangle\{1\}=z$ equivale a $x=z\triangle\{1\}$: la prima coordinata dell'immagine determina $x$.`,
      r`$1\in x\triangle\{1\}$ se e solo se $1\notin x$: le due coordinate dell'immagine sono legate.`],
    sol: [
      { r: r`$\varnothing$; $\{\varnothing\}\times\pw(S)$; $\{\{1\}\}\times\pw(S)$.`, h: r`<p>$x\triangle\{1\}=\varnothing$ dà $x=\{1\}$, e allora $x\cap\{1\}=\{1\}$: $(\varnothing,\varnothing)$ non è mai raggiunta, $(\varnothing,\{1\})$ è raggiunta da $x=\{1\}$ e $y$ qualunque. $x\triangle\{1\}=\{1\}$ dà $x=\varnothing$, e $\varnothing\cap\{1\}=\varnothing$: va bene, con $y$ qualunque.</p>` },
      { r: r`$\{(z,\{1\}\meno z)\mid z\in\pw(S)\}$; $\{(\{1,2\},\varnothing)\}$.`, h: r`<p>Per la prima, $x$ varia in tutto $\pw(S)$: posto $z=x\triangle\{1\}$, $z$ assume tutti i valori, e $1\in x$ se e solo se $1\notin z$, quindi $x\cap\{1\}=\{1\}\meno z$. Sono $8$ coppie. Per la seconda $x=\{2\}$ è fissato: $\{2\}\triangle\{1\}=\{1,2\}$ e $\{2\}\cap\{1\}=\varnothing$.</p>` },
      { r: r`No, no, no.`, h: r`<p>L'immagine non dipende da $y$: $f(\varnothing,\varnothing)=f(\varnothing,S)$, non è iniettiva. $(\varnothing,\varnothing)$ non è nell'immagine: non è suriettiva. Quindi non è invertibile.</p>` },
      { r: r`$\{S\}\times\pw(S)$, con $8$ elementi.`, h: r`<p>$f(x,y)=f(S,\{2,3\})$ se e solo se $x\triangle\{1\}=S\triangle\{1\}$, cioè $x=S$; $y$ è libero, quindi ci sono $2^3=8$ elementi.</p>` }],
    err: [r`Scrivere $\ant{f}(\{(\{1\},\varnothing)\})=\{\varnothing\}$: gli elementi del dominio sono coppie.`, r`Confondere $\{\{2\}\}\times\pw(S)$ con $\{2\}\times\pw(S)$.`],
    cap: [3, 4, 5, 8]
  });

  // ==================== CONTARE ====================
  E({
    id: "ct2", sez: "ct", src: "25-10-27", n: 5, tit: "Primi e non primi fino a 10", liv: 1, min: 20,
    testo: r`<p>Sia $A=\{x\in\N\mid x\le10\}$ e sia $\mathbb P$ l'insieme dei numeri interi positivi primi.</p>`,
    punti: [
      r`Elencare gli elementi di $A\cap\mathbb P$ e quelli di $A\meno\mathbb P$.`,
      r`Quanti sono i sottoinsiemi di $A$ che contengono solo numeri primi?`,
      r`Quanti sono i sottoinsiemi di $A$ che non contengono nessun numero primo?`,
      r`Quanti sono i sottoinsiemi di $A$ che contengono esattamente due numeri primi e due numeri non primi?`,
      r`Vero o falso (e, come per tutte le domande, perché)? a) ogni elemento di $A$ è (primo o) prodotto di primi; b) detti $n$ il numero descritto in (ii) ed $m$ il numero descritto in (iii), $|\pw(A)|=n+m$.`],
    aiuti: [
      r`Non dimenticare $0$ e $1$, che non sono primi.`,
      r`«Contengono solo primi» vuol dire: sono parti di $A\cap\mathbb P$. E il vuoto?`,
      r`Per (v.b) pensa a un insieme come $\{2,4\}$.`],
    sol: [
      { r: r`$\{2,3,5,7\}$ e $\{0,1,4,6,8,9,10\}$.`, h: r`<p>$|A|=11$: quattro primi e sette non primi.</p>` },
      { r: r`$2^4=16$`, h: r`<p>Sono le parti di $\{2,3,5,7\}$, compresa $\varnothing$.</p>` },
      { r: r`$2^7=128$`, h: r`<p>Sono le parti di $\{0,1,4,6,8,9,10\}$, compresa $\varnothing$.</p>` },
      { r: r`$\binom42\cdot\binom72=126$`, h: r`<p>Due primi tra quattro e, indipendentemente, due non primi tra sette: $6\cdot21$.</p>` },
      { r: r`a) Falso. b) Falso.`, h: r`<p>a) $0$ e $1$ non sono primi né prodotti di primi.</p><p>b) $|\pw(A)|=2^{11}=2048$, mentre $n+m=144$: mancano tutti i sottoinsiemi con elementi dei due tipi, come $\{2,4\}$, e $\varnothing$ viene contato due volte.</p>` }],
    err: [r`Dimenticare lo $0$: $|A|=11$, non $10$.`],
    cap: [11, 12, 13]
  });

  E({
    id: "ct3", sez: "ct", src: "23-11-06", n: 3, tit: "Interi tra −9 e 9", liv: 2, min: 20,
    testo: r`<p>Sia $A=\{n\in\Z\mid|n|<10\}$. Esprimere (non calcolare):</p>`,
    punti: [
      r`il numero delle permutazioni di $A$;`,
      r`$\big|\{x\subseteq A\mid|x|=5\land x\meno\N=\{-1,-4\}\}\big|$;`,
      r`$\big|\{x\subseteq A\mid|x|=5\land|x\meno\N|=2\}\big|$;`,
      r`il numero delle $7$-ple di elementi di $A$ in cui appaiano interi negativi in esattamente due posizioni.`],
    aiuti: [
      r`Quanti elementi ha $A$? Conta separatamente negativi e naturali.`,
      r`$x\meno\N$ è l'insieme degli elementi negativi di $x$.`,
      r`Nelle $7$-ple conta l'ordine e sono ammesse ripetizioni: prima le posizioni, poi i valori.`],
    sol: [
      { r: r`$19!$`, h: r`<p>$A=\{-9,\dots,9\}$ ha $9$ negativi e $10$ naturali (c'è lo $0$): $19$ elementi.</p>` },
      { r: r`$\binom{10}3$`, h: r`<p>I due negativi sono già decisi; restano $3$ elementi da scegliere tra i $10$ naturali di $A$.</p>` },
      { r: r`$\binom92\cdot\binom{10}3$`, h: r`<p>Si scelgono due negativi tra $9$ e tre naturali tra $10$.</p>` },
      { r: r`$\binom72\cdot9^2\cdot10^5$`, h: r`<p>Le due posizioni dei negativi in $\binom72$ modi, $9$ scelte per ciascuna; nelle altre cinque posizioni $10$ scelte ciascuna.</p>` }],
    err: [r`Contare $18$ o $20$ elementi in $A$: lo $0$ c'è una volta sola e sta con i naturali.`, r`Usare $\binom92$ anche nelle $7$-ple: lì i negativi possono ripetersi.`],
    cap: [11, 12]
  });

  E({
    id: "ct4", sez: "ct", src: "26-03-05", n: 5, tit: "Cifre di un numero naturale", liv: 2, min: 20,
    testo: r`<p>Facendo riferimento alle rappresentazioni di un numero naturale in base $10$, indicare (non calcolare!):</p>`,
    punti: [
      r`quanti sono i numeri naturali minori di $10^6$ in cui la cifra $4$ appare esattamente tre volte;`,
      r`quanti sono i numeri naturali $n$ tali che $10^5\le n\le10^6$ le cui cifre sono tutte diverse tra loro.`],
    aiuti: [
      r`I naturali minori di $10^6$ corrispondono alle stringhe di sei cifre: basta aggiungere zeri davanti.`,
      r`Gli zeri davanti cambiano il numero di $4$?`,
      r`In (ii) i numeri hanno sei cifre: quante scelte per la prima? E per la seconda, visto che torna disponibile lo $0$? E $10^6$?`],
    sol: [
      { r: r`$\binom63\cdot9^3$`, h: r`<p>Ogni naturale minore di $10^6$ è una stringa di $6$ cifre, con eventuali zeri iniziali, che non cambiano il numero di $4$. Si scelgono le tre posizioni del $4$; le altre tre prendono una delle altre $9$ cifre.</p>` },
      { r: r`$9\cdot9\cdot8\cdot7\cdot6\cdot5=9\cdot\frac{9!}{4!}$`, h: r`<p>$10^6$ ha cifre ripetute, quindi non conta: restano i numeri di sei cifre. La prima non può essere $0$ ($9$ scelte); la seconda può essere $0$ ma non la prima ($9$ scelte); poi $8,7,6,5$.</p>` }],
    err: [r`Scrivere $\frac{10!}{4!}$ in (ii): così si contano anche i numeri che iniziano con $0$.`, r`Preoccuparsi degli zeri iniziali in (i): lì non danno fastidio, in (ii) sì.`],
    cap: [11, 12]
  });

  E({
    id: "ct5", sez: "ct", src: "25-06-19", n: 2, tit: "Primi in ℤ, anche negativi", liv: 1, min: 15,
    testo: r`<p>Sia $T=\{n\in\Z\mid-6\le n\le6\}$.</p>`,
    punti: [
      r`Tra i sottoinsiemi di $T$ che contengono solo numeri primi, determinare il numero di quelli di cardinalità $7$ e di quelli di cardinalità $4$.`,
      r`Determinare poi, tra i sottoinsiemi di $T$ a cui non appartengono numeri primi, il numero di quelli di cardinalità $7$ e di quelli di cardinalità $4$.`],
    aiuti: [
      r`In $\Z$ sono primi anche $-2$, $-3$, $-5$.`,
      r`$|T|=13$: se i primi sono $6$, i non primi sono …`],
    sol: [
      { r: r`Cardinalità $7$: $0$; cardinalità $4$: $\binom64=15$.`, h: r`<p>I numeri primi di $T$ in $\Z$ sono $\pm2,\pm3,\pm5$: sei. Con sei elementi non si fanno sottoinsiemi di sette; quelli di quattro sono $\binom64=15$.</p>` },
      { r: r`Cardinalità $7$: $1$; cardinalità $4$: $\binom74=35$.`, h: r`<p>I non primi sono $13-6=7$: $-6,-4,-1,0,1,4,6$. Di cardinalità $7$ c'è solo l'insieme intero; di cardinalità $4$ sono $\binom74=35$.</p>` }],
    err: [r`Contare solo i primi positivi: la definizione di numero primo del corso è in $\Z$.`, r`Dimenticare $0$, $1$, $-1$ tra i non primi.`],
    cap: [12, 13]
  });

  // ==================== ARITMETICA ====================
  E({
    id: "ar1", sez: "ar", src: "26-01-15", n: 5, tit: "Una potenza grande e un'equazione piccola", liv: 1, min: 12,
    testo: r`<p>Descrivere in modo esplicito l'insieme $\{n\in\N\mid15n\equiv_{25}(101)^{44}+4\}$.</p>`,
    punti: [r`L'insieme delle soluzioni in $\N$.`],
    aiuti: [
      r`Riduci prima la base: $101\equiv_{25}\,?$`,
      r`Resta $15n\equiv_{25}5$: dividi tutto per $5$, anche il modulo.`],
    sol: [
      { r: r`$\{2+5k\mid k\in\N\}=[2]_5\cap\N$`, h: r`<p>$101\equiv_{25}1$, quindi $101^{44}\equiv_{25}1$ e l'equazione diventa $15n\equiv_{25}5$. $\mcd(15,25)=5$ divide $5$: dividendo per $5$ si ottiene $3n\equiv_51$. L'inverso di $3$ modulo $5$ è $2$, quindi $n\equiv_52$.</p>` }],
    err: [r`Dividere per $5$ i due membri lasciando il modulo $25$.`, r`Dare come risposta $[2]_{25}$: si perdono $7,12,17,22,\dots$`],
    cap: [14, 15]
  });

  E({
    id: "ar2", sez: "ar", src: "24-01-15", n: 5, tit: "Invertibili in ℤ₂₀₂₄ e algoritmo di Euclide", liv: 2, min: 25,
    testo: r`<p>Rispondere alle seguenti domande.</p>`,
    punti: [
      r`Stabilire quali tra $[2027]_{2024}$, $[1024]_{2024}$, $[-2]_{2024}$ e $[10001!]_{2024}$ sono invertibili in $\Z_{2024}$ e quali sono divisori dello zero.`,
      r`Calcolare, utilizzando l'algoritmo euclideo, il massimo comun divisore positivo tra $209$ e $165$ e trovare quindi tutte le soluzioni delle equazioni congruenziali $209x\equiv_{165}14$ e $165x\equiv_{209}44$.`],
    aiuti: [
      r`$2024=2^3\cdot11\cdot23$. In $\Z_m$ ogni elemento o è invertibile o è un divisore dello zero.`,
      r`$10001!$ è il prodotto di tutti i numeri da $1$ a $10001$: c'è anche $2024$.`,
      r`$209=165+44$, $165=3\cdot44+33$, …`,
      r`Nella seconda equazione dividi per $11$: $15x\equiv_{19}4$.`],
    sol: [
      { r: r`Invertibile solo $[2027]$; divisori dello zero gli altri tre ($[10001!]=[0]$).`, h: r`<p>$[2027]_{2024}=[3]_{2024}$ e $\mcd(3,2024)=1$: invertibile (l'inverso è $[675]$, perché $3\cdot675=2025$). $1024=2^{10}$ e $\mcd(2^{10},2024)=8$: divisore dello zero ($1024\cdot253$ è multiplo di $2024=8\cdot253$). $\mcd(-2,2024)=2$: divisore dello zero ($-2\cdot1012=-2024$). $2024$ è uno dei fattori di $10001!$, quindi $[10001!]=[0]$, che è un divisore dello zero.</p>` },
      { r: r`$\mcd=11$; la prima non ha soluzioni; la seconda ha soluzioni $[18]_{19}$.`, h: r`<p>$209=1\cdot165+44$, $165=3\cdot44+33$, $44=1\cdot33+11$, $33=3\cdot11$: $\mcd(209,165)=11$.</p><p>$11\nmid14$: $209x\equiv_{165}14$ non ha soluzioni.</p><p>$11\mid44$: dividendo per $11$, $15x\equiv_{19}4$. L'inverso di $15$ modulo $19$ è $14$ ($15\cdot14=210=11\cdot19+1$), quindi $x\equiv_{19}56\equiv_{19}18$. Più in fretta: $165\cdot(-1)=-165=44-209$, quindi $-1$ è una soluzione, e $[-1]_{19}=[18]_{19}$.</p>` }],
    err: [r`Fermarsi a $x\equiv_{209}-1$: le soluzioni sono una classe modulo $209/11=19$.`],
    cap: [13, 14, 15]
  });

  E({
    id: "ar3", sez: "ar", src: "24-07-15", n: 2, tit: "Un'equazione con un parametro", liv: 2, min: 20,
    testo: r`<p>Stabilire per quali $c\in\{1,3,20,24,55,60\}$ l'equazione congruenziale $470x\equiv_{350}3c$ ha soluzioni in $\Z$ e, per ciascun tale $c$, fornire l'insieme delle soluzioni.</p>`,
    punti: [r`I valori di $c$ per cui ci sono soluzioni.`, r`Le soluzioni per ciascuno di quei valori.`],
    aiuti: [
      r`Riduci $470$ modulo $350$.`,
      r`Le soluzioni ci sono se e solo se $\mcd(470,350)$ divide $3c$.`,
      r`Dopo aver diviso per $10$ il modulo è $35$.`],
    sol: [
      { r: r`$c=20$ e $c=60$.`, h: r`<p>$470=350+120$, $350=2\cdot120+110$, $120=110+10$, $110=11\cdot10$: $\mcd(470,350)=10$. Serve $10\mid3c$, cioè $10\mid c$ ($10$ e $3$ sono coprimi): tra i valori dati, $20$ e $60$.</p>` },
      { r: r`$c=20$: $[18]_{35}$; $c=60$: $[19]_{35}$.`, h: r`<p>L'equazione è $120x\equiv_{350}3c$.</p><p>$c=20$: $120x\equiv_{350}60$, cioè $12x\equiv_{35}6$; $6$ è invertibile modulo $35$, quindi $2x\equiv_{35}1$ e $x\equiv_{35}18$.</p><p>$c=60$: $120x\equiv_{350}180$, cioè $12x\equiv_{35}18$, quindi $2x\equiv_{35}3$ e $x\equiv_{35}3\cdot18=54\equiv_{35}19$.</p>` }],
    err: [r`Dimenticare il $3$ davanti a $c$.`, r`Semplificare per $6$ senza dire che $6$ e $35$ sono coprimi.`],
    cap: [13, 15]
  });

  E({
    id: "ar4", sez: "ar", src: "23-11-06", n: 5, tit: "Almeno uno tra quattro valori", liv: 2, min: 20,
    testo: r`<p>Determinare l'insieme dei numeri interi $n$ tali che $16(1-n)\equiv_{36}12n+a$ per almeno un $a\in\{6,7,8,9\}$.</p>`,
    punti: [r`I valori di $a$ per cui l'equazione ha soluzioni.`, r`L'insieme degli $n$.`],
    aiuti: [
      r`Porta tutto nella forma $28n\equiv_{36}16-a$.`,
      r`$\mcd(28,36)=4$: per quali $a$ divide $16-a$?`,
      r`Resta $7n\equiv_92$.`],
    sol: [
      { r: r`Solo $a=8$.`, h: r`<p>$16-16n\equiv_{36}12n+a$ equivale a $28n\equiv_{36}16-a$. $\mcd(28,36)=4$, e $16-a$ vale $10,9,8,7$: solo $8$ è multiplo di $4$.</p>` },
      { r: r`$[8]_9$`, h: r`<p>$28n\equiv_{36}8$, dividendo per $4$: $7n\equiv_92$. L'inverso di $7$ modulo $9$ è $4$ ($28=3\cdot9+1$), quindi $n\equiv_98$. Verifica con $n=8$: $16\cdot(-7)=-112$ e $12\cdot8+8=104$; $104+112=216=6\cdot36$.</p>` }],
    err: [r`Risolvere quattro equazioni una per una: prima si scartano quelle senza soluzioni.`],
    cap: [15]
  });

  E({
    id: "ar5", sez: "ar", src: ["25-07-16", "25-02-20", "23-07-13"], tit: "Tre equazioni congruenziali da tre prove", liv: 2, min: 30,
    testo: r`<p>Determinare gli insiemi dei numeri interi $n$ che verificano ciascuna condizione.</p>`,
    punti: [
      r`$360n+3\equiv_{123}129n+45$ <span class="mut">(16 luglio 2025, es. 2)</span>`,
      r`$84n+5\equiv_{92}14n-1$ <span class="mut">(20 febbraio 2025, es. 6)</span>`,
      r`$111n$ è congruo a $11$ o a $12$ modulo $126$. Detto $A$ l'insieme trovato, quanti elementi ha $\{a\in A\mid0<a\le84\}$? <span class="mut">(13 luglio 2023, es. 5)</span>`],
    aiuti: [
      r`Primo passo sempre uguale: tutte le $n$ a sinistra, i numeri a destra, coefficiente ridotto modulo $m$.`,
      r`Secondo passo: MCD tra coefficiente e modulo, controllo che divida il termine noto, divisione di tutto.`,
      r`Terzo passo: inverso del coefficiente (algoritmo di Euclide, o a occhio usando coefficienti negativi piccoli).`],
    sol: [
      { r: r`$[30]_{41}$`, h: r`<p>$231n\equiv_{123}42$, cioè $108n\equiv_{123}42$. $\mcd(108,123)=3$ divide $42$: $36n\equiv_{41}14$. $36\equiv_{41}-5$, quindi $5n\equiv_{41}-14\equiv_{41}27$. L'inverso di $5$ modulo $41$ è $33$ ($165=4\cdot41+1$): $n\equiv_{41}27\cdot33=891\equiv_{41}30$.</p>` },
      { r: r`$[17]_{46}$`, h: r`<p>$70n\equiv_{92}-6$. $\mcd(70,92)=2$ divide $6$: $35n\equiv_{46}-3$. Euclide: $46=35+11$, $35=3\cdot11+2$, $11=5\cdot2+1$; risalendo $1=11-5\cdot2=16\cdot11-5\cdot35=16\cdot46-21\cdot35$. L'inverso di $35$ è $-21$, quindi $n\equiv_{46}63\equiv_{46}17$.</p>` },
      { r: r`$A=[16]_{42}$; $2$ elementi ($16$ e $58$).`, h: r`<p>$\mcd(111,126)=3$: $3\nmid11$, quindi $111n\equiv_{126}11$ non ha soluzioni. $111n\equiv_{126}12$ diventa $37n\equiv_{42}4$, cioè $-5n\equiv_{42}4$, $5n\equiv_{42}38$. L'inverso di $5$ modulo $42$ è $17$ ($85=2\cdot42+1$): $n\equiv_{42}38\cdot17=646\equiv_{42}16$. Tra $1$ e $84$ ci sono $16$ e $58$.</p>` }],
    err: [r`Non dividere il modulo quando si dividono i due membri.`, r`Sbagliare un segno portando $n$ a sinistra: fai sempre la verifica con la soluzione trovata.`],
    cap: [13, 15]
  });
})();
