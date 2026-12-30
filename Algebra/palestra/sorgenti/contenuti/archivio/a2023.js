/* Archivio spiegato: prove del 2023. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 16 gennaio 2023 ====================
  A("23-01-16", 1, "lg", ["lg-neg", "lg-forme"], "La negazione dell'implicazione", r`Dimostrare la tautologia della negazione dell'implicazione e usarla per negare $\exists x(\forall y(f(x,y)\to g(x,y)))$.`, [
    ["tautologia", r`<b>$\neg(p\to q)\leftrightarrow(p\land\neg q)$.</b> $p\to q$ è falsa solo per $p$ vera e $q$ falsa, quindi la sua negazione è vera solo lì; e $p\land\neg q$ è vera proprio in quella riga. (Oppure: $p\to q$ è $\neg p\lor q$, e si applica De Morgan.)`],
    ["negazione", r`<b>$\forall x(\exists y(f(x,y)\land\neg g(x,y)))$</b>: si scambiano i quantificatori, poi si nega la freccia con la regola appena vista.`]]);
  A("23-01-16", 2, "fn", ["ct-app", "fn-is", "eq-cla"], "Restringere un'applicazione", r`$A=\{0,\dots,9\}$, $B=\{0,\dots,8\}$; $T=A^A$, $S=A^B$; $r\colon T\to S$ manda $f$ nella sua restrizione a $B$.`, [
    ["i", r`<b>$|T|=10^{10}$, $|S|=10^9$</b>: base il codominio, esponente il dominio.`],
    ["ii", r`(a) <b>Vero</b>: se $f$ ha valori diversi su elementi diversi di $A$, a maggior ragione su quelli di $B$. (b) <b>Falso</b>: $r(f)$ ha al più $9$ valori e il codominio ha $10$ elementi, quindi non è mai suriettiva; ma $f=\id_A$ lo è.`],
    ["iii", r`<b>Non iniettiva</b>: due $f$ che differiscono solo in $9$ hanno la stessa restrizione. <b>Suriettiva</b>: ogni $B\to A$ si estende scegliendo a piacere il valore in $9$.`],
    ["iv", r`$[h]_R$ è formata dalle $f$ che valgono $3$ su $0,\dots,8$: resta libero $f(9)$, quindi <b>$|[h]_R|=10$</b>. Le classi sono tante quanti i valori di $r$, che è suriettiva: <b>$|T/R|=|S|=10^9$</b>.`]]);
  A("23-01-16", 3, "or", ["or-val", "or-min", "or-inf", "or-ret", "or-sotto", "or-hasse", "or-dis"], "Resti modulo 9 e divisori propri", r`In $\Z$: $a\,\rho\,b$ se $a=b$ o $\mathrm{rest}(a,9)$ è un divisore proprio di $\mathrm{rest}(b,9)$.`, [
    ["i", r`Conta solo il resto. <b>Minimali gli interi con resto $1$, massimali quelli con resto $0$</b> (i multipli di $9$: ogni altro resto è un divisore proprio di $0$). Sono infiniti, quindi né minimo né massimo.`],
    ["ii", r`$127=9\cdot14+1$ e $721=9\cdot80+1$: tutti e due hanno resto $1$, sono minimali diversi. <b>Nessun minorante comune</b>, quindi l'inf non esiste.`],
    ["iii", r`<b>No</b>, per il punto (ii).`],
    ["iv", r`I resti di una catena si dividono l'uno con l'altro: <b>$\{1,2,4,8,0\}$</b>. Non si può aggiungere niente, perché un altro intero avrebbe un resto già presente oppure uno tra $3,5,6,7$, e nessuno di questi è confrontabile con $4$.`],
    ["v", r`Resti: $-90\to0$, $-15\to3$, $-3\to6$, $7\to7$, $15\to6$, $94\to4$, $100\to1$. <b>Coperture</b>: $100$–$-15$, $100$–$94$, $100$–$7$, $-15$–$-3$, $-15$–$15$, $-3$–$-90$, $15$–$-90$, $94$–$-90$, $7$–$-90$. <b>Reticolo complementato non distributivo</b>: $94$ è un complemento di $-15$, $-3$, $15$ e $7$; averne più di uno esclude la distributività.`]]);
  A("23-01-16", 4, "op", ["op-prop", "op-parti", "op-anelli", "ar-inv"], "3ab in ℤ₁₆", r`In $\Z_{16}$: $a*b=\ba3ab$.`, [
    ["i", r`<b>Monoide commutativo</b>, neutro <b>$\ba{11}$</b>, l'inverso di $\ba3$ ($33=2\cdot16+1$). <b>Simmetrizzabili: le $8$ classi dispari</b>, perché $\ba3ax=\ba{11}$ ha soluzione se e solo se $a$ è invertibile in $\Z_{16}$. Simmetrico di $\ba1$: $\ba3x=\ba{11}$ dà <b>$\ba9$</b>.`],
    ["ii", r`<b>Non è chiusa</b>: $\ba7*\ba7=\ba{147}=\ba3\notin H$.`],
    ["iii", r`<b>Le classi pari</b> ($\ba0$ compreso): $\ba3$ è invertibile, quindi $\ba3ab=\ba0$ equivale a $ab=\ba0$ e i divisori dello zero sono quelli di $\Z_{16}$.`]]);

  // ==================== 10 febbraio 2023 ====================
  A("23-02-10", 1, "lg", ["lg-forme", "lg-neg"], "Una tavola a otto righe e una negazione", r`Tavola di $(p\lor q)\to r$ e negazione di $\big(\forall x(\varphi(x))\big)\to\big(\exists x(\psi(x)\lor\vartheta(x))\big)$.`, [
    ["tavola", r`<b>Falsa in tre righe su otto</b>: quelle con $r$ falsa e almeno una tra $p$ e $q$ vera. È vera in tutte le altre, compresa quella in cui sono false tutte e tre.`],
    ["negazione", r`<b>$\big(\forall x(\varphi(x))\big)\land\big(\forall x(\neg\psi(x)\land\neg\vartheta(x))\big)$</b>: l'ipotesi resta vera così com'è, la tesi si nega con $\exists\to\forall$ e De Morgan.`]]);
  A("23-02-10", 2, "op", ["op-prop", "op-parti", "ar-inv"], "Un monoide su ℤ₁₂ × ℤ₁₅", r`$(a,b)*(c,d)=(a+c+[4]_{12},\,[4]_{15}bd)$.`, [
    ["i", r`Le due coordinate si studiano separatamente. Associativa: $(a+c+e+[8]_{12},\,[16]_{15}bdf)$ in tutti e due i modi. <b>Commutativo.</b> Neutro: $u=-[4]_{12}$ e $[4]_{15}v=[1]_{15}$, cioè <b>$([8]_{12},[4]_{15})$</b>.`],
    ["ii", r`<b>Le coppie $(a,b)$ con $b$ invertibile in $\Z_{15}$</b>; il simmetrico è $([4]_{12}-a,\,b^{-1})$. $9$ non è coprimo con $15$: <b>$([8]_{12},[9]_{15})$ non ha simmetrico</b>.`],
    ["iii", r`$x$ è cancellabile se $x*y=x*z$ implica $y=z$ e lo stesso dall'altro lato. <b>No</b>: con $b=[0]_{15}$ la seconda coordinata del prodotto è sempre $[0]_{15}$.`],
    ["iv", r`<b>Sì.</b> $([8]_{12},[4]_{15})$ è il neutro e $([8]_{12},[9]_{15})$ è idempotente: $8+8+4=20\equiv_{12}8$ e $4\cdot81=324\equiv_{15}9$. È un <b>monoide commutativo</b>, non un gruppo (in un gruppo l'unico idempotente è il neutro).`]]);
  A("23-02-10", 3, "ar", ["ar-eq"], "150n ≡ c modulo 348", r`Per $c\in\{8,\dots,12\}$ descrivere $A_c=\{n\in\Z\mid150n\equiv_{348}c\}$.`, [
    ["", r`$348=12\cdot29$ e $150=6\cdot25$, quindi $\mcd(150,348)=6$: serve $6\mid c$. <b>$A_8=A_9=A_{10}=A_{11}=\varnothing$.</b> Per $c=12$: $25n\equiv_{58}2$, l'inverso di $25$ è $7$ ($175=3\cdot58+1$), quindi <b>$A_{12}=[14]_{58}$</b>.`]]);
  A("23-02-10", 4, "fn", ["fn-im", "fn-is", "eq-cla"], "Primo più piccolo per primo più grande", r`$T=\N\meno\{0,1\}$; $f(a)$ è il prodotto tra il minimo e il massimo primo che divide $a$.`, [
    ["i", r`<b>$\ant{f}(\{2\})=\varnothing$</b>: il valore è sempre prodotto di due primi, anche uguali. <b>$\ant{f}(\{6\})=\{2^h3^k\mid h,k\in\N^*\}$</b>: minimo $2$ e massimo $3$, niente in mezzo.`],
    ["ii", r`<b>Né iniettiva né suriettiva</b>: $f(6)=f(12)$; $2$ non è un valore.`],
    ["iii", r`$256=2^8$, $f(256)=2\cdot2=4$: <b>le potenze di $2$ con esponente positivo</b>.`]]);
  A("23-02-10", 5, "or", ["or-min", "or-inf", "or-ret", "or-hasse", "or-dis", "or-sotto"], "Minore o uguale, anche nell'ultima cifra", r`In $\Z$: $a\,\rho\,b\sse a\le b$ e $\mathrm{rest}(a,10)\le\mathrm{rest}(b,10)$.`, [
    ["i", r`<b>Nessuno</b>: $a-10$ e $a+10$ hanno lo stesso resto di $a$, uno sta sotto e l'altro sopra.`],
    ["ii", r`Maggioranti: <b>gli $x\ge21$ con resto almeno $5$</b>. Il più piccolo è $25$, che ha resto $5$: sta sotto a tutti gli altri, quindi <b>$\sup\{15,21\}=25$</b>.`],
    ["iii", r`<b>Sì.</b> Se $a<b$ non sono confrontabili, il resto di $a$ è maggiore di quello di $b$. Il sup è il numero della stessa decina di $b$ con il resto di $a$; l'inf è quello della decina di $a$ con il resto di $b$. (Per $15$ e $21$: $25$ e $11$.)`],
    ["iv", r`Resti: $0,3,3,1,5,2,9$ per $-20,-7,13,21,35,82,1789$. <b>Coperture</b>: $-20$–$-7$, $-20$–$21$, $-7$–$13$, $13$–$35$, $21$–$35$, $21$–$82$, $35$–$1789$, $82$–$1789$. <b>Reticolo non distributivo e non complementato</b>: $\{-20,-7,13,21,35\}$ è un sottoreticolo pentagonale; $35$ non è confrontabile solo con $82$, e il loro inf è $21$, non $-20$.`],
    ["v", r`<b>Sì, $x=21$</b>: resta la catena $-20,-7,13,35,1789$ con $82$ a lato, che è un complemento di $-7$, $13$ e $35$. (Va bene anche $x=35$.)`]]);

  // ==================== 2 marzo 2023 ====================
  A("23-03-02", 1, "op", ["op-prop", "op-parti"], "a + b + 3ab in ℤ₁₆", r`In $\Z_{16}$: $a*b=a+b+\ba3ab$.`, [
    ["i", r`<b>Monoide con neutro $\ba0$.</b> $(a*b)*c=a+b+c+\ba3(ab+ac+bc)+\ba9abc$, simmetrica in $a,b,c$: con la commutatività dà l'associatività.`],
    ["ii", r`$a*x=\ba0$ è $(\ba1+\ba3a)x=-a$. Se $a$ è pari, $1+3a$ è dispari, quindi invertibile. Se $a$ è dispari, $1+3a$ è pari e il primo membro è sempre pari, il secondo no. <b>$U$ è l'insieme delle classi pari</b> ($8$ elementi).`],
    ["iii", r`<b>Gruppo abeliano</b>: gli invertibili di un monoide formano sempre un gruppo.`],
    ["iv", r`<b>$\ba2$ sì, $\ba3$ no.</b> $\ba7x=-\ba2$ dà $x=\ba2$: è il simmetrico di sé stesso ($2+2+12=16$).`]]);
  A("23-03-02", 3, "ct", ["ct-parti", "ct-app", "eq-par"], "Parti di quattro elementi e partizioni", r`$|a|=7$ e $P$ è l'insieme delle parti di $a$ con $4$ elementi.`, [
    ["i", r`<b>$|P|=\binom74$</b>; le applicazioni $a\to P$ sono <b>$\binom74^7$</b>.`],
    ["ii", r`Servono le partizioni con un blocco di $4$ elementi (due non ci stanno): si sceglie il blocco e poi una delle $5$ partizioni dei tre elementi rimasti. <b>$\binom74\cdot5$</b>.`],
    ["iii", r`<b>$\binom64$</b>: si sceglie tra gli altri $6$.`]]);
  A("23-03-02", 4, "or", ["or-ver", "or-min"], "Minore o uguale e congruenza modulo 3", r`$\alpha$ in $\Z$ e $\beta$ in $\N$: $a\le b$ <b>e</b> $a\equiv_3b$; $\gamma$ in $\Z$: $a\le b$ <b>o</b> $a\equiv_3b$.`, [
    ["i", r`<b>È d'ordine</b>: due relazioni riflessive e transitive, una delle quali antisimmetrica, danno insieme un ordine. <b>Né minimali né massimali</b>: $a-3$ e $a+3$.`],
    ["ii", r`<b>È d'ordine</b> per lo stesso motivo. In $\N$ non si può scendere sotto lo zero: <b>minimali $0$, $1$, $2$</b>, quindi niente minimo; nessun massimale.`],
    ["iii", r`<b>No</b>: $0\,\gamma\,3$ e $3\,\gamma\,0$, non è antisimmetrica.`]]);
  A("23-03-02", 5, "fn", ["fn-im", "fn-is", "eq-cla", "ar-classi"], "Classi di resto come insiemi di interi", r`$f\colon(a,b)\in\Z_7\times\Z_7\mapsto\max(a\meno\N^*)+\min(b\cap\N^*)\in\Z$.`, [
    ["prima", r`Una classe è un insieme di interi. $\max(a\meno\N^*)$ è il più grande elemento $\le0$ di $a$: vale da $-6$ a $0$. $\min(b\cap\N^*)$ è il più piccolo elemento positivo di $b$: vale da $1$ a $7$.`],
    ["i", r`Si sommano tutti gli $x\in\{-6,\dots,0\}$ con tutti gli $y\in\{1,\dots,7\}$: <b>$\{-5,-4,\dots,7\}$</b>.`],
    ["ii", r`<b>Né iniettiva né suriettiva</b>: $49$ coppie e $13$ valori, e $8$ non si raggiunge.`],
    ["iii", r`<b>$13$</b>, quanti sono i valori.`],
    ["iv", r`$f([1]_7,[6]_7)=-6+6=0$. Serve $y=-x$: <b>$\{([n]_7,[-n]_7)\mid n=1,\dots,6\}$</b>, sei coppie. ($([0]_7,[0]_7)$ dà $0+7$.)`]]);

  // ==================== 16 giugno 2023 ====================
  A("23-06-16", 1, "lg", ["lg-forme"], "Freccia a destra, a sinistra o tutte e due", r`Quali tra $\Rightarrow$ e $\Leftarrow$ al posto dell'asterisco danno una tautologia?`, [
    ["a", r`$(p\land(\neg p))*q$: <b>solo $\Rightarrow$.</b> A sinistra c'è una contraddizione, e da un'ipotesi falsa segue tutto.`],
    ["b", r`$q*((p\land q)\lor q)$: <b>entrambi.</b> A destra, per assorbimento, c'è ancora $q$.`],
    ["c", r`$(p\lor q)*((p\land q)\lor q)$: <b>solo $\Leftarrow$.</b> $q$ implica $p\lor q$, ma non viceversa.`],
    ["d", r`$(p\Rightarrow(q\land p))*(p\Rightarrow q)$: <b>entrambi.</b> Quando $p$ è vera, $q\land p$ vale quanto $q$.`]]);
  A("23-06-16", 2, "eq", ["eq-ver", "eq-cla", "ar-eq"], "Quattro relazioni scritte come congruenze", r`In $\Z$: $\alpha$: $5a+8\equiv_{15}5b-7$; $\beta$: $5a+8\equiv_{15}8b+5$; $\gamma$: $5a+8\equiv_{15}5b-8$; $\delta$: $a$ e $b$ hanno gli stessi divisori primi.`, [
    ["α", r`<b>Sì.</b> $8\equiv_{15}-7$, quindi resta $5a\equiv_{15}5b$, cioè $a\equiv_3b$. <b>$[0]_\alpha=3\Z$.</b>`],
    ["β", r`<b>No</b>: con $a=b=0$ servirebbe $8\equiv_{15}5$. Per la riflessività basta provare un valore.`],
    ["γ", r`<b>No</b>: con $a=b$ servirebbe $8\equiv_{15}-8$. Anzi la relazione è vuota, perché $5\nmid16$.`],
    ["δ", r`<b>Sì</b>, è il nucleo di «insieme dei divisori primi». <b>$[0]_\delta=\{0\}$</b>: solo $0$ è divisibile per tutti i primi.`]]);
  A("23-06-16", 3, "or", ["or-min", "or-ret", "or-hasse", "or-dis"], "Divisibilità sotto lo zero, ordine usuale sopra", r`In $\Z$: $a\,\rho\,b$ se $a\le0\le b$, oppure $a,b<0$ e $a\mid b$, oppure $a,b>0$ e $a\le b$.`, [
    ["i", r`I negativi, ordinati per divisibilità, stanno tutti sotto lo $0$, e i positivi sopra. <b>Minimo $-1$</b>, che divide ogni negativo. <b>Nessun massimale</b>: sopra i positivi si sale all'infinito.`],
    ["ii", r`<b>Sì.</b> Le sole coppie non confrontabili sono tra negativi: lì l'inf è l'opposto del MCD e il sup l'opposto del mcm.`],
    ["iii", r`<b>Coperture</b>: $-1$–$-2$, $-1$–$-3$, $-2$–$-4$, $-3$–$0$, $-4$–$0$, $0$–$1$. In $A$ manca $-6$, ma $-2$ e $-3$ hanno comunque sup $0$: <b>è un reticolo</b>. <b>Non distributivo</b>: $\{-1,-2,-4,-3,0\}$ è un pentagonale. <b>Non complementato</b>: $0$ è confrontabile con tutti.`]]);
  A("23-06-16", 4, "op", ["op-prop", "ar-classi"], "Un'operazione con due idempotenti di ℤ₂₄", r`In $\Z_{24}$: $a*b=\ba{16}(a+b)+\ba9ab$.`, [
    ["i", r`$9\cdot16$ contiene i fattori $3$ e $8$, quindi è multiplo di $24$. $9\cdot8$ è multiplo di $3\cdot8$, quindi $\ba9^2=\ba9$. $16\cdot15$ è multiplo di $8\cdot3$, quindi $\ba{16}^2=\ba{16}$.`],
    ["ii", r`<b>Commutativa e associativa.</b> Sviluppando $(a*b)*c$, i termini con $\ba9\cdot\ba{16}$ spariscono e restano $\ba{16}(a+b+c)+\ba9abc$, che è simmetrica.`],
    ["iii", r`$\ba1*c=\ba{16}+\ba{25}c=\ba{16}+c$, che è $\ba1$ solo per $c=-\ba{15}=\ba9$. Si controlla: $a*\ba9=\ba{97}a+\ba{144}=a$. <b>Neutro $\ba9$.</b>`],
    ["iv", r`<b>$\ba0$ no</b>: $\ba{16}x=\ba9$ è impossibile, perché $8$ divide $16$ e $24$ ma non $9$. <b>$\ba1$ sì, con simmetrico $\ba{17}$</b>: $\ba{16}+x=\ba9$ dà $x=-\ba7$.`]]);

  // ==================== 13 luglio 2023 ====================
  A("23-07-13", 1, "in", ["in-app", "lg-ragiona", "fn-def"], "Quattro frasi da leggere con attenzione", r`Vere o false?`, [
    ["i", r`$\varnothing\in\{\{\varnothing\}\}$: <b>falsa.</b> L'unico elemento è $\{\varnothing\}$, che non è vuoto.`],
    ["ii", r`$|\N|=\{\N\}$: <b>falsa.</b> $\{\N\}$ è un insieme con un solo elemento, $\N$ ne ha infiniti.`],
    ["iii", r`$\{1,2,3\}=\{3!\}\to\varnothing\in\varnothing$: <b>vera.</b> L'ipotesi è falsa ($\{3!\}=\{6\}$), e basta questo.`],
    ["iv", r`$\{(1,1),(2,1)\}$ è il grafico di un'applicazione da $\{1,2\}$ a $\N$: <b>vera.</b> Ogni elemento del dominio compare una volta sola come prima coordinata; è la costante $1$.`]]);
  A("23-07-13", 2, "op", ["op-insiemi", "op-prop", "op-parti"], "Un prodotto con la funzione caratteristica", r`$S$ è l'insieme dei multipli di $3$ in $\N$, $\chi$ la sua funzione caratteristica, $a*b=a^{\chi(a)}\cdot b^{\chi(b)}$ in $\N$.`, [
    ["prima", r`Si traduce: $a^{\chi(a)}$ è $a$ se $3\mid a$, altrimenti è $a^0=1$. <b>Chi non è multiplo di $3$ conta come $1$.</b>`],
    ["i", r`<b>Commutativa e associativa.</b> $a*b$ o è multiplo di $3$ (e resta com'è) o è $1$ (e conta $1$): in tutti e due i modi $a*b*c$ è il prodotto dei soli fattori multipli di $3$.`],
    ["ii", r`<b>Nessuno</b>: $2*e$ è $1$ o un multiplo di $3$, mai $2$.`],
    ["iii", r`<b>Solo $S$</b>, dove l'operazione è il prodotto usuale: è un semigruppo. $T$ e $U$ no: $2*2=1$, che non è pari e non è congruo a $2$ modulo $3$.`]]);
  A("23-07-13", 3, "or", ["or-ver", "or-min", "or-ret", "or-hasse"], "Quattro relazioni in ℕ, alcune travestite", r`$S=\{1,20,40,400,10000\}$.`, [
    ["α", r`$a=b$: <b>è d'ordine.</b> Tutti gli elementi sono minimali e massimali; né minimo né massimo; non è un reticolo. Diagramma: cinque punti isolati.`],
    ["β", r`$a=b$ o ($a\mid b$ e $a<10b$): se $b\ne0$ e $a\mid b$ allora $a\le b<10b$, quindi <b>è la divisibilità tra i numeri non nulli</b>, con $0$ isolato ($a<0$ è impossibile). <b>È d'ordine</b>; minimali $0$ e $1$, massimale solo $0$, né minimo né massimo, non è un reticolo. $S$ è una <b>catena</b>: $1,20,40,400,10000$.`],
    ["γ", r`$a=b$ o ($a\mid b$ e $a>10b$): possibile solo con $b=0$ e $a>0$. <b>È d'ordine</b>: $0$ è il massimo, tutti gli altri sono minimali e non confrontabili tra loro. Non è un reticolo ($1$ e $2$ non hanno minoranti comuni). $S$ non contiene $0$: cinque punti isolati.`],
    ["δ", r`$a=b$ o $a\nmid b$: <b>non è d'ordine</b>, $2\nmid3$ e $3\nmid2$.`]]);
  A("23-07-13", 5, "ar", ["ar-eq"], "111n congruo a 11 o a 12 modulo 126", r`$A=\{n\in\Z\mid111n\equiv_{126}11$ o $111n\equiv_{126}12\}$; quanti elementi di $A$ stanno tra $1$ e $84$?`, [
    ["", r`<b>$A=[16]_{42}$; due elementi, $16$ e $58$.</b> $\mcd(111,126)=3$ non divide $11$; divide $12$: $37n\equiv_{42}4$, cioè $-5n\equiv_{42}4$, da cui $n\equiv_{42}16$.`]], { vedi: "ar5" });

  // ==================== 8 settembre 2023 ====================
  A("23-09-08", 1, "lg", ["lg-forme"], "La forma più corta", r`La più corta forma equivalente a $(p\to p)\to q$.`, [
    ["", r`<b>$q$.</b> $p\to p$ è sempre vera, e «vero implica $q$» vale quanto $q$.`]]);
  A("23-09-08", 2, "eq", ["eq-ver", "eq-cla"], "Quattro relazioni tra parti di ℤ", r`In $\pw(\Z)$; di quelle di equivalenza si chiede la classe di $\varnothing$.`, [
    ["α", r`$x\cup\N=y\cup\N$: <b>sì</b>, è il nucleo di $x\mapsto x\cup\N$. $x\cup\N=\N$ se e solo se $x\subseteq\N$: <b>$[\varnothing]=\pw(\N)$</b>.`],
    ["β", r`$x$ e $y$ hanno tutti e due minimo: <b>no</b>, $\varnothing$ non ha minimo e quindi non è in relazione con sé stesso.`],
    ["γ", r`esiste una biettiva da $x$ a $y$: <b>sì</b> (identità, inversa, composta). <b>$[\varnothing]=\{\varnothing\}$.</b>`],
    ["δ", r`$x\ne y\Rightarrow x=y$: <b>sì.</b> Se $x\ne y$ l'implicazione è falsa, se $x=y$ è vera: è l'uguaglianza. <b>$[\varnothing]=\{\varnothing\}$.</b>`]]);
  A("23-09-08", 3, "or", ["or-costr", "or-ret", "or-sotto"], "Dal diagramma ai numeri", r`Trovare $X\subseteq\N$ che, ordinato per divisibilità, abbia il diagramma dato. $A$: esagono (due catene di due elementi tra minimo e massimo); $B$: catena di $7$; $C$: minimo, quattro elementi, massimo; $D$: minimo, tre elementi, altri tre sopra a tutti e tre, massimo; $E$: minimo e quattro elementi sopra.`, [
    ["A", r`<b>$\{1,2,4,3,9,36\}$</b>: reticolo, non sottoreticolo ($\mcm(2,3)=6$ manca). Non può esserlo in nessun modo: l'esagono contiene un pentagonale e $(\N,|)$ è distributivo.`, r`1<2 2<4 4<36 1<3 3<9 9<36`],
    ["B", r`<b>$\{1,2,4,8,16,32,64\}$</b>: reticolo e sottoreticolo, come ogni catena.`],
    ["C", r`<b>$\{1,2,3,5,7,210\}$</b>: reticolo, non sottoreticolo (e non può esserlo: contiene un trirettangolo).`, r`1 | 2 3 5 7 | 210`],
    ["D", r`Sotto tre primi, sopra tre multipli di $30$ che non si dividano tra loro: <b>$\{1,2,3,5,60,90,150,900\}$</b>. Non è un reticolo: $2$ e $3$ hanno tre maggioranti minimali.`, r`1 | 2 3 5 | 60 90 150 | 900`],
    ["E", r`<b>$\{1,2,3,5,7\}$</b>: non è un reticolo, $2$ e $3$ non hanno maggioranti.`, r`1 | 2 3 5 7`]]);
  A("23-09-08", 4, "op", ["op-insiemi", "op-prop", "op-parti"], "f + g + 1", r`$S$ è l'insieme delle applicazioni $\Z\to\Z$ e $(f*g)(n)=f(n)+g(n)+1$.`, [
    ["i", r`<b>Commutativa e associativa</b>: viene sempre $f(n)+g(n)+h(n)+2$.`],
    ["ii", r`<b>Iniettive no, suriettive no</b>: $n\mapsto n$ e $n\mapsto-n$ sono biettive, ma il loro prodotto è la costante $1$. <b>Costanti sì.</b>`],
    ["iii", r`<b>Neutro la costante $-1$.</b> a) $3+x+1=-1$: il simmetrico di $c$ è <b>la costante $-5$</b>. b) <b>Tutti</b>: il simmetrico di $f$ è $n\mapsto-2-f(n)$.`],
    ["iv", r`<b>Gruppo abeliano.</b>`]]);

  // ==================== 4 ottobre 2023 ====================
  A("23-10-04", 1, "lg", ["lg-neg", "lg-quant"], "Una formula con una variabile libera", r`$\varphi(y)$: $\forall x\in\N\,(x<y\to y^2<0)$.`, [
    ["i", r`<b>$\exists x\in\N\,(x<y\land y^2\ge0)$.</b> $x\in\N$ resta com'è, $y^2<0$ si nega con $y^2\ge0$.`],
    ["ii", r`<b>$\varphi(0)$ vera, $\varphi(1)$ falsa.</b> Con $y=0$ nessun naturale è minore di $0$: l'ipotesi è sempre falsa. Con $y=1$ c'è $x=0$, e $1<0$ è falso.`]]);
  A("23-10-04", 2, "ar", ["ar-div", "ct-app", "op-anelli"], "Domande brevi", r`Primi che dividono $33^{3333}$; applicazioni tra insiemi con $8$ e $14$ elementi; divisori dello zero. (La (iii) è sui grafi.)`, [
    ["i", r`<b>$\pm3$ e $\pm11$.</b> Un primo che divide una potenza divide la base, e $33=3\cdot11$. In $\Z$ sono primi anche gli opposti.`],
    ["ii", r`<b>Iniettive $\frac{14!}{6!}$, suriettive $0$</b>, perché $8<14$.`],
    ["iv", r`$a$ è un <b>divisore dello zero</b> se esistono $b\ne0_R$ e $c\ne0_R$ tali che $ab=0_R$ e $ca=0_R$ (se $R$ è commutativo ne basta uno).`]]);
  A("23-10-04", 3, "or", ["or-min", "or-hasse", "or-ret", "or-sotto", "or-dis"], "Confrontare i primi più grandi", r`$\pi(n)$ è l'insieme dei primi che dividono $n$; $a\,\sigma\,b$ se $a=b$ oppure $\pi(a)\ne\varnothing$ e ogni $p\in\pi(a)$ è minore di qualche $q\in\pi(b)$.`, [
    ["prima", r`Per $a,b\ge2$ vuol dire $\max\pi(a)<\max\pi(b)$. Poi ci sono i due casi speciali: $\pi(1)=\varnothing$ e $\pi(0)$ è l'insieme di tutti i primi.`],
    ["i", r`<b>$1$ è isolato</b>: è insieme minimale e massimale. <b>Altri minimali: le potenze di $2$ diverse da $1$. Altro massimale: $0$</b>, che sta sopra a tutti gli $a\ge2$. Né minimo né massimo.`],
    ["ii", r`Primi più grandi: $32\to2$; $6,24,81\to3$; $10\to5$; $21\to7$; $11\to11$. $32$ sotto $6$, $24$, $81$; questi tre sotto $10$; poi $21$ e $11$. $1$ è un punto a parte.`, r`32<6 32<24 32<81 6<10 24<10 81<10 10<21 21<11 1`],
    ["iii", r`<b>No</b>, per colpa di $1$. <b>$L\meno\{1\}$ è un reticolo</b>: $x=1$. Le sole coppie non confrontabili sono tra $6$, $24$ e $81$, con inf $32$ e sup $10$.`],
    ["iv", r`<b>$\{32,6,10,21,11\}$</b>: un elemento per ogni valore. (Anche $\{1\}$ da solo è una catena massimale.)`],
    ["v", r`<b>$\{32,6,24,10\}$</b>: minimo, massimo e due elementi non confrontabili, l'uno complemento dell'altro.`]]);
  A("23-10-04", 4, "fn", ["fn-im", "fn-is", "eq-cla"], "Prima cifra per ultima cifra", r`$f\colon\N^*\to\N$ associa ad $a$ il prodotto tra la prima e l'ultima cifra; $\Re$ è il nucleo di $f$.`, [
    ["i", r`<b>$\ant{f}(\{1\})$: i numeri che iniziano e finiscono con $1$</b> ($1$, $11$, $101$, $111$…); <b>$\ant{f}(\{100\})=\varnothing$</b>, perché il prodotto di due cifre è al più $81$.`],
    ["ii", r`<b>Nessuna delle tre</b>: $f(1)=f(11)$, e $100$ non è un valore.`],
    ["iii", r`Si contano i valori: $0$ (ultima cifra $0$) e i prodotti diversi della tavola pitagorica da $1$ a $9$, che sono $36$. <b>$37$.</b>`],
    ["iv", r`$f(5)=5\cdot5=25$: per un numero di una cifra prima e ultima coincidono. $25$ si ottiene solo così: <b>i numeri che iniziano e finiscono con $5$</b>.`]]);
  A("23-10-04", 5, "op", ["op-prop"], "Una divisione con il valore assoluto", r`In $\Q$: $a*b=\frac a{|b|+1}$.`, [
    ["i", r`<b>Né commutativa né associativa.</b> $1*0=1$, $0*1=0$. $(1*1)*1=\frac14$, $1*(1*1)=\frac1{\frac12+1}=\frac23$.`],
    ["ii", r`<b>A destra solo $0$</b>: serve $|e|+1=1$. <b>A sinistra nessuno</b>: $\frac e{|b|+1}=b$ non può valere per ogni $b$ (con $b=0$ dà $e=0$, ma $0*1=0$). Senza neutro la domanda sui simmetrizzabili non ha senso.`],
    ["iii", r`<b>A destra tutti</b>: da $\frac a{|c|+1}=\frac b{|c|+1}$ segue $a=b$. <b>A sinistra nessuno</b>: $c*1=c*(-1)$.`]]);

  // ==================== 6 novembre 2023 ====================
  A("23-11-06", 1, "lg", ["lg-ragiona"], "Se la tesi è una tautologia", r`Se $\psi$ è una tautologia, lo è anche $\varphi\to\psi$?`, [
    ["", r`<b>Sì.</b> Un'implicazione è falsa solo se la tesi è falsa, e $\psi$ non lo è mai.`]]);
  A("23-11-06", 2, "op", ["fn-teo", "ar-div", "op-anelli", "op-bool"], "Cinque definizioni", r`Si chiedono solo le definizioni: vanno scritte complete, con i quantificatori. (La (v), grafo, non è nel programma da 6 CFU.)`, [
    ["i", r`<b>Primo in $\Z$</b>: $p\ne0$, non invertibile, tale che per ogni $a,b\in\Z$ da $p\mid ab$ segue $p\mid a$ o $p\mid b$.`],
    ["ii", r`<b>Relazione binaria in $a$</b>: una corrispondenza da $a$ in sé, cioè $(a,a,g)$ con $g\subseteq a\times a$.`],
    ["iii", r`<b>Campo</b>: un anello $(K,+,\cdot)$ tale che $(K\meno\{0\},\cdot)$ sia un gruppo abeliano.`],
    ["iv", r`<b>Algebra di Boole</b>: $(s,\land,\lor,{}')$ con $\land$ e $\lor$ associative, commutative e idempotenti, che si distribuiscono l'una sull'altra e si assorbono, con neutri $1$ e $0$ e con $x\land x'=0$, $x\lor x'=1$ per ogni $x$.`]]);
})();
