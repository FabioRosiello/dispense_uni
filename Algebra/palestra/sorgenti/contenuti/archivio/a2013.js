/* Archivio spiegato: prove del 2013. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 29 gennaio 2013 ====================
  A("13-01-29", 1, "or", ["fn-im", "eq-cla", "or-val", "or-min", "or-hasse", "or-inf", "or-dis"], "Il resto di 8 diviso n", r`$f(n)=\mathrm{rest}(8,n)$ per $n\ge1$; $n\,\Sigma\,m$ se $n=m$ o $f(n)$ è un divisore proprio di $f(m)$.`, [
    ["i", r`Per $n=1,\dots,8$ i resti sono $0,0,2,0,3,2,1,0$; da $9$ in poi il resto è $8$. <b>$\im{f}=\{0,1,2,3,8\}$.</b>`],
    ["ii", r`<b>Cinque classi</b>: $\{1,2,4,8\}$ (resto $0$), $\{7\}$ (resto $1$), $\{3,6\}$ (resto $2$), $\{5\}$ (resto $3$), $\{n\mid n\ge9\}$ (resto $8$).`],
    ["iii", r`<b>Minimo $7$</b>: è l'unico con valore $1$, che divide tutti. <b>Massimali $1,2,4,8$</b>, con valore $0$; niente massimo.`],
    ["iv", r`<b>Coperture</b>: $7$–$3$, $7$–$6$, $7$–$5$, $3$–$9$, $6$–$9$, $9$–$1$, $5$–$1$.`],
    ["a", r`$\{3,6\}$: <b>inf $7$, sup $9$</b>. $\{3,5\}$, $\{6,5\}$, $\{9,5\}$: <b>inf $7$, sup $1$</b>.`],
    ["b, c", r`Ogni coppia ha inf e sup: per quelle confrontabili è ovvio, per le altre c'è (a). <b>Complementato</b>: $7$ e $1$ tra loro; $5$ è complemento di $3$, $6$ e $9$, e uno qualunque di questi lo è di $5$. <b>Non distributivo</b>, perché $5$ ha più di un complemento.`]]);
  A("13-01-29", 2, "op", ["op-prop", "op-parti", "ar-inv", "ar-eucl"], "a + 15b in ℤ₂₁₀", r`In $\Z_{210}$: $a*b=a+\ba{15}b$.`, [
    ["i", r`<b>Non commutativa</b>: $\ba1*\ba0=\ba1$, $\ba0*\ba1=\ba{15}$. <b>Associativa</b>: $a+\ba{15}b+\ba{15}c$ e $a+\ba{15}b+\ba{225}c$ coincidono, perché $225\equiv_{210}15$.`],
    ["ii", r`$15b\equiv_{210}0$: <b>neutri a destra i multipli di $\ba{14}$</b>, quindici elementi; nessuno a sinistra, nessun neutro.`],
    ["iii", r`$15z+15\cdot15z'=15(z+15z')$: <b>chiusa</b>.`],
    ["iv", r`In $T$ si ha $\ba{15}b=b$ (ancora $225\equiv_{210}15$), quindi $a*b=a+b$: <b>gruppo abeliano</b>, con $14$ elementi.`],
    ["v", r`$210=2\cdot3\cdot5\cdot7$: tra $12$ e $16$ <b>solo $13$</b> è coprimo. $210=16\cdot13+2$, $13=6\cdot2+1$; risalendo $1=97\cdot13-6\cdot210$: <b>$\ba{13}^{-1}=\ba{97}$</b>.`]]);

  // ==================== 15 febbraio 2013 ====================
  A("13-02-15", 1, "eq", ["eq-par"], "Più o meno di 10 partizioni?", r`$|A|=10$.`, [
    ["", r`Una partizione di $A$ è un insieme di parti non vuote, a due a due disgiunte, con unione $A$. <b>Sono più di $10$</b>: ci sono già le $10$ partizioni $\{\{x\},A\meno\{x\}\}$, e in più $\{A\}$.`]]);
  A("13-02-15", 2, "eq", ["fn-is", "eq-cla", "ar-classi"], "Somme di due quadrati in ℤ₁₂", r`$S=\{a^2\mid a\in\Z_{12}\}$; $f(a,b)=a^2+b^2$ da $\Z_{12}\times\Z_{12}$ in $\Z_{12}$.`, [
    ["i", r`<b>$S=\{\ba0,\ba1,\ba4,\ba9\}$, $|S|=4$</b> (basta provare da $0$ a $6$, perché $(-a)^2=a^2$).`],
    ["ii", r`<b>Non iniettiva</b>: $f(\ba1,\ba0)=f(\ba0,\ba1)$. <b>Non suriettiva</b>: con $4$ quadrati le somme non ordinate sono al più $4+\binom42=10<12$.`],
    ["iii", r`Le somme sono $\ba0,\ba1,\ba2,\ba4,\ba5,\ba6,\ba8,\ba9,\ba{10}$: <b>$9$ classi</b>. <b>Sì, $(\ba2,\ba3)$</b>: $4+9=13\equiv_{12}1$.`]]);
  A("13-02-15", 3, "or", ["or-ver", "or-min", "or-inf", "or-hasse", "or-dis"], "La divisibilità spostata di uno", r`In $\N^*$: $a\,\Sigma\,b\sse a-1\mid b-1$.`, [
    ["i", r`$a\mapsto a-1$ è un <b>isomorfismo con $(\N,\mid)$</b>, che è un insieme ordinato. <b>Non totale</b>: $3$ e $4$, perché $2\nmid3$.`],
    ["ii", r`<b>Minimo $2$</b> (corrisponde a $1$), <b>massimo $1$</b> (corrisponde a $0$).`],
    ["iii", r`In $(\N,\mid)$ l'inf è il MCD: tornando indietro, <b>$\inf\{a,b\}=d+1$</b>.`],
    ["iv", r`Corrisponde a $\{1,2,3,4,6,12,60\}$. <b>Coperture</b>: $2$–$3$, $2$–$4$, $3$–$5$, $3$–$7$, $4$–$7$, $5$–$13$, $7$–$13$, $13$–$61$. <b>Minimo $2$, massimo $61$, è un reticolo.</b>`],
    ["v", r`Serve un complemento per tutti: <b>$n=6$</b>, che corrisponde a $5$, coprimo con $2,3,4,6,12$ e divisore di $60$. Non è distributivo, perché $6$ ha più complementi. <b>$Y$ non esiste</b>: $|X|=8$, ma $\pw(Y)$ è distributivo.`]]);
  A("13-02-15", 4, "op", ["op-prop", "ar-eq", "ar-classi"], "I multipli di 3 in ℤ₂₇", r`$X=\{\ba3\ba z\mid z\in\Z\}\subseteq\Z_{27}$, $x*y=xy+\ba9$.`, [
    ["i", r`<b>Sì</b>: il prodotto di tre multipli di $3$ è $\ba0$, e anche $\ba9z=\ba0$; quindi $(x*y)*z=\ba9=x*(y*z)$.`],
    ["ii", r`<b>No</b>: $x*y$ è sempre un multiplo di $\ba9$, quindi $\ba3*e=\ba3$ è impossibile.`],
    ["iii", r`$18t+9\equiv_{27}15$, cioè $18t\equiv_{27}6$: $\mcd(18,27)=9\nmid6$, <b>non esiste</b>.`],
    ["iv", r`$18t\equiv_{27}9$, cioè $2t\equiv_31$: <b>$t=2$</b> (e tutti i $t\equiv_32$).`]]);

  // ==================== 19 marzo 2013 ====================
  A("13-03-19", 1, "in", ["in-app", "lg-quant", "ar-div"], "Sei insiemi definiti da S", r`$S=\{2,6,10,20\}$, $\mathbb P$ insieme dei primi.`, [
    ["A, B", r`<b>$A=\{2,3,5\}$</b>: i primi che dividono almeno un elemento. <b>$B=\mathbb P\meno\{2\}$</b>: quelli che non dividono almeno un elemento; solo $2$ li divide tutti.`],
    ["C", r`$p$ deve dividere tutti gli elementi o nessuno: <b>$C=\mathbb P\meno\{3,5\}$</b>.`],
    ["D", r`Oltre a $\mcd(a,a)=a$: $\mcd(6,10)=\mcd(6,20)=2$, $\mcd(10,20)=10$. <b>$D=\{2,6,10,20\}$.</b>`],
    ["E, F", r`<b>$E=\{0,1,2\}$; $F=\{0,2,4,6,10\}$</b>: $4$ viene da $10:6$; se $a<b$ il resto è $a$ stesso.`]]);
  A("13-03-19", 2, "op", ["op-prop", "op-parti", "ar-div"], "La parte pari di uno, la parte dispari dell'altro", r`$n=2^{E(n)}D(n)$ con $D(n)$ dispari; in $\N^\#$: $a*b=2^{E(a)}D(b)$.`, [
    ["prima", r`<b>Teorema fondamentale dell'aritmetica</b>: ogni $n>1$ è prodotto di primi, in modo unico a meno dell'ordine. $E(n)$ è l'esponente di $2$ (o $0$), $D(n)$ il prodotto degli altri fattori.`],
    ["i", r`<b>Associativa</b>: viene sempre $2^{E(a)}D(c)$. <b>Non commutativa</b>: $1*2=1$, $2*1=2$. <b>Iterativa</b>: $a*a=2^{E(a)}D(a)=a$.`],
    ["ii", r`<b>Nessuno</b>: un neutro a destra $e$ dovrebbe avere $D(e)=D(a)$ per ogni $a$, uno a sinistra $E(e)=E(b)$ per ogni $b$.`],
    ["iii", r`<b>Chiuse $2\N^\#$, $2\N+1$, $\{1,2\}$ e $\{100\}$</b> (questa perché $100*100=100$). <b>Non chiusa $\{2,3\}$</b>: $2*3=6$.`],
    ["iv", r`Tra dispari $a*b=b$: <b>tutti neutri a sinistra, nessuno a destra</b>, quindi nessun neutro.`]]);
  A("13-03-19", 3, "or", ["fn-is", "eq-cla", "ar-div", "or-val", "or-min", "or-inf", "or-hasse", "or-dis"], "Dividere per il primo più piccolo", r`$f(n)=n/p_n$, con $p_n$ il più piccolo primo che divide $n>1$; $n\,\Sigma\,m$ se $n=m$ o $f(n)$ è un divisore proprio di $f(m)$.`, [
    ["i", r`<b>Non iniettiva</b>: vale $1$ su tutti i primi. <b>Suriettiva</b>: $f(2m)=m$.`],
    ["ii", r`$f(6)=3$: $n=3p$ con $p\le3$: <b>$[6]_\sim=\{6,9\}$</b>. $f(12)=6$: $n=6p$ con $p\le2$: <b>$[12]_\sim=\{12\}$</b>. <b>$[17]_\sim$: tutti i primi.</b>`],
    ["iii", r`<b>Sì</b>: $f(4n)=2n$, e se $f(m)=2n$ allora $m=2np$ con $p$ più piccolo di tutti i primi di $m$, tra cui c'è $2$: $p=2$ e $m=4n$.`],
    ["iv", r`<b>Minimali i primi</b> ($f=1$); <b>nessun massimale</b>, perché $f(4f(n))=2f(n)$; né minimo né massimo.`],
    ["v", r`Valori $2$ e $3$. <b>Minoranti i primi; maggioranti gli $m$ con $6\mid f(m)$</b>, come $12$.`],
    ["vi", r`<b>Né totalmente ordinato né reticolo</b>: due primi non hanno minoranti comuni.`],
    ["vii", r`Valori $13\mapsto1$, $4\mapsto2$, $6\mapsto3$, $8\mapsto4$, $27\mapsto9$, $72\mapsto36$. <b>Coperture</b>: $13$–$4$, $13$–$6$, $4$–$8$, $6$–$27$, $8$–$72$, $27$–$72$.`],
    ["viii", r`Non totale, <b>reticolo complementato</b> (ogni elemento di un ramo è complemento di quelli dell'altro), <b>non distributivo</b>: $4$ ha due complementi, $6$ e $27$.`]]);

  // ==================== 21 maggio 2013 ====================
  A("13-05-21", 1, "op", ["op-bool"], "Quali sono anelli booleani?", r`$\Z_2$, $\Z_4$, $\Z$, $(\pw(\Z),\triangle,\cap)$.`, [
    ["", r`Booleano: unitario e con $x^2=x$ per ogni $x$. <b>Sì $\Z_2$ e $(\pw(\Z),\triangle,\cap)$</b> ($X\cap X=X$); <b>no $\Z_4$</b> ($\ba2^2=\ba0$) <b>e no $\Z$</b> ($2^2=4$).`]]);
  A("13-05-21", 2, "or", ["fn-im", "eq-cla", "or-val", "or-hasse", "or-ret", "or-inf"], "L'ultima cifra", r`$uc(n)$: ultima cifra di $n$; $f(n)=\mathrm{rest}(uc(n),7)$, $g(n)=\mathrm{rest}(uc(n),13)$; in $\{0,\dots,9\}$, $a\,\rho\,b$ se $a=b$ o $f(a)<f(b)$ e $g(a)<g(b)$.`, [
    ["i", r`<b>$n=9$</b>: $uc(10)=0$.`],
    ["ii, iii", r`<b>$|\im{f}|=7$</b>, tutti i resti modulo $7$. <b>$|\im{g}|=10$</b>: dividere una cifra per $13$ non la cambia, quindi $g=uc$.`],
    ["iv", r`Una classe per ogni valore: <b>$7$ e $10$</b>.`],
    ["v", r`<b>$[1]_{R_f}$: i numeri che finiscono per $1$ o per $8$; $[4]_{R_f}$: quelli che finiscono per $4$; $[n]_{R_g}=\{m\in\N\mid m\equiv_{10}n\}$.</b>`],
    ["vi", r`Su $S$: $g(a)=a$, e $f$ vale $0,1,\dots,6$ da $0$ a $6$, poi $0,1,2$ su $7,8,9$. <b>Coperture</b>: $0$–$1$, $1$–$2$, $2$–$3$, $3$–$4$, $4$–$5$, $5$–$6$, $7$–$8$, $8$–$9$, $0$–$8$, $1$–$9$.`],
    ["vii", r`<b>No</b>: $0$ e $7$ sono due minimali.`],
    ["viii", r`<b>Minoranti di $\{4,8\}$: $\{0\}$. Maggioranti di $\{3,7\}$: $\varnothing$</b>, perché sopra $3$ ci sono $4,5,6$ e sopra $7$ ci sono $8,9$.`]]);

  // ==================== 20 giugno 2013 ====================
  A("13-06-20", 2, "op", ["op-prop", "ar-inv", "ar-eq", "op-parti"], "Un monoide su ℤ₇ × ℤ₁₀", r`$(\ba a,\hat b)*(\ba c,\hat d)=(\ba a+\ba c+\ba2,\hat9\hat b\hat d)$.`, [
    ["i", r`<b>Commutativa e associativa</b>: viene sempre $(a+c+e+4,\ 81bdf)$. <b>Neutro $(\ba5,\hat9)$</b>: $-2\equiv_75$ e $9\cdot9=81\equiv_{10}1$.`],
    ["ii", r`$9bd\equiv_{10}9$ equivale a $bd\equiv_{10}1$: <b>le $(\ba a,\hat b)$ con $\hat b$ invertibile</b>, con simmetrico $(\ba3-\ba a,\hat b^{-1})$. Per $(\ba7,\hat7)$: $3-7\equiv_73$ e $7d\equiv_{10}1$ dà $d=3$: <b>$(\ba3,\hat3)$</b>.`],
    ["iii", r`<b>Sì</b>: sulla seconda coordinata $9\cdot1\cdot1=9$, $9\cdot1\cdot9\equiv_{10}1$, $9\cdot9\cdot9\equiv_{10}9$.`]]);
  A("13-06-20", 3, "or", ["or-ret", "or-dis", "or-inf"], "Sei affermazioni sui reticoli", r`Vere per ogni insieme ordinato $(X,\le)$?`, [
    ["a", r`<b>Falsa</b>: $(\Z,\le)$.`],
    ["b", r`<b>Falsa</b>: un minimo, due elementi, altri due sopra tutti e due, un massimo.`],
    ["c", r`<b>Falsa</b>: una catena di $8$ elementi.`],
    ["d", r`<b>Vera</b>: un reticolo booleano finito ha $2^n$ elementi.`],
    ["e", r`<b>Falsa</b>: nel trirettangolo ogni elemento in mezzo ha due complementi.`],
    ["f", r`<b>Vera</b>: in un reticolo distributivo il complemento, se c'è, è unico.`]]);

  // ==================== 16 luglio 2013 ====================
  A("13-07-16", 1, "eq", ["eq-par", "eq-cla"], "Tre blocchi e la loro equivalenza", r`$S=\{0,\dots,9\}$; $A=\{1,2,5,8\}$, $B=\{0,3,9\}$, $C=\{4,6,7\}$.`, [
    ["i", r`<b>Sì</b>: non vuoti, disgiunti, e insieme contengono tutti i numeri da $0$ a $9$.`],
    ["ii", r`<b>Sì, una sola</b>: stare nello stesso blocco.`],
    ["iii", r`<b>$1\,\sigma\,2$ sì, $3\,\sigma\,4$ no; $[0]_\sigma=\{0,3,9\}$.</b>`],
    ["iv", r`<b>Uno</b>: $X=S\meno A=\{0,3,4,6,7,9\}$.`]]);
  A("13-07-16", 2, "op", ["op-prop", "ar-eq", "op-parti"], "Due neutri a destra in ℤ₁₀", r`In $\Z_{10}$: $a*b=\ba5a+\ba6ab$.`, [
    ["i", r`<b>Non commutativa</b>: $\ba1*\ba0=\ba5$, $\ba0*\ba1=\ba0$. <b>Associativa</b>: in tutti e due i modi viene $\ba5a+\ba6abc$, perché $30\equiv_{10}0$ e $36\equiv_{10}6$.`],
    ["ii", r`$\ba5a+\ba6ab=a$ per ogni $a$ chiede $6b\equiv_{10}6$, cioè $b\equiv_51$: <b>$\ba1$ e $\ba6$</b>. Due neutri a destra, quindi <b>nessuno a sinistra e nessun neutro</b>.`],
    ["iii", r`<b>Tutte e due chiuse</b>: $6ab$ è sempre pari, e $5a$ ha la parità di $a$.`]]);
  A("13-07-16", 3, "or", ["or-ver", "or-min", "or-hasse", "or-dis"], "Il quadrato divide", r`In $\N$: $a\,R\,b\sse(a=b\lor a^2\mid b)$.`, [
    ["prima", r`<b>Transitiva</b>: se $a^2\mid b$ e $b^2\mid c$, allora $a^2\mid b\mid b^2\mid c$. <b>Antisimmetrica</b>: $a^2\mid b$ e $b^2\mid a$ danno $a\mid b$ e $b\mid a$, quindi $a=b$.`],
    ["i", r`<b>No</b>: $2$ e $3$; anche $2$ e $6$.`],
    ["ii", r`<b>Minimo $1$, massimo $0$</b>, unici minimale e massimale.`],
    ["iii", r`$64\mid6400$ e $400\mid6400$; $4\nmid250$. <b>Coperture</b>: $1$–$2$, $1$–$7$, $1$–$250$, $2$–$8$, $2$–$20$, $8$–$6400$, $20$–$6400$, $6400$–$0$, $7$–$0$, $250$–$0$.`],
    ["iv", r`<b>Reticolo complementato</b> ($7$ è complemento di tutti gli altri che stanno in mezzo), <b>non distributivo</b>: $7$ ha molti complementi.`]]);
  A("13-07-16", 4, "ar", ["ar-eq"], "30x ≡ 6 modulo 38", r`$30x\equiv_{38}6$.`, [
    ["", r`<b>$[4]_{19}$.</b> Si divide per $\mcd(30,38)=2$: $15x\equiv_{19}3$; $3$ è invertibile modulo $19$, quindi $5x\equiv_{19}1$, e $5\cdot4=20\equiv_{19}1$.`]]);

  // ==================== 5 settembre 2013 ====================
  A("13-09-05", 1, "fn", ["fn-is"], "Il complemento in ℕ, con due domini", r`$A\mapsto\N\meno A$, prima da $\pw(\Z)$ ($f$), poi da $\pw(\N)$ ($g$), sempre in $\pw(\Z)$.`, [
    ["f", r`<b>Né iniettiva né suriettiva</b>: $f(\varnothing)=f(\{-1\})=\N$; $\{-1\}$ non è un valore.`],
    ["g", r`<b>Iniettiva</b>: $\N\meno(\N\meno A)=A$ se $A\subseteq\N$. <b>Non suriettiva</b>: i valori sono parti di $\N$.`]]);
  A("13-09-05", 2, "op", ["op-prop", "op-parti", "ar-eq"], "Un candidato neutro che funziona solo a sinistra", r`In $\Z_{10}$: $a*b=\ba3ab+\ba2a-\ba3b+\ba4$.`, [
    ["i", r`<b>Non commutativa</b>: $\ba1*\ba0=\ba6$, $\ba0*\ba1=\ba1$. <b>Non associativa</b>: $(\ba1*\ba0)*\ba1=\ba6*\ba1=\ba1$, $\ba1*(\ba0*\ba1)=\ba1*\ba1=\ba6$.`],
    ["ii", r`<b>$P$ è chiusa</b>, tutti gli addendi sono pari. <b>$D$ no</b>: $\ba1*\ba1=\ba6$.`],
    ["iii", r`$2a+4\equiv_{10}0$: <b>$a\in\{\ba3,\ba8\}$</b>. $-3b+4\equiv_{10}0$: <b>$b=\ba8$</b>.`],
    ["iv", r`L'unico candidato è $\ba8$. $\ba8*b=\ba{21}b+\ba{20}=b$, ma $b*\ba8=\ba{26}b-\ba{20}=\ba6b$, che per $b=\ba1$ non è $\ba1$: <b>non esiste</b>.`]]);
  A("13-09-05", 3, "eq", ["op-parti", "ar-inv", "eq-ver", "eq-cla"], "Uguali a meno di un fattore invertibile", r`In $\Z_9$: $a\,\rho\,b\sse(\exists u\in\mathcal U(\Z_9))(ua=b)$.`, [
    ["i", r`<b>Sì e sì</b>: l'inverso di $ab$ è $b^{-1}a^{-1}$; in $U$ ci sono il neutro e gli inversi dei suoi elementi.`],
    ["ii", r`<b>$\{\ba1,\ba2,\ba4,\ba5,\ba7,\ba8\}$.</b>`],
    ["iii", r`<b>Sì</b>, proprio perché $\mathcal U(\Z_9)$ è un gruppo: riflessiva con $u=\ba1$, simmetrica con $u^{-1}$, transitiva con il prodotto.`],
    ["iv", r`<b>$[\ba0]=\{\ba0\}$, $[\ba1]=[\ba2]=\mathcal U(\Z_9)$, $[\ba3]=\{\ba3,\ba6\}$</b>; il quoziente ha <b>$3$ elementi</b>, uno per ogni divisore di $9$.`]]);
  A("13-09-05", 4, "or", ["or-ver", "or-min", "or-hasse", "or-ret", "or-costr"], "Inclusione, ma non per un solo elemento", r`In $\pw(\N)$: $X\,R\,Y\sse X\subseteq Y$ e $|Y\meno X|\ne1$.`, [
    ["prima", r`Riflessiva ($|\varnothing|=0$), antisimmetrica come $\subseteq$. <b>Transitiva</b>: $|Z\meno X|=|Z\meno Y|+|Y\meno X|$, e due numeri diversi da $1$ non possono avere somma $1$.`],
    ["i", r`<b>No</b>: $\varnothing$ e $\{0\}$.`],
    ["ii", r`<b>Minimali $\varnothing$ e i singleton</b>: con almeno due elementi se ne tolgono due. <b>Massimali $\N$ e gli insiemi $\N\meno\{n\}$.</b> Né minimo né massimo.`],
    ["iii", r`<b>$\varnothing$ è coperto da $\{0,1\},\{0,2\},\{1,2\}$ e da $\{0,1,2\}$; $\{0\},\{1\},\{2\}$ sono coperti da $\{0,1,2\}$.</b> Le coppie sono massimali, perché a $\{0,1,2\}$ manca un solo elemento.`, r`∅<{0,1} ∅<{0,2} ∅<{1,2} ∅<{0,1,2} {0}<{0,1,2} {1}<{0,1,2} {2}<{0,1,2}`],
    ["iv", r`<b>No</b>: ci sono più minimali.`],
    ["v", r`<b>$P=\{\varnothing,\{0,1\},\{2,3\},\{0,1,2,3\}\}$.</b>`]]);

  // ==================== 17 ottobre 2013 ====================
  A("13-10-17", 1, "or", ["fn-is", "or-val", "or-min", "or-hasse", "or-ret"], "Togliere il minimo e il massimo", r`Su $F$, parti finite di $\N$: $f(X)=X\meno\{\min X,\max X\}$, $f(\varnothing)=\varnothing$; $X\,R\,Y$ se $X=Y$ o $f(X)\subset f(Y)$.`, [
    ["i", r`<b>Non iniettiva</b>: $f(\{0\})=f(\{1\})=\varnothing$. <b>Non suriettiva</b>: $0\in f(X)$ è impossibile, perché servirebbe un elemento più piccolo di $0$.`],
    ["ii", r`<b>(a) $|X|\le2$. (b) $X=\varnothing$. (c) $|X|=1$</b>: allora minimo e massimo coincidono e si toglie un elemento solo.`],
    ["iii", r`<b>No</b>: $\varnothing$ e $\{0\}$.`],
    ["iv", r`<b>Minimali gli $X$ con $|X|\le2$</b>, niente minimo; <b>nessun massimale</b>: $f(X)$ si può sempre ingrandire.`],
    ["v", r`<b>Minimali le parti con al più $2$ elementi, che sono $1+4+6=11$; massimo $S$</b>, con $f(S)=\{2,3\}$.`],
    ["vi", r`<b>No</b>: più minimali.`],
    ["vii", r`$f$ vale $\{3\}$ su $\{2,3,4\}$ e $\{1,3,4\}$, $\{2\}$ su $\{1,2,4\}$ e $\{1,2,3\}$: i quattro non sono confrontabili. <b>$\varnothing$ in basso, quattro elementi affiancati, $S$ in alto.</b>`, r`∅ | {2,3,4} {1,3,4} {1,2,4} {1,2,3} | S`],
    ["viii", r`<b>Sì</b>: due elementi in mezzo hanno inf $\varnothing$ e sup $S$. (Non è distributivo.)`]]);
  A("13-10-17", 2, "op", ["op-prop", "op-parti"], "Il gruppo delle funzioni ax + b", r`In $\Q^*\times\Q$: $(a,b)*(c,d)=(ac,ad+b)$.`, [
    ["i", r`<b>Non commutativa</b>: $(2,0)*(1,1)=(2,2)$, $(1,1)*(2,0)=(2,1)$. <b>Associativa</b>: viene sempre $(ace,\ acf+ad+b)$. (È la composizione di $x\mapsto ax+b$ e $x\mapsto cx+d$.)`],
    ["ii", r`<b>Neutro $(1,0)$; tutti invertibili, con inverso $(\frac1a,-\frac ba)$.</b>`],
    ["iii", r`<b>Gruppo</b>, non abeliano.`],
    ["iv", r`<b>$\Z^*\times\Q$ è chiusa: monoide</b>, non gruppo, perché l'inverso di $(2,0)$ è $(\frac12,0)$. <b>$\Q^*\times\Z$ non è chiusa</b>: $(\frac12,0)*(1,1)=(\frac12,\frac12)$. <b>$\{1,-1\}\times\Z$ è chiusa: gruppo</b>, perché contiene il neutro e gli inversi $(a,-ab)$.`]]);
  A("13-10-17", 3, "ar", ["ar-eq"], "Per quali n ha soluzioni", r`$2nx\equiv_{108}6$ con $10\le n\le18$.`, [
    ["", r`Serve $\mcd(2n,108)\mid6$, cioè $\mcd(n,54)\mid3$: $n$ dispari e non multiplo di $9$. <b>$\{11,13,15,17\}$.</b> Per $n=11$: $22x\equiv_{108}6$, cioè $11x\equiv_{54}3$; $11\cdot5=55\equiv_{54}1$: <b>$[15]_{54}$</b>.`]]);

  // ==================== 14 novembre 2013 ====================
  A("13-11-14", 1, "op", ["op-anelli"], "Anelli, domini, campi: esempi", r`Definizioni e quattro esempi.`, [
    ["definizioni", r`<b>Anello</b>: $(A,+)$ gruppo abeliano, $\cdot$ associativa e distributiva dai due lati. <b>Dominio di integrità</b>: anello commutativo unitario non nullo, senza divisori dello zero diversi da $0$. <b>Campo</b>: anello commutativo unitario non nullo in cui ogni elemento $\ne0$ è invertibile.`],
    ["i, iii", r`<b>$\Z$</b> per tutti e due.`],
    ["ii", r`<b>Non esiste</b>: in un campo, da $ab=0$ con $a\ne0$ segue $b=a^{-1}ab=0$.`],
    ["iv", r`<b>$(\pw(\N),\triangle,\cap)$</b>: $\{0\}\cap\{1\}=\varnothing$.`]]);
  A("13-11-14", 2, "in", ["in-id"], "Colorare un diagramma di Venn", r`$(A\meno B)\triangle(B\cup C)$.`, [
    ["", r`Si guarda zona per zona e si colora quella che sta in uno solo dei due pezzi. Solo in $A$: sì. In $A$ e $C$ ma non in $B$: sta in tutti e due, no. Ogni zona dentro $B$, e quella solo in $C$: sta solo in $B\cup C$, sì. <b>Si colora tutta l'unione $A\cup B\cup C$ tranne la zona $(A\cap C)\meno B$.</b>`]]);
  A("13-11-14", 3, "op", ["op-prop", "op-parti"], "Terne di reali come matrici triangolari", r`In $\R^3$: $(a_1,b_1,c_1)*(a_2,b_2,c_2)=(a_1a_2,a_1b_2+b_1c_2,c_1c_2)$, semigruppo.`, [
    ["i", r`<b>No</b>: $(1,0,0)*(0,1,0)=(0,1,0)$, nell'altro ordine $(0,0,0)$.`],
    ["ii", r`<b>Neutro $(1,0,1)$. Invertibili le terne con $a\ne0$ e $c\ne0$</b>, con inversa $(\frac1a,-\frac b{ac},\frac1c)$.`],
    ["iii", r`<b>Monoide, non gruppo</b>: $(0,0,0)$ non è invertibile.`],
    ["iv", r`$(a,b,0)*(a',b',0)=(aa',ab',0)$: <b>chiusa</b>. <b>Semigruppo non commutativo</b> (l'esempio di (i) è in $T$); neutri a sinistra tutti gli $(1,f,0)$, che sono più di uno, quindi nessun neutro: <b>né monoide né gruppo</b>.`]]);
  A("13-11-14", 4, "or", ["fn-is", "eq-cla", "or-val", "or-min", "or-ret", "or-costr", "or-hasse", "or-dis"], "La cifra più piccola e la più grande", r`$f(n)$: coppia (cifra minima, cifra massima); $n\,\sigma\,m$ se $n=m$ o la cifra massima di $n$ è minore di quella di $m$.`, [
    ["i", r`<b>Né iniettiva</b> ($f(1)=f(11)$) <b>né suriettiva</b>: $(1,0)$ non è un valore.`],
    ["ii", r`<b>Solo $n=0$</b>: negli altri casi si può ripetere una cifra, e i numeri con le stesse cifre estreme sono infiniti.`],
    ["iii", r`<b>I numeri scritti solo con $0$ e $1$, in cui compaiono tutte e due.</b>`],
    ["iv", r`<b>Minimo $0$; massimali i numeri con almeno una cifra $9$</b>, niente massimo.`],
    ["v", r`<b>No</b>: $1$ e $10$ hanno come maggioranti minimali tutti i numeri con cifra massima $2$.`],
    ["vi", r`Un elemento per ogni cifra massima: <b>$\{0,1,2,\dots,9\}$</b>.`],
    ["vii", r`Cifre massime $1,3,3,4$: <b>$11010001$ in basso, $123$ e $31$ in mezzo, $40$ in alto</b>.`, r`11010001 | 123 31 | 40`],
    ["viii", r`È il quadrato: <b>reticolo distributivo, complementato, booleano</b>.`]]);

  // ==================== 16 dicembre 2013 ====================
  A("13-12-16", 1, "op", ["op-prop", "op-insiemi"], "Cancellabile e simmetrizzabile", r`Definizione e tre domande.`, [
    ["", r`$a$ è <b>cancellabile</b> se per ogni $x,y$: $a*x=a*y$ implica $x=y$, e $x*a=y*a$ implica $x=y$. <b>Simmetrizzabile implica cancellabile: vero</b> in un monoide, si compone con il simmetrico. <b>Il viceversa è falso</b>: $2$ in $(\Z,\cdot)$. <b>$\N$ non è cancellabile</b> in $(\pw(\Z),\cup)$: $\N\cup\{0\}=\N\cup\varnothing$.`]]);
  A("13-12-16", 2, "fn", ["fn-is", "eq-cla", "ar-eq"], "6n² + 4 modulo 10", r`$f\colon n\in\Z\mapsto\ba6\ba n^2+\ba4\in\Z_{10}$; $\rho$ è il nucleo.`, [
    ["i", r`<b>Non iniettiva</b>: $f(1)=f(-1)$. <b>Non suriettiva</b>: $6n^2+4$ è pari (i valori sono solo $\ba0,\ba4,\ba8$).`],
    ["ii", r`$f(n)=f(0)$: $6n^2\equiv_{10}0$, cioè $5\mid n$: <b>$[0]_\rho=5\Z$</b>. $f(n)=f(1)$: $6n^2\equiv_{10}6$, cioè $n^2\equiv_51$: <b>$[1]_\rho=[1]_5\cup[4]_5$</b>.`]]);
  A("13-12-16", 3, "or", ["or-ver", "or-min", "or-inf", "or-hasse", "or-sotto", "or-dis"], "Moltiplicare solo per certi numeri", r`Per $X\subseteq\N$: $a\,R_X\,b\sse(\exists x\in X)(b=ax)$ in $\N$.`, [
    ["i", r`<b>Vero</b>: $b=ax$ e $a=by$ danno $a=axy$; se $a=0$ anche $b=0$, altrimenti $xy=1$, quindi $x=y=1$.`],
    ["ii", r`<b>$1\in X$</b>: $1=1\cdot x$ solo per $x=1$.`],
    ["iii", r`<b>$X$ chiuso rispetto al prodotto</b>: se $a,b\in X$, da $1\,R_X\,a$ e $a\,R_X\,ab$ segue $1\,R_X\,ab$, cioè $ab\in X$. Viceversa, $c=by=axy$ con $xy\in X$.`],
    ["iv", r`<b>$T=B$</b>, i dispari: è l'unico che contiene $1$, ed è chiuso.`],
    ["v", r`$0$ non è confrontabile con nessuno ($0=ax$ con $x$ dispari solo per $a=0$). <b>Minimali $0$ e le potenze $2^k$; massimale solo $0$</b> ($a\,R_T\,3a$). Né minimo né massimo.`],
    ["vi", r`$18=2\cdot9$ e $30=2\cdot15$: stesso esponente di $2$, si fa il MCD delle parti dispari: <b>$\inf=2\cdot3=6$</b>. $20=2^2\cdot5$ ha un altro esponente: <b>$\{18,20\}$ non ha maggioranti</b>, quindi niente sup.`],
    ["vii", r`<b>No</b>, per il punto (vi).`],
    ["viii", r`Si può moltiplicare per $0,1,3,6,9,18$ ma non per $2$. <b>Coperture</b>: $1$–$6$, $1$–$9$, $2$–$6$, $6$–$18$, $9$–$0$, $18$–$0$.`],
    ["ix", r`<b>No</b>: $1$ e $2$ sono due minimali.`],
    ["x", r`<b>$x=2$</b>: resta $1,6,18,0$ con $9$ a lato, un pentagonale: <b>reticolo non distributivo</b>.`],
    ["xi", r`<b>$x=2$, $y=6$</b> (o $18$): resta il quadrato $1,9,18,0$.`]]);
})();
