/* Archivio spiegato: prove del 2019 e le due prove in itinere del 2018. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 16 gennaio 2019 ====================
  A("19-01-16", 1, "fn", ["fn-is", "fn-comp", "fn-im"], "Un numero e il suo opposto", r`$f\colon x\in\Z\mapsto\{x,-x\}\in\pw(\Z)$ e $g\colon X\in\pw(\Z)\mapsto X\cap\{1,2\}\in\pw(\{1,2\})$.`, [
    ["f", r`<b>Né iniettiva né suriettiva</b>: $f(1)=f(-1)$; $\varnothing$ non è un valore.`],
    ["g", r`<b>Suriettiva</b>: ogni $Y\subseteq\{1,2\}$ è $g(Y)$. <b>Non iniettiva</b>: $g(\varnothing)=g(\{3\})$.`],
    ["g∘f", r`$x\mapsto\{x,-x\}\cap\{1,2\}$: vale <b>$\{|x|\}$ se $|x|\in\{1,2\}$, altrimenti $\varnothing$</b>. Quindi <b>$W=\{-2,-1,1,2\}$</b>.`]]);
  A("19-01-16", 2, "op", ["op-prop", "op-parti"], "Un gruppo su ℚ × ℚ*", r`$(a,b)*(c,d)=(a+c+1,3bd)$, che è associativa e commutativa.`, [
    ["i", r`<b>Neutro $(-1,\frac13)$</b>: si risolve una coordinata per volta. <b>Tutti simmetrizzabili</b>, con simmetrico $(-2-a,\frac1{9b})$, quindi tutti cancellabili: è un <b>gruppo abeliano</b>.`],
    ["ii", r`<b>Chiusa</b>: $a+c+1\in\Z$ e $3bd\in\Z\meno\{0\}$. Ma dentro $T$ servirebbe $3v=1$ con $v$ intero: niente neutro, è solo un <b>semigruppo</b> commutativo.`]]);
  A("19-01-16", 3, "eq", ["eq-ver", "eq-cla"], "Razionali a distanza intera", r`In $\Q$: $a\,R\,b\sse(\exists z\in\Z)(a=b+z)$, cioè $a-b\in\Z$.`, [
    ["i", r`<b>Riflessiva</b> con $z=0$, <b>simmetrica</b> con $-z$, <b>transitiva</b> sommando i due interi.`],
    ["ii", r`<b>$[0]=[3]=\Z$</b>, perché $3-0\in\Z$; <b>$[1/2]=\{\frac12+z\mid z\in\Z\}$</b>.`]]);
  A("19-01-16", 4, "eq", ["eq-par"], "Dalla partizione al grafico della relazione", r`$A=\{1,2,3,4,5\}$, $F=\{\{1,3\},\{2,4\},\{5\}\}$.`, [
    ["i", r`<b>Sì</b>: blocchi non vuoti, a due a due disgiunti, con unione $A$.`],
    ["ii", r`<b>Sì, una sola</b>, per il teorema fondamentale: stare nello stesso blocco. Il grafico: <b>$(1,1),(1,3),(3,1),(3,3),(2,2),(2,4),(4,2),(4,4),(5,5)$</b>, cioè $2^2+2^2+1^2=9$ coppie.`],
    ["iii", r`<b>$2^4-1=15$.</b>`]]);
  A("19-01-16", 6, "or", ["or-ver", "or-min", "or-ret", "or-hasse", "or-dis"], "Divide ed è minore o uguale, in ℤ", r`In $\Z$: $a\,\rho\,b\sse(a\le b\land a\mid b)$.`, [
    ["i", r`<b>È d'ordine</b>: $\le$ dà l'antisimmetria che in $\Z$ manca alla divisibilità. <b>Non totale</b>: $2$ e $3$.`],
    ["ii", r`<b>Né minimo né minimale</b>: $-1\le1$ e $-1\mid1$, quindi $-1\,\rho\,1$; e $1$ non sta sotto $0$.`],
    ["iii", r`<b>Non è massimo</b> ($1\le0$ è falso) <b>ma è massimale</b>: $0\mid b$ solo per $b=0$. È sopra tutti i numeri negativi.`],
    ["iv", r`Sopra $-2$: i multipli di $2$ che sono $\ge-2$. Sotto: i divisori di $2$ che sono $\le-2$, cioè solo $-2$. <b>$X_2=\{n\in\Z\mid n\text{ pari},\ n\ge-2\}$.</b>`],
    ["v", r`<b>Minimale sì, massimale no</b> ($-2\,\rho\,0$).`],
    ["vi", r`Allo stesso modo $X_p=\{n\mid p\text{ divide }n,\ n\ge-p\}$, e <b>$-p$ è minimale e non massimale</b>.`],
    ["vii", r`<b>No</b>: $-2$ e $-3$ sono due minimali, senza minoranti comuni.`],
    ["viii", r`<b>Coperture</b>: $-2$–$2$, $2$–$4$, $2$–$6$, $4$–$8$, $8$–$24$, $6$–$24$. <b>Reticolo né distributivo né complementato</b>: $\{2,4,8,6,24\}$ è un pentagonale, e $2$ è confrontabile con tutti.`]]);
  A("19-01-16", 7, "ar", ["ar-inv", "ar-eucl"], "Inversi in ℤ₇₂ con Euclide", r`Quali tra $[7]_{72}$ e $[27]_{72}$ sono invertibili?`, [
    ["", r`<b>Solo $[7]_{72}$, con inverso $[31]_{72}$.</b> $\mcd(27,72)=9$. Euclide: $72=10\cdot7+2$, $7=3\cdot2+1$; risalendo $1=7-3\cdot2=7-3(72-10\cdot7)=31\cdot7-3\cdot72$.`]]);

  // ==================== 8 febbraio 2019 ====================
  A("19-02-08", 1, "fn", ["fn-comp", "fn-is", "fn-im"], "Una composta che è costante", r`$f\colon n\in\Z\mapsto n^2+3\in\N$, $g\colon x\in\N\mapsto|\{0,1,2\}\cap\{x\}|\in\N$, $h=g\circ f$.`, [
    ["h", r`$g(x)$ vale $1$ se $x\le2$ e $0$ altrimenti; ma $f(n)\ge3$: <b>$h$ è la costante $0$</b>.`],
    ["inie, surie", r`<b>Nessuna delle tre è iniettiva</b>: $f(1)=f(-1)$, $g(0)=g(1)$, $h$ è costante. <b>Nessuna è suriettiva</b>: $0$ non è un valore di $f$; $g$ e $h$ hanno valori al più $1$.`],
    ["insiemi", r`<b>$\im{f}(\{0,3,7\})=\{3,12,52\}$.</b> $n^2+3<10$ equivale a $n^2<7$: <b>$\ant{f}(\{n\in\N\mid n<10\})=\{-2,-1,0,1,2\}$</b>.`]]);
  A("19-02-08", 2, "op", ["op-anelli", "op-parti", "ar-inv", "ar-eq"], "L'anello ℤ₄₈ × ℤ₄₈", r`$A=\Z_{48}\times\Z_{48}$ con le operazioni componente per componente.`, [
    ["i", r`Una coppia è invertibile se lo sono tutte e due le componenti: <b>$U(A)=\mathcal U(\Z_{48})\times\mathcal U(\Z_{48})$</b>, cioè le coppie di classi di numeri coprimi con $48$.`],
    ["ii", r`Se $a=\ba0$ o $a$ è un divisore dello zero, c'è $x\ne\ba0$ con $ax=\ba0$, e $(a,b)(x,\ba0)=0_A$; lo stesso per $b$. Viceversa, se né $a$ né $b$ lo sono, in $\Z_{48}$ sono invertibili, quindi $(a,b)$ è invertibile e non è un divisore dello zero.`],
    ["iii", r`Rispetto a $\cdot$ <b>sì: è un gruppo abeliano</b>, come sempre per gli invertibili. Rispetto a $+$ <b>no</b>: $1_A+1_A=(\ba2,\ba2)$ non è invertibile.`],
    ["iv", r`Serve l'inverso di $19$ modulo $48$: $19\cdot43=817=17\cdot48+1$. <b>$(a,b)=(\ba{43},\ba{19})$.</b>`],
    ["v", r`<b>Non esiste</b>: la seconda componente chiede $6d\equiv_{48}5$, e $\mcd(6,48)=6\nmid5$.`],
    ["vi", r`Se $48\mid n-c$ allora $n-c$ è pari; con $n$ pari anche $c=n-(n-c)$ è pari.`]]);
  A("19-02-08", 4, "or", ["eq-ver", "eq-cla", "ct-parti", "or-val", "or-ver", "or-min", "or-inf", "or-ret", "or-dis", "or-costr"], "Coppie di parti ordinate per numero di coppie", r`$S=\pw(A)\times\pw(A)$ con $|A|=10$; $(X,Y)\,R\,(Z,T)\sse|X\times Y|=|Z\times T|$; $\sigma$: uguali o $|X\times Y|<|Z\times T|$.`, [
    ["i", r`È il nucleo di $(X,Y)\mapsto|X\times Y|=|X|\cdot|Y|$.`],
    ["ii", r`Valore $0$: almeno uno dei due è vuoto, <b>$2\cdot2^{10}-1$</b>. Valore $6$: le cardinalità sono $1$ e $6$ oppure $2$ e $3$, in un ordine o nell'altro: <b>$2\Big(\binom{10}1\binom{10}6+\binom{10}2\binom{10}3\Big)$</b>.`],
    ["iii", r`$|X|\cdot|Y|$ è un intero tra $0$ e $100$: i valori possibili sono al più $101$.`],
    ["iv", r`<b>No</b>: $26=1\cdot26=2\cdot13$, e nessuna delle due scritture ha i fattori al più $10$.`],
    ["v", r`<b>No</b>: due coppie diverse con lo stesso valore.`],
    ["vi", r`<b>Minimali le $2^{11}-1$ coppie con valore $0$</b>, niente minimo. <b>Massimo $(A,A)$</b>, l'unica con valore $100$.`],
    ["vii", r`<b>No</b>: due minimali non hanno minoranti comuni.`],
    ["viii", r`I due elementi hanno valore $4$: <b>$M$ è l'insieme delle coppie con $|X\times Y|\le3$</b>. Si somma per valore: <b>$(2^{11}-1)+\binom{10}1^2+2\binom{10}1\binom{10}2+2\binom{10}1\binom{10}3$</b>.`],
    ["ix", r`Serve che sopra ci sia un solo elemento: il valore più alto prima di $100$ è $90$. <b>$(A\meno\{0\},A)$ e $(A\meno\{1\},A)$</b>: il loro unico maggiorante è $(A,A)$, che è il sup.`],
    ["x", r`Il diagramma: un quadrato, un altro quadrato appoggiato sulla sua cima, e un elemento ancora più in alto ($8$ elementi). <b>È un reticolo distributivo</b> (niente trirettangoli né pentagonali), <b>non complementato</b>: il punto in comune ai due quadrati è confrontabile con tutti. Quindi non booleano, anche se ha $2^3$ elementi.`],
    ["xi", r`<b>Si può</b>: gli strati hanno $1,2,1,2,1,1$ elementi e sono collegati completamente. Con i valori $0,1,2,3,4,5$: $(\varnothing,\varnothing)$; $(\{1\},\{1\}),(\{1\},\{2\})$; $(\{1\},\{1,2\})$; $(\{1\},\{1,2,3\}),(\{1,2,3\},\{1\})$; $(\{1,2\},\{1,2\})$; $(\{1\},\{1,2,3,4,5\})$.`, r`(∅,∅) | ({1},{1}) ({1},{2}) | ({1},{1,2}) | ({1},{1,2,3}) ({1,2,3},{1}) | ({1,2},{1,2}) | ({1},{1,2,3,4,5})`]]);

  // ==================== 8 marzo 2019 ====================
  A("19-03-08", 1, "fn", ["fn-im", "fn-is", "fn-comp"], "Traslare un insieme di 2", r`$f\colon X\in\pw(\Z)\mapsto\{x+2\mid x\in X\}\in\pw(\Z)$.`, [
    ["i", r`<b>$f(\{-2,2,4\})=\{0,4,6\}$; $f(\Z)=\Z$; $\ant{f}(\{\{-2,3,5\}\})=\{\{-4,1,3\}\}$</b> (un insieme che ha per elemento un insieme).`],
    ["ii", r`Traslare di $-2$ riporta indietro: <b>$f^{-1}\colon X\mapsto\{x-2\mid x\in X\}$</b>. Avendo l'inversa, $f$ è biettiva.`],
    ["iii", r`$k(y)=h(g(y))=\frac{2y}3+1$ da $\Z$ in $\Q$. <b>Non suriettiva</b>: $k(y)=0$ darebbe $y=-\frac32\notin\Z$.`]]);
  A("19-03-08", 2, "op", ["op-prop", "op-parti", "ar-eq"], "Un'operazione di tipo «ac, bc + d»", r`In $\Z\times\Z_{64}$: $(a,\ba b)*(c,\ba d)=(ac,\overline{bc+d})$.`, [
    ["i", r`<b>Non commutativa</b>: $(1,\ba1)*(2,\ba0)=(2,\ba2)$, $(2,\ba0)*(1,\ba1)=(2,\ba1)$. <b>Associativa</b>: tutti e due i modi danno $(ace,\overline{bce+de+f})$. <b>Neutro $(1,\ba0)$</b>, da tutti e due i lati.`],
    ["ii", r`$ac=1$ in $\Z$ obbliga $a=\pm1$, e allora $d=-bc$ si trova sempre: <b>$\{1,-1\}\times\Z_{64}$, $128$ elementi</b>. È un <b>monoide</b> non commutativo.`],
    ["iii", r`<b>$V$ è chiusa</b>: lì $\ba{bc}=\ba0$ e l'operazione diventa $(ac,\ba d)$. Non ha neutro (servirebbe $c=1$): <b>semigruppo</b>. <b>$W$ non è chiusa</b>: $65\cdot65\ne65$.`],
    ["iv", r`$8u=-8$ dà $u=-1$; poi $8v+15\equiv_{64}2$, cioè $8v\equiv_{64}-13$, e $8\nmid13$: <b>nessuna soluzione</b>.`]]);
  A("19-03-08", 3, "ct", ["ct-parti"], "Uno dentro, uno fuori", r`Parti $X$ di $\{0,\dots,13\}$ con $6\in X$, $7\notin X$, $|X|=5$.`, [
    ["", r`<b>$\binom{12}4=495$.</b> $6$ e $7$ sono decisi: restano $12$ elementi liberi e ne servono altri $4$.`]]);
  A("19-03-08", 4, "eq", ["eq-par", "eq-ver", "eq-cla", "ar-classi"], "Quadrati modulo 6", r`In $A=\{0,\dots,13\}$: $a\sim b\sse a^2+3\equiv_6b^2-3$.`, [
    ["teorema", r`$\sim\ \mapsto A/{\sim}$ è biettiva tra le relazioni di equivalenza in $A$ e le partizioni di $A$.`],
    ["", r`$3\equiv_6-3$, quindi la condizione è $a^2\equiv_6b^2$: è il <b>nucleo</b> di $a\mapsto[a^2]_6$. I resti di $a^2$ sono $0,1,4,3,4,1$ per $a\equiv_60,1,2,3,4,5$. <b>$A/{\sim}=\{\{0,6,12\},\{1,5,7,11,13\},\{2,4,8,10\},\{3,9\}\}$.</b>`]]);
  A("19-03-08", 5, "or", ["or-ver", "or-min", "or-inf", "or-hasse", "or-ret", "or-dis", "or-sotto"], "Tutto X prima di tutto Y", r`$S$: parti finite e non vuote di $\N$; $X\,\rho\,Y$ se $X=Y$ o ogni elemento di $X$ è $\le$ di ogni elemento di $Y$.`, [
    ["prima", r`Si traduce con due numeri: per $X\ne Y$, <b>$X\,\rho\,Y\sse\max X\le\min Y$</b>.`],
    ["i", r`<b>No</b>: $\{1,2,3,4\}$ e $\{2,5\}$ si accavallano.`],
    ["ii", r`<b>Minimo $\{0\}$</b>. Nessun massimale: $X\,\rho\,\{\max X+1\}$.`],
    ["iii", r`Un maggiorante $Z$ deve avere $\min Z\ge4$ e $\min Z\ge5$: <b>gli $Z$ con $\min Z\ge5$</b>. Il minimo tra questi è $\{5\}$: <b>$\sup\{X,Y\}=\{5\}$</b>.`],
    ["iv", r`Accanto a ogni insieme si scrivono minimo e massimo. <b>Coperture</b>: $A$–$B$, $A$–$C$, $B$–$D$, $B$–$E$, $C$–$E$, $D$–$G$, $E$–$F$, $E$–$G$, $F$–$H$, $G$–$H$. <b>Reticolo distributivo, non complementato</b>: $B$ non è confrontabile solo con $C$, e il loro sup è $E$, non $H$.`],
    ["v", r`<b>Sì, per esempio $I=\{5\}$</b>: si infila tra $B=\{0,4\}$ ed $E=\{6\}$ e non è confrontabile con $C=\{0,6\}$. Compare il pentagonale $A,B,I,E$ con $C$ a lato.`]]);

  // ==================== 18 giugno 2019 ====================
  A("19-06-18", 1, "ar", ["ar-eucl"], "Il teorema di Bézout", r`Enunciato per i numeri interi.`, [
    ["", r`Per ogni $a,b\in\Z$, se $d$ è un massimo comun divisore di $a$ e $b$, <b>esistono $u,v\in\Z$ tali che $d=au+bv$</b>. Conseguenza da sapere: $a$ e $b$ sono coprimi se e solo se esistono $u,v$ con $au+bv=1$.`]]);
  A("19-06-18", 3, "or", ["eq-cla", "or-val", "or-ver", "or-min", "or-ret", "or-dis", "or-costr"], "Parti a meno dell'elemento 1", r`$S=\{0,\dots,9\}$; in $\pw(S)$: $X\,R\,Y\sse X\meno\{1\}=Y\meno\{1\}$; $X\,\sigma\,Y$ se $X=Y$ o $X\meno\{1\}\subset Y\meno\{1\}$.`, [
    ["i", r`<b>$[\varnothing]=\{\varnothing,\{1\}\}$, $[\{1,2\}]=\{\{2\},\{1,2\}\}$.</b>`],
    ["ii", r`$[X]=\{X\meno\{1\},X\cup\{1\}\}$: <b>sempre $2$ elementi</b>, quindi le classi sono $2^{10}:2=2^9$.`],
    ["iii", r`<b>No</b>: $\varnothing$ e $\{1\}$ non sono confrontabili.`],
    ["iv", r`<b>Minimali $\varnothing$ e $\{1\}$, massimali $S$ e $S\meno\{1\}$</b>; né minimo né massimo.`],
    ["v", r`<b>No</b>, ci sono due minimali.`],
    ["vi", r`Il diagramma: minimo; da una parte $a$, poi tre elementi affiancati, poi $b$; dall'altra un elemento $c$ solo; massimo. <b>Reticolo complementato</b> ($c$ è un complemento di tutti gli altri), <b>non distributivo</b>, non booleano.`],
    ["vii", r`Fuori da $1$ la relazione è l'inclusione stretta: basta trovare degli insiemi. <b>$\varnothing$; $\{0\}$; $\{0,2\},\{0,3\},\{0,4\}$; $\{0,2,3,4\}$; $\{5\}$; $\{0,2,3,4,5\}$.</b>`, r`∅<{0} {0}<{0,2} {0}<{0,3} {0}<{0,4} {0,2}<{0,2,3,4} {0,3}<{0,2,3,4} {0,4}<{0,2,3,4} {0,2,3,4}<{0,2,3,4,5} ∅<{5} {5}<{0,2,3,4,5}`]]);

  // ==================== 12 luglio 2019 ====================
  A("19-07-12", 1, "in", ["in-id", "ar-classi"], "Differenza simmetrica di due insiemi di numeri", r`$A=\{n\in\Z\mid n^2<25\land n\equiv_31\}$, $B=\{n\in\N\mid n<6\}$.`, [
    ["", r`$X\triangle Y=(X\meno Y)\cup(Y\meno X)$: gli elementi che stanno in uno solo dei due. $n^2<25$ dà $-4\le n\le4$: <b>$A=\{-2,1,4\}$</b>. $1$ e $4$ sono in comune: <b>$C=\{-2,0,2,3,5\}$</b>.`]]);
  A("19-07-12", 2, "op", ["op-prop", "op-parti", "ar-eq"], "La seconda coordinata non cambia", r`In $\Z_{25}\times\Z_{25}$: $(a,b)*(c,d)=(\ba3ac,b)$.`, [
    ["i", r`<b>Non commutativa</b>, per la seconda coordinata. <b>Associativa</b>: viene sempre $(\ba9ace,b)$.`],
    ["ii", r`$\ba9x=\ba6$ e $y=\ba6$. $9\cdot14=126\equiv_{25}1$, quindi $x=\ba{84}=\ba9$: <b>solo $(\ba9,\ba6)$</b>.`],
    ["iii", r`A destra: $\ba3c=\ba1$, cioè $c=\ba{17}$, con $d$ qualunque: <b>i $25$ elementi $(\ba{17},d)$</b>. Più di uno, quindi <b>nessuno a sinistra</b> e nessun neutro: <b>semigruppo</b>.`],
    ["iv", r`<b>$T_1$ chiusa</b>: la seconda coordinata è fissa e resta $a*c=\ba3ac$. Dentro $T_1$ l'operazione è commutativa e $(\ba{17},\ba9)$ è neutro: <b>monoide commutativo</b>, con simmetrizzabili gli $(a,\ba9)$ con $a$ invertibile in $\Z_{25}$. <b>$T_2$ no</b>: $\ba3\cdot\ba9\cdot\ba9=\ba{243}=\ba{18}\ne\ba9$.`]]);
  A("19-07-12", 3, "or", ["fn-is", "eq-cla", "or-val", "or-ver", "or-min", "or-inf", "or-ret"], "Quanti primi ci sono fino a n", r`$f(n)=|\tau(n)|$, numero dei primi $\le n$, per $n\in\N^*$; $n\,\sigma\,m$ se $n=m$ o $f(n)\ne f(m)$ e $f(n)\mid f(m)$.`, [
    ["i", r`<b>Non iniettiva</b>: $f(3)=f(4)=2$. <b>Suriettiva</b>: $f(1)=0$ e i primi sono infiniti, quindi si raggiunge ogni naturale.`],
    ["ii", r`(a) <b>Vero</b>: $\tau(n)\subseteq\tau(m)$. (b) <b>Falso</b>: $3<4$ ma $f(3)=f(4)$.`],
    ["iii", r`<b>$[1]=\{1\}$; $[9]=\{7,8,9,10\}$</b>: da $7$ fino a prima di $11$, il primo successivo.`],
    ["iv", r`<b>No</b>: $3$ e $4$.`],
    ["v", r`<b>Minimo $2$</b>, l'unico con valore $1$. <b>Massimo $1$</b>, l'unico con valore $0$, che è multiplo di tutti.`],
    ["vi", r`$3$ e $4$ hanno valore $2$. Minoranti: solo $2$, quindi <b>$\inf=2$</b>. Maggioranti: gli $n$ con $f(n)$ pari diverso da $2$, compreso $1$; quelli con valore $4$ ($7,8,9,10$) sono minimali e non confrontabili: <b>niente sup</b>.`],
    ["vii", r`<b>No</b>, per il punto (vi): le altre domande cadono.`]]);

  // ==================== 6 settembre 2019 ====================
  A("19-09-06", 1, "op", ["op-parti", "eq-ver", "eq-cla", "op-bool"], "Sottogruppi di (P(S), △) e l'equivalenza che danno", r`Un sottogruppo di $(G,\cdot)$ è una parte non vuota $H$ chiusa rispetto al prodotto e agli inversi.`, [
    ["i", r`<b>Vero</b>: $K\triangle K=\varnothing$ e $K\triangle\varnothing=K$; ogni elemento è l'inverso di sé stesso.`],
    ["ii.a", r`$L\,R_H\,T\sse L\triangle T\in H$. <b>Riflessiva</b>: $\varnothing\in H$. <b>Simmetrica</b>: $L\triangle T=T\triangle L$. <b>Transitiva</b>: $L\triangle M=(L\triangle T)\triangle(T\triangle M)$, e $H$ è chiuso. Ogni proprietà usa un pezzo della definizione di sottogruppo.`],
    ["ii.b", r`<b>$[\varnothing]=H$</b>, perché $\varnothing\triangle T=T$.`],
    ["ii.c", r`<b>L'uguaglianza</b>: $L\triangle T=\varnothing$ se e solo se $L=T$.`]]);
  A("19-09-06", 2, "ar", ["ar-eq"], "520x ≡ 20 modulo 1210", r`$520x\equiv_{1210}20$.`, [
    ["", r`<b>$[14]_{121}$.</b> $\mcd(520,1210)=10$ divide $20$: $52x\equiv_{121}2$. Euclide: $121=2\cdot52+17$, $52=3\cdot17+1$, quindi $1=7\cdot52-3\cdot121$: l'inverso di $52$ è $7$.`]]);
  A("19-09-06", 3, "or", ["fn-is", "or-val", "or-min", "or-ret", "or-inf", "or-sotto", "ct-parti", "or-dis"], "Aggiungere lo zero e contare", r`$A=\{0,\dots,19\}$, $f(X)=|X\cup\{0\}|$; $X\,\rho\,Y$ se $X=Y$ o $f(X)<f(Y)$.`, [
    ["i", r`<b>Né iniettiva né suriettiva</b>: $f(\varnothing)=f(\{0\})=1$; i valori vanno da $1$ a $20$, il codominio è $\N^*$.`],
    ["ii", r`<b>Minimali $\varnothing$ e $\{0\}$, massimali $A$ e $A\meno\{0\}$</b>; né minimo né massimo.`],
    ["iii", r`<b>Né l'uno né l'altro</b>: $\varnothing$ e $\{0\}$ non sono confrontabili e non hanno minoranti comuni.`],
    ["iv", r`$f(B)=7$: servono gli altri $X$ con $|X\cup\{0\}|=7$. Si scelgono $6$ elementi tra i $19$ diversi da $0$, e $0$ si mette o no: <b>$2\binom{19}6-1$</b>.`],
    ["v", r`(a) Un elemento per valore: <b>$20$</b>. (b) <b>$\{\varnothing,\{1\},\{2\},\{1,2\}\}$</b>, con valori $1,2,2,3$.`]]);

  // ==================== 1 ottobre 2019 ====================
  A("19-10-01", 1, "ar", ["ar-eucl"], "Divisione euclidea e resti", r`Teorema sulla divisione tra interi. (La parte sui polinomi non è nel programma da 6 CFU.)`, [
    ["teorema", r`Per ogni $a,b\in\Z$ con $b\ne0$ esistono e sono unici $q\in\Z$ e $r\in\N$ tali che <b>$a=bq+r$ e $0\le r<|b|$</b>.`],
    ["i", r`Nella divisione per $-7$: <b>$0,1,2,3,4,5,6$, sette resti</b>. Il resto non è mai negativo, anche se lo è il divisore.`]]);
  A("19-10-01", 2, "in", ["in-app", "ar-div", "lg-quant"], "Insiemi di primi definiti con una frase", r`$\mathbb P$ è l'insieme dei primi positivi; $U=\{p\in\mathbb P\mid15\mid p\}$, $K=\{p\in\mathbb P\mid2\ne p\Rightarrow p=17\}$, $H=\{p\in\mathbb P\mid p>170000000\}$.`, [
    ["U", r`<b>$\varnothing$</b>: un multiplo di $15$ non è primo.`],
    ["K", r`<b>$\{2,17\}$</b>: per $p=2$ l'ipotesi è falsa e la condizione è vera; per gli altri serve $p=17$.`],
    ["H△H", r`<b>$\varnothing$</b>, come per ogni insieme: $H$ non serve conoscerlo.`]]);
  A("19-10-01", 3, "or", ["fn-is", "eq-cla", "ct-parti", "or-val", "or-min", "or-ret", "or-hasse", "or-costr"], "Unione di due parti, due ordini diversi", r`$A=\{0,\dots,9\}$, $C=\pw(A)\times\pw(A)$, $f(X,Y)=|X\cup Y|$; $\sigma$ confronta i valori con $<$, $\rho$ con «divide propriamente».`, [
    ["i", r`<b>Né iniettiva né suriettiva</b>; i valori sono $0,\dots,10$, quindi <b>$|\im{f}(C)|=11$</b>.`],
    ["ii", r`<b>$|C/R|=11$.</b>`],
    ["iii", r`$|X\cup Y|=1$: si sceglie l'elemento ($10$ modi) e poi dove sta: solo in $X$, solo in $Y$, in tutti e due. <b>$30$ elementi</b>: $(\{a\},\varnothing)$, $(\varnothing,\{a\})$, $(\{a\},\{a\})$.`],
    ["iv", r`<b>$(\varnothing,\varnothing)$.</b> Ha valore $0$ e nessun'altra ce l'ha. È unica perché, se il valore è positivo, spostando un elemento da un insieme all'altro si ottengono altre coppie.`],
    ["v", r`<b>$\sigma$</b>: minimo $(\varnothing,\varnothing)$; massimali le $3^{10}$ coppie con unione $A$, niente massimo. <b>$\rho$</b>: $0$ è multiplo di tutti, quindi $(\varnothing,\varnothing)$ è il <b>massimo</b>; minimali le $30$ coppie con valore $1$, niente minimo.`],
    ["vi", r`<b>Nessuno dei due</b>: in $\sigma$ due massimali non hanno maggioranti comuni, in $\rho$ due minimali non hanno minoranti comuni.`],
    ["vii", r`I valori sono $1,2,3,6$. Con $\sigma$ è una <b>catena</b>, con $\rho$ è il <b>quadrato</b> dei divisori di $6$. Sono reticoli tutti e due, <b>non isomorfi</b>: nel secondo $2$ e $3$ non sono confrontabili.`, r`({1},{1}) | ({1},{2}) ({1},{2,3}) | ({1,2,3},{4,5,6}) :: Con $\rho$. Con $\sigma$ i quattro elementi stanno in fila.`]]);
  A("19-10-01", 4, "op", ["op-anelli", "ar-eq", "ar-inv"], "Un anello mascherato su ℤ₁₂₈", r`In $\Z_{128}$: $a\oplus b=a+b-\ba3$ e $a*b=\ba3a+\ba3b-ab-\ba6$; che sia un anello commutativo è dato per noto.`, [
    ["i", r`$a*\ba{29}=-\ba{26}a+\ba{81}$, e $\ba{61}$ si ottiene per $26a\equiv_{128}20$. $\mcd(26,128)=2$ divide $20$: $13a\equiv_{64}10$, l'inverso di $13$ è $5$, $a\equiv_{64}50$. <b>$V=\{\ba{50},\ba{114}\}$</b>, quindi $|V|=2$.`],
    ["ii", r`$a\oplus z=a$ dà <b>$0_R=\ba3$</b>.`],
    ["iii", r`$a*\ba0=\ba3a-\ba6=\ba0$ dà $a=\ba2$ ($3$ è invertibile), unico candidato. Funziona: $a*\ba2=\ba3a+\ba6-\ba2a-\ba6=a$. <b>$1_R=\ba2$.</b>`],
    ["iv", r`$\ba1*\ba3=\ba3=0_R$ e $\ba1*\ba{67}=\ba{131}=\ba3=0_R$, con $\ba{67}\ne0_R$: <b>$\ba1$ è un divisore dello zero</b>, quindi non è cancellabile né invertibile.`],
    ["v", r`La domanda ha senso perché $R$ è unitario. In $a*x$ il coefficiente di $x$ è $\ba3-a$: per $a=\ba7$ è $-\ba4$, pari, <b>non invertibile</b>; per $a=\ba8$ è $-\ba5$, dispari, <b>invertibile</b>.`]]);

  // ==================== in itinere, 20 aprile 2018 ====================
  A("initinere-18-04-20", 1, "lg", ["lg-forme"], "Due forme quasi uguali", r`(i) $(p\lor q)\Rightarrow(p\lor(\neg q))$; (ii) $(p\land q)\Rightarrow(p\lor(\neg q))$.`, [
    ["i", r`<b>No</b>: con $p$ falsa e $q$ vera l'ipotesi è vera e la tesi falsa.`],
    ["ii", r`<b>Sì</b>: se $p\land q$ è vera è vera $p$, quindi la tesi.`]]);
  A("initinere-18-04-20", 2, "lg", ["lg-neg", "lg-quant"], "Tradurre una frase e negarla", r`«Per ogni numero intero $a$ esiste un numero naturale $b$ tale che $a+b=5$ oppure $ab=5$».`, [
    ["formula", r`<b>$(\forall a\in\Z)(\exists b\in\N)(a+b=5\lor ab=5)$.</b>`],
    ["negazione", r`<b>$(\exists a\in\Z)(\forall b\in\N)(a+b\ne5\land ab\ne5)$</b>: «esiste un intero $a$ tale che, per ogni naturale $b$, $a+b$ e $ab$ sono diversi da $5$». (È vera la negazione: $a=6$.)`]]);
  A("initinere-18-04-20", 3, "in", ["in-id"], "Due espressioni con la differenza simmetrica", r`Confrontare $(A\meno B)\triangle(C\cap A)$ e $(A\triangle B)\triangle C$.`, [
    ["prima", r`La prima è formata dagli elementi di $A$ che non stanno né in $B$ né in $C$ oppure stanno in tutti e due; la seconda dagli elementi che stanno in un numero <b>dispari</b> dei tre insiemi.`],
    ["i", r`Prima $\subseteq$ seconda: <b>vera</b>, perché «solo in $A$» e «in tutti e tre» sono tutti e due un numero dispari.`],
    ["ii", r`Seconda $\subseteq$ prima: <b>falsa</b>. $B=\{1\}$, $A=C=\varnothing$: la seconda è $\{1\}$, la prima è vuota.`]]);
  A("initinere-18-04-20", 4, "in", ["in-app"], "Definizione di inclusione", r`Che cosa vuol dire che $X$ è contenuto in $Y$?`, [
    ["", r`<b>$\forall x\,(x\in X\Rightarrow x\in Y)$</b>: ogni elemento di $X$ è un elemento di $Y$.`]]);
  A("initinere-18-04-20", 5, "in", ["in-id"], "Operazioni tra due insiemi di interi", r`$H=\{n\in\Z\mid n>-4\}$, $K=\{-5,-7,8,9,10\}$.`, [
    ["", r`$8,9,10$ stanno in tutti e due, $-5$ e $-7$ solo in $K$. <b>$H\cup K=H\cup\{-5,-7\}$; $H\cap K=\{8,9,10\}$; $H\meno K=\{n\in\Z\mid-4<n<8\lor n>10\}$; $K\meno H=\{-5,-7\}$; $H\triangle K=(H\meno K)\cup\{-5,-7\}$.</b>`]]);
  A("initinere-18-04-20", 6, "op", ["op-prop", "op-parti"], "L'operazione −ab sui razionali non nulli", r`In $\Q\meno\{0\}$: $a*b=-ab$.`, [
    ["i", r`<b>Gruppo abeliano</b>: $(a*b)*c=abc=a*(b*c)$; neutro $-1$; il simmetrico di $a$ è $\frac1a$, perché $-a\cdot\frac1a=-1$. Tutti cancellabili, come in ogni gruppo.`],
    ["ii", r`<b>Chiusa.</b> $(\Z\meno\{0\},*)$ è un <b>monoide commutativo</b> con neutro $-1$, non un gruppo: il simmetrico di $2$ sarebbe $\frac12$. Tutti restano cancellabili.`],
    ["iii", r`<b>Non è chiusa</b>: $5*4=-20$, che non è maggiore di $-10$.`]]);
  A("initinere-18-04-20", 7, "fn", ["fn-teo", "fn-def"], "Nove formule sulle applicazioni", r`$f$ è una corrispondenza da $A$ a $B$; $g\colon L\to M$ è un'applicazione.`, [
    ["i", r`$(\forall a\in A)(\exists!b\in B)(b$ corrisponde ad $a)$: <b>$f$ è un'applicazione ben definita</b>. È proprio la definizione.`],
    ["ii", r`$(\forall b\in B)(\exists!a\in A)(b$ corrisponde ad $a)$: se $f$ è un'applicazione, <b>$f$ è biettiva</b> («esiste» è suriettiva, «uno solo» è iniettiva).`],
    ["iii, viii", r`$x=y\Rightarrow g(x)=g(y)$ e $(\forall\ell)(\exists m)(g(\ell)=m)$: <b>nessuna delle due</b>, valgono per ogni applicazione.`],
    ["iv, v, vi", r`<b>Iniettività</b>: la definizione, la contronominale, e «$\ant{g}(\{m\})$ ha al più un elemento».`],
    ["vii, ix", r`<b>Suriettività</b>: $(\forall m)(\exists\ell)(g(\ell)=m)$ e «$\ant{g}(\{m\})\ne\varnothing$».`]]);
  A("initinere-18-04-20", 8, "fn", ["fn-def", "fn-is", "fn-im"], "La stessa formula in ℕ, ℤ e ℚ", r`$x\mapsto1-2x$: $h$ da $\N$ in $\N$, $k$ da $\Z$ in $\Z$, $t$ da $\Q$ in $\Q$.`, [
    ["h", r`<b>Non è un'applicazione</b>: $1-2\cdot1=-1\notin\N$.`],
    ["k", r`<b>Iniettiva, non suriettiva</b>: i valori sono solo i dispari.`],
    ["t", r`<b>Biettiva</b>: da $y=1-2x$ si ricava $x=\frac{1-y}2$, che è l'inversa.`],
    ["insiemi", r`<b>$\im{k}(\{0,-3\})=\{1,7\}$; $\ant{k}(\{-2,1\})=\{0\}$; $\ant{t}(\{-2,1\})=\{\frac32,0\}$.</b> In $\Z$ il valore $-2$ non si raggiunge, in $\Q$ sì.`]]);

  // ==================== in itinere, 21 novembre 2018 ====================
  A("initinere-18-11-21", 1, "lg", ["lg-forme"], "Una doppia implicazione dentro l'altra", r`Tavola di $p\Leftrightarrow(p\Leftrightarrow q)$.`, [
    ["", r`<b>Non è una tautologia: vale quanto $q$.</b> Se $p$ è vera, $p\Leftrightarrow q$ vale $q$ e «vero $\Leftrightarrow q$» è $q$. Se $p$ è falsa, $p\Leftrightarrow q$ vale $\neg q$ e «falso $\Leftrightarrow\neg q$» è ancora $q$.`]]);
  A("initinere-18-11-21", 2, "lg", ["lg-neg"], "Negare una congiunzione con un «per ogni»", r`Negare $x>1\land(\forall a\in\Z)(y>3\Rightarrow a\ne4)$.`, [
    ["", r`<b>$x\le1\lor(\exists a\in\Z)(y>3\land a=4)$.</b> $\land$ diventa $\lor$, $\forall$ diventa $\exists$, la freccia diventa «ipotesi e non tesi». (Un $a=4$ in $\Z$ c'è, quindi si riduce a $x\le1\lor y>3$.)`]]);
  A("initinere-18-11-21", 3, "in", ["in-id"], "Differenza simmetrica e unione", r`Confrontare $A\triangle(B\cup C)$ e $(A\triangle B)\cup(A\triangle C)$.`, [
    ["i", r`Prima $\subseteq$ seconda: <b>vera.</b> Se $t\in A$ e non sta in $B\cup C$, sta in $A\triangle B$; se $t\notin A$ e sta in $B$ o in $C$, sta in una delle due differenze simmetriche.`],
    ["ii", r`Seconda $\subseteq$ prima: <b>falsa.</b> $A=B=\{1\}$, $C=\varnothing$: la seconda è $\{1\}$, la prima è vuota.`]]);
  A("initinere-18-11-21", 4, "in", ["in-app"], "Dieci frasi con graffe e insieme vuoto", r`Vere o false, sapendo che $a\ne\varnothing$?`, [
    ["vere", r`<b>(i)</b> $\{a,a\}=\{a\}$; <b>(ii)</b> $a\in\{a\}$; <b>(iv)</b> $\{a\}\subseteq\{a\}$; <b>(vi)</b> $\forall b(\{a\}\subseteq\{a,b\})$; <b>(viii)</b> $\{\varnothing\}\in\{a,\{\varnothing\}\}$, è uno dei due elementi scritti; <b>(x)</b> $\varnothing\subseteq\{a,\{\varnothing\}\}$, sempre.`],
    ["false", r`<b>(iii)</b> $\{a\}\in\{a\}$: l'unico elemento è $a$, che non è $\{a\}$. <b>(v)</b> $\forall b(\{a\}\in\{a,b\})$: basta $b=a$. <b>(vii)</b> $\{\varnothing\}\subseteq\{a,\{\varnothing\}\}$: vorrebbe dire $\varnothing\in\{a,\{\varnothing\}\}$, che è la <b>(ix)</b>; ma $a\ne\varnothing$ e $\{\varnothing\}\ne\varnothing$.`]]);
  A("initinere-18-11-21", 5, "in", ["in-id"], "Ricostruire un insieme da unione e intersezione", r`$A=\{n\in\N\mid n>6\}$, $B=\{7,9\}$: trovare $X$ con $A\cup X=\N$ e $A\cap X=B$.`, [
    ["", r`<b>$X=\{0,1,2,3,4,5,6,7,9\}$, l'unico.</b> Fuori da $A$ deve contenere tutto quello che manca a $\N$, cioè $0,\dots,6$; dentro $A$ solo gli elementi di $B$.`]]);
  A("initinere-18-11-21", 6, "fn", ["fn-teo", "fn-def"], "Definizione di applicazione e di operazione", r`Due definizioni.`, [
    ["", r`Una corrispondenza $\alpha$ da $X$ a $Y$ è un'<b>applicazione</b> se per ogni $x\in X$ esiste <b>uno e un solo</b> $y\in Y$ tale che $x\,\alpha\,y$. Un'<b>operazione binaria</b> (interna) in $S$ è un'applicazione da $S\times S$ in $S$.`]]);
  A("initinere-18-11-21", 7, "fn", ["fn-comp", "fn-is", "fn-im"], "Intersecare e poi fare il complemento", r`$f\colon X\in\pw(\{0,1\})\mapsto X\cap\{1\}\in\pw(\{1\})$, $g\colon X\in\pw(\{1\})\mapsto\Z\meno X\in\pw(\Z)$, $h=g\circ f$.`, [
    ["i", r`<b>$h(X)=\Z\meno(X\cap\{1\})$</b>, cioè $\Z\meno\{1\}$ se $1\in X$ e $\Z$ se $1\notin X$. <b>$h(\{0\})=\Z$.</b>`],
    ["ii", r`<b>$f$ suriettiva non iniettiva</b> ($f(\{0\})=f(\varnothing)$); <b>$g$ iniettiva non suriettiva</b> (ha solo due valori); <b>$h$ nessuna delle due</b>.`],
    ["iii", r`<b>$\im{f}(\{\{0\},\{1\}\})=\{\varnothing,\{1\}\}$.</b> $\Z$ e $\Z\meno\{1\}$ sono infiniti: <b>$\ant{h}(S)=\pw(\{0,1\})$</b>, tutto il dominio.`]]);
  A("initinere-18-11-21", 8, "op", ["op-anelli", "op-prop"], "Un anello su ℚ × ℚ con unità (1, 2)", r`$(a,b)\oplus(c,d)=(a+c,b+d)$, $(a,b)*(c,d)=(ac,\frac{bd}2)$ in $\Q\times\Q$.`, [
    ["definizioni", r`$a$ è <b>cancellabile a sinistra</b> se per ogni $x,y$ da $ax=ay$ segue $x=y$; la negazione: esistono $x\ne y$ con $ax=ay$. Un <b>anello</b> è $(A,+,\cdot)$ con $(A,+)$ gruppo abeliano, $\cdot$ associativa e distributiva da tutti e due i lati.`],
    ["anello", r`$(\Q\times\Q,\oplus)$ è un gruppo abeliano; distributività: $\frac{b(d+f)}2=\frac{bd}2+\frac{bf}2$. <b>Unità $(1,2)$</b>, perché $\frac{b\cdot2}2=b$.`],
    ["i", r`<b>Le coppie con tutte e due le coordinate non nulle</b>; l'inverso di $(a,b)$ è $(\frac1a,\frac4b)$.`],
    ["ii", r`<b>No e no.</b> $(0,\frac13)*(1,0)=(0,0)$: è un divisore dello zero, quindi non è cancellabile. $(3,-\frac12)$ è invertibile, quindi non è un divisore dello zero.`],
    ["iii", r`<b>No</b>: $(1,1)*(1,1)=(1,\frac12)\notin\Z\times\Z$.`]]);
})();
