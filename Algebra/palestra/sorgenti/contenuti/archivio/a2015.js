/* Archivio spiegato: prove del 2015. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 26 gennaio 2015 ====================
  A("15-01-26", 1, "ar", ["ar-div", "ar-classi"], "Divisori e congruenze", r`Definizioni; poi gli $m\in\N$ con $[27]_m=[-17]_m$.`, [
    ["i", r`$b$ è <b>divisore</b> di $a$ se esiste $c\in\Z$ con $a=bc$.`],
    ["ii, iii", r`$a\equiv_mb$ se <b>$m\mid a-b$</b>; la classe di $a$ è <b>$\{a+km\mid k\in\Z\}$</b>.`],
    ["iv", r`$m\mid27+17=44$: <b>$m\in\{1,2,4,11,22,44\}$</b>.`]]);
  A("15-01-26", 2, "fn", ["fn-is", "eq-cla", "ar-div", "lg-quant"], "I primi che dividono qualche elemento", r`Per $X\subseteq\N$ non vuoto, $f(X)=\pi(X)$ è l'insieme dei primi che dividono almeno un elemento di $X$.`, [
    ["i", r`<b>Suriettiva</b>: se $Q$ è un insieme di primi non vuoto, $\pi(Q)=Q$; e $\pi(\{1\})=\varnothing$. <b>Non iniettiva</b>: $\pi(\{2\})=\pi(\{4\})$.`],
    ["ii", r`<b>$\{1\}$</b>: è l'unico insieme non vuoto senza primi. Attenzione a $0$: ogni primo divide $0$, quindi $\pi(\{0\})=\mathbb P$.`],
    ["iii", r`Se $X\ne\{1\}$, $Q=\pi(X)$ contiene un primo $p$. Gli insiemi <b>$Q\cup\{p^k\}$ con $k\ge2$</b> sono tutti diversi e hanno tutti $\pi=Q$: la classe è infinita.`],
    ["iv", r`<b>Gli $X\ne\{1\}$ fatti solo di potenze di uno stesso primo $p$</b> ($p^0=1$ compreso).`],
    ["v", r`<b>Tutte false.</b> (a) $X=\{2^i\mid i\in\N\}$, con $\pi(X)=\{2\}$. (b) $X=\{0\}$. (c) $X=\{2\}$, $Y=\{4\}$. (d) $X=Y=\{1\}$: $\pi(X)\cap\pi(Y)=\varnothing$ ma $X\cap Y=\{1\}$.`]]);
  A("15-01-26", 3, "or", ["or-val", "or-ver", "or-min", "or-inf", "or-ret", "or-sotto", "or-dis"], "Due resti che devono crescere insieme", r`In $\N$: $a\,\Sigma\,b$ se $a=b$ o $\mathrm{rest}(a,10)<\mathrm{rest}(b,10)$ e $\mathrm{rest}(a,5)<\mathrm{rest}(b,5)$.`, [
    ["prima", r`Conta solo l'ultima cifra. A ogni numero si associa la coppia (resto modulo $10$, resto modulo $5$): $3\mapsto(3,3)$, $7\mapsto(7,2)$, $6\mapsto(6,1)$.`],
    ["i", r`<b>No</b>: $0$ e $10$; anche $3$ e $7$.`],
    ["ii", r`<b>Minimali i multipli di $5$</b> (secondo resto $0$); <b>massimali i numeri $\equiv_54$</b>. Sono infiniti: né minimo né massimo.`],
    ["iii", r`Serve primo resto $<3$ e secondo $<2$: <b>i numeri che finiscono per $0$ o per $1$</b>. Quelli che finiscono per $1$ sono massimali e infiniti: <b>niente inf</b>.`],
    ["iv", r`<b>Non è un reticolo</b>: $1$ e $6$ hanno due maggioranti minimali, $7$ e $17$.`, r`0<1 0<6 1<3 1<7 1<17 6<7 6<17 3<9 7<9 17<9`],
    ["v", r`<b>$X\meno\{6\}$</b>: reticolo ($0$, poi $1$, poi $3,7,17$, poi $9$), non distributivo né complementato. <b>$X\meno\{7\}$</b>: reticolo distributivo, una griglia $3\times2$, non complementato ($1$ non ha complementi). <b>$X\meno\{3\}$</b>: non è un reticolo, per lo stesso motivo di $X$.`]]);
  A("15-01-26", 5, "op", ["op-insiemi", "op-bool", "op-prop", "op-parti"], "Differenza simmetrica con {1}", r`In $\pw(S)$, $S=\{1,\dots,10\}$: $X*Y=X\triangle Y\triangle\{1\}$.`, [
    ["i", r`<b>Sì e sì</b>: tutto si riscrive con $\triangle$, che è commutativa e associativa.`],
    ["ii", r`<b>Neutro $\{1\}$</b>: $X\triangle\{1\}\triangle\{1\}=X$. <b>Tutti simmetrizzabili</b>, ognuno simmetrico di sé stesso: $X\triangle X\triangle\{1\}=\{1\}$.`],
    ["iii", r`<b>Gruppo abeliano.</b>`],
    ["iv", r`<b>$A$ è chiusa ed è un gruppo</b>: $1$ sta in $X$, in $Y$ e in $\{1\}$, tre volte, quindi sta in $X*Y$; il neutro sta in $A$. <b>$B$ non è chiusa</b>: $\varnothing*\varnothing=\{1\}$.`]]);

  // ==================== 16 febbraio 2015 ====================
  A("15-02-16", 1, "eq", ["eq-cla"], "Quando due classi sono uguali", r`$R$ equivalenza in $A\ne\varnothing$, $a,b\in A$.`, [
    ["i", r`<b>$[a]_R=\{x\in A\mid a\,R\,x\}$; $A/R=\{[a]_R\mid a\in A\}$.</b>`],
    ["ii", r`<b>Da $1$ a $10$</b>, e tutti i valori sono possibili.`],
    ["iii", r`<b>(β), (γ) e (δ).</b> (γ): se $[a]_R\subseteq[b]_R$, allora $a\in[b]_R$. (δ) dice $a\,R\,c$ e $c\,R\,b$, quindi $a\,R\,b$. <b>(α) no</b>: basta per l'uguaglianza ma non è necessaria.`]]);
  A("15-02-16", 2, "or", ["fn-im", "fn-is", "or-val", "or-min", "or-inf", "or-hasse", "or-ret"], "Tutte le somme di due elementi", r`Per $X\subseteq\N^+$ non vuoto, $\varphi(X)=\{a+b\mid a,b\in X\}$; $X\,\Sigma\,Y$ se $X=Y$ o $\varphi(X)\subset\varphi(Y)$.`, [
    ["i", r`(α) <b>Nessuno</b>: $a+b\ge2$. (β) <b>I singleton.</b> (γ) <b>Nessuno</b>: se $X$ contiene $a<b$, ci sono già tre somme diverse, $2a<a+b<2b$.`],
    ["ii", r`<b>Tutti e due $\N^+\meno\{1\}$.</b> Ogni $n\ge2$ è $1+(n-1)$; se manca $4$ serve un altro modo solo per $5$, ed è $2+3$.`],
    ["iii", r`<b>Né iniettiva</b>, per il punto (ii), <b>né suriettiva</b>: $\{1\}$ non è un valore.`],
    ["iv", r`<b>Non totale</b>: $\{1\}$ e $\{2\}$. <b>Minimali i singleton</b>: ogni altro $X$ ha sotto $\{a\}$ con $a\in X$. <b>Massimali gli $X$ con $\varphi(X)=\N^+\meno\{1\}$</b>, come $\N^+$ e $\N^+\meno\{4\}$. Né minimo né massimo, <b>non è un reticolo</b>.`],
    ["v", r`I valori: $\{4\}$, $\{6\}$, $\{4,6,8\}$, $\{4,7,10\}$, $\{2,4,5,6,7,8,10,11,14\}$. $\{2\}$ è coperto da $\{2,4\}$ e $\{2,5\}$, $\{3\}$ solo da $\{2,4\}$, e questi due da $\{1,3,4,7\}$. <b>$\inf=\{2\}$, $\sup=\{1,3,4,7\}$.</b> <b>Non è un reticolo</b>: $\{2\}$ e $\{3\}$ sono due minimali.`, r`{2}<{2,4} {2}<{2,5} {3}<{2,4} {2,4}<{1,3,4,7} {2,5}<{1,3,4,7}`],
    ["vi", r`<b>Sì</b>: $\{\{2\},\{2,4\},\{2,5\},\{1,3,4,7\}\}$.`]]);
  A("15-02-16", 3, "op", ["op-prop", "op-parti", "ar-eq"], "Moltiplicare tutto per la prima coordinata", r`In $\Z_8\times\Z_8$: $(a,b)*(c,d)=(ac,bc)$, associativa.`, [
    ["i", r`<b>Neutri a destra le $8$ coppie $(\ba1,d)$</b>, nessuno a sinistra, quindi nessun neutro.`],
    ["ii", r`$(\ba4a,\ba4b)=(\ba0,\ba0)$ dice $a,b$ pari; $(\ba4a,a)=(\ba0,\ba0)$ dice $a=\ba0$. <b>$(\ba0,\ba0),(\ba0,\ba2),(\ba0,\ba4),(\ba0,\ba6)$.</b>`],
    ["iii", r`<b>$\Z_8\times\{\ba0\}$ è chiusa</b>: $(ac,\ba0)$, un monoide commutativo con neutro $(\ba1,\ba0)$, non un gruppo. <b>$\{\ba0\}\times\Z_8$ è chiusa</b>: il risultato è sempre $(\ba0,\ba0)$, un semigruppo commutativo senza neutro.`]]);

  // ==================== 5 marzo 2015 ====================
  A("15-03-05", 1, "op", ["op-bool"], "Anelli booleani: definizione ed esempi", r`Definizione e due esempi, uno finito e uno infinito.`, [
    ["", r`Un anello unitario è <b>booleano</b> se <b>$x^2=x$ per ogni $x$</b>. Finito: <b>$(\pw(\{1,2\}),\triangle,\cap)$</b> (o $\Z_2$); infinito: <b>$(\pw(\N),\triangle,\cap)$</b>. In tutti e due $X\cap X=X$.`]]);
  A("15-03-05", 2, "eq", ["eq-ver", "eq-cla"], "Equivalenza data da due condizioni", r`$S=\{1,2,3,4\}$; $X\sim Y$ se $2\in X\sse2\in Y$ e $\{1,3\}\subseteq X\sse\{1,3\}\subseteq Y$.`, [
    ["prima", r`<b>È un'equivalenza</b>: $X\sim Y$ se le due domande «$2\in X$?» e «$\{1,3\}\subseteq X$?» hanno le stesse risposte. È il nucleo dell'applicazione che a $X$ associa le due risposte.`],
    ["i", r`<b>$\{\{1,2,3\},\{1,2,3,4\}\}$</b>: sì e sì.`],
    ["ii", r`<b>$4$</b>: le quattro combinazioni di risposte capitano tutte, per esempio con $\varnothing$, $\{2\}$, $\{1,3\}$, $S$.`],
    ["iii", r`No e no: parti di $\{1,3,4\}$ che non contengono sia $1$ sia $3$. <b>$\varnothing,\{1\},\{3\},\{4\},\{1,4\},\{3,4\}$.</b>`],
    ["ultima", r`<b>Non cambia nulla</b>: $p\Leftrightarrow q$ e $\neg p\Leftrightarrow\neg q$ sono equivalenti.`]]);
  A("15-03-05", 3, "or", ["ar-div", "fn-is", "fn-im", "eq-cla", "or-val", "or-ver", "or-costr", "or-dis"], "Prodotto degli esponenti", r`Se $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}>1$, $\varphi(n)=\alpha_1\cdots\alpha_r$; $a\,\sigma\,b$ se $a=b$ o $\varphi(a)<\varphi(b)$.`, [
    ["i", r`Per il <b>teorema fondamentale dell'aritmetica</b>: la fattorizzazione è unica a meno dell'ordine, e il prodotto degli esponenti non dipende dall'ordine.`],
    ["ii", r`<b>Non iniettiva</b>: $\varphi(2)=\varphi(3)=1$. <b>Suriettiva</b>: $\varphi(2^k)=k$.`],
    ["iii", r`$\{1\}$: <b>i prodotti di primi distinti</b>. $\{2\}$: <b>un esponente $2$, gli altri $1$</b>. $\{4\}$: <b>un esponente $4$ e gli altri $1$, oppure due esponenti $2$ e gli altri $1$</b>. $\{p\}$: <b>un esponente $p$, gli altri $1$</b>.`],
    ["iv", r`Nella classe di valore $k$ c'è $p^k$, e nessun'altra potenza di $p$, perché $\varphi(p^i)=i$.`],
    ["v, vi", r`<b>Non totale</b>: $2$ e $3$. L'affermazione (vi) è <b>vera</b>: di due numeri diversi uno è minore dell'altro.`],
    ["vii", r`<b>(a) $\{2,4,8,16,32,64\}$. (b) $\{2,\ 4,9,25,\ 8,\ 16\}$</b>, con un trirettangolo in basso. <b>(c) $\{2,\ 4,9,\ 8,\ 16,\ 32\}$. (d) Impossibile</b>: sarebbe booleano, e $6$ non è una potenza di $2$. <b>(e) Impossibile</b>: qui «non confrontabili» vuol dire «stesso valore» ed è transitivo, in $\pw(\{1,2,3\})$ no.`, r`2 | 4 9 25 | 8 | 16 :: Il punto (b). ;; 2 | 4 9 | 8 | 16 | 32 :: Il punto (c).`]]);
  A("15-03-05", 5, "op", ["op-prop", "ar-inv", "op-parti"], "Un gruppo non abeliano con 32 elementi", r`In $\mathcal U(\Z_8)\times\Z_8$: $(a,b)*(c,d)=(ac,ad+b)$.`, [
    ["prima", r`<b>$|S|=4\cdot8=32$.</b>`],
    ["i", r`<b>Gruppo non abeliano.</b> Associativa: viene sempre $(ace,\ acf+ad+b)$. Neutro $(\ba1,\ba0)$, simmetrico $(a^{-1},-a^{-1}b)$. $(\ba1,\ba1)*(\ba3,\ba0)=(\ba3,\ba1)$ ma $(\ba3,\ba0)*(\ba1,\ba1)=(\ba3,\ba3)$.`],
    ["ii", r`<b>$T$ non è chiusa</b>: $ad+b$ con $a,b,d$ dispari è pari. <b>$U$ sì</b>: con $b,d$ pari resta pari; contiene il neutro e i simmetrici, quindi è un <b>gruppo</b>, non abeliano: $(\ba3,\ba0)*(\ba1,\ba2)=(\ba3,\ba6)$, $(\ba1,\ba2)*(\ba3,\ba0)=(\ba3,\ba2)$.`]]);

  // ==================== 18 maggio 2015 ====================
  A("15-05-18", 1, "op", ["op-anelli"], "Divisori dello zero", r`Definizioni e due esempi.`, [
    ["", r`<b>Anello</b>: $(A,+,\cdot)$ con $(A,+)$ gruppo abeliano, $\cdot$ associativa e distributiva rispetto a $+$ dai due lati. $a$ è un <b>divisore dello zero</b> se esiste $b\ne0$ con $ab=0$ o $ba=0$. Esempi: <b>$[2]_4$ in $\Z_4$</b>, perché $2\cdot2=4$; <b>$\Z$</b> non ne ha di diversi da $0$.`]]);
  A("15-05-18", 2, "or", ["fn-is", "fn-im", "eq-cla", "ar-div", "or-val", "or-min", "or-hasse", "or-ret", "or-sotto"], "Il più grande divisore proprio", r`$\varphi(n)$ è il massimo divisore proprio di $n>1$, cioè $n$ diviso per il suo primo più piccolo; $a\,\Sigma\,b$ se $a=b$ o $2\varphi(a)\mid\varphi(b)$.`, [
    ["i", r`<b>Non iniettiva</b>: vale $1$ su tutti i primi. <b>Suriettiva</b>: $\varphi(2m)=m$.`],
    ["ii", r`I valori da $2$ a $9$ sono $1,1,2,1,3,1,4,3$: <b>$\im{\varphi}=\{1,2,3,4\}$</b>. $n=5p$ con $p$ primo più piccolo di $n$, cioè $p\le5$: <b>$\ant{\varphi}(\{5\})=\{10,15,25\}$</b>.`],
    ["iii", r`<b>$[5]_R$ è l'insieme dei primi; $[10]_R=\{10,15,25\}$.</b>`],
    ["iv", r`<b>$4$ elementi</b>, uno per valore; <b>$[6]_{R'}=\{6,9\}$</b>.`],
    ["v", r`Se $\varphi(a)$ è dispari niente può stare sotto; se è pari sotto c'è $2$, con $\varphi(2)=1$. $\varphi(a)$ è pari quando $4\mid a$: <b>minimali i non multipli di $4$</b>. <b>Nessun massimale</b>: $a\,\Sigma\,4\varphi(a)$.`],
    ["vi", r`Valori: $17\mapsto1$, $4\mapsto2$, $8\mapsto4$, $12\mapsto6$, $24\mapsto12$, $40\mapsto20$, $1200\mapsto600$. <b>Coperture</b>: $17$–$4$, $17$–$12$, $4$–$8$, $4$–$24$, $4$–$40$, $12$–$24$, $8$–$1200$, $24$–$1200$, $40$–$1200$.`],
    ["vii", r`<b>È un reticolo</b>, <b>non distributivo</b> ($4,8,24,40,1200$ è un trirettangolo) <b>né complementato</b>: $\sup\{4,12\}=24$, e gli altri sono confrontabili con $4$.`],
    ["viii", r`<b>$a=40$</b> (o $8$): resta una griglia $3\times2$.`],
    ["ix", r`<b>Non esiste.</b> In un booleano con $8$ elementi, uno diverso dal minimo ne ha sopra al più $3$; $4$ ne ha già quattro ($8,24,40,1200$) e sotto c'è $17$.`]]);
  A("15-05-18", 3, "op", ["op-prop", "ar-eq", "ar-inv", "op-parti"], "6(a + b) − 5ab in ℤ₁₅", r`In $\Z_{15}$: $a*b=\ba6(a+b)-\ba5ab$.`, [
    ["i", r`<b>Commutativa e associativa</b>: in tutti e due i modi viene $\ba6(a+b+c)+\ba{10}abc$ (si usano $36\equiv_{15}6$ e $30\equiv_{15}0$).`],
    ["ii", r`$a*\ba1=a+\ba6=\ba1$ dà <b>$a=\ba{10}$</b>. È il neutro: $\ba{10}*b=\ba{60}+(\ba6-\ba{50})b=b$, perché $-44\equiv_{15}1$.`],
    ["iii", r`<b>Monoide commutativo</b>, non un gruppo (punto v).`],
    ["iv", r`$\ba5*\ba5=\ba{60}-\ba{125}=\ba{10}$, il neutro: <b>$\{\ba5,\ba{10}\}$</b>.`],
    ["v", r`$a*b=\ba{10}$ diventa $(6-5a)b\equiv_{15}10-6a$. $6-5a\equiv_51$, quindi il MCD con $15$ è $1$ o $3$, ed è $3$ quando $3\mid a$. Se è $1$ c'è soluzione; se è $3$ no, perché $3\nmid10-6a$. <b>Gli $a$ non multipli di $3$: $\ba1,\ba2,\ba4,\ba5,\ba7,\ba8,\ba{10},\ba{11},\ba{13},\ba{14}$.</b>`]]);

  // ==================== 22 giugno 2015 ====================
  A("15-06-22", 1, "eq", ["eq-par", "ct-parti"], "Quanti blocchi può avere una partizione", r`$|A|=5$.`, [
    ["i", r`<b>Minimo $1$</b> ($\{A\}$), <b>massimo $5$</b> (tutti singleton).`],
    ["ii", r`Si scelgono i due elementi del blocco piccolo: <b>$\binom52=10$</b>.`]]);
  A("15-06-22", 2, "or", ["fn-is", "eq-cla", "ct-parti", "or-val", "or-min", "or-hasse", "or-ret", "or-sotto"], "Prodotto delle cardinalità di due parti", r`$|S|=3$, $f(X,Y)=|X|\cdot|Y|$ su $\pw(S)\times\pw(S)$; $\Sigma$: uguali o valore minore.`, [
    ["i", r`<b>Né iniettiva né suriettiva</b>: i valori sono $0,1,2,3,4,6,9$; mancano $5,7,8$.`],
    ["ii", r`<b>$|T/R|=7$.</b> Valore $1$: <b>$3\cdot3=9$</b>. Valore $0$: almeno una vuota, <b>$2\cdot8-1=15$</b>. Valore $9$: <b>$1$</b>.`],
    ["iii", r`<b>Minimali le $15$ coppie con valore $0$</b>, niente minimo; <b>massimo $(S,S)$</b>, unico massimale.`],
    ["iv", r`<b>No</b>: due minimali.`],
    ["v", r`Valori $A:0$; $B,C:1$; $D,E,F:2$; $G:4$; $H:6$. Cinque strati di $1,2,3,1,1$ elementi, ognuno collegato completamente al successivo.`, r`A | B C | D E F | G | H`],
    ["vi", r`<b>$B$ e $C$ hanno tre maggioranti minimali</b>, $D,E,F$: niente sup.`],
    ["vii", r`<b>(α) $1$</b>, $B$ o $C$. <b>(β) $2$</b>, per esempio $B$ e $D$: non devono restare né due strati vicini con più di un elemento, né uno strato con tre. <b>(γ) $4$</b>: a strati un booleano può essere al massimo un quadrato, per esempio $A,B,C,G$.`]]);
  A("15-06-22", 3, "op", ["op-prop", "ar-eq", "ar-inv", "op-parti"], "Somma sulla prima, 3bd sulla seconda", r`In $\Z_8\times\Z_8$: $(a,b)*(c,d)=(a+c+\ba2,\ba3bd)$.`, [
    ["i", r`<b>Commutativa e associativa</b>: viene sempre $(a+c+e+\ba4,\ba9bdf)$. $3e\equiv_81$ dà $e=3$: <b>monoide con neutro $(\ba6,\ba3)$</b>. <b>Invertibili le $(a,b)$ con $b$ dispari</b>, con inversa $(\ba4-a,b)$.`],
    ["ii", r`$2h+2h'+2$ e $3\cdot2k\cdot2k'$ sono pari: <b>chiusa</b>.`],
    ["iii", r`$8\mid2h-t$ è impossibile, perché $2h-t$ è dispari. Le classi pari sono quattro: <b>$|K|=4\cdot4=16$</b>.`],
    ["iv", r`La prima coordinata ha sempre il neutro $-\ba2$. Sulla seconda serve $3e\equiv_m1$: non ha soluzioni <b>se e solo se $3\mid m$</b>.`]]);

  // ==================== 13 luglio 2015 ====================
  A("15-07-13", 1, "ar", ["ar-div", "ar-classi"], "Sei classi che riempiono ℤ₅", r`Divisori; classi modulo $5$ e modulo $8$.`, [
    ["i", r`$b$ è <b>divisore</b> di $n$ se esiste $c\in\Z$ con $n=bc$.`],
    ["ii", r`<b>Sì.</b> I resti di $-8,8,19,55,76,103$ modulo $5$ sono $2,3,4,0,1,3$: ci sono tutti.`],
    ["iii", r`$n\equiv_815$, cioè <b>$n=8k+7$ con $k\in\N$</b>.`]]);
  A("15-07-13", 2, "or", ["fn-is", "eq-cla", "or-val", "or-ver", "or-min", "or-inf", "or-ret", "or-sotto"], "Somma di due quadrati", r`$f(a,b)=a^2+b^2$ su $\N\times\N$; $x\,\sigma\,y$ se $x=y$ o $f(x)<f(y)$.`, [
    ["i", r`<b>Né iniettiva</b> ($f(0,1)=f(1,0)$) <b>né suriettiva</b>: $3$ non è somma di due quadrati.`],
    ["ii", r`Valore $25$: <b>$\{(0,5),(3,4),(4,3),(5,0)\}$, quattro elementi</b>.`],
    ["iii", r`Non è antisimmetrica: $(0,1)\,\tau\,(1,0)$ e viceversa.`],
    ["iv, v", r`<b>No e no</b>: $(0,1)$ e $(1,0)$ sono diversi e non confrontabili.`],
    ["vi", r`<b>Minimo $(0,0)$</b>, unico minimale; <b>nessun massimale</b>.`],
    ["vii", r`$A$ ha valore $1$. Minorante solo $(0,0)$, che è <b>l'inf</b>; maggioranti le coppie con $f\ge2$, e il valore $2$ lo ha solo $(1,1)$: <b>$\sup A=(1,1)$</b>. $B$ ha valore $17$. Minoranti quelle con $f\le16$; $(0,4)$ e $(4,0)$ valgono $16$: <b>niente inf</b>. Maggioranti quelle con $f\ge18$, e $18$ lo ha solo $(3,3)$: <b>$\sup B=(3,3)$</b>.`],
    ["viii", r`<b>No</b>: $B$ non ha inf.`],
    ["ix", r`Valori: $10$ per $(1,3),(3,1)$; $13$ per $(2,3)$; $16$ per $(0,4)$; $17$ per $(1,4),(4,1)$; $20$ per $(4,2)$. Strati $2,1,1,2,1$. <b>Non è un reticolo</b>: due minimali.`, r`(1,3) (3,1) | (2,3) | (0,4) | (1,4) (4,1) | (4,2)`],
    ["x", r`<b>(α) $1$ e (β) $1$</b>: togliendo $(1,3)$ resta un reticolo distributivo. <b>(γ) $3$</b>: deve restare un quadrato, per esempio $(1,3),(1,4),(4,1),(4,2)$.`],
    ["xi", r`<b>Sì</b>: serve un minimo, cioè $x$ con $a^2+b^2<10$. Il reticolo <b>non è complementato</b> ($(2,3)$ è confrontabile con tutti). Le coppie sono <b>$11$</b>: $4$ con $a=0$, $3$ con $a=1$, $3$ con $a=2$, $1$ con $a=3$.`]]);
  A("15-07-13", 3, "op", ["op-prop", "ar-inv", "ar-eq", "op-parti"], "a + b + 6ab in ℤ₉", r`In $\Z_9$: $a*b=a+b+\ba6ab$.`, [
    ["i", r`<b>Gruppo abeliano.</b> Associativa: $36\equiv_90$, viene sempre $a+b+c+\ba6(ab+ac+bc)$. Neutro $\ba0$. Simmetrico: $b(\ba1+\ba6a)=-a$, e $1+6a$ è sempre coprimo con $9$. <b>Non è un anello</b>: per quello servono due operazioni.`],
    ["ii", r`$13b\equiv_9-2$, cioè $4b\equiv_97$, $b\equiv_94$: <b>il simmetrico di $\ba2$ è $\ba4$</b>.`],
    ["iii", r`<b>No</b>: $\ba2*\ba2=\ba{28}=\ba1$.`]]);

  // ==================== 7 settembre 2015 ====================
  A("15-09-07", 2, "in", ["in-app", "lg-quant", "ar-div"], "Insiemi di primi con quantificatori", r`$X=\{10,25,26\}$; cinque insiemi di primi.`, [
    ["A, B", r`<b>$A=\varnothing$</b>: nessun primo divide $10$, $25$ e $26$. <b>$B=\varnothing$</b>: un numero composto non divide un primo.`],
    ["C", r`Se $p<10$ va bene; se $p>10$ dovrebbe dividere $10$. <b>$C=\{2,3,5,7\}$.</b>`],
    ["D", r`I primi sotto $20$ che non dividono nessun $x$, più $2$: <b>$D=\{2,3,7,11,17,19\}$</b> ($5$ divide $10$, $13$ divide $26$).`],
    ["E", r`Fino a $8$ l'ipotesi è falsa e vanno bene tutti; sopra, solo i divisori: <b>$E=\{2,3,5,7,13\}$</b>.`]]);
  A("15-09-07", 3, "eq", ["eq-ver", "eq-cla"], "Leggere un'equivalenza dal grafico", r`In $\{1,2,3\}$, grafico $\{(1,1),(1,3),(2,2),(3,1),(3,3)\}$.`, [
    ["", r`<b>È un'equivalenza</b>: ci sono $(1,1),(2,2),(3,3)$; $(1,3)$ ha la simmetrica $(3,1)$; la transitività va controllata solo tra $1$ e $3$. <b>Classi: $\{1,3\}$ e $\{2\}$.</b>`]]);
  A("15-09-07", 4, "or", ["or-ver", "or-min", "or-inf", "or-ret", "or-hasse", "or-dis"], "Minore o uguale, e i resti si dividono", r`In $\N$: $a\,R\,b$ se $a\le b$ <b>e</b> $\mathrm{rest}(a,3)\mid\mathrm{rest}(b,3)$; $S$ è la stessa cosa con «oppure».`, [
    ["i", r`Non antisimmetrica: $0\,S\,3$ e $3\,S\,0$. Non simmetrica: $1\,S\,3$, ma $3\,S\,1$ è falsa ($0\nmid1$).`],
    ["ii", r`$1$ sta sotto ogni $n\ge1$, ma $0\,R\,1$ è falso: <b>minimali $0$ e $1$, niente minimo</b>. <b>Nessun massimale</b>: $a\,R\,a+3$.`],
    ["iii", r`<b>$(\N,R)$ no</b>: due minimali. <b>$(3\N+1,R)$ sì</b>: i resti sono tutti $1$, quindi è $\le$: totalmente ordinato, distributivo, non complementato. <b>$(A,R)$ no</b>, per $0$ e $1$. <b>$(B,R)$ sì</b>: $1$, poi $7$, poi $18,23,31$ affiancati (resti $0,2,1$), poi $300$: non distributivo né complementato.`, r`1 | 7 | 18 23 31 | 300 :: $(B,R)$; quello di $(A,R)$ è qui sotto.`],
    ["A", r`<b>Coperture</b> di $(A,R)$: $0$–$3$, $1$–$2$, $1$–$4$, $2$–$3$, $2$–$5$, $3$–$6$, $4$–$5$, $4$–$7$, $5$–$6$, $5$–$8$, $6$–$9$, $7$–$8$, $8$–$9$.`],
    ["iv", r`$59$ ha resto $2$, $61$ resto $1$. Minoranti: gli $n\le59$ di resto $1$: <b>$\inf=58$</b>. Maggioranti: gli $n\ge61$ di resto $2$ o $0$; il primo è $62$, che ha resto $2$ e sta sotto gli altri: <b>$\sup=62$</b>.`],
    ["v", r`Tra quattro numeri due hanno lo stesso resto modulo $3$, e quelli sono confrontabili.`]]);
  A("15-09-07", 5, "ar", ["ar-inv", "fn-is", "fn-im", "eq-par", "ar-eq"], "Divisori dello zero e invertibili di ℤ₁₂", r`$f(a,b)=ab$ in $\Z_{12}$; $f_a(b)=ab$.`, [
    ["i", r`<b>Sì</b>: $f(\ba1,b)=b$.`],
    ["ii", r`Le classi che hanno fattori comuni con $12$: <b>$A=\{\ba0,\ba2,\ba3,\ba4,\ba6,\ba8,\ba9,\ba{10}\}$</b>.`],
    ["iii", r`Gli invertibili: <b>$B=\{\ba1,\ba5,\ba7,\ba{11}\}$</b>.`],
    ["iv", r`<b>Sì</b>: in $\Z_m$ ogni classe $\ba a$ è invertibile se $\mcd(a,m)=1$, altrimenti annulla qualche $b\ne\ba0$; le due cose insieme non possono capitare.`],
    ["v", r`<b>Iniettiva se e solo se $a\in B$, e lo stesso per suriettiva</b>: $\Z_{12}$ è finito.`],
    ["vi", r`$7x\equiv_{12}1$ dà $x=7$ ($49=4\cdot12+1$): <b>$f_{\ba7}^{-1}=f_{\ba7}$</b>.`]]);

  // ==================== 16 ottobre 2015 ====================
  A("15-10-16", 1, "op", ["op-anelli", "op-bool"], "Anello e anello booleano", r`Due definizioni e un esempio.`, [
    ["", r`<b>Anello</b>: $(A,+,\cdot)$ con $(A,+)$ gruppo abeliano, $\cdot$ associativa e distributiva dai due lati. <b>Booleano</b>: anello unitario in cui $x^2=x$ per ogni $x$. Esempio: <b>$(\pw(S),\triangle,\cap)$</b>.`]]);
  A("15-10-16", 2, "eq", ["eq-ver", "eq-cla", "ar-div"], "Divisibili per 2 e per 3 allo stesso modo", r`$X=\{0,\dots,4\}$, $\pi(n)$: primi che dividono $n$; $a\sim b\sse\pi(a)\cap X=\pi(b)\cap X$.`, [
    ["prima", r`<b>È un'equivalenza</b>: è il nucleo di $a\mapsto\pi(a)\cap X$. In $X$ gli unici primi sono $2$ e $3$: conta solo se $a$ è divisibile per $2$ e per $3$.`],
    ["i", r`<b>$|\Z/{\sim}|=4$</b>: i valori possibili sono $\varnothing,\{2\},\{3\},\{2,3\}$.`],
    ["ii", r`<b>$\{-5,-1,1,5,7\}$, $\{-4,-2,2,4,8,10\}$, $\{-3,3,9\}$, $\{0,6\}$</b> ($0$ è divisibile per tutti): $|A/{\sim}|=4$.`],
    ["σ", r`<b>Non è un'equivalenza</b>: $5\notin X$, quindi $\pi(a)\cap X$ non contiene mai $5$. La condizione non vale per nessuna coppia, e la relazione non è riflessiva.`]]);
  A("15-10-16", 3, "op", ["op-insiemi", "fn-def", "fn-is", "op-parti"], "Il minimo dell'unione", r`In $\pw(\N)$: $X*Y=\{\min(X\cup Y)\}$, oppure $\varnothing$ se $X\cup Y=\varnothing$.`, [
    ["i", r`Ogni parte non vuota di $\N$ ha minimo. <b>In $\Z$ no</b>: $\Z$ stesso non ha minimo.`],
    ["ii", r`<b>Né iniettiva</b> ($\{0\}*\varnothing=\varnothing*\{0\}$) <b>né suriettiva</b> ($\{0,1\}$ non è un valore). <b>L'immagine è $\{\varnothing\}\cup\{\{n\}\mid n\in\N\}$.</b> L'antiimmagine: <b>le coppie $(X,Y)$ in cui $0$ o $1$ sta in $X\cup Y$</b>.`],
    ["iii", r`<b>Semigruppo commutativo</b>: $(X*Y)*Z$ ha come elemento $\min(X\cup Y\cup Z)$, in qualunque modo si raggruppi. Niente neutro: nessun risultato è $\{0,1\}$.`],
    ["iv", r`<b>$X=\{0\}$, l'unico</b>: se $X$ e $X'$ hanno questa proprietà, $X=X*X'=X'$.`],
    ["v", r`<b>$\pw_1(\N)$ è chiusa</b>: $\{n\}*\{m\}=\{\min\{n,m\}\}$; semigruppo commutativo, senza neutro perché servirebbe un massimo di $\N$. <b>$\pw_2(\N)$ no</b>: il risultato ha un solo elemento.`]]);
  A("15-10-16", 4, "or", ["or-ret", "or-sotto", "or-min", "or-hasse", "or-dis"], "Sottoreticoli di (ℕ, divisibilità)", r`In $(\N,\mid)$ inf e sup sono MCD e mcm. Quattro parti di $\N$, poi $S=\{0,1,2,4,6,10,36,60\}$.`, [
    ["P, D", r`<b>$2\N$ è un sottoreticolo</b>, minimo $2$, massimo $0$. <b>$2\N+1$ è un sottoreticolo</b>, minimo $1$, nessun massimo.`],
    ["X, Y", r`<b>Nessuno dei due è un sottoreticolo</b>: $\mcm(98,99)>99$. Minimo $1$ per tutti e due; <b>massimo $0$ per $X$, nessuno per $Y$</b>.`],
    ["ii", r`<b>Coperture</b>: $1$–$2$, $2$–$4$, $2$–$6$, $2$–$10$, $4$–$36$, $4$–$60$, $6$–$36$, $6$–$60$, $10$–$60$, $36$–$0$, $60$–$0$. <b>Non è un reticolo</b>: $4$ e $6$ hanno due maggioranti minimali, $36$ e $60$.`],
    ["iii", r`<b>$a=4$</b> (vanno bene anche $6$, $36$ e $60$).`],
    ["iv", r`Con $a=4$: $1$ in basso, sopra una griglia $3\times2$ formata da $2,6,36$ e $10,60,0$. <b>Non totalmente ordinato, distributivo, non complementato</b> ($2$ è confrontabile con tutti), non booleano.`]]);

  // ==================== 16 novembre 2015 ====================
  A("15-11-16", 1, "fn", ["fn-teo", "fn-is"], "Iniettiva ma non suriettiva, e viceversa", r`Definizioni; esempi in $\N$ e in $X=\{0,\dots,9\}$.`, [
    ["definizioni", r`$f\colon A\to B$ è <b>iniettiva</b> se $f(x)=f(y)$ implica $x=y$; <b>suriettiva</b> se per ogni $b\in B$ esiste $a\in A$ con $f(a)=b$.`],
    ["i", r`<b>$n\mapsto n+1$</b>: $0$ non è un valore.`],
    ["ii", r`<b>$0\mapsto0$, $n\mapsto n-1$ per $n\ge1$</b>: $0$ è valore di $0$ e di $1$.`],
    ["iii, iv", r`<b>Non esistono</b>: $X$ è finito, e da $X$ in $X$ iniettiva e suriettiva sono la stessa cosa.`]]);
  A("15-11-16", 2, "or", ["or-val", "or-hasse", "or-min", "or-ret", "or-sotto", "or-dis"], "Divisori propri tra i resti modulo 9", r`In $\Z$: $a\,\sigma\,b$ se $a=b$ o $\mathrm{rest}(a,9)$ è un divisore proprio di $\mathrm{rest}(b,9)$.`, [
    ["i", r`<b>Coperture</b>: $1$–$2$, $1$–$3$, $1$–$5$, $1$–$7$, $2$–$4$, $2$–$6$, $3$–$6$, $4$–$8$, $5$–$0$, $6$–$0$, $7$–$0$, $8$–$0$.`],
    ["ii", r`<b>Minimali $[1]_9$, massimali $[0]_9$</b>; né minimo né massimo.`],
    ["iii", r`<b>No</b>: due minimali non hanno minoranti comuni.`],
    ["iv", r`<b>No</b>: gli elementi di una catena hanno resti diversi, e i resti sono $9$.`],
    ["v", r`I resti: $10\mapsto1$; $2,20\mapsto2$; $13,22,40\mapsto4$; $5,50\mapsto5$; $18\mapsto0$. In basso $10$, coperto da $2,20,5,50$; $2$ e $20$ coperti da $13,22,40$; questi e $5,50$ coperti da $18$.`, r`10<2 10<20 10<5 10<50 2<13 2<22 2<40 20<13 20<22 20<40 13<18 22<18 40<18 5<18 50<18`],
    ["vi", r`<b>No</b>: $2$ e $20$ hanno tre maggioranti minimali.`],
    ["vii", r`<b>$x=2$</b> (o $20$). <b>Complementato</b>: $5$ è un complemento di tutti quelli del ramo di $20$, e $50$ lo è di $5$. <b>Non distributivo</b>, perché i complementi non sono unici; non booleano.`]]);
  A("15-11-16", 3, "op", ["op-prop", "op-parti", "ar-inv", "ar-eucl"], "Il gruppo delle terne con estremi invertibili", r`In $\Z_{10}^3$: $(a,b,c)*(x,y,z)=(ax,ay+bz,cz)$, associativa; $K$: terne con $a,c\in\mathcal U(\Z_{10})$.`, [
    ["i", r`<b>Neutro $(\ba1,\ba0,\ba1)$.</b> Non commutativo: $(\ba1,\ba0,\ba0)*(\ba0,\ba1,\ba0)=(\ba0,\ba1,\ba0)$, nell'altro ordine viene $(\ba0,\ba0,\ba0)$.`],
    ["ii", r`<b>$4\cdot10\cdot4=160$.</b>`],
    ["iii", r`Prodotti di invertibili sono invertibili, quindi $ax$ e $cz$ lo sono.`],
    ["iv", r`Il neutro sta in $K$, e l'inversa di $(a,b,c)$ è <b>$(a^{-1},-a^{-1}bc^{-1},c^{-1})$</b>, che sta in $K$.`],
    ["v", r`Euclide: $10=7+3$, $7=2\cdot3+1$, quindi $1=3\cdot7-2\cdot10$ e $\ba7^{-1}=\ba3$. $-3\cdot5\cdot3=-45\equiv_{10}5$: <b>$(\ba3,\ba5,\ba3)$</b>.`]]);

  // ==================== 14 dicembre 2015 ====================
  A("15-12-14", 1, "op", ["op-anelli", "ar-inv"], "Invertibili e divisori dello zero", r`In $\Z_{10}$, in $\Z_m$ e in un anello unitario qualunque.`, [
    ["i", r`<b>Invertibili $\ba1,\ba3,\ba7,\ba9$; divisori dello zero $\ba2,\ba4,\ba5,\ba6,\ba8$.</b>`],
    ["ii", r`<b>No</b>: in $\Z_m$ ogni elemento non nullo è invertibile o divisore dello zero, quindi $m=7+3+1=11$; ma $\Z_{11}$ è un campo e ha $10$ invertibili.`],
    ["iii", r`<b>No</b>: $1_A$ non è un divisore dello zero, perché $1_A\cdot b=b$.`]]);
  A("15-12-14", 2, "or", ["fn-is", "ct-str", "or-ver", "or-min", "or-inf", "or-hasse", "or-ret"], "Leggere un numero al contrario", r`$N=\N\meno10\N$; $\alpha(x)$ si ottiene invertendo le cifre; $x\,\sigma\,y$ se $x\le y$ e $\alpha(x)\le\alpha(y)$.`, [
    ["i", r`<b>Tutti e due</b>: $\alpha(\alpha(x))=x$, quindi $\alpha$ è biettiva e inversa di sé stessa.`],
    ["ii", r`Della forma $aba$, con $a\ne0$: <b>$9\cdot10=90$</b>.`],
    ["iii", r`<b>No</b>: $12$ e $21$.`],
    ["iv", r`<b>Minimo $1$</b>, unico minimale; <b>nessun massimale</b>, per il punto (v).`],
    ["v", r`(a) $x$ e $\alpha(x)$ hanno lo stesso numero di cifre, perché l'ultima cifra non è $0$: con meno cifre sono minori tutti e due. (b) $x$ non finisce per $0$, quindi $x-1$ e $x$ differiscono solo nell'ultima cifra; al contrario è la prima, e $\alpha(x-1)<\alpha(x)$.`],
    ["vi", r`Serve $x\le14$ e $\alpha(x)\le22$: <b>$1,2,\dots,9,11,12$</b> ($13$ no, $\alpha(13)=31$). <b>$\inf=12$.</b>`],
    ["vii", r`<b>Coperture</b>: $11$–$16$, $11$–$23$, $16$–$27$, $23$–$27$, $23$–$35$, $27$–$37$, $35$–$37$. È una griglia $3\times2$, quindi già un reticolo: <b>$h=1$</b> aggiunge solo un minimo più in basso, e resta un reticolo.`]]);
  A("15-12-14", 3, "op", ["op-anelli", "ar-inv", "op-parti"], "I «numeri complessi» su ℤ₅", r`In $\Z_5\times\Z_5$: somma per coordinate e $(a,b)*(x,y)=(ax-by,ay+bx)$.`, [
    ["i", r`$(\Z_5\times\Z_5,\oplus)$ è un gruppo abeliano con zero $(\ba0,\ba0)$; la distributività si controlla sviluppando i conti: $a(x+x')-b(y+y')$ e $a(y+y')+b(x+x')$.`],
    ["ii", r`$(\ba0,\ba1)*(x,y)=(-y,x)$: <b>solo $s=(\ba1,\ba0)$</b>.`],
    ["iii", r`<b>Sì, unità $(\ba1,\ba0)$</b>: è l'unico candidato, e funziona con tutti.`],
    ["iv", r`<b>$(\ba0,\ba1)$ invertibile, con inverso $(\ba0,\ba4)$</b>, quindi non è un divisore dello zero. <b>$(\ba1,\ba2)$ è un divisore dello zero</b>: $(\ba1,\ba2)*(\ba1,\ba3)=(\ba1-\ba6,\ba3+\ba2)=(\ba0,\ba0)$; quindi non è invertibile.`],
    ["v", r`<b>Né l'uno né l'altro</b>, per il punto (iv).`],
    ["vi", r`<b>Chiusa per tutte e due</b>: $(a,\ba0)*(x,\ba0)=(ax,\ba0)$. <b>È un campo</b>, copia di $\Z_5$.`]]);
})();
