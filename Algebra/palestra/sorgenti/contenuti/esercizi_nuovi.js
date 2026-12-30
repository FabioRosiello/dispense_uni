/* Esercizi della seconda parte della prova: qui le cinque prove nel nuovo formato (dal 16 giugno 2026).
   Ogni esercizio: {id, sez, src, n, tit, liv 1-3, min, testo, punti[], hasse?, aiuti[], sol[{r, h}], err[], cap[]}
   r = risposta breve, quella da riportare nello schema sintetico; h = svolgimento con le giustificazioni.
   hasse = {el, le(a, b), et?}: serve al costruttore del diagramma, al disegno della soluzione e alla verifica. */
const ESE = [];
const DP = (x, y) => x !== y && (y === 0 || (x !== 0 && y % x === 0));        // x divisore proprio di y (in N)
const cifre = n => String(Math.abs(n)).split("").map(Number);
(() => {
  const r = String.raw;
  const E = o => ESE.push(o);

  // ==================== 16 giugno 2026 ====================
  E({
    id: "n1", sez: "or", src: "26-06-16", n: 1, tit: "Un ordine con i quadrati in ℤ", liv: 2, min: 40,
    testo: r`<p>Sia $\sigma$ la relazione binaria in $\Z$ definita ponendo, per ogni $a,b\in\Z$, $$a\,\sigma\,b\sse\big(a=b\lor2a^2<b^2\big).$$</p>`,
    punti: [
      r`Provare che $\sigma$ è una relazione d'ordine e determinare in $(\Z,\sigma)$ gli eventuali minimo, massimo, elementi minimali, elementi massimali.`,
      r`$(\Z,\sigma)$ è un reticolo?`,
      r`Si disegni il diagramma di Hasse di $L=\{0,1,2,3,-3,4,5,100\}$, ordinato dalla relazione indotta da $\sigma$.`,
      r`Determinare, in $(L,\sigma)$, $\inf(\{4,5\})$.`,
      r`$(L,\sigma)$ è un reticolo? Se lo è, stabilire se è complementato, se ha sottoreticoli isomorfi al reticolo trirettangolo, se è distributivo, se è booleano.`],
    hasse: { el: [0, 1, 2, 3, -3, 4, 5, 100], le: (a, b) => a === b || 2 * a * a < b * b },
    aiuti: [
      r`Per antisimmetria e transitività concatena le disuguaglianze: da $2a^2<b^2$ e $2b^2<c^2$ segue $2a^2<b^2\le2b^2<c^2$.`,
      r`Per il reticolo guarda i «gemelli»: $a$ e $-a$ hanno lo stesso quadrato, quindi non sono mai confrontabili.`,
      r`Prima del disegno scrivi due righe, $a^2$ e $2a^2$, per tutti gli elementi di $L$: $a\,\sigma\,b$ se il $2a^2$ del primo è minore del $b^2$ del secondo.`,
      r`Il trirettangolo ha tre elementi a due a due non confrontabili: quante terne così ci sono in $L$?`],
    sol: [
      { r: r`È d'ordine. Minimo e unico minimale $0$; nessun massimale, nessun massimo.`, h: r`<p><b>Riflessiva</b>: $a=a$. <b>Antisimmetrica</b>: se $a\,\sigma\,b$ e $b\,\sigma\,a$ con $a\ne b$, allora $2a^2<b^2$ e $2b^2<a^2$, quindi $4a^2<2b^2<a^2$, assurdo. <b>Transitiva</b>: siano $a\,\sigma\,b$ e $b\,\sigma\,c$; se due dei tre sono uguali è ovvio, altrimenti $2a^2<b^2\le2b^2<c^2$, cioè $a\,\sigma\,c$.</p><p><b>Minimo</b>: se $b\ne0$ allora $2\cdot0^2=0<b^2$, quindi $0\,\sigma\,b$: $0$ è il minimo, ed è l'unico minimale.</p><p><b>Massimali</b>: per ogni $a$ sia $c=2|a|+1$: $c\ne a$ e $c^2=4a^2+4|a|+1>2a^2$, quindi $a\,\sigma\,c$ e $a$ non è massimale. Senza massimali non c'è massimo.</p>` },
      { r: r`No: $\{1,-1\}$ non ha estremo superiore.`, h: r`<p>$1$ e $-1$ non sono confrontabili ($2<1$ è falso), quindi un maggiorante $c$ di tutti e due è diverso da loro e verifica $2<c^2$, cioè $|c|\ge2$. Tra questi $2$ e $-2$ sono minimali: se $c\,\sigma\,2$ con $c\ne2$ allora $2c^2<4$, cioè $|c|\le1$. $2$ e $-2$ non sono confrontabili, quindi l'insieme dei maggioranti non ha minimo.</p>` },
      { r: r`Coperture: $0$–$1$, $1$–$2$, $2$–$3$, $2$–$(-3)$, $2$–$4$, $3$–$5$, $(-3)$–$5$, $5$–$100$, $4$–$100$.`, h: r`<div class="tw"><table class="t c"><tbody><tr><th>$a$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$\pm3$</td><td>$4$</td><td>$5$</td><td>$100$</td></tr><tr><th>$a^2$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$10000$</td></tr><tr><th>$2a^2$</th><td>$0$</td><td>$2$</td><td>$8$</td><td>$18$</td><td>$32$</td><td>$50$</td><td>$20000$</td></tr></tbody></table></div><p>Da qui: $3$ e $4$ non sono confrontabili ($18\not<16$), $4$ e $5$ nemmeno ($32\not<25$), mentre $3\,\sigma\,5$ ($18<25$) e $2$ sta sotto $\pm3$, $4$, $5$.</p>`, fig: 1 },
      { r: r`$2$`, h: r`<p>I minoranti di $4$ in $L$ sono $0,1,2,4$; quelli di $5$ sono $0,1,2,3,-3,5$. In comune: $0,1,2$, che ha massimo $2$.</p>` },
      { r: r`È un reticolo; non complementato; nessun trirettangolo; non distributivo; non booleano.`, h: r`<p><b>Reticolo</b>: le coppie non confrontabili sono $\{3,-3\}$, $\{3,4\}$, $\{-3,4\}$, $\{4,5\}$; l'inf è sempre $2$, i sup sono $5$, $100$, $100$, $100$.</p><p><b>Non complementato</b>: $1$ è confrontabile con tutti; un suo complemento $x$ avrebbe $\inf\{1,x\}=0$, quindi $x=0$, ma $\sup\{1,0\}=1\ne100$.</p><p><b>Trirettangolo</b>: servono tre elementi a due a due non confrontabili con a due a due lo stesso inf e lo stesso sup. L'unica terna di elementi a due a due non confrontabili è $\{3,-3,4\}$, ma $\sup\{3,-3\}=5$ e $\sup\{3,4\}=100$: non ce ne sono.</p><p><b>Non distributivo</b>: $\{2,3,5,4,100\}$ è un sottoreticolo pentagonale ($3\,\sigma\,5$, e $4$ ha con tutti e due inf $2$ e sup $100$). Quindi non è nemmeno booleano.</p>` }],
    err: [r`Dimenticare $-3$: ha lo stesso quadrato di $3$, quindi sta alla stessa altezza e ha gli stessi collegamenti.`, r`Rispondere «non ci sono trirettangoli, quindi è distributivo»: bisogna escludere anche il pentagonale.`, r`Collegare $0$ con $2$ o $1$ con $3$: sono in relazione, ma c'è un elemento in mezzo.`],
    cap: [9, 16, 17, 18]
  });

  E({
    id: "n2", sez: "op", src: "26-06-16", n: 2, tit: "a ∗ b = a − 6b in ℤ₂₁", liv: 2, min: 40,
    testo: r`<p>Sia $*$ l'operazione binaria definita in $\Z_{21}$ da: $\forall a,b\in\Z_{21}\,(a*b=a-\ba6b)$.</p>`,
    punti: [
      r`Stabilire se $*$ è commutativa e se è associativa.`,
      r`Determinare gli eventuali elementi neutri (anche a sinistra o a destra) di $(\Z_{21},*)$. Che tipo di struttura (semigruppo, monoide, gruppo, nessuna di queste) è $(\Z_{21},*)$?`,
      r`Elencare gli elementi dell'insieme $A$ degli idempotenti in $(\Z_{21},*)$.`,
      r`$A$ è una parte chiusa di $(\Z_{21},*)$? Se lo è, che tipo di struttura è $(A,*)$?`,
      r`$\ba2$ è cancellabile (a sinistra e/o a destra) in $(\Z_{21},*)$?`,
      r`L'applicazione $x\in\Z_{21}\mapsto\ba2*x+\ba3\in\Z_{21}$ è iniettiva?`,
      r`L'ordinaria operazione di moltiplicazione in $\Z_{21}$ è distributiva (a sinistra e/o a destra) rispetto a $*$?`,
      r`Per quali interi $c$ esiste $n\in\Z$ tale che $\ba c*\ba n=\ba5$?`,
      r`Determinare gli interi $n$ tali che $\ba5\,\ba n*\ba2=\ba{11}$.`],
    aiuti: [
      r`Associatività: sviluppa $(a*b)*c$ e $a*(b*c)$ e fai la differenza. Che cosa vale $42$ in $\Z_{21}$?`,
      r`Neutro a destra: $a-\ba6r=a$. Neutro a sinistra: $l-\ba6b=b$ per <b>ogni</b> $b$; prova $b=\ba0$ e $b=\ba1$.`,
      r`$\ba6x=\ba0$ in $\Z_{21}$ se e solo se $7\mid x$: questa equazione torna in quasi tutti i punti.`,
      r`(viii) e (ix) sono equazioni congruenziali: scrivile con $\equiv_{21}$.`],
    sol: [
      { r: r`Non commutativa; associativa.`, h: r`<p>$\ba1*\ba0=\ba1$ e $\ba0*\ba1=-\ba6=\ba{15}$: non è commutativa.</p><p>$(a*b)*c=a-\ba6b-\ba6c$, $a*(b*c)=a-\ba6(b-\ba6c)=a-\ba6b+\ba{36}c$. La differenza è $\ba{42}c=\ba0$ perché $42=2\cdot21$: è associativa.</p>` },
      { r: r`Neutri a destra $\ba0,\ba7,\ba{14}$; nessuno a sinistra; semigruppo.`, h: r`<p><b>A destra</b>: $a-\ba6r=a$ se e solo se $\ba6r=\ba0$, cioè $21\mid6r$, cioè $7\mid2r$, cioè $7\mid r$: $\ba0,\ba7,\ba{14}$.</p><p><b>A sinistra</b>: $l-\ba6b=b$ per ogni $b$ vuol dire $l=\ba7b$ per ogni $b$; con $b=\ba0$ viene $l=\ba0$, con $b=\ba1$ viene $l=\ba7$: impossibile.</p><p>È associativa e senza neutro: un semigruppo (non commutativo), non un monoide.</p>` },
      { r: r`$A=\{\ba0,\ba7,\ba{14}\}$`, h: r`<p>$a*a=a$ vuol dire $a-\ba6a=a$, cioè $\ba6a=\ba0$: gli stessi elementi del punto precedente.</p>` },
      { r: r`Sì; semigruppo non commutativo, non monoide.`, h: r`<p>Se $a,b\in A$, $\ba6b=\ba0$ e quindi $a*b=a\in A$. In $A$ l'operazione è $a*b=a$: è associativa, non commutativa, ogni elemento è neutro a destra e nessuno è neutro a sinistra. È un semigruppo.</p>` },
      { r: r`A destra sì, a sinistra no.`, h: r`<p><b>A destra</b>: $x*\ba2=y*\ba2$ dà $x-\ba{12}=y-\ba{12}$, quindi $x=y$.</p><p><b>A sinistra</b>: $\ba2*x=\ba2*y$ dà $\ba6x=\ba6y$, che non obbliga $x=y$: $\ba2*\ba0=\ba2=\ba2*\ba7$ con $\ba0\ne\ba7$.</p>` },
      { r: r`No.`, h: r`<p>È $x\mapsto\ba5-\ba6x$, e $\ba0$ e $\ba7$ hanno tutti e due immagine $\ba5$. (È lo stesso motivo per cui $\ba2$ non è cancellabile a sinistra.)</p>` },
      { r: r`Sì, da tutti e due i lati.`, h: r`<p>$c\,(a*b)=c\,(a-\ba6b)=ca-\ba6(cb)=(ca)*(cb)$. La moltiplicazione è commutativa, quindi vale anche dall'altro lato.</p>` },
      { r: r`$c\equiv_32$, cioè $c\in[2]_3$.`, h: r`<p>$\ba c*\ba n=\ba5$ vuol dire $c-6n\equiv_{21}5$, cioè $6n\equiv_{21}c-5$. $\mcd(6,21)=3$: ci sono soluzioni se e solo se $3\mid c-5$, cioè $c\equiv_35\equiv_32$.</p>` },
      { r: r`$n\in[13]_{21}$`, h: r`<p>$\ba5\,\ba n*\ba2=\ba5\,\ba n-\ba{12}=\ba{11}$ dà $5n\equiv_{21}23\equiv_{21}2$. L'inverso di $5$ modulo $21$ è $17$ ($85=4\cdot21+1$), quindi $n\equiv_{21}34\equiv_{21}13$. Verifica: $5\cdot13=65=3\cdot21+2$.</p>` }],
    err: [r`Concludere «non è associativa» perché $-6c$ e $+36c$ sembrano diversi: in $\Z_{21}$ sono uguali.`, r`Cercare un neutro a sinistra che dipende da $b$: il neutro deve andar bene per tutti i $b$.`, r`Scrivere «monoide» perché ci sono dei neutri a destra: serve un neutro da tutti e due i lati.`],
    cap: [6, 7, 14, 15]
  });

  // ==================== 9 luglio 2026 ====================
  E({
    id: "n3", sez: "eq", src: "26-07-09", n: 2, tit: "Tre relazioni tra applicazioni", liv: 2, min: 30,
    testo: r`<p>Siano $A=\{n\in\N\mid n<8\}$ e $B:=\{n\in\N\mid n<10\}$; sia $M$ l'insieme delle applicazioni da $A$ a $B$. In $M$ si considerino le relazioni binarie $\alpha$, $\beta$ e $\gamma$ definite dall'essere, per ogni $f,g\in M$:</p><p>$f\,\alpha\,g\sse(f(0)=g(1))$,<br>$f\,\beta\,g\sse(f(0)=g(0)\land f(1)=g(1))$,<br>$f\,\gamma\,g\sse(f(0)=g(0)\lor f(1)=g(1))$.</p>`,
    punti: [
      r`Di ciascuna delle tre, si stabilisca se è o non è una relazione di equivalenza.`,
      r`Fissata e chiamata $\sigma$ una tra $\alpha$, $\beta$ e $\gamma$ che sia di equivalenza, e detta $c$ l'applicazione costante $x\in A\mapsto3\in B$, si descriva $[c]_\sigma$, indicando quanti elementi ha e quanti tra essi sono applicazioni iniettive.`,
      r`Esiste $f\in M$ tale che $|[f]_\sigma|\ne|[c]_\sigma|$?`,
      r`Esprimere (non calcolare) $|M/\sigma|$.`],
    aiuti: [
      r`Prova prima la riflessività: che cosa dice $f\,\alpha\,f$?`,
      r`$\beta$ è il nucleo di un'applicazione: quale? ($f\mapsto$ …)`,
      r`Per $\gamma$ cerca tre applicazioni che cambiano una coordinata alla volta.`,
      r`Le applicazioni in $[c]_\sigma$ hanno due valori obbligati; gli altri sei argomenti sono liberi.`],
    sol: [
      { r: r`$\alpha$ no, $\beta$ sì, $\gamma$ no.`, h: r`<p><b>$\alpha$</b> non è riflessiva: $f\,\alpha\,f$ vuol dire $f(0)=f(1)$, falso per esempio se $f(0)=0$ e $f(1)=1$.</p><p><b>$\beta$</b> è il nucleo di equivalenza dell'applicazione $f\in M\mapsto(f(0),f(1))\in B\times B$, quindi è di equivalenza.</p><p><b>$\gamma$</b> è riflessiva e simmetrica ma non transitiva: siano $f,g,h$ con $(f(0),f(1))=(0,0)$, $(g(0),g(1))=(0,1)$, $(h(0),h(1))=(1,1)$. Allora $f\,\gamma\,g$ e $g\,\gamma\,h$, ma $f$ e $h$ sono diverse sia in $0$ sia in $1$.</p>` },
      { r: r`$\{f\in M\mid f(0)=f(1)=3\}$: $10^6$ elementi, nessuno iniettivo.`, h: r`<p>$\sigma=\beta$. $[c]_\beta=\{f\in M\mid f(0)=3\land f(1)=3\}$. Restano liberi i valori su $2,3,\dots,7$: sono $6$ argomenti con $10$ scelte ciascuno, quindi $10^6$. Nessuna di queste applicazioni è iniettiva, perché $f(0)=f(1)$.</p>` },
      { r: r`No.`, h: r`<p>Per ogni $f$, $[f]_\beta$ è formata dalle $g$ che hanno gli stessi due valori di $f$ in $0$ e in $1$: gli altri sei sono liberi, quindi $|[f]_\beta|=10^6$ sempre.</p>` },
      { r: r`$10^2$`, h: r`<p>Le classi corrispondono ai valori dell'applicazione $f\mapsto(f(0),f(1))$, che è suriettiva su $B\times B$: sono $10\cdot10$. Controllo: $|M|=10^8=10^2\cdot10^6$.</p>` }],
    err: [r`Dire che $\gamma$ è di equivalenza perché «assomiglia» a $\beta$: con «o» la transitività di solito cade.`, r`Contare $10^8$ elementi in $[c]_\sigma$, dimenticando i due valori fissati.`],
    cap: [8, 5, 11]
  });

  E({
    id: "n4", sez: "fn", src: "26-07-09", n: 3, tit: "Un'applicazione data con la tabella", liv: 2, min: 40,
    testo: r`<p>Sia $A=\{n\in\N\mid0<n\le10\}$ e sia $f\colon A\to A$ l'applicazione definita dalla tabella</p><div class="tw"><table class="t c"><tbody><tr><th>$x$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr><tr><th>$f(x)$</th><td>$2$</td><td>$3$</td><td>$1$</td><td>$5$</td><td>$6$</td><td>$5$</td><td>$6$</td><td>$8$</td><td>$8$</td><td>$9$</td></tr></tbody></table></div><p>Per ogni $n\in\N$, poniamo $f^0=\id_A$ e $f^{n+1}=f\circ f^n$.</p>`,
    punti: [
      r`Determinare $\im{f}(A)$ e, per ogni $a\in A$, determinare $\ant{f}(\{a\})$.`,
      r`Stabilire se $f$ è iniettiva e se è suriettiva. Stabilire inoltre se esiste un'applicazione $g\colon A\to A$ tale che $f\circ g=\id_A$, e se esiste un'applicazione $h\colon A\to A$ tale che $h\circ f=\id_A$.`,
      r`Determinare gli elementi fissati (cioè mandati in sé stessi) da $f$, gli elementi fissati da $f^2$ e gli elementi fissati da $f^3$.`,
      r`Posto $C=\im{f^2}(A)$, provare che $\im{f}(C)=C$. Stabilire se l'applicazione $C\to C$ indotta per restrizione da $f$ è biettiva e, in caso affermativo, scriverne l'inversa.`,
      r`Determinare i sottoinsiemi $S$ di $A$ tali che $\im{f}(S)=S$. Esprimere, senza calcolarlo, il numero di tali sottoinsiemi.`],
    aiuti: [
      r`Disegna le frecce $x\to f(x)$: si vedono subito i cicli $1\to2\to3\to1$, $5\to6\to5$, $8\to8$ e le «code» che ci finiscono dentro.`,
      r`Sezione ($f\circ g=\id$) se e solo se suriettiva; retrazione ($h\circ f=\id$) se e solo se iniettiva.`,
      r`Un elemento è fissato da $f^k$ se sta su un ciclo la cui lunghezza divide $k$.`,
      r`Se $\im{f}(S)=S$, allora $S=\im{f^2}(S)\subseteq C$: basta lavorare dentro $C$.`],
    sol: [
      { r: r`$\im{f}(A)=\{1,2,3,5,6,8,9\}$; antiimmagini di $1,\dots,10$: $\{3\},\{1\},\{2\},\varnothing,\{4,6\},\{5,7\},\varnothing,\{8,9\},\{10\},\varnothing$.`, h: r`<p>L'immagine si legge sulla seconda riga della tabella: $\{1,2,3,5,6,8,9\}$. Per $\ant{f}(\{a\})$ si cercano le colonne in cui sotto c'è $a$: $\ant{f}(\{1\})=\{3\}$, $\ant{f}(\{2\})=\{1\}$, $\ant{f}(\{3\})=\{2\}$, $\ant{f}(\{5\})=\{4,6\}$, $\ant{f}(\{6\})=\{5,7\}$, $\ant{f}(\{8\})=\{8,9\}$, $\ant{f}(\{9\})=\{10\}$, e $\ant{f}(\{4\})=\ant{f}(\{7\})=\ant{f}(\{10\})=\varnothing$.</p>` },
      { r: r`Né iniettiva né suriettiva; non esistono né $g$ né $h$.`, h: r`<p>$f(4)=f(6)=5$: non è iniettiva. $4\notin\im{f}(A)$: non è suriettiva. $f\circ g=\id_A$ obbligherebbe $f$ a essere suriettiva; $h\circ f=\id_A$ la obbligherebbe a essere iniettiva. Quindi non esistono.</p>` },
      { r: r`$f$: $\{8\}$; $f^2$: $\{5,6,8\}$; $f^3$: $\{1,2,3,8\}$.`, h: r`<p>$f(x)=x$ solo per $x=8$. $f^2(5)=f(6)=5$ e $f^2(6)=f(5)=6$, oltre a $8$. $f^3$ fissa $1,2,3$ perché $1\to2\to3\to1$, oltre a $8$; invece $f^3(5)=6$. Gli altri elementi non stanno su nessun ciclo.</p>` },
      { r: r`Biettiva; inversa: $1\mapsto3$, $2\mapsto1$, $3\mapsto2$, $5\mapsto6$, $6\mapsto5$, $8\mapsto8$.`, h: r`<p>$C=\im{f}(\{1,2,3,5,6,8,9\})=\{2,3,1,6,5,8\}=\{1,2,3,5,6,8\}$. $\im{f}(C)=\{2,3,1,6,5,8\}=C$.</p><p>La restrizione $C\to C$ è suriettiva e $C$ è finito, quindi è biettiva. L'inversa si ottiene girando le frecce.</p>` },
      { r: r`Le unioni di alcuni tra $\{1,2,3\}$, $\{5,6\}$, $\{8\}$: sono $2^3$.`, h: r`<p>Se $\im{f}(S)=S$ allora $S=\im{f}(\im{f}(S))\subseteq\im{f^2}(A)=C$. Dentro $C$ la $f$ è una permutazione con cicli $1\to2\to3\to1$, $5\to6\to5$, $8\to8$. Se $S$ contiene un elemento di un ciclo, contiene anche la sua immagine e quindi tutto il ciclo; viceversa ogni unione di cicli va bene. Si sceglie se prendere o no ciascuno dei tre cicli: $2^3$ insiemi, compreso $\varnothing$.</p>` }],
    err: [r`Confondere $\ant{f}(\{a\})$ con l'inversa: l'antiimmagine c'è sempre, anche se $f$ non è biettiva, ed è un insieme.`, r`Dimenticare le antiimmagini vuote o il sottoinsieme $S=\varnothing$.`],
    cap: [5, 11]
  });

  // ==================== 28 luglio 2026 ====================
  E({
    id: "n5", sez: "eq", src: "26-07-28", n: 1, tit: "6 divide a − b oppure a + b", liv: 2, min: 30,
    testo: r`<p>Si definisca in $\Z$ la relazione binaria $\rho$ ponendo, per ogni $a,b\in\Z$, $a\,\rho\,b$ se e solo se $6$ divide (almeno) uno tra $a-b$ e $a+b$.</p>`,
    punti: [
      r`$\rho$ è una relazione di equivalenza?`,
      r`Se lo è: descrivere esplicitamente $[8]_\rho$ e $[3]_\rho$;`,
      r`calcolare $|\Z/\rho|$.`,
      r`Infine, in ciascun caso, stabilire per quali interi $n$ la relazione binaria $\sigma_n$ definita in $\Z$ ponendo, per ogni $a,b\in\Z$, $a\,\sigma_n\,b$ se e solo se $n$ divide (almeno) uno tra $a-b$ e $a+b$ è di equivalenza.`],
    aiuti: [
      r`Riscrivi la relazione: $a\equiv_6b$ oppure $a\equiv_6-b$.`,
      r`Per la transitività ci sono quattro casi, ma il segno complessivo è sempre $+$ o $-$.`,
      r`$[8]_\rho$ è unione di due classi di resto modulo $6$; $[3]_\rho$ di una sola. Perché?`,
      r`Nella dimostrazione hai usato qualcosa di speciale del numero $6$?`],
    sol: [
      { r: r`Sì.`, h: r`<p>$a\,\rho\,b$ vuol dire $a\equiv_6b$ oppure $a\equiv_6-b$.</p><p><b>Riflessiva</b>: $6\mid a-a=0$. <b>Simmetrica</b>: $a-b$ e $b-a$ sono opposti, $a+b=b+a$. <b>Transitiva</b>: se $a\equiv_6\pm b$ e $b\equiv_6\pm c$, sostituendo si ottiene $a\equiv_6c$ oppure $a\equiv_6-c$.</p>` },
      { r: r`$[8]_\rho=[2]_6\cup[4]_6$, $[3]_\rho=[3]_6$.`, h: r`<p>$[a]_\rho=[a]_6\cup[-a]_6$. $[8]_6=[2]_6$ e $[-8]_6=[4]_6$, diverse; $[-3]_6=[3]_6$, quindi per $3$ la classe è una sola.</p>` },
      { r: r`$4$`, h: r`<p>Si accoppia ogni classe modulo $6$ con la sua opposta: $[0]_6$, $[1]_6\cup[5]_6$, $[2]_6\cup[4]_6$, $[3]_6$. Sono $4$.</p>` },
      { r: r`Per ogni $n\in\Z$.`, h: r`<p>La dimostrazione del punto (i) non usa nessuna proprietà di $6$: con $n$ al posto di $6$ funziona allo stesso modo. Vale anche per $n=0$, dove $0\mid x$ vuol dire $x=0$ e la relazione diventa $a=\pm b$.</p>` }],
    err: [r`Rispondere «no» perché c'è un «oppure»: qui la transitività regge, ma va dimostrata.`, r`Dimenticare $[4]_6$ in $[8]_\rho$ oppure contare $6$ classi.`],
    cap: [8, 13, 14]
  });

  E({
    id: "n6", sez: "op", src: "26-07-28", n: 2, tit: "Un anello su ℤ × ℤ", liv: 3, min: 45,
    testo: r`<p>Si definiscano in $A=\Z\times\Z$ le operazioni binarie $\oplus$ e $*$ ponendo, per ogni $a,b,\alpha,\beta\in\Z$: $$(a,\alpha)\oplus(b,\beta)=(a+b,\alpha+\beta)$$ $$(a,\alpha)*(b,\beta)=(ab,a\beta+b\alpha).$$</p>`,
    punti: [
      r`Assumendo come noto che $(A,\oplus,*)$ sia un anello, stabilire se è commutativo, se è unitario (nel caso: con quale unità?), se è booleano;`,
      r`se, in $(A,\oplus,*)$, l'elemento $(3,0)$ è un divisore dello zero, se è cancellabile, se è invertibile;`,
      r`se $(A,\oplus,*)$ è un dominio di integrità e se è un campo;`,
      r`se $\Z\times2\Z$ costituisce un sottoanello di $(A,\oplus,*)$ e se ne costituisce un sottoanello unitario.`,
      r`Verificare se, effettivamente, $(A,\oplus,*)$ è o non è un anello.`],
    nomi: ["i.a", "i.b", "i.c", "i.d", "ii"],
    aiuti: [
      r`L'unità $(u,v)$ deve verificare $(u,v)*(a,\alpha)=(a,\alpha)$ per ogni $(a,\alpha)$: scrivi le due coordinate.`,
      r`Divisore dello zero: esiste $(b,\beta)\ne(0,0)$ con $(3,0)*(b,\beta)=(0,0)$? Cancellabile e divisore dello zero sono legati.`,
      r`Calcola $(0,1)*(0,1)$.`,
      r`Pensa ad $(a,\alpha)$ come ad «$a+\alpha\varepsilon$» con $\varepsilon^2=0$: il prodotto è quello, e l'associatività si controlla sviluppando.`],
    sol: [
      { r: r`Commutativo; unità $(1,0)$; non booleano.`, h: r`<p><b>Commutativo</b>: $(b,\beta)*(a,\alpha)=(ba,b\alpha+a\beta)$, la stessa coppia.</p><p><b>Unità</b>: $(u,v)*(a,\alpha)=(ua,u\alpha+av)$ deve essere $(a,\alpha)$ per ogni $a,\alpha$: serve $u=1$ e $v=0$. L'unità è $(1,0)$.</p><p><b>Non booleano</b>: $(2,0)*(2,0)=(4,0)\ne(2,0)$.</p>` },
      { r: r`Non è divisore dello zero; cancellabile; non invertibile.`, h: r`<p>$(3,0)*(b,\beta)=(3b,3\beta)$, che è $(0,0)$ solo per $b=\beta=0$: non è un divisore dello zero, quindi è cancellabile. Non è invertibile: $(3b,3\beta)=(1,0)$ chiederebbe $3b=1$ in $\Z$.</p>` },
      { r: r`Né dominio di integrità né campo.`, h: r`<p>$(0,1)*(0,1)=(0,0)$ con $(0,1)\ne(0,0)$: c'è un divisore dello zero non nullo. Non è un dominio di integrità, quindi non è un campo.</p>` },
      { r: r`Sottoanello sì, e unitario.`, h: r`<p>$\Z\times2\Z$ è chiuso rispetto alla differenza: $(a,2h)\ominus(b,2k)=(a-b,2(h-k))$; e al prodotto: $(a,2h)*(b,2k)=(ab,2(ak+bh))$. Contiene l'unità $(1,0)$, quindi è un sottoanello unitario.</p>` },
      { r: r`È un anello.`, h: r`<p>$(A,\oplus)$ è un gruppo abeliano: l'operazione è coordinata per coordinata, il neutro è $(0,0)$ e l'opposto di $(a,\alpha)$ è $(-a,-\alpha)$.</p><p><b>$*$ è associativa</b>: $\big((a,\alpha)*(b,\beta)\big)*(c,\gamma)=(ab,a\beta+b\alpha)*(c,\gamma)=(abc,ab\gamma+ac\beta+bc\alpha)$ e $(a,\alpha)*(bc,b\gamma+c\beta)=(abc,ab\gamma+ac\beta+bc\alpha)$.</p><p><b>Distributiva</b>: $(a,\alpha)*(b+c,\beta+\gamma)=(ab+ac,a\beta+a\gamma+b\alpha+c\alpha)=(a,\alpha)*(b,\beta)\oplus(a,\alpha)*(c,\gamma)$; dall'altro lato vale per commutatività.</p>` }],
    err: [r`Prendere $(1,1)$ come unità: con questo prodotto $(1,1)*(a,\alpha)=(a,\alpha+a)$.`, r`Dire che $(3,0)$ è invertibile perché $3\ne0$: siamo in $\Z$, non in $\Q$.`],
    cap: [6, 7]
  });

  // ==================== 3 settembre 2026 ====================
  E({
    id: "n7", sez: "or", src: "26-09-03", n: 1, tit: "Una divisibilità con quozienti proibiti", liv: 3, min: 45,
    testo: r`<p>Sia $P=\{2,3,5,7\}$ e sia $\rho$ la relazione d'ordine definita in $\Z$ da: per ogni $a,b\in\Z$, $a\,\rho\,b$ se e solo se $(\exists c\in\N\meno P)(b=ac)$.</p>`,
    punti: [
      r`Descrivere esplicitamente gli (eventuali) minimo, massimo, elementi minimali, elementi massimali in $(\Z,\rho)$.`,
      r`$(\Z,\rho)$ è un reticolo?`,
      r`Posto $X=\{8,12\}$, descrivere esplicitamente gli insiemi $A=X^\downarrow$ dei minoranti e $B=X^\uparrow$ dei maggioranti di $X$ in $(\Z,\rho)$ e, se esistono, $\inf X$ e $\sup X$.`,
      r`Sia $L=\{0,1,4,8,11,12,16,32\}$. Disegnare il diagramma di Hasse di $(L,\rho)$, stabilire se questo ultimo è un reticolo e, nel caso lo sia, se è complementato, distributivo, booleano.`],
    hasse: { el: [0, 1, 4, 8, 11, 12, 16, 32], le: (a, b) => b === 0 || (a !== 0 && b % a === 0 && b / a >= 0 && ![2, 3, 5, 7].includes(b / a)) },
    aiuti: [
      r`I quozienti ammessi sono $0,1,4,6,8,9,10,11,\dots$: $c$ non è mai negativo, quindi $a$ e $b$ non nulli in relazione hanno lo stesso segno.`,
      r`$b\ne0$ non è minimale se si può scrivere $b=ac$ con $c\ge4$, $c\ne5,7$. Prova a prendere $c=|b|$.`,
      r`Maggioranti di $\{8,12\}$: sono multipli $24k$ con $k\ge0$, ma i quozienti $3k$ e $2k$ devono essere ammessi.`,
      r`Per il diagramma scrivi tutti i quozienti: $16:4=4$ sì, $32:16=2$ no, $32:8=4$ sì, $12:4=3$ no…`],
    sol: [
      { r: r`Massimo $0$ (unico massimale); minimali $\pm1,\pm2,\pm3,\pm5,\pm7$; nessun minimo.`, h: r`<p><b>Massimo</b>: $0=a\cdot0$ e $0\in\N\meno P$, quindi $a\,\rho\,0$ per ogni $a$: $0$ è il massimo, dunque l'unico massimale.</p><p><b>Minimali</b>: $0$ non lo è. Se $b\ne0$ e $|b|\notin\{1,2,3,5,7\}$, allora $c=|b|$ è un quoziente ammesso e $b=(\pm1)\cdot|b|$: $b$ ha sotto di sé $1$ o $-1$, quindi non è minimale. Se invece $|b|\in\{1,2,3,5,7\}$, i divisori naturali di $b$ sono $1$ e $|b|$, e $|b|$ o è $1$ o è proibito: l'unico $a$ con $a\,\rho\,b$ è $b$. I minimali sono dieci, $\pm1,\pm2,\pm3,\pm5,\pm7$, quindi il minimo non c'è.</p>` },
      { r: r`No: $\{1,-1\}$ non ha minoranti.`, h: r`<p>$1$ e $-1$ sono minimali diversi: l'unico minorante di $1$ è $1$, l'unico di $-1$ è $-1$. Non ci sono minoranti comuni, quindi non esiste $\inf\{1,-1\}$.</p>` },
      { r: r`$A=\{1,2\}$; $B=\{24k\mid k\in\N\meno\{1\}\}$; non esistono né $\inf X$ né $\sup X$.`, h: r`<p><b>Minoranti</b> di $8$: $8=a\cdot c$ con $c\in\{1,4,8\}$, quindi $a\in\{8,2,1\}$. Di $12$: $c\in\{1,4,6,12\}$, quindi $a\in\{12,3,2,1\}$. In comune $A=\{1,2\}$. $1$ e $2$ non sono confrontabili ($2=1\cdot2$ e $2\in P$), quindi $A$ non ha massimo e $\inf X$ non esiste.</p><p><b>Maggioranti</b>: devono essere multipli di $8$ e di $12$ con quoziente naturale, cioè $24k$ con $k\in\N$, e i quozienti $24k:8=3k$ e $24k:12=2k$ non devono stare in $P$. $3k\in P$ solo per $k=1$, $2k\in P$ solo per $k=1$: $B=\{24k\mid k\in\N\meno\{1\}\}=\{0,48,72,96,\dots\}$. Un minimo di $B$ dovrebbe essere diverso da $0$ (che è il massimo) e dividere sia $48$ sia $72$, quindi essere $\le24$: non c'è. $\sup X$ non esiste.</p>` },
      { r: r`Coperture: $1$–$4$, $1$–$8$, $1$–$11$, $1$–$12$, $4$–$16$, $4$–$32$, $8$–$32$, $16$–$0$, $32$–$0$, $11$–$0$, $12$–$0$. Reticolo complementato, non distributivo, non booleano.`, h: r`<p>$4$ e $8$, $4$ e $12$, $8$ e $16$, $16$ e $32$ non sono in relazione: i quozienti sono $2$ o $3$.</p><p><b>Reticolo</b>: minimo $1$, massimo $0$; le coppie non confrontabili con inf e sup diversi da quelli ovvi sono $\{4,8\}$, con sup $32$, e $\{16,32\}$, con inf $4$. Tutte le altre hanno inf $1$ e sup $0$.</p><p><b>Complementato</b>: $11$ è un complemento di $4,8,12,16,32$, e $12$ lo è di $11$.</p><p><b>Non distributivo</b>: $4$ ha due complementi, $11$ e $12$; oppure $\{1,4,16,11,0\}$ è un sottoreticolo pentagonale. Quindi non è booleano.</p>`, fig: 1 }],
    err: [r`Trattarla come la divisibilità usuale: $4\,\rho\,8$ è falso.`, r`Mettere $24$ tra i maggioranti: $24:8=3$ e $3\in P$.`, r`Dimenticare i negativi tra i minimali.`],
    cap: [9, 13, 16, 17, 18]
  });

  E({
    id: "n8", sez: "ct", src: "26-09-03", n: 2, tit: "Stringhe con cifre e altri caratteri", liv: 2, min: 25,
    testo: r`<p>Siano $A=\{n\in\N\mid n<10\}$, $B=\{n\in\N\mid10\le n<15\}$ e $C=A\cup B$. Siano:</p><ul><li>$S$ l'insieme delle stringhe di lunghezza $12$ nell'alfabeto $C$,</li><li>$T$ l'insieme delle stringhe in $S$ in cui i primi sette caratteri appartengano ad $A$ ed i rimanenti cinque a $B$,</li><li>$U$ l'insieme delle stringhe in $S$ in cui esattamente sette dei dodici caratteri (in posizioni arbitrarie) appartengano ad $A$,</li><li>$V$ l'insieme delle stringhe in $U$ in cui i caratteri appartenenti ad $A$ siano a due a due distinti,</li><li>$W$ l'insieme delle stringhe in $U$ in cui appaia esattamente due volte il carattere $4$.</li></ul><p>Esprimere (non calcolare!) $|S|$, $|T|$, $|U|$, $|V|$, $|W|$.</p>`,
    punti: [r`$|S|$`, r`$|T|$`, r`$|U|$`, r`$|V|$`, r`$|W|$`],
    aiuti: [
      r`$|A|=10$, $|B|=5$, $|C|=15$. In $T$ le posizioni sono già decise.`,
      r`In $U$ bisogna prima scegliere quali sette posizioni tra dodici sono occupate da elementi di $A$.`,
      r`In $V$ i sette caratteri di $A$ sono distinti: è il numero di applicazioni iniettive da un insieme di $7$ elementi in uno di $10$.`,
      r`In $W$ il $4$ può stare solo nelle posizioni di $A$: scegli in quali due, poi riempi le altre cinque con cifre diverse da $4$.`],
    sol: [
      { r: r`$15^{12}$`, h: r`<p>$12$ posizioni, $15$ scelte per ognuna.</p>` },
      { r: r`$10^7\cdot5^5$`, h: r`<p>$10$ scelte per ognuna delle prime sette posizioni, $5$ per ognuna delle ultime cinque.</p>` },
      { r: r`$\binom{12}7\cdot10^7\cdot5^5$`, h: r`<p>Si scelgono le sette posizioni per $A$ in $\binom{12}7$ modi; poi si riempiono come in $T$.</p>` },
      { r: r`$\binom{12}7\cdot\frac{10!}{3!}\cdot5^5$`, h: r`<p>Le sette posizioni di $A$ si riempiono con caratteri distinti in $10\cdot9\cdot8\cdot7\cdot6\cdot5\cdot4=\frac{10!}{3!}$ modi.</p>` },
      { r: r`$\binom{12}7\cdot\binom72\cdot9^5\cdot5^5$`, h: r`<p>Tra le sette posizioni di $A$ se ne scelgono due per il $4$ ($\binom72$ modi); le altre cinque prendono una delle $9$ cifre diverse da $4$; le cinque posizioni di $B$ sono libere e lì il $4$ non può comparire.</p>` }],
    err: [r`Dimenticare $\binom{12}7$ in $U$: le posizioni non sono fissate.`, r`Scrivere $10^5$ invece di $9^5$ in $W$: così il $4$ potrebbe comparire più di due volte.`],
    cap: [11, 12]
  });

  // ==================== 3 novembre 2026 ====================
  E({
    id: "n9", sez: "eq", src: "26-11-03", n: 1, tit: "Insiemi con immagini della stessa cardinalità", liv: 3, min: 40,
    testo: r`<p>Per ogni applicazione $f\colon a\to b$, sia $T_f$ la relazione binaria in $\pw(a)$ definita ponendo, per ogni $x,y\in\pw(a)$, $x\,T_f\,y\leftrightarrow|\im{f}(x)|=|\im{f}(y)|$.</p>`,
    punti: [
      r`Provare che, per ogni scelta di $f$, $T_f$ è una relazione di equivalenza. Decidere se esiste un'applicazione $h$ (di dominio $\pw(a)$) di cui $T_f$ sia il nucleo di equivalenza e, se possibile, esibire una tale $h$.`,
      r`Se $|b|=10\le|a|$ e $f$ è suriettiva, quanti elementi ha $|\pw(a)/T_f|$?`,
      r`Se $a=\{1,2,3\}$ e $b=\N$, e $f$ è l'applicazione $a\to b$ definita da $f(1)=f(2)=4$ e $f(3)=8$: a) quante sono le classi di cardinalità $1$ in $\pw(a)/T_f$? b) Quanto vale $|\pw(a)/T_f|$? Elencare tutte le classi in $\pw(a)/T_f$, e tutti gli elementi di ciascuna di esse.`,
      r`Per quali applicazioni $g$ di dominio $a=\{1,2,3\}$ si ha $|\pw(a)/T_g|=4$?`],
    aiuti: [
      r`Una relazione «$x$ e $y$ hanno lo stesso …» è sempre il nucleo di un'applicazione.`,
      r`Il numero di classi è il numero di valori diversi che può assumere $|\im{f}(x)|$.`,
      r`Per il punto (iii) fai una tabella con le $8$ parti di $a$ e la loro immagine.`,
      r`Con $a$ di tre elementi, $|\im{g}(x)|$ va da $0$ a $|\im{g}(a)|$: quanti valori servono?`],
    sol: [
      { r: r`Sì, con $h\colon x\in\pw(a)\mapsto|\im{f}(x)|$.`, h: r`<p>Sia $h$ l'applicazione di dominio $\pw(a)$ che a $x$ associa $|\im{f}(x)|$. Allora $x\,T_f\,y\sse h(x)=h(y)$: $T_f$ è il nucleo di $h$, e il nucleo di un'applicazione è sempre una relazione di equivalenza.</p>` },
      { r: r`$11$`, h: r`<p>$|\im{f}(x)|$ va da $0$ (per $x=\varnothing$) a $|b|=10$ (per $x=a$, perché $f$ è suriettiva). Ogni valore intermedio $k$ si ottiene: si scelgono $k$ elementi di $b$ e una controimmagine per ciascuno. I valori sono $0,1,\dots,10$, cioè $11$.</p>` },
      { r: r`a) Una, $\{\varnothing\}$. b) $3$ classi: $\{\varnothing\}$; $\{\{1\},\{2\},\{3\},\{1,2\}\}$; $\{\{1,3\},\{2,3\},\{1,2,3\}\}$.`, h: r`<p>$|\im{f}(x)|=0$ solo per $x=\varnothing$. Vale $1$ per $\{1\}$, $\{2\}$, $\{1,2\}$ (immagine $\{4\}$) e per $\{3\}$ (immagine $\{8\}$). Vale $2$ per gli insiemi che contengono $3$ e almeno uno tra $1$ e $2$: $\{1,3\}$, $\{2,3\}$, $\{1,2,3\}$. Le classi sono tre, e solo $\{\varnothing\}$ ha un elemento.</p>` },
      { r: r`Per tutte e sole le $g$ iniettive.`, h: r`<p>I valori di $|\im{g}(x)|$ sono $0,1,\dots,|\im{g}(a)|$, quindi $|\pw(a)/T_g|=|\im{g}(a)|+1$. Vale $4$ se e solo se $|\im{g}(a)|=3=|a|$, cioè se e solo se $g$ è iniettiva.</p>` }],
    err: [r`Rispondere $10$ al punto (ii), dimenticando la classe di $\varnothing$.`, r`Scrivere $[\varnothing]=\varnothing$: la classe del vuoto è $\{\varnothing\}$, ha un elemento.`],
    cap: [5, 8, 11]
  });

  E({
    id: "n10", sez: "op", src: "26-11-03", n: 2, tit: "4ab − 5(a + b) in ℤ₁₅", liv: 3, min: 45,
    testo: r`<p>Sia $*$ l'operazione $(a,b)\in\Z_{15}\times\Z_{15}\mapsto\ba4ab-\ba5(a+b)\in\Z_{15}$.</p>`,
    punti: [
      r`$*$ è commutativa? È associativa?`,
      r`Per quali $a\in\Z_{15}$ si ha $a*\ba0=\ba0$ e per quali si ha $a*\ba1=\ba1$?`,
      r`Determinare, se esiste, l'elemento neutro in $(\Z_{15},*)$.`,
      r`$\ba2$ è invertibile in $(\Z_{15},*)$? E $-\ba2$? Di ciascuno dei due che lo sia determinare l'inverso.`,
      r`Che tipo di struttura (semigruppo, monoide, gruppo) è $(\Z_{15},*)$?`,
      r`$A:=\{[3n]_{15}\mid n\in\Z\}$ è una parte chiusa in $(\Z_{15},*)$? E $B:=\{[n]_{15}\mid n\in[-1]_5\}$?`,
      r`L'applicazione $\varphi\colon n\in\Z\mapsto\overline{4n+5}\in\Z_{15}$ è un omomorfismo da $(\Z,\cdot)$ a $(\Z_{15},*)$?`],
    aiuti: [
      r`Associatività: sviluppa $(a*b)*c$; poi $a*(b*c)$ si ottiene scambiando i ruoli di $a$ e $c$. Che cosa resta nella differenza?`,
      r`Il punto (ii) serve al punto (iii): il neutro $u$ deve verificare $u*\ba0=\ba0$ e $u*\ba1=\ba1$.`,
      r`Per l'inverso risolvi $\ba2*x=u$: diventa un'equazione congruenziale modulo $15$.`,
      r`Per $B$ ragiona modulo $5$: se $a\equiv_5b\equiv_5-1$, quanto vale $4ab-5(a+b)$ modulo $5$?`],
    sol: [
      { r: r`Commutativa e associativa.`, h: r`<p>La formula non cambia scambiando $a$ e $b$: è commutativa.</p><p>$(a*b)*c=\ba4(\ba4ab-\ba5a-\ba5b)c-\ba5(\ba4ab-\ba5a-\ba5b)-\ba5c=\ba{16}abc-\ba{20}(ac+bc+ab)+\ba{25}(a+b)-\ba5c$. Scambiando $a$ e $c$: $a*(b*c)=\ba{16}abc-\ba{20}(ac+bc+ab)+\ba{25}(b+c)-\ba5a$. La differenza è $\ba{30}a-\ba{30}c=\ba0$: è associativa.</p>` },
      { r: r`$a*\ba0=\ba0$ per $a\in\{\ba0,\ba3,\ba6,\ba9,\ba{12}\}$; $a*\ba1=\ba1$ solo per $a=\ba9$.`, h: r`<p>$a*\ba0=-\ba5a=\ba0$ se e solo se $15\mid5a$, cioè $3\mid a$. $a*\ba1=\ba4a-\ba5a-\ba5=-a-\ba5=\ba1$ se e solo se $a=-\ba6=\ba9$.</p>` },
      { r: r`$\ba9$`, h: r`<p>Per il punto (ii) l'unico candidato è $\ba9$. Va bene: $\ba9*b=\ba{36}b-\ba{45}-\ba5b=\ba{31}b-\ba{45}=b$, e $*$ è commutativa.</p>` },
      { r: r`$\ba2$ no; $-\ba2$ sì, con inverso $\ba7$.`, h: r`<p>$\ba2*x=\ba8x-\ba{10}-\ba5x=\ba3x-\ba{10}$: deve essere $\ba9$, cioè $3x\equiv_{15}19\equiv_{15}4$. $\mcd(3,15)=3$ non divide $4$: $\ba2$ non è invertibile.</p><p>$-\ba2*x=-\ba8x+\ba{10}-\ba5x=-\ba{13}x+\ba{10}=\ba2x+\ba{10}$: deve essere $\ba9$, cioè $2x\equiv_{15}-1\equiv_{15}14$, quindi $x\equiv_{15}7$ ($2$ è cancellabile modulo $15$). L'inverso di $-\ba2$ è $\ba7$.</p>` },
      { r: r`Monoide commutativo, non gruppo.`, h: r`<p>È associativa, ha il neutro $\ba9$, è commutativa; $\ba2$ non è invertibile.</p>` },
      { r: r`Sì tutte e due.`, h: r`<p><b>$A$</b>: se $a$ e $b$ sono classi di multipli di $3$, $4ab-5(a+b)$ è multiplo di $3$; poiché $3\mid15$, essere multiplo di $3$ non dipende dal rappresentante.</p><p><b>$B$</b>: se $a\equiv_5b\equiv_5-1$, allora $4ab-5(a+b)\equiv_54\cdot1-0=4\equiv_5-1$. (Anche qui $5\mid15$.) $B=\{\ba4,\ba9,\ba{14}\}$.</p>` },
      { r: r`Sì.`, h: r`<p>$\varphi(nm)=\overline{4nm+5}$. $\varphi(n)*\varphi(m)=\ba4(\overline{4n+5})(\overline{4m+5})-\ba5(\overline{4n+4m+10})$, cioè la classe di $64nm+80n+80m+100-20n-20m-50=64nm+60n+60m+50$. Modulo $15$: $64\equiv4$, $60\equiv0$, $50\equiv5$, quindi viene $\overline{4nm+5}=\varphi(nm)$.</p>` }],
    err: [r`Cercare il neutro solo con $a*\ba0=\ba0$: i candidati sono cinque, è $a*\ba1=\ba1$ che decide.`, r`Usare $\ba1$ al posto di $\ba9$ per gli inversi: l'inverso si calcola rispetto al neutro di $*$.`, r`«Dividere» $3x\equiv_{15}4$ per $3$.`],
    cap: [6, 14, 15]
  });
})();
