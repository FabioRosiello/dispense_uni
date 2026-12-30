/* Archivio spiegato: prove del 2018. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 17 gennaio 2018 ====================
  A("18-01-17", 1, "ar", ["ar-div", "ar-classi"], "Resti e classi: per quali m è vero?", r`Definizioni di divisore, multiplo e divisione in $\Z$; poi tre condizioni su $m$.`, [
    ["i, ii", r`$b$ è <b>divisore</b> di $a$ (e $a$ multiplo di $b$) se esiste $c\in\Z$ con $a=bc$. <b>Divisione</b>: per $a,b\in\Z$ con $b\ne0$ esistono e sono unici $q\in\Z$, $r\in\N$ con $a=bq+r$ e $0\le r<|b|$.`],
    ["iii.a", r`<b>Tutti gli $m\ne0$</b>: se $15=mq+r$, allora $15=(-m)(-q)+r$, e la condizione $r<|m|$ è la stessa.`],
    ["iii.b", r`$m$ deve dividere $15-3=12$ e avere $|m|>3$: <b>$m\in\{\pm4,\pm6,\pm12\}$</b>.`],
    ["iii.c", r`$3\cdot5\equiv_m5^3$, cioè $m\mid125-15=110$: <b>i divisori di $110$</b>, $\pm1,\pm2,\pm5,\pm10,\pm11,\pm22,\pm55,\pm110$.`]]);
  A("18-01-17", 2, "or", ["fn-is", "eq-cla", "ar-div", "or-val", "or-min", "or-inf", "or-ret", "or-costr"], "Quanti divisori ha n", r`$f(n)=|D(n)|$, numero dei divisori di $n\in\N^*$; $n\,\sigma\,m$ se $n=m$ o $f(n)<f(m)$.`, [
    ["i", r`<b>Non iniettiva</b>: $f(2)=f(3)=2$. <b>Suriettiva</b>: $f(2^{k-1})=k$.`],
    ["ii", r`$2$ divisori: <b>i primi</b>. $4$ divisori: <b>$p^3$ con $p$ primo, oppure $pq$ con $p\ne q$ primi</b>. Se $n=p_1^{a_1}\cdots p_s^{a_s}$, i divisori sono $(a_1+1)\cdots(a_s+1)$, e $4=4\cdot1=2\cdot2$.`],
    ["iii", r`<b>Solo $n=1$.</b> Se $f(n)=k\ge2$, hanno $k$ divisori tutti i $p^{k-1}$, uno per ogni primo $p$: sono infiniti.`],
    ["iv", r`$(999+1)(599+1)=1000\cdot600=600000$.`],
    ["v", r`<b>Minimo $1$</b>, l'unico con un solo divisore. <b>Nessun massimale</b>: $f(2n)>f(n)$.`],
    ["vi", r`<b>$Y=\{2^i\mid i\in\N\}$</b>: prende ogni valore $1,2,3,\dots$ una volta sola. Ogni altro numero ha tanti divisori quanti ne ha un elemento di $Y$, e con quello non è confrontabile.`],
    ["vii", r`<b>Gli $n\ne m$ con lo stesso numero di divisori di $m$.</b>`],
    ["viii", r`<b>Vero</b>: $x,y,z$ hanno lo stesso valore $k$, e in tutti e due i casi i minoranti sono gli $n$ con $f(n)<k$.`],
    ["ix", r`Se $x$ e $y$ sono confrontabili l'inf è il più piccolo. Se hanno lo stesso valore $k$, serve un solo elemento con valore $k-1$: succede solo per $k-1=1$. Quindi: <b>le coppie confrontabili e quelle di due primi</b> (inf $1$). <b>Non è un reticolo</b>: $\{4,9\}$ non ha inf.`],
    ["x", r`<b>(a) $\{1,2,3,4\}$</b>, valori $1,2,2,3$; <b>(b) $\{1,2,4,8\}$</b>, una catena; <b>(c) $\{2,3,5,7\}$</b>, a due a due non confrontabili.`]]);
  A("18-01-17", 3, "op", ["op-prop", "ar-inv", "op-parti"], "Un gruppo non abeliano su ℤ₁₆₃", r`In $\Z_{163}\times\Z_{163}^*$ ($163$ è primo): $(a,b)*(c,d)=(a+bc,bd)$.`, [
    ["i", r`<b>Associativa</b>: tutti e due i modi danno $(a+bc+bde,bdf)$. <b>Neutro $(\ba0,\ba1)$</b>, <b>simmetrico $(-ab^{-1},b^{-1})$</b>. <b>Non abeliano</b>: $(\ba0,\ba2)*(\ba1,\ba1)=(\ba2,\ba2)$, $(\ba1,\ba1)*(\ba0,\ba2)=(\ba1,\ba2)$.`],
    ["ii", r`$52x\equiv_{163}1$: $163=3\cdot52+7$, $52=7\cdot7+3$, $7=2\cdot3+1$; risalendo $1=15\cdot163-47\cdot52$, quindi $\ba{52}^{-1}=\ba{-47}=\ba{116}$. Poi $-3\cdot116=-348\equiv_{163}141$. <b>L'inverso è $(\ba{141},\ba{116})$.</b>`],
    ["iii", r`<b>$T$ no</b>: $(\ba1,\ba1)*(-\ba1,\ba1)=(\ba0,\ba1)$. <b>$K$ sì</b>: il prodotto di due tra $\ba1$ e $-\ba1$ è ancora uno dei due.`],
    ["iv", r`$(a(\ba1+b),b^2)=(\ba0,\ba1)$: $b=\pm\ba1$. Con $b=\ba1$ viene $\ba2a=\ba0$, cioè $a=\ba0$; con $b=-\ba1$ va bene ogni $a$. <b>$(\ba0,\ba1)$ e tutte le $(a,-\ba1)$.</b>`],
    ["v", r`<b>Vero</b>: $H$ contiene il neutro, è chiuso perché $(a,b)*(a,b)=(\ba0,\ba1)$, e ogni elemento è il simmetrico di sé stesso.`]]);

  // ==================== 9 febbraio 2018 ====================
  A("18-02-09", 1, "or", ["or-min", "or-inf", "eq-par"], "Minimo, minimale, minorante, estremo inferiore", r`Quattro definizioni in $(S,\le)$; poi $\inf F$ e $\sup F$ per una partizione $F$ di $A$ in $(\pw(A),\subseteq)$.`, [
    ["i", r`<b>Minimo</b>: $m\in S$ con $m\le x$ per ogni $x\in S$. <b>Minimale</b>: $m\in S$ tale che $x\le m$ solo per $x=m$. <b>Minorante di $X$</b>: $s\in S$ con $s\le x$ per ogni $x\in X$. <b>Estremo inferiore</b>: il massimo dell'insieme dei minoranti di $X$, se c'è.`],
    ["ii", r`<b>Sì tutti e due</b>: in $\pw(A)$ l'inf è l'intersezione e il sup l'unione. <b>$\sup F=A$</b>; <b>$\inf F=\varnothing$</b> se i blocchi sono almeno due, perché sono disgiunti (se $F=\{A\}$ è $A$).`]]);
  A("18-02-09", 2, "or", ["fn-is", "eq-cla", "ct-parti", "or-val", "or-min", "or-inf", "or-ret"], "Valori assoluti di un insieme", r`$f(X)=X^*=\{|x|\mid x\in X\}$ in $\pw(\Z)$; $X\,\sigma\,Y$ se $X=Y$ o $X^*\subset Y^*$.`, [
    ["i, ii", r`<b>$X=\{1,-1\}$</b>, con $X^*=\{1\}$; <b>$Y=\{-1\}$</b>, con $Y^*=\{1\}$.`],
    ["iii", r`<b>Non iniettiva</b> per il punto (i); <b>non suriettiva</b>: i valori sono parti di $\N$, quindi $\{-1\}$ non lo è.`],
    ["iv", r`<b>$[\varnothing]=\{\varnothing\}$; $[\{1\}]=\{\{1\},\{-1\},\{1,-1\}\}$.</b> Per $\{1,-2\}$ servono gli $X$ con $X^*=\{1,2\}$: una parte non vuota di $\{1,-1\}$ unita a una parte non vuota di $\{2,-2\}$, <b>$3\cdot3=9$ insiemi</b>.`],
    ["v", r`<b>$3^n$</b>: per ogni $x\in X$ si mette $x$, $-x$ o tutti e due.`],
    ["vi", r`<b>(a) Falsa</b>: $\{1\}\subset\{1,-1\}$ ma i trasformati sono uguali. <b>(b) Vera</b>: un elemento di $X^*$ è $|x|$ con $x\in X\subseteq Y$.`],
    ["vii", r`<b>Minimo $\varnothing$.</b> <b>Massimali gli $X$ con $X^*=\N$</b>, cioè che contengono $n$ o $-n$ per ogni $n$ (come $\N$ e $\Z$); niente massimo.`],
    ["viii", r`<b>No</b>: $\{1,2\}^*=\{2,1,-1\}^*$, e i due insiemi sono diversi.`],
    ["ix", r`$\{2,1,-1\}\,\sigma\,\{2,1,3\}$, quindi <b>$\inf K=\{2,1,-1\}$</b>. I minoranti: lui e gli insiemi con trasformato $\varnothing$, $\{1\}$ o $\{2\}$, cioè $\varnothing,\{1\},\{-1\},\{1,-1\},\{2\},\{-2\},\{2,-2\}$.`],
    ["x", r`<b>No</b>: $\N$ e $\Z$ sono due massimali, senza maggioranti comuni.`]]);
  A("18-02-09", 3, "op", ["op-prop", "ar-eq", "op-parti"], "Prodotto sulla prima, la seconda resta", r`In $\Z_{16}\times\Z_{16}$: $(a,b)*(c,d)=(ac,b)$.`, [
    ["i", r`<b>Associativa</b> ($(ace,b)$ in tutti e due i modi), <b>non commutativa</b>. <b>Neutri a destra le $16$ coppie $(\ba1,d)$</b>; nessuno a sinistra, quindi nessun neutro.`],
    ["ii", r`(a) $10c\equiv_{16}3$: $\mcd(10,16)=2\nmid3$, <b>non esiste</b>. (b) $10c\equiv_{16}8$, cioè $5c\equiv_84$, $c\equiv_84$: <b>per esempio $(\ba4,\ba0)$</b>; vanno bene $c=\ba4$ o $\ba{12}$ e $d$ qualunque.`],
    ["iii", r`$(a,b)*(c,b)=(ac,b)$ sta in $T$: <b>chiusa</b>, commutativa, con neutro $(\ba1,b)$. <b>Invertibili le $(a,b)$ con $a$ di rappresentante dispari</b>, cioè $a\in\mathcal U(\Z_{16})$.`]]);

  // ==================== 16 marzo 2018 ====================
  A("18-03-16", 1, "op", ["op-prop", "op-parti"], "Invertibile e cancellabile in un monoide", r`Definizioni, confronto tra le due proprietà e chiusura di $\mathcal U(S)$.`, [
    ["i, ii", r`$a$ è <b>invertibile</b> se esiste $b\in S$ con $a*b=b*a=t$; è <b>cancellabile</b> se per ogni $x,y\in S$ da $a*x=a*y$ segue $x=y$ e da $x*a=y*a$ segue $x=y$.`],
    ["iii", r`<b>(a) Vero</b>: si compone con l'inverso di $a$. <b>(b) Falso</b>: in $(\Z,\cdot)$ l'elemento $2$ è cancellabile e non invertibile.`],
    ["iv", r`<b>Sì</b>: se $a,b$ hanno inversi $a',b'$, l'inverso di $a*b$ è $b'*a'$: $(a*b)*(b'*a')=a*t*a'=t$, e dall'altra parte allo stesso modo.`]]);
  A("18-03-16", 4, "op", ["op-insiemi", "in-id"], "Un'operazione tra l'intersezione e l'unione", r`In $\pw(S)$, con $T\subseteq S$ fissato: $A*B=(A\cap B)\triangle(A\cap T)\triangle(B\cap T)$, associativa e commutativa.`, [
    ["i", r`$\varnothing*E=\varnothing\triangle\varnothing\triangle(E\cap T)=E\cap T$; $S*E=E\triangle T\triangle(E\cap T)=E\cup T$.`],
    ["ii", r`Se $N$ è neutro, $\varnothing*N=\varnothing$ dà $N\cap T=\varnothing$ e $S*N=S$ dà $N\cup T=S$: l'unico candidato è $S\meno T$. Funziona: $(S\meno T)*E=(E\meno T)\triangle(E\cap T)=E$. <b>È un monoide con neutro $S\meno T$.</b>`],
    ["iii", r`<b>$T=\varnothing$: è $\cap$. $T=S$: è $\cup$.</b> In generale $*$ fa l'unione dentro $T$ e l'intersezione fuori.`]]);

  // ==================== 21 maggio 2018 ====================
  A("18-05-21", 1, "op", ["op-anelli", "ar-inv", "op-parti"], "Quale ℤₙ ha 6 invertibili", r`Dominio di integrità e campo; $\Z_n$ per $7\le n\le10$.`, [
    ["definizioni", r`<b>Dominio di integrità</b>: anello commutativo unitario, non nullo, senza divisori dello zero diversi da $0$. <b>Campo</b>: anello commutativo unitario, non nullo, in cui ogni elemento diverso da $0$ è invertibile.`],
    ["i", r`Gli invertibili sono le classi dei coprimi con $n$: per $n=7,8,9,10$ sono $6,4,6,4$. <b>$n=7$ e $n=9$.</b>`],
    ["ii", r`<b>$\Z_7$ è un campo</b>, quindi un dominio; $\Z_7\meno\{\ba0\}$ è chiuso per $\cdot$ e non per $+$ ($\ba1+\ba6=\ba0$). <b>$\Z_9$ né l'uno né l'altro</b>: $\ba3\cdot\ba3=\ba0$; $\Z_9\meno\{\ba0\}$ non è chiuso né per $\cdot$ né per $+$.`],
    ["iii", r`<b>Solo in $\Z_7$</b>: $3x\equiv_71$ dà $x=5$, quindi $[3]_7^{-1}=[5]_7$. In $\Z_9$, $\mcd(3,9)=3\ne1$.`]]);
  A("18-05-21", 2, "ct", ["ct-app"], "Applicazioni con f(1) = f(2) ≠ f(3)", r`$A=\{1,\dots,7\}$, $F=\{f\colon A\to A\mid f(1)=f(2)\ne f(3)\}$.`, [
    ["i", r`Si sceglie un valore alla volta: $f(1)$ in $7$ modi, $f(2)$ è obbligato, $f(3)$ in $6$, gli altri quattro in $7$: <b>$7\cdot6\cdot7^4$</b>.`],
    ["ii", r`<b>Nessuna iniettiva</b>, perché $f(1)=f(2)$; <b>nessuna suriettiva</b>: $A$ è finito, e da $A$ in $A$ suriettiva equivale a iniettiva.`]]);
  A("18-05-21", 3, "eq", ["ar-classi", "fn-is", "eq-cla"], "Il resto dei quadrati modulo 5", r`$A=\{0,\dots,99\}$, $f(n)=\mathrm{rest}(n^2,5)\in\{0,1,2,3,4\}$.`, [
    ["i", r`<b>(a) Falsa</b>: per $n=3$, $\mathrm{rest}(9,5)=4$ ma $3^2=9$. <b>(b) Vera</b>: $[n^2]_5=([n]_5)^2$; le classi si moltiplicano, i resti vanno ridotti di nuovo.`],
    ["ii", r`I valori sono $0,1,4,4,1$ per $n\equiv_50,1,2,3,4$. <b>Né iniettiva né suriettiva</b>: $2$ e $3$ non si raggiungono.`],
    ["iii", r`<b>$|A/{\sim}|=3$.</b> $12^2=144$ ha resto $4$: $[12]_\sim$ è formata dagli $n\equiv_52$ e $n\equiv_53$, <b>$20+20=40$ elementi</b>.`]]);
  A("18-05-21", 4, "op", ["op-prop", "op-parti"], "Associativa solo dentro una parte", r`In $\Z_{15}\times\Z_{15}$: $(a,b)*(c,d)=(acd,bd)$.`, [
    ["i", r`<b>Non commutativa</b>: $(\ba1,\ba0)*(\ba1,\ba1)=(\ba1,\ba0)$, $(\ba1,\ba1)*(\ba1,\ba0)=(\ba0,\ba0)$. <b>Non associativa</b>: raggruppando a sinistra viene $(acdef,bdf)$, a destra $(acdef^2,bdf)$. <b>Neutro a destra solo $(\ba1,\ba1)$</b>, nessuno a sinistra: niente neutro, quindi niente simmetrizzabili.`],
    ["ii", r`$6^2=36\equiv_{15}6$: gli elementi di $X$ sono idempotenti, e i loro prodotti restano in $X$: <b>$T$ è chiusa</b>. Lì $f^2=f$, quindi $*$ <b>diventa associativa</b>; resta non commutativa, con il solo $(\ba1,\ba1)$ neutro a destra e nessuno a sinistra: <b>semigruppo</b>.`]]);
  A("18-05-21", 5, "or", ["or-ver", "or-min", "or-hasse", "or-ret", "or-dis"], "Divide, e vale più del doppio", r`In $\N$: $a\,\sigma\,b\sse(a\mid b\land2a<b)\lor a=b$.`, [
    ["prima", r`<b>È d'ordine.</b> Antisimmetrica: con $a\ne b$ si avrebbe $2a<b$ e $2b<a$. Transitiva: $a\mid b\mid c$ e $2a<b\le2b<c$.`],
    ["i", r`Lo $0$ è <b>isolato</b>: $2a<0$ è impossibile, e $0$ divide solo $0$. <b>Minimali $0,1,2$</b>: $1$ non sta sotto $2$ perché $2\cdot1<2$ è falso, e da $3$ in poi $1\,\sigma\,n$. <b>Massimale solo $0$</b>, perché $n\,\sigma\,3n$. Né minimo né massimo, <b>non è un reticolo</b>.`],
    ["ii", r`$2^i\,\sigma\,2^j$ se $j\ge i+2$ (o $i=j$). $X=\{1,4,8,16,32,128\}$. <b>Coperture</b>: $1$–$4$, $1$–$8$, $4$–$16$, $4$–$32$, $8$–$32$, $16$–$128$, $32$–$128$. <b>Reticolo distributivo</b> (è una griglia $3\times2$), <b>non complementato</b>: $4$ non ha complementi, perché $\sup\{4,8\}=32$. Quindi non booleano.`]]);

  // ==================== 20 giugno 2018 ====================
  A("18-06-20", 1, "fn", ["fn-is"], "La stessa formula da ℤ e da ℚ", r`$f\colon x\in\Z\mapsto\frac{x+1}3\in\Q$, $g\colon x\in\Q\mapsto\frac{x+1}3\in\Q$.`, [
    ["", r`<b>$f$ iniettiva, non suriettiva</b>: $\frac12$ verrebbe da $x=\frac12\notin\Z$. <b>$g$ biettiva, con inversa $y\mapsto3y-1$</b>, che si trova risolvendo $y=\frac{x+1}3$.`]]);
  A("18-06-20", 2, "op", ["op-prop", "op-parti"], "Pari e dispari in ℤ₈ × ℤ₈", r`$(a,b)*(c,d)=(a+c+\ba2,bd)$, associativa e commutativa.`, [
    ["i", r`<b>Neutro $(\ba6,\ba1)$.</b> <b>Simmetrizzabili le $(a,b)$ con $b$ dispari</b>, con simmetrico $(\ba4-a,b)$ (in $\Z_8$ ogni invertibile è l'inverso di sé stesso); sono anche le sole cancellabili. <b>Monoide commutativo</b>, non un gruppo.`],
    ["ii", r`<b>Chiuse $P\times P$ e $\Z_8\times D$.</b> Non chiuse $D\times P$ e $D\times\Z_8$: dispari $+$ dispari $+\,2$ è pari. <b>$\Z_8\times D$ è un gruppo</b>, quello dei simmetrizzabili; $P\times P$ no, non ha neutro.`]]);
  A("18-06-20", 3, "ar", ["ar-eucl"], "Il teorema della divisione con resto", r`Enunciato in $\Z$. (La versione per i polinomi non è nel programma da 6 CFU.)`, [
    ["", r`Per ogni $a,b\in\Z$ con $b\ne0$ esistono e sono unici $q\in\Z$ e $r\in\N$ tali che <b>$a=bq+r$ e $0\le r<|b|$</b>.`]]);
  A("18-06-20", 7, "ar", ["ar-eq"], "30x ≡ 4 modulo 74", r`$30x\equiv_{74}4$.`, [
    ["", r`<b>$[10]_{37}$.</b> $\mcd(30,74)=2$ divide $4$: $15x\equiv_{37}2$. $15\cdot5=75\equiv_{37}1$, quindi $x\equiv_{37}10$.`]], { vedi: "ar6" });

  // ==================== 9 luglio 2018 ====================
  A("18-07-09", 1, "fn", ["fn-def", "fn-is"], "Aggiungere 3: attenzione al codominio", r`$X\in\pw(\Z)\mapsto X\cup\{3\}$, prima in $\pw(\N)$ ($f$), poi in $\pw(\Z)$ ($g$).`, [
    ["f", r`<b>Non è ben definita</b>: $\{-1\}\cup\{3\}$ non è una parte di $\N$.`],
    ["g", r`<b>Ben definita, né iniettiva né suriettiva</b>: $g(\varnothing)=g(\{3\})$, e $\varnothing$ non è un valore perché ogni valore contiene $3$.`]]);
  A("18-07-09", 2, "op", ["op-prop", "op-parti"], "Prodotto sulla prima, vince la seconda", r`In $\Z_{12}\times\Z_{12}$: $(a,b)*(c,d)=(ac,d)$.`, [
    ["i", r`<b>Non commutativa, associativa.</b> <b>Neutri a sinistra le $12$ coppie $(\ba1,b)$</b>, nessuno a destra: niente neutro, e la domanda sui simmetrizzabili cade.`],
    ["ii", r`<b>Chiusa</b>: $(a,\ba2)*(c,\ba2)=(ac,\ba2)$. È un <b>monoide commutativo</b> con neutro $(\ba1,\ba2)$. <b>Simmetrizzabili $4$ elementi</b>: $(a,\ba2)$ con $a\in\{\ba1,\ba5,\ba7,\ba{11}\}$. Non è un gruppo.`]]);
  A("18-07-09", 3, "eq", ["eq-par"], "Quali sono partizioni?", r`$A=\{0,\dots,9\}$, $P=\{0,2,4,6,8\}$; tre famiglie $F_1,F_2,F_3$.`, [
    ["i", r`<b>$F_1$ no</b>: $0$ sta in due blocchi. <b>$F_2$ no</b>: manca $7$. <b>$F_3$ sì.</b>`],
    ["ii", r`Per $F_3$ la relazione <b>esiste ed è unica</b> (teorema fondamentale): stare nello stesso blocco. <b>$[4]_\sim=P$, $5$ elementi.</b> Per $F_1$ e $F_2$ non esiste.`],
    ["iii", r`Resta da dividere $\{3,9\}$: <b>due partizioni</b>, $\{P,\{1,5,7\},\{3,9\}\}$ e $\{P,\{1,5,7\},\{3\},\{9\}\}$.`]]);
  A("18-07-09", 4, "or", ["ct-parti", "or-val", "or-min", "or-ret", "or-inf", "or-costr"], "Cardinalità che si dividono, senza i singleton", r`$H=\{0,\dots,9\}$, $K=\{X\subseteq H\mid|X|\ne1\}$; $X\,\rho\,Y$ se $X=Y$ o $|X|\ne|Y|$ e $|X|$ divide $|Y|$.`, [
    ["prima", r`<b>$|K|=2^{10}-10=1014$.</b>`],
    ["i", r`$|\varnothing|=0$ è multiplo di tutti: <b>massimo $\varnothing$</b>. Il valore $1$ manca: <b>minimali gli $X$ con $|X|\in\{2,3,5,7\}$</b>, niente minimo. <b>Non è un reticolo</b>.`],
    ["ii", r`Quelli con $2$ elementi, diversi da $\{0,1\}$, e quelli con $3,5,7,9$ elementi: <b>$\binom{10}2-1+\binom{10}3+\binom{10}5+\binom{10}7+\binom{10}9=546$</b>.`],
    ["iii", r`Servono valori con $2\mid4\mid8$ da una parte, $6$ dall'altra, e $0$ in cima. <b>$W=\{\{0,1\},\{0,1,2,3\},\{0,1,2,3,4,5,6,7\},\{0,1,2,3,4,5\},\varnothing\}$.</b>`, r`{0,1}<{0,…,3} {0,…,3}<{0,…,7} {0,…,7}<∅ {0,1}<{0,…,5} {0,…,5}<∅`]]);
  A("18-07-09", 6, "ar", ["ar-eq"], "Due equazioni modulo 69", r`$30x\equiv_{69}16$ e $30x\equiv_{69}15$.`, [
    ["prima", r`<b>Nessuna soluzione</b>: $\mcd(30,69)=3\nmid16$.`],
    ["seconda", r`<b>$[12]_{23}$.</b> Si divide per $3$: $10x\equiv_{23}5$; $5$ è invertibile modulo $23$, quindi $2x\equiv_{23}1$ e $x\equiv_{23}12$.`]]);

  // ==================== 4 settembre 2018 ====================
  A("18-09-04", 1, "op", ["op-anelli", "op-omo"], "Un prodotto strano su ℤ × ℤ", r`$(a,x)+(b,y)=(a+b,x+y)$, $(a,x)\cdot(b,y)=(ab+ay+bx,xy)$.`, [
    ["definizioni", r`<b>Anello</b>: $(R,+)$ gruppo abeliano, $\cdot$ associativa e distributiva rispetto a $+$ dai due lati. <b>Divisore dello zero</b>: $u$ per cui esiste $v\ne0$ con $uv=0$ o $vu=0$. <b>Dominio di integrità</b>: anello commutativo unitario non nullo, senza divisori dello zero diversi da $0$.`],
    ["i", r`<b>Commutativo</b>: scambiando le coppie la formula non cambia. <b>$0_R=(0,0)$.</b> $(a,x)(u,v)=(a,x)$ dà $v=1$ e $u(a+x)=0$ per ogni $a,x$: <b>$1_R=(0,1)$</b>.`],
    ["ii", r`$(2,1)(b,y)=(3b+2y,y)$: è $(0,1)$ solo se $3b=-2$, impossibile; è $(0,0)$ solo per $b=y=0$. <b>$(2,1)$ non è né invertibile né divisore dello zero.</b> $(2,-1)(b,y)=(b+2y,-y)$ è $(0,1)$ per $(b,y)=(2,-1)$: <b>$(2,-1)$ è invertibile</b> (è l'inverso di sé stesso), quindi non è un divisore dello zero.`]]);
  A("18-09-04", 2, "or", ["or-min", "or-inf", "or-ret", "or-hasse", "or-dis", "or-sotto"], "Coppie con una condizione incrociata", r`In $\N\times\N$: $(a,b)\,\rho\,(c,d)$ se sono uguali o $a\le c$, $b\le d$ e $a\le d$.`, [
    ["i", r`<b>Minimo $(0,0)$</b>; nessun massimale, perché $(a,b)\,\rho\,(a+b+1,a+b+1)$.`],
    ["ii", r`Sotto $(3,1)$, oltre a lui: $a\le1$ e $b\le1$. Tutti e quattro stanno anche sotto $(4,2)$, mentre $(3,1)$ no ($3\le2$ è falso). <b>Minoranti $(0,0),(0,1),(1,0),(1,1)$; $\inf T=(1,1)$.</b>`],
    ["iii", r`<b>Sì.</b> Per due coppie non confrontabili $(a,b)$ e $(a',b')$ i maggioranti sono le $(c,d)$ con $c\ge\max\{a,a'\}$ e $d\ge\max\{a,a',b,b'\}$: il minimo è $(\max\{a,a'\},\max\{a,a',b,b'\})$. Allo stesso modo l'inf è $(\min\{a,a',b,b'\},\min\{b,b'\})$.`],
    ["iv", r`<b>Coperture</b>: $(0,0)$–$(0,1)$, $(0,0)$–$(1,0)$, $(0,0)$–$(2,0)$, $(0,1)$–$(1,1)$, $(1,0)$–$(1,1)$, $(1,1)$–$(2,1)$. <b>Non è un reticolo</b>: $(2,0)$ e $(2,1)$ sono due massimali.`],
    ["v", r`<b>Sì, $a=(2,0)$</b>: resta un quadrato con un punto sopra, <b>distributivo, non complementato</b> ($(1,1)$ è confrontabile con tutti), non booleano.`]]);
  A("18-09-04", 3, "fn", ["fn-is", "eq-cla", "ar-classi"], "Potenze di 2 e coppie di resti", r`$T=\Z_2\times\Z_5$, $X=\{2^i\mid i\le10\}$; $f(n)=([n]_2,[n]_5)$ su $\N$, $g$ è la stessa su $X$.`, [
    ["i", r`<b>Non iniettiva</b>: $f(0)=f(10)$. <b>Suriettiva</b>: $0,1,\dots,9$ danno $10$ coppie diverse, e $|T|=10$.`],
    ["ii", r`<b>Non iniettiva</b>: $|X|=11>10$. <b>Non suriettiva</b>: $([0]_2,[0]_5)$ chiederebbe $10\mid2^i$.`],
    ["iii", r`$1$ è l'unico dispari; per $i\ge1$ i resti modulo $5$ sono $2,4,3,1$ e si ripetono. <b>$|X/{\sim}|=5$; $[4]_\sim=\{4,64,1024\}$; $[1]_\sim=\{1\}$.</b>`],
    ["iv", r`<b>(a) Sì</b>: iniettiva tra insiemi finiti con $10$ elementi. <b>(b) No</b>: ha solo $3$ valori. <b>(c) Sì, uno</b>: gli elementi di $[2]_\sim$ hanno tutti la stessa immagine e $h$ è iniettiva, quindi in $Y$ ce n'è al più uno, ed è $2$.`]]);
  A("18-09-04", 4, "ct", ["ct-parti"], "Parti di soli pari, parti con due elementi fissi", r`$C=\{0,\dots,19\}$.`, [
    ["", r`<b>$s_1=\binom{10}6$</b>: si sceglie tra i $10$ pari. <b>$s_2=\binom{18}{10}$</b>: $3$ e $17$ ci sono già, ne mancano $10$ da prendere tra gli altri $18$.`]]);
  A("18-09-04", 6, "ar", ["ar-eq", "ar-classi"], "Equazioni tra classi in ℤ₁₀", r`Trovare $A,B\in\Z_{10}$ con $A[4]_{10}=[3]_{10}$ e $B[4]_{10}=[6]_{10}$.`, [
    ["A", r`<b>Non esiste</b>: $4x\equiv_{10}3$ e $\mcd(4,10)=2\nmid3$.`],
    ["B", r`$4x\equiv_{10}6$, cioè $2x\equiv_53$, $x\equiv_54$: <b>$B=[4]_{10}$</b> (va bene anche $[9]_{10}$).`]]);

  // ==================== 10 ottobre 2018 ====================
  A("18-10-10", 2, "in", ["in-app", "in-id"], "Il primo più grande e il più piccolo", r`$A=\{5,10,18,33\}$; $p_n$ e $q_n$ sono il più grande e il più piccolo primo che divide $n$.`, [
    ["P, Q", r`$p$: $5,5,3,11$; $q$: $5,2,2,3$. <b>$P=\{3,5,11\}$, $Q=\{2,3,5\}$, $P\cup Q=\{2,3,5,11\}$, $P\triangle Q=\{2,11\}$.</b>`],
    ["D, E", r`<b>$D=\{0,3,1,8\}$, $E=\{1,2,6,3\}$.</b>`],
    ["S", r`$E\triangle E=\varnothing$, quindi <b>$S=D=\{0,1,3,8\}$</b>.`]]);
  A("18-10-10", 3, "or", ["or-val", "or-min", "or-ret", "or-dis", "or-costr"], "Resti modulo 7 che si dividono", r`In $\N\times\N$: $(a,b)\,\rho\,(c,d)$ se sono uguali o $\mathrm{rest}(a+b,7)$ divide propriamente $\mathrm{rest}(c+d,7)$.`, [
    ["i", r`<b>Minimali le coppie con $a+b\equiv_71$</b> ($1$ divide tutti), <b>massimali quelle con $a+b\equiv_70$</b> ($0$ è multiplo di tutti). Sono infinite: né minimo né massimo.`],
    ["ii", r`$(a,3)$ con $a+3\equiv_70$: <b>$\{(7k+4,3)\mid k\in\N\}$</b>.`],
    ["iii", r`<b>No</b>: due minimali non hanno minoranti comuni.`],
    ["iv", r`Un quadrato con due punti in fila sotto e due sopra. <b>Reticolo distributivo, non complementato</b> (il punto sopra il minimo è confrontabile con tutti), non booleano.`],
    ["v", r`<b>Non si può.</b> Il diagramma contiene una catena di $7$ elementi, che dovrebbero avere resti diversi, ognuno divisore del successivo. Tra $0,\dots,6$ le catene più lunghe ne hanno $4$, come $1\mid2\mid4\mid0$.`]]);
  A("18-10-10", 4, "op", ["eq-ver", "fn-is", "op-parti", "ar-eq", "ar-inv"], "Matrici 2 × 2 su ℤ₉", r`$f(a,b)=\bigl(\begin{smallmatrix}a-b&a\\a&a+b\end{smallmatrix}\bigr)$; $T$ è l'insieme dei suoi valori, $S$ quello delle matrici con quattro elementi uguali.`, [
    ["i", r`<b>Sì</b>: riflessiva con la matrice nulla, simmetrica cambiando segno, transitiva sommando. È «congrui modulo $3$ elemento per elemento».`],
    ["ii", r`<b>Iniettiva</b>: dalla matrice si leggono $a$ e $b=(a+b)-a$. <b>Non suriettiva</b>: nei valori i due elementi fuori dalla diagonale sono uguali.`],
    ["iii, iv", r`<b>$|T|=81$</b>, perché $f$ è iniettiva. <b>$S\subseteq T$</b>: si prende $b=\ba0$.`],
    ["v", r`<b>$S$ è chiusa</b>: detta $M_a$ la matrice con tutti gli elementi uguali ad $a$, $M_aM_b=M_{2ab}$. <b>$T$ no</b>: in $f(\ba1,\ba0)f(\ba0,\ba1)$ i due elementi fuori dalla diagonale sono $\ba1$ e $-\ba1$.`],
    ["vi", r`$M_aM_e=M_a$ chiede $2ae=a$, quindi $2e\equiv_91$ ed $e=5$. <b>Monoide commutativo con neutro $M_5$.</b>`],
    ["vii", r`(a) $2\cdot4b\equiv_95$, cioè $8b\equiv_95$, $b\equiv_94$: <b>$M_4$ è l'inversa di sé stessa</b>. (b) $12b\equiv_95$, cioè $3b\equiv_95$, e $3\nmid5$: <b>non invertibile</b>. (c) $M_a$ con $a$ invertibile: <b>$a\in\{\ba1,\ba2,\ba4,\ba5,\ba7,\ba8\}$, sei elementi</b>.`]]);

  // ==================== 12 novembre 2018 ====================
  A("18-11-12", 1, "op", ["op-bool", "eq-ver", "eq-cla"], "(P(S), △) è un gruppo; insiemi diversi solo in 1 e 2", r`$A\,R\,B$ in $\pw(\Z)$ se $A=B\triangle X$ per qualche $X\subseteq\{1,2\}$.`, [
    ["gruppo", r`$\triangle$ è associativa (un elemento sta in $A\triangle B\triangle C$ se sta in un numero dispari dei tre), ha <b>neutro $\varnothing$</b>, e <b>ogni elemento è l'inverso di sé stesso</b>: $A\triangle A=\varnothing$.`],
    ["i", r`<b>Riflessiva</b> con $X=\varnothing$; <b>simmetrica</b>: da $A=B\triangle X$ segue $B=A\triangle X$; <b>transitiva</b>: $A=B\triangle X$ e $B=C\triangle Y$ danno $A=C\triangle(Y\triangle X)$, con $Y\triangle X\subseteq\{1,2\}$.`],
    ["ii", r`<b>$[\N]_R=\{\N,\N\meno\{1\},\N\meno\{2\},\N\meno\{1,2\}\}$, $4$ elementi.</b>`],
    ["iii", r`<b>$4$</b>, per ogni $A$: i quattro insiemi $A\triangle X$ sono sempre diversi tra loro.`]]);
  A("18-11-12", 2, "ar", ["ar-eq"], "30x ≡ 8 modulo 104", r`$30x\equiv_{104}8$.`, [
    ["", r`<b>$\{28+52k\mid k\in\Z\}$.</b> $\mcd(30,104)=2$ divide $8$: $15x\equiv_{52}4$. $15\cdot7=105\equiv_{52}1$, quindi $x\equiv_{52}28$.`]]);
  A("18-11-12", 3, "or", ["or-ret", "or-inf", "or-dis"], "Vero o falso sugli insiemi ordinati", r`Sette affermazioni, un esempio e una definizione.`, [
    ["i", r`<b>Falso</b>: $(\N,\le)$ è un reticolo e non ha sup.`],
    ["ii, iii, v", r`<b>Vere.</b> $\inf S$ è un elemento di $S$ che minora tutto $S$, cioè il minimo. E se $X$ ha minimo $m$, ogni minorante di $X$ è $\le m$, quindi $m=\inf X$.`],
    ["iv", r`<b>Falso</b>: in $(\pw(\{1,2\}),\subseteq)$ l'inf di $X=\{\{1\},\{2\}\}$ è $\varnothing\notin X$.`],
    ["vi", r`<b>Vero</b>: di due elementi confrontabili uno è l'inf e l'altro il sup.`],
    ["vii", r`<b>Falso</b>: complementato vuol dire che per ogni $a$ <b>esiste</b> $b$ con quella proprietà, non che vale per tutte le coppie. Il quadrato $\pw(\{1,2\})$ è complementato, ma $a=b=0$ dà $a\lor b=0$.`],
    ["viii", r`<b>Sì</b>: $(\pw(\{1,2\}),\subseteq)$.`],
    ["ix", r`$s\in S$ è <b>minorante</b> di $X$ se $s\le x$ per ogni $x\in X$.`]]);
  A("18-11-12", 4, "op", ["op-prop", "fn-is", "op-parti"], "Un'operazione vista come applicazione", r`In $\Z\times\Z$: $(a,b)*(c,d)=(a,b+d+3)$.`, [
    ["i", r`<b>Non iniettiva</b>: il risultato non dipende da $c$. <b>Suriettiva</b>: $(a,b)=(a,b)*(0,-3)$.`],
    ["ii", r`<b>Non commutativa</b>, per la prima coordinata. <b>Associativa</b>: viene sempre $(a,b+d+f+6)$. <b>Neutri a destra tutte le $(c,-3)$</b>, nessuno a sinistra: <b>semigruppo</b>, non monoide.`],
    ["iii", r`<b>Chiusa.</b> Dentro $X$ la prima coordinata non dà più fastidio: $*$ è commutativa, il neutro è $(-1,-3)$, il simmetrico di $(-1,b)$ è $(-1,-6-b)$. <b>Gruppo abeliano.</b>`]]);
})();
