/* Archivio spiegato: prove del 2020 e del 2022. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 13 gennaio 2022 ====================
  A("22-01-13", 1, "lg", ["lg-forme", "ar-classi"], "Una tautologia e una classe di resto", r`(La (iii), sugli alberi, non è nel programma da 6 CFU.)`, [
    ["i", r`$p\lor(p\Rightarrow q)$: <b>è una tautologia.</b> Se $p$ è vera è vera la prima parte; se $p$ è falsa l'implicazione ha l'ipotesi falsa, quindi è vera.`],
    ["ii", r`$\{n\in\Z\mid-10\le n\le8\land n\equiv_66001\}$: $6001=6\cdot1000+1$, quindi servono i numeri congrui a $1$. <b>$\{-5,1,7\}$.</b>`]]);
  A("22-01-13", 2, "op", ["op-prop"], "La distanza |a − b| in ℕ", r`In $\N$: $a*b=|a-b|$.`, [
    ["i", r`<b>Commutativa, non associativa</b>: $(1*1)*2=0*2=2$, invece $1*(1*2)=1*1=0$.`],
    ["ii", r`<b>$0$, da tutti e due i lati</b>: $|a-0|=a$ perché $a\ge0$.`],
    ["iii", r`La domanda ha senso perché c'è il neutro. <b>Tutti simmetrizzabili</b>: $|a-x|=0$ solo per $x=a$. <b>Cancellabile solo $0$</b>: se $a>0$, $a*(a-1)=1=a*(a+1)$. Attenzione: «simmetrizzabile implica cancellabile» usa l'associatività, che qui manca.`]]);
  A("22-01-13", 3, "or", ["fn-im", "fn-is", "eq-cla", "or-val", "or-ver", "or-min", "or-ret", "or-hasse", "or-dis"], "I primi in comune tra due numeri", r`$f(m,n)=\pi(m)\cap\pi(n)$ da $\N\times\N$ in $\pw(\mathbb P)$, dove $\pi(n)$ è l'insieme dei primi che dividono $n$; $(m,n)\,\tau\,(a,b)$ se sono uguali o $f(m,n)\subset f(a,b)$.`, [
    ["prima", r`Un primo divide $m$ e $n$ se e solo se divide $d=\mcd(m,n)$: <b>$f(m,n)=\pi(d)$</b>. Si ragiona solo sul MCD.`],
    ["i", r`$\ant{f}(\{\{2\}\})$: <b>le coppie il cui MCD è una potenza di $2$ diversa da $1$</b>. $\ant{f}(\{\varnothing\})$: <b>le coppie di numeri coprimi</b>. $\ant{f}(\{\mathbb P\meno\{2\}\})=\varnothing$: un numero non nullo ha un numero finito di divisori primi, e $0$ li ha tutti. $\ant{f}(\{\mathbb P\})=\{(0,0)\}$.`],
    ["ii", r`<b>Né iniettiva né suriettiva</b>, per il punto (i).`],
    ["iii", r`$124527$ è dispari, quindi è coprimo con $64$: la prima classe è <b>l'insieme delle coppie di coprimi</b>. $\mcd(10,44)=2$: la seconda è <b>$\ant{f}(\{\{2\}\})$</b>.`],
    ["iv", r`Non è antisimmetrica: $(2,2)$ e $(4,4)$ hanno lo stesso valore $\{2\}$, quindi sono in relazione nei due versi. In $\tau$ l'inclusione è stretta e il problema sparisce.`],
    ["v", r`<b>Minimali le coppie di coprimi</b> (valore $\varnothing$), infinite: niente minimo. <b>Massimo $(0,0)$</b>, l'unica con valore $\mathbb P$.`],
    ["vi", r`<b>No</b>: $(1,1)$ e $(1,2)$ sono due minimali.`],
    ["vii", r`Valori: $(1000,81)\to\varnothing$; $(10,6)\to\{2\}$; $(9,6)\to\{3\}$; $(36,18)\to\{2,3\}$; $(30,30),(30,60),(60,30)\to\{2,3,5\}$; $(330,660)\to\{2,3,5,11\}$. In basso $(1000,81)$, poi $(10,6)$ e $(9,6)$, poi $(36,18)$, poi le tre coppie con lo stesso valore affiancate, in cima $(330,660)$. <b>Reticolo non distributivo</b> (le tre coppie formano un trirettangolo) <b>e non complementato</b> ($(36,18)$ è confrontabile con tutti).`, r`(1000,81) | (10,6) (9,6) | (36,18) | (30,30) (30,60) (60,30) | (330,660)`]]);
  A("22-01-13", 4, "ar", ["ar-eq"], "88x modulo 126", r`$88x\equiv_{126}12$ e $88x\equiv_{126}13$.`, [
    ["", r`<b>$[3]_{63}$ la prima, $\varnothing$ la seconda.</b> $\mcd(88,126)=2$ divide $12$ e non $13$. Dividendo: $44x\equiv_{63}6$, e $44\cdot3=132=2\cdot63+6$.`]], { vedi: "ar6" });

  // ==================== 11 febbraio 2022 ====================
  A("22-02-11", 1, "ct", ["lg-forme", "ct-parti"], "Una tautologia e un binomiale", r`Due domande brevi.`, [
    ["i", r`$(p\land p)\Leftrightarrow(p\lor p)$: <b>è una tautologia</b>, tutti e due i membri valgono quanto $p$.`],
    ["ii", r`Sottoinsiemi di $A=\{n\in\N\mid n<25\}$ con $3$ elementi, tra cui $17$: <b>$\binom{24}2=276$</b>. $17$ è già preso, ne mancano due tra gli altri $24$.`]]);
  A("22-02-11", 2, "op", ["op-prop"], "a + 5b in ℤ₁₀", r`In $\Z_{10}$: $a*b=a+\ba5b$.`, [
    ["i", r`<b>$\ba5$ sì, $\ba4$ no</b>: $\ba5^2=\ba{25}=\ba5$, $\ba4^2=\ba6$. Serve al punto dopo.`],
    ["ii", r`<b>Non commutativa</b>: $\ba1*\ba0=\ba1$, $\ba0*\ba1=\ba5$. <b>Associativa</b>: $a+\ba5b+\ba5c$ e $a+\ba5b+\ba{25}c$ coincidono perché $\ba5$ è idempotente.`],
    ["iii", r`<b>A destra $\ba0,\ba2,\ba4,\ba6,\ba8$</b>: $\ba5r=\ba0$ se e solo se $r$ è pari. <b>A sinistra nessuno</b>: con $b=\ba0$ serve $l=\ba0$, ma $\ba0*\ba1\ne\ba1$. Nessun neutro.`],
    ["iv", r`<b>Semigruppo</b> non commutativo, non monoide.`]]);
  A("22-02-11", 3, "or", ["or-ver", "or-min", "or-ret", "or-costr", "or-hasse", "or-dis"], "Divisibilità in ℤ senza gli opposti", r`In $S=\Z\meno\{0\}$: $a\,\rho\,b\sse a\mid b$ e $a+b\ne0$.`, [
    ["i", r`La condizione $a+b\ne0$ toglie proprio le coppie $a,-a$ che rovinano l'antisimmetria. <b>Riflessiva</b>: $2a\ne0$. <b>Antisimmetrica</b>: $a\mid b$ e $b\mid a$ danno $b=\pm a$, e $b\ne-a$. <b>Transitiva</b>: $a\mid c$; se fosse $c=-a$, da $a\mid b\mid-a$ si avrebbe $b=\pm a$, ma $b\ne-a$, e $b=a$ darebbe $b+c=0$.`],
    ["ii", r`<b>Minimali $1$ e $-1$</b> (non sono confrontabili tra loro), quindi niente minimo. <b>Nessun massimale</b>: $a\,\rho\,2a$.`],
    ["iii", r`<b>No</b>: $\{1,-1\}$ non ha minoranti.`],
    ["iv", r`<b>$\{1,2,3,6\}$</b>, i divisori naturali di $6$.`],
    ["v", r`<b>Coperture</b>: $-1$–$-2$, $-1$–$-3$, $-1$–$3$, $-2$–$-4$, $-4$–$40$, $-3$–$9$, $3$–$9$, $9$–$40!$, $40$–$40!$. $-3$ e $3$ stanno affiancati. <b>Reticolo complementato, non distributivo, non booleano</b>: $-2$ è un complemento di $-3$, di $3$ e di $9$.`]]);
  A("22-02-11", 5, "fn", ["fn-im", "fn-is", "eq-cla"], "Il prodotto delle cifre", r`$f(n)$ è il prodotto delle cifre di $n\in\N^*$.`, [
    ["i", r`$\ant{f}(\{1\})$: <b>i numeri con tutte le cifre uguali a $1$</b>. $\ant{f}(\{10\})$: <b>quelli con una cifra $2$, una cifra $5$ e le altre $1$</b>. $\ant{f}(\{1,10\})$ è l'unione. Sono <b>tutti infiniti</b>: si possono aggiungere quanti $1$ si vuole.`],
    ["ii", r`<b>Né iniettiva né suriettiva</b>: $f(1)=f(11)$; $11$ non è prodotto di cifre.`],
    ["iii", r`Valori: $0,4,4,4,0,4,6$. <b>$\{\{10001,9077\},\{1411,22,12121,41\},\{123\}\}$.</b>`]]);

  // ==================== 4 marzo 2022 ====================
  A("22-03-04", 1, "lg", ["lg-neg", "ar-eucl"], "Una negazione sbagliata e la definizione di mcm", r`Due domande brevi.`, [
    ["i", r`<b>No.</b> La negazione di $(\forall x)((\neg\varphi)\lor(\neg\theta))$ è $(\exists x)(\varphi\land\theta)$, con «e». Se $\varphi$ è sempre vera e $\theta$ sempre falsa, $(\exists x)(\varphi\lor\theta)$ è vera e quella no.`],
    ["ii", r`$c$ è <b>un minimo comune multiplo</b> di $a$ e $b$ se $a\mid c$, $b\mid c$ e, per ogni $d\in\Z$, da $a\mid d$ e $b\mid d$ segue $c\mid d$.`]]);
  A("22-03-04", 2, "or", ["fn-is", "fn-im", "eq-cla", "or-val", "or-ver", "or-min", "or-ret", "or-hasse", "or-dis"], "Coppie di interi e la loro distanza", r`$f(x,y)=|x-y|$ da $\Z\times\Z$ in $\N$; in $S=\{(a,b)\mid|a-b|>1\}$: $(a,b)\,\rho\,(c,d)$ se sono uguali o $|a-b|$ è un divisore proprio di $|c-d|$.`, [
    ["i", r`<b>Suriettiva</b>, $f(n,0)=n$; <b>non iniettiva</b>, $f(0,0)=f(1,1)$.`],
    ["ii", r`<b>$\ant{f}(\{0\})=\{(x,x)\mid x\in\Z\}$; $\ant{f}(\varnothing)=\varnothing$.</b>`],
    ["iii", r`$[(0,n)]_\sigma=\{(a,b)\mid|a-b|=n\}$, cioè $b=a\pm n$. Con una coordinata uguale a $0$ restano <b>$(0,n),(0,-n),(n,0),(-n,0)$</b> (per $n=0$ solo $(0,0)$).`],
    ["iv", r`$[(a,b)]_\sigma=[(n,0)]_\sigma$ vuol dire $|a-b|=|n|=n$: c'è un solo $n\in\N$ così, ed è $|a-b|$.`],
    ["v", r`<b>No</b>: $(0,2)$ e $(2,0)$ hanno lo stesso valore.`],
    ["vi", r`In $S$ i valori partono da $2$. <b>Minimali le coppie con $|a-b|$ primo</b>, infinite: niente minimo. <b>Nessun massimale</b>: $(a,b)$ sta sotto $(2a,2b)$. (Lo $0$, che starebbe in cima, qui non c'è.)`],
    ["vii", r`<b>No</b>: $(0,2)$ e $(2,0)$ sono due minimali.`],
    ["viii", r`Si lavora sui valori $2,4,8,16,12,36,144,288$. <b>Coperture</b>: $2$–$4$, $4$–$8$, $4$–$12$, $8$–$16$, $12$–$36$, $16$–$144$, $36$–$144$, $144$–$288$.`],
    ["ix", r`<b>Reticolo, né distributivo né complementato, quindi non booleano.</b> $4,8,16,12,144$ è un sottoreticolo pentagonale; $4$ è confrontabile con tutti.`]]);
  A("22-03-04", 3, "op", ["op-prop", "op-parti"], "Il massimo come operazione", r`In $\R_0^+=\{r\in\R\mid r\ge0\}$: $a*b=\max\{a,b\}$.`, [
    ["i", r`<b>Commutativa e associativa</b>: in tutti e due i modi viene $\max\{a,b,c\}$.`],
    ["ii", r`<b>Sì tutte e due</b>: il massimo di due elementi è uno dei due, quindi ogni parte è chiusa.`],
    ["iii", r`<b>Neutro $0$</b>, il minimo dell'insieme.`],
    ["iv", r`<b>Cancellabile solo $0$</b>: se $a>0$, $\max\{a,0\}=\max\{a,a\}$. <b>Simmetrizzabile solo $0$</b>: $\max\{a,x\}=0$ obbliga $a=0$. È un <b>monoide commutativo</b>.`],
    ["v", r`<b>Sì</b>: se $a\ge0$, moltiplicare per $a$ conserva l'ordine, quindi $a\max\{b,c\}=\max\{ab,ac\}$.`],
    ["vi", r`Dell'operazione <b>$\lor$ di un reticolo</b>: in un insieme totalmente ordinato $\sup\{a,b\}=\max\{a,b\}$.`],
    ["vii", r`<b>Sì.</b> In $\R$ non c'è minimo, quindi manca il neutro: è solo un semigruppo, nessun elemento è cancellabile e la domanda sui simmetrizzabili non ha senso. E la (v) diventa falsa: con $a=-1$ l'ordine si rovescia.`]]);
  A("22-03-04", 4, "ar", ["ar-eq"], "81u − 1 multiplo di 23", r`Esiste $u\in\Z$ tale che $23\mid81u-1$?`, [
    ["", r`<b>Sì, per esempio $u=2$.</b> È l'equazione $81u\equiv_{23}1$: $\mcd(81,23)=1$, quindi ha soluzioni. $81\equiv_{23}12$ e $12\cdot2=24\equiv_{23}1$. Verifica: $161=7\cdot23$.`]]);

  // ==================== 17 giugno 2022 ====================
  A("22-06-17", 1, "lg", ["lg-forme", "lg-neg", "lg-ragiona"], "La capitale della Francia", r`$\varphi(x)$: «$x$ è la capitale della Francia».`, [
    ["i", r`<b>No.</b> $p\to(p\leftrightarrow p)$ è una tautologia; $(p\to p)\leftrightarrow p$ equivale a $p$. Differiscono con $p$ falsa.`],
    ["ii", r`$(\exists!x)(\varphi(x))$ dice «ce n'è almeno una e non più di una». La negazione: <b>$(\forall x)(\neg\varphi(x))\lor(\exists x,y)(x\ne y\land\varphi(x)\land\varphi(y))$</b>, «la Francia non ha capitali oppure ne ha almeno due».`],
    ["iii", r`$\theta$ dice che ogni cosa è la capitale della Francia: è <b>falsa</b>. Allora $\theta\to(\theta\leftrightarrow\theta)$ è vera, $(\theta\to\theta)\leftrightarrow\theta$ è falsa: <b>non sono equivalenti</b>.`]]);
  A("22-06-17", 2, "ar", ["ar-classi"], "Per quali moduli sono congrui", r`$a\equiv_mb$ quando $m\mid a-b$.`, [
    ["i", r`$3\equiv_c-2$: $c\mid5$, quindi <b>$c\in\{\pm1,\pm5\}$</b>.`],
    ["ii", r`$5\equiv_d2$: $d\mid3$, quindi <b>$d\in\{\pm1,\pm3\}$</b>.`],
    ["iii", r`<b>Sì, $e=-1$</b>: serve $e\mid3-2=1$.`]]);
  A("22-06-17", 3, "op", ["op-insiemi", "op-prop"], "Differenza simmetrica spostata di ℕ", r`In $\pw(\Z)$: $a*b=(a\triangle\N)\triangle b$.`, [
    ["", r`$\triangle$ è associativa e commutativa, quindi $a*b=a\triangle b\triangle\N$. <b>Commutativa e associativa</b>: $(a*b)*c=a\triangle b\triangle c$. <b>Neutro $\N$</b>: $a\triangle\N\triangle\N=a$. <b>È un gruppo abeliano</b>: $a*a=\N$, quindi ogni elemento è il simmetrico di sé stesso, e <b>il simmetrico di $\Z$ è $\Z$</b>.`]]);

  // ==================== 13 luglio 2022 ====================
  A("22-07-13", 2, "ar", ["ar-inv"], "Un numero enorme modulo il successivo", r`$n=78636645532$: $[n]_{n+1}$ è invertibile in $\Z_{n+1}$?`, [
    ["", r`<b>Sì</b>: $n\equiv_{n+1}-1$, e $[-1]\cdot[-1]=[1]$, quindi è l'inverso di sé stesso. (Oppure: due naturali consecutivi sono coprimi.) Il numero non va scomposto.`]]);
  A("22-07-13", 3, "ar", ["ar-eq"], "Due equazioni che sono la stessa", r`$92x-2\equiv_{116}10$ e $920x-20\equiv_{1160}100$.`, [
    ["", r`<b>$[14]_{29}$ per tutte e due.</b> La prima: $92x\equiv_{116}12$, si divide per $4$: $23x\equiv_{29}3$, da cui $x\equiv_{29}14$. La seconda è la prima con membri e modulo moltiplicati per $10$: stesse soluzioni.`]], { vedi: "ar6" });
  A("22-07-13", 6, "op", ["op-prop", "ar-eq"], "a + 7b in ℤ₁₄", r`In $\Z_{14}$: $a*b=a+\ba7b$.`, [
    ["i", r`<b>Associativa</b>: $a+\ba7b+\ba7c$ e $a+\ba7b+\ba{49}c$, con $49=3\cdot14+7$. <b>Non commutativa</b>: $\ba1*\ba0=\ba1$, $\ba0*\ba1=\ba7$.`],
    ["ii", r`<b>A destra le sette classi pari</b>: $\ba7r=\ba0$ se e solo se $r$ è pari. <b>A sinistra nessuno.</b>`],
    ["iii", r`<b>Semigruppo</b>, non monoide.`],
    ["iv", r`$\ba3$, $\ba5$ e $\ba{11}$ sono dispari e $\ba7b=\ba7$ per ogni $b$ dispari: tutte e tre le equazioni diventano $a+\ba7=\ba{11}$, quindi <b>$a=\ba4$</b>.`]]);

  // ==================== 9 settembre 2022 ====================
  A("22-09-09", 1, "lg", ["lg-forme"], "Un connettivo da scegliere", r`$(p\lor(p\land q))\ ?\ (p\lor q)$ deve essere una tautologia.`, [
    ["", r`<b>$\to$.</b> Per assorbimento a sinistra c'è $p$, e $p\to(p\lor q)$ è sempre vera. $\leftrightarrow$ non va: con $p$ falsa e $q$ vera i due membri differiscono.`]]);
  A("22-09-09", 2, "eq", ["eq-ver", "eq-cla", "ct-app"], "Prodotto pari, prodotto dispari", r`In $A=\{0,\dots,9\}$: $x\,\pi\,y$ se $x=y$ o $xy$ è pari; $x\,\delta\,y$ se $x=y$ o $xy$ è dispari.`, [
    ["i", r`<b>$\pi$ no</b>: $1\,\pi\,2$ e $2\,\pi\,3$, ma $1\cdot3$ è dispari. <b>$\delta$ sì</b>: $xy$ è dispari se e solo se lo sono tutti e due, quindi i dispari stanno insieme e ogni pari sta da solo.`],
    ["ii", r`<b>$Q=\{\{1,3,5,7,9\},\{0\},\{2\},\{4\},\{6\},\{8\}\}$, $|Q|=6$.</b>`],
    ["iii", r`Da $A$ a $Q$: <b>$0$</b>, perché $10>6$. Da $Q$ ad $A$: <b>$\frac{10!}{4!}$</b>.`]]);
  A("22-09-09", 3, "or", ["or-costr"], "Isomorfismi, dualità, applicazioni crescenti", r`$(R,\le)$ e $(P,\alpha)$ sono isomorfi se esiste $f\colon R\to P$ biettiva tale che $a\le b\sse f(a)\,\alpha\,f(b)$.`, [
    ["i", r`<b>Dualità</b>: se un enunciato sui reticoli è vero in tutti i reticoli, lo è anche quello che si ottiene scambiando $\le$ con $\ge$, $\land$ con $\lor$ (e inf con sup, minimo con massimo).`],
    ["ii", r`<b>L'identità di $\N^*$</b>: $a\mid b$ implica $a\le b$, ma $2\le3$ e $2\nmid3$.`],
    ["iii", r`«Decrescente» chiede un verso solo: basta mandare un reticolo non totalmente ordinato in una catena. <b>$\{1,2,3,6\}$ con la divisibilità e $\{1,2,3,4\}$ con $\le$</b>, con $1\mapsto4$, $2\mapsto3$, $3\mapsto2$, $6\mapsto1$.`],
    ["iv", r`$A=\{\{1\},\{1,2\},\{1,3\},\{1,2,3\}\}$ e $B=\{1,2,7,14\}$ hanno lo stesso diagramma: <b>$\{1\}\mapsto1$, $\{1,2\}\mapsto2$, $\{1,3\}\mapsto7$, $\{1,2,3\}\mapsto14$</b>.`]]);

  // ==================== 4 ottobre 2022 ====================
  A("22-10-04", 1, "or", ["or-val", "or-min", "or-ret", "or-hasse", "or-sotto"], "Somma delle cifre, confronto stretto", r`In $\N$: $a\,\sigma\,b$ se $a=b$ o $\tau(a)<\tau(b)$, con $\tau(a)$ somma delle cifre di $a$.`, [
    ["i", r`<b>Minimo $0$</b>, l'unico con somma $0$ (e quindi unico minimale). <b>Nessun massimale</b>: con abbastanza $9$ la somma supera qualunque valore. <b>Non è un reticolo</b>: $1$ e $10$ hanno somma $1$, e i loro maggioranti minimali sono tutti i numeri con somma $2$.`],
    ["ii", r`Somme: $36,4,2,12,12,2,2$. A strati: $200,1100,10100$; $103$; $4017,525$; $9999$, ogni strato collegato a tutto quello successivo. <b>Non è un reticolo</b>: in basso ci sono tre minimali.`, r`200 1100 10100 | 103 | 4017 525 | 9999`],
    ["iii", r`Un elemento per strato: <b>$\{200,103,525,9999\}$</b>.`],
    ["iv", r`<b>Solo $T_2$.</b> $1000000000$ ha somma $1$ e diventa il minimo che mancava. $11$ ha somma $2$: è un altro minimale.`]]);
  A("22-10-04", 2, "fn", ["fn-is", "fn-im"], "Il più piccolo valore assoluto", r`$f(A)=\min\{|a|:a\in A\}$ per $A\in\pw(\Z)\meno\{\varnothing\}$.`, [
    ["i", r`<b>Suriettiva</b>: $f(\{n\})=n$. <b>Non iniettiva</b>: $f(\{1\})=f(\{-1\})$.`],
    ["ii", r`$f(\{-2\})=2$. $\ant{f}(\{2\})$: <b>gli insiemi che contengono $2$ o $-2$ e non contengono $0$, $1$, $-1$</b>.`]]);
  A("22-10-04", 3, "ar", ["ar-eq", "ar-div"], "Quando il modulo è l'incognita", r`Interi $n$ con $16+n\equiv143n-14$, (i) modulo $n$, (ii) modulo $186$.`, [
    ["i", r`$n\mid142n-30$ equivale a $n\mid30$: <b>$\pm1,\pm2,\pm3,\pm5,\pm6,\pm10,\pm15,\pm30$</b>. Qui non serve nessun metodo per le congruenze, basta la definizione.`],
    ["ii", r`$142n\equiv_{186}30$; $\mcd(142,186)=2$: $71n\equiv_{93}15$. Con Euclide $71\cdot38=2698=29\cdot93+1$, quindi $n\equiv_{93}15\cdot38=570$: <b>$[12]_{93}$</b>.`]]);
  A("22-10-04", 5, "op", ["op-prop", "op-parti"], "Due alla numero dei divisori comuni", r`In $S=\N^*$: $a*b=2^{|\mathrm{Div}(a,b)|}$, con $\mathrm{Div}(a,b)$ insieme dei divisori positivi comuni.`, [
    ["i", r`Serve un solo divisore comune, che è $1$: <b>le coppie di numeri coprimi</b>.`],
    ["ii", r`<b>Commutativa, non associativa</b>: $(2*2)*1=4*1=2$, $2*(2*1)=2*2=4$.`],
    ["iii", r`<b>Nessuno</b>: il risultato è sempre una potenza di $2$, quindi $3*e$ non è mai $3$.`],
    ["iv", r`<b>Sì tutte e due</b>: c'è sempre almeno il divisore $1$, quindi il risultato è $2^k$ con $k\ge1$, che è pari e potenza di $2$.`]]);

  // ==================== 20 gennaio 2020 ====================
  A("20-01-20", 1, "or", ["eq-cla", "fn-is", "fn-def", "or-val", "or-ver", "or-min", "or-inf", "or-ret", "or-costr"], "Somma di quadrati su ℤ × ℕ", r`$S=\Z\times\N$, $f(x,y)=x^2+y^2$, $R$ il suo nucleo; $(x,y)\,\sigma\,(z,t)$ se sono uguali o $x^2+y^2<z^2+t^2$.`, [
    ["i", r`$x^2+y^2=1$ con $y\in\N$: <b>$\{(1,0),(-1,0),(0,1)\}$</b>. ($(0,-1)$ non sta in $S$.)`],
    ["ii", r`<b>Né iniettiva</b>, per il punto (i), <b>né suriettiva</b>: $3$ non è somma di due quadrati.`],
    ["iii", r`<b>Ben definita</b>: due coppie nella stessa classe hanno lo stesso valore. <b>Iniettiva</b>: se il valore è lo stesso, la classe è la stessa. È il teorema di omomorfismo per insiemi.`],
    ["iv", r`<b>Non è totale</b>: $(1,0)$ e $(0,1)$. <b>Minimo $(0,0)$</b>; nessun massimale.`],
    ["v", r`I due elementi di $X$ hanno valore $1$. Minoranti: solo $(0,0)$, quindi <b>$\inf X=(0,0)$</b>. Maggioranti: le coppie con valore almeno $2$; quelle con valore $2$ sono $(1,1)$ e $(-1,1)$, non confrontabili: <b>$\sup X$ non esiste</b> e $S$ non è un reticolo.`],
    ["vi", r`Il diagramma ha minimo, tre elementi, altri tre collegati <b>ognuno a tutti e tre</b> i precedenti, massimo. <b>Non è un reticolo</b>: due elementi del primo strato hanno tre maggioranti minimali. (Non è il cubo: lì ogni elemento ne ha due sopra.)`],
    ["vii", r`<b>Esiste</b>, perché con quest'ordine gli strati sono collegati completamente. Servono un elemento, tre con lo stesso valore, tre con un altro valore più grande, uno in cima: <b>$(0,0)$; $(1,0),(-1,0),(0,1)$; $(1,2),(-1,2),(2,1)$; $(3,0)$</b>.`, r`(0,0) | (1,0) (-1,0) (0,1) | (1,2) (-1,2) (2,1) | (3,0)`]]);
  A("20-01-20", 3, "eq", ["eq-par"], "Partizioni di un insieme con 4 elementi", r`$A=\{1,2,3,4\}$. Una partizione è un insieme di parti non vuote, a due a due disgiunte, con unione $A$.`, [
    ["i", r`Per esempio <b>$F=\{\{1\},\{2,3,4\}\}$</b>.`],
    ["ii", r`Due elementi sono in relazione se stanno nello stesso blocco: il grafico è <b>$(\{1\}\times\{1\})\cup(\{2,3,4\}\times\{2,3,4\})$</b>, cioè $1+9=10$ coppie.`],
    ["iii", r`<b>$2^3-1=7$</b>: si sceglie chi sta con $1$ tra gli altri tre, escludendo il caso in cui ci stanno tutti.`]]);

  // ==================== 14 febbraio 2020 ====================
  A("20-02-14", 1, "op", ["op-prop", "op-parti"], "a + 6b in ℤ₁₀ e i pari", r`In $\Z_{10}$: $a*b=a+\ba6b$.`, [
    ["i", r`<b>Non commutativa</b>: $\ba1*\ba0=\ba1$, $\ba0*\ba1=\ba6$. <b>Associativa</b>: $a+\ba6b+\ba6c$ e $a+\ba6b+\ba{36}c$, con $\ba{36}=\ba6$.`],
    ["ii", r`<b>A destra $\ba0$ e $\ba5$</b> ($10\mid6r$ se e solo se $5\mid r$); <b>a sinistra nessuno</b>, quindi nessun neutro.`],
    ["iii", r`Se $x=\ba{2n}$, $\ba6x=\ba{12n}=\ba{2n}$, perché $10n$ è multiplo di $10$.`],
    ["iv", r`<b>Sì</b>: per $a,b\in P$ si ha $a*b=a+b$, che è pari.`],
    ["v", r`In $P$ l'operazione è la somma: <b>commutativa, semigruppo, monoide, gruppo</b>. È $(P,+)$, un sottogruppo di $(\Z_{10},+)$.`]]);
  A("20-02-14", 2, "fn", ["fn-def", "fn-is", "fn-im", "eq-cla"], "Il minimo di una parte di ℕ", r`$f\colon X\in\pw(\N)\meno\{\varnothing\}\mapsto\min X\in\N$; $R$ è il nucleo di $f$.`, [
    ["i", r`$(\N,\le)$ è <b>ben ordinato</b>: ogni parte non vuota ha minimo, e il minimo è unico. Per questo si toglie $\varnothing$.`],
    ["ii", r`<b>Suriettiva</b>: $f(\{n\})=n$. <b>Non iniettiva</b>: $f(\{0\})=f(\{0,1\})$.`],
    ["iii", r`<b>Infinito</b>: sono gli insiemi $\{3\}\cup Y$ con $Y$ parte qualsiasi di $\{4,5,6,\dots\}$.`],
    ["iv", r`$[\{0,5\}]_R$: <b>tutte le parti di $\N$ che contengono $0$</b>. $\min\{2^n\mid n\in\N^*\}=2$: tra le parti di $\{1,2,3\}$, quelle con minimo $2$ sono <b>$\{2\}$ e $\{2,3\}$</b>.`]]);
  A("20-02-14", 3, "or", ["or-ver"], "Antisimmetrica oppure no", r`$\rho$ è antisimmetrica se per ogni $x,y\in S$ da $x\,\rho\,y$ e $y\,\rho\,x$ segue $x=y$. Per dire «no» servono due elementi diversi in relazione nei due versi.`, [
    ["i", r`$A\,\alpha\,B\sse A\cap\N\subseteq B\cap\N$ in $\pw(\Z)$: <b>no.</b> $\varnothing$ e $\{-1\}$ hanno la stessa intersezione con $\N$.`],
    ["ii", r`$a\,\beta\,b\sse a\mid2b$ in $\N$: <b>no.</b> $1\mid4$ e $2\mid2$: $1\,\beta\,2$ e $2\,\beta\,1$.`]]);
  A("20-02-14", 4, "or", ["or-min", "or-inf", "or-ret", "or-sotto", "or-costr"], "Divisibilità con i resti modulo 5", r`In $\N$: $a\,\sigma\,b\sse a\mid b$ e $\mathrm{rest}(a,5)\le\mathrm{rest}(b,5)$.`, [
    ["i", r`$5$ ha resto $0$, che è $\le$ di tutti: <b>i multipli di $5$</b> ($0$ compreso).`],
    ["ii", r`$n\mid6n$ e $6n\equiv_5n$: stesso resto, quindi <b>$n\,\sigma\,6n$</b>.`],
    ["iii", r`Se $b$ ha resto almeno $1$, sotto c'è $1$; se è multiplo di $5$, sotto c'è $5$. <b>Minimali $1$ e $5$</b>, niente minimo. Per il punto (ii) nessun $n\ne0$ è massimale: <b>unico massimale $0$</b>, che però non è il massimo, perché $1$ ha resto $1$ e non sta sotto $0$.`],
    ["iv", r`Sotto $2$ ci sono $1$ e $2$; sotto $10$ ci sono $5$ e $10$: <b>nessun minorante comune</b>. Un maggiorante dovrebbe essere multiplo di $10$ (resto $0$) e avere resto almeno $2$: <b>nessun maggiorante</b>. Né inf né sup.`],
    ["v", r`<b>No</b>, per il punto (iv).`],
    ["vi", r`<b>$\{6^n\mid n\in\N\}$</b>, per il punto (ii).`],
    ["vii", r`Tra i multipli di $5$ i resti sono tutti $0$ e $\sigma$ è la divisibilità. <b>$A=\{5,10,15,25,150\}$</b> è un trirettangolo; <b>$B=\{5,10,15,150\}$</b> è un suo sottoreticolo booleano.`]]);
})();
