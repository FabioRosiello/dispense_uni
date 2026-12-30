/* Archivio spiegato: prove del 2014. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 28 gennaio 2014 ====================
  A("14-01-28", 2, "or", ["fn-is", "fn-im", "eq-cla", "or-val", "or-min", "or-inf", "or-hasse", "or-ret", "or-dis"], "Il più piccolo primo di un insieme", r`Per $X$ non vuoto, con elementi $\ge2$, $f(X)$ è il più piccolo primo che divide un elemento di $X$; $X\,R\,Y$ se $X=Y$ o $f(X)<f(Y)$.`, [
    ["i", r`<b>Non iniettiva</b>: $f(\{2\})=f(\{4\})$. <b>Suriettiva</b>: $f(\{p\})=p$.`],
    ["ii", r`<b>$f(D)=3$; $f(3\N^\#)=2$</b>, perché tra i multipli positivi di $3$ c'è $6$.`],
    ["iii", r`$f(\{6\})=2$: <b>gli insiemi che contengono almeno un numero pari</b>.`],
    ["iv", r`<b>Minimali quelli con $f=2$</b>, niente minimo; <b>nessun massimale</b>, perché i primi sono infiniti.`],
    ["v", r`$f$ vale $3$ su tutti e due ($9$ e $15$). Minoranti: <b>gli insiemi con un numero pari</b>. Maggioranti: <b>quelli senza multipli di $2$ né di $3$</b>. Con valore $2$ e con valore $5$ ce ne sono infiniti: <b>né inf né sup</b>.`],
    ["vi", r`<b>No</b>, per il punto (v).`],
    ["vii", r`Valori $2,3,3,7,11$: un quadrato $\{2,5\},\{7,9\},\{11,15\},\{7,11\}$ con $\{11,13,29\}$ sopra. <b>Reticolo distributivo, non complementato</b> ($\{7,11\}$ è confrontabile con tutti), non booleano.`, r`{2,5} | {7,9} {11,15} | {7,11} | {11,13,29}`],
    ["viii", r`<b>No</b>: $|B|=5$ non è una potenza di $2$.`]]);
  A("14-01-28", 3, "op", ["op-prop", "op-parti", "op-omo"], "Il prodotto di a + b√2", r`In $\R\times\R$: $(a,b)*(c,d)=(ac+2bd,ad+bc)$, semigruppo commutativo.`, [
    ["i", r`<b>Neutro $(1,0)$</b>: $(a\cdot1+0,\ 0+b\cdot1)=(a,b)$.`],
    ["ii", r`$(2c+4d,\ 2c+2d)=(1,0)$: $c=-d$ e $2d=1$. <b>L'inverso di $(2,2)$ è $(-\frac12,\frac12)$.</b> Per $(\sqrt2,1)$: $c=-\sqrt2d$, e la prima coordinata diventa $-2d+2d=0\ne1$: <b>non è invertibile</b>.`],
    ["iii", r`<b>Sì e sì</b>: $(a,0)*(c,0)=(ac,0)$, e $(a,0)\mapsto a$ è un isomorfismo.`],
    ["iv", r`<b>No</b>: $(0,1)*(0,1)=(2,0)$.`]]);
  A("14-01-28", 4, "ar", ["ar-eq"], "Per quali m l'equazione ha soluzione", r`$\ba4\ba a+\ba3=\ba5+\ba7$ in $\Z_m$.`, [
    ["", r`È $4a\equiv_m9$: ha soluzioni se e solo se $\mcd(4,m)$ divide $9$, cioè <b>per $m$ dispari</b>. Tra $10$ e $20$ il minimo è $n=11$: $4\cdot3\equiv_{11}1$, quindi $a\equiv_{11}27\equiv_{11}5$: <b>$\ba a=\ba5$</b>.`]]);

  // ==================== 18 febbraio 2014 ====================
  A("14-02-18", 1, "eq", ["eq-par"], "Partizioni in due blocchi", r`$|A|=4$, partizioni con esattamente due blocchi.`, [
    ["", r`<b>$2^3-1=7$.</b> Si fissa un elemento e si decide quali degli altri tre stanno con lui; non tutti, se no l'altro blocco è vuoto. ($4$ del tipo $1+3$, $3$ del tipo $2+2$.)`]]);
  A("14-02-18", 2, "eq", ["eq-ver", "eq-cla", "ar-classi"], "Resti uguali o con somma 7", r`$n\,\alpha\,m$ se $n=m$ o i resti modulo $7$ hanno somma $7$; $n\,\beta\,m$ se $n\equiv_7m$ o i resti hanno somma $7$.`, [
    ["α", r`<b>Non è transitiva</b>: $1\,\alpha\,6$ e $6\,\alpha\,8$, ma $1$ e $8$ sono diversi e i loro resti hanno somma $2$.`],
    ["β", r`$\mathrm{rest}(m,7)=7-\mathrm{rest}(n,7)$ vuol dire $m\equiv_7-n$: quindi $n\,\beta\,m\sse m\equiv_7\pm n$. <b>È un'equivalenza</b>: riflessiva, simmetrica, e componendo segni $\pm$ si ottiene ancora un segno $\pm$.`],
    ["quoziente", r`<b>$4$ elementi: $[0]_7$, $[1]_7\cup[6]_7$, $[2]_7\cup[5]_7$, $[3]_7\cup[4]_7$.</b>`]]);
  A("14-02-18", 3, "or", ["or-min", "or-inf", "or-hasse", "or-ret", "or-dis", "or-sotto"], "Minore o uguale, e i primi contenuti", r`In $\Z$: $a\,\sigma\,b$ se $a\le b$ e ogni primo che divide $a$ divide $b$.`, [
    ["i", r`<b>No</b>: $2$ e $3$.`],
    ["ii", r`<b>Minimale solo $-1$</b>: gli unici numeri senza primi sono $\pm1$; ogni altro $a\ne0$ con $|a|\ge2$ ha sotto $-|a|^k$ per $k$ grande, e sotto $0$ e $1$ c'è $-1$. <b>Massimale solo $0$</b>: nessun numero positivo è divisibile per tutti i primi. Ma $-1\,\sigma\,-2$ e $1\,\sigma\,0$ sono false: <b>né minimo né massimo</b>.`],
    ["iii", r`<b>No</b>: $0$ e $1$ non hanno maggioranti comuni.`],
    ["iv", r`Serve $n\le10$, con al più il primo $2$ in comune: <b>$\{1,2,4,8\}\cup\{-2^k\mid k\in\N\}$, $\inf A=8$</b>. (Non è il MCD!)`],
    ["v", r`<b>Coperture</b>: $-1$–$0$, $-1$–$1$, $1$–$2$, $1$–$3$, $2$–$4$, $3$–$12$, $4$–$10$, $4$–$12$, $10$–$30$, $12$–$30$, $30$–$60$.`],
    ["vi", r`<b>No</b>: $0$ e $60$ sono due massimali.`],
    ["vii", r`Se resta $0$, non ha maggioranti comuni con gli altri: <b>$x=0$ è l'unica scelta</b>, e il resto è un reticolo. <b>Non distributivo</b>: $1,2,4,12$ con $3$ a lato è un pentagonale. <b>Non complementato</b> ($1$ è confrontabile con tutti), non booleano.`],
    ["viii", r`<b>No.</b> $0$ va tolto; un booleano con $8$ elementi ha tre atomi, qui invece $-1$ ha sopra solo $1$, e togliendo $1$ o $-1$ gli atomi diventano due, $2$ e $3$.`]]);
  A("14-02-18", 4, "ar", ["ar-eq", "ar-inv", "fn-is"], "Un'equazione usata per studiare fₖ", r`$8x\equiv_{34}2$; $f_k(\ba n)=\ba n(\ba4k-\ba1)$ in $\Z_{17}$.`, [
    ["i", r`<b>$[13]_{17}$.</b> Si divide per $2$: $4x\equiv_{17}1$, e $4\cdot13=52\equiv_{17}1$.`],
    ["ii", r`$17$ è primo: $f_k$ è biettiva se $\ba4k-\ba1\ne\ba0$, altrimenti è costante. $4k\equiv_{17}1$ solo per $k=\ba{13}$: <b>iniettiva, e suriettiva, per i $16$ valori $k\ne\ba{13}$</b>.`]]);

  // ==================== 18 marzo 2014 ====================
  A("14-03-18", 1, "op", ["op-anelli"], "Domini di integrità e campi", r`Definizioni e tre esempi.`, [
    ["definizioni", r`<b>Dominio di integrità</b>: anello commutativo unitario, non nullo, senza divisori dello zero diversi da $0$. <b>Campo</b>: anello commutativo unitario, non nullo, in cui ogni elemento diverso da $0$ è invertibile.`],
    ["i", r`<b>$\Z$</b>: $2$ non è invertibile.`],
    ["ii", r`<b>Non esiste</b>: se $ab=0$ e $a\ne0$ è invertibile, $b=a^{-1}ab=0$.`],
    ["iii", r`<b>$\Z_6$</b>: $\ba2\cdot\ba3=\ba0$.`]]);
  A("14-03-18", 3, "or", ["or-ret", "or-inf", "or-dis"], "Sette frasi sui reticoli", r`$(X,\le)$ insieme ordinato non vuoto. Vero o falso?`, [
    ["i", r`<b>Falso</b>: $(\Z,\le)$.`],
    ["ii", r`<b>Falso</b>: un minimo, due elementi, altri due sopra tutti e due, un massimo. I primi due non hanno sup.`],
    ["iii", r`<b>Vero</b>: si fa il sup (l'inf) di due elementi alla volta, e con un numero finito si arriva in fondo.`],
    ["iv", r`<b>Vero</b>: un elemento $a$ diverso dal minimo e dal massimo è confrontabile con ogni $b$, quindi $\{a\land b,a\lor b\}=\{a,b\}$ non può essere $\{0,1\}$.`],
    ["v", r`<b>Vero</b>: in una catena non c'è posto né per un trirettangolo né per un pentagonale.`],
    ["vi", r`<b>Falso</b>: una catena di $4$ elementi.`],
    ["vii", r`<b>Vero</b>: per il teorema di Stone è isomorfo a $(\pw(S),\subseteq)$, che ha $2^{|S|}$ elementi.`]]);
  A("14-03-18", 4, "op", ["op-anelli", "ar-inv", "ar-eq"], "L'anello ℤ₆ × ℤ₁₉", r`Operazioni componente per componente. Zero $(\ba0,\ba0)$, unità $(\ba1,\ba1)$; le proprietà si leggono in ogni coordinata.`, [
    ["i", r`<b>Invertibili le $(a,b)$ con $a\in\{\ba1,\ba5\}$ e $b\ne\ba0$: $2\cdot18=36$.</b> Se $(a,b)$ non lo è, $a$ annulla qualche $x\ne\ba0$ (e allora $(a,b)*(x,\ba0)=(\ba0,\ba0)$) oppure $b=\ba0$ (e allora $(a,b)*(\ba0,\ba1)=(\ba0,\ba0)$). <b>Divisori dello zero non nulli: $6\cdot19-1-36=77$.</b>`],
    ["ii", r`$4x\equiv_68$: si divide per $2$, $2x\equiv_31$, $x\equiv_32$, cioè $\ba2$ e $\ba5$. $8y\equiv_{19}4$: $2y\equiv_{19}1$, $y=\ba{10}$. <b>$(\ba2,\ba{10})$ e $(\ba5,\ba{10})$.</b>`]]);

  // ==================== 21 maggio 2014 ====================
  A("14-05-21", 1, "or", ["fn-is", "eq-cla", "ar-div", "lg-quant", "or-val", "or-ver", "or-min", "or-ret", "or-dis"], "Ordinare per numero di divisori", r`$f(n)=|D(n)|$, numero dei divisori naturali di $n\ge1$; $x\,\Sigma\,y$ se $x=y$ o $f(x)<f(y)$.`, [
    ["i, ii", r`<b>Suriettiva</b>: $f(2^{k-1})=k$. <b>Non iniettiva</b>: $f(2)=f(3)$.`],
    ["iii", r`<b>$[1]=\{1\}$; $[7]$: tutti i primi; $[6]$: i numeri $p^3$ e $pq$</b> con $p\ne q$ primi, che hanno $4$ divisori.`],
    ["iv", r`<b>(a) Falsa</b>: $4<5$ ma $4$ ha $3$ divisori e $5$ ne ha $2$. <b>(b) Falsa</b>, con gli stessi numeri. <b>(c) Vera</b>: i divisori di $x$ dividono $y$, e in più c'è $y$ stesso.`],
    ["v", r`<b>No</b>: $2$ e $3$.`],
    ["vi", r`<b>Solo $1$</b>: ogni altra classe ha infiniti elementi.`],
    ["vii", r`<b>Minimo $1$, nessun massimo</b>: $f(2n)>f(n)$.`],
    ["viii", r`Valori: $1$; $2$ per $2,3,5$; $3$ per $4$; $4$ per $6$. <b>È un reticolo, non distributivo</b> ($1,2,3,5,4$ è un trirettangolo) <b>né complementato</b> ($4$ è confrontabile con tutti).`, r`1 | 2 3 5 | 4 | 6`]]);
  A("14-05-21", 2, "op", ["op-anelli", "ar-inv", "ct-app"], "L'anello delle applicazioni da ℤ₉ a ℤ₉", r`$A$: applicazioni da $\Z_9$ a $\Z_9$, con somma e prodotto valore per valore.`, [
    ["definizioni", r`<b>Anello</b>: $(A,+)$ gruppo abeliano, $\cdot$ associativa e distributiva dai due lati. <b>Commutativo</b> se lo è $\cdot$, <b>unitario</b> se $\cdot$ ha neutro.`],
    ["i", r`(a) La <b>costante $\ba0$</b>. (b) <b>$x\mapsto-f(x)$</b>. (c) La <b>costante $\ba1$</b>. (d) Le applicazioni con <b>tutti i valori in $\mathcal U(\Z_9)=\{\ba1,\ba2,\ba4,\ba5,\ba7,\ba8\}$</b>, che sono $6^9$.`],
    ["ii", r`<b>$f_a+f_b=f_{a+b}$ e $f_a\cdot f_b=f_{ab}$.</b>`],
    ["iii", r`$7\cdot4=28\equiv_91$: <b>$f_{\ba4}$</b>.`]]);

  // ==================== 24 giugno 2014 ====================
  A("14-06-24", 1, "ar", ["ar-div", "ar-eucl"], "Divisori, MCD, mcm", r`Definizioni; poi $28$ e $6$.`, [
    ["", r`$b$ <b>divide</b> $a$ se $a=bc$ con $c\in\Z$. $d$ è un <b>massimo comun divisore</b> di $a$ e $b$ se li divide tutti e due e ogni loro divisore comune divide $d$. Divisori di $28$: <b>$\pm1,\pm2,\pm4,\pm7,\pm14,\pm28$</b>. <b>$\mcd(28,6)=2$, $\mcm(28,6)=\frac{28\cdot6}2=84$.</b>`]]);
  A("14-06-24", 2, "or", ["fn-is", "eq-cla", "ar-div", "or-val", "or-min", "or-inf", "or-ret", "or-hasse", "or-dis"], "L'esponente più alto", r`$f(n)$ è il massimo esponente nella fattorizzazione di $n>1$; $x\,\Sigma\,y$ se $x=y$ o $f(x)<f(y)$.`, [
    ["i, ii", r`<b>Suriettiva</b>: $f(2^k)=k$. <b>Non iniettiva</b>: $f(2)=f(3)$.`],
    ["iii", r`$f(30)=f(7)=1$: è la stessa classe, <b>i prodotti di primi distinti</b>.`],
    ["iv, v", r`<b>Infiniti tutti e due</b>: $f(4)=2$, e nella classe ci sono tutti i $p^2$ con $p$ primo; le classi sono tante quanti i valori di $f$, cioè tutti i naturali $\ge1$.`],
    ["vi", r`<b>No</b>: $2$ e $3$.`],
    ["vii", r`<b>Minimali i prodotti di primi distinti</b>, niente minimo; <b>nessun massimale</b>.`],
    ["viii", r`$49=7^2$ e $88=2^3\cdot11$ hanno valori $2$ e $3$, quindi $49\,\Sigma\,88$: <b>$\inf=49$, $\sup=88$</b>. Minoranti: $49$ e gli $n$ con $f(n)=1$. Maggioranti: $88$ e gli $n$ con $f(n)\ge4$.`],
    ["ix", r`<b>No</b>: due minimali non hanno minoranti comuni.`],
    ["x", r`Valori: $1$ per $77$; $2$ per $12,18,49$; $4$ per $16,80$. Tre strati collegati completamente.`, r`77 | 12 18 49 | 16 80`],
    ["xi", r`<b>Minimo $77$</b>; <b>massimali $16$ e $80$</b>, niente massimo.`],
    ["xii", r`<b>No</b>, ci sono due massimali.`],
    ["xiii", r`<b>$a=16$</b> (o $80$): resta il trirettangolo, <b>complementato e non distributivo</b>.`]]);

  // ==================== 14 luglio 2014 ====================
  A("14-07-14", 1, "ar", ["ar-eq", "ar-eucl", "op-anelli", "lg-quant"], "Cinque affermazioni da giudicare", r`Su $24x\equiv_{128}40$, sui domini di integrità, su un insieme definito con un'implicazione.`, [
    ["i", r`<b>Vero</b>: $\mcd(24,128)=8$ divide $40$.`],
    ["ii", r`<b>Falso</b>: le soluzioni sono una classe modulo $\frac{128}8=16$, cioè $8$ classi modulo $128$.`],
    ["iii", r`<b>Vero</b>: è la (i) scritta in un altro modo, $24a-40$ multiplo di $128$.`],
    ["iv", r`<b>Falso</b>: quella è (in parte) la definizione di campo. $\Z$ è un dominio di integrità e $2$ non è invertibile.`],
    ["v", r`<b>Falso</b>: se $n\notin A$ l'implicazione è vera. L'insieme è $\N\meno A$, non $\varnothing$.`]]);
  A("14-07-14", 2, "eq", ["eq-ver", "eq-cla", "eq-cong"], "Due congruenze che ne fanno una", r`In $\{0,\dots,8\}$: $a\sim b$ se $a^2\equiv_4b^2$ e $10a+1\equiv_{15}10b+1$.`, [
    ["i", r`È il <b>nucleo</b> di $a\mapsto([a^2]_4,[10a+1]_{15})$, quindi un'equivalenza.`],
    ["ii", r`$a^2$ modulo $4$ è $0$ per i pari e $1$ per i dispari: stessa parità. $10a\equiv_{15}10b$ equivale a $2a\equiv_32b$, cioè $a\equiv_3b$. Insieme: $a\equiv_6b$. <b>$\{0,6\},\{1,7\},\{2,8\},\{3\},\{4\},\{5\}$: sei classi.</b>`]]);
  A("14-07-14", 3, "or", ["or-ver", "or-ret", "or-min", "or-inf", "or-hasse", "or-sotto", "or-dis"], "Divisibilità con un bit in più", r`In $\N\times\{0,1\}$: $(a,i)\,\rho\,(b,j)$ se $a\mid b$ <b>e</b> $i\le j$; $\sigma$ è la stessa cosa con «oppure».`, [
    ["i", r`$\rho$ è <b>d'ordine</b> perché lo sono le due relazioni di partenza, coordinata per coordinata. $\sigma$ <b>no</b>: $(2,0)\,\sigma\,(3,0)$ e $(3,0)\,\sigma\,(2,0)$, perché $0\le0$.`],
    ["ii", r`<b>Sì</b>: inf e sup si fanno per coordinate (MCD e minimo, mcm e massimo). <b>Minimo $(1,0)$, massimo $(0,1)$</b>, unici minimale e massimale.`],
    ["iii", r`Multipli comuni di $10$, $14$ e $2$, con seconda coordinata $1$: <b>$\{(70k,1)\mid k\in\N\}$, $\sup A=(70,1)$</b>.`],
    ["iv", r`<b>Coperture</b>: $(1,0)$–$(2,0)$, $(2,0)$–$(2,1)$, $(2,0)$–$(4,0)$, $(2,0)$–$(6,0)$, $(2,0)$–$(10,0)$, $(2,1)$–$(100,1)$, $(4,0)$–$(100,1)$, $(10,0)$–$(100,1)$. <b>Non è un reticolo.</b>`],
    ["v", r`<b>Minimo $(1,0)$; massimali $(6,0)$ e $(100,1)$</b>, perché $6\nmid100$; niente massimo.`],
    ["vi", r`<b>$a=(300,1)$.</b> Un reticolo finito ha massimo, e $(6,0)$ e $(100,1)$ non sono confrontabili: <b>$a$ deve per forza essere il massimo</b>. <b>Non distributivo</b>: $(2,0),(2,1),(4,0),(10,0),(100,1)$ è un trirettangolo. <b>Non complementato</b>: $(2,0)$ è confrontabile con tutti.`]]);
  A("14-07-14", 4, "op", ["op-anelli", "ar-inv"], "Un anello in cui tutti annullano qualcuno", r`In $\Z_{15}$: $a*b=\ba5ab$, con la somma usuale.`, [
    ["i", r`<b>È un anello commutativo</b>: associativa ($\ba{25}abc$ in tutti e due i modi) e distributiva. <b>Non unitario</b>: $5e\equiv_{15}1$ non ha soluzioni.`],
    ["ii", r`<b>Tutti e tre</b>: $a*\ba3=\ba{15}a=\ba0$ per ogni $a$, e $\ba3\ne\ba0$.`],
    ["iii", r`<b>Tutti gli elementi di $\Z_{15}$</b>, per lo stesso motivo.`]]);

  // ==================== 5 settembre 2014 ====================
  A("14-09-05", 1, "eq", ["eq-par"], "Partizioni di ℤ con 5 blocchi e con infiniti blocchi", r`Definizione e due esempi.`, [
    ["definizione", r`Una partizione di $S$ è un insieme di parti di $S$ <b>non vuote, a due a due disgiunte, con unione $S$</b>.`],
    ["i", r`<b>$\{[0]_5,[1]_5,[2]_5,[3]_5,[4]_5\}$</b>, il quoziente della congruenza modulo $5$.`],
    ["ii", r`<b>$\{\{n\}\mid n\in\Z\}$.</b>`]]);
  A("14-09-05", 2, "ar", ["ar-inv", "op-anelli"], "3 invertibili e 7 divisori dello zero", r`Esiste $m$ con esattamente $3$ invertibili e $7$ divisori dello zero (escluso lo zero) in $\Z_m$?`, [
    ["", r`<b>No.</b> In $\Z_m$ ogni elemento non nullo è invertibile o divisore dello zero, quindi $m=1+3+7=11$. Ma $11$ è primo: $\Z_{11}$ è un campo, con $10$ invertibili.`]]);
  A("14-09-05", 3, "or", ["fn-is", "or-ver", "or-min", "or-hasse"], "Le quattro applicazioni da due a due elementi", r`$X$: applicazioni da $S=\{a,b\}$ a $T=\{0,1\}$; $f\,\Sigma\,g$ se $f(s)\le g(s)$ per ogni $s$.`, [
    ["i", r`Scriviamo $f$ come coppia $(f(a),f(b))$: <b>$(0,0),(0,1),(1,0),(1,1)$</b>.`],
    ["ii", r`<b>$(0,1)$ e $(1,0)$ sono biettive; le due costanti né iniettive né suriettive.</b>`],
    ["iii", r`Le proprietà di $\le$ valgono su ogni $s$; se $f(s)\le g(s)\le f(s)$ per ogni $s$, allora $f=g$.`],
    ["iv", r`<b>No</b>: $(0,1)$ e $(1,0)$.`],
    ["v", r`<b>Minimo la costante $0$, massimo la costante $1$.</b>`],
    ["vi, vii", r`È il quadrato. <b>Sì, con $|Y|=2$</b>: per esempio $Y=S$, con $f\mapsto\{s\in S\mid f(s)=1\}$.`, r`(0,0) | (0,1) (1,0) | (1,1)`]]);
  A("14-09-05", 4, "op", ["op-prop", "ar-inv"], "Un monoide su ℤ₁₂ × ℤ₁₂", r`$(a_1,b_1)*(a_2,b_2)=(a_1a_2,a_1b_2+b_1)$.`, [
    ["i", r`<b>Associativa</b>: viene sempre $(a_1a_2a_3,\ a_1a_2b_3+a_1b_2+b_1)$. <b>Neutro $(\ba1,\ba0)$.</b> <b>Non commutativo</b>: $(\ba1,\ba1)*(\ba2,\ba0)=(\ba2,\ba1)$, $(\ba2,\ba0)*(\ba1,\ba1)=(\ba2,\ba2)$.`],
    ["ii", r`<b>Le $(a,b)$ con $a\in\{\ba1,\ba5,\ba7,\ba{11}\}$</b>, con inversa $(a^{-1},-a^{-1}b)$; in $\Z_{12}$ si ha $a^{-1}=a$.`],
    ["iii", r`$-7\cdot2=-14\equiv_{12}10$: <b>$(\ba7,\ba{10})$</b>.`]]);

  // ==================== 8 ottobre 2014 ====================
  A("14-10-08", 1, "ar", ["ar-div", "eq-ver", "eq-cla"], "Insiemi di divisori e di multipli", r`$D(a)$: divisori di $a$ in $\Z$; $M(a)$: multipli di $a$; $a\,\rho\,b\sse M(a)=M(b)$.`, [
    ["i", r`<b>$\{\pm11^i\mid0\le i\le273\}$.</b>`],
    ["ii", r`<b>Sì, $a=0$</b>: $D(0)=\Z$.`],
    ["iii", r`Divisori di tutti: <b>$\bigcap D(a)=\{1,-1\}$</b>. Ogni numero divide sé stesso: <b>$\bigcup D(a)=\Z$</b>.`],
    ["iv", r`È il <b>nucleo</b> dell'applicazione $a\mapsto M(a)$.`],
    ["v", r`$M(a)=M(15)$ se $a$ e $15$ si dividono a vicenda: <b>$\{15,-15\}$</b>.`]]);
  A("14-10-08", 2, "or", ["or-ver", "or-min", "or-inf", "or-ret"], "Moltiplicare per potenze di 2", r`In $\N^+$: $x\,\Sigma\,y\sse(\exists n\in\N)(y=x2^n)$.`, [
    ["i", r`Riflessiva con $n=0$; transitiva perché $x2^n2^m=x2^{n+m}$; antisimmetrica perché $x=x2^{n+m}$ obbliga $n+m=0$, cioè $n=m=0$.`],
    ["ii", r`<b>Minimali i dispari</b>, che non sono il doppio di nessuno; <b>nessun massimale</b> ($x\,\Sigma\,2x$); né minimo né massimo.`],
    ["iii", r`Moltiplicare per $2^n$ non cambia la parte dispari. Viceversa, se $k_x=k_y$, il numero con esponente più grande è l'altro per una potenza di $2$.`],
    ["iv", r`Se $z$ è un maggiorante, $z=x2^n=y2^m$ ha la stessa parte dispari di $x$ e di $y$: per (iii) sono confrontabili. Lo stesso per i minoranti. Il viceversa è chiaro.`],
    ["v", r`In un reticolo ogni coppia ha maggioranti, quindi per (iv) è confrontabile: totalmente ordinato. Viceversa, ogni insieme totalmente ordinato è un reticolo.`]]);
  A("14-10-08", 3, "op", ["op-prop", "op-anelli"], "Matrici triangolari scritte come terne", r`In $\Z^3$: $(a,b,c)*(e,f,g)=(ae,af+bg,cg)$, $\oplus$ per coordinate.`, [
    ["i", r`<b>Monoide con neutro $(1,0,1)$, non commutativo</b>: $(1,0,0)*(0,1,0)=(0,1,0)$, nell'altro ordine $(0,0,0)$.`],
    ["ii", r`$(\Z^3,\oplus)$ è un gruppo abeliano, e $*$ è distributiva perché ogni coordinata è una somma di prodotti. <b>Anello unitario non commutativo.</b>`],
    ["iii", r`<b>Tutti e due.</b> Sinistro: $(1,-2,0)*(0,2,1)=(0,2-2,0)=(0,0,0)$. Destro: $(0,1,0)*(1,-2,0)=(0,0,0)$.`],
    ["iv", r`<b>No</b>: la terza coordinata chiederebbe $2g=1$ in $\Z$.`]]);

  // ==================== 12 novembre 2014 ====================
  A("14-11-12", 1, "or", ["or-min", "or-dis"], "Minimo e minimale, con due esempi", r`Definizioni in $(S,\le)$.`, [
    ["definizioni", r`$m$ è il <b>minimo</b> se $m\le x$ per ogni $x\in S$; è <b>minimale</b> se nessun $x\ne m$ è $\le m$.`],
    ["i", r`<b>$(\pw(\{1,2\}),\subseteq)$.</b>`],
    ["ii", r`<b>$(\Z,\le)$.</b>`]]);
  A("14-11-12", 2, "or", ["fn-is", "ct-parti", "eq-cla", "or-val", "or-min", "or-ret", "or-costr"], "Quanti elementi in comune", r`$S=\{0,\dots,7\}$, $f(X,Y)=|X\cap Y|\in\{0,\dots,8\}$; $\Sigma$: uguali o valore minore.`, [
    ["i", r`<b>Non iniettiva</b>: $f(\varnothing,\varnothing)=f(\varnothing,S)$. <b>Suriettiva</b>: $f(X,X)=|X|$.`],
    ["ii", r`Le parti che non contengono $4$: <b>$2^7=128$</b>.`],
    ["iii", r`<b>$9$ classi.</b> <b>Sì, $(S,S)$</b>: è l'unica coppia con $|X\cap Y|=8$.`],
    ["iv", r`<b>Minimali le coppie disgiunte</b>, niente minimo; <b>massimo $(S,S)$</b>.`],
    ["v", r`<b>No</b>: due minimali.`],
    ["vi", r`Valori $0,1,1,2$: <b>$\{(\varnothing,\varnothing),(\{0\},\{0\}),(\{1\},\{1\}),(\{0,1\},\{0,1\})\}$</b>.`, r`(∅,∅) | ({0},{0}) ({1},{1}) | ({0,1},{0,1})`],
    ["vii", r`Al più un elemento per valore: <b>$9$</b>.`]]);
  A("14-11-12", 3, "op", ["op-insiemi", "op-prop", "op-parti"], "Differenza simmetrica e unione in coppia", r`In $\pw(\Z)\times\pw(\Z)$: $(A,B)*(A',B')=(A\triangle A',B\cup B')$.`, [
    ["i", r`<b>Commutativa e associativa</b>, coordinata per coordinata. <b>Neutro $(\varnothing,\varnothing)$.</b>`],
    ["ii", r`$B\cup B'=\varnothing$ obbliga $B=\varnothing$: <b>le coppie $(A,\varnothing)$</b>, ognuna simmetrica di sé stessa.`],
    ["iii", r`<b>Monoide commutativo</b>, non gruppo.`],
    ["iv", r`$\N\triangle X=\{-1,0,1\}$ dà $X=\N\triangle\{-1,0,1\}=\{-1\}\cup\{n\in\N\mid n\ge2\}$. $\{1\}\cup Y=\N$ dà $Y=\N$ oppure $Y=\N\meno\{1\}$: <b>esiste, ma non è unica</b>.`],
    ["v", r`<b>(a) Non chiusa</b>: $(\{1\},\{1\})*(\{1\},\{1\})=(\varnothing,\{1\})$. <b>(b) Chiusa</b>: $(X\triangle Y,\varnothing)$, un gruppo abeliano. <b>(c) Chiusa</b>: $(\varnothing,X\cup Y)$, un monoide commutativo, non un gruppo.`]]);

  // ==================== 10 dicembre 2014 ====================
  A("14-12-10", 1, "op", ["op-anelli", "op-bool"], "È un anello? È un campo?", r`Definizioni; tre strutture da giudicare.`, [
    ["definizioni", r`<b>Anello</b>: $(A,+)$ gruppo abeliano, $\cdot$ associativa e distributiva dai due lati. <b>Campo</b>: anello commutativo unitario non nullo in cui ogni elemento $\ne0$ è invertibile.`],
    ["i", r`<b>No</b>: in $(\N,+)$ mancano gli opposti.`],
    ["ii", r`<b>No</b>, se $S\ne\varnothing$: $\meno$ non è associativa. $(S\meno S)\meno S=\varnothing$, ma $S\meno(S\meno S)=S$.`],
    ["iii", r`<b>No</b>: con $a\ne b$ in $S$, $\{a\}\cap\{b\}=\varnothing$: ci sono divisori dello zero.`],
    ["esempi", r`Campo infinito <b>$\Q$</b>, campo finito <b>$\Z_2$</b>.`]]);
  A("14-12-10", 2, "ar", ["ar-inv", "fn-is", "eq-cla"], "Moltiplicare per 3 e per 5 in ℤ₁₂₅", r`$\varphi_n(x)=\ba nx$ in $\Z_{125}$.`, [
    ["i", r`<b>$\varphi_3$ biettiva, $\varphi_5$ né iniettiva né suriettiva</b>: $\varphi_5(\ba0)=\varphi_5(\ba{25})$. Decide l'<b>invertibilità</b>: $\ba3$ è invertibile (cancellabile), $\ba5$ è un divisore dello zero.`],
    ["ii", r`$\mcd(n,125)=1$: <b>gli $n$ non multipli di $5$</b>.`],
    ["iii", r`$5x\equiv_{125}0$ vuol dire $25\mid x$: <b>$[\ba0]=\{\ba0,\ba{25},\ba{50},\ba{75},\ba{100}\}$, $5$ elementi</b>. I valori sono i multipli di $\ba5$: <b>$25$</b> ($=125:5$).`]]);
  A("14-12-10", 3, "or", ["or-ver", "or-min", "or-ret"], "Differenza pari e non negativa", r`In $\Z$: $a\,\Sigma\,b\sse(\exists h\in2\N)(a+h=b)$.`, [
    ["i", r`Riflessiva con $h=0$; transitiva perché la somma di due numeri di $2\N$ sta in $2\N$; antisimmetrica perché $h+h'=0$ in $\N$ dà $h=h'=0$. <b>Non totale</b>: $0$ e $1$.`],
    ["ii", r`$x$ pari: <b>tutti i pari</b>; $x$ dispari: <b>tutti i dispari</b>.`],
    ["iii", r`<b>Nessuno</b>: $x-2\,\Sigma\,x\,\Sigma\,x+2$.`],
    ["iv", r`In un reticolo $x$ e $y$ hanno un maggiorante comune $z$, che ha la parità di $x$ e quella di $y$: quindi hanno la stessa parità, e per (ii) sono confrontabili.`]]);
  A("14-12-10", 4, "op", ["op-prop", "op-parti"], "Trovare parti infinite con proprietà diverse", r`In $\Z\times\Z$: $(a,b)*(c,d)=(a+c+2,bd)$, commutativa e associativa.`, [
    ["i", r`<b>Neutro $(-2,1)$.</b> $bd=1$ in $\Z$ obbliga $b=\pm1$: <b>simmetrizzabili $(a,1)$ e $(a,-1)$</b>, con simmetrico $(-4-a,b)$.`],
    ["ii", r`<b>$A=\Z\times\{1\}$.</b>`],
    ["iii", r`<b>$B=\Z\times\N$</b>: chiusa, contiene il neutro, ma $(0,2)$ non è simmetrizzabile. (Attenzione: $\Z\times\{0\}$ non va bene, è un gruppo con neutro $(-2,0)$.)`],
    ["iv", r`<b>$C=\{0\}\times\Z$</b>: $(0,b)*(0,d)=(2,bd)$.`]]);
})();
