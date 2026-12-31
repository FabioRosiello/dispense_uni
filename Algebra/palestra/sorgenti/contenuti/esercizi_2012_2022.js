/* Esercizi dalle prove tra il 2012 e il 2022 (stessa struttura di esercizi_nuovi.js). «~» davanti alla fonte = adattato. */
(() => {
  const r = String.raw;
  const E = o => ESE.push(o);
  const dis = (el, le, pos) => ORD.svg(ORD.crea(el, le, () => "•"), { pos, uy: 46 });

  // ==================== ORDINI E RETICOLI ====================
  E({
    id: "or10", sez: "or", src: "13-06-20", n: 1, tit: "Somma di due quadrati", liv: 2, min: 40,
    testo: r`<p>Si consideri l'applicazione $f\colon(a,b)\in\N\times\N\mapsto a^2+b^2\in\N$. Sia $\Re_f$ il nucleo di equivalenza di $f$.</p>`,
    punti: [
      r`$f$ è iniettiva? $f$ è suriettiva?`,
      r`Si determinino gli elementi di: $[(0,0)]_{\Re_f}$, $[(2,0)]_{\Re_f}$, $[(3,4)]_{\Re_f}$.`,
      r`Caratterizzare le coppie $(a,b)\in\N\times\N$ tali che $a^2+b^2$ sia pari.`,
      r`Si consideri ora la relazione d'ordine $\Sigma_f$ definita ponendo, per ogni $a,b,c,d\in\N$, $(a,b)\,\Sigma_f\,(c,d)\sse\big((a,b)=(c,d)\lor f(a,b)<f(c,d)\big)$. $\Sigma_f$ è di ordine totale?`,
      r`Si determinino in $(\N\times\N,\Sigma_f)$ gli eventuali minimo, massimo, elementi minimali, elementi massimali.`,
      r`Disegnare il diagramma di Hasse di $(X,\Sigma_f)$, dove $X=\{(7,2),(6,0),(6,1),(1,1),(1,0),(3,4),(4,3),(5,0)\}$.`,
      r`$(X,\Sigma_f)$ è un reticolo? Se lo è, è distributivo?, è complementato?`],
    hasse: { el: [[7, 2], [6, 0], [6, 1], [1, 1], [1, 0], [3, 4], [4, 3], [5, 0]], le: (p, q) => (p[0] === q[0] && p[1] === q[1]) || p[0] ** 2 + p[1] ** 2 < q[0] ** 2 + q[1] ** 2, et: p => `(${p[0]},${p[1]})` },
    aiuti: [
      r`Quali sono i quadrati minori di $4$? Si può ottenere $3$?`,
      r`Per $[(3,4)]$ elenca tutti i modi di scrivere $25$ come somma di due quadrati: ce ne sono quattro.`,
      r`$a^2$ ha la stessa parità di $a$.`,
      r`Accanto a ogni coppia di $X$ scrivi la somma dei quadrati: $53,36,37,2,1,25,25,25$.`],
    sol: [
      { r: r`Né iniettiva né suriettiva.`, h: r`<p>$f(1,0)=1=f(0,1)$. $3$ non è somma di due quadrati: gli addendi possibili sono $0$ e $1$, e la somma è al più $2$.</p>` },
      { r: r`$\{(0,0)\}$; $\{(2,0),(0,2)\}$; $\{(3,4),(4,3),(5,0),(0,5)\}$.`, h: r`<p>$a^2+b^2=0$ solo per $a=b=0$. $a^2+b^2=4$: $4+0$ e $0+4$. $a^2+b^2=25$: $25+0$, $16+9$, $9+16$, $0+25$.</p>` },
      { r: r`Quelle in cui $a$ e $b$ hanno la stessa parità.`, h: r`<p>$a^2\equiv_2a$ e $b^2\equiv_2b$, quindi $a^2+b^2\equiv_2a+b$: è pari se e solo se $a\equiv_2b$.</p>` },
      { r: r`No.`, h: r`<p>$(1,0)$ e $(0,1)$ sono diverse e hanno lo stesso valore: non sono confrontabili.</p>` },
      { r: r`Minimo e unico minimale $(0,0)$; nessun massimale, nessun massimo.`, h: r`<p>$f(0,0)=0$ e ogni altra coppia ha valore maggiore di $0$. Per ogni $(a,b)$ si ha $f(a,b)<f(a+1,b)$: nessuna coppia è massimale.</p>` },
      { r: r`$(1,0)$ sotto $(1,1)$; $(1,1)$ sotto $(3,4)$, $(4,3)$, $(5,0)$; queste tre sotto $(6,0)$; poi $(6,1)$ e $(7,2)$.`, h: r`<p>I valori sono $1$ per $(1,0)$, $2$ per $(1,1)$, $25$ per $(3,4)$, $(4,3)$ e $(5,0)$, $36$ per $(6,0)$, $37$ per $(6,1)$, $53$ per $(7,2)$. Le tre coppie con valore $25$ non sono confrontabili tra loro; tutto il resto è in fila.</p>`, fig: 1 },
      { r: r`Reticolo, non distributivo, non complementato.`, h: r`<p>Le sole coppie non confrontabili sono quelle tra $(3,4)$, $(4,3)$, $(5,0)$: hanno inf $(1,1)$ e sup $(6,0)$. È un reticolo.</p><p>$\{(1,1),(3,4),(4,3),(5,0),(6,0)\}$ è un sottoreticolo trirettangolo: <b>non è distributivo</b>. $(1,1)$ è confrontabile con tutti ed è diverso da minimo e massimo: <b>non ha complementi</b>.</p>` }],
    err: [r`Dimenticare $(0,5)$ e $(5,0)$ in $[(3,4)]$.`, r`Scambiare $(\N\times\N,\Sigma_f)$ con l'ordine coordinata per coordinata.`],
    cap: [5, 8, 9, 16, 17]
  });

  E({
    id: "or11", sez: "or", src: "18-06-20", n: 4, tit: "Parti di un insieme ordinate per cardinalità", liv: 2, min: 45,
    testo: r`<p>Siano $B=\{n\in\N\mid n<10\}$ e $A=\pw(B)\meno\{\varnothing\}$. Consideriamo in $A$ la relazione di equivalenza $\sim$ e la relazione d'ordine $\rho$ definite da: $\forall X,Y\in A$ $$X\sim Y\sse|X|=|Y|;$$ $$X\,\rho\,Y\sse\big(X=Y\lor|X|<|Y|\big).$$</p>`,
    punti: [
      r`Quanto vale $|A/\!\sim|$? Se $X\in A$ e $|X|=n$, quanto vale $|[X]_\sim|$?`,
      r`Determinare gli eventuali elementi minimali, massimali, minimo, massimo in $(A,\rho)$. $(A,\rho)$ è un reticolo? Nel caso, decidere se è complementato, distributivo, booleano.`,
      r`Dire, per un arbitrario $X\in A$, quali elementi di $A$ non sono confrontabili con $X$ rispetto a $\rho$. Quanti sono?`,
      r`Rispetto a $\rho$, costruire un sottoinsieme totalmente ordinato $C$ di $A$ tale che $|C|=10$ e decidere se esiste $D\subseteq A$ tale che $C\subset D$ e $D$ sia totalmente ordinato.`,
      r`Costruire, se possibile, sottoinsiemi $U$ e $V$ di $A$ che, ordinati da $\rho$, abbiano i diagrammi di Hasse qui sotto (a sinistra $U$, a destra $V$) e stabilire, per ciascuno di essi, se è un reticolo e, nel caso, se è distributivo, complementato, booleano.<div class="dgbox punt" style="margin-top:8px">` +
        dis(["m", 1, 2, 3, 4, 5, 6, "n"], (x, y) => x === y || x === "m" || y === "n", { x: [0, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 0], y: [0, 1, 1, 1, 1, 1, 1, 2] }) +
        dis(["m", "a", "b", "c", "d", "n"], (x, y) => x === y || x === "m" || y === "n" || ("ab".includes(x) && "cd".includes(y)), { x: [0, -0.7, 0.7, -0.7, 0.7, 0], y: [0, 0.8, 0.8, 1.8, 1.8, 2.6] }) + `</div>`],
    aiuti: [
      r`In $A$ manca $\varnothing$: le cardinalità possibili sono $1,2,\dots,10$.`,
      r`Quanti elementi di cardinalità $1$ ci sono? E di cardinalità $10$?`,
      r`In una catena due elementi diversi hanno cardinalità diverse: quante cardinalità ci sono?`,
      r`Per $U$ servono sei parti con la stessa cardinalità; per $V$ due con una cardinalità e due con quella successiva.`],
    sol: [
      { r: r`$10$; $\binom{10}n$.`, h: r`<p>Le classi corrispondono alle cardinalità possibili, $1,\dots,10$. $[X]_\sim$ è formata da tutte le parti di $B$ con $n$ elementi.</p>` },
      { r: r`Minimali i $10$ singoletti; nessun minimo; massimo $B$ (unico massimale); non è un reticolo.`, h: r`<p>Le parti con un elemento non hanno niente sotto, e tutte le altre hanno sotto di sé i singoletti: i minimali sono dieci, quindi non c'è minimo. $B$ è l'unica parte con $10$ elementi: sta sopra a tutte.</p><p>Non è un reticolo: $\{0\}$ e $\{1\}$ non hanno minoranti comuni.</p>` },
      { r: r`Le altre parti con la stessa cardinalità: $\binom{10}{|X|}-1$.`, h: r`<p>Se $|X|\ne|Y|$, una delle due è minore e $X,Y$ sono confrontabili. Se $|X|=|Y|$ e $X\ne Y$ non lo sono.</p>` },
      { r: r`$C=\{\{0\},\{0,1\},\{0,1,2\},\dots,B\}$; $D$ non esiste.`, h: r`<p>$C$ contiene una parte per ogni cardinalità da $1$ a $10$. In un sottoinsieme totalmente ordinato due elementi diversi hanno cardinalità diverse, quindi gli elementi sono al più $10$: a $C$ non si può aggiungere niente.</p>` },
      { r: r`Si possono costruire tutti e due. $U$: reticolo complementato, non distributivo, non booleano. $V$: non è un reticolo.`, h: r`<p><b>$U$</b>: $\{0\}$ in basso, sei parti con due elementi, per esempio $\{0,1\},\{0,2\},\dots,\{0,6\}$, e una con tre elementi, $\{0,1,2\}$, in alto. Due elementi centrali hanno sempre inf $\{0\}$ e sup $\{0,1,2\}$: è un reticolo, e ogni elemento centrale è complemento degli altri cinque, quindi è complementato ma non distributivo. Ha $8$ elementi, ma non è booleano.</p><p><b>$V$</b>: $\{0\}$; $\{0,1\}$ e $\{0,2\}$; $\{0,1,2\}$ e $\{0,1,3\}$; $\{0,1,2,3\}$. Non è un reticolo: $\{0,1\}$ e $\{0,2\}$ hanno due maggioranti minimali, le due parti con tre elementi.</p>` }],
    err: [r`Contare anche $\varnothing$: in $A$ non c'è.`, r`Pensare che conti l'inclusione: $\{5\}\,\rho\,\{0,1\}$ anche se $\{5\}\not\subseteq\{0,1\}$.`, r`Dire che $U$ è booleano perché ha $2^3$ elementi.`],
    cap: [8, 9, 12, 16, 17, 18]
  });

  E({
    id: "or12", sez: "or", src: "22-06-17", n: 5, tit: "Massimo meno minimo", liv: 3, min: 45,
    testo: r`<p>Sia $S$ l'insieme delle parti finite e non vuote di $\Z$. Sia poi $f$ l'applicazione $X\in S\mapsto\max X-\min X\in\N$.</p>`,
    punti: [
      r`$f$ è iniettiva? $f$ è suriettiva?`,
      r`Descrivere $\ant{f}(\{0\})$.`,
      r`Detto $\sigma$ il nucleo di equivalenza di $f$, descrivere $[\{4\}]_\sigma$ e decidere se l'insieme quoziente $S/\sigma$ è finito o infinito.`,
      r`Sia $\rho$ la relazione d'ordine in $S$ definita ponendo, per ogni $X,Y\in S$, $X\,\rho\,Y\sse\big(X=Y\lor f(X)$ è un divisore proprio di $f(Y)\big)$. Determinare gli eventuali elementi minimali, massimali, minimo, massimo in $(S,\rho)$.`,
      r`Decidere se $(S,\rho)$ è un reticolo.`,
      r`Disegnare il diagramma di Hasse di $(T,\rho)$, dove $T=\{A,B,C,D,E,F,G,H,I\}$, e $A=\{0,1\}$, $B=\{1,-1\}$, $C=\{0,1,2,3\}$, $D=\{0,2,4,6\}$, $E=\{0,100!\}$, $F=\{2,10,20\}$, $G=\{-2,2\}$, $H=\{1,5,25\}$, $I=\{1,10\}$, decidendo poi se $(T,\rho)$ è un reticolo e, nel caso, se è distributivo, complementato, booleano.`],
    hasse: { el: "ABCDEFGHI".split(""), le: (x, y) => { const v = { A: 1, B: 2, C: 3, D: 6, E: 72, F: 18, G: 4, H: 24, I: 9 }; return x === y || DP(v[x], v[y]); } },   // 72 al posto di 100!: ha gli stessi divisori tra questi valori
    aiuti: [
      r`Quali insiemi hanno massimo uguale al minimo?`,
      r`Chi ha valore $1$ sta in basso, chi ha valore $0$ sta in alto. Quanti sono?`,
      r`Scrivi i valori di $f$: $1,2,3,6,100!,18,4,24,9$. Tutti gli altri dividono $100!$.`,
      r`Confronta il diagramma con quello dei divisori di $36$.`],
    sol: [
      { r: r`Non iniettiva; suriettiva.`, h: r`<p>$f(\{0\})=0=f(\{1\})$. Per ogni $n\in\N$, $f(\{0,n\})=n$.</p>` },
      { r: r`I singoletti: $\{\{n\}\mid n\in\Z\}$.`, h: r`<p>$\max X=\min X$ se e solo se $X$ ha un solo elemento.</p>` },
      { r: r`$[\{4\}]_\sigma=\{\{n\}\mid n\in\Z\}$; $S/\sigma$ è infinito.`, h: r`<p>$f(\{4\})=0$, quindi la classe è $\ant{f}(\{0\})$. Le classi sono tante quanti i valori assunti, cioè tutti i naturali.</p>` },
      { r: r`Minimali gli insiemi con $f(X)=1$, cioè $\{n,n+1\}$; massimali i singoletti; né minimo né massimo.`, h: r`<p>$f(X)=1$ solo per $X=\{n,n+1\}$ con $n\in\Z$: $1$ non ha divisori propri in $\N$, quindi sono minimali. Se $f(X)\ne1$, $1$ è un divisore proprio di $f(X)$ e $\{0,1\}\,\rho\,X$. I minimali sono infiniti: niente minimo.</p><p>I singoletti hanno valore $0$: $0$ non è un divisore proprio di nessun naturale, quindi sono massimali, e ogni $X$ con $f(X)\ne0$ sta sotto $\{0\}$. Sono infiniti: niente massimo.</p>` },
      { r: r`No.`, h: r`<p>$\{0,1\}$ e $\{1,2\}$ sono minimali diversi: non hanno minoranti comuni, quindi non hanno estremo inferiore.</p>` },
      { r: r`$A$ sotto $B$ e $C$; $B$ sotto $D$ e $G$; $C$ sotto $D$ e $I$; $D$ sotto $F$ e $H$; $G$ sotto $H$; $I$ sotto $F$; $F$ e $H$ sotto $E$. Reticolo distributivo, non complementato, non booleano.`, h: r`<p>I valori sono $A\to1$, $B\to2$, $C\to3$, $D\to6$, $E\to100!$, $F\to18$, $G\to4$, $H\to24$, $I\to9$, tutti diversi: $(T,\rho)$ è isomorfo a $\{1,2,3,4,6,9,18,24,100!\}$ ordinato per divisibilità.</p><p><b>Reticolo distributivo</b>: il diagramma è lo stesso dei divisori di $36$ (basta mettere $12$ al posto di $24$ e $36$ al posto di $100!$), e due insiemi ordinati finiti con lo stesso diagramma di Hasse sono isomorfi. I divisori di un numero formano sempre un reticolo distributivo.</p><p><b>Non complementato</b>: $B$ (valore $2$) ha inf $A$ con $A$, $C$ e $I$, ma i sup sono $B$, $D$, $F$, mai $E$. Quindi non è booleano (e infatti ha $9$ elementi).</p>`, fig: 1 }],
    err: [r`Dire che $\{0\}$ è il massimo: gli altri singoletti hanno lo stesso valore e non sono confrontabili con lui.`, r`Spaventarsi per $100!$: serve solo sapere che tutti gli altri valori lo dividono.`, r`Rispondere «non distributivo» per abitudine: qui trirettangoli e pentagonali non ci sono.`],
    cap: [5, 8, 9, 13, 16, 17, 18]
  });

  E({
    id: "or13", sez: "or", src: "22-07-13", n: 5, tit: "Il primo più grande e il più piccolo", liv: 3, min: 50,
    testo: r`<p>Siano $\mathbb P$ l'insieme dei numeri interi primi positivi e $T=\N\meno\{0,1\}$. Per ogni $n\in\N$ si ponga $\pi(n)=\{p\in\mathbb P\mid p\text{ divide }n\}$. Sia poi $f$ l'applicazione $n\in T\mapsto(\max\pi(n),\min\pi(n))\in\mathbb P\times\mathbb P$.</p>`,
    punti: [
      r`Determinare $\ant{f}(\{(2,2)\})$, $\ant{f}(\{(2,7)\})$, $\ant{f}(\{(7,2)\})$, $\ant{f}(\mathbb P\times\mathbb P)$;`,
      r`$f$ è iniettiva? $f$ è suriettiva?`,
      r`Detto $\Re$ il nucleo di equivalenza di $f$, determinare $[120]_\Re$.`,
      r`Sia ora $\rho$ la relazione d'ordine in $T$ definita da: per ogni $a,b\in T$, $a\,\rho\,b\sse\big(a=b\lor\max\pi(a)+\min\pi(a)<\max\pi(b)+\min\pi(b)\big)$. Determinare in $(T,\rho)$ eventuali minimo, massimo, elementi minimali, elementi massimali.`,
      r`$\rho$ è una relazione d'ordine totale?`,
      r`$(T,\rho)$ è un reticolo?`,
      r`Disegnare il diagramma di Hasse di $(L,\rho)$, dove $L=\{81,10,14,21,33,50,100\}$. Questo insieme ordinato è un reticolo?`,
      r`Se $(L,\rho)$ è un reticolo, è distributivo? È complementato?`,
      r`Quali tra $L_3:=L\cup\{3\}$ e $L_4=L\cup\{4\}$, con l'ordinamento indotto da $\rho$, formano un reticolo?`],
    hasse: { el: [81, 10, 14, 21, 33, 50, 100], le: (a, b) => { const p = n => [2, 3, 5, 7, 11].filter(q => n % q === 0), s = n => Math.max(...p(n)) + Math.min(...p(n)); return a === b || s(a) < s(b); } },
    aiuti: [
      r`Se $n$ ha un solo primo, massimo e minimo coincidono. Il massimo può essere più piccolo del minimo?`,
      r`I numeri con $f(n)=(7,2)$ possono avere anche i fattori $3$ e $5$, che stanno in mezzo.`,
      r`Il valore più piccolo di $\max\pi(n)+\min\pi(n)$ è $4$: per quali $n$?`,
      r`Accanto agli elementi di $L$ scrivi la somma: $6,7,9,10,14,7,7$. Poi chiediti dove vanno $3$ e $4$.`],
    sol: [
      { r: r`$\{2^n\mid n\in\N^*\}$; $\varnothing$; $\{2^a3^b5^c7^d\mid a,d\in\N^*,b,c\in\N\}$; $T$.`, h: r`<p>$\max=\min=2$ vuol dire che l'unico primo è $2$. $(2,7)$ chiederebbe massimo $2$ e minimo $7$: impossibile. Con massimo $7$ e minimo $2$ ci sono $2$ e $7$, e possono esserci $3$ e $5$. L'antiimmagine di tutto il codominio è il dominio.</p>` },
      { r: r`Né iniettiva né suriettiva.`, h: r`<p>$f(2)=(2,2)=f(4)$; $(2,7)$ non è mai raggiunta.</p>` },
      { r: r`$\{2^a3^b5^c\mid a,c\in\N^*,b\in\N\}$`, h: r`<p>$120=2^3\cdot3\cdot5$, quindi $f(120)=(5,2)$: servono $2$ e $5$, può esserci $3$, nessun altro primo.</p>` },
      { r: r`Minimali le potenze di $2$ (diverse da $1$); nessun minimo; nessun massimale, nessun massimo.`, h: r`<p>La somma vale almeno $2+2=4$, e vale $4$ solo se l'unico primo è $2$: questi sono i minimali, e se $n$ non è una potenza di $2$ allora $2\,\rho\,n$. Sono infiniti: niente minimo.</p><p>Dato $n$, sia $p$ un primo maggiore di $\max\pi(n)$: allora $p+p>\max\pi(n)+\min\pi(n)$ e $n\,\rho\,p$ con $n\ne p$. Nessun elemento è massimale.</p>` },
      { r: r`No.`, h: r`<p>$2$ e $4$ hanno la stessa somma e sono diversi: non sono confrontabili.</p>` },
      { r: r`No.`, h: r`<p>$2$ e $4$ sono due minimali: non hanno minoranti comuni, quindi non hanno estremo inferiore.</p>` },
      { r: r`$81$ sotto $10$, $50$, $100$; queste tre sotto $14$; poi $21$ e $33$. È un reticolo.`, h: r`<p>Somme: $81\to3+3=6$; $10,50,100\to5+2=7$; $14\to7+2=9$; $21\to7+3=10$; $33\to11+3=14$. Le coppie non confrontabili sono quelle tra $10$, $50$, $100$: hanno inf $81$ e sup $14$.</p>`, fig: 1 },
      { r: r`Né distributivo né complementato.`, h: r`<p>$\{81,10,50,100,14\}$ è un sottoreticolo trirettangolo: non è distributivo. $14$ è confrontabile con tutti ed è diverso da minimo e massimo: non ha complementi.</p>` },
      { r: r`$L_4$ sì, $L_3$ no.`, h: r`<p>$4$ ha somma $4$: va sotto a tutti, diventa il nuovo minimo e non cambia il resto. $3$ ha somma $6$ come $81$: $3$ e $81$ sono due minimali, senza minoranti comuni.</p>` }],
    err: [r`Scrivere $[120]=\{120\}$ o solo i multipli di $120$.`, r`Dimenticare che $1\notin T$.`, r`In $\ant{f}(\{(7,2)\})$ ammettere anche i fattori maggiori di $7$.`],
    cap: [5, 8, 9, 13, 16, 17]
  });

  // ==================== OPERAZIONI E ANELLI ====================
  E({
    id: "op10", sez: "op", src: "12-09-06", n: 1, tit: "3ab − a − b + 4 in ℤ₁₀", liv: 2, min: 30,
    testo: r`<p>Si studi l'operazione $*$ definita in $\Z_{10}$ da $$a*b=\ba3ab-a-b+\ba4$$ per ogni $a,b\in\Z_{10}$, stabilendo:</p>`,
    punti: [r`se $*$ è commutativa;`, r`se $*$ è associativa;`, r`se $*$ ammette elemento neutro;`, r`quali tra $\ba0$, $\ba1$, $\ba2$ e $\ba6$ sono invertibili in $(\Z_{10},*)$, determinando gli eventuali inversi;`, r`che genere di struttura è $(\Z_{10},*)$.`],
    aiuti: [
      r`Nell'associatività compare $\ba{11}c$: quanto vale in $\Z_{10}$?`,
      r`Il neutro $u$ verifica $(\ba3u-\ba2)b+\ba4-u=\ba0$ per ogni $b$: prova $b=\ba0$.`,
      r`Per gli inversi risolvi $a*x=u$: diventa $(\ba3a-\ba1)x=a$.`],
    sol: [
      { r: r`Sì.`, h: r`<p>Scambiando $a$ e $b$ la formula non cambia.</p>` },
      { r: r`Sì.`, h: r`<p>$(a*b)*c=\ba3(\ba3ab-a-b+\ba4)c-(\ba3ab-a-b+\ba4)-c+\ba4=\ba9abc-\ba3(ab+ac+bc)+a+b+\ba{11}c$, e $\ba{11}c=c$. L'espressione è simmetrica in $a$, $b$, $c$: insieme alla commutatività dà lo stesso valore per $a*(b*c)$.</p>` },
      { r: r`Sì, $\ba4$.`, h: r`<p>$u*\ba0=-u+\ba4$ deve essere $\ba0$, quindi $u=\ba4$. Va bene: $\ba4*b=\ba{12}b-\ba4-b+\ba4=\ba{11}b=b$.</p>` },
      { r: r`$\ba0$ (inverso $\ba0$) e $\ba6$ (inverso $\ba8$) sì; $\ba1$ e $\ba2$ no.`, h: r`<p>$a*x=\ba4$ equivale a $(\ba3a-\ba1)x=a$.</p><p>$a=\ba0$: $-x=\ba0$, $x=\ba0$. $a=\ba1$: $\ba2x=\ba1$, impossibile ($2x$ è pari). $a=\ba2$: $\ba5x=\ba2$, impossibile ($\mcd(5,10)=5\nmid2$). $a=\ba6$: $\ba{17}x=\ba6$, cioè $\ba7x=\ba6$; l'inverso di $7$ modulo $10$ è $3$, quindi $x=\ba{18}=\ba8$.</p>` },
      { r: r`Monoide commutativo, non gruppo.`, h: r`<p>Associativa, commutativa, con neutro $\ba4$; $\ba1$ non è invertibile.</p>` }],
    err: [r`Dire che $\ba0$ non è invertibile «perché è zero»: qui il neutro è $\ba4$ e l'operazione non è il prodotto.`, r`Calcolare gli inversi risolvendo $a*x=\ba1$.`],
    cap: [6, 14, 15]
  });

  E({
    id: "op11", sez: "op", src: "14-06-24", n: 3, tit: "Un monoide su ℤ × ℤₘ", liv: 2, min: 35,
    testo: r`<p>Per ogni intero positivo $m$, si definisca in $T_m:=\Z\times\Z_m$ un'operazione binaria $*$ come segue: per ogni $a,b\in\Z$ e $c,d\in\Z_m$, $(a,c)*(b,d)=(a+b-5,\ba3cd)$.</p>`,
    punti: [
      r`Verificare che $(T_{14},*)$ è un monoide commutativo, indicandone l'elemento neutro.`,
      r`Caratterizzare gli elementi simmetrizzabili di $(T_{14},*)$. Calcolare il simmetrico di $(9,\ba9)$.`,
      r`$\Z\times\{\ba7\}$ è una parte chiusa di $(T_{14},*)$?`,
      r`Quali sono gli interi positivi $m$ tali che $(T_m,*)$ sia un monoide?`],
    aiuti: [
      r`Le due coordinate non si parlano: studia separatamente $a+b-5$ in $\Z$ e $\ba3cd$ in $\Z_{14}$.`,
      r`Il neutro della seconda coordinata è l'inverso di $\ba3$ modulo $14$.`,
      r`Per il punto (iv): quando $\ba3$ ha un inverso modulo $m$?`],
    sol: [
      { r: r`Monoide commutativo con neutro $(5,\ba5)$.`, h: r`<p>Commutativa: lo sono la somma e il prodotto. Associativa: tutti e due i modi danno $(a+b+e-10,\ba9cdf)$ per $(a,c)$, $(b,d)$, $(e,f)$.</p><p>Neutro $(u,v)$: $a+u-5=a$ dà $u=5$; $\ba3cv=c$ per ogni $c$ dà $\ba3v=\ba1$, cioè $v=\ba5$ ($15=14+1$).</p>` },
      { r: r`Gli $(a,c)$ con $c$ invertibile in $\Z_{14}$; il simmetrico di $(9,\ba9)$ è $(1,\ba9)$.`, h: r`<p>$(a,c)*(x,y)=(5,\ba5)$: la prima coordinata si risolve sempre, $x=10-a$; la seconda chiede $\ba3cy=\ba5$. Se $c$ è invertibile, $y=\ba5(\ba3c)^{-1}$. Se si trova un $y$, allora $\ba3c\,y\,\ba3=\ba{15}=\ba1$ e $c$ è invertibile.</p><p>Per $(9,\ba9)$: $x=1$; $\ba{27}y=\ba5$, cioè $-y=\ba5$ ($27\equiv_{14}-1$), quindi $y=-\ba5=\ba9$.</p>` },
      { r: r`Sì.`, h: r`<p>$(a,\ba7)*(b,\ba7)=(a+b-5,\ba3\cdot\ba{49})$ e $147=10\cdot14+7$: la seconda coordinata è $\ba7$.</p>` },
      { r: r`Quelli non divisibili per $3$.`, h: r`<p>Commutatività e associatività valgono sempre. Il neutro esiste se e solo se c'è $v\in\Z_m$ con $\ba3vd=d$ per ogni $d$, cioè (con $d=\ba1$) $\ba3v=\ba1$: succede se e solo se $\mcd(3,m)=1$.</p>` }],
    err: [r`Prendere $(0,\ba1)$ come neutro.`, r`Dire che $\Z\times\{\ba7\}$ non è chiusa senza fare il conto: $\ba3\cdot\ba7\cdot\ba7=\ba7$.`],
    cap: [6, 14, 15]
  });

  E({
    id: "op12", sez: "op", src: "16-06-20", n: 3, tit: "Un gruppo su ℤ₉ × U(ℤ₉)", liv: 2, min: 35,
    testo: r`<p>Indichiamo con $\mathcal U(\Z_9)$ l'insieme degli elementi invertibili di $(\Z_9,\cdot)$. Nel prodotto cartesiano $G=\Z_9\times\mathcal U(\Z_9)$, si definisca l'operazione binaria $*$ ponendo: $(\forall(a,b),(c,d)\in G)$ $\big((a,b)*(c,d)=(a+c+\ba3,\ba2bd)\big)$.</p>`,
    punti: [
      r`Elencare gli elementi del gruppo $(\mathcal U(\Z_9),\cdot)$.`,
      r`Si provi che $(G,*)$ è un gruppo.`,
      r`Determinare l'inverso di $(\ba2,\ba7)$ in $(G,*)$.`,
      r`Dire, di ciascuna delle parti $X:=\big(\Z_9\meno\mathcal U(\Z_9)\big)\times\{\ba4,\ba5\}$ e $Y:=\Z_9\times\{\ba2,\ba5\}$, se è o non è chiusa di $(G,*)$.`],
    aiuti: [
      r`Prima di tutto: $\ba2bd$ sta davvero in $\mathcal U(\Z_9)$?`,
      r`Neutro: $a+u+\ba3=a$ e $\ba2bv=b$.`,
      r`Per $X$ basta fare i tre prodotti $\ba2\cdot\ba4\cdot\ba4$, $\ba2\cdot\ba4\cdot\ba5$, $\ba2\cdot\ba5\cdot\ba5$.`],
    sol: [
      { r: r`$\{\ba1,\ba2,\ba4,\ba5,\ba7,\ba8\}$`, h: r`<p>Le classi dei numeri coprimi con $9$, cioè non multipli di $3$.</p>` },
      { r: r`È un gruppo abeliano con neutro $(\ba6,\ba5)$.`, h: r`<p><b>Ben definita</b>: $\ba2$, $b$, $d$ sono invertibili, quindi lo è anche $\ba2bd$. <b>Associativa e commutativa</b>: per $(a,b)$, $(c,d)$, $(e,f)$ in tutti e due i modi viene $(a+c+e+\ba6,\ba4bdf)$.</p><p><b>Neutro</b> $(u,v)$: $u=-\ba3=\ba6$; $\ba2v=\ba1$, quindi $v=\ba5$. <b>Inverso</b> di $(a,b)$: $a+x+\ba3=\ba6$ dà $x=\ba3-a$; $\ba2by=\ba5$ dà $y=\ba5\cdot(\ba2b)^{-1}$, che esiste perché $\ba2b$ è invertibile.</p>` },
      { r: r`$(\ba1,\ba1)$`, h: r`<p>$x=\ba3-\ba2=\ba1$. $\ba2\cdot\ba7\,y=\ba5$, cioè $\ba{14}y=\ba5y=\ba5$, quindi $y=\ba1$. Verifica: $(\ba2,\ba7)*(\ba1,\ba1)=(\ba6,\ba{14})=(\ba6,\ba5)$.</p>` },
      { r: r`$X$ sì, $Y$ no.`, h: r`<p><b>$X$</b>: $\Z_9\meno\mathcal U(\Z_9)=\{\ba0,\ba3,\ba6\}$ è chiuso per $a+c+\ba3$. Nella seconda coordinata $\ba2\cdot\ba4\cdot\ba4=\ba{32}=\ba5$, $\ba2\cdot\ba4\cdot\ba5=\ba{40}=\ba4$, $\ba2\cdot\ba5\cdot\ba5=\ba{50}=\ba5$: si resta in $\{\ba4,\ba5\}$.</p><p><b>$Y$</b>: $\ba2\cdot\ba2\cdot\ba2=\ba8\notin\{\ba2,\ba5\}$.</p>` }],
    err: [r`Dimenticare di controllare che il risultato stia in $G$.`, r`Cercare l'inverso di $(\ba2,\ba7)$ facendo gli inversi usuali coordinata per coordinata: il neutro è $(\ba6,\ba5)$.`],
    cap: [6, 14, 15]
  });

  E({
    id: "op13", sez: "op", src: "19-06-18", n: 2, tit: "5(ab − a − b + 3) in ℤ₉", liv: 2, min: 25,
    testo: r`<p>Si consideri l'operazione binaria $*$ definita in $\Z_9$ ponendo, per ogni $a,b\in\Z_9$, $a*b=\ba5(ab-a-b+\ba3)$, dando per noto che $*$ è associativa e commutativa.</p>`,
    punti: [
      r`Determinare tutti gli elementi $a\in\Z_9$ tali che $a*\ba0=\ba0$.`,
      r`Utilizzando quanto visto al punto precedente, dimostrare che $*$ ammette elemento neutro, determinandolo.`,
      r`Decidere se $\ba4$ è invertibile in $(\Z_9,*)$.`,
      r`Vero o falso: $\mathcal U(\Z_9,*)=\mathcal U(\Z_9,\cdot)$? (Qui $\cdot$ indica l'usuale operazione di moltiplicazione in $\Z_9$.)`,
      r`Decidere se $T:=\{\ba3,\ba7\}$ è o non è una parte chiusa di $(\Z_9,*)$.`],
    aiuti: [
      r`$\ba5$ è invertibile in $\Z_9$: si può cancellare.`,
      r`Se il neutro $u$ esiste, deve verificare $u*\ba0=\ba0$: i candidati sono quelli del punto (i).`,
      r`$\ba4*x=\ba3$ diventa un'equazione congruenziale: controlla il MCD.`],
    sol: [
      { r: r`Solo $\ba3$.`, h: r`<p>$a*\ba0=\ba5(-a+\ba3)=\ba0$; $\ba5$ è cancellabile perché $\mcd(5,9)=1$, quindi $a=\ba3$.</p>` },
      { r: r`$\ba3$`, h: r`<p>L'unico candidato è $\ba3$: $\ba3*b=\ba5(\ba3b-\ba3-b+\ba3)=\ba{10}b=b$ per ogni $b$, e $*$ è commutativa.</p>` },
      { r: r`No.`, h: r`<p>$\ba4*x=\ba5(\ba4x-\ba4-x+\ba3)=\ba{15}x-\ba5=\ba6x-\ba5$: deve essere $\ba3$, cioè $6x\equiv_98$. $\mcd(6,9)=3$ non divide $8$.</p>` },
      { r: r`Falso.`, h: r`<p>$\ba4$ è invertibile rispetto a $\cdot$ ($4\cdot7=28=3\cdot9+1$) e non rispetto a $*$. (E $\ba3$, che è il neutro di $*$, non è invertibile rispetto a $\cdot$.)</p>` },
      { r: r`No.`, h: r`<p>$\ba7*\ba7=\ba5(\ba{49}-\ba{14}+\ba3)=\ba5\cdot\ba{38}=\ba5\cdot\ba2=\ba1\notin T$.</p>` }],
    err: [r`Concludere che $\ba3$ è neutro solo perché $\ba3*\ba0=\ba0$: va controllato con tutti i $b$.`],
    cap: [6, 14, 15]
  });

  E({
    id: "op14", sez: "op", src: "20-01-20", n: 2, tit: "3ab sugli elementi non nulli di ℤ₇", liv: 2, min: 35,
    testo: r`<p>Sia $K=\Z_7\meno\{\ba0\}$.</p>`,
    punti: [
      r`Spiegare, fornendo una giustificazione completa, perché è ben definita l'operazione binaria $*\colon(a,b)\in K\times K\longmapsto\ba3ab\in K$.`,
      r`Decidere se $*$ è commutativa e se è associativa;`,
      r`stabilire se esiste (e nel caso, calcolare) l'elemento neutro in $(K,*)$.`,
      r`Perché, se $a$ è un intero coprimo con $7$, l'equazione congruenziale $3ax\equiv_7b$ ha sempre soluzione?`,
      r`Determinare una classe $a\in K$ tale che $\ba4*a=\ba6$.`,
      r`Se la domanda ha senso, determinare l'insieme degli elementi invertibili in $(K,*)$. Che tipo di struttura (semigruppo, monoide, gruppo) è $(K,*)$?`,
      r`Verificare che $L:=\{\ba2,\ba5\}$ è una parte chiusa di $(K,*)$ e che $(L,*)$ è un gruppo.`],
    aiuti: [
      r`Il rischio è che il prodotto venga $\ba0$: perché in $\Z_7$ non succede?`,
      r`Il neutro è l'inverso di $\ba3$ in $\Z_7$.`,
      r`Il punto (iv) serve per il punto (vi).`],
    sol: [
      { r: r`$\Z_7$ è un dominio di integrità, quindi $\ba3ab\ne\ba0$.`, h: r`<p>$7$ è primo: $\Z_7$ è un campo e non ha divisori dello zero non nulli. $\ba3$, $a$, $b$ sono diversi da $\ba0$, quindi lo è anche $\ba3ab$. Inoltre il prodotto in $\Z_7$ non dipende dai rappresentanti.</p>` },
      { r: r`Commutativa e associativa.`, h: r`<p>$\ba3ab=\ba3ba$; $(a*b)*c=\ba3(\ba3ab)c=\ba9abc=\ba3a(\ba3bc)=a*(b*c)$.</p>` },
      { r: r`$\ba5$`, h: r`<p>$\ba3ua=a$ per ogni $a\in K$ se e solo se $\ba3u=\ba1$: $u=\ba5$, perché $15=2\cdot7+1$.</p>` },
      { r: r`Perché $\mcd(3a,7)=1$.`, h: r`<p>$7$ è primo e non divide né $3$ né $a$, quindi $\mcd(3a,7)=1$, che divide ogni $b$.</p>` },
      { r: r`$\ba4$`, h: r`<p>$\ba{12}a=\ba6$, cioè $5a\equiv_76$. L'inverso di $5$ modulo $7$ è $3$: $a\equiv_718\equiv_74$. Verifica: $3\cdot4\cdot4=48=6\cdot7+6$.</p>` },
      { r: r`Tutti; $(K,*)$ è un gruppo abeliano.`, h: r`<p>La domanda ha senso perché c'è il neutro. $a*x=\ba5$ è $\ba3ax=\ba5$: per il punto (iv) ha sempre soluzione, e la soluzione non è $\ba0$ perché $\ba5\ne\ba0$.</p>` },
      { r: r`$\ba2*\ba2=\ba5$, $\ba2*\ba5=\ba2$, $\ba5*\ba5=\ba5$: chiusa, gruppo.`, h: r`<p>$\ba{12}=\ba5$, $\ba{30}=\ba2$, $\ba{75}=\ba5$. Contiene il neutro $\ba5$; $\ba2$ è l'inverso di sé stesso. L'associatività si eredita.</p>` }],
    err: [r`Usare $\ba1$ come neutro: $\ba1*a=\ba3a$.`, r`Nel punto (i) dire solo «il prodotto di classi è una classe»: bisogna escludere $\ba0$.`],
    cap: [6, 7, 14, 15]
  });

  E({
    id: "op15", sez: "op", src: "22-09-09", n: 4, tit: "Un anello su ℤ₆₂ con un prodotto strano", liv: 3, min: 35,
    testo: r`<p>In $S=\Z_{62}$ si considerino le operazioni $*$, definita da $(\forall a,b\in S)(a*b=\ba{10}ab)$, e $+$, l'usuale operazione di addizione in $\Z_{62}$. Sia poi $T=\{[2a]_{62}\mid a\in\Z\}$.</p>`,
    punti: [
      r`Stabilire se $(S,+,*)$ è un anello. Nel caso lo sia, rispondere anche alle domande che seguono.`,
      r`$(S,+,*)$ è commutativo? È unitario? (Nel caso, determinarne l'unità.) È integro? È un campo?`,
      r`$T$ costituisce un sottoanello di $(S,+,*)$? Se lo è, come anello, $(T,+,*)$ è unitario? (Nel caso, determinarne l'unità.) È integro? È un campo?`],
    aiuti: [
      r`$62=2\cdot31$. Un'unità $u$ di $S$ dovrebbe verificare $\ba{10}u=\ba1$.`,
      r`$\ba{31}*\ba1=\ba{310}$: quanto vale in $\Z_{62}$?`,
      r`In $T$ gli elementi sono $[2s]$: $\ba{10}u\cdot[2s]=[2s]$ si può dividere per $2$, modulo compreso.`,
      r`$T$ ha $31$ elementi. Che cosa sai dei domini di integrità finiti?`],
    sol: [
      { r: r`È un anello.`, h: r`<p>$(\Z_{62},+)$ è un gruppo abeliano. $*$ è associativa: $(a*b)*c=\ba{100}abc=a*(b*c)$. È distributiva: $a*(b+c)=\ba{10}ab+\ba{10}ac=a*b+a*c$, e dall'altro lato per commutatività.</p>` },
      { r: r`Commutativo; non unitario; non integro; non è un campo.`, h: r`<p>$\ba{10}ab=\ba{10}ba$. Un'unità $u$ darebbe $u*\ba1=\ba{10}u=\ba1$, ma $\mcd(10,62)=2\nmid1$: non c'è. $\ba{31}*\ba1=\ba{310}=\ba0$ ($310=5\cdot62$) con $\ba{31}\ne\ba0$ e $\ba1\ne\ba0$: non è integro. Senza unità non può essere un campo.</p>` },
      { r: r`Sottoanello sì; unitario con unità $\ba{28}$; integro; è un campo.`, h: r`<p><b>Sottoanello</b>: differenza e prodotto di classi di numeri pari sono classi di numeri pari ($62$ è pari, quindi la parità non dipende dal rappresentante).</p><p><b>Unità</b>: serve $u$ pari con $10u\cdot2s\equiv_{62}2s$ per ogni $s$, cioè $10us\equiv_{31}s$, cioè $10u\equiv_{31}1$. L'inverso di $10$ modulo $31$ è $28$ ($280=9\cdot31+1$), che è pari: $u=\ba{28}$.</p><p><b>Integro</b>: $[2a]*[2b]=[40ab]=\ba0$ se e solo se $31\mid20ab$, cioè $31\mid a$ o $31\mid b$ ($31$ è primo e non divide $20$), cioè $[2a]=\ba0$ o $[2b]=\ba0$.</p><p><b>Campo</b>: è commutativo, unitario e integro, quindi un dominio di integrità; ha $31$ elementi, e un dominio di integrità finito è un campo.</p>` }],
    err: [r`Dire che un sottoanello di un anello non unitario non può essere unitario: $T$ lo è, con un'unità che in $S$ non è un'unità.`, r`Prendere come unità di $T$ una classe dispari.`],
    cap: [6, 7, 13, 14, 15]
  });

  // ==================== EQUIVALENZE ====================
  E({
    id: "eq8", sez: "eq", src: "12-09-06", n: 3, tit: "Quadrati modulo 8", liv: 1, min: 25, nomi: ["def", "i", "ii", "iii", "iv"],
    testo: r`<p>Sia $\sim$ la relazione binaria definita in $J:=\{0,1,2,3,4,5,6,7,8,9\}$ ponendo $a\sim b\sse a^2-1\equiv_8b^2-1$ per ogni $a,b\in J$.</p>`,
    punti: [
      r`Data una relazione di equivalenza $\alpha$ su un insieme $K$, cosa è, per definizione, la classe di equivalenza rispetto ad $\alpha$ di un elemento $t\in K$? E cosa è l'insieme quoziente $K/\alpha$?`,
      r`Dopo aver verificato che $\sim$ è una relazione di equivalenza, si descrivano esplicitamente $[2]_\sim$ e $[9]_\sim$.`,
      r`Quanti e quali sono gli elementi di $J/\!\sim$?`,
      r`Descrivere, se possibile, un sottoinsieme $A$ di $J$ tale che $|A|=6$ e, rispetto alla relazione di equivalenza indotta su esso da $\sim$, $A$ abbia esattamente due classi.`,
      r`Infine, si consideri la relazione di equivalenza $\tau$ definita in $\Z$ ponendo $a\,\tau\,b\sse a^2-1\equiv_8b^2-1$ per ogni $a,b\in\Z$. Quanti elementi ha $\Z/\tau$?`],
    aiuti: [
      r`$-1$ non conta niente: la relazione è $a^2\equiv_8b^2$.`,
      r`Fai la tabella dei resti di $a^2$ modulo $8$ per $a$ da $0$ a $9$: escono solo tre valori.`,
      r`Per il punto (iii) scegli due classi e prendi in tutto sei elementi, almeno uno per ciascuna.`],
    sol: [
      { r: r`$[t]_\alpha=\{x\in K\mid x\,\alpha\,t\}$; $K/\alpha=\{[t]_\alpha\mid t\in K\}$.`, h: r`<p>La classe di $t$ è l'insieme degli elementi in relazione con $t$; il quoziente è l'insieme di tutte le classi.</p>` },
      { r: r`$[2]_\sim=\{2,6\}$; $[9]_\sim=\{1,3,5,7,9\}$.`, h: r`<p>$a\sim b$ se e solo se $a^2$ e $b^2$ hanno lo stesso resto modulo $8$: $\sim$ è il nucleo dell'applicazione che ad $a$ associa quel resto, quindi è di equivalenza.</p><div class="tw"><table class="t c"><tbody><tr><th>$a$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td></tr><tr><th>resto di $a^2$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$4$</td><td>$1$</td><td>$0$</td><td>$1$</td></tr></tbody></table></div>` },
      { r: r`$3$: $\{0,4,8\}$, $\{2,6\}$, $\{1,3,5,7,9\}$.`, h: r`<p>I resti che compaiono sono $0$, $4$ e $1$.</p>` },
      { r: r`Per esempio $A=\{0,1,3,5,7,9\}$.`, h: r`<p>Le classi in $A$ sono $\{0\}$ e $\{1,3,5,7,9\}$. Va bene ogni $A$ con sei elementi che ne prende da due classi soltanto, almeno uno per ciascuna.</p>` },
      { r: r`$3$`, h: r`<p>Il resto di $a^2$ modulo $8$ dipende solo dal resto di $a$ modulo $8$, e dalla tabella i valori possibili sono $0$, $1$, $4$.</p>` }],
    err: [r`Pensare che $a^2\equiv_8b^2$ equivalga ad $a\equiv_8\pm b$: $1$ e $3$ hanno quadrati congrui, ma $3\not\equiv_8\pm1$.`],
    cap: [8, 14]
  });

  // ==================== APPLICAZIONI ====================
  E({
    id: "fn6", sez: "fn", src: "12-02-23", n: 3, tit: "Il resto della cardinalità modulo 5", liv: 2, min: 30,
    testo: r`<p>Si consideri l'applicazione $f\colon\pw(\Z)\to\Z$ definita da $$f(X)=\begin{cases}-1&\text{se }X\text{ è infinito}\\\operatorname{rest}(|X|,5)&\text{se }X\text{ è finito,}\end{cases}$$ dove $\operatorname{rest}(|X|,5)$ è il resto della divisione di $|X|$ per $5$.</p>`,
    punti: [
      r`Determinare $\im{f}(\pw(\Z))$.`,
      r`Per ogni $x\in\im{f}(\pw(\Z))$ determinare un $X\in\pw(\Z)$ tale che $f(X)=x$.`,
      r`Posto $K:=\{x\in\Z\mid1\le x\le10\}$, sia $T=\{X\in\pw(K)\mid f(X)=0\}$. Caratterizzare, in termini dei loro ordini, gli elementi di $T$ e determinare $|T|$, facendo uso di un'opportuna nozione di calcolo combinatorio.`,
      r`Stabilire se $(T,\subseteq)$ è un reticolo; in caso di risposta affermativa dire se esso è distributivo e se è complementato.`],
    aiuti: [
      r`I resti modulo $5$ sono cinque, più il valore degli insiemi infiniti.`,
      r`Un insieme finito ha $f(X)=0$ se la sua cardinalità è multipla di $5$: quali multipli di $5$ sono possibili dentro $K$?`,
      r`Disegna il diagramma: $\varnothing$ in basso, $K$ in alto, tutto il resto in mezzo.`],
    sol: [
      { r: r`$\{-1,0,1,2,3,4\}$`, h: r`<p>$-1$ si ottiene con gli insiemi infiniti; il resto di una divisione per $5$ sta in $\{0,1,2,3,4\}$, e tutti i resti si ottengono.</p>` },
      { r: r`$-1$: $\Z$; $0$: $\varnothing$; $1$: $\{1\}$; $2$: $\{1,2\}$; $3$: $\{1,2,3\}$; $4$: $\{1,2,3,4\}$.`, h: r`<p>Sono solo esempi: per $0$ va bene anche un insieme con $5$ elementi.</p>` },
      { r: r`Le parti di $K$ con $0$, $5$ o $10$ elementi: $|T|=1+\binom{10}5+1=254$.`, h: r`<p>$f(X)=0$ se e solo se $5$ divide $|X|$, e $0\le|X|\le10$. Con $0$ elementi c'è $\varnothing$, con $10$ c'è $K$, con $5$ ce ne sono $\binom{10}5=252$.</p>` },
      { r: r`Reticolo complementato, non distributivo.`, h: r`<p>$\varnothing$ è il minimo e $K$ il massimo. Due parti diverse con $5$ elementi non sono mai una dentro l'altra, quindi l'unico minorante comune in $T$ è $\varnothing$ e l'unico maggiorante comune è $K$: inf $\varnothing$, sup $K$. È un reticolo.</p><p>Ogni parte con $5$ elementi è complemento di tutte le altre con $5$ elementi: è complementato, e siccome i complementi non sono unici non è distributivo.</p>` }],
    err: [r`Calcolare inf e sup con $\cap$ e $\cup$: in $T$ non funziona, perché $X\cap Y$ di solito non ha $0$, $5$ o $10$ elementi.`, r`Dimenticare $\varnothing$ e $K$ nel conteggio.`],
    cap: [5, 9, 12, 17]
  });

  E({
    id: "fn7", sez: "fn", src: "14-03-18", n: 2, tit: "Specchiare un insieme", liv: 1, min: 20,
    testo: r`<p>Posto $S=\{n\in\N\mid n\le10\}$, per ogni parte $X$ di $S$ si ponga $\widehat X=\{10-x\mid x\in X\}$ e si consideri l'applicazione $f\colon X\in\pw(S)\mapsto\widehat X\in\pw(S)$.</p>`,
    punti: [
      r`Determinare $f(\{1\})$, $f(\{5,7\})$ e $f(S)$;`,
      r`$f$ è iniettiva?`,
      r`$f$ è suriettiva?`,
      r`Calcolare l'applicazione composta $f\circ f$. Detto $\Re$ il nucleo di equivalenza di $f$, si descrivano gli elementi di $\pw(S)/\Re$ e si calcoli $|\pw(S)/\Re|$.`],
    aiuti: [
      r`$10-(10-x)=x$.`,
      r`Se $f\circ f$ è l'identità, che cosa sai dell'iniettività e della suriettività di $f$?`,
      r`Il nucleo di un'applicazione iniettiva è sempre la stessa relazione: quale?`],
    sol: [
      { r: r`$\{9\}$; $\{3,5\}$; $S$.`, h: r`<p>$10-1=9$; $10-5=5$ e $10-7=3$; mentre $x$ percorre $\{0,\dots,10\}$ anche $10-x$ lo percorre.</p>` },
      { r: r`Sì.`, h: r`<p>Per il punto (iv) $f\circ f=\id_{\pw(S)}$: $f$ ha una retrazione (sé stessa), quindi è iniettiva.</p>` },
      { r: r`Sì.`, h: r`<p>Per lo stesso motivo $f$ ha una sezione. In ogni caso $Y=f(\widehat Y)$. (Oppure: $\pw(S)$ è finito e $f$ è iniettiva.)</p>` },
      { r: r`$f\circ f=\id_{\pw(S)}$; le classi sono $\{X\}$ con $X\in\pw(S)$; $|\pw(S)/\Re|=2^{11}$.`, h: r`<p>$f(f(X))=\{10-(10-x)\mid x\in X\}=X$. $f$ è iniettiva, quindi il suo nucleo è l'uguaglianza: ogni classe ha un solo elemento, e le classi sono tante quante le parti di $S$, che ha $11$ elementi.</p>` }],
    err: [r`Contare $10$ elementi in $S$: c'è anche lo $0$.`],
    cap: [5, 8, 11]
  });

  // ==================== CONTARE ====================
  E({
    id: "ct6", sez: "ct", src: "~18-03-16", n: 2, tit: "Terne ordinate e terne crescenti", liv: 2, min: 25, nomi: ["i", "ii.a", "ii.b", "ii.c"],
    testo: r`<p>Siano $S=\{n\in\N\mid1\le n\le99\}$, $S^3=S\times S\times S$ e $T=\{(a,b,c)\in S^3\mid a\ne b\ne c\ne a\}$, l'insieme delle terne ordinate di elementi di $S$ a coordinate a due a due distinte.</p><p>Si consideri l'applicazione $f\colon T\to T$ così definita: per ogni $(a,b,c)\in T$, l'immagine di $(a,b,c)$ mediante $f$ è quell'unica terna $(u,v,w)\in T$ tale che $\{u,v,w\}=\{a,b,c\}$ e $u<v<w$ (ad esempio, $f((3,1,7))=(1,3,7)$).</p>`,
    punti: [
      r`Fornire un'espressione per $|T|$ (indicare $|T|$ come prodotto nel modo più semplice possibile, senza svolgere le moltiplicazioni).`,
      r`$f$ è iniettiva? È suriettiva?`,
      r`Detto $\Re$ il nucleo di equivalenza di $f$, per ogni $(a,b,c)\in T$ determinare $|[(a,b,c)]_\Re|$.`,
      r`Calcolare $|T/\Re|$. (Avendo calcolato $|T|$ e la cardinalità di ciascuna classe di equivalenza, è facile dire quante sono le classi di equivalenza).`],
    aiuti: [
      r`$99$ scelte per la prima coordinata, poi …`,
      r`$(3,1,7)$ può essere un'immagine?`,
      r`In quanti modi si possono mettere in ordine tre numeri distinti?`],
    sol: [
      { r: r`$99\cdot98\cdot97$`, h: r`<p>La seconda coordinata deve essere diversa dalla prima, la terza da tutte e due.</p>` },
      { r: r`Né iniettiva né suriettiva.`, h: r`<p>$f((3,1,7))=f((1,3,7))$. $(3,1,7)$ non è mai un'immagine, perché le immagini sono terne crescenti.</p>` },
      { r: r`$3!=6$`, h: r`<p>Due terne sono equivalenti se hanno gli stessi tre elementi: la classe è formata da tutti i modi di ordinarli.</p>` },
      { r: r`$\frac{99\cdot98\cdot97}6=\binom{99}3$`, h: r`<p>Le classi hanno tutte $6$ elementi, quindi sono $|T|:6$. Corrispondono alle parti di $S$ con tre elementi: è il motivo per cui $\binom nk=\frac{n!}{k!(n-k)!}$.</p>` }],
    err: [r`Leggere $a\ne b\ne c\ne a$ come «$a\ne b$ e $b\ne c$»: l'ultima condizione dice anche $a\ne c$.`],
    cap: [5, 8, 11, 12]
  });

  E({
    id: "ct7", sez: "ct", src: "18-06-20", n: 5, tit: "Stringhe senza ripetizioni", liv: 1, min: 12,
    testo: r`<p>Dato un insieme $P$ di $17$ caratteri, sia $W$ l'insieme delle stringhe di caratteri in $P$ di lunghezza $10$. Esprimere (senza calcolare!):</p>`,
    punti: [r`$|W|$;`, r`il numero $\lambda_1$ delle stringhe in $W$ prive di ripetizioni;`, r`il numero $\lambda_2$ delle stringhe in $W$ prive di occorrenze consecutive di uno stesso carattere.`],
    aiuti: [r`«Prive di ripetizioni»: tutti i caratteri sono diversi.`, r`Per $\lambda_2$ costruisci la stringa da sinistra a destra: quante scelte hai dopo la prima?`],
    sol: [
      { r: r`$17^{10}$`, h: r`<p>$17$ scelte per ognuna delle $10$ posizioni.</p>` },
      { r: r`$\frac{17!}{7!}$`, h: r`<p>$17\cdot16\cdots8$: dieci fattori, uno in meno ogni volta. Sono le applicazioni iniettive da un insieme di $10$ elementi in uno di $17$.</p>` },
      { r: r`$17\cdot16^9$`, h: r`<p>Il primo carattere è libero; ognuno degli altri nove deve essere diverso solo da quello che lo precede.</p>` }],
    err: [r`Confondere «senza ripetizioni» con «senza ripetizioni consecutive»: in $aba$ la $a$ si ripete, ma non due volte di seguito.`],
    cap: [11, 12]
  });

  E({
    id: "ct8", sez: "ct", src: "22-07-13", n: 1, tit: "Applicazioni che dipendono dal resto modulo 4", liv: 2, min: 20, nomi: ["i", "ii.1", "ii.2", "ii.3", "ii.4"],
    testo: r`<p>Siano $A=\{n\in\N\mid n<1000\}$ e $B=\{34,72,108\}$. Sia $S$ l'insieme delle applicazioni $f\colon A\to B$ tali che, per ogni $a,b\in A$, $a\equiv_4b\Rightarrow f(a)=f(b)$. (Dunque, ad esempio, se $f\in S$ si ha $f(0)=f(4)=\cdots$ ed anche $f(1)=f(5)=\cdots$)</p>`,
    punti: [
      r`Sia $f\colon X\to Y$ un'applicazione. Completare la frase: $f$ <i>non</i> è iniettiva se e solo se … $a,b\in$ …`,
      r`È vero o falso che tutte le applicazioni costanti $A\to B$ appartengono a $S$?`,
      r`Indicare (senza effettuare calcoli!) il numero delle applicazioni costanti $A\to B$;`,
      r`il numero delle applicazioni iniettive appartenenti a $S$;`,
      r`$|S|$.`],
    aiuti: [
      r`Un'applicazione di $S$ è determinata dai valori su $0,1,2,3$. Perché?`,
      r`Quanti elementi hanno $A$ e $B$? Ci può essere un'applicazione iniettiva?`],
    sol: [
      { r: r`… esistono $a,b\in X$ tali che $a\ne b$ e $f(a)=f(b)$.`, h: r`<p>È la negazione di $\forall a,b\in X\,(f(a)=f(b)\Rightarrow a=b)$.</p>` },
      { r: r`Vero.`, h: r`<p>Se $f$ è costante, $f(a)=f(b)$ per ogni $a,b$: l'implicazione è sempre vera.</p>` },
      { r: r`$3$`, h: r`<p>Una per ogni elemento di $B$.</p>` },
      { r: r`$0$`, h: r`<p>$|A|=1000>3=|B|$: non ci sono applicazioni iniettive $A\to B$. (E comunque in $S$ si ha $f(0)=f(4)$.)</p>` },
      { r: r`$3^4$`, h: r`<p>$f\in S$ è costante su ognuna delle quattro classi di $A$ modulo $4$: basta scegliere, liberamente, i valori su $0,1,2,3$. $S$ corrisponde alle applicazioni da un insieme di $4$ elementi in $B$.</p>` }],
    err: [r`Rispondere $4^3$: la base è la cardinalità del codominio.`, r`Rispondere $3^{250}$: le classi sono $4$, ciascuna con $250$ elementi.`],
    cap: [5, 8, 11, 14]
  });

  // ==================== ARITMETICA ====================
  E({
    id: "ar6", sez: "ar", src: ["18-06-20", "22-01-13", "22-07-13"], tit: "Altre tre equazioni congruenziali", liv: 1, min: 25,
    testo: r`<p>Determinare gli insiemi delle soluzioni (in $\Z$) delle equazioni congruenziali che seguono.</p>`,
    punti: [
      r`$30x\equiv_{74}4$ <span class="mut">(20 giugno 2018, es. 7)</span>`,
      r`$88x\equiv_{126}12$ e $88x\equiv_{126}13$ <span class="mut">(13 gennaio 2022, es. 4)</span>`,
      r`$92x-2\equiv_{116}10$ e $920x-20\equiv_{1160}100$ <span class="mut">(13 luglio 2022, es. 3)</span>`],
    aiuti: [
      r`$\mcd(30,74)=2$: dopo aver diviso, l'inverso si trova a occhio con $15\cdot5$.`,
      r`Il MCD è lo stesso per tutte e due: divide $12$? E $13$?`,
      r`La seconda equazione del punto (iii) è la prima con tutto moltiplicato per $10$, modulo compreso.`],
    sol: [
      { r: r`$[10]_{37}$`, h: r`<p>$\mcd(30,74)=2$ divide $4$: $15x\equiv_{37}2$. $15\cdot5=75=2\cdot37+1$: l'inverso di $15$ è $5$, quindi $x\equiv_{37}10$.</p>` },
      { r: r`$[3]_{63}$; $\varnothing$.`, h: r`<p>$\mcd(88,126)=2$. $2\mid12$: $44x\equiv_{63}6$. Euclide: $63=44+19$, $44=2\cdot19+6$, $19=3\cdot6+1$; risalendo $1=19-3\cdot6=7\cdot19-3\cdot44=7\cdot63-10\cdot44$. L'inverso di $44$ è $-10$, quindi $x\equiv_{63}-60\equiv_{63}3$. $2\nmid13$: la seconda non ha soluzioni.</p>` },
      { r: r`$[14]_{29}$ per tutte e due.`, h: r`<p>$92x\equiv_{116}12$, $\mcd(92,116)=4$ divide $12$: $23x\equiv_{29}3$, cioè $-6x\equiv_{29}3$. $-6\cdot(-5)=30\equiv_{29}1$, quindi $x\equiv_{29}-15\equiv_{29}14$.</p><p>$920x\equiv_{1160}120$ si ottiene dalla precedente moltiplicando per $10$ i due membri e il modulo: $1160\mid920x-120$ se e solo se $116\mid92x-12$. Stesse soluzioni.</p>` }],
    err: [r`Nel punto (iii) rifare tutto da capo con numeri dieci volte più grandi.`, r`Scrivere $[3]_{126}$: si perde metà delle soluzioni.`],
    cap: [13, 15]
  });
})();
