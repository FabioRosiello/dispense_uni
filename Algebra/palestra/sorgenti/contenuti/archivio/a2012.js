/* Archivio spiegato: prove del 2012. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 26 gennaio 2012 ====================
  A("12-01-26", 2, "ar", ["ar-inv", "fn-is", "op-parti"], "Moltiplicare per 7 in ℤ₁₆", r`$\psi(\ba x)=\ba7\ba x$ e in generale $\psi_m(\ba x)=\ba m\ba x$, in $\Z_{16}$.`, [
    ["ψ", r`$\ba7$ è invertibile, perché coprimo con $16$: <b>$\psi$ è biettiva</b>. $7\cdot7=49\equiv_{16}1$, quindi <b>$\psi^{-1}=\psi$</b>.`],
    ["ψₘ", r`Biettiva se e solo se $\mcd(m,16)=1$: <b>$T$ è l'insieme degli interi dispari</b>.`],
    ["T", r`<b>$5m\in T$: sì</b>, dispari per dispari è dispari. <b>Chiuso per $\cdot$ sì, per $+$ no</b>: $1+1=2$.`]]);
  A("12-01-26", 3, "or", ["eq-par", "or-val", "or-ver", "or-hasse", "or-ret", "or-costr"], "Ordinare per grandezza del proprio blocco", r`$X=\{1,\dots,10\}$; $x\,\Sigma\,y$ se $x=y$ o il blocco di $x$ ha meno elementi di quello di $y$.`, [
    ["prima", r`<b>$A$ no</b>: $1$ sta in due blocchi (e $2$ in nessuno). <b>$B$ sì</b>: blocchi non vuoti, disgiunti, con unione $X$. Quindi $F=B$.`],
    ["i", r`<b>È d'ordine</b>: riflessiva; antisimmetrica e transitiva perché lo è $<$ tra i numeri di elementi. <b>Non totale</b>: $5$ e $8$ stanno nello stesso blocco.`],
    ["ii", r`Strati: <b>$4$; poi $5,8$; poi $1,2,3$; poi $6,7,9,10$</b>, ognuno collegato completamente al successivo.`, r`4 | 5 8 | 1 2 3 | 6 7 9 10`],
    ["iii", r`<b>No</b>: quattro massimali.`],
    ["iv", r`<b>$Y=\{4,5,1,2,3,6\}$</b>, strati $1,1,3,1$. <b>Non distributivo</b> (contiene un trirettangolo) <b>né complementato</b>: $5$ è confrontabile con tutti.`, r`4 | 5 | 1 2 3 | 6`]]);

  // ==================== 23 febbraio 2012 ====================
  A("12-02-23", 1, "op", ["op-anelli"], "Domini e campi: gli esempi classici", r`Due definizioni e quattro esempi.`, [
    ["definizioni", r`<b>Dominio di integrità</b>: anello commutativo unitario non nullo, senza divisori dello zero diversi da $0$. <b>Campo</b>: anello commutativo unitario non nullo in cui ogni elemento $\ne0$ è invertibile.`],
    ["i, ii, iii", r`<b>$\Z_6$</b> ($\ba2\cdot\ba3=\ba0$); <b>$\Z$</b>; <b>$\Q$</b>.`],
    ["iv", r`<b>Non esiste</b>: ogni campo è un dominio di integrità, perché un elemento invertibile non è un divisore dello zero.`]]);
  A("12-02-23", 2, "ar", ["ar-div", "ar-classi"], "Una potenza di 4 e un numero dispari", r`$4^{27}$ divide $1203721^4$? Poi due condizioni su $m\in\N^\#$.`, [
    ["i", r`<b>No</b>: $1203721$ è dispari, quindi lo è ogni sua potenza, e $4^{27}$ è pari.`],
    ["ii", r`$15\equiv_m7$, cioè $m\mid8$: <b>$m\in\{1,2,4,8\}$</b>.`],
    ["iii", r`$10\equiv_m16$ e $21\equiv_m55$: $m$ divide $6$ e $34$, quindi $\mcd(6,34)=2$: <b>$m\in\{1,2\}$</b>.`]]);

  // ==================== 18 maggio 2012 ====================
  A("12-05-18", 1, "eq", ["eq-par", "eq-cla", "ar-div"], "Dividere gli interi per numero di primi", r`$S=\N\meno\{0,1\}$; $S_k$: numeri divisi da esattamente $k$ primi distinti.`, [
    ["i", r`Ogni $n\ge2$ ha un numero ben preciso $k\ge1$ di primi divisori: sta in uno e un solo $S_k$. <b>Nessun $S_k$ è vuoto</b>: contiene il prodotto dei primi $k$ primi.`],
    ["ii", r`<b>Sì</b>, per il teorema fondamentale: $n\,R\,m$ se hanno lo stesso numero di primi divisori.`],
    ["iii", r`$210=2\cdot3\cdot5\cdot7$: <b>$[210]_R=S_4$</b>, i numeri con esattamente quattro primi distinti.`]]);
  A("12-05-18", 2, "or", ["ar-div", "or-val", "or-min", "or-ret", "or-inf", "or-hasse", "or-costr"], "Inclusione stretta tra insiemi di primi", r`In $\N$: $a\,\sigma_f\,b$ se $a=b$ o $\pi(a)\subset\pi(b)$, con $\pi(n)$ insieme dei primi che dividono $n$.`, [
    ["i", r`<b>Minimo $1$</b> ($\pi(1)=\varnothing$, e solo $1$), <b>massimo $0$</b> ($\pi(0)=\mathbb P$, e solo $0$); unici minimale e massimale. <b>Non è un reticolo</b>: $2$ e $4$ hanno come maggioranti minimali $6,10,14,\dots$`],
    ["ii", r`<b>$Y=\{1,2,3,6\}$</b>, booleano.`],
    ["iii", r`I primi: $15:\{3,5\}$, $21:\{3,7\}$, $105$ e $315:\{3,5,7\}$, $210:\{2,3,5,7\}$. <b>Minoranti: le potenze $3^k$, $k\in\N$; niente inf</b>, perché $3,9,27,\dots$ non sono confrontabili. <b>$\sup X=\max X=210$</b>; maggioranti: $210$ e gli $n$ divisibili per $2,3,5,7$ e per almeno un altro primo ($0$ compreso). <b>Coperture</b>: $15$–$105$, $15$–$315$, $21$–$105$, $21$–$315$, $105$–$210$, $315$–$210$.`]]);
  A("12-05-18", 3, "op", ["op-prop", "ar-eq"], "a + 25b − 10 in ℤ₄₀", r`In $\Z_{40}$: $a*b=a+\ba{25}b-\ba{10}$.`, [
    ["proprietà", r`<b>Non commutativa</b>: $\ba1*\ba0=-\ba9$, $\ba0*\ba1=\ba{15}$. <b>Associativa</b>: $a+\ba{25}b+\ba{25}c-\ba{20}$ e $a+\ba{25}b+\ba{625}c-\ba{260}$ coincidono, perché $625\equiv_{40}25$ e $260\equiv_{40}20$.`],
    ["neutri", r`A destra: $25b\equiv_{40}10$, cioè $5b\equiv_82$, $b\equiv_82$: <b>$\ba2,\ba{10},\ba{18},\ba{26},\ba{34}$</b>. A sinistra nessuno, quindi nessun neutro.`],
    ["distributiva", r`<b>No</b>: con tutti gli elementi uguali a $\ba0$, $(\ba0+\ba0)*\ba0=-\ba{10}$, mentre $\ba0*\ba0+\ba0*\ba0=-\ba{20}$.`]]);

  // ==================== 6 settembre 2012 ====================
  A("12-09-06", 2, "or", ["or-min", "or-inf", "or-hasse", "or-ret", "or-dis"], "Divisibilità spostata e minore o uguale", r`In $\N\times\N$: $(a,b)\,\sigma\,(c,d)\sse a+1\mid c+1\land b\le d$.`, [
    ["i", r`<b>Minimo $(0,0)$</b>, unico minimale; <b>nessun massimale</b>: la seconda coordinata può sempre crescere.`],
    ["ii", r`$c+1$ multiplo di $1,2,3,4$, cioè di $12$, e $d\ge7$: <b>$\{(12k-1,d)\mid k\ge1,\ d\ge7\}$, $\sup X=(11,7)$</b>.`],
    ["iii", r`Conviene scrivere $a+1$ al posto di $a$. <b>Coperture</b>: $(0,0)$–$(1,1)$, $(1,1)$–$(3,3)$, $(1,1)$–$(5,5)$, $(1,1)$–$(11,1)$, $(3,3)$–$(3,7)$, $(3,7)$–$(11,11)$, $(5,5)$–$(11,11)$, $(11,1)$–$(11,11)$, $(11,11)$–$(119,11)$. <b>Reticolo né distributivo</b> (tre rami tra $(1,1)$ e $(11,11)$) <b>né complementato</b> ($(1,1)$ è confrontabile con tutti), quindi non booleano.`]]);

  // ==================== 19 ottobre 2012 ====================
  A("12-10-19", 1, "ar", ["ar-div", "ar-eucl"], "Quattro definizioni di aritmetica", r`$a,b,d,r\in\Z$.`, [
    ["i, ii", r`$a$ <b>divide</b> $b$ se $b=ac$ con $c\in\Z$; $a$ è <b>multiplo</b> di $b$ se $a=bc$ con $c\in\Z$.`],
    ["iii", r`$d$ divide $a$ e $b$, e <b>ogni divisore comune di $a$ e $b$ divide $d$</b>.`],
    ["iv", r`Serve <b>$b\ne0$</b>. $r$ è il resto se esiste $q\in\Z$ con <b>$a=bq+r$ e $0\le r<|b|$</b>.`]]);
  A("12-10-19", 2, "or", ["fn-is", "eq-cla", "or-ver", "or-ret", "or-dis"], "2ᵃ3ᵇ ordina le coppie", r`$\varphi(a,b)=2^a3^b$ su $\N\times\N$; in $\N^\#\times\N^\#$, $(a,b)\,\Sigma\,(c,d)\sse2^a3^b\le2^c3^d$.`, [
    ["φ", r`<b>Iniettiva</b> per l'unicità della fattorizzazione, <b>non suriettiva</b>: $5$ non è un valore. Quindi <b>ogni classe ha un solo elemento</b>: $[(a,b)]=\{(a,b)\}$.`],
    ["Σ", r`<b>È d'ordine totale</b>: è $\le$ letto attraverso un'applicazione iniettiva (è l'iniettività a dare l'antisimmetria). Quindi è un <b>reticolo distributivo</b>; <b>non complementato</b>, perché non ha massimo.`],
    ["1", r`<b>Falsa</b>: $(1,2)\,\Sigma\,(3,1)$, perché $18\le24$, ma $2\le1$ è falso.`],
    ["2", r`<b>Vera</b>: $2^a\le2^c$ e $3^b\le3^d$, e si moltiplica.`]]);
  A("12-10-19", 4, "op", ["op-prop", "op-parti", "ar-eq"], "Moltiplicare tutto per la prima coordinata", r`In $\Z_6\times\Z_6$: $(a,b)*(c,d)=(ac,bc)$.`, [
    ["i", r`<b>Associativa</b> (viene sempre $(ace,bce)$), <b>non commutativa</b>: $(\ba1,\ba1)*(\ba1,\ba0)=(\ba1,\ba1)$, $(\ba1,\ba0)*(\ba1,\ba1)=(\ba1,\ba0)$. Neutri a destra tutti i $(\ba1,d)$, nessuno a sinistra: <b>niente neutro</b>.`],
    ["ii", r`<b>Chiusa</b>: se $b\in\{\ba0,\ba3\}$, $bc\in\{\ba0,\ba3\}$.`],
    ["iii", r`$(\ba5u,\ba3u)=(\ba1,\ba3)$ e $(\ba5u,\ba5v)=(\ba1,\ba3)$. $5u\equiv_61$ dà $u=5$ (e $3\cdot5\equiv_63$, torna); $5v\equiv_63$ dà $v=3$. <b>$(\ba5,\ba3)$.</b>`]]);

  // ==================== 16 novembre 2012 ====================
  A("12-11-16", 2, "fn", ["fn-is", "fn-im", "ar-div"], "Somma di due primi", r`$f(p,q)=p+q$ da $\mathbb P\times\mathbb P$ in $M=\{n\in\N\mid n\ge2\}$.`, [
    ["", r`<b>Non iniettiva</b>: $f(2,3)=f(3,2)$. <b>Non suriettiva</b>: la somma è almeno $4$. <b>$\im{f}(\{(3,7),(2,11)\})=\{10,13\}$; $\ant{f}(\{18\})=\{(5,13),(13,5),(7,11),(11,7)\}$; $\ant{f}(\{2\})=\varnothing$.</b>`]]);
  A("12-11-16", 3, "or", ["or-min", "or-inf", "or-hasse", "or-ret", "or-dis"], "Coppie di primi, coordinata per coordinata", r`In $\mathbb P\times\mathbb P$: $(a,b)\,\Sigma\,(c,d)\sse a\le c\land b\le d$.`, [
    ["i", r`<b>Non totale</b>: $(2,3)$ e $(3,2)$. <b>Minimo $(2,2)$, nessun massimo.</b>`],
    ["ii", r`Minoranti: $a\le2$ e $b\le5$: <b>$(2,2),(2,3),(2,5)$, $\inf A=(2,5)$</b>. Maggioranti: <b>$a\ge7$ e $b\ge11$, $\sup A=(7,11)$</b>.`],
    ["iii", r`<b>È una catena</b>: $(2,3)$–$(2,5)$, $(2,5)$–$(3,5)$, $(3,5)$–$(3,7)$, $(3,7)$–$(7,11)$. <b>Reticolo distributivo, non complementato</b> (ha più di due elementi).`]]);
  A("12-11-16", 4, "ct", ["ct-app", "ct-parti", "eq-par"], "Contare insiemi, applicazioni, partizioni", r`$S=\{0,\dots,6\}$, $T$: numeri pari con $|n|<10$.`, [
    ["i", r`<b>$|S|=7$, $|T|=9$, $|S\cap T|=4$</b> ($0,2,4,6$), <b>$|S\cup T|=7+9-4=12$</b>.`],
    ["ii", r`Da $S$ a $T$: <b>$9\cdot8\cdot7\cdot6\cdot5\cdot4\cdot3=181440$</b>. Da $T$ a $S$: <b>$0$</b>, perché $9>7$.`],
    ["iii", r`<b>$\binom93=84$.</b>`],
    ["iv", r`$\pw(S)\cap\pw(T)=\pw(S\cap T)$: <b>$2^4=16$</b>, le parti di $\{0,2,4,6\}$.`],
    ["ultima", r`Una per ogni partizione: <b>$877$</b>.`]]);
  A("12-11-16", 5, "op", ["op-insiemi", "op-prop", "op-parti"], "I naturali di X, uniti a Y", r`In $\pw(\Z)$: $X\circ Y=(X\cap\N)\cup Y$.`, [
    ["i", r`<b>Associativa</b>: viene sempre $(X\cap\N)\cup(Y\cap\N)\cup Z$. <b>Non commutativa</b>: $\{-1\}\circ\varnothing=\varnothing$, $\varnothing\circ\{-1\}=\{-1\}$. <b>Neutri a sinistra tutti gli $E$ senza numeri naturali</b>; sono più di uno, quindi niente neutro.`],
    ["ii", r`Se $X\cap\N=\varnothing$, $X\circ Y=Y$: <b>chiusa</b>, e ogni elemento è neutro a sinistra. <b>Semigruppo non commutativo</b>, non monoide.`]]);

  // ==================== 14 dicembre 2012 ====================
  A("12-12-14", 1, "fn", ["fn-is"], "Valutare un'applicazione in 2", r`$\psi\colon f\in\Z^\Z\mapsto f(2)\in\Z$.`, [
    ["", r`<b>Non iniettiva</b>: l'identità e la costante $2$ valgono tutte e due $2$ in $2$. <b>Suriettiva</b>: $n$ è il valore della costante $n$.`]]);
  A("12-12-14", 2, "in", ["in-id"], "Quali zone colorare", r`$\big((A\meno B)\cap(A\triangle C)\big)\cup(B\meno A)$.`, [
    ["", r`Un elemento di $A\meno B$ sta in $A\triangle C$ solo se non è in $C$: il primo pezzo è la zona <b>solo in $A$</b>. Il secondo è <b>tutto $B$ fuori da $A$</b>, dentro e fuori da $C$. Restano bianche $A\cap B$, $(A\cap C)\meno B$ e la zona solo in $C$. In formula: <b>$\big(A\meno(B\cup C)\big)\cup(B\meno A)$</b>.`]]);
  A("12-12-14", 3, "op", ["op-prop", "op-parti", "eq-ver", "eq-cla"], "Associativa solo su una parte, e un'equivalenza", r`In $\Z\times\Z_{10}$: $(a,\ba b)*(c,\ba d)=(ac,\ba b\ba d\ba a)$; $B=(1+10\Z)\times\Z_{10}$.`, [
    ["i", r`<b>Non associativa</b>: con $x=(2,\ba1)$ e $y=(1,\ba1)$, $(x*y)*y=(2,\ba4)$ e $x*(y*y)=(2,\ba2)$. <b>Non commutativa</b>: $(1,\ba1)*(2,\ba1)=(2,\ba1)$, $(2,\ba1)*(1,\ba1)=(2,\ba2)$. <b>Neutro a sinistra $(1,\ba1)$</b>, l'unico; nessuno a destra.`],
    ["ii", r`Il prodotto di due numeri $\equiv_{10}1$ è $\equiv_{10}1$: <b>chiusa</b>. Lì $\ba a=\ba1$ e l'operazione diventa $(ac,\ba b\ba d)$: <b>monoide commutativo</b> con neutro $(1,\ba1)$, non gruppo ($(1,\ba0)$ non è invertibile).`],
    ["iii", r`<b>Sì.</b> In $B$ nessun $a$ è $0$: la condizione dice «$a$ e $c$ hanno lo stesso segno, $b$ e $d$ la stessa parità», che ha senso perché $10$ è pari.`],
    ["iv", r`<b>Le $(1+10k,\ba b)$ con $k\in\N$ e $b$ pari</b>: infinita.`],
    ["v", r`<b>Quattro classi</b>: $a$ positivo o negativo, $b$ pari o dispari.`]]);
  A("12-12-14", 4, "or", ["or-ver", "or-min", "or-hasse", "or-ret", "or-inf"], "Un ordine al contrario", r`In $\N$: $m\,\tau\,n\sse n\le m\land\mathrm{rest}(n,10)\le\mathrm{rest}(m,10)$.`, [
    ["prima", r`<b>È d'ordine</b>, perché lo è $\ge$. Attenzione al verso: $m\,\tau\,n$ mette <b>in basso i numeri grandi</b>.`],
    ["i", r`<b>Massimo $0$</b>, unico massimale; <b>nessun minimale</b>: $m+10\,\tau\,m$.`],
    ["ii", r`Dal basso in alto, <b>coperture</b>: $59$–$17$, $59$–$25$, $59$–$32$, $105$–$25$, $105$–$32$, $17$–$6$, $25$–$23$, $6$–$2$, $23$–$2$, $32$–$2$. <b>Massimo $2$; minimali $59$ e $105$</b>, niente minimo: <b>non è un reticolo</b>.`],
    ["iii", r`<b>$y=105$</b>: $59$ diventa il minimo, e sopra ci sono tre rami separati che si chiudono in $2$. (Togliendo $59$ no: $17$ e $105$ restano minimali.)`],
    ["iv", r`Minoranti: $m\ge54$ con ultima cifra $\ge7$; il primo è $57$, e tutti gli altri sono più grandi con ultima cifra $\ge7$: <b>$\inf=57$</b>. Maggioranti: $n\le37$ con ultima cifra $\le4$: <b>$\sup=34$</b>.`],
    ["v", r`<b>Sì</b>, con lo stesso ragionamento: per il sup si prende il numero più piccolo e gli si mette come ultima cifra la più piccola delle due, per l'inf il più grande con la più grande delle due.`]]);
})();
