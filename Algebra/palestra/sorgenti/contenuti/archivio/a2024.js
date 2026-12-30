/* Archivio spiegato: prove del 2024. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 15 gennaio 2024 ====================
  A("24-01-15", 1, "lg", ["lg-neg"], "Negare senza frecce", r`Negare $\exists y\big(\forall x\big((\varphi(x)\land\psi(y))\to(\psi(y)\to\theta(x))\big)\big)$ senza usare l'implicazione.`, [
    ["", r`<b>$\forall y\,\exists x\,(\varphi(x)\land\psi(y)\land\neg\theta(x))$.</b> Da fuori: $\exists$ diventa $\forall$, $\forall$ diventa $\exists$. Poi si nega la freccia esterna: ipotesi vera, $\varphi(x)\land\psi(y)$, e tesi falsa, cioè $\psi(y)\land\neg\theta(x)$. $\psi(y)$ compare due volte e si scrive una volta sola.`]]);
  A("24-01-15", 2, "eq", ["eq-par"], "Una partizione di ℤ con 1024 blocchi", r`Definizione di partizione, teorema fondamentale, e una partizione di $\Z$ di cardinalità $2^{10}$.`, [
    ["teoria", r`Una <b>partizione</b> di $a$ è un insieme di parti non vuote di $a$, a due a due disgiunte, con unione $a$. Il <b>teorema fondamentale</b> dice che $\sim\ \mapsto a/{\sim}$ è una corrispondenza biunivoca tra le relazioni di equivalenza in $a$ e le partizioni di $a$.`],
    ["esempio", r`<b>$\Z_{1024}$</b>, l'insieme delle classi di resto modulo $1024=2^{10}$. Quando serve una partizione di $\Z$ con $m$ blocchi, le congruenze la danno subito: $|\Z_m|=m$.`]]);
  A("24-01-15", 3, "ct", ["ct-ind", "ct-parti"], "Quando n! supera 2ⁿ", r`Trovare i naturali con $2^n<n!$, e gli insiemi finiti con $|\pw(a)|<|\mathrm{Sym}(a)|$.`, [
    ["n", r`<b>$n\ge4$.</b> I primi casi si provano a mano: per $n=0,1,2,3$ si ha $1,2,4,8$ contro $1,1,2,6$, e la disuguaglianza è falsa; $2^4=16<24=4!$. Poi <b>induzione</b> da $4$: se $2^n<n!$ allora $2^{n+1}=2\cdot2^n<2\cdot n!\le(n+1)\cdot n!=(n+1)!$.`],
    ["a", r`<b>Quelli con almeno $4$ elementi</b>: se $|a|=n$, $|\pw(a)|=2^n$ e le permutazioni di $a$ sono $n!$.`]]);

  // ==================== 15 febbraio 2024 ====================
  A("24-02-15", 1, "lg", ["lg-quant"], "Esiste-per ogni e per ogni-esiste", r`$A$: $\exists x(\forall y(\theta(x,y)))$ e $B$: $\forall y(\exists x(\theta(x,y)))$ sono equivalenti?`, [
    ["", r`<b>No.</b> $A\Rightarrow B$ vale sempre: l'$x$ che va bene per tutti gli $y$ va bene per ciascuno. Il viceversa no: con $\theta(x,y)$ uguale a «$x=y$», in $\N$, $B$ è vera (si prende $x=y$) e $A$ è falsa (nessun numero è uguale a tutti).`]]);
  A("24-02-15", 2, "ct", ["ct-app", "fn-teo"], "Quante applicazioni tra insiemi con 25 e 32 elementi", r`$|a|=25$, $|b|=32$: applicazioni $a\to b$, iniettive, suriettive.`, [
    ["", r`<b>$32^{25}$; $\ \frac{32!}{7!}$; $\ 0$.</b> Applicazioni: $32$ scelte per ognuno dei $25$ elementi. Iniettive: le scelte calano, $32\cdot31\cdots8$, che sono $25$ fattori. Suriettive: l'immagine ha al più $25$ elementi, meno di $32$.`]]);
  A("24-02-15", 4, "op", ["op-anelli", "ar-inv"], "Un anello con lo zero spostato in 25", r`In $\Z_{100}$: $a\oplus b=a+b-\ba{25}$, $a*b=\ba7ab+\ba{25}(a+b)$; che $*$ sia associativa è dato per noto.`, [
    ["i", r`Servono tre cose. <b>$(\Z_{100},\oplus)$ è un gruppo abeliano</b>: neutro $\ba{25}$, opposto di $a$ è $\ba{50}-a$, e $(a\oplus b)\oplus c=a+b+c-\ba{50}$. <b>$*$ è commutativa</b>: la formula è simmetrica. <b>Distributiva</b>: $a*(b\oplus c)$ e $(a*b)\oplus(a*c)$ differiscono di $-\ba{200}a-\ba{600}=\ba0$.`],
    ["ii", r`$a*\ba4=\ba{53}a+\ba{100}=\ba{53}a$, e $53\cdot17=901\equiv_{100}1$: <b>solo $a=\ba{68}$</b>. È quindi l'unico candidato a unità, e funziona: $\ba{68}*b=\ba{501}b+\ba{1700}=b$. <b>Unitario, con unità $\ba{68}$.</b>`],
    ["iii", r`Attenzione: qui lo zero è $\ba{25}$ e l'uno è $\ba{68}$. Conta il coefficiente $\ba7a+\ba{25}$ di $x$ in $a*x$: vale $\ba{25}$, $\ba{32}$, $\ba{39}$. <b>$\ba2$ è invertibile e cancellabile</b>, non è un divisore dello zero ($39$ è coprimo con $100$); <b>$\ba0$ e $\ba1$ no: sono divisori dello zero</b>, perché $\ba0*\ba1=\ba{25}$. Idempotenti: $a*a=\ba7a^2+\ba{50}a$ vale $\ba0$, $\ba{57}$, $\ba{28}$, quindi <b>solo $\ba0$</b>.`]]);

  // ==================== 16 marzo 2024 ====================
  A("24-03-16", 1, "lg", ["lg-forme"], "Guardare la tesi, non tutta la forma", r`$\big((p\Rightarrow r)\Leftrightarrow(s\lor\neg q)\big)\Longrightarrow\big((s\land q)\Rightarrow(s\lor q)\big)$.`, [
    ["", r`<b>È una tautologia.</b> La tesi $(s\land q)\Rightarrow(s\lor q)$ è sempre vera (se sono vere tutte e due, lo è almeno una), e un'implicazione con la tesi sempre vera è sempre vera. L'ipotesi non serve guardarla.`]]);
  A("24-03-16", 2, "ar", ["fn-is", "ar-inv"], "30a + b modulo 45", r`$f(a,b)=30a+b$ da $\Z\times\Z$ in $\Z$; $T=\{60,\dots,70\}$.`, [
    ["i", r`<b>Non iniettiva</b>: $f(1,0)=30=f(0,30)$. <b>Suriettiva</b>: $f(0,b)=b$.`],
    ["ii", r`$[30a+b]_{45}$ è invertibile se e solo se $30a+b$ non è divisibile né per $3$ né per $5$. $30a$ lo è per tutti e due, quindi decide solo $b$: <b>$S=\N\times\{61,62,64,67,68\}$</b>.`],
    ["iii", r`Il minimo di $a+b$ si ha con <b>$a=0$, $b=61$</b>. $[61]_{45}=[16]_{45}$ e $16\cdot31=496=11\cdot45+1$: l'inverso è <b>$[31]_{45}$</b>.`]]);
  A("24-03-16", 3, "op", ["op-anelli", "op-parti", "ar-inv"], "Il prodotto ℤ₄ × ℤ₆", r`$R=\Z_4\times\Z_6$ con le operazioni componente per componente.`, [
    ["i", r`<b>$24$</b>, cioè $4\cdot6$.`],
    ["ii", r`Tutto si legge sulle componenti. <b>Zero</b> $(\ba0,\ba0)$, <b>unità</b> $(\ba1,\ba1)$. <b>Invertibili</b>: tutte e due le componenti invertibili, $\{\ba1,\ba3\}\times\{\ba1,\ba5\}$, sono $4$. <b>Divisori dello zero</b>: gli altri $20$ (in un anello finito chi non è invertibile lo è). <b>Idempotenti</b>: $\{\ba0,\ba1\}\times\{\ba0,\ba1,\ba3,\ba4\}$, sono $8$.`],
    ["iii", r`Le radici di $x^2-x$ sono gli elementi con $x^2=x$: <b>gli $8$ idempotenti</b> del punto (ii). Per rispondere non serve sapere niente di polinomi.`],
    ["iv", r`$n1_R=([n]_4,[n]_6)$ è zero se $4\mid n$ e $6\mid n$: <b>$\mcm(4,6)=12$</b>.`],
    ["v", r`<b>No</b>: $(\ba1,\ba0)(\ba0,\ba1)=0_R$.`],
    ["vi", r`<b>Sì</b>: $\ba3+\ba3=\ba0$ e $\ba3\cdot\ba3=\ba9=\ba3$ in $\Z_6$. $(M,+,\cdot)$ è un <b>anello commutativo unitario</b> con unità $(\ba1,\ba3)$. È un sottoanello di $R$, ma non unitario: la sua unità non è $1_R$.`],
    ["vii", r`a) <b>Sì, $(\ba1,\ba3)$</b>, perché $\ba3\cdot\ba0=\ba0$ e $\ba3\cdot\ba3=\ba3$. b) <b>Monoide commutativo</b>, non gruppo: $(\ba0,\ba0)$ non è invertibile.`]]);
  A("24-03-16", 4, "or", ["or-ver", "or-min", "or-inf", "or-ret", "or-costr", "or-hasse"], "Multipli dispari", r`In $\N$: $a\,\rho\,b\sse b-a\in2a\N$.`, [
    ["prima", r`Si traduce: $b=a+2ak=a(2k+1)$, cioè <b>$b$ è $a$ per un numero dispari</b>. È d'ordine: $a=a\cdot1$; il prodotto di due dispari è dispari (transitiva); $a\,\rho\,b$ e $b\,\rho\,a$ danno $a\mid b$ e $b\mid a$, quindi $a=b$.`],
    ["i", r`$12=a\cdot c$ con $c$ dispari: $c=1$ o $c=3$. <b>$\{12,4\}$</b>.`],
    ["ii", r`$b=2^km$ con $m$ dispari ha sotto di sé $2^k$. <b>Minimali: le potenze di $2$ (con $1$) e $0$. Massimale solo $0$</b>: se $a\ne0$, $a\,\rho\,3a$; invece $0$ è in relazione solo con sé stesso, perché $0-a$ non è un naturale $2ak$ se $a>0$. Né minimo né massimo.`],
    ["iii", r`<b>No</b>: $1$ e $2$ sono minimali, senza minoranti comuni.`],
    ["iv", r`<b>Crescente sì</b>: se $b$ è un multiplo dispari di $a$, è un multiplo. <b>Isomorfismo no</b>: $1\mid2$ ma non $1\,\rho\,2$, quindi l'inversa non è crescente.`],
    ["v", r`Gli elementi di $S$ sono tutti dispari, quindi su $S$ la relazione è la divisibilità ($105^2=3^2\cdot5^2\cdot7^2$). <b>Coperture</b>: $1$–$3$, $1$–$5$, $3$–$9$, $3$–$21$, $3$–$75$, $5$–$45$, $5$–$75$, $9$–$45$, $21$–$105^2$, $45$–$105^2$, $75$–$105^2$. <b>Non è un reticolo</b>: $3$ e $5$ hanno i maggioranti minimali $45$ e $75$ (manca $15$). Quindi le altre domande cadono.`]]);
  A("24-03-16", 5, "eq", ["eq-par", "eq-cla"], "Ricostruire un'equivalenza dagli indizi", r`$a=\{0,\dots,7\}$: trovare le equivalenze $\rho$ con $0\,\rho\,7$, $1\,\rho\,4$, $\{3,4,7\}\subseteq[2]_\rho$ e $3\,\rho\,1\Rightarrow5\,\rho\,0$.`, [
    ["i", r`Una relazione binaria in $a$ è una terna $(a,a,g)$ con $g\subseteq a\times a$. Si ragiona sulle classi: $2,3,4,7$ stanno insieme; con $4$ entra $1$, con $7$ entra $0$. Ora $3\,\rho\,1$ è vero, quindi deve esserlo $5\,\rho\,0$: entra anche $5$. Resta libero solo $6$: <b>due relazioni</b>, quella totale e quella con classi $\{0,1,2,3,4,5,7\}$ e $\{6\}$.`],
    ["ii", r`<b>$p_1=\{a\}$ e $p_2=\{\{0,1,2,3,4,5,7\},\{6\}\}$.</b>`]]);

  // ==================== 22 aprile 2024 ====================
  A("24-04-22", 1, "eq", ["eq-par", "eq-cla"], "Partizioni in due blocchi e somma delle cifre", r`$T=\{13,24,202,1104,110211\}$; $a\,\alpha\,b$ se hanno la stessa somma delle cifre.`, [
    ["i", r`Teorema: $\sim\ \mapsto T/{\sim}$ è biettiva tra le relazioni di equivalenza in $T$ e le partizioni di $T$.`],
    ["ii", r`<b>$2^4-1=15$.</b> Si fissa un elemento e si sceglie chi sta con lui tra gli altri quattro ($2^4$ modi), togliendo il caso in cui ci stanno tutti: resterebbe un blocco solo.`],
    ["iii", r`Le somme sono $4,6,4,6,6$: <b>$T/\alpha=\{\{13,202\},\{24,1104,110211\}\}$</b>. $\alpha$ è il nucleo di «somma delle cifre».`]]);
  A("24-04-22", 2, "or", ["fn-im", "fn-is", "or-val", "or-min", "or-ret", "or-hasse", "or-dis", "or-sotto"], "Le potenze aᵇ ordinate per divisibilità", r`$f(a,b)=a^b$ da $\N\times\N^*$ in $\N$; $(a,b)\,\tau\,(c,d)$ se sono uguali o $a^b$ è un divisore proprio di $c^d$.`, [
    ["i", r`$\im{f}(\N\times\N^*)=\N$, perché $f(a,1)=a$; $\im{f}(\varnothing)=\varnothing=\ant{f}(\varnothing)$; <b>$\ant{f}(\{1\})=\{1\}\times\N^*$</b> (l'esponente non è mai $0$); <b>$\ant{f}(\{5\})=\{(5,1)\}$</b>, perché $5$ non è una potenza di un altro naturale.`],
    ["ii", r`<b>Suriettiva, non iniettiva</b>: $f(1,1)=f(1,2)$. Quindi non biettiva.`],
    ["iii", r`Un insieme ordinato è un <b>reticolo</b> se ogni coppia di elementi ha estremo inferiore ed estremo superiore.`],
    ["iv", r`<b>Minimali le coppie $(1,b)$</b> (valore $1$), <b>massimali le coppie $(0,b)$</b> (valore $0$, multiplo di tutti). Sono infinite in tutti e due i casi: né minimo né massimo. <b>Non è un reticolo</b>: $(1,1)$ e $(1,2)$ non hanno minoranti comuni.`],
    ["v", r`I valori sono $4,4,8,36,16,144$. $(4,1)$ e $(2,2)$ stanno sotto $(2,3)$ e $(6,2)$; $(2,3)$ sotto $(4,2)$; $(4,2)$ e $(6,2)$ sotto $(12,2)$.`, r`(4,1)<(2,3) (4,1)<(6,2) (2,2)<(2,3) (2,2)<(6,2) (2,3)<(4,2) (4,2)<(12,2) (6,2)<(12,2)`],
    ["vi", r`<b>Non è un reticolo</b>: $(4,1)$ e $(2,2)$ sono due minimali. Togliendone uno, <b>per esempio $(4,1)$</b>, restano i valori $4,8,16,36,144$: è il <b>pentagonale</b>, quindi reticolo complementato, non distributivo, non booleano.`]]);
  A("24-04-22", 3, "op", ["op-prop", "op-parti"], "3a + 4b in ℤ₆", r`In $\Z_6$: $a*b=\ba3a+\ba4b$.`, [
    ["i", r`Un <b>semigruppo</b> è un insieme non vuoto con un'operazione associativa. $(a*b)*c=\ba9a+\ba{12}b+\ba4c$ e $a*(b*c)=\ba3a+\ba{12}b+\ba{16}c$: ridotte modulo $6$ fanno tutte e due $\ba3a+\ba4c$.`],
    ["ii", r`<b>Né monoide né commutativo.</b> $\ba1*\ba0=\ba3$, $\ba0*\ba1=\ba4$. A destra: con $a=\ba0$ serve $\ba4r=\ba0$, con $a=\ba1$ serve $\ba4r=\ba4$: impossibile. A sinistra: con $b=\ba0$ serve $\ba3l=\ba0$, con $b=\ba1$ serve $\ba3l=\ba3$.`],
    ["iii", r`Quattro conti: $\ba0*\ba0=\ba0$, $\ba0*\ba3=\ba{12}=\ba0$, $\ba3*\ba0=\ba9=\ba3$, $\ba3*\ba3=\ba{21}=\ba3$. <b>Il risultato è sempre il primo operando</b>: la parte è stabile.`]]);
  A("24-04-22", 6, "lg", ["lg-forme"], "Quale delle due è una tautologia", r`(i) $(\varphi\land\neg(\neg\theta\lor\neg\delta))\leftrightarrow(\varphi\land\theta\land\delta)$; (ii) $(\varphi\land\neg(\neg\theta\lor\neg\delta))\leftrightarrow(\varphi\land(\theta\lor\delta))$.`, [
    ["", r`<b>Solo la prima.</b> De Morgan: $\neg(\neg\theta\lor\neg\delta)$ è $\theta\land\delta$, e la (i) diventa un'uguaglianza. Nella (ii) con $\varphi,\theta$ vere e $\delta$ falsa a sinistra viene falso, a destra vero.`]]);

  // ==================== 13 giugno 2024 ====================
  A("24-06-13", 1, "in", ["in-id", "op-bool"], "Differenza simmetrica, distributività e anelli booleani", r`$a\mathbin{\overline{\triangle}}b=(a\cap b)\cup\big((S\meno a)\cap(S\meno b)\big)$ in $\pw(S)$.`, [
    ["i", r`<b>Sì</b>: $a\cap(b\triangle c)=(a\cap b)\triangle(a\cap c)$. Un elemento di $a$ sta in tutti e due i membri se e solo se è in uno solo tra $b$ e $c$; un elemento fuori da $a$ non sta in nessuno dei due.`],
    ["ii", r`<b>No.</b> Con $a=\{1\}$ e $b=c=\varnothing$: $a\cup(b\triangle c)=\{1\}$, invece $(a\cup b)\triangle(a\cup c)=\varnothing$.`],
    ["iii", r`Un anello è <b>booleano</b> se è unitario e $x^2=x$ per ogni $x$. $a\mathbin{\overline{\triangle}}b$ è il complemento di $a\triangle b$: passare ai complementi trasforma $\triangle$ in $\overline{\triangle}$ e $\cap$ in $\cup$. Quindi $x\mapsto S\meno x$ è un isomorfismo da $(\pw(S),\triangle,\cap)$, che è un anello booleano, a $(\pw(S),\overline{\triangle},\cup)$: <b>sì, è un anello booleano</b>, con zero $S$ e unità $\varnothing$.`],
    ["iv", r`<b>No</b>, nell'ordine scritto (se $S\ne\varnothing$): la prima operazione deve dare un gruppo, e in $(\pw(S),\cap)$, che ha neutro $S$, $\varnothing$ non è invertibile. Lo è $(\pw(S),\triangle,\cap)$, da cui l'algebra di Boole con $x\land y=x\cap y$, $x\lor y=x\triangle y\triangle(x\cap y)=x\cup y$ e $x'=S\triangle x=S\meno x$.`]]);
  A("24-06-13", 2, "or", ["fn-im", "fn-is", "or-val", "or-min", "or-inf", "or-hasse", "or-ret"], "Il massimo degli esponenti", r`$T=\N\meno\{0,1\}$; $f(a)$ è il massimo esponente nella scomposizione di $a$ in primi; $a\,\sigma\,b\sse(a=b\lor f(a)<f(b))$.`, [
    ["i", r`$\ant{f}(\{0\})=\varnothing$, perché ogni $a\ge2$ ha un esponente almeno $1$; $\ant{f}(\{3\})$: i numeri divisibili per il cubo di un primo e per nessuna quarta potenza di un primo ($8$, $24$, $54$…); $\im{f}(\{3\})=\{f(3)\}=\{1\}$.`],
    ["ii", r`<b>Né iniettiva né suriettiva</b>: $f(2)=f(3)$, e $0$ non si raggiunge.`],
    ["iii", r`<b>Minimali i numeri con $f=1$</b>, cioè i prodotti di primi distinti: sono infiniti, niente minimo. <b>Nessun massimale</b>: $f(2^k)=k$ supera qualunque valore.`],
    ["iv", r`$f(8)=f(54)=3$. Per $R$ e $S$, con un elemento solo, l'inf è l'elemento stesso: <b>$\inf R=8$, $\inf S=54$</b>; i minoranti sono quell'elemento e tutti gli $a$ con $f(a)\le2$. Per $U$ i minoranti sono <b>gli $a$ con $f(a)\le2$</b>: quelli con $f(a)=2$ sono infiniti ($4$, $9$…) e non confrontabili, quindi <b>$\inf U$ non esiste</b>.`],
    ["v", r`I valori sono $2,4,2,1,5,4$: $70$; sopra $12$ e $18$; sopra $16$ e $10000$; in cima $243$. <b>$L$ non è un reticolo</b>: $12$ e $18$ hanno i maggioranti minimali $16$ e $10000$. <b>$L\meno\{12\}$ sì</b>: resta la sola coppia $16$, $10000$, con inf $18$ e sup $243$.`, r`70 | 12 18 | 16 10000 | 243`]]);
  A("24-06-13", 3, "op", ["op-prop", "ar-eq"], "5ab + a + b in ℤ₁₀", r`In $\Z_{10}$: $a*b=\ba5ab+a+b$, che è un semigruppo commutativo.`, [
    ["i", r`<b>Sì, $\ba0$</b>: $a*\ba0=a$.`],
    ["ii", r`<b>$\ba2$ e $\ba7$.</b> $\ba3*b=\ba{16}b+\ba3=\ba5$ dà $6b\equiv_{10}2$; $\mcd(6,10)=2$ divide $2$, quindi $3b\equiv_51$ e $b\equiv_52$: due classi modulo $10$.`],
    ["iii", r`<b>$\ba0$ e $\ba5$.</b> $a*a=a$ è $\ba5a^2+a=\ba0$, cioè $a(5a+1)\equiv_{10}0$. $5$ divide il prodotto e non $5a+1$, quindi divide $a$: restano da provare $\ba0$ e $\ba5$, e vanno bene tutti e due.`]]);
  A("24-06-13", 5, "eq", ["eq-cla", "lg-quant"], "Leggere formule sulle classi", r`$E$ è l'insieme delle relazioni di equivalenza in $\N$. Vero o falso?`, [
    ["i", r`<b>Vero</b>: ogni $n$ sta nella sua classe $[n]_\alpha$.`],
    ["ii", r`<b>Vero</b>: le classi non sono mai vuote.`],
    ["iii", r`<b>Vero</b>: due classi diverse sono disgiunte, quindi $n$ sta in una sola.`],
    ["iv", r`<b>Falso</b>: vorrebbe dire che ogni classe ha un solo elemento, e questo vale solo per l'uguaglianza.`],
    ["v", r`<b>Vero</b>: $[0]_\alpha$ e $[0]_\beta$ hanno in comune $0$.`]]);

  // ==================== 15 luglio 2024 ====================
  A("24-07-15", 1, "or", ["or-hasse", "or-ret", "or-inf", "or-min", "or-sotto"], "Coppie di interi in cui tutto divide tutto", r`$A$ è l'insieme delle parti di $\Z$ con due elementi; $a\,\sigma\,b$ se $a=b$ o ogni elemento di $a$ divide ogni elemento di $b$. $B=\{\{0,12\},\{0,16\},\{1,2\},\{2,4\},\{2,8\},\{4,6\}\}$.`, [
    ["i", r`$\{1,2\}$ sta sotto a tutti; $\{2,4\}$ sotto $\{0,12\}$ e $\{0,16\}$; $\{2,8\}$ solo sotto $\{0,16\}$ ($8\nmid12$); $\{4,6\}$ solo sotto $\{0,12\}$ ($6\nmid16$). <b>Non è un reticolo</b>: $\{0,12\}$ e $\{0,16\}$ sono due massimali, senza maggioranti comuni.`, r`{1,2}<{2,4} {1,2}<{2,8} {1,2}<{4,6} {2,4}<{0,12} {2,4}<{0,16} {2,8}<{0,16} {4,6}<{0,12}`],
    ["ii", r`<b>$4$ elementi</b>, per esempio $\{\{1,2\},\{2,4\},\{2,8\},\{0,16\}\}$: minimo, massimo e due elementi in mezzo, l'uno complemento dell'altro. Con $5$ non si può: uno tra $\{0,12\}$ e $\{0,16\}$ va tolto, e allora uno tra $\{2,8\}$ e $\{4,6\}$ resta senza niente sopra.`],
    ["iii", r`Per stare sotto $\{1,4\}$ senza esserlo servono due divisori di $1$: i <b>minoranti</b> sono $\{1,4\}$ e $\{-1,1\}$. <b>$\inf=\{-1,1\}$</b>. I maggioranti di tutti e due sono le coppie di multipli di $12$, e <b>$\sup=\{-12,12\}$</b>, che divide tutte le altre.`],
    ["iv", r`<b>Minimo $\{-1,1\}$.</b> <b>Massimali le coppie che contengono $0$</b>: $0$ divide solo $0$. Ce ne sono infinite, niente massimo. Una coppia $\{x,y\}$ senza lo $0$ sta sotto $\{0,2xy\}$.`],
    ["v", r`<b>No</b>: ci vorrebbe un maggiorante comune di $\{0,12\}$ e $\{0,16\}$, che in $A$ sono massimali.`]]);
  A("24-07-15", 3, "ct", ["ct-parti"], "Parti di un insieme con 13 elementi", r`$|S|=13$, $h\in S$.`, [
    ["a", r`<b>$\binom{13}8$</b>, uguale a $\binom{13}5$.`],
    ["b", r`<b>$0$</b>: una parte di $S$ ha al più $13$ elementi.`],
    ["c", r`<b>$\binom{12}6$</b>: $h$ è già preso, ne restano $6$ da scegliere tra gli altri $12$.`],
    ["d", r`<b>$2^{169}$</b>: sono le parti di $S\times S$, che ha $13^2$ elementi.`]]);
  A("24-07-15", 4, "op", ["op-prop"], "La stessa formula in tre insiemi", r`$a*b=3a+b$ in $\Z$, $\Z_6$ e $\Z_3$.`, [
    ["prima", r`$(a*b)*c=9a+3b+c$ e $a*(b*c)=3a+3b+c$: differiscono di $6a$. $1*0=3$ e $0*1=1$, quindi non è mai commutativa.`],
    ["ℤ", r`$6a\ne0$: non è associativa, <b>nessuna struttura</b>. Neutro a sinistra: $3l+b=b$ dà solo <b>$l=0$</b>.`],
    ["ℤ₆", r`$\ba6a=\ba0$: <b>semigruppo</b>. Neutri a sinistra: $\ba3l=\ba0$, cioè <b>$\ba0,\ba2,\ba4$</b>.`],
    ["ℤ₃", r`Diventa $a*b=b$: <b>semigruppo</b> in cui <b>tutti</b> sono neutri a sinistra.`],
    ["destra", r`<b>Nessun neutro a destra</b>, in nessuno dei tre: servirebbe $r=-2a$ per ogni $a$, e $r$ cambierebbe con $a$. Quindi nessuno è un monoide.`]]);
  A("24-07-15", 5, "eq", ["fn-im", "fn-is", "eq-cla"], "La somma dei primi fino a n", r`$S=\N\meno\{0,1\}$ e $f(n)$ è la somma dei primi $\le n$; $\Re$ è il nucleo di $f$.`, [
    ["i", r`<b>$\ant{f}(\{10\})=\{5,6\}$; $\ant{f}(\{11\})=\varnothing$.</b> $f$ cambia solo quando $n$ è primo: i valori sono $2$, $5$, $10$, $17$, $28$, $41$, $58$, $77$…`],
    ["ii", r`<b>Nessuna delle tre</b>: $f(3)=f(4)=5$, e $11$ non si raggiunge.`],
    ["iii", r`$f(8)=17$, valore che parte da $7$ e resta fino al primo successivo, $11$: <b>$\{7,8,9,10\}$</b>.`],
    ["iv", r`<b>Infinito</b>: c'è una classe per ogni primo, e i primi sono infiniti.`],
    ["v", r`<b>No</b>: ogni relazione di equivalenza è riflessiva.`],
    ["vi", r`<b>$\{10\}$, $\{11,12\}$, $\{13,14,15,16\}$, $\{17,18\}$, $\{19,20\}$: $5$ classi.</b> $7,8,9$ hanno lo stesso valore di $10$ ma non stanno in $T$.`]]);

  // ==================== 10 settembre 2024 ====================
  A("24-09-10", 1, "lg", ["lg-forme"], "L'implicazione non è associativa", r`$(p\Rightarrow(q\Rightarrow r))\Leftrightarrow((p\Rightarrow q)\Rightarrow r)$.`, [
    ["", r`<b>Non è una tautologia.</b> Con $p,q,r$ tutte false: a sinistra l'ipotesi è falsa, quindi vero; a destra $p\Rightarrow q$ è vera e $r$ è falsa, quindi falso. Quando una forma sembra «troppo simmetrica», prova le righe con $p$ falsa.`]]);
  A("24-09-10", 2, "op", ["op-prop", "op-parti", "ar-eq"], "a + 9b in ℤ₁₂", r`In $\Z_{12}$: $a*b=a+\ba9b$.`, [
    ["i", r`<b>Semigruppo non commutativo.</b> $(a*b)*c=a+\ba9b+\ba9c$, $a*(b*c)=a+\ba9b+\ba{81}c$ e $\ba{81}=\ba9$. $\ba1*\ba0=\ba1$, $\ba0*\ba1=\ba9$. Il neutro manca (punto ii).`],
    ["ii", r`<b>$D=\{\ba0,\ba4,\ba8\}$</b>: $\ba9r=\ba0$ se e solo se $4\mid r$. <b>$S=\varnothing$</b>: con $b=\ba0$ serve $l=\ba0$, ma $\ba0*\ba1=\ba9$. $D\cup S=D$ è <b>stabile</b>: lì $a*b=a$.`],
    ["iii", r`<b>Sì, gruppo abeliano.</b> In $T=\{\ba0,\ba3,\ba6,\ba9\}$ si ha $\ba9b=b$ ($9\cdot3=27\equiv_{12}3$): l'operazione coincide con la somma, e $(T,+)$ è un gruppo.`],
    ["iv", r`(a) $9x\equiv_{12}-6\equiv_{12}6$; $\mcd(9,12)=3$ divide $6$: $3x\equiv_42$, <b>$x\in\{\ba2,\ba6,\ba{10}\}$</b>. (b) $9x\equiv_{12}-4\equiv_{12}8$ e $3\nmid8$: <b>nessuna soluzione</b>.`]]);
  A("24-09-10", 4, "or", ["or-ver", "or-hasse", "or-inf", "or-ret"], "a divide 7b", r`In $X\subseteq\Z$: $a\,\rho_X\,b\sse a\mid7b$. $A=\{0,1,2,8,14,49,88\}$, $B=\{0,1,2,-3,11,132,330,49\}$.`, [
    ["i", r`In <b>$A$ cade l'antisimmetria</b>: $2\mid7\cdot14$ e $14\mid7\cdot2$. In <b>$B$</b> gli elementi diversi da $0$ e $49$ non sono divisibili per $7$: per loro $a\mid7b$ equivale ad $a\mid b$, e $49\mid7b$ solo per $b=0$ e $b=49$. Quindi <b>$\rho_B$ è la divisibilità</b>, che su $B$ è d'ordine perché non ci sono due elementi opposti. $S=B$.`],
    ["ii", r`$132=2^2\cdot3\cdot11$, $330=2\cdot3\cdot5\cdot11$. <b>Coperture</b>: $1$–$2$, $1$–$-3$, $1$–$11$, $1$–$49$, $2$–$132$, $2$–$330$, $-3$–$132$, $-3$–$330$, $11$–$132$, $11$–$330$, $132$–$0$, $330$–$0$, $49$–$0$.`],
    ["iii", r`<b>$\inf\{2,49\}=1$, $\sup\{2,49\}=0$</b>: non hanno altri minoranti né maggioranti comuni.`],
    ["iv", r`<b>Non è un reticolo</b>: $2$ e $-3$ hanno i maggioranti minimali $132$ e $330$.`]]);

  // ==================== 11 ottobre 2024 ====================
  A("24-10-11", 1, "lg", ["lg-neg"], "Negare un «esiste» con una freccia dentro", r`Negare $\exists x\big((p\lor q)\to(\forall y(r\to s))\big)$ senza iniziare con $\neg$ o con una parentesi e senza frecce.`, [
    ["", r`<b>$\forall x\,\big((p\lor q)\land\exists y\,(r\land\neg s)\big)$.</b> $\exists$ diventa $\forall$; la freccia diventa «ipotesi vera e tesi falsa»; la tesi $\forall y(r\to s)$ negata è $\exists y(r\land\neg s)$.`]]);
  A("24-10-11", 2, "op", ["op-insiemi", "op-prop", "op-parti"], "Un'operazione tra applicazioni", r`$T$ è l'insieme delle applicazioni $\Z\to\Z$ e $(f*g)(n)=f(8)+g(n)$.`, [
    ["i", r`Di $f$ conta solo il numero $f(8)$: <b>$f*g$ è $g$ traslata di $f(8)$</b>. <b>Non commutativa</b>: con $f$ costante $0$ e $g=\id_\Z$, $f*g=g$ mentre $g*f$ è costante $8$. <b>Associativa</b>: tutti e due i modi danno $f(8)+g(8)+h(n)$.`],
    ["ii", r`<b>A sinistra: tutte le $f$ con $f(8)=0$</b> (infinite). <b>A destra nessuno</b>: con $f$ costante $0$ servirebbe $e$ costante $0$, che non va bene per $f=\id_\Z$. È un <b>semigruppo</b> non commutativo.`],
    ["iii", r`<b>A sinistra tutti</b>: da $f(8)+g(n)=f(8)+h(n)$ segue $g=h$. <b>A destra nessuno</b>: $f*g=h*g$ dice solo $f(8)=h(8)$. Quindi nessuno è cancellabile. Senza neutro la domanda sui simmetrizzabili non ha senso.`],
    ["iv", r`<b>Tutte chiuse.</b> Traslare $g$ di una costante conserva l'essere suriettiva, iniettiva, biettiva, costante; e se $f(8)\ge0$ e $g(n)\ge0$ anche la somma è in $\N$.`]]);
  A("24-10-11", 3, "ct", ["ct-app"], "Permutazioni con due valori fissati", r`$X=\{n\in\N\mid n<100\}$: permutazioni con $f(42)=18$ e $f(18)=42$.`, [
    ["", r`<b>$98!$.</b> Due valori sono decisi; gli altri $98$ elementi si permutano liberamente tra i $98$ valori rimasti.`]]);
  A("24-10-11", 6, "or", ["or-hasse", "or-dis", "eq-ver", "eq-cla"], "Divisibilità con 100! e non confrontabili", r`$A=\{0,1,3,4,5,300,100!,h\}$ con $h=3\cdot10^{100!}$, ordinato per divisibilità; $x\,\sigma\,y$ se $x=y$ o $x$ e $y$ non sono confrontabili.`, [
    ["i", r`$1$ sotto $3,4,5$; questi sotto $300=2^2\cdot3\cdot5^2$; $300$ sotto $100!$ e $h$; tutto sotto $0$. <b>$100!$ e $h$ non si dividono</b>: $7\mid100!$ ma $7\nmid h$; e in $h$ l'esponente di $5$ è $100!$, molto più grande che in $100!$.`, r`1 | 3 4 5 | 300 | 100! h | 0`],
    ["ii", r`<b>Reticolo non complementato, non distributivo, non booleano.</b> Le coppie non confrontabili sono quelle tra $3,4,5$ (inf $1$, sup $300$) e $\{100!,h\}$ (inf $300$, sup $0$). $300$ è confrontabile con tutti, quindi non ha complementi; $\{1,3,4,5,300\}$ è un trirettangolo.`],
    ["iii", r`<b>Sì.</b> Riflessiva e simmetrica lo è sempre; la transitività va guardata: qui i gruppi di elementi non confrontabili sono separati. <b>$\{0\},\{1\},\{300\},\{3,4,5\},\{100!,h\}$: $5$ classi.</b>`],
    ["iv", r`<b>Sì</b>: una catena qualsiasi, dove $\sigma$ è l'uguaglianza. <b>No</b>: $\{2,3,4\}$ con la divisibilità, perché $2$ e $3$ non sono confrontabili, $3$ e $4$ nemmeno, ma $2\mid4$.`]]);
})();
