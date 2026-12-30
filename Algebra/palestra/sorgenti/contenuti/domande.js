/* Domande della prima parte della prova.
   Q(id, sezione, fonte, tipo, testo, righe, nota)
   fonte: "26-06-16" = testo originale di quella prova; "~24-06-13" = adattata da quella prova; "" = nuova
   tipo:  "vf" vero/falso, "sn" sì/no, "segna" marcare tutte e sole, [..] scelte a piacere,
          {col: [..]} griglia di caselle, "aperta" risposta da scrivere (la nota è la risposta modello)
   righe: [testo, risposta, perché]; nella griglia la risposta è un elenco di 0/1, una per colonna */
const DOM = [];
(() => {
  const r = String.raw;
  const Q = (id, sez, src, tipo, testo, righe, nota) => DOM.push({ id, sez, src, tipo, testo, righe, nota });

  // ==================== 16 giugno 2026 ====================
  Q("a1", "lg", "26-06-16", "aperta", r`Scrivere una negazione di $\forall x(\psi\to\varphi)$ (che non inizi con «$\neg$»).`, null,
    r`<p>$\exists x(\psi\land\neg\varphi)$.</p><p>Due passaggi: negare un $\forall$ dà un $\exists$; un'implicazione è falsa solo quando l'ipotesi è vera e la tesi è falsa, quindi $\neg(\psi\to\varphi)$ equivale a $\psi\land\neg\varphi$. L'errore classico è lasciare la freccia e scrivere $\exists x(\psi\to\neg\varphi)$.</p>`);
  Q("a2", "in", "26-06-16", "segna", r`Assumendo $x=(a\meno b)\cup(b\meno c)$ e $y=(a\cup b)\meno c$, marcare, tra le seguenti, tutte (e sole) le formule che sono vere per ogni scelta di $a$, $b$ e $c$.`, [
    [r`$x\subseteq y$`, 0, r`Con $a=c=\{1\}$ e $b=\varnothing$ si ha $x=\{1\}$ e $y=\varnothing$.`],
    [r`$x\subset y$`, 0, r`Falsa già perché può mancare $x\subseteq y$ (stesso esempio).`],
    [r`$x=y$`, 0, r`Stesso esempio: $x=\{1\}$, $y=\varnothing$.`],
    [r`$x\ne y$`, 0, r`Con $a=b=c=\varnothing$ sono tutti e due vuoti, quindi uguali.`],
    [r`$y\subseteq x$`, 1, r`Se $t\in y$ allora $t\notin c$ e $t\in a$ o $t\in b$. Se $t\in b$, allora $t\in b\meno c\subseteq x$; se $t\notin b$, allora $t\in a\meno b\subseteq x$.`],
    [r`$y\subset x$`, 0, r`Con $a=b=c=\varnothing$ sono uguali, quindi l'inclusione non è stretta.`]]);
  Q("a3", "ar", "26-06-16", "sn", r`Per ciascuno dei valori di $m$ elencati, dire se $[12]_m$ è o non è un elemento invertibile di $(\Z_m,\cdot)$.`, [
    [r`$m=20$`, "no", r`$\mcd(12,20)=4\ne1$.`],
    [r`$m=7$`, "sì", r`$\mcd(12,7)=1$: $[12]_7=[5]_7$ e $5\cdot3=15\equiv_7 1$.`],
    [r`$m=25$`, "sì", r`$\mcd(12,25)=1$.`],
    [r`$m=27$`, "no", r`$\mcd(12,27)=3$.`],
    [r`$m=3000$`, "no", r`$12$ divide $3000$: $\mcd(12,3000)=12$.`]],
    r`Regola: $[a]_m$ è invertibile se e solo se $\mcd(a,m)=1$.`);
  Q("a4", "eq", "26-06-16", "vf", r`Sia $a$ un insieme di cardinalità $5$. Vero o falso?`, [
    [r`$a$ ha una partizione di cardinalità $2^5$`, "F", r`I blocchi sono non vuoti e disgiunti: sono al massimo $5$, uno per elemento.`],
    [r`$a$ ha una partizione i cui elementi hanno tutti cardinalità $1$`, "V", r`$\{\{x\}\mid x\in a\}$.`],
    [r`$a$ ha una partizione i cui elementi hanno tutti cardinalità $2$`, "F", r`La somma delle cardinalità dei blocchi è $5$, che è dispari.`],
    [r`$a$ ha una partizione di cardinalità $1$`, "V", r`$\{a\}$, con un solo blocco.`]]);
  Q("a5", "or", "26-06-16", "vf", r`Indicando con $|$ la relazione di divisibilità in $\N$ o in $\Z$, le affermazioni che seguono sono vere o false?`, [
    [r`$(\N,|)$ è un insieme ordinato`, "V", r`In $\N$ la divisibilità è riflessiva, transitiva e antisimmetrica.`],
    [r`$(\N,|)$ è un insieme totalmente ordinato`, "F", r`$2$ e $3$ non sono confrontabili.`],
    [r`$(\Z,|)$ è un insieme ordinato`, "F", r`Non è antisimmetrica: $1\mid-1$ e $-1\mid1$, ma $1\ne-1$.`],
    [r`$(\Z,|)$ è un insieme totalmente ordinato`, "F", r`Non è nemmeno un insieme ordinato.`]]);
  Q("a6", "fn", "26-06-16", ["E", "N", "X"], r`Sia data un'applicazione $f\colon a\to b$. Di ciascuna delle seguenti formule si dica se equivale alla proprietà che $f$ sia iniettiva (E), alla proprietà che $f$ NON sia iniettiva (N), oppure a nessuna delle due (X).`, [
    [r`$\forall x,y\in a\,(x=y\Rightarrow f(x)=f(y))$`, "X", r`Vale per ogni applicazione: elementi uguali hanno immagini uguali. L'iniettività è l'implicazione opposta.`],
    [r`$\exists x,y\in a\,(x\ne y\land f(x)=f(y))$`, "N", r`È la negazione di $\forall x,y\in a\,(f(x)=f(y)\Rightarrow x=y)$.`],
    [r`$\exists x,y\in a\,(x\ne y\lor f(x)=f(y))$`, "X", r`Basta prendere $x=y$: è vera per ogni $f$ con dominio non vuoto, iniettiva o no.`]]);

  // ==================== 9 luglio 2026 ====================
  Q("b1", "lg", "26-07-09", "segna", r`Marcare tutte e sole le forme proposizionali logicamente equivalenti a $\neg((p\lor q)\to p)$.`, [
    [r`$q\land\neg p$`, 1, r`$\neg((p\lor q)\to p)$ equivale a $(p\lor q)\land\neg p$, cioè a $q\land\neg p$: vera solo per $p$ falsa e $q$ vera.`],
    [r`$p\land\neg q$`, 0, r`È vera per $p$ vera e $q$ falsa, dove la forma data è falsa.`],
    [r`$q\to p$`, 0, r`È la negazione della forma data: $(p\lor q)\to p$ equivale a $q\to p$.`],
    [r`$(p\lor q)\land\neg p$`, 1, r`Negazione di un'implicazione: ipotesi vera e tesi falsa.`],
    [r`$\neg p\land\neg q$`, 0, r`È vera quando $p$ e $q$ sono false, dove la forma data è falsa.`],
    [r`$\neg(\neg(p\lor q)\lor p)$`, 1, r`$A\to B$ equivale a $\neg A\lor B$: è la forma data riscritta.`]]);
  Q("b2", "op", "26-07-09", { col: ["campo", "dominio di integrità", "booleano", "divisori dello zero non nulli"] }, r`Per ciascuno degli anelli qui elencati, indicare tutte e sole le proprietà vere.`, [
    [r`$(\Z_2,+,\cdot)$`, [1, 1, 1, 0], r`$2$ è primo, quindi è un campo; $\ba0^2=\ba0$ e $\ba1^2=\ba1$, quindi è booleano.`],
    [r`$(\Z_6,+,\cdot)$`, [0, 0, 0, 1], r`$\ba2\cdot\ba3=\ba0$; non è booleano perché $\ba2^2=\ba4$.`],
    [r`$(\Z_{11},+,\cdot)$`, [1, 1, 0, 0], r`$11$ è primo; non è booleano perché $\ba2^2=\ba4\ne\ba2$.`],
    [r`$(\Z_{12},+,\cdot)$`, [0, 0, 0, 1], r`$\ba3\cdot\ba4=\ba0$; $\ba2^2=\ba4$.`],
    [r`$(\Z_4,+,\cdot)$`, [0, 0, 0, 1], r`$\ba2\cdot\ba2=\ba0$, quindi $\ba2^2\ne\ba2$.`]],
    r`Un anello $\Z_m$ è un campo se e solo se $m$ è primo, ed è lo stesso che chiedere che sia un dominio. L'unico $\Z_m$ booleano con più di un elemento è $\Z_2$.`);
  Q("b3", "or", "26-07-09", "vf", r`Sia $S=\{1,2,3,4,6,12,18,36\}$ e consideriamo l'insieme $(S,|)$ ordinato per divisibilità. Vero o falso?`, [
    [r`$(S,|)$ è un reticolo`, "V", r`Le coppie non confrontabili sono $\{2,3\}$, $\{3,4\}$, $\{4,6\}$, $\{4,18\}$, $\{12,18\}$: hanno inf $1,1,2,2,6$ e sup $6,12,12,36,36$.`],
    [r`$1=\min(S,|)$`, "V", r`$1$ divide tutti.`],
    [r`$(S,|)$ è totalmente ordinato`, "F", r`$2$ e $3$ non sono confrontabili.`],
    [r`$\inf(\{12,18\})=6$`, "V", r`I minoranti sono $1,2,3,6$ e il più grande è $6$.`],
    [r`Ogni sottoinsieme ordinato non vuoto di $(S,|)$ ha massimo`, "F", r`$\{2,3\}$ non ha massimo.`]]);
  Q("b4", "or", "26-07-09", "vf", r`Sia $L=\pw(\{1,2,3\})$, ordinato per inclusione. Vero o falso?`, [
    [r`$L$ è un reticolo booleano`, "V", r`L'insieme delle parti è sempre distributivo e complementato.`],
    [r`L'insieme degli elementi di cardinalità pari è un sottoreticolo di $L$`, "F", r`$\{1,2\}\cap\{2,3\}=\{2\}$ ha cardinalità dispari.`],
    [r`Il sottoinsieme ordinato $\{x\in L\mid\{1\}\subseteq x\subseteq\{1,2,3\}\}$ ha $4$ elementi ed è un reticolo booleano`, "V", r`Sono $\{1\},\{1,2\},\{1,3\},\{1,2,3\}$: è isomorfo a $\pw(\{2,3\})$.`],
    [r`Ogni elemento di $L$ ha un unico complemento`, "V", r`In un reticolo distributivo il complemento, se c'è, è unico: qui è $\{1,2,3\}\meno x$.`],
    [r`$\{\varnothing,\{1\},\{1,2\},\{1,2,3\}\}$ è un sottoreticolo di $L$`, "V", r`È una catena: inf e sup di due elementi sono i due elementi stessi.`]]);
  Q("b5", "op", "26-07-09", "sn", r`Sia $*$ l'operazione binaria in $\Z_{10}$ definita da: $\forall a,b\in\Z_{10}\,(a*b=\ba3a+\ba7b)$.`, [
    [r`$\ba0$ è l'unico idempotente in $(\Z_{10},*)$?`, "sì", r`$a*a=\ba{10}a=\ba0$, quindi $a*a=a$ solo per $a=\ba0$.`],
    [r`$*$ è associativa?`, "no", r`$(a*b)*c=\ba9a+\ba1b+\ba7c$, invece $a*(b*c)=\ba3a+\ba1b+\ba9c$. Con $a=\ba1$, $b=c=\ba0$ vengono $\ba9$ e $\ba3$.`],
    [r`$(\Z_{10},*)$ ha un neutro a destra?`, "no", r`Servirebbe $\ba3a+\ba7r=a$ per ogni $a$: con $a=\ba0$ viene $r=\ba0$, ma $\ba1*\ba0=\ba3\ne\ba1$.`],
    [r`$*$ è commutativa?`, "no", r`$\ba1*\ba0=\ba3$ e $\ba0*\ba1=\ba7$.`]]);
  Q("b6", "ar", "26-07-09", "vf", r`Sia $n=2^{100}\cdot3\cdot5$. Vero o falso?`, [
    [r`$-2^{100}\cdot3^2\cdot5\cdot7$ è un mcm tra $n$ e $2\cdot3^2\cdot7$ in $(\Z,\cdot)$`, "V", r`Si prende il massimo esponente di ogni primo: $2^{100}\cdot3^2\cdot5\cdot7$. In $\Z$ è un mcm anche il suo opposto.`],
    [r`Il numero dei divisori di $n$ in $\N$ multipli di $6$ è $100\cdot1\cdot(1+1)$`, "V", r`Esponente di $2$ da $1$ a $100$ ($100$ scelte), esponente di $3$ uguale a $1$ ($1$ scelta), esponente di $5$ in $\{0,1\}$ ($2$ scelte).`],
    [r`Il numero dei divisori di $n$ in $\N$ è $(100+1)(1+1)(1+1)$`, "V", r`Ogni esponente va da $0$ al massimo: esponente più uno, e si moltiplica.`],
    [r`Il numero dei divisori di $n$ in $\Z$ è $2(100+1)(1+1)(1+1)$`, "V", r`In $\Z$ ogni divisore positivo si porta dietro il suo opposto.`]]);

  // ==================== 28 luglio 2026 ====================
  Q("c1", "or", "26-07-28", "vf", r`Sia $L$ l'insieme delle parti infinite di $\Z$, ordinato per inclusione. Vero o falso?`, [
    [r`$L$ ha elementi massimali`, "V", r`$\Z$ è infinito e contiene tutti gli altri: è il massimo.`],
    [r`$L$ ha elementi minimali`, "F", r`Se $x$ è infinito e $t\in x$, anche $x\meno\{t\}$ è infinito ed è più piccolo di $x$.`],
    [r`$L$ è totalmente ordinato`, "F", r`I pari e i dispari non sono contenuti gli uni negli altri.`],
    [r`Esistono in $L$ due elementi non confrontabili tra loro`, "V", r`$2\Z$ e $2\Z+1$.`]]);
  Q("c2", "in", "26-07-28", "segna", r`Ponendo $x=(a\meno b)\cup(a\cap c)$ e $y=a\cap(b\cup c)$, marcare tutte e sole le affermazioni vere per ogni scelta di $a$, $b$, $c$.`, [
    [r`$x\subseteq a$`, 1, r`Sia $a\meno b$ sia $a\cap c$ sono contenuti in $a$.`],
    [r`se $b\subseteq c$, allora $y=a\cap c$`, 1, r`Se $b\subseteq c$ allora $b\cup c=c$.`],
    [r`$x\cap y=a\cap c$`, 1, r`Un elemento di $a$ sta in $x$ se «non è in $b$ o è in $c$», sta in $y$ se «è in $b$ o è in $c$»: le due cose insieme dicono che è in $c$.`],
    [r`$y\subseteq x$`, 0, r`Con $a=b=\{1\}$ e $c=\varnothing$: $y=\{1\}$, $x=\varnothing$.`],
    [r`$x\cup y=a$`, 1, r`Un elemento di $a$ o non è in $b$ (e sta in $x$) o è in $b$ (e sta in $y$).`]]);
  Q("c3", "ct", "26-07-28", "vf", r`Sia $s$ un insieme di cardinalità $8$. Vero o falso?`, [
    [r`Il numero delle parti di $s$ di cardinalità $3$ è $\binom83$`, "V", r`È la definizione di coefficiente binomiale.`],
    [r`Il numero delle parti di $s$ di cardinalità almeno $6$ è $\binom86+\binom87+\binom88$`, "V", r`Almeno $6$ vuol dire $6$, $7$ oppure $8$: casi disgiunti, si somma.`],
    [r`Il numero delle parti di $s$ di cardinalità pari è $2^0+2^2+2^4+2^6+2^8$`, "F", r`È $\binom80+\binom82+\binom84+\binom86+\binom88=2^7=128$; la somma scritta vale $341$, più di tutte le $2^8=256$ parti.`],
    [r`Il numero delle parti di $\pw(s)$ di cardinalità $3$ è $\binom{2^8}{3}$`, "V", r`$|\pw(s)|=2^8$, e si scelgono $3$ dei suoi elementi.`]]);
  Q("c4", "op", "26-07-28", ["V", "F", "?"], r`Supposti dati un monoide $M$ con elemento neutro $t$ ed un suo elemento $x$ tale che $x^{150}=t$, di ciascuna delle affermazioni che seguono dire se è certamente vera (V), certamente falsa (F) oppure può essere vera o falsa a seconda della scelta di $M$ e $x$ (?).`, [
    [r`$x=t$`, "?", r`Vera se si sceglie $x=t$; falsa in $(\Z,\cdot)$ con $x=-1$.`],
    [r`$M$ è un gruppo`, "?", r`$(\{1,-1\},\cdot)$ è un gruppo, $(\Z,\cdot)$ no; in tutti e due $x=-1$ va bene.`],
    [r`$x$ è invertibile in $M$`, "V", r`$x\cdot x^{149}=x^{149}\cdot x=t$: l'inverso è $x^{149}$.`],
    [r`$x^{15001}=x$`, "V", r`$x^{15001}=(x^{150})^{100}\cdot x=t^{100}x=x$.`]]);
  Q("c5", "ar", "26-07-28", "segna", r`L'insieme delle soluzioni (in $\Z$) dell'equazione congruenziale $x+5\equiv_{32}13(x+1)$ è:`, [
    [r`$[2]_4$`, 0, r`Contiene $6$, che non è soluzione: $11$ e $13\cdot7=91$ non sono congrui modulo $32$.`],
    [r`$[2]_{32}$`, 0, r`Sono soluzioni, ma non tutte: manca $10$.`],
    [r`$[2]_{16}$`, 0, r`Manca $10$, che è soluzione: $15$ e $13\cdot11=143=15+4\cdot32$.`],
    [r`$[2]_8$`, 1, r`Si riscrive $12x\equiv_{32}-8$, cioè $12x\equiv_{32}24$. $\mcd(12,32)=4$ divide $24$: dividendo tutto, anche il modulo, $3x\equiv_8 6$, e $3$ è invertibile modulo $8$, quindi $x\equiv_8 2$.`],
    [r`$\varnothing$`, 0, r`$\mcd(12,32)=4$ divide $24$, quindi le soluzioni ci sono.`],
    [r`nessuna delle precedenti`, 0, r`La risposta giusta è $[2]_8$.`]]);
  Q("c6", "lg", "26-07-28", "segna", r`Marcare, tra le seguenti, tutte e sole le forme proposizionali equivalenti a $p\ \mathrm{XOR}\ q$.`, [
    [r`$(p\land q)\to\neg(p\lor q)$`, 0, r`Per $p$ e $q$ false è vera, mentre lo XOR è falso.`],
    [r`$\neg(p\leftrightarrow q)$`, 1, r`Lo XOR è vero esattamente quando $p$ e $q$ hanno valori diversi.`],
    [r`$(p\lor q)\to\neg(p\land q)$`, 0, r`Per $p$ e $q$ false è vera (ipotesi falsa), mentre lo XOR è falso.`],
    [r`$p\to(\neg q)$`, 0, r`Per $p$ falsa è sempre vera, anche con $q$ falsa.`],
    [r`$(p\lor q)\land((\neg p)\lor(\neg q))$`, 1, r`Almeno una delle due è vera e almeno una è falsa: esattamente una è vera.`]]);

  // ==================== 3 settembre 2026 ====================
  Q("d1", "lg", "26-09-03", "segna", r`Tra le seguenti forme proposizionali si marchino le due che sono logicamente equivalenti tra loro.`, [
    [r`$(p\lor q)\to(p\land q)$`, 0, r`Equivale a $p\leftrightarrow q$.`],
    [r`$p\land(q\to p)$`, 0, r`Equivale a $p$.`],
    [r`$p\lor(q\to p)$`, 1, r`Equivale a $p\lor\neg q\lor p$, cioè a $q\to p$.`],
    [r`$(p\lor q)\to p$`, 1, r`È falsa solo per $p$ falsa e $q$ vera: equivale a $q\to p$.`],
    [r`$(p\land q)\to p$`, 0, r`È una tautologia.`]]);
  Q("d2", "fn", "26-09-03", "vf", r`Siano $a$ e $b$ insiemi di cardinalità $180$. Vero o falso?`, [
    [r`Esiste un'applicazione iniettiva non suriettiva $a\to b$`, "F", r`Tra insiemi finiti con lo stesso numero di elementi, iniettiva, suriettiva e biettiva sono la stessa cosa.`],
    [r`Esiste un'applicazione suriettiva non iniettiva $a\to b$`, "F", r`Come sopra: suriettiva implica biettiva.`],
    [r`Ogni applicazione $a\to b$ è biettiva`, "F", r`Le applicazioni costanti non lo sono.`],
    [r`Esiste un'applicazione biettiva $a\to b$`, "V", r`Hanno la stessa cardinalità: ce ne sono $180!$.`]]);
  Q("d3", "fn", "26-09-03", ["I", "N", "X"], r`Sia $f\colon a\to b$ un'applicazione. Di ciascuna delle seguenti formule si dica se equivale alla proprietà che $f$ sia iniettiva (I), alla proprietà che $f$ non sia iniettiva (N), oppure a nessuna delle due (X).`, [
    [r`Per ogni $y\in b$, $\ant{f}(\{y\})$ ha al più un elemento`, "I", r`Nessun elemento di $b$ è immagine di due elementi diversi.`],
    [r`Esiste $y\in b$ tale che $\ant{f}(\{y\})$ abbia almeno due elementi`, "N", r`È la negazione della precedente.`],
    [r`Per ogni $x\in a$, $\ant{f}(\{f(x)\})=\{x\}$`, "I", r`Dice che l'unico elemento con immagine $f(x)$ è $x$.`]]);
  Q("d4", "op", "26-09-03", "vf", r`Siano $P=2\Z$ l'insieme dei numeri interi pari e $*$ l'operazione binaria in $\Z$ definita ponendo, per ogni $a,b\in\Z$, $a*b=a$ se $a\in P$, $a*b=b$ se $a\notin P$. Vero o falso?`, [
    [r`$\Z\meno P$ è chiuso in $(\Z,*)$`, "V", r`Se $a$ e $b$ sono dispari, $a*b=b$ è dispari.`],
    [r`$*$ è commutativa`, "F", r`$2*4=2$ e $4*2=4$.`],
    [r`$(\Z,*)$ ha neutri a sinistra`, "V", r`Tutti i dispari: se $a$ è dispari, $a*b=b$ per ogni $b$.`],
    [r`$(\Z,*)$ ha neutri a destra`, "F", r`Servirebbe $1*r=1$, cioè $r=1$, e anche $3*r=3$, cioè $r=3$.`],
    [r`$*$ è associativa`, "V", r`Se $a$ è pari, tutti e due i modi danno $a$; se $a$ è dispari, tutti e due danno $b*c$.`],
    [r`$P$ è chiuso in $(\Z,*)$`, "V", r`Se $a$ è pari, $a*b=a$ è pari.`]]);
  Q("d5", "ar", "26-09-03", ["∅", "u", "m"], r`Per ciascuna delle equazioni congruenziali che seguono, dire se l'insieme delle sue soluzioni in $\Z$ è vuoto (∅), è una classe di resto modulo $14$ (u), è unione di più di una classe di resto modulo $14$ (m).`, [
    [r`$21x\equiv_{14}12$`, "∅", r`$\mcd(21,14)=7$ non divide $12$.`],
    [r`$6x\equiv_{14}x+2$`, "u", r`È $5x\equiv_{14}2$ e $\mcd(5,14)=1$: una sola classe, $[6]_{14}$.`],
    [r`$100x\equiv_{14}1000$`, "m", r`È $2x\equiv_{14}6$: $\mcd(2,14)=2$ divide $6$, quindi due classi, $[3]_{14}\cup[10]_{14}=[3]_7$.`],
    [r`$6x\equiv_{14}0$`, "m", r`$\mcd(6,14)=2$: due classi, $[0]_{14}\cup[7]_{14}=[0]_7$.`]],
    r`Regola: $ax\equiv_m b$ ha soluzioni se e solo se $d=\mcd(a,m)$ divide $b$, e in quel caso le soluzioni formano esattamente $d$ classi modulo $m$.`);
  Q("d6", "eq", "26-09-03", "vf", r`Sia $A=\{1,2,3,4\}$. In $\pw(A)$ sia $\sigma$ la relazione di equivalenza definita da: per ogni $X,Y\in\pw(A)$, $X\,\sigma\,Y$ se e solo se $|X\cap\{1,2\}|=|Y\cap\{1,2\}|$ e $|X\cap\{3,4\}|\equiv_2|Y\cap\{3,4\}|$. Vero o falso?`, [
    [r`$|\pw(A)/\sigma|=6$`, "V", r`$|X\cap\{1,2\}|$ può valere $0$, $1$, $2$ e la parità di $|X\cap\{3,4\}|$ ha due valori, tutti possibili: $3\cdot2=6$.`],
    [r`$[\{1,3\}]_\sigma=\{\{1,3\},\{1,4\},\{2,3\},\{2,4\}\}$`, "V", r`Esattamente un elemento tra $1$ e $2$, e un numero dispari (quindi uno) tra $3$ e $4$.`],
    [r`$\{1,2\}\,\sigma\,\{3,4\}$`, "F", r`$|\{1,2\}\cap\{1,2\}|=2$ e $|\{3,4\}\cap\{1,2\}|=0$.`]]);

  // ==================== 3 novembre 2026 ====================
  Q("e1", "lg", "26-11-03", "segna", r`Per ogni formula $\varphi(x,y)$, chiamiamo $\mathrm{AE}_\varphi$ la formula $\forall x\in\N\,(\exists y\in\N\,(\varphi(x,y)))$ e $\mathrm{EA}_\varphi$ la formula $\exists y\in\N\,(\forall x\in\N\,(\varphi(x,y)))$. Marcare le affermazioni che sono valide indipendentemente dalla scelta di $\varphi(x,y)$.`, [
    [r`$\mathrm{AE}_\varphi$ e $\mathrm{EA}_\varphi$ sono equivalenti`, 0, r`Con $\varphi(x,y)$: «$y>x$», $\mathrm{AE}_\varphi$ è vera e $\mathrm{EA}_\varphi$ è falsa (nessun naturale è più grande di tutti).`],
    [r`$\mathrm{AE}_\varphi$ implica $\mathrm{EA}_\varphi$`, 0, r`Stesso esempio.`],
    [r`$\mathrm{EA}_\varphi$ implica $\mathrm{AE}_\varphi$`, 1, r`Se c'è un $y$ che va bene per tutti gli $x$, per ogni $x$ si prende sempre quell'$y$.`]]);
  Q("e2", "ct", "26-11-03", "vf", r`Vero o falso?`, [
    [r`$2^{300}\le\binom{300}{100}+\binom{300}{200}$`, "F", r`$2^{300}$ è la somma di tutti i $\binom{300}{k}$, che sono positivi: è più grande della somma di due soli.`],
    [r`$\binom{301}{101}=\binom{300}{100}+\binom{301}{100}$`, "F", r`La formula ricorsiva è $\binom{301}{101}=\binom{300}{100}+\binom{300}{101}$, e $\binom{301}{100}\ne\binom{300}{101}$.`],
    [r`$\binom{300}{100}>\binom{300}{200}$`, "F", r`Sono uguali: $100+200=300$ (simmetria).`],
    [r`$\binom{300}{100}<\binom{300}{200}$`, "F", r`Sono uguali.`]]);
  Q("e3", "fn", "26-11-03", ["S", "N", "X"], r`Sia $f\colon s\to t$ un'applicazione. Di ciascuna delle seguenti formule si dica se equivale alla proprietà che $f$ sia suriettiva (S), alla proprietà che $f$ non sia suriettiva (N), oppure a nessuna delle due (X).`, [
    [r`Per ogni $y\in t$, $\ant{f}(\{y\})$ ha almeno un elemento`, "S", r`Ogni elemento del codominio è immagine di qualcuno.`],
    [r`Esiste $y\in t$ tale che per ogni $x\in s$ si ha $f(x)\ne y$`, "N", r`È la negazione di $\forall y\in t\,\exists x\in s\,(f(x)=y)$.`],
    [r`Per ogni $y\in t$, esiste almeno un $x\in s$ tale che $f(x)=y$`, "S", r`È la definizione.`],
    [r`$f$ ha una sezione`, "S", r`Una sezione $g$ è tale che $f\circ g=\Id_t$: esiste se e solo se $f$ è suriettiva.`],
    [r`Per ogni $x\in s$, esiste almeno un $y\in t$ tale che $f(x)=y$`, "X", r`Vale per ogni applicazione: ogni elemento del dominio ha un'immagine.`]]);
  Q("e4", "or", "26-11-03", "segna", r`Se $(L,\le)$ è un reticolo, qualsiasi sia $X\subseteq L$, si ha (marcare tutte e sole le risposte corrette):`, [
    [r`se $L$ è finito e non vuoto, $(L,\le)$ ha massimo`, 1, r`Si fa il sup di tutti gli elementi, a due a due.`],
    [r`se $X$ è finito e non vuoto, esiste $\inf_{(L,\le)}X$`, 1, r`Si fa l'inf a due a due.`],
    [r`esiste $\inf_{(L,\le)}X$`, 0, r`In $(\Z,\le)$ con $X=\Z$ non ci sono minoranti.`],
    [r`se $X$ è finito, esiste $\sup_{(L,\le)}X$`, 0, r`Anche $\varnothing$ è finito: $\sup\varnothing$ è il minimo di $L$, che può non esserci, come in $(\Z,\le)$.`],
    [r`$(L,\le)$ ha minimo`, 0, r`$(\Z,\le)$ è un reticolo senza minimo.`]]);
  Q("e5", "in", "26-11-03", "segna", r`Dire quali delle seguenti identità valgono per ogni scelta degli insiemi $A$, $B$, $C$.`, [
    [r`$A\meno(B\cup C)=(A\meno B)\cap(A\meno C)$`, 1, r`È una delle leggi di De Morgan.`],
    [r`$A\meno(B\cap C)=(A\meno B)\cap(A\meno C)$`, 0, r`A destra ci vuole $\cup$. Con $A=B=\{1\}$ e $C=\varnothing$ a sinistra viene $\{1\}$, a destra $\varnothing$.`],
    [r`$(A\meno B)\cup(B\meno A)=A\cup B$`, 0, r`A sinistra c'è la differenza simmetrica, che non contiene $A\cap B$. Con $A=B=\{1\}$ vengono $\varnothing$ e $\{1\}$.`],
    [r`$(A\cap B)\meno C=A\cap(B\meno C)$`, 1, r`Tutti e due dicono: è in $A$, è in $B$, non è in $C$.`]]);
  Q("e6", "ar", "26-11-03", "segna", r`Siano $a,b,m\in\Z$, con $m\ge2$, e sia $d=\mcd(a,m)$. Dire quali delle seguenti affermazioni sono vere per ogni scelta di $a$, $b$, $m$.`, [
    [r`l'equazione congruenziale $ax\equiv_m b$ è risolubile se e solo se $d\mid b$`, 1, r`$ax\equiv_m b$ equivale a $ax-my=b$, che ha soluzioni intere se e solo se $\mcd(a,m)$ divide $b$.`],
    [r`se $a$ non è multiplo di $m$, allora $ax\equiv_m b$ ha al più una soluzione modulo $m$`, 0, r`$2x\equiv_4 0$ ha le soluzioni $[0]_4$ e $[2]_4$.`],
    [r`se $[a]_m$ è cancellabile in $\Z_m$, allora $m$ è primo`, 0, r`$[3]_4$ è invertibile, quindi cancellabile, ma $4$ non è primo.`],
    [r`se è risolubile, $ax\equiv_m b$ ha esattamente $d$ soluzioni tra loro non congrue modulo $m$`, 1, r`Le soluzioni sono una classe modulo $m/d$, che si divide in $d$ classi modulo $m$.`]]);

  // ==================== LOGICA, dagli altri anni ====================
  Q("lg1", "lg", "~26-01-15", ["T", "C", "X"], r`Di ciascuna delle seguenti forme proposizionali dire se è una tautologia (T), una contraddizione (C) o nessuna delle due (X).`, [
    [r`$((p\to q)\to q)\to p$`, "X", r`Per $p$ falsa e $q$ vera è falsa, per $p$ vera è vera.`],
    [r`$p\to((p\to q)\to q)$`, "T", r`Se $p$ è vera, $p\to q$ vale quanto $q$ e resta $q\to q$; se $p$ è falsa l'implicazione è vera.`],
    [r`$(p\land q)\to(p\lor\neg q)$`, "T", r`Se $p\land q$ è vera, $p$ è vera.`],
    [r`$(p\lor q)\to(p\lor\neg q)$`, "X", r`Per $p$ falsa e $q$ vera è falsa; per $p$ vera è vera.`],
    [r`$p\land\neg(q\to p)$`, "C", r`$\neg(q\to p)$ equivale a $q\land\neg p$: insieme a $p$ non può mai essere vera.`]]);
  Q("lg2", "lg", "~26-02-11", "vf", r`Le variabili indicano numeri naturali. Vero o falso?`, [
    [r`$\forall x\,\exists y\,\forall z\,(x+y\ge z)$`, "F", r`Fissati $x$ e $y$, basta $z=x+y+1$.`],
    [r`$\forall x\,\exists y\,\forall z\,(x\ge y\Rightarrow x+y<z)$`, "V", r`Si sceglie $y=x+1$: l'ipotesi $x\ge y$ è falsa e l'implicazione è vera per ogni $z$.`],
    [r`$\exists x\,\forall y\,(x\le y)$`, "V", r`$x=0$.`],
    [r`$\forall y\,\exists x\,(x<y)$`, "F", r`Per $y=0$ non c'è nessun naturale più piccolo.`],
    [r`$\exists y\,\forall x\,(x+y=x)$`, "V", r`$y=0$.`]]);
  Q("lg3", "lg", "~23-06-16", ["→", "←", "tutti e due", "nessuno"], r`In ciascuna forma proposizionale, quali connettivi tra $\to$ e $\leftarrow$ si possono mettere al posto dell'asterisco per ottenere una tautologia?`, [
    [r`$(p\land(\neg p))*q$`, "→", r`A sinistra c'è una contraddizione: da un'ipotesi falsa segue tutto. Il verso opposto è falso quando $q$ è vera.`],
    [r`$q*((p\land q)\lor q)$`, "tutti e due", r`$(p\land q)\lor q$ equivale a $q$ (assorbimento).`],
    [r`$(p\lor q)*((p\land q)\lor q)$`, "←", r`A destra c'è $q$: $q$ implica $p\lor q$, ma non viceversa.`],
    [r`$(p\to(q\land p))*(p\to q)$`, "tutti e due", r`Se vale $p$, $q\land p$ equivale a $q$: le due forme sono equivalenti.`],
    [r`$(p\lor(p\land q))*(p\lor q)$`, "→", r`A sinistra c'è $p$: $p$ implica $p\lor q$, ma non viceversa.`]]);
  Q("lg4", "lg", "~25-01-15", "vf", r`Siano $\varphi$ e $\psi$ due forme proposizionali. Vero o falso?`, [
    [r`Se $\psi$ è una tautologia, anche $\varphi\to\psi$ lo è`, "V", r`Un'implicazione con la tesi sempre vera è sempre vera.`],
    [r`Se $\varphi\to\psi$ è una tautologia e $\psi$ è una contraddizione, allora $\varphi$ è una contraddizione`, "V", r`Se $\varphi$ fosse vera in un caso, lì l'implicazione sarebbe falsa.`],
    [r`Se $\varphi$ è una contraddizione, $\varphi\to\psi$ è una tautologia`, "V", r`L'ipotesi è sempre falsa.`],
    [r`Se $\varphi\lor\psi$ è una tautologia, almeno una tra $\varphi$ e $\psi$ è una tautologia`, "F", r`$p\lor\neg p$ è una tautologia, ma $p$ e $\neg p$ non lo sono.`],
    [r`Se $\varphi\land\psi$ è una tautologia, lo sono sia $\varphi$ sia $\psi$`, "V", r`In ogni riga devono essere vere tutte e due.`]]);
  Q("lg5", "lg", "", "segna", r`Siano $P$ un predicato unario e $R$ un predicato binario. Marcare tutte e sole le formule logicamente equivalenti alla negazione di $\forall x\,(P(x)\to\exists y\,R(x,y))$.`, [
    [r`$\exists x\,(P(x)\land\forall y\,\neg R(x,y))$`, 1, r`Si nega il $\forall$, poi l'implicazione, poi l'$\exists$.`],
    [r`$\exists x\,(P(x)\to\forall y\,\neg R(x,y))$`, 0, r`Negando un'implicazione non resta un'implicazione: qui basta un $x$ per cui $P(x)$ è falsa.`],
    [r`$\exists x\,(\neg P(x)\land\forall y\,\neg R(x,y))$`, 0, r`L'ipotesi $P(x)$ deve restare vera.`],
    [r`$\forall x\,(P(x)\to\forall y\,\neg R(x,y))$`, 0, r`Per negare un «per ogni» basta un controesempio: ci vuole $\exists x$.`],
    [r`$\neg\forall x\,(\neg P(x)\lor\exists y\,R(x,y))$`, 1, r`$A\to B$ equivale a $\neg A\lor B$.`],
    [r`$\exists x\,\forall y\,(P(x)\land\neg R(x,y))$`, 1, r`$P(x)$ non contiene $y$, quindi può stare anche dentro al $\forall y$.`]]);
  Q("lg6", "lg", "~initinere-18-11-21", "aperta", r`Scrivere una negazione di $x>1\land(\forall a\in\Z)(y>3\Rightarrow a\ne4)$ in cui non compaiano né $\neg$ né $\Rightarrow$.`, null,
    r`<p>$x\le1\lor(\exists a\in\Z)(y>3\land a=4)$.</p><p>Si nega l'$\land$ con De Morgan (diventa $\lor$ tra le negazioni), il $\forall$ diventa $\exists$, l'implicazione diventa «ipotesi vera e tesi falsa».</p>`);
  Q("lg7", "lg", "~24-01-15", "aperta", r`Scrivere una negazione della formula $\exists y\big(\forall x\big((\varphi(x)\land\psi(y))\to(\psi(y)\to\theta(x))\big)\big)$ in cui non appaia il connettivo di implicazione.`, null,
    r`<p>$\forall y\,\exists x\,\big(\varphi(x)\land\psi(y)\land\neg\theta(x)\big)$.</p><p>Negando i quantificatori: $\forall y\,\exists x\,\neg(\dots)$. La negazione dell'implicazione esterna è $(\varphi(x)\land\psi(y))\land\neg(\psi(y)\to\theta(x))$, e la seconda parte è $\psi(y)\land\neg\theta(x)$. $\psi(y)$ compare due volte e basta scriverla una volta.</p>`);

  // ==================== INSIEMI, dagli altri anni ====================
  Q("in1", "in", "~initinere-18-11-21", "vf", r`Assumendo $a\ne\varnothing$, vero o falso?`, [
    [r`$\{a,a\}=\{a\}$`, "V", r`Un insieme è determinato dai suoi elementi: ripeterli non cambia nulla.`],
    [r`$\forall b\,(\{a\}\subseteq\{a,b\})$`, "V", r`L'unico elemento di $\{a\}$ è $a$, che sta in $\{a,b\}$.`],
    [r`$\{\varnothing\}\subseteq\{a,\{\varnothing\}\}$`, "F", r`Vorrebbe dire $\varnothing\in\{a,\{\varnothing\}\}$, ma $a\ne\varnothing$ e $\{\varnothing\}\ne\varnothing$.`],
    [r`$\{\varnothing\}\in\{a,\{\varnothing\}\}$`, "V", r`È proprio uno dei due elementi elencati.`],
    [r`$\varnothing\in\{a,\{\varnothing\}\}$`, "F", r`Gli elementi sono $a$ e $\{\varnothing\}$, e nessuno dei due è vuoto.`],
    [r`$\varnothing\subseteq\{a,\{\varnothing\}\}$`, "V", r`Il vuoto è contenuto in ogni insieme.`]]);
  Q("in2", "in", "~24-06-13", "segna", r`Marcare tutte e sole le affermazioni vere per ogni scelta degli insiemi $a$, $b$, $c$.`, [
    [r`$a\cap(b\triangle c)=(a\cap b)\triangle(a\cap c)$`, 1, r`L'intersezione è distributiva rispetto alla differenza simmetrica: è la distributività del prodotto nell'anello $(\pw(S),\triangle,\cap)$.`],
    [r`$a\cup(b\triangle c)=(a\cup b)\triangle(a\cup c)$`, 0, r`Con $a=\{1\}$ e $b=c=\varnothing$: a sinistra $\{1\}$, a destra $\{1\}\triangle\{1\}=\varnothing$.`],
    [r`$a\triangle(b\cup c)\subseteq(a\triangle b)\cup(a\triangle c)$`, 1, r`Se $t\in a$ e $t\notin b\cup c$, allora $t\in a\triangle b$; se $t\notin a$ e $t$ è in $b$ o in $c$, sta in $a\triangle b$ o in $a\triangle c$.`],
    [r`$(a\triangle b)\cup(a\triangle c)\subseteq a\triangle(b\cup c)$`, 0, r`Con $a=b=\{1\}$ e $c=\varnothing$: a sinistra $\{1\}$, a destra $\varnothing$.`],
    [r`$(a\triangle b)\triangle a=b$`, 1, r`$\triangle$ è associativa e commutativa, $a\triangle a=\varnothing$ e $\varnothing\triangle b=b$.`]]);
  Q("in3", "in", "~initinere-18-11-21", "vf", r`Siano $A=\{n\in\N\mid n>6\}$ e $B=\{7,9\}$, e sia $X$ un insieme tale che $A\cup X=\N$ e $A\cap X=B$. Vero o falso?`, [
    [r`$X\subseteq\N$`, "V", r`$X\subseteq A\cup X=\N$.`],
    [r`$8\in X$`, "F", r`$8\in A$: se stesse in $X$ sarebbe in $A\cap X=\{7,9\}$.`],
    [r`$|X|=9$`, "V", r`$X$ deve contenere $0,1,\dots,6$ (che non sono in $A$) e, dentro $A$, solo $7$ e $9$.`],
    [r`Di insiemi $X$ così ce n'è più di uno`, "F", r`È determinato: $X=\{0,1,2,3,4,5,6,7,9\}$.`],
    [r`$X\triangle B=\N\meno A$`, "V", r`$B\subseteq X$, quindi $X\triangle B=X\meno B=\{0,\dots,6\}$.`]]);
  Q("in4", "in", "", "vf", r`Sia $a=\{\varnothing,\{\varnothing\}\}$. Vero o falso?`, [
    [r`$\{\varnothing\}\in\pw(a)$`, "V", r`$\{\varnothing\}\subseteq a$ perché $\varnothing\in a$.`],
    [r`$a\subseteq\pw(a)$`, "V", r`Gli elementi di $a$ sono $\varnothing$ e $\{\varnothing\}$, e tutti e due sono parti di $a$.`],
    [r`$\{\{\varnothing\}\}\in a$`, "F", r`Gli elementi di $a$ sono solo $\varnothing$ e $\{\varnothing\}$.`],
    [r`$\{\{\{\varnothing\}\}\}\in\pw(a)$`, "F", r`Vorrebbe dire $\{\{\varnothing\}\}\in a$, che è falso.`],
    [r`$|\pw(a)|=4$`, "V", r`$|a|=2$, quindi $2^2=4$.`]]);
  Q("in5", "in", "", "segna", r`Marcare tutte e sole le affermazioni vere per ogni scelta degli insiemi $a$ e $b$.`, [
    [r`$\pw(a\cap b)=\pw(a)\cap\pw(b)$`, 1, r`$x\subseteq a\cap b$ se e solo se $x\subseteq a$ e $x\subseteq b$.`],
    [r`$\pw(a\cup b)=\pw(a)\cup\pw(b)$`, 0, r`Con $a=\{1\}$ e $b=\{2\}$ l'insieme $\{1,2\}$ sta solo a sinistra.`],
    [r`$\pw(a)\cup\pw(b)\subseteq\pw(a\cup b)$`, 1, r`Una parte di $a$ (o di $b$) è anche una parte di $a\cup b$.`],
    [r`$\pw(a\meno b)=\pw(a)\meno\pw(b)$`, 0, r`$\varnothing$ sta sempre a sinistra e mai a destra.`],
    [r`$a\subseteq b\sse\pw(a)\subseteq\pw(b)$`, 1, r`Per il verso «$\Leftarrow$» basta usare $a\in\pw(a)$.`]]);
  Q("in6", "in", "", "segna", r`Ponendo $x=a\meno(b\meno c)$ e $y=(a\meno b)\meno c$, marcare tutte e sole le formule vere per ogni scelta di $a$, $b$, $c$.`, [
    [r`$x\subseteq y$`, 0, r`Con $a=c=\{1\}$ e $b=\varnothing$: $x=\{1\}$ e $y=\varnothing$.`],
    [r`$y\subseteq x$`, 1, r`$y=a\meno(b\cup c)\subseteq a\meno b\subseteq x$.`],
    [r`$x=y$`, 0, r`Stesso esempio: la differenza non è associativa.`],
    [r`$y\subset x$`, 0, r`Con $a=\varnothing$ sono tutti e due vuoti.`],
    [r`$y=a\meno(b\cup c)$`, 1, r`Togliere prima $b$ e poi $c$ è come togliere $b\cup c$.`],
    [r`$x=(a\meno b)\cup(a\cap c)$`, 1, r`Non stare in $b\meno c$ vuol dire non stare in $b$ oppure stare in $c$.`]]);
  Q("in7", "in", "", "segna", r`Marcare tutte e sole le uguaglianze vere per ogni scelta degli insiemi $a$, $b$, $c$, $d$.`, [
    [r`$a\times(b\cup c)=(a\times b)\cup(a\times c)$`, 1, r`$(u,v)$ sta a sinistra se $u\in a$ e $v$ è in $b$ o in $c$: è la stessa condizione.`],
    [r`$a\times(b\meno c)=(a\times b)\meno(a\times c)$`, 1, r`$u\in a$, $v\in b$ e $v\notin c$, da tutte e due le parti.`],
    [r`$a\times b=b\times a$`, 0, r`Con $a=\{1\}$ e $b=\{2\}$: $(1,2)\ne(2,1)$.`],
    [r`$a\times\varnothing=\varnothing$`, 1, r`Non c'è nessuna seconda coordinata possibile.`],
    [r`$(a\times b)\cup(c\times d)=(a\cup c)\times(b\cup d)$`, 0, r`Con $a=b=\{1\}$ e $c=d=\{2\}$ la coppia $(1,2)$ sta solo a destra.`]]);

  // ==================== APPLICAZIONI, dagli altri anni ====================
  Q("fn1", "fn", "~initinere-18-04-20", ["I", "S", "X"], r`Sia $g\colon L\to M$ un'applicazione. Quali formule equivalgono all'iniettività (I), quali alla suriettività (S) e quali a nessuna delle due (X)?`, [
    [r`$(\forall x,y\in L)(g(x)=g(y)\Rightarrow x=y)$`, "I", r`È la definizione.`],
    [r`$(\forall x,y\in L)(x\ne y\Rightarrow g(x)\ne g(y))$`, "I", r`È la contronominale della definizione.`],
    [r`$(\forall m\in M)(\exists\ell\in L)(g(\ell)=m)$`, "S", r`È la definizione di suriettiva.`],
    [r`$(\forall\ell\in L)(\exists m\in M)(g(\ell)=m)$`, "X", r`Vale per ogni applicazione.`],
    [r`$(\forall m\in M)(\ant{g}(\{m\})\ne\varnothing)$`, "S", r`Ogni elemento di $M$ è immagine di almeno un elemento.`]]);
  Q("fn2", "fn", "~initinere-18-11-21", "sn", r`Siano $f\colon X\in\pw(\{0,1\})\mapsto X\cap\{1\}\in\pw(\{1\})$ e $g\colon X\in\pw(\{1\})\mapsto\Z\meno X\in\pw(\Z)$, e sia $h=g\circ f$.`, [
    [r`$f$ è iniettiva?`, "no", r`$f(\{0\})=\varnothing=f(\varnothing)$.`],
    [r`$f$ è suriettiva?`, "sì", r`$f(\varnothing)=\varnothing$ e $f(\{1\})=\{1\}$: sono tutti gli elementi di $\pw(\{1\})$.`],
    [r`$g$ è iniettiva?`, "sì", r`$g(\varnothing)=\Z\ne\Z\meno\{1\}=g(\{1\})$.`],
    [r`$g$ è suriettiva?`, "no", r`L'immagine ha solo due elementi, $\pw(\Z)$ è infinito.`],
    [r`$h$ è iniettiva?`, "no", r`$h(\{0\})=g(\varnothing)=h(\varnothing)$.`],
    [r`$h(\{0\})=\Z$?`, "sì", r`$f(\{0\})=\varnothing$ e $g(\varnothing)=\Z\meno\varnothing=\Z$.`]]);
  Q("fn3", "fn", "~initinere-18-04-20", { col: ["ben definita", "iniettiva", "suriettiva"] }, r`Di ciascuna scrittura dire se definisce davvero un'applicazione e, nel caso, se è iniettiva e se è suriettiva (se non è ben definita, lasciare vuote le altre caselle).`, [
    [r`$x\in\N\mapsto1-2x\in\N$`, [0, 0, 0], r`$1\mapsto-1\notin\N$.`],
    [r`$x\in\Z\mapsto1-2x\in\Z$`, [1, 1, 0], r`Iniettiva perché $1-2x=1-2y$ dà $x=y$; l'immagine contiene solo i dispari.`],
    [r`$x\in\Q\mapsto1-2x\in\Q$`, [1, 1, 1], r`È biettiva, con inversa $y\mapsto\frac{1-y}2$.`],
    [r`$[a]_{10}\in\Z_{10}\mapsto[a]_5\in\Z_5$`, [1, 0, 1], r`$a\equiv_{10}b$ implica $a\equiv_5b$ perché $5\mid10$; $[0]_{10}$ e $[5]_{10}$ hanno la stessa immagine.`],
    [r`$[a]_5\in\Z_5\mapsto[a]_{10}\in\Z_{10}$`, [0, 0, 0], r`$[0]_5=[5]_5$ ma $[0]_{10}\ne[5]_{10}$: l'immagine dipende dal rappresentante.`]]);
  Q("fn4", "fn", "", "vf", r`Siano $f\colon a\to b$ e $g\colon b\to c$ due applicazioni. Vero o falso (qualunque siano $f$ e $g$)?`, [
    [r`Se $g\circ f$ è iniettiva, $f$ è iniettiva`, "V", r`Se $f(x)=f(y)$ allora $g(f(x))=g(f(y))$, quindi $x=y$.`],
    [r`Se $g\circ f$ è iniettiva, $g$ è iniettiva`, "F", r`$a=\{1\}$, $b=\{1,2\}$, $c=\{1\}$: $g\circ f$ è iniettiva, $g$ è costante.`],
    [r`Se $g\circ f$ è suriettiva, $g$ è suriettiva`, "V", r`Se $z=g(f(x))$, allora $z$ è immagine di $f(x)\in b$.`],
    [r`Se $g\circ f$ è suriettiva, $f$ è suriettiva`, "F", r`Stesso esempio: $2$ non è nell'immagine di $f$.`],
    [r`Se $f$ e $g$ sono iniettive, anche $g\circ f$ lo è`, "V", r`$g(f(x))=g(f(y))$ dà $f(x)=f(y)$, che dà $x=y$.`]]);
  Q("fn5", "fn", "", "segna", r`Marcare tutte e sole le affermazioni vere per ogni applicazione $f\colon a\to b$ e per ogni $x,y\subseteq a$ e $z,w\subseteq b$.`, [
    [r`$\im{f}(x\cup y)=\im{f}(x)\cup\im{f}(y)$`, 1, r`L'immagine conserva sempre l'unione.`],
    [r`$\im{f}(x\cap y)=\im{f}(x)\cap\im{f}(y)$`, 0, r`Con $f$ costante, $x=\{1\}$ e $y=\{2\}$: a sinistra $\varnothing$, a destra un elemento. Vale solo «$\subseteq$».`],
    [r`$\ant{f}(z\cap w)=\ant{f}(z)\cap\ant{f}(w)$`, 1, r`L'antiimmagine conserva unione, intersezione e differenza.`],
    [r`$x\subseteq\ant{f}(\im{f}(x))$`, 1, r`Ogni $t\in x$ ha $f(t)\in\im{f}(x)$. L'uguaglianza vale per ogni $x$ solo se $f$ è iniettiva.`],
    [r`$\im{f}(\ant{f}(z))=z$`, 0, r`Vale solo «$\subseteq$»: gli elementi di $z$ fuori dall'immagine si perdono. È sempre vera solo se $f$ è suriettiva.`]]);
  Q("fn6", "fn", "~25-01-15", "vf", r`Siano $a=\{n\in\N\mid n<10\}$ e $f\colon\pw(a)\to\N$ l'applicazione tale che $f(x)=|x|$ se $5\notin x$ e $f(x)=1$ se $5\in x$; sia $\rho$ il nucleo di equivalenza di $f$. Vero o falso?`, [
    [r`$f$ è iniettiva`, "F", r`$f(\{1\})=1=f(\{2\})$.`],
    [r`$\im{f}(\pw(a))=a$`, "V", r`Le parti che non contengono $5$ hanno da $0$ a $9$ elementi, e tutti i valori si raggiungono; $1$ c'è già.`],
    [r`$|[\{1,2\}]_\rho|=\binom92$`, "V", r`$f(x)=2$ solo per le parti con due elementi scelti tra i $9$ diversi da $5$.`],
    [r`$|[\{5\}]_\rho|=2^9$`, "F", r`È $2^9+9$: tutte le parti che contengono $5$ e anche i $9$ singoletti $\{t\}$ con $t\ne5$.`],
    [r`$|\pw(a)/\rho|=10$`, "V", r`Le classi sono tante quanti gli elementi dell'immagine.`]]);

  // ==================== EQUIVALENZE, dagli altri anni ====================
  Q("eq1", "eq", "~24-06-13", "vf", r`Sia $E$ l'insieme delle relazioni di equivalenza in $\N$. Vero o falso?`, [
    [r`$\forall\alpha\in E\ \forall n\in\N\ \exists c\in\N/\alpha\,(n\in c)$`, "V", r`Ogni $n$ sta nella sua classe $[n]_\alpha$.`],
    [r`$\forall\alpha\in E\ \forall c\in\N/\alpha\ \exists n\in\N\,(n\in c)$`, "V", r`Le classi non sono mai vuote.`],
    [r`$\forall\alpha\in E\ \forall n\in\N\ \exists!c\in\N/\alpha\,(n\in c)$`, "V", r`Classi diverse sono disgiunte.`],
    [r`$\forall\alpha\in E\ \forall c\in\N/\alpha\ \exists!n\in\N\,(n\in c)$`, "F", r`Vorrebbe dire che ogni classe ha un solo elemento: succede solo per l'uguaglianza.`],
    [r`$\forall\alpha,\beta\in E\ \exists c\in\N/\alpha\ \exists d\in\N/\beta\,(c\cap d\ne\varnothing)$`, "V", r`Basta prendere $c=[0]_\alpha$ e $d=[0]_\beta$.`]]);
  Q("eq2", "eq", "~22-09-09", "sn", r`In $A=\{n\in\N\mid n\le9\}$ siano $\pi$ e $\delta$ le relazioni definite da: $x\,\pi\,y\sse(x=y\lor xy\text{ è pari})$ e $x\,\delta\,y\sse(x=y\lor xy\text{ è dispari})$.`, [
    [r`$\pi$ è di equivalenza?`, "no", r`Non è transitiva: $1\,\pi\,2$ e $2\,\pi\,3$, ma $1\cdot3$ è dispari.`],
    [r`$\delta$ è di equivalenza?`, "sì", r`$xy$ è dispari se e solo se $x$ e $y$ sono dispari: i dispari stanno tutti insieme, ogni pari sta da solo.`],
    [r`$[3]_\delta=\{1,3,5,7,9\}$?`, "sì", r`Sono tutti i dispari di $A$.`],
    [r`$[2]_\delta=\{0,2,4,6,8\}$?`, "no", r`$[2]_\delta=\{2\}$: $2y$ non è mai dispari.`],
    [r`$|A/\delta|=6$?`, "sì", r`La classe dei dispari e le cinque classi $\{0\},\{2\},\{4\},\{6\},\{8\}$.`]]);
  Q("eq3", "eq", "~23-06-16", "sn", r`In $\Z$ siano $\alpha$, $\beta$, $\gamma$, $\delta$ le relazioni definite da: $a\,\alpha\,b\sse5a+8\equiv_{15}5b-7$; $a\,\beta\,b\sse5a+8\equiv_{15}8b+5$; $a\,\gamma\,b\sse5a+8\equiv_{15}5b-8$; $a\,\delta\,b$ se e solo se $a$ e $b$ hanno gli stessi divisori primi.`, [
    [r`$\alpha$ è di equivalenza?`, "sì", r`$8\equiv_{15}-7$, quindi resta $5a\equiv_{15}5b$, cioè $a\equiv_3b$.`],
    [r`$\beta$ è di equivalenza?`, "no", r`Non è riflessiva: per $a=b=0$ servirebbe $8\equiv_{15}5$.`],
    [r`$\gamma$ è di equivalenza?`, "no", r`$5a-5b\equiv_{15}-16$ è impossibile perché $5$ non divide $16$: la relazione è vuota, quindi non riflessiva.`],
    [r`$\delta$ è di equivalenza?`, "sì", r`È il nucleo dell'applicazione che ad $a$ associa l'insieme dei suoi divisori primi.`],
    [r`$[0]_\delta=\{0\}$?`, "sì", r`$0$ è divisibile per tutti i primi, ogni altro intero solo per un numero finito di primi.`]]);
  Q("eq4", "eq", "", "sn", r`Sia $A=\{1,2,3,4,5,6\}$. Quali di questi insiemi sono partizioni di $A$?`, [
    [r`$\{\{1,2\},\{3,4\},\{5,6\}\}$`, "sì", r`Blocchi non vuoti, a due a due disgiunti, con unione $A$.`],
    [r`$\{\{1,2,3\},\{3,4\},\{5,6\}\}$`, "no", r`$3$ sta in due blocchi.`],
    [r`$\{\{1\},\{2,3,4,5,6\},\varnothing\}$`, "no", r`Il vuoto non può essere un blocco.`],
    [r`$\{\{1,2\},\{3,4,5\}\}$`, "no", r`Manca $6$.`],
    [r`$\{A\}$`, "sì", r`È la partizione con un solo blocco.`]]);
  Q("eq5", "eq", "", "vf", r`Sia $A$ un insieme con $4$ elementi. Vero o falso?`, [
    [r`Le relazioni binarie in $A$ sono $2^{16}$`, "V", r`Sono le parti di $A\times A$, che ha $16$ elementi.`],
    [r`Le relazioni di equivalenza in $A$ sono $2^4$`, "F", r`Sono $15$, tante quante le partizioni: $1+7+6+1$ (con $1$, $2$, $3$, $4$ blocchi).`],
    [r`Le partizioni di $A$ in due blocchi sono $2^3-1$`, "V", r`Si sceglie il blocco che contiene un elemento fissato ($2^3$ modi) e si toglie il caso in cui è tutto $A$.`],
    [r`Le partizioni di $A$ con tutti i blocchi di cardinalità $2$ sono $\binom42$`, "F", r`Sono $3$: scegliendo un blocco si determina l'altro, e ogni partizione viene contata due volte.`],
    [r`Le relazioni di equivalenza in $A$ con tre classi sono $\binom42$`, "V", r`Una classe ha due elementi e le altre uno: basta scegliere la coppia.`]]);
  Q("eq6", "eq", "", "vf", r`Sia $\rho$ il nucleo di equivalenza dell'applicazione $f\colon x\in\Z\mapsto x^2-2x\in\Z$. Vero o falso?`, [
    [r`$[3]_\rho=\{3,-1\}$`, "V", r`$f(x)=3$ dà $x^2-2x-3=0$, cioè $x=3$ o $x=-1$.`],
    [r`$a\,\rho\,b\sse(a=b\lor a+b=2)$`, "V", r`$a^2-2a=b^2-2b$ equivale a $(a-b)(a+b-2)=0$.`],
    [r`Ogni classe ha esattamente due elementi`, "F", r`$[1]_\rho=\{1\}$, perché $2-1=1$.`],
    [r`$\Z/\rho$ è finito`, "F", r`Le classi hanno al più due elementi e $\Z$ è infinito.`],
    [r`$\Z/\rho$ è equipotente all'immagine di $f$`, "V", r`$[x]_\rho\mapsto f(x)$ è biettiva sull'immagine: vale per ogni applicazione.`]]);
  Q("eq7", "eq", "~18-11-12", "vf", r`In $\pw(\Z)$ sia $R$ la relazione di equivalenza definita da: $A\,R\,B$ se e solo se esiste $X\subseteq\{1,2\}$ tale che $A=B\triangle X$. Vero o falso?`, [
    [r`$A\,R\,B$ se e solo se $A\triangle B\subseteq\{1,2\}$`, "V", r`$A=B\triangle X$ equivale a $X=A\triangle B$.`],
    [r`$[\varnothing]_R=\pw(\{1,2\})$`, "V", r`$\varnothing\triangle X=X$.`],
    [r`$|[\N]_R|=4$`, "V", r`Sono $\N$, $\N\meno\{1\}$, $\N\meno\{2\}$, $\N\meno\{1,2\}$.`],
    [r`Esiste $A$ tale che $|[A]_R|=2$`, "F", r`Tutte le classi hanno $4$ elementi: $X\mapsto A\triangle X$ è iniettiva sulle $4$ parti di $\{1,2\}$.`],
    [r`$\Z\,R\,\N$`, "F", r`$\Z\triangle\N$ contiene $-1$.`]]);

  // ==================== ORDINI, dagli altri anni ====================
  Q("or1", "or", "~18-11-12", "vf", r`Vero o falso, per ogni insieme ordinato $(S,\le)$ non vuoto?`, [
    [r`Se $(S,\le)$ è un reticolo, esistono $\inf S$ e $\sup S$`, "F", r`$(\Z,\le)$ è un reticolo senza minoranti né maggioranti di $\Z$.`],
    [r`Se $X\subseteq S$ ed esiste $\min X$, allora $\min X=\inf X$`, "V", r`$\min X$ è un minorante di $X$, e ogni altro minorante gli sta sotto perché $\min X\in X$.`],
    [r`Se $X\subseteq S$ ed esiste $\inf X$, allora $\inf X=\min X$`, "F", r`In $(\N,|)$ si ha $\inf\{4,6\}=2$, che non sta in $\{4,6\}$.`],
    [r`Se $a$ è l'unico elemento minimale, allora $a=\min S$`, "F", r`Se $S$ è infinito può fallire: si prenda $\Z$ con il suo ordine e si aggiunga un elemento $a$ non confrontabile con nessuno.`],
    [r`Se $a=\min S$, allora $a$ è l'unico elemento minimale`, "V", r`Ogni altro elemento ha $a$ sotto di sé.`],
    [r`Se $(S,\le)$ è totalmente ordinato, è un reticolo`, "V", r`Inf e sup di una coppia sono il più piccolo e il più grande dei due.`]],
    r`Se $S$ è finito il quarto punto diventa vero: con un solo minimale c'è il minimo.`);
  Q("or2", "or", "~14-03-18", "vf", r`Vero o falso, per ogni insieme ordinato $(X,\le)$ non vuoto?`, [
    [r`Se $(X,\le)$ è un reticolo finito, ha minimo e massimo`, "V", r`Sono inf e sup di tutti gli elementi, che sono in numero finito.`],
    [r`Se $(X,\le)$ ha minimo e massimo, è un reticolo`, "F", r`Minimo, due elementi non confrontabili, sopra tutti e due altri due non confrontabili, massimo: i due in basso hanno due maggioranti minimali.`],
    [r`Se $(X,\le)$ è totalmente ordinato, ha minimo e massimo e $|X|>2$, non è complementato`, "V", r`Un elemento diverso da minimo e massimo è confrontabile con tutti: ha inf uguale al minimo solo con il minimo, e lì il sup è lui stesso.`],
    [r`Se $(X,\le)$ è totalmente ordinato, è un reticolo distributivo`, "V", r`In trirettangolo e pentagonale ci sono elementi non confrontabili: una catena non li contiene.`],
    [r`Se $(X,\le)$ è un reticolo finito e $|X|$ è una potenza di $2$, è booleano`, "F", r`Una catena di $4$ elementi non è complementata.`],
    [r`Se $(X,\le)$ è un reticolo booleano finito, $|X|$ è una potenza di $2$`, "V", r`Per il teorema di Stone è isomorfo a $\pw(S)$ per qualche $S$ finito.`]]);
  Q("or3", "or", "~23-07-13", "sn", r`Quali delle seguenti sono relazioni d'ordine in $\N$? ($s(n)$ è la somma delle cifre di $n$ in base $10$.)`, [
    [r`$a\,\rho\,b\sse(a=b\lor2a<b)$`, "sì", r`Transitiva: $2a<b$ e $2b<c$ danno $2a<b\le2b<c$. Antisimmetrica: $2a<b$ e $2b<a$ sono incompatibili.`],
    [r`$a\,\rho\,b\sse a^2\le b^2$`, "sì", r`In $\N$ è l'ordine usuale. (In $\Z$ no: $1$ e $-1$.)`],
    [r`$a\,\rho\,b\sse s(a)\le s(b)$`, "no", r`Non è antisimmetrica: $1$ e $10$ hanno la stessa somma.`],
    [r`$a\,\rho\,b\sse(a=b\lor s(a)<s(b))$`, "sì", r`Con «$a=b$ oppure strettamente minore» si ottiene sempre un ordine.`],
    [r`$a\,\rho\,b$ se e solo se $a=b$ oppure $a$ non divide $b$`, "no", r`$2\,\rho\,3$ e $3\,\rho\,2$, ma $2\ne3$.`],
    [r`$a\,\rho\,b\sse(a=b\lor(a\mid b\land a>10b))$`, "sì", r`$a\mid b$ e $a>10b$ succede solo se $b=0$ (e $a>0$): $0$ è il massimo e gli altri non sono confrontabili tra loro. È un ordine.`]]);
  Q("or4", "or", "", "vf", r`Si consideri l'insieme ordinato $(\N,|)$. Vero o falso?`, [
    [r`$1$ è il minimo`, "V", r`$1$ divide ogni naturale.`],
    [r`$0$ è il massimo`, "V", r`Ogni naturale divide $0$, perché $0=n\cdot0$.`],
    [r`$\sup\{8,12\}=24$`, "V", r`In $(\N,|)$ il sup è il mcm.`],
    [r`$\inf\{0,6\}=0$`, "F", r`È $6$: $6\mid0$, quindi i due sono confrontabili e l'inf è il più piccolo.`],
    [r`Gli elementi minimali di $\N\meno\{1\}$ sono esattamente i numeri primi`, "V", r`Un numero maggiore di $1$ non primo ha un divisore proprio diverso da $1$; $0$ è divisibile per $2$.`],
    [r`$(\N,|)$ è un reticolo`, "V", r`Ogni coppia ha MCD e mcm.`]]);
  Q("or5", "or", "", "sn", r`Per quali di questi $n$ l'insieme dei divisori di $n$ in $\N$, ordinato per divisibilità, è un reticolo booleano?`, [
    [r`$n=30$`, "sì", r`$30=2\cdot3\cdot5$: primi distinti, $2^3$ divisori, è come $\pw(\{2,3,5\})$.`],
    [r`$n=12$`, "no", r`$12=2^2\cdot3$ ha $6$ divisori, che non è una potenza di $2$; $2$ non ha complemento.`],
    [r`$n=210$`, "sì", r`$210=2\cdot3\cdot5\cdot7$: primi distinti.`],
    [r`$n=36$`, "no", r`$36=2^2\cdot3^2$ ha $9$ divisori.`],
    [r`$n=8$`, "no", r`Ha $4$ divisori, ma $1,2,4,8$ è una catena: $2$ non ha complemento.`]],
    r`I divisori di $n$ formano sempre un reticolo distributivo; è booleano se e solo se $n$ è prodotto di primi distinti.`);
  Q("or6", "or", "", "sn", r`Nel reticolo dei divisori di $60$ in $\N$, ordinato per divisibilità, quali di questi elementi hanno un complemento?`, [
    [r`$4$`, "sì", r`$15$: $\mcd(4,15)=1$ e $\mcm(4,15)=60$.`],
    [r`$2$`, "no", r`Un complemento deve essere dispari (inf $=1$), ma allora il mcm con $2$ ha esponente $1$ del $2$ e non può essere $60=2^2\cdot3\cdot5$.`],
    [r`$3$`, "sì", r`$20$.`],
    [r`$6$`, "no", r`Come per $2$: contiene $2$ con esponente $1$, mentre in $60$ l'esponente è $2$.`],
    [r`$12$`, "sì", r`$5$.`],
    [r`$30$`, "no", r`Dovrebbe essere un $d$ con $\mcd(30,d)=1$, quindi $d=1$, ma $\mcm(30,1)=30$.`]],
    r`$d$ ha un complemento se e solo se $\mcd(d,60/d)=1$, e in quel caso il complemento è $60/d$.`);

  // ==================== OPERAZIONI, dagli altri anni ====================
  Q("op1", "op", "~18-03-16", "vf", r`Vero o falso, per ogni monoide $(S,*)$?`, [
    [r`Ogni elemento invertibile è cancellabile`, "V", r`Da $a*x=a*y$ si moltiplica a sinistra per l'inverso di $a$.`],
    [r`Ogni elemento cancellabile è invertibile`, "F", r`In $(\Z\meno\{0\},\cdot)$ il $2$ è cancellabile e non invertibile.`],
    [r`Gli elementi invertibili formano una parte chiusa`, "V", r`$(a*b)^{-1}=b^{-1}*a^{-1}$.`],
    [r`Gli elementi cancellabili formano una parte chiusa`, "V", r`Si cancella prima un fattore e poi l'altro.`],
    [r`Se $S$ è finito, ogni elemento cancellabile è invertibile`, "V", r`$x\mapsto a*x$ è iniettiva in un insieme finito, quindi suriettiva: raggiunge il neutro.`]]);
  Q("op2", "op", "~14-03-18", "vf", r`Vero o falso?`, [
    [r`Ogni campo è un dominio di integrità`, "V", r`Gli elementi invertibili non sono divisori dello zero.`],
    [r`Ogni dominio di integrità è un campo`, "F", r`$(\Z,+,\cdot)$ è un dominio di integrità e non è un campo.`],
    [r`Ogni dominio di integrità finito è un campo`, "V", r`In un anello finito gli elementi cancellabili sono invertibili.`],
    [r`Ogni anello booleano è commutativo`, "V", r`Da $(a+b)^2=a+b$ si ricava $ab=-ba=ba$.`],
    [r`In un anello unitario non nullo un elemento invertibile può essere un divisore dello zero`, "F", r`Se $ab=0$ e $a$ è invertibile, allora $b=a^{-1}ab=0$.`]]);
  Q("op3", "op", "", { col: ["semigruppo", "monoide", "gruppo"] }, r`Che tipo di struttura è? Marcare tutte le caselle vere ($S$ è un insieme non vuoto).`, [
    [r`$(\N,+)$`, [1, 1, 0], r`Neutro $0$; $1$ non ha opposto in $\N$.`],
    [r`$(\N\meno\{0\},+)$`, [1, 0, 0], r`Manca il neutro.`],
    [r`$(\Z,-)$`, [0, 0, 0], r`La differenza non è associativa: $(1-1)-1=-1$, $1-(1-1)=1$.`],
    [r`$(\pw(S),\triangle)$`, [1, 1, 1], r`Neutro $\varnothing$, e ogni $x$ è l'inverso di sé stesso.`],
    [r`$(\pw(S),\cup)$`, [1, 1, 0], r`Neutro $\varnothing$; $S\cup x$ non è mai vuoto, quindi $S$ non è invertibile.`],
    [r`$(\Q\meno\{0\},\cdot)$`, [1, 1, 1], r`Neutro $1$, inverso $1/x$.`]]);
  Q("op4", "op", "~initinere-18-04-20", "sn", r`Sia $*$ l'operazione binaria definita in $\Q\meno\{0\}$ da $a*b=-ab$.`, [
    [r`$*$ è commutativa?`, "sì", r`$-ab=-ba$.`],
    [r`$*$ è associativa?`, "sì", r`$(a*b)*c=-(-ab)c=abc$ e $a*(b*c)=-a(-bc)=abc$.`],
    [r`$1$ è neutro?`, "no", r`$1*a=-a$. Il neutro è $-1$.`],
    [r`$(\Q\meno\{0\},*)$ è un gruppo?`, "sì", r`Il neutro è $-1$ e l'inverso di $a$ è $1/a$: $-a\cdot\frac1a=-1$.`],
    [r`$\Z\meno\{0\}$ è una parte chiusa?`, "sì", r`$-ab$ è un intero non nullo.`],
    [r`$(\Z\meno\{0\},*)$ è un gruppo?`, "no", r`$2$ avrebbe inverso $\frac12\notin\Z$. È un monoide commutativo.`]]);
  Q("op5", "op", "~24-07-15", { col: ["associativa", "commutativa", "ha neutri a sinistra", "ha neutri a destra"] }, r`Sia $a*b=\ba3a+b$. Marcare tutte le proprietà vere in ciascun insieme.`, [
    [r`in $\Z$ (con $a*b=3a+b$)`, [0, 0, 1, 0], r`$(a*b)*c=9a+3b+c$ e $a*(b*c)=3a+3b+c$: uguali solo se $6a=0$. $0$ è neutro a sinistra.`],
    [r`in $\Z_6$`, [1, 0, 1, 0], r`$6a=0$ sempre, quindi è associativa. Neutri a sinistra: $\ba3e=\ba0$, cioè $\ba0,\ba2,\ba4$.`],
    [r`in $\Z_3$`, [1, 0, 1, 0], r`Diventa $a*b=b$: tutti sono neutri a sinistra, nessuno a destra.`]],
    r`Neutro a destra: servirebbe $\ba3a+r=a$, cioè $r=-\ba2a$ per ogni $a$, e $r$ dovrebbe cambiare con $a$.`);
  Q("op6", "op", "~17-07-10", "vf", r`Sia $S$ un insieme non vuoto. Vero o falso?`, [
    [r`L'elemento neutro di $(\pw(S),\triangle)$ è $\varnothing$`, "V", r`$X\triangle\varnothing=X$.`],
    [r`Il simmetrico di $X$ in $(\pw(S),\triangle)$ è $S\meno X$`, "F", r`È $X$ stesso: $X\triangle X=\varnothing$.`],
    [r`Ogni elemento di $\pw(S)$ è cancellabile rispetto a $\triangle$`, "V", r`In un gruppo tutti gli elementi sono cancellabili.`],
    [r`L'unico elemento cancellabile rispetto a $\cup$ è $\varnothing$`, "V", r`Se $X\ne\varnothing$, $X\cup\varnothing=X\cup X$ ma $\varnothing\ne X$.`],
    [r`Fissato $A\subseteq S$, l'operazione $X*Y=X\triangle Y\triangle A$ ha neutro $A$`, "V", r`$X\triangle A\triangle A=X$.`]]);
  Q("op7", "op", "", "sn", r`Quali di queste applicazioni sono omomorfismi tra le strutture indicate?`, [
    [r`$x\in(\Z,+)\mapsto2x\in(\Z,+)$`, "sì", r`$2(x+y)=2x+2y$.`],
    [r`$x\in(\Z,+)\mapsto x+1\in(\Z,+)$`, "no", r`$x+y+1\ne(x+1)+(y+1)$.`],
    [r`$x\in(\Z,\cdot)\mapsto x^2\in(\Z,\cdot)$`, "sì", r`$(xy)^2=x^2y^2$.`],
    [r`$x\in(\Z,+)\mapsto x^2\in(\Z,+)$`, "no", r`$(1+1)^2=4\ne1+1$.`],
    [r`$x\in(\N,+)\mapsto2^x\in(\N,\cdot)$`, "sì", r`$2^{x+y}=2^x\cdot2^y$.`],
    [r`$a\in(\Z,+)\mapsto[a]_5\in(\Z_5,+)$`, "sì", r`$[a+b]_5=[a]_5+[b]_5$.`]]);

  // ==================== ARITMETICA, dagli altri anni ====================
  Q("ar1", "ar", "~17-07-10", { col: ["$m=2$", "$m=3$", "$m=7$", "$m=9$", "$m=17$"] }, r`Per quali di questi valori di $m$ è vera ciascuna uguaglianza?`, [
    [r`$[3]_m+[5]_m=[17]_m$`, [0, 1, 0, 1, 0], r`$8\equiv_m17$ se e solo se $m\mid9$.`],
    [r`$[3]_m\cdot[5]_m=[1]_m$`, [1, 0, 1, 0, 0], r`$15\equiv_m1$ se e solo se $m\mid14$.`],
    [r`$[3]_m\cdot[5]_m=[3]_m-[5]_m$`, [0, 0, 0, 0, 1], r`$15\equiv_m-2$ se e solo se $m\mid17$.`]],
    r`$[a]_m=[b]_m$ vuol dire $m\mid a-b$: basta guardare i divisori di $a-b$.`);
  Q("ar2", "ar", "~24-07-15", "sn", r`Per quali $c$ l'equazione congruenziale $470x\equiv_{350}3c$ ha soluzioni in $\Z$?`, [
    [r`$c=1$`, "no", r`$10\nmid3$.`],
    [r`$c=3$`, "no", r`$10\nmid9$.`],
    [r`$c=20$`, "sì", r`$10\mid60$.`],
    [r`$c=24$`, "no", r`$10\nmid72$.`],
    [r`$c=55$`, "no", r`$10\nmid165$.`],
    [r`$c=60$`, "sì", r`$10\mid180$.`]],
    r`$\mcd(470,350)=10$ deve dividere $3c$, e $\mcd(10,3)=1$: serve $10\mid c$.`);
  Q("ar3", "ar", "", "vf", r`Sia $n=2^5\cdot3^2\cdot7$. Vero o falso?`, [
    [r`$n$ ha $36$ divisori in $\N$`, "V", r`$(5+1)(2+1)(1+1)=36$.`],
    [r`I divisori pari di $n$ in $\N$ sono $30$`, "V", r`Esponente di $2$ da $1$ a $5$: $5\cdot3\cdot2=30$.`],
    [r`I divisori di $n$ in $\N$ multipli di $12$ sono $16$`, "V", r`$12=2^2\cdot3$: esponente di $2$ da $2$ a $5$, esponente di $3$ in $\{1,2\}$: $4\cdot2\cdot2=16$.`],
    [r`I divisori di $n$ in $\N$ che sono quadrati sono $6$`, "V", r`Esponenti pari: $\{0,2,4\}$, $\{0,2\}$, $\{0\}$, cioè $3\cdot2\cdot1=6$.`],
    [r`$n$ ha $36^2$ divisori in $\Z$`, "F", r`Sono il doppio, $72$: ogni divisore e il suo opposto.`]]);
  Q("ar4", "ar", "", "vf", r`Vero o falso, per ogni scelta degli interi $a$, $b$, $c$?`, [
    [r`Se $a\mid bc$, allora $a\mid b$ o $a\mid c$`, "F", r`$4\mid2\cdot2$ ma $4\nmid2$. È vero se $a$ è primo.`],
    [r`Se $a\mid bc$ e $\mcd(a,b)=1$, allora $a\mid c$`, "V", r`Da $au+bv=1$ si ha $c=acu+bcv$, e $a$ divide tutti e due gli addendi.`],
    [r`Se $a\mid b$ e $b\mid a$, allora $a=b$`, "F", r`$1$ e $-1$: in $\Z$ si ottiene solo $a=\pm b$.`],
    [r`Se $\mcd(a,b)=1$, esistono $u,v\in\Z$ tali che $au+bv=1$`, "V", r`È il teorema di Bézout.`],
    [r`Se esistono $u,v\in\Z$ tali che $au+bv=6$, allora $\mcd(a,b)=6$`, "F", r`Si sa solo che $\mcd(a,b)$ divide $6$: $1\cdot1+5\cdot1=6$ e $\mcd(1,5)=1$.`]]);
  Q("ar5", "ar", "", "sn", r`Si lavora in $\Z_{20}$.`, [
    [r`$\ba7$ è l'inverso di $\ba3$?`, "sì", r`$3\cdot7=21\equiv_{20}1$.`],
    [r`$\ba9$ è l'inverso di sé stesso?`, "sì", r`$81=4\cdot20+1$.`],
    [r`$\ba5$ è invertibile?`, "no", r`$\mcd(5,20)=5$.`],
    [r`$\ba{15}$ è un divisore dello zero?`, "sì", r`$\ba{15}\cdot\ba4=\ba{60}=\ba0$.`],
    [r`Gli elementi invertibili sono $8$?`, "sì", r`$\ba1,\ba3,\ba7,\ba9,\ba{11},\ba{13},\ba{17},\ba{19}$.`],
    [r`$\ba6\cdot x=\ba6\cdot y$ implica $x=y$?`, "no", r`$\ba6\cdot\ba{10}=\ba0=\ba6\cdot\ba0$: $\ba6$ non è cancellabile.`]]);
  Q("ar6", "ar", "", "vf", r`Vero o falso, per ogni $a,b\in\Z$?`, [
    [r`$a\equiv_6b\Rightarrow a\equiv_3b$`, "V", r`$3\mid6\mid a-b$.`],
    [r`$a\equiv_6b\Rightarrow a^2\equiv_{12}b^2$`, "V", r`Se $a=b+6k$, $a^2-b^2=12bk+36k^2$ è multiplo di $12$.`],
    [r`$(a\equiv_2b\land a\equiv_3b)\Rightarrow a\equiv_6b$`, "V", r`$2$ e $3$ sono coprimi: se dividono tutti e due $a-b$, lo divide anche $6$.`],
    [r`$(a\equiv_2b\land a\equiv_4b)\Rightarrow a\equiv_8b$`, "F", r`$0$ e $4$.`],
    [r`$2a\equiv_62b\Rightarrow a\equiv_6b$`, "F", r`$0$ e $3$: $2$ non è cancellabile modulo $6$.`],
    [r`$2a\equiv_72b\Rightarrow a\equiv_7b$`, "V", r`$2$ è invertibile modulo $7$.`]]);

  // ==================== CONTARE, dagli altri anni ====================
  Q("ct1", "ct", "~24-07-15", "vf", r`Sia $S$ un insieme con $|S|=13$ e sia $h$ un suo elemento. Vero o falso?`, [
    [r`Le parti di $S$ di cardinalità $8$ sono $\binom{13}5$`, "V", r`$\binom{13}8=\binom{13}5$ per simmetria.`],
    [r`Le parti di $S$ di cardinalità $18$ sono $0$`, "V", r`Una parte di $S$ ha al più $13$ elementi.`],
    [r`Le parti $T$ di $S$ tali che $|T|=7$ e $h\in T$ sono $\binom{13}6$`, "F", r`$h$ è già scelto: ne restano $6$ da prendere tra gli altri $12$, quindi $\binom{12}6$.`],
    [r`Le relazioni binarie in $S$ sono $2^{169}$`, "V", r`Sono le parti di $S\times S$, che ha $13^2=169$ elementi.`],
    [r`Le applicazioni $S\to\{0,1\}$ sono $13^2$`, "F", r`Sono $2^{13}$: base la cardinalità del codominio, esponente quella del dominio.`]]);
  Q("ct2", "ct", "~24-02-15", "vf", r`Siano $|a|=25$ e $|b|=32$. Vero o falso?`, [
    [r`Le applicazioni da $a$ a $b$ sono $32^{25}$`, "V", r`$32$ scelte per ognuno dei $25$ elementi.`],
    [r`Le applicazioni iniettive da $a$ a $b$ sono $\frac{32!}{7!}$`, "V", r`$32\cdot31\cdots8$: sono $25$ fattori.`],
    [r`Le applicazioni suriettive da $a$ a $b$ sono $0$`, "V", r`L'immagine ha al più $25$ elementi.`],
    [r`Le applicazioni biettive da $a$ in sé sono $25!$`, "V", r`Sono le permutazioni di $a$.`],
    [r`Le applicazioni da $b$ ad $a$ sono $32^{25}$`, "F", r`Sono $25^{32}$.`]]);
  Q("ct3", "ct", "", "vf", r`Vero o falso?`, [
    [r`$\binom{10}4=\binom93+\binom94$`, "V", r`Formula ricorsiva.`],
    [r`$\binom{10}3<\binom{10}7$`, "F", r`Sono uguali per simmetria.`],
    [r`$\sum_{k=0}^7\binom7k=2^7$`, "V", r`Si contano tutte le parti di un insieme di $7$ elementi.`],
    [r`$\binom83\cdot3!=8\cdot7\cdot6$`, "V", r`$\binom83=\frac{8\cdot7\cdot6}{3!}$.`],
    [r`$\binom{12}5=\binom{12}6$`, "F", r`$5+6\ne12$: valgono $792$ e $924$.`]]);
  Q("ct4", "ct", "", "vf", r`Si considerano le stringhe di lunghezza $5$ nell'alfabeto $\{a,b,c,d,e\}$. Vero o falso?`, [
    [r`Sono in tutto $5^5$`, "V", r`$5$ scelte per ogni posizione.`],
    [r`Quelle con caratteri a due a due distinti sono $5!$`, "V", r`$5\cdot4\cdot3\cdot2\cdot1$.`],
    [r`Quelle in cui $a$ appare esattamente due volte sono $\binom52\cdot4^3$`, "V", r`Prima si scelgono i due posti di $a$, poi si riempiono gli altri tre con lettere diverse da $a$.`],
    [r`Quelle in cui $a$ appare almeno una volta sono $5\cdot5^4$`, "F", r`Così si contano più volte le stringhe con più di una $a$. Sono $5^5-4^5$.`],
    [r`Quelle che iniziano con $a$ e finiscono con $b$ sono $5^3$`, "V", r`Restano libere tre posizioni.`]]);
  Q("ct5", "ct", "", "vf", r`Si considerano i numeri naturali di $4$ cifre, da $1000$ a $9999$. Vero o falso?`, [
    [r`Sono $9\cdot10^3$`, "V", r`La prima cifra non può essere $0$.`],
    [r`Quelli con cifre a due a due distinte sono $10\cdot9\cdot8\cdot7$`, "F", r`Sono $9\cdot9\cdot8\cdot7$: la prima cifra ha $9$ scelte, la seconda $9$ (torna lo $0$), poi $8$ e $7$.`],
    [r`I multipli di $5$ sono $9\cdot10^2\cdot2$`, "V", r`L'ultima cifra è $0$ o $5$.`],
    [r`Quelli con tutte le cifre pari sono $5^4$`, "F", r`La prima cifra pari non può essere $0$: $4\cdot5^3$.`],
    [r`Quelli che si leggono uguali da destra a sinistra sono $9\cdot10$`, "V", r`Le prime due cifre determinano le altre due.`]]);
  Q("ct6", "ct", "", "vf", r`Si considerano i sottoinsiemi di $\{1,2,\dots,10\}$. Vero o falso?`, [
    [r`Quelli che contengono $1$ e non contengono $2$ sono $2^8$`, "V", r`Sono liberi gli altri $8$ elementi.`],
    [r`Quelli che contengono $1$ o $2$ (almeno uno) sono $2^9$`, "F", r`Sono $2^{10}-2^8$: tutti meno quelli che non contengono né $1$ né $2$.`],
    [r`Quelli di cardinalità pari sono $2^9$`, "V", r`Sono la metà: aggiungendo o togliendo $1$ si passa dai pari ai dispari.`],
    [r`Quelli che contengono esattamente uno tra $1$, $2$, $3$ sono $3\cdot2^7$`, "V", r`Si sceglie quale dei tre, poi gli altri $7$ elementi sono liberi.`],
    [r`Quelli che hanno minimo $4$ sono $2^6$`, "V", r`$4$ c'è, $1,2,3$ no, e sono liberi $5,\dots,10$.`]]);
  Q("ct7", "ct", "", "vf", r`Siano $a$ e $b$ insiemi con $|a|=12$, $|b|=9$ e $|a\cap b|=4$. Vero o falso?`, [
    [r`$|a\cup b|=17$`, "V", r`$12+9-4$.`],
    [r`$|a\triangle b|=13$`, "V", r`$(12-4)+(9-4)$.`],
    [r`$|\pw(a)\cap\pw(b)|=2^4$`, "V", r`$\pw(a)\cap\pw(b)=\pw(a\cap b)$.`],
    [r`$|\pw(a)\cup\pw(b)|=2^{12}+2^9$`, "F", r`Bisogna togliere quelle contate due volte: $2^{12}+2^9-2^4$.`],
    [r`$|a\times b|=108$`, "V", r`$12\cdot9$.`]]);
})();
