/* Archivio spiegato: prove del 2016. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 22 gennaio 2016 ====================
  A("16-01-22", 1, "ar", ["ar-eq"], "Teoria delle equazioni congruenziali", r`$ax\equiv_mb$ con $a,b,m\in\Z$, $m\ne0$.`, [
    ["i", r`$u$ è <b>soluzione</b> se $m$ divide $au-b$.`],
    ["ii", r`Ha soluzioni <b>se e solo se $\mcd(a,m)$ divide $b$</b>.`],
    ["iii", r`Se $d=\mcd(a,m)$, l'insieme delle soluzioni è <b>$[u]_{m/d}=\{u+k\frac md\mid k\in\Z\}$</b>. Attenzione al modulo: è $m/d$, non $m$.`]]);
  A("16-01-22", 2, "or", ["or-val", "or-min", "or-ret", "or-hasse", "or-costr"], "Ordinare per somma delle cifre", r`$S=\{1,\dots,100001\}$, $C(n)$ somma delle cifre; $a\,\sigma\,b$ se $a=b$ o $C(a)<C(b)$.`, [
    ["i", r`Somma $1$: <b>minimali $1,10,100,1000,10000,100000$</b>, niente minimo. La somma più grande è $45$, solo per $99999$: <b>massimo $99999$</b>.`],
    ["ii", r`<b>No</b>: $1$ e $10$.`],
    ["iii", r`<b>No</b>: due minimali non hanno minoranti comuni.`],
    ["iv", r`Somme: $2$ per $101,2000$; $3$ per $21$; $5$ per $5,32,11111$; $8$ per $44$; $15$ per $771,906$. Si disegna uno strato per ogni somma, collegando tutto lo strato con tutto il successivo. <b>Non è un reticolo</b>: due minimali e due massimali.`, r`101 2000 | 21 | 5 32 11111 | 44 | 771 906`],
    ["v", r`<b>$K=\{101,21,5,32,44\}$</b>: strati $1,1,2,1$, cioè un quadrato con un punto sotto.`, r`101 | 21 | 5 32 | 44`]]);
  A("16-01-22", 4, "op", ["op-prop", "ar-inv", "op-parti"], "Terne che si moltiplicano come matrici triangolari", r`In $\Z_{10}^3$: $(a_1,b_1,c_1)*(a_2,b_2,c_2)=(a_1a_2,a_1b_2+b_1c_2,c_1c_2)$.`, [
    ["i", r`<b>Associativa</b>: in tutti e due i modi viene $(a_1a_2a_3,\ a_1a_2b_3+a_1b_2c_3+b_1c_2c_3,\ c_1c_2c_3)$. <b>Non commutativa</b>: $(\ba1,\ba0,\ba0)*(\ba0,\ba1,\ba0)=(\ba0,\ba1,\ba0)$, nell'altro ordine viene $(\ba0,\ba0,\ba0)$.`],
    ["ii", r`<b>$(\ba1,\ba0,\ba1)$.</b>`],
    ["iii", r`<b>Le $(a,b,c)$ con $a$ e $c$ invertibili in $\Z_{10}$</b>; l'inversa è $(a^{-1},-a^{-1}bc^{-1},c^{-1})$.`],
    ["iv", r`$\ba3^{-1}=\ba7$ e $-7\cdot5\cdot7=-245\equiv_{10}5$: <b>$(\ba7,\ba5,\ba7)$</b>.`],
    ["v", r`$u-v$ è multiplo di $10$, quindi pari: $u$ e $v$ sono tutti e due pari o tutti e due dispari.`],
    ["vi", r`<b>$A$ non è chiusa</b>: $(\ba1,\ba1,\ba1)*(\ba1,\ba1,\ba1)=(\ba1,\ba2,\ba1)$. <b>$B$ sì</b>: se $b_1$ e $b_2$ sono pari lo è $a_1b_2+b_1c_2$.`]]);

  // ==================== 18 febbraio 2016 ====================
  A("16-02-18", 1, "eq", ["eq-par"], "Partizioni ed equivalenze; un blocco da 999", r`Definizioni e teorema; poi $|A|=1000$.`, [
    ["definizioni", r`<b>Partizione</b> di $A$: insieme di parti non vuote di $A$, a due a due disgiunte, con unione $A$. <b>Equivalenza</b>: relazione riflessiva, simmetrica e transitiva. <b>Teorema</b>: $\sim\ \mapsto A/{\sim}$ è biettiva tra le equivalenze in $A$ e le partizioni di $A$.`],
    ["", r`Se $|X|=999$, $Y$ ha un solo elemento, e sceglierlo decide tutto: <b>$1000$</b>.`]]);
  A("16-02-18", 2, "or", ["fn-is", "fn-im", "ar-div", "or-val", "or-min", "or-inf", "or-ret", "or-costr"], "ab + 1 sugli interi positivi", r`$\varphi(a,b)=ab+1$ su $\N^*\times\N^*$; $x\,\Sigma\,y$ se $x=y$ o $\varphi(x)<\varphi(y)$.`, [
    ["i", r`<b>Né iniettiva</b> ($\varphi(1,2)=\varphi(2,1)$) <b>né suriettiva</b> ($ab+1\ge2$).`],
    ["ii", r`$ab=6$: <b>$\ant{\varphi}(\{7\})=\{(1,6),(2,3),(3,2),(6,1)\}$</b>. In generale le coppie con $ab=k$ sono tante quanti i divisori di $k$: <b>$4$</b> per $pq$, <b>$3$</b> per $p^2$.`],
    ["iii", r`$x-1$ deve avere esattamente due divisori: <b>$x-1$ primo</b>.`],
    ["iv", r`<b>Sì, $x=2$</b>: solo $(1,1)$.`],
    ["v", r`<b>No</b>: $(1,2)$ e $(2,1)$.`],
    ["vi", r`<b>Minimo $(1,1)$</b>; <b>nessun massimale</b>.`],
    ["vii", r`Minorante solo $(1,1)$: <b>$\inf X=(1,1)$</b>. Maggioranti: le coppie con $ab\ge3$; $(1,3)$ e $(3,1)$ sono tutte e due minimali: <b>niente sup</b>.`],
    ["viii", r`<b>No</b>, per il punto (vii).`],
    ["ix", r`<b>$Y=\{(1,1),\ (1,6),(2,3),(3,2),\ (1,7)\}$</b>: tre coppie con lo stesso valore. <b>$Z$ non esiste</b>: qui non confrontabili vuol dire stesso valore, e questa proprietà è transitiva. In $\pw(\{1,2,3\})$ no: $\{1\}$ non è confrontabile con $\{2\}$, né $\{2\}$ con $\{1,3\}$, ma $\{1\}\subset\{1,3\}$.`, r`(1,1) | (1,6) (2,3) (3,2) | (1,7) :: L'insieme $Y$.`]]);
  A("16-02-18", 3, "op", ["op-prop", "ar-eq", "op-parti", "ar-inv"], "Il neutro appare solo dentro una parte", r`In $\Z_{50}$: $a*b=\ba4ab$; $P=\{\overline{2k}\mid k\in\Z\}$.`, [
    ["i", r`<b>Commutativa e associativa</b>: viene sempre $\ba{16}abc$.`],
    ["ii", r`<b>No</b>: servirebbe $4e\equiv_{50}1$, e $\mcd(4,50)=2$.`],
    ["iii", r`$\overline{2k}*\overline{2h}=\overline{2\cdot8kh}\in P$: <b>chiusa</b>.`],
    ["iv", r`<b>Sì, $k=19$</b>: $8k\equiv_{50}2$, cioè $4k\equiv_{25}1$, $k\equiv_{25}19$.`],
    ["v", r`<b>Neutro $\ba{44}$</b>: è l'altra soluzione trovata sopra, ed è pari; $4\cdot44=176\equiv_{25}1$, quindi $\ba{44}*\overline{2k}=\overline{2k}$ per ogni $k$. (a) $8y\equiv_{50}44$, $4y\equiv_{25}22$, $y\equiv_{25}18$: <b>l'inverso di $\ba2$ è $\ba{18}$</b>. (b) $16kh\equiv_{50}44$ equivale a $8kh\equiv_{25}22$: ha soluzioni in $h$ se e solo se $\mcd(8k,25)$ divide $22$, cioè $5\nmid k$.`],
    ["vi", r`<b>$Q=\{\overline{2k}\mid5\nmid k\}$</b>, gli invertibili di $(P,*)$; va bene anche $\{\ba{44}\}$.`]]);

  // ==================== 10 marzo 2016 ====================
  A("16-03-10", 2, "or", ["ct-app", "or-ver", "or-min", "or-inf", "or-ret", "or-dis"], "Ordinare le applicazioni valore per valore", r`$X$: applicazioni di $S=\{1,2,3\}$ in sé; $f\,\sigma\,g$ se $f(i)\le g(i)$ per ogni $i$.`, [
    ["i, ii", r`<b>$|X|=3^3=27$</b>; <b>iniettive $3!=6$</b>, e le <b>suriettive</b> sono le stesse, perché $S$ è finito.`],
    ["iii", r`<b>$h(1)=2$, $h(2)=2$, $h(3)=3$</b>: $h(i)\ge i$ e non è costante.`],
    ["iv", r`<b>Sì</b>: le tre proprietà si leggono valore per valore da quelle di $\le$.`],
    ["v", r`<b>No</b>: $\mathrm{id}_S$ e la costante $2$: $1<2$ ma $3>2$.`],
    ["vi", r`<b>Minimo la costante $1$, massimo la costante $3$.</b>`],
    ["vii", r`<b>(a) Sì</b>: il minimo di due numeri è $\le$ di tutti e due. <b>(b) Sì</b>: se $k$ è un minorante, $k(i)\le f(i)$ e $k(i)\le g(i)$, quindi $k(i)\le\min\{f(i),g(i)\}$.`],
    ["viii", r`<b>Sì</b>: $\ell_{f,g}$ è l'inf, e con $\max$ si ottiene il sup.`],
    ["ix", r`<b>No</b>: $27$ non è una potenza di $2$.`]]);
  A("16-03-10", 3, "op", ["op-insiemi", "op-prop", "ar-inv", "ar-eq"], "Moltiplicare insiemi di classi", r`In $\pw(\Z_{24})$: $A*B=\{ab\mid a\in A\land b\in B\}$.`, [
    ["i", r`<b>Commutativa e associativa</b>, perché lo è il prodotto in $\Z_{24}$: $(A*B)*C$ è formato da tutti i prodotti $abc$.`],
    ["ii", r`<b>$\{\ba1\}$.</b>`],
    ["iii", r`<b>I singleton $\{a\}$ con $a$ invertibile in $\Z_{24}$</b>, con inverso $\{a^{-1}\}$. Se $A*B=\{\ba1\}$, ogni $a\in A$ è l'inverso di ogni $b\in B$, quindi $A$ e $B$ hanno un solo elemento.`],
    ["iv", r`<b>No</b>: $\{\ba4\}*\{\ba6\}=\{\ba0\}$.`],
    ["v", r`$7x\equiv_{24}7$ dà $x=1$, $7x\equiv_{24}1$ dà $x=7$ ($49=2\cdot24+1$): <b>solo $A=\{\ba1,\ba7\}$</b>.`],
    ["vi", r`<b>No</b>: $\{\ba7,\ba1\}*\{\ba1\}$ e $\{\ba7,\ba1\}*\{\ba1,\ba7\}$ sono tutti e due $\{\ba1,\ba7\}$.`]]);

  // ==================== 13 maggio 2016 ====================
  A("16-05-13", 1, "eq", ["eq-par", "op-anelli"], "Tre esempi da costruire", r`Equivalenze con $k$ classi, partizioni di $\{1,2,3\}$, un anello con $8$ elementi.`, [
    ["i", r`<b>La congruenza modulo $k$</b>: le classi sono $[0]_k,\dots,[k-1]_k$.`],
    ["ii", r`<b>Cinque</b>: $\{\{1,2,3\}\}$, $\{\{1\},\{2,3\}\}$, $\{\{2\},\{1,3\}\}$, $\{\{3\},\{1,2\}\}$, $\{\{1\},\{2\},\{3\}\}$.`],
    ["iii", r`<b>$(\pw(\{1,2,3\}),\triangle,\cap)$</b>: ogni $X$ diverso da $\varnothing$ e da $\{1,2,3\}$ è un divisore dello zero, perché $X\cap X'=\varnothing$ con $X'$ complemento di $X$. Sono $8-2=6$. ($\Z_8$ ne ha solo $3$.)`]]);
  A("16-05-13", 2, "or", ["fn-is", "eq-cla", "or-val", "or-inf", "or-costr"], "Ordinare le coppie per somma", r`$f(a,b)=a+b$ su $\N\times\N$; $(a,b)\,\Sigma\,(c,d)$ se sono uguali o $a+b<c+d$.`, [
    ["i", r`<b>Non iniettiva</b>: $f(0,1)=f(1,0)$. <b>Suriettiva</b>: $f(n,0)=n$.`],
    ["ii", r`<b>$[(1,4)]=\{(0,5),(1,4),(2,3),(3,2),(4,1),(5,0)\}$.</b> In generale le coppie $(i,n-i)$ con $0\le i\le n$: <b>$n+1$ elementi</b>.`],
    ["iii", r`<b>No.</b> $(a,b)$ è confrontabile con sé stessa e con <b>tutte le coppie di somma diversa</b>.`],
    ["iv", r`$(1,3)$ e $(5,2)$ hanno somme $4$ e $7$: <b>inf $(1,3)$, sup $(5,2)$</b>; minoranti $(1,3)$ e le coppie di somma $<4$, maggioranti $(5,2)$ e quelle di somma $>7$. $(1,3)$ e $(2,2)$ hanno la stessa somma $4$: minoranti le coppie di somma $\le3$, maggioranti quelle di somma $\ge5$, <b>né inf né sup</b>.`],
    ["v", r`Se sono confrontabili, il sup è la più grande. Se no hanno la stessa somma $n$, e tra i maggioranti le $n+2$ coppie di somma $n+1$ sono tutte minimali: nessuna è il minimo.`],
    ["vi", r`Un minimo, quattro elementi affiancati, un massimo: <b>$X=\{(0,0),\ (0,3),(1,2),(2,1),(3,0),\ (4,0)\}$</b>.`, r`(0,0) | (0,3) (1,2) (2,1) (3,0) | (4,0)`]]);
  A("16-05-13", 3, "op", ["op-anelli", "op-parti"], "Un campo di matrici con elementi uguali", r`$F$: le matrici $M_a=\bigl(\begin{smallmatrix}a&a\\a&a\end{smallmatrix}\bigr)$ con $a\in\R$.`, [
    ["", r`$M_a+M_b=M_{a+b}$ e $M_aM_b=M_{2ab}$: <b>chiusa</b>, e da qui si vede anche che il prodotto è commutativo. Zero $M_0$, opposto $M_{-a}$. <b>Unità $M_{1/2}$</b>, perché $2a\cdot\frac12=a$ (non è la matrice identica, che non sta in $F$). <b>Inversa di $M_a$, con $a\ne0$: $M_{1/(4a)}$</b>, perché $2a\cdot\frac1{4a}=\frac12$. È un campo.`]]);

  // ==================== 20 giugno 2016 ====================
  A("16-06-20", 1, "ar", ["ar-div", "in-app"], "Leggere una fattorizzazione", r`$\alpha_x$: somma degli esponenti; $\beta_x$: prodotto dei primi distinti; $p_x$: il primo più piccolo. $X=\{15,54,100\}$.`, [
    ["", r`$15=3\cdot5$, $54=2\cdot3^3$, $100=2^2\cdot5^2$. <b>$A=\{2,4\}$</b> ($54$ e $100$ danno tutti e due $4$), <b>$B=\{15,6,10\}$</b>, <b>$C=\{\frac{15}3,\frac{54}2,\frac{100}2\}=\{5,27,50\}$</b>.`]]);
  A("16-06-20", 2, "or", ["fn-is", "fn-im", "eq-cla", "or-val", "or-ver", "or-min", "or-ret", "or-costr"], "Il primo più piccolo e il primo più grande", r`Per $n>1$: $f(n)=(p_n,q_n)$, minimo e massimo primo che divide $n$; $n\,\Sigma\,m$ se $n=m$ o $p_n\mid p_m$ e $q_n<q_m$.`, [
    ["i", r`<b>Né iniettiva</b> ($f(2)=f(4)$) <b>né suriettiva</b>: $(3,2)$ non è un valore.`],
    ["ii", r`<b>$\{(p,q)\in\mathbb P\times\mathbb P\mid p\le q\}$</b>: $(p,q)=f(pq)$.`],
    ["iii", r`<b>Le potenze di primi $p^k$, $k\ge1$.</b>`],
    ["iv", r`$f(4)=(2,2)$: <b>$\{2,4,8,16\}$</b>.`],
    ["v", r`Tra primi «divide» vuol dire «è uguale»: per $n\ne m$ la condizione è $p_n=p_m$ e $q_n<q_m$. <b>Antisimmetrica</b>, perché $q_n<q_m<q_n$ è impossibile; <b>transitiva</b>. <b>Non totale</b>: $2$ e $3$.`],
    ["vi", r`Se $q_n>p_n$, allora $p_n\,\Sigma\,n$: <b>minimali le potenze di primi</b>. <b>Nessun massimale</b>: si moltiplica per un primo più grande di $q_n$. Né minimo né massimo.`],
    ["vii", r`<b>No</b>: $2$ e $3$ non hanno minoranti comuni.`],
    ["viii", r`<b>$n$ e tutti gli $m$ con $p_m=p_n$ e $q_m\ne q_n$.</b>`],
    ["ix", r`<b>$X=\{2,6,12,10\}$</b>, coppie $(2,2),(2,3),(2,3),(2,5)$: è un quadrato.`, r`2 | 6 12 | 10`]]);

  // ==================== 11 luglio 2016 ====================
  A("16-07-11", 1, "ar", ["ar-div", "ar-classi"], "Congruenze: definizioni e tre condizioni su m", r`Divisori, congruenza, classi; poi gli $m\in\N$ per cui valgono tre uguaglianze.`, [
    ["i", r`$b$ <b>divide</b> $a$ (e $a$ è <b>multiplo</b> di $b$) se esiste $c\in\Z$ con $a=bc$.`],
    ["ii, iii", r`$a\equiv_mb$ se <b>$m\mid a-b$</b>; <b>$[a]_m=\{a+km\mid k\in\Z\}$</b>.`],
    ["iv", r`(α) $m\mid18$: <b>$1,2,3,6,9,18$</b>. (β) $m\mid6$: <b>$1,2,3,6$</b>. (γ) $3\cdot3\equiv_m1$, cioè $m\mid8$: <b>$1,2,4,8$</b>.`]]);
  A("16-07-11", 2, "op", ["op-prop", "ar-eq", "op-parti"], "10a + 6b: per quali m è associativa?", r`In $\Z_m$: $a*_mb=\ba{10}a+\ba6b$.`, [
    ["i", r`I quattro valori sono $\ba{10}$, $\ba6$, $\ba6$, $\ba{36}$. (α) $10\equiv_m6$: <b>$m\mid4$</b>. (β) $(a*b)*c=100a+60b+6c$, $a*(b*c)=10a+60b+36c$: $m$ deve dividere $90$ e $30$, cioè <b>$m\mid30$</b>. (γ) <b>$m\in\{1,2\}$</b>.`],
    ["ii", r`$10a\equiv_{34}-6$, cioè $5a\equiv_{17}14$, $a\equiv_{17}13$: <b>$\ba{13}$ e $\ba{30}$</b>. <b>$\ba1$ non è cancellabile</b>: $\ba{13}*\ba1=\ba{30}*\ba1$.`],
    ["iii", r`$m=30$. <b>Nessuno.</b> Un neutro a sinistra $e$ dà $\ba{10}e=\ba0$ (con $b=\ba0$) e poi $\ba6b=b$ per ogni $b$, falso per $b=\ba1$. Allo stesso modo un neutro a destra darebbe $\ba{10}a=a$ per ogni $a$.`],
    ["iv", r`$X=\{\ba0,\ba6,\ba{12},\ba{18},\ba{24}\}$. Per $a,b\in X$: $\ba{10}a=\ba0$ e $\ba6b=b$ (perché $36\equiv_{30}6$), quindi $a*b=b$. <b>Chiusa; tutti gli elementi sono neutri a sinistra, nessuno a destra.</b>`]]);
  A("16-07-11", 3, "or", ["fn-is", "eq-cla", "or-val", "or-min", "or-inf", "or-ret", "or-costr"], "La funzione resto e i divisori propri", r`$f(a,b)=\mathrm{rest}(a,b)$ su $\N\times\N^*$; $x\,\Sigma\,y$ se $x=y$ o $f(x)$ è un divisore proprio di $f(y)$.`, [
    ["i", r`<b>Sì</b>: $n=f(n,n+1)$.`],
    ["ii, iii", r`<b>No e no</b>: $0$ e $1000$ divisi per $1000$ danno resto $0$; $1000$ diviso per $1$ e per $2$ dà resto $0$.`],
    ["iv", r`Resto $0$: <b>$\{(a,b)\mid b\text{ divide }a\}$</b>.`],
    ["v", r`<b>Minimali le coppie con resto $1$, massimali quelle con resto $0$</b>; né minimo né massimo, <b>non è un reticolo</b>.`],
    ["vi", r`I resti sono $0,3,3,0$. Un minorante deve avere come valore un divisore proprio di $3$: <b>le coppie con resto $1$</b>. Sono infinite e non confrontabili tra loro: <b>niente inf</b>.`],
    ["vii", r`<b>Esiste</b>: valori $1\mid2\mid4\mid0$ da una parte e $1\mid3\mid0$ dall'altra. <b>$Y=\{(1,2),(2,3),(4,5),(3,4),(0,1)\}$.</b>`, r`(1,2)<(2,3) (2,3)<(4,5) (4,5)<(0,1) (1,2)<(3,4) (3,4)<(0,1)`]]);

  // ==================== 12 settembre 2016 ====================
  A("16-09-12", 1, "or", ["or-ret", "or-inf"], "Tre affermazioni sui reticoli", r`$(S,\le)$ è un reticolo se per ogni $a,b\in S$ esistono $\inf\{a,b\}$ e $\sup\{a,b\}$.`, [
    ["i", r`<b>Falsa</b>: $(\N,\le)$ non ha massimo.`],
    ["ii", r`<b>Falsa</b>: in $(\N,\le)$ la parte $\N$ non ha sup. Il sup è garantito per le parti finite e non vuote.`],
    ["iii", r`<b>Falsa</b>: in $(\pw(\{1,2\}),\subseteq)$ gli elementi $\{1\}$ e $\{2\}$ non sono confrontabili.`]]);
  A("16-09-12", 2, "or", ["fn-is", "fn-im", "eq-cla", "or-val", "or-min", "or-inf", "or-hasse", "or-dis"], "Somma e prodotto delle cifre", r`$f(n)=(s_n,p_n)$, somma e prodotto delle cifre; $a\,\rho\,b$ se $a=b$ o $s_a<s_b$ e $p_a<p_b$.`, [
    ["i", r`<b>$\im{f}(\{10,11\})=\{(1,0),(2,1)\}$; $\ant{f}(\{(1,0)\})=\{10^k\mid k\in\N^*\}$</b> ($1$ no: $p_1=1$).`],
    ["ii", r`<b>Né iniettiva</b> ($f(12)=f(21)$) <b>né suriettiva</b>: con somma $1$ il prodotto è $0$ o $1$, quindi $(1,2)$ non è un valore.`],
    ["iii", r`<b>Infinito</b>: la somma prende infiniti valori. <b>$[40]_\sigma$ è infinita</b>: $40,400,4000,\dots$`],
    ["iv", r`<b>$S/\sigma=\{\{1\},\{6\},\{15,51\},\{8,2411\},\{30,102,2001\}\}$, $5$ classi</b>, con valori $(1,1)$, $(6,6)$, $(6,5)$, $(8,8)$, $(3,0)$.`],
    ["v", r`Se $p_n=0$ niente sta sotto $n$; se $p_n>0$ e $s_n>1$, sotto c'è $10$. <b>Minimali: $1$ e i numeri con almeno una cifra $0$.</b> <b>Nessun massimale</b>: aggiungendo cifre $9$ somma e prodotto crescono. <b>Non è un reticolo.</b>`],
    ["vi", r`Valori $(6,6)$ e $(6,5)$. I maggioranti sono gli $n$ con $s_n>6$ e $p_n>6$. $7$ e $17$, di valori $(7,7)$ e $(8,7)$, sono tutti e due maggioranti minimali e non confrontabili: <b>niente sup</b>.`],
    ["vii", r`Valori: $20\,(2,0)$, $111\,(3,1)$, $3\,(3,3)$, $1111\,(4,1)$, $121\,(4,2)$, $14\,(5,4)$. <b>Coperture</b>: $20$–$3$, $20$–$111$, $20$–$1111$, $111$–$121$, $3$–$14$, $121$–$14$, $1111$–$14$. <b>Reticolo complementato, non distributivo</b>: $20,111,121,14$ con $3$ a lato è un pentagonale.`]]);
  A("16-09-12", 3, "op", ["op-prop", "ar-inv", "op-parti"], "Il segno che cambia la somma", r`In $\Z_{40}\times\Z\times\{1,-1\}$: $(a,b,c)*(u,v,w)=(au,b+cv,cw)$.`, [
    ["i", r`<b>Associativa</b>: con $(x,y,z)$ come terzo elemento viene sempre $(aux,\ b+cv+cwy,\ cwz)$. <b>Non commutativa</b>: $(\ba1,1,1)*(\ba1,0,-1)=(\ba1,1,-1)$, nell'altro ordine $(\ba1,-1,-1)$. <b>Neutro $(\ba1,0,1)$: monoide.</b>`],
    ["ii", r`<b>Sì, con inverso $(\ba{33},17,-1)$</b>: $17\cdot33=561\equiv_{40}1$; $17-v=0$ dà $v=17$; $-w=1$ dà $w=-1$.`],
    ["iii", r`<b>Le terne con $a$ invertibile in $\Z_{40}$</b>, con inversa $(a^{-1},-cb,c)$.`],
    ["iv", r`<b>Non è chiusa</b>: $(\ba1,0,-1)*(\ba1,1,1)=(\ba1,-1,-1)$ e $-1\notin\N$.`]]);

  // ==================== 12 ottobre 2016 ====================
  A("16-10-12", 1, "eq", ["eq-par", "eq-cla"], "Costruire una partizione con tre vincoli", r`$A=\{1,\dots,6\}$; $1\notin[3]_\sigma$, $\{1,2\}\subseteq[4]_\sigma$, $[5]_\sigma\cap[6]_\sigma\ne\varnothing$.`, [
    ["ii", r`I vincoli dicono: $1,2,4$ insieme; $5,6$ insieme (due classi che si toccano sono uguali); $3$ non con $1$. <b>$F=\{\{1,2,4\},\{3\},\{5,6\}\}$.</b>`],
    ["iii", r`<b>Tre</b>: quella sopra, $\{\{1,2,4,5,6\},\{3\}\}$ e $\{\{1,2,4\},\{3,5,6\}\}$. Si tratta di unire o no i tre gruppi $\{1,2,4\}$, $\{5,6\}$, $\{3\}$ senza mettere insieme il primo e il terzo.`]]);
  A("16-10-12", 2, "or", ["or-ver", "or-min", "or-ret", "or-hasse"], "Essere una potenza di", r`$a\,\alpha\,b\sse(\exists n\in\Z)(b=a^n)$ in $\Q$; $\beta$ è la stessa relazione in $\Z$.`, [
    ["i", r`<b>No</b>: $2\,\alpha\,\frac12$ e $\frac12\,\alpha\,2$, con $n=-1$.`],
    ["ii", r`<b>Sì.</b> Riflessiva con $n=1$, transitiva perché $(a^n)^m=a^{nm}$. Antisimmetrica: se $|a|\ge2$, $b=a^n$ e $a=b^m$ danno $a=a^{nm}$, quindi $nm=1$ con $n\ge0$, cioè $n=1$; da $0$ si ottengono $0$ e $1$, da $1$ solo $1$, da $-1$ i due segni, e da $1$ non si torna né a $0$ né a $-1$. <b>Massimo $1=a^0$</b>, nessun minimo.`],
    ["iii", r`<b>$0$, $2$ e $3$</b>: non sono potenze di altri interi. $4=2^2$ no, $1$ è il massimo.`],
    ["iv", r`<b>No</b>: $2$ e $3$ sono due minimali.`],
    ["v", r`<b>(a) Falso</b>: $8$ non è una potenza di $4$. <b>(b) Vero</b>: $2^m=(2^n)^k$ vuol dire $m=nk$.`],
    ["vi", r`<b>Sì</b>: per (v), $2^n\mapsto n$ è un isomorfismo con $(\N,\mid)$, che è un reticolo.`],
    ["vii", r`$Y=\{2^n\mid0\le n\le9\}$: è la divisibilità tra gli esponenti $0,\dots,9$, con $2=2^1$ in basso e $1=2^0$ in alto. <b>Coperture</b>: $2$–$4$, $2$–$8$, $2$–$32$, $2$–$128$, $4$–$16$, $4$–$64$, $8$–$64$, $8$–$512$, $16$–$256$, $32$–$1$, $64$–$1$, $128$–$1$, $256$–$1$, $512$–$1$.`]]);
  A("16-10-12", 3, "ar", ["ar-inv", "fn-is"], "x ↦ 20x + 8 in ℤₘ", r`$f_m(x)=\ba{20}x+\ba8$ in $\Z_m$.`, [
    ["i", r`$20\cdot27=540\equiv_{49}1$: $\ba{20}$ è invertibile, quindi $f_{49}$ è biettiva. Da $y=\ba{20}x+\ba8$: <b>$x=\ba{27}(y-\ba8)=\ba{27}y+\ba{29}$</b>.`],
    ["ii", r`Serve $\ba{20}$ invertibile in $\Z_m$: <b>$M$ è l'insieme degli $m$ non divisibili né per $2$ né per $5$</b>; <b>$S=\{1,3,7,9,11,13\}$</b>.`]]);
  A("16-10-12", 4, "op", ["op-prop", "ar-inv", "op-parti"], "Un gruppo non abeliano con 12 elementi", r`$G=\mathcal U(\Z_9)$, $E=\{1,-1\}$; in $G\times E$: $(a,\varepsilon)*(b,\delta)=(ab^\varepsilon,\varepsilon\delta)$.`, [
    ["i", r`<b>$G=\{\ba1,\ba2,\ba4,\ba5,\ba7,\ba8\}$, sei elementi.</b>`],
    ["ii", r`<b>Associativa</b>: viene sempre $(ab^\varepsilon c^{\varepsilon\delta},\ \varepsilon\delta\gamma)$. <b>Neutro $(\ba1,1)$</b>, <b>inverso di $(a,\varepsilon)$: $(a^{-\varepsilon},\varepsilon)$</b>. <b>Non abeliano</b>: $(\ba2,1)*(\ba1,-1)=(\ba2,-1)$, $(\ba1,-1)*(\ba2,1)=(\ba5,-1)$. <b>$6\cdot2=12$ elementi.</b>`],
    ["iii", r`$(\ba8,1)*(\ba8,1)=(\ba{64},1)=(\ba1,1)$, gli altri prodotti hanno il neutro come fattore.`]]);

  // ==================== 15 novembre 2016 ====================
  A("16-11-15", 2, "in", ["in-app", "lg-quant"], "Contenuto in ogni parte di ℕ", r`$S=\{n\in\N\mid(\forall X\subseteq\N)(\{n\}\subseteq X)\}$.`, [
    ["", r`<b>$S=\varnothing$, $|S|=0$</b>: tra le parti $X$ c'è $\varnothing$, e $\{n\}\subseteq\varnothing$ è falso per ogni $n$.`]]);
  A("16-11-15", 3, "op", ["op-anelli", "ct-app", "ar-inv"], "L'anello delle applicazioni da ℤ₅ a ℤ₅", r`$A$: applicazioni da $\Z_5$ a $\Z_5$, con somma e prodotto fatti valore per valore.`, [
    ["i", r`<b>$5^5=3125$.</b>`],
    ["ii", r`Sui valori di $\ba0,\ba1,\ba2,\ba3,\ba4$ nell'ordine: $f$ dà $\ba1,\ba2,\ba2,\ba2,\ba2$, $g$ dà $\ba2,\ba4,\ba4,\ba2,\ba2$. <b>$f+g$: $\ba3,\ba1,\ba1,\ba4,\ba4$. $f\cdot g$: $\ba2,\ba3,\ba3,\ba4,\ba4$.</b>`],
    ["iii", r`<b>Commutativo e unitario</b>: l'unità è la costante $\ba1$. Lo zero è la <b>costante $\ba0$</b>.`],
    ["iv", r`<b>$x\mapsto-f(x)$.</b>`],
    ["v", r`<b>Le $f$ che non prendono mai il valore $\ba0$</b>: l'inversa è $x\mapsto f(x)^{-1}$. <b>$|\mathcal U(A)|=4^5=1024$.</b>`],
    ["vi", r`$\ba3^{-1}=\ba2$ e $\ba2^{-1}=\ba3$: <b>$f^{-1}(\ba2)=\ba2$ e $f^{-1}(x)=\ba3$ per $x\ne\ba2$</b>.`],
    ["vii", r`<b>No</b>: l'identità e $x\mapsto-x$ sono iniettive, la loro somma è la costante $\ba0$.`]]);
  A("16-11-15", 5, "or", ["or-ver", "or-min", "or-inf", "ar-div"], "Quale delle tre è una relazione d'ordine?", r`In $\N$: $n\,\alpha\,m$ se ogni primo che divide $n$ divide $m$; $\beta$ aggiunge $n<m$, $\gamma$ aggiunge $n\ge m$.`, [
    ["prima", r`<b>$\gamma$.</b> $\alpha$ non è antisimmetrica: $2\,\alpha\,4$ e $4\,\alpha\,2$. $\beta$ non è riflessiva. $\gamma$ è riflessiva; antisimmetrica, perché $n\ge m$ e $m\ge n$ danno $n=m$; transitiva, perché lo sono le due condizioni.`],
    ["i", r`<b>Vero</b>: $n^2$ e $n$ hanno gli stessi primi, e $n^2\ge n$.`],
    ["ii", r`Attenzione: qui i numeri grandi stanno sotto. <b>Massimo $0$</b>: ogni primo divide $0$ e $n\ge0$. <b>Minimale solo $1$</b> (per $n\ge2$ sotto c'è $n^2$), ma non è il minimo, perché $1\,\gamma\,2$ è falso: <b>niente minimo</b>. Maggioranti di $8$ e $27$: gli $m\le8$ divisibili per $2$ e per $3$, cioè $6$ e $0$; $6\,\gamma\,0$, quindi <b>$\sup\{8,27\}=6$</b>.`]]);

  // ==================== 13 dicembre 2016 ====================
  A("16-12-13", 1, "ar", ["ar-eucl"], "Quoziente e resto con tutti i segni", r`Teorema della divisione in $\Z$ e quattro casi. (La parte sui polinomi non è nel programma da 6 CFU.)`, [
    ["teorema", r`Quoziente e resto esistono, e sono unici, per ogni $(a,b)$ con <b>$b\ne0$</b>: $a=bq+r$ con $0\le r<|b|$.`],
    ["i, ii", r`$15=4\cdot3+3$ e $15=(-4)(-3)+3$: <b>quozienti $3$ e $-3$, resto $3$</b>.`],
    ["iii, iv", r`$-15=4\cdot(-4)+1$ e $-15=(-4)\cdot4+1$: <b>quozienti $-4$ e $4$, resto $1$</b>. Il resto non può essere $-3$: si va al multiplo subito sotto.`]]);
  A("16-12-13", 3, "op", ["op-parti", "fn-comp", "fn-is"], "Le biezioni di ℕ che fissano 1", r`$F=\{f\in\N^\N\mid f\text{ è biettiva e }f(1)=1\}$ in $(\N^\N,\circ)$.`, [
    ["i", r`<b>Chiusa</b>: la composta di biettive è biettiva, e $(f\circ g)(1)=f(1)=1$.`],
    ["ii", r`<b>Sì</b>: $\circ$ è associativa, $\mathrm{id}_\N\in F$, e da $f(1)=1$ segue $f^{-1}(1)=1$.`],
    ["iii", r`<b>$g$ che scambia $2$ e $3$</b> e lascia fermi gli altri: $g^{-1}=g$.`],
    ["iv", r`<b>Due</b>: l'identità e quella che scambia $2$ e $5$. I valori di $2$ e $5$ devono essere gli unici due rimasti liberi, cioè $2$ e $5$.`]]);
  A("16-12-13", 4, "or", ["or-val", "or-min", "or-inf", "or-ret", "or-hasse", "or-dis"], "Somma delle potenze di primi", r`Se $n=p_1^{\alpha_1}\cdots p_t^{\alpha_t}$, $s(n)=p_1^{\alpha_1}+\dots+p_t^{\alpha_t}$; $a\,\rho\,b$ se $a=b$ o $s(a)<s(b)$.`, [
    ["i", r`<b>No</b>: $s(5)=5$ e $s(6)=2+3=5$.`],
    ["ii", r`<b>Minimo $2$</b>, l'unico con valore $2$. <b>Nessun massimale</b>: se $p$ è un primo $>s(n)$, $s(p)=p$.`],
    ["iii", r`$s(13)=13$ e $s(36)=4+9=13$. Minoranti: gli $n$ con $s(n)<13$; $35$ e $60$ valgono $12$, quindi <b>niente inf</b>. Maggioranti: quelli con $s(n)>13$; $33$ e $45$ valgono $14$, quindi <b>niente sup</b>.`],
    ["iv", r`<b>No</b>, per il punto (iii).`],
    ["v", r`Valori: $2$; $3$; $9$ per $9$ e $14$; $10$ per $21$; $13$ per $13$ e $36$; $27$. Strati $1,1,2,1,2,1$. <b>Reticolo distributivo, non complementato</b> ($3$ è confrontabile con tutti), quindi non booleano, anche se ha $8$ elementi.`, r`2 | 3 | 9 14 | 21 | 13 36 | 27`]]);
})();
