/* Archivio spiegato: prove del 2017. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 17 gennaio 2017 ====================
  A("17-01-17", 2, "in", ["in-app", "lg-quant", "eq-par"], "Esiste, esiste uno solo, per ogni", r`$S=\{1,3,8,15,22\}$, $X=\{3,5,7\}$: quattro parti di $X$ descritte con i quantificatori.`, [
    ["A, B", r`$3$ divide $3$ e $15$; $5$ divide solo $15$; $7$ non divide nessuno. <b>$A=\{3,5\}$</b> (almeno uno), <b>$B=\{5\}$</b> (esattamente uno).`],
    ["C, D", r`$3$ non divide tre elementi, $5$ quattro, $7$ cinque. <b>$C=\varnothing$</b> (esattamente uno non diviso), <b>$D=\{7\}$</b> (nessuno diviso).`],
    ["i", r`<b>$\{A,D\}$</b>: disgiunti, non vuoti, con unione $X$. $D$ è proprio il complemento di $A$.`],
    ["ii", r`<b>$\{(3,3),(3,5),(5,3),(5,5),(7,7)\}$.</b>`]]);
  A("17-01-17", 3, "or", ["fn-is", "eq-cla", "or-val", "or-min", "or-ret", "or-hasse", "or-dis"], "Il resto modulo 8, con la divisibilità", r`$f(x)=\mathrm{rest}(x,8)\in\{0,\dots,8\}$; $x\,\Sigma\,y$ se $x=y$ o $f(x)$ divide propriamente $f(y)$.`, [
    ["i", r`<b>Né iniettiva</b> ($f(0)=f(8)$) <b>né suriettiva</b>: il resto è minore di $8$, quindi $8$ non si raggiunge.`],
    ["ii", r`<b>$8$ classi</b>: $\{8k+r\mid k\in\N\}$ per $r=0,1,\dots,7$.`],
    ["iii", r`<b>$x\in[0]_\sigma\mapsto x+1\in[1]_\sigma$</b>, con inversa $x\mapsto x-1$.`],
    ["iv", r`<b>Minimali i numeri di resto $1$, massimali quelli di resto $0$</b> ($0$ è multiplo di tutti). Sono infiniti: né minimo né massimo, <b>non è un reticolo</b>.`],
    ["v", r`<b>Coperture</b>: $1$–$2$, $1$–$3$, $1$–$5$, $1$–$7$, $2$–$4$, $2$–$6$, $3$–$6$, $4$–$0$, $6$–$0$, $5$–$0$, $7$–$0$. <b>Reticolo complementato, non distributivo</b>: $5$ ha molti complementi, per esempio $2$ e $7$. Non booleano.`]]);
  A("17-01-17", 4, "op", ["op-prop", "op-parti", "ar-eq"], "Neutro solo da una parte, in ℤ₂₀", r`In $\Z_{20}$: $a*b=ab-a+\ba3b-\ba6$.`, [
    ["i", r`<b>$a*\ba0=-a-\ba6$, $\ba0*b=\ba3b-\ba6$.</b>`],
    ["ii.a", r`$\ba1*\ba0=\ba{13}$, $\ba0*\ba1=\ba{17}$: <b>non commutativa</b>.`],
    ["ii.b", r`$(\ba0*\ba1)*\ba0=\ba{17}*\ba0=\ba{17}$, $\ba0*(\ba1*\ba0)=\ba0*\ba{13}=\ba{13}$: <b>non associativa</b>.`],
    ["ii.c", r`$\ba3b=\ba6$ dà solo $b=\ba2$, l'unico candidato. Funziona: $a*\ba2=\ba2a-a+\ba6-\ba6=a$. <b>$\ba2$ è l'unico neutro a destra.</b>`],
    ["ii.d", r`<b>Nessuno.</b> Un neutro a sinistra $e$ darebbe $e*\ba0=\ba0$, cioè $e=\ba{14}$; ma $\ba{14}*\ba1=\ba{17}\ne\ba1$.`],
    ["iii", r`Per la (P), $a*b=(a-\ba1)(b-\ba1)+\ba1$. Se $a$ e $b$ sono $\equiv_52$, viene $1\cdot1+1\equiv_52$: <b>$Y$ è chiusa</b>.`],
    ["iv", r`Scritta così, è il prodotto usuale tra $a-\ba1$ e $b-\ba1$: <b>associativa e commutativa, con neutro $\ba2\in Y$</b>.`],
    ["v", r`$\ba7$: servirebbe $6c\equiv_{20}1$ con $c=b-1$, impossibile: <b>non invertibile</b>. $\ba{12}$: $11c\equiv_{20}1$ dà $c=11$, cioè $b=\ba{12}$: <b>è l'inverso di sé stesso</b>.`],
    ["vi", r`La differenza tra le due espressioni è $(3b-6)-(-b+2)=4(b-2)$; se $b\equiv_52$, $b-2$ è multiplo di $5$ e $4(b-2)$ è multiplo di $20$.`]]);

  // ==================== 10 febbraio 2017 ====================
  A("17-02-10", 1, "lg", ["lg-neg", "lg-quant"], "Negare «per ogni … esiste …»", r`(i) Per ogni $x\in\Z$ esiste $y\in\Z$ con $xy=x$; (ii) per ogni $X\in\pw(S)$ esiste $Y\in\pw(S)$ con $X\cap Y\subset X$.`, [
    ["i", r`<b>Esiste $x\in\Z$ tale che per ogni $y\in\Z$ si ha $xy\ne x$.</b> (È falsa: con $y=1$ l'uguaglianza vale sempre.)`],
    ["ii", r`<b>Esiste $X\in\pw(S)$ tale che, per ogni $Y\in\pw(S)$, $X\cap Y$ non è contenuto strettamente in $X$</b>, cioè $X\cap Y=X$. (È vera: $X=\varnothing$.)`]]);
  A("17-02-10", 2, "op", ["op-prop", "op-parti", "ar-inv", "eq-ver", "eq-cla"], "Un gruppo di matrici e un suo sottogruppo", r`$G$: le matrici $\bigl(\begin{smallmatrix}a&b\\0&1\end{smallmatrix}\bigr)$ con $a\in\mathcal U(\Z_{16})$, $b\in\Z_{16}$. Scriviamo $[a,b]$ per questa matrice.`, [
    ["i", r`<b>$|G|=8\cdot16=128$.</b>`],
    ["ii", r`$[a,b][c,d]=[ac,ad+b]$, e $ac$ è invertibile: <b>chiuso</b>. Il prodotto di matrici è associativo; l'unità è $[\ba1,\ba0]$; l'inverso di $[a,b]$ è $[a^{-1},-a^{-1}b]$. <b>Non abeliano</b>: $[\ba1,\ba1][\ba3,\ba0]=[\ba3,\ba1]$, $[\ba3,\ba0][\ba1,\ba1]=[\ba3,\ba3]$.`],
    ["iii", r`$7\cdot7=49\equiv_{16}1$, quindi l'inverso di $[\ba7,\ba1]$ è $[\ba7,-\ba7]$: <b>$\bigl(\begin{smallmatrix}\ba7&\ba9\\\ba0&\ba1\end{smallmatrix}\bigr)$</b>.`],
    ["iv", r`$B^2=[\ba1,\ba8+\ba8]=[\ba1,\ba0]$.`],
    ["v", r`<b>Chiusa</b>: i prodotti sono $1_G$, $B$, $B$ e $B^2=1_G$. Contiene l'unità e gli inversi ($B^{-1}=B$): <b>è un sottogruppo</b>.`],
    ["vi", r`<b>Riflessiva</b>: $x^{-1}x=1_G\in H$. <b>Simmetrica</b>: $y^{-1}x=(x^{-1}y)^{-1}\in H$. <b>Transitiva</b>: $x^{-1}z=(x^{-1}y)(y^{-1}z)\in H$.`],
    ["vii", r`<b>$[1_G]=H=\{1_G,B\}$</b>, perché $1_G^{-1}y=y$.`],
    ["viii", r`$g\,R\,y$ vuol dire $g^{-1}y=h$ con $h\in H$, cioè $y=gh$; con $H=\{1_G,B\}$ gli elementi sono $g$ e $gB$.`]]);
  A("17-02-10", 3, "or", ["fn-is", "or-ver", "or-min", "or-hasse", "op-bool"], "L'inclusione spostata da A", r`$\varphi_A(X)=A\triangle X$ in $\pw(S)$; $X\,\Sigma\,Y\sse X\triangle A\subseteq Y\triangle A$.`, [
    ["i", r`$A\triangle(A\triangle X)=X$: applicata due volte dà l'identità, quindi è <b>biettiva e $\varphi_A^{-1}=\varphi_A$</b>.`],
    ["ii", r`<b>Solo $A=\varnothing$</b>: $\varphi_A(\varnothing)=A$ deve essere $\varnothing$.`],
    ["iii", r`Riflessiva e transitiva perché lo è $\subseteq$. <b>Antisimmetrica</b>: dalle due inclusioni segue $X\triangle A=Y\triangle A$, e $\varphi_A$ è iniettiva.`],
    ["iv", r`Il minimo ha $X\triangle A=\varnothing$, il massimo $X\triangle A=S$: <b>minimo $A$, massimo $S\meno A$</b>; sono anche gli unici minimale e massimale.`],
    ["v", r`<b>$|S|\le1$</b>: $\varphi_A$ è un isomorfismo con $(\pw(S),\subseteq)$, che è totale solo in quei casi.`],
    ["vi", r`Un quadrato: <b>$\{1\}$ in basso, $\varnothing$ e $\{1,2\}$ in mezzo, $\{2\}$ in alto</b>.`, r`{1} | ∅ {1,2} | {2}`]]);

  // ==================== 22 marzo 2017 ====================
  A("17-03-22", 2, "ct", ["ct-app"], "Costanti e iniettive tra 5 e 3 elementi", r`$S=\{1,2,3,4,5\}$, $T=\{1,2,3\}$.`, [
    ["", r`Costanti da $S$ a $T$: <b>$3$</b>, una per valore. Iniettive da $S$ a $T$: <b>$0$</b>, perché $5>3$. Iniettive da $T$ a $S$: <b>$5\cdot4\cdot3=60$</b>.`]]);
  A("17-03-22", 3, "or", ["fn-is", "eq-cla", "or-val", "or-min", "or-costr", "or-ret"], "Il prodotto più uno", r`$f(x,y)=xy+1$ su $\Z\times\Z$; $a\,\sigma\,b$ se $a=b$ o $f(a)<f(b)$.`, [
    ["i, ii", r`<b>Non iniettiva</b>: $f(1,2)=f(2,1)$. <b>Suriettiva</b>: $n=f(1,n-1)$.`],
    ["iii", r`La classe è formata dalle coppie con lo stesso prodotto $k$. Se $k\ne0$ sono il doppio dei divisori positivi di $|k|$. <b>Due elementi: $|xy|=1$</b>, cioè $x,y\in\{1,-1\}$. <b>Quattro: $|xy|$ primo</b>, cioè uno dei due è $\pm1$ e l'altro $\pm p$.`],
    ["iv", r`Prodotto $0$: <b>$\{(x,y)\mid x=0\lor y=0\}$</b>.`],
    ["v", r`$m+1=n+1$ se e solo se $m=n$. <b>$A=\{1\}\times\Z$</b>: $g(1,y)=y+1$ è biettiva, con inversa $n\mapsto(1,n-1)$.`],
    ["vi", r`<b>Né minimali né massimali</b>: $xy$ può essere piccolo o grande quanto si vuole.`],
    ["vii", r`<b>No</b>: $(1,2)$ e $(2,1)$.`],
    ["viii", r`Il diagramma ha strati di $1,2,3,1$ elementi, collegati completamente: servono prodotti $0,1,2,3$. <b>$X=\{(0,0),\ (1,1),(-1,-1),\ (1,2),(2,1),(-1,-2),\ (1,3)\}$.</b>`, r`(0,0) | (1,1) (-1,-1) | (1,2) (2,1) (-1,-2) | (1,3)`],
    ["ix", r`<b>No</b>: $(1,1)$ e $(-1,-1)$ hanno tre maggioranti minimali.`],
    ["x", r`<b>Sì, $a=(1,1)$</b> (o $(-1,-1)$): restano strati $1,1,3,1$. Togliere uno dei tre non basta.`]]);
  A("17-03-22", 4, "op", ["op-anelli", "ar-inv", "op-parti"], "Un campo travestito: a + b + 1", r`In $\Z_{23}$: $a\oplus b=a+b+\ba1$, $a\circ b=ab+a+b$.`, [
    ["i", r`Si pone $\varphi(a)=a+\ba1$: $\varphi(a\oplus b)=\varphi(a)+\varphi(b)$ e $\varphi(a\circ b)=\varphi(a)\varphi(b)$. Quindi $\varphi$ è un isomorfismo con $(\Z_{23},+,\cdot)$, e le proprietà sono le stesse. <b>Zero $-\ba1$, unità $\ba0$.</b>`],
    ["ii", r`<b>Tutti tranne lo zero $-\ba1$</b>: $23$ è primo. <b>È un campo.</b>`],
    ["iii", r`$\ba7(b+\ba1)=\ba1$: l'inverso di $7$ modulo $23$ è $10$ ($70=3\cdot23+1$). <b>$b=\ba9$.</b>`],
    ["iv", r`<b>Chiusa rispetto a $\circ$</b>: $(-\ba2)\circ(-\ba2)=\ba0$, e $\ba0$ è l'unità. <b>Non è un sottoanello</b>: $\ba0\oplus\ba0=\ba1\notin V$.`]]);

  // ==================== 12 maggio 2017 ====================
  A("17-05-12", 1, "ar", ["ar-eucl"], "Quoziente e resto, anche con i negativi", r`Divisione di $a$ per $b$; $32$ per $7$ e $-32$ per $-7$.`, [
    ["teorema", r`Per <b>$b\ne0$</b>: esistono e sono <b>unici</b> $q\in\Z$, $r\in\N$ con $a=bq+r$ e $0\le r<|b|$.`],
    ["i", r`$32=7\cdot4+4$: <b>quoziente $4$, resto $4$</b>.`],
    ["ii", r`$-32=(-7)\cdot5+3$: <b>quoziente $5$, resto $3$</b>. Con quoziente $4$ verrebbe resto $-4$, che non va bene.`]]);
  A("17-05-12", 2, "ar", ["ar-div", "in-app"], "L'esponente più grande nella fattorizzazione", r`$\alpha_n$ è il massimo $i$ per cui $p^i\mid n$ con $p$ primo; $B_n=\{p\in\mathbb P\mid p^{\alpha_n}\mid n\}$.`, [
    ["", r`$700=2^2\cdot5^2\cdot7$: l'esponente più grande è <b>$\alpha_{700}=2$</b>, e lo hanno i primi <b>$B_{700}=\{2,5\}$</b>.`]]);
  A("17-05-12", 3, "or", ["fn-is", "eq-cla", "ct-app", "or-min", "or-inf", "or-ret"], "Quintuple e insieme dei valori", r`$S=\{1,2,3,4,5\}$; $f(a_1,\dots,a_5)=\{a_1,\dots,a_5\}$; $\sigma$: ogni coordinata è $\le$.`, [
    ["i, ii", r`<b>Non iniettiva</b>: conta solo quali numeri compaiono, non l'ordine. <b>Suriettiva</b>: una parte non vuota ha al più $5$ elementi; si elencano, ripetendone uno se serve.`],
    ["iii", r`Una classe per ogni valore: <b>$2^5-1=31$</b>.`],
    ["iv", r`Quintuple con soli $1$ e $3$, tutti e due presenti: <b>$2^5-2=30$</b>.`],
    ["v", r`<b>Minimo $(1,1,1,1,1)$, massimo $(5,5,5,5,5)$</b>, unici minimale e massimale.`],
    ["vi", r`Si lavora coordinata per coordinata. <b>$\inf X=(1,1,4,2,3)$, $\sup X=(1,2,5,3,5)$</b>; i minoranti sono le quintuple $\sigma\inf X$, i maggioranti quelle con $b_2\ge2$, $b_3=5$, $b_4\ge3$, $b_5=5$.`],
    ["vii", r`La quintupla $m$ dei minimi è un minorante. Se $c$ è un minorante, $c_i\le a_i$ e $c_i\le b_i$ per ogni $i$, quindi $c_i\le\min\{a_i,b_i\}$, cioè $c\,\sigma\,m$.`],
    ["viii", r`<b>È un reticolo</b> (il sup si fa con i massimi). <b>Non booleano</b>: $(2,1,1,1,1)$ non ha complementi, perché $\min\{2,x\}=1$ obbliga $x=1$, e allora $\max\{2,x\}\ne5$.`]]);
  A("17-05-12", 4, "op", ["op-prop", "ar-inv", "op-parti", "ar-eq"], "a ∗ b = 3ab in ℤₘ", r`Per ogni $m$: $a*b=\ba3ab$ in $\Z_m$.`, [
    ["i", r`<b>Commutativa e associativa</b>: raggruppando in tutti e due i modi viene $\ba9abc$.`],
    ["ii", r`$3e\equiv_{16}1$ dà <b>neutro $\ba{11}$</b>. <b>Invertibili i dispari</b>: $\ba3ab=\ba{11}$ si risolve in $b$ quando $a$ è invertibile in $\Z_{16}$.`],
    ["iii", r`$15b\equiv_{16}11$, cioè $-b\equiv_{16}11$: <b>$b=\ba5$</b>, che è l'inverso di sé stesso.`],
    ["iv", r`<b>$S=\{\ba0,\ba{11}\}$</b>: lo zero assorbe tutto e $\ba{11}$ è il neutro.`],
    ["v", r`Serve $e$ con $3e\equiv_m1$: <b>gli $m$ non multipli di $3$</b>.`]]);

  // ==================== 21 giugno 2017 ====================
  A("17-06-21", 1, "eq", ["eq-par"], "Tre famiglie: quali sono partizioni?", r`$S=\{1,2,3,4\}$; $F_1=\{\{1\},\{2,3\},\{1,4\}\}$, $F_2=\{1,\{3,4\},\{2\}\}$, $F_3=\{\{1\},\{4\},\{2,3\}\}$.`, [
    ["", r`<b>$F_1$ no</b>: $1$ sta in due blocchi. <b>$F_2$ no</b>: il suo elemento $1$ non è una parte di $S$. <b>$F_3$ sì</b>, con relazione $\{(1,1),(4,4),(2,2),(3,3),(2,3),(3,2)\}$.`]]);
  A("17-06-21", 2, "op", ["op-prop", "ar-inv", "op-parti", "ar-eq"], "Scegliere m perché sia un monoide", r`In $A=\Z_6\times\Z_7$: $(a,b)*(c,d)=(mac,mbd)$, associativa e commutativa.`, [
    ["i", r`Il neutro $(u,v)$ deve avere $mu\equiv_61$ e $mv\equiv_71$: <b>$m$ coprimo con $6$ e con $7$</b>, cioè con $42$.`],
    ["ii", r`$m=5$. $5\cdot5\equiv_61$ e $5\cdot3\equiv_71$: <b>neutro $(\ba5,\hat3)$</b>. <b>Invertibili le $(a,b)$ con $a\in\{\ba1,\ba5\}$ e $b\ne\hat0$</b>, dodici elementi.`],
    ["iii", r`$5b^2\equiv_7b$ vale per $b=0$ e $b=3$: <b>per esempio $(\ba0,\hat3)$</b>. <b>Invertibile no</b>: da $x*x=x$, componendo con l'inverso di $x$, segue che $x$ è il neutro.`],
    ["iv", r`<b>$X=\{(\ba5,\hat3),(\ba0,\hat3)\}$</b>: il neutro e un idempotente.`]]);
  A("17-06-21", 4, "or", ["fn-is", "eq-cla", "ar-div", "or-val", "or-min", "or-inf", "or-ret", "or-costr"], "Somma dei primi che dividono n", r`$f(n)$ è la somma dei primi distinti che dividono $n>1$; $a\,\sigma\,b$ se $a=b$ o $f(a)<f(b)$.`, [
    ["i, ii", r`<b>Non iniettiva</b>: $f(2)=f(4)=2$. <b>Non suriettiva</b>: $4$ non è somma di primi distinti.`],
    ["iii", r`$f(9)=3$: <b>$[9]_\sim=\{3^i\mid i\ge1\}$</b>. $5$ si ottiene come $5$ o come $2+3$: <b>$[5]_\sim=\{5^i\mid i\ge1\}\cup\{2^i3^j\mid i,j\ge1\}$</b>.`],
    ["iv", r`<b>No</b>: $2$ e $4$.`],
    ["v", r`<b>Gli elementi di $[x]_\sim$ diversi da $x$.</b>`],
    ["vi", r`Il valore più piccolo è $2$: <b>minimali le potenze $2^i$ con $i\ge1$</b>, niente minimo. <b>Nessun massimale</b>: c'è sempre un primo più grande di $f(n)$.`],
    ["vii", r`$f(5)=f(6)=5$. <b>Minoranti: potenze di $2$ e di $3$</b>; quelle di $3$ sono massimali tra i minoranti e sono infinite: <b>niente inf</b>. <b>Maggioranti: gli $n$ con $f(n)>5$</b>; il valore più piccolo è $7$, e lo hanno $7$, $10$, $49$, …: <b>niente sup</b>.`],
    ["viii", r`<b>No</b>, per il punto (vii).`],
    ["ix", r`<b>$C=\{2,\ 5,25,125,6,12,18,\ 7\}$</b>: valori $2$, sei volte $5$, $7$: ogni elemento in mezzo ha più di un complemento. <b>$D=\{2,\ 3,9,\ 5,7,15,14,11\}$</b>: valori $2,3,3,5,7,8,9,11$: un quadrato con una catena sopra.`, r`2 | 5 25 125 6 12 18 | 7 :: L'insieme $C$. ;; 2 | 3 9 | 5 | 7 | 15 | 14 | 11 :: L'insieme $D$.`]]);

  // ==================== 10 luglio 2017 ====================
  A("17-07-10", 1, "or", ["or-dis"], "Reticolo complementato", r`Definizione.`, [
    ["", r`Un reticolo $L$ è complementato se ha minimo $0$ e massimo $1$ e <b>per ogni $a\in L$ esiste $b\in L$ con $a\land b=0$ e $a\lor b=1$</b>.`]]);
  A("17-07-10", 2, "ar", ["ar-classi", "ar-div"], "Per quali m vale l'uguaglianza tra classi", r`Quattro uguaglianze in $\Z_m$.`, [
    ["i", r`$3+5\equiv_m17$, cioè $m\mid9$: <b>$m\in\{\pm1,\pm3,\pm9\}$</b>.`],
    ["ii", r`$15\equiv_m-2$, cioè $m\mid17$: <b>$m\in\{\pm1,\pm17\}$</b>.`],
    ["iii, iv", r`Sono la stessa condizione: $15\equiv_m1$, cioè $m\mid14$: <b>$m\in\{\pm1,\pm2,\pm7,\pm14\}$</b>.`]]);
  A("17-07-10", 3, "op", ["op-insiemi", "op-bool", "op-prop", "op-parti"], "Differenza simmetrica con un insieme in più", r`In $\pw(S)$, con $A$ fissato: $X*Y=X\triangle Y\triangle A$.`, [
    ["i, ii", r`Neutro <b>$\varnothing$</b>; il simmetrico di $X$ è <b>$X$</b>, perché $X\triangle X=\varnothing$.`],
    ["iii", r`Rispetto a $\triangle$ <b>tutti</b>, come in ogni gruppo. Rispetto a $\cup$ <b>solo $\varnothing$</b>: se $X\ne\varnothing$, $X\cup X=X\cup\varnothing$ ma $X\ne\varnothing$.`],
    ["iv", r`<b>Associativa e commutativa</b>: viene sempre $X\triangle Y\triangle Z\triangle A\triangle A=X\triangle Y\triangle Z$.`],
    ["v", r`<b>Neutro $A$</b>: $X\triangle A\triangle A=X$. <b>Tutti simmetrizzabili</b>, ognuno con sé stesso: $X\triangle X\triangle A=A$.`],
    ["vi", r`<b>Sì</b>: se $a$ sta in $X$, in $Y$ e in $A$, sta in tre insiemi su tre, un numero dispari, quindi sta in $X*Y$.`]]);
  A("17-07-10", 4, "or", ["fn-is", "eq-cla", "or-val", "or-min", "or-inf", "or-ret", "or-hasse", "or-costr"], "a + b², prima su ℤ poi su ℕ", r`$f(a,b)=a+b^2$ su $\Z\times\Z$; in $\N\times\N$, $x\,\sigma\,y$ se $x=y$ o $f(x)<f(y)$.`, [
    ["i, ii", r`<b>Non iniettiva</b>: $f(0,1)=f(0,-1)$. <b>Suriettiva</b>: $f(n,0)=n$.`],
    ["iii", r`<b>$\{(-b^2,b)\mid b\in\Z\}$.</b>`],
    ["iv", r`$a+b^2=1$ ha, per ogni $b$, l'unica soluzione <b>$a=1-b^2$</b>.`],
    ["v", r`<b>Minimo $(0,0)$</b>, l'unica coppia di naturali con valore $0$. <b>Nessun massimale.</b>`],
    ["vi", r`Hanno valore $1$. Minorante solo $(0,0)$: <b>$\inf X=(0,0)$</b>. Maggioranti: le coppie con valore $\ge2$; $(2,0)$ e $(1,1)$ sono tutte e due minimali: <b>niente sup</b>.`],
    ["vii", r`<b>No</b>, per il punto (vi).`],
    ["viii", r`Valori $0,1,1,9,9,14$: strati $1,2,2,1$ collegati completamente. <b>Non è un reticolo</b>: $(0,1)$ e $(1,0)$ hanno due maggioranti minimali.`, r`(0,0) | (0,1) (1,0) | (0,3) (5,2) | (5,3)`],
    ["ix", r`Strati $1,1,2,1,2,1$. <b>$W=\{(0,0),\ (1,0),\ (2,0),(1,1),\ (3,0),\ (4,0),(0,2),\ (5,0)\}$</b>, valori da $0$ a $5$. <b>È un reticolo, non isomorfo a $\pw(S)$</b>: sopra il minimo c'è un solo elemento, in $\pw(S)$ con $|S|=3$ ce ne sono tre.`, r`(0,0) | (1,0) | (2,0) (1,1) | (3,0) | (4,0) (0,2) | (5,0)`]]);

  // ==================== 5 settembre 2017 ====================
  A("17-09-05", 1, "ct", ["ct-parti", "ct-app"], "Sottoinsiemi e applicazioni iniettive", r`$|A|=n$, $k\le n$; poi $|A|=10$.`, [
    ["formula", r`I sottoinsiemi con $k$ elementi sono <b>$\binom nk$</b>. ($\frac{n!}{(n-k)!}$ conta le applicazioni iniettive da $k$ elementi ad $A$: lì conta l'ordine.)`],
    ["i, ii", r`<b>$\binom{10}3=120$ e $\binom{10}7=120$</b>: scegliere $3$ elementi o i $7$ che restano è lo stesso.`],
    ["iii", r`<b>$10\cdot9\cdot8=720$.</b>`]]);
  A("17-09-05", 2, "ar", ["ar-eq"], "Due equazioni modulo 62", r`$18x\equiv_{62}13$ e $18x\equiv_{62}14$.`, [
    ["A", r`<b>Nessuna soluzione</b>: $\mcd(18,62)=2\nmid13$.`],
    ["B", r`<b>$[18]_{31}$.</b> $9x\equiv_{31}7$; $9\cdot7=63\equiv_{31}1$, quindi $x\equiv_{31}49\equiv_{31}18$.`]]);
  A("17-09-05", 3, "eq", ["eq-cla", "eq-par", "fn-is"], "Ricostruire l'equivalenza dagli indizi", r`In $S=\{0,\dots,5\}$: $\{2,3\}\subseteq[0]_\sim$, $1\sim4$, $|S/{\sim}|=3$.`, [
    ["i", r`Due classi contengono $\{0,2,3\}$ e $\{1,4\}$; per averne tre, $5$ deve stare da solo. <b>$S/{\sim}=\{\{0,2,3\},\{1,4\},\{5\}\}$.</b>`],
    ["ii", r`<b>Né iniettiva</b> ($f(0)=f(2)$) <b>né suriettiva</b>: i valori sono solo le tre classi.`],
    ["iii", r`<b>Vero</b>: $f(a)=f(b)$ vuol dire $[a]_\sim=[b]_\sim$, cioè $a\sim b$. Ogni equivalenza è il nucleo della sua proiezione.`]]);
  A("17-09-05", 4, "or", ["or-min", "or-inf", "or-sotto", "or-hasse", "or-ret", "or-dis"], "Minore o uguale e divide, insieme", r`In $\N\times\N$: $(a,b)\,\sigma\,(c,d)\sse a\le c\land b\mid d$.`, [
    ["i", r`<b>Minimo $(0,1)$</b>: $0$ è il minimo per $\le$, $1$ per la divisibilità. <b>Nessun massimale</b>: la prima coordinata può sempre crescere.`],
    ["ii", r`Minoranti: $a\le2$ e $b\mid\mcd(14,21)=7$, cioè <b>$\{0,1,2\}\times\{1,7\}$</b>. Maggioranti: <b>$c\ge5$ e $42\mid d$</b>. <b>$\inf X=(2,7)$, $\sup X=(5,42)$.</b>`],
    ["iii", r`<b>$B=\{(0,1),(0,2),(0,3),(0,6)\}$</b>, i divisori di $6$. <b>$C=\{(0,1),(1,1),(2,1),(3,1)\}$.</b>`],
    ["iv", r`<b>Coperture</b>: $(1,1)$–$(1,2)$, $(1,1)$–$(1,3)$, $(1,1)$–$(1,5)$, $(1,2)$–$(1,60)$, $(1,3)$–$(1,60)$, $(1,5)$–$(1,60)$, $(1,5)$–$(2,5)$, $(1,60)$–$(2,0)$, $(2,5)$–$(2,0)$. <b>Reticolo né distributivo né complementato</b>: $(1,1),(1,2),(1,3),(1,5),(1,60)$ è un trirettangolo; $(1,60)$ non ha complementi.`],
    ["v", r`<b>No.</b> In un booleano con $8$ elementi, uno diverso dal massimo ne ha sotto al più $3$; $(1,60)$ ne ha già $4$ e non è il massimo.`]]);

  // ==================== 16 ottobre 2017 ====================
  A("17-10-16", 2, "or", ["or-min", "or-inf", "or-ret", "or-dis"], "Sette affermazioni sugli ordini", r`Vero o falso, con il perché.`, [
    ["i", r`<b>Falso</b>: con $\ge$ in $\N$, sopra $0$ non c'è nessun altro elemento.`],
    ["ii", r`<b>Falso</b>: si prende $(\Z,\le)$ e si aggiunge un elemento $*$ non confrontabile con nessuno. $*$ è l'unico minimale ma non il minimo. (Per $S$ finito sarebbe vero.)`],
    ["iii", r`<b>Vero</b>: se $x$ è minimale, da $a\le x$ segue $x=a$.`],
    ["iv", r`<b>Vero</b>: $\inf S$ è un elemento di $S$ minore o uguale a tutti.`],
    ["v", r`<b>Falso</b>: $(\Z,\le)$.`],
    ["vi", r`<b>Falso</b>: $(\pw(\{1,2\}),\subseteq)$.`],
    ["vii", r`<b>Falso</b>: per ogni $x$ <b>esiste</b> un $y$ così, non lo sono tutti. Con $x=y=\min S$ si ha $x\lor y=\min S$.`]]);
  A("17-10-16", 3, "or", ["or-hasse", "or-ret"], "Quali figure sono diagrammi di Hasse?", r`Cinque figure: tre punti in fila orizzontale; un triangolo con la base orizzontale; una V; un rombo; un triangolo con un lato verticale. (L'ultima domanda, sui grafi, non è nel programma da 6 CFU.)`, [
    ["1, 2", r`<b>No</b>: hanno un tratto orizzontale. In un diagramma di Hasse un tratto va sempre da un elemento a uno più in alto.`],
    ["3", r`<b>Sì</b>, un minimo con due elementi sopra. <b>Non è un reticolo</b>: i due massimali non hanno sup.`],
    ["4", r`<b>Sì, ed è un reticolo</b>: è il quadrato, come $\pw(\{1,2\})$.`],
    ["5", r`<b>No</b>: dal punto in basso si arriva a quello in alto passando per il terzo, quindi il tratto verticale non è una copertura e non va disegnato.`]]);
  A("17-10-16", 4, "ar", ["ar-inv", "fn-is"], "Moltiplicare per 3 e per 15 in ℤ₂₅", r`$\varphi(a)=\ba3a$, $\psi(a)=\ba{15}a$.`, [
    ["i", r`$3\cdot17=51\equiv_{25}1$: $\ba3$ è invertibile, quindi <b>$\varphi$ è biettiva, con inversa $a\mapsto\ba{17}a$</b>.`],
    ["ii", r`Se $\ba{15}a$ fosse invertibile lo sarebbe anche $\ba{15}$, ma $\mcd(15,25)=5$.`]]);
  A("17-10-16", 5, "op", ["op-prop", "op-insiemi", "op-parti"], "Unione, intersezione e differenza simmetrica insieme", r`In $\pw(A)^3$: $(X,Y,Z)*(X',Y',Z')=(X\cup X',Y\cap Y',Z\triangle Z')$.`, [
    ["i", r`Le tre operazioni sono associative, quindi lo è $*$. <b>Neutro $(\varnothing,A,\varnothing)$</b>: un neutro per ogni coordinata.`],
    ["ii", r`$X\cup X'=\varnothing$ obbliga $X=\varnothing$; $Y\cap Y'=A$ obbliga $Y=A$; per $\triangle$ sono tutti invertibili. <b>Le terne $(\varnothing,A,Z)$ con $Z\subseteq A$.</b>`],
    ["iii", r`$(X,X,Z)*(X,X,Z')=(X,X,Z\triangle Z')$: <b>chiusa</b>. Le prime due coordinate non cambiano mai, quindi $T_X$ si comporta come $(\pw(A),\triangle)$: neutro $(X,X,\varnothing)$, ogni elemento inverso di sé stesso. <b>È un gruppo.</b>`]]);

  // ==================== 13 novembre 2017 ====================
  A("17-11-13", 1, "eq", ["eq-cla", "eq-par", "ar-classi"], "Vero o falso sulle classi di equivalenza", r`$[a]_\sim=\{b\in A\mid a\sim b\}$. Quattro affermazioni e tre esempi.`, [
    ["i", r`<b>Vero</b>: se $c$ sta in tutte e due, $a\sim c$ e $c\sim b$, quindi $a\sim b$.`],
    ["ii", r`<b>Vero</b>: per la transitività chi è in relazione con uno lo è con l'altro.`],
    ["iii", r`<b>Vero</b>: le classi sono al più tante quanti gli elementi di $A$.`],
    ["iv", r`<b>Falso</b>: in $\N$ la relazione in cui tutti sono equivalenti ha una sola classe.`],
    ["v", r`Tante quante le partizioni: un blocco ($1$), due ($3$), tre ($1$): <b>$5$</b>.`],
    ["vi", r`<b>Sì</b>: è una partizione di $T$, ogni numero da $0$ a $9$ sta in un solo blocco.`],
    ["vii", r`$(2y)^2=4y^2\equiv_3y^2$: conta il quadrato modulo $3$, che è $0$ per i multipli di $3$ e $1$ per gli altri. <b>$X/\alpha=\{\{0,3\},\{1,2,4,5\}\}$, due elementi.</b>`]]);
  A("17-11-13", 2, "fn", ["fn-is", "eq-cla", "ar-div"], "a(a + 2b) su ℚ e su ℤ", r`$f(a,b)=a(a+2b)$ da $\Q\times\Q$ in $\Q$.`, [
    ["i", r`<b>Suriettiva</b>: $q=f(1,\frac{q-1}2)$. <b>Non iniettiva</b>: $f(0,b)=0$ per ogni $b$.`],
    ["ii", r`<b>$\{(a,b)\mid a=0\lor a=-2b\}$.</b>`],
    ["iii", r`Un prodotto di due interi è $-1$ solo se sono $1$ e $-1$: $a=1$, $1+2b=-1$; oppure $a=-1$, $-1+2b=1$. <b>$(1,-1)$ e $(-1,1)$.</b>`],
    ["iv", r`I divisori di $p$ sono $\pm1,\pm p$, e ognuno dà un $b$ intero perché $p$ è dispari. <b>$(1,\frac{p-1}2)$, $(-1,\frac{1-p}2)$, $(p,\frac{1-p}2)$, $(-p,\frac{p-1}2)$.</b>`]]);
  A("17-11-13", 3, "or", ["ar-classi", "or-val", "or-min", "or-inf", "or-ret", "or-costr"], "Ordinare gli interi per resto modulo 5", r`In $\Z$: $a\,\sigma\,b$ se $a=b$ o $\mathrm{rest}(a,5)<\mathrm{rest}(b,5)$.`, [
    ["i", r`<b>Minimali $[0]_5$, massimali $[4]_5$</b>; sono infiniti, quindi né minimo né massimo.`],
    ["ii", r`$X$: $6$ e $-4$ hanno resto $1$. Minoranti <b>$[0]_5$</b>, maggioranti <b>$[2]_5\cup[3]_5\cup[4]_5$</b>; <b>né inf né sup</b>. $Y$: $6$ ha resto $1$, $2$ ha resto $2$, quindi $6\,\sigma\,2$: <b>$\inf Y=6$, $\sup Y=2$</b>, minoranti $[0]_5\cup\{6\}$, maggioranti $\{2\}\cup[3]_5\cup[4]_5$.`],
    ["iii", r`<b>No</b>: $\{6,-4\}$ non ha sup.`],
    ["iv", r`I resti danno strati $\{0\},\{1,6\},\{2\},\{3,13,23\},\{4\}$: <b>è un reticolo</b>, perché due strati vicini non hanno mai tutti e due più di un elemento. Resta un reticolo se <b>$a\in S$ oppure $a$ ha resto $1$ o $3$</b>; con un altro elemento di resto $0$, $2$ o $4$ si rompe.`, r`0 | 1 6 | 2 | 3 13 23 | 4`]]);
  A("17-11-13", 4, "op", ["op-anelli", "ar-inv", "ar-eq", "op-parti"], "Matrici triangolari su ℤ₁₀", r`$T$: le matrici $\bigl(\begin{smallmatrix}a&b\\0&c\end{smallmatrix}\bigr)$ con $a,b,c\in\Z_{10}$.`, [
    ["i", r`<b>Chiusa</b>: somma e prodotto lasciano lo zero in basso a sinistra; contiene gli opposti e l'unità, quindi è un anello unitario. <b>Non commutativo</b>: $\bigl(\begin{smallmatrix}1&0\\0&0\end{smallmatrix}\bigr)\bigl(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\bigr)=\bigl(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\bigr)$, nell'altro ordine viene la matrice nulla.`],
    ["ii", r`Sulla diagonale il prodotto dà $aa'$ e $cc'$: <b>$a$ e $c$ invertibili in $\Z_{10}$, $b$ qualunque</b>: $4\cdot10\cdot4=160$.`],
    ["iii", r`$3a'\equiv_{10}1$ dà $a'=7$, $7c'\equiv_{10}1$ dà $c'=3$; poi $3b'+c'\equiv_{10}0$, cioè $3b'\equiv_{10}7$, $b'=9$. <b>$\bigl(\begin{smallmatrix}\ba7&\ba9\\\ba0&\ba3\end{smallmatrix}\bigr)$.</b>`]]);

  // ==================== 12 dicembre 2017 ====================
  A("17-12-12", 1, "op", ["op-anelli", "op-parti"], "Lo stesso campo travestito, su ℚ", r`In $\Q$: $a\oplus b=a+b+1$, $a*b=ab+a+b$, commutative e associative.`, [
    ["i", r`<b>Zero $-1$</b>, opposto di $a$: $-2-a$. <b>Unità $0$.</b> Distributività: $a*(b\oplus c)$ e $(a*b)\oplus(a*c)$ valgono tutti e due $ab+ac+2a+b+c+1$. <b>È un campo</b>: per $a\ne-1$ l'inverso è $-\frac a{a+1}$.`],
    ["ii", r`Rispetto a $\oplus$ <b>no</b>: $0\oplus0=1$. Rispetto a $*$ <b>sì</b>: se $a$ e $b$ sono multipli di $3$ lo è $ab+a+b$.`]]);
  A("17-12-12", 2, "ct", ["ct-app", "eq-cla"], "Contare applicazioni tra 3 e 5 elementi", r`$|S|=3$, $|T|=5$; $R_f$ è il nucleo di equivalenza di $f\colon S\to T$.`, [
    ["i", r`Iniettive da $S$ a $T$: <b>$5\cdot4\cdot3=60$</b>.`],
    ["ii, iii", r`Iniettive da $T$ a $S$: <b>$0$</b>. Suriettive da $S$ a $T$: <b>$0$</b>. In tutti e due i casi non ci sono abbastanza elementi.`],
    ["iv, v", r`Tutte: <b>$5^3=125$</b>. Costanti: <b>$5$</b>.`],
    ["vi", r`$f$ iniettiva: <b>$R_f$ è l'uguaglianza</b>, $S/R_f=\{\{x\}\mid x\in S\}$, tre classi.`],
    ["vii", r`$f$ costante: <b>$R_f$ mette in relazione tutti</b>, $S/R_f=\{S\}$.`]]);
  A("17-12-12", 3, "ar", ["ar-eq"], "20a = 4 e 20b = 5 in ℤ₅₄", r`Due equazioni in $\Z_{54}$.`, [
    ["a", r`<b>Sì, per esempio $\ba{11}$</b> (e $\ba{38}$). $\mcd(20,54)=2$ divide $4$: $10a\equiv_{27}2$, cioè $5a\equiv_{27}1$, e $5\cdot11=55\equiv_{27}1$.`],
    ["b", r`<b>No</b>: $2\nmid5$.`]]);
  A("17-12-12", 4, "or", ["or-ver", "or-min", "or-inf", "or-ret", "ar-div"], "Prima il primo più grande, poi il numero", r`Per $n>1$, $p_n$ è il massimo primo che divide $n$; $a\,\sigma\,b$ se $p_a<p_b$, oppure $p_a=p_b$ e $a\le b$.`, [
    ["i", r`<b>Sì</b>: si confronta prima $p$ e, a parità, il numero, come nel dizionario. Riflessiva; antisimmetrica, perché $a\,\sigma\,b$ e $b\,\sigma\,a$ danno $p_a=p_b$ e poi $a=b$; transitiva.`],
    ["ii", r`<b>Minimo $2$</b>, unico minimale. <b>Nessun massimale</b>: $a\,\sigma\,2a$ sempre.`],
    ["iii", r`<b>Totalmente ordinato</b>, quindi <b>reticolo</b>.`],
    ["iv", r`Gli elementi di $B$ hanno $p=3$. <b>Minoranti: $3$ e le potenze $2^i$ con $i\ge1$; $\inf B=3$.</b> Un maggiorante con $p=3$ dovrebbe superare tutte le potenze di $3$: <b>i maggioranti sono i numeri con $p\ge5$, e $\sup B=5$</b>.`]]);
})();
