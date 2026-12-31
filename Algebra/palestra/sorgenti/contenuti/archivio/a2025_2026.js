/* Archivio spiegato: prove di gennaio-marzo 2026 e del 2025. */
(() => {
  const r = String.raw, A = VOCE;

  // ==================== 15 gennaio 2026 ====================
  A("26-01-15", 1, "lg", ["lg-forme"], "Due implicazioni una dentro l'altra", r`Sono tautologie $((p\to q)\to q)\to p$ e $p\to((p\to q)\to q)$?`, [
    ["prima", r`<b>No.</b> Un'implicazione è falsa solo con ipotesi vera e tesi falsa: provo $p$ falsa. Allora $p\to q$ è vera e $(p\to q)\to q$ vale quanto $q$: con $q$ vera l'ipotesi è vera e la tesi $p$ è falsa.`],
    ["seconda", r`<b>Sì.</b> Può essere falsa solo se $p$ è vera. In quel caso $p\to q$ vale quanto $q$, e la tesi diventa $q\to q$, che è sempre vera.`]]);

  // ==================== 11 febbraio 2026 ====================
  A("26-02-11", 1, "lg", ["lg-quant"], "Due formule con tre quantificatori", r`Vero o falso, con le variabili in $\N$?`, [
    ["i", r`$\forall x\,\exists y\,\forall z\,(x+y\ge z)$: <b>falsa.</b> $z$ si sceglie per ultimo, quando $x$ e $y$ sono già fissati: $z=x+y+1$ la smentisce, qualunque $y$ si sia scelto.`],
    ["ii", r`$\forall x\,\exists y\,\forall z\,(x\ge y\Rightarrow x+y<z)$: <b>vera.</b> Scelgo $y=x+1$: l'ipotesi $x\ge y$ è falsa, quindi l'implicazione è vera per ogni $z$.`]]);
  A("26-02-11", 5, "ar", ["eq-ver", "eq-cong", "ar-inv"], "La congruenza modulo m, dall'inizio", r`Definizione di $\equiv_m$, dimostrazioni e una classe di $\Z_m$.`, [
    ["i", r`$a\equiv_mb$ vuol dire $m\mid a-b$. <b>È di equivalenza</b>: $m\mid0$; se $m\mid a-b$ allora $m\mid b-a$; se $m$ divide $a-b$ e $b-c$, divide la somma $a-c$. <b>È compatibile</b> se da $a\equiv_ma'$ e $b\equiv_mb'$ seguono $a+b\equiv_ma'+b'$ e $ab\equiv_ma'b'$. Per la somma si sommano le due differenze; per il prodotto si scrive $ab-a'b'=a(b-b')+(a-a')b'$, somma di due multipli di $m$.`],
    ["ii", r`<b>Sì</b>, $[45m^2+16]_m$ è un divisore dello zero se e solo se $m$ è pari. $45m^2$ è multiplo di $m$, quindi la classe è $[16]_m$. In $\Z_m$ è un divisore dello zero chi non è invertibile, cioè quando $\mcd(16,m)\ne1$; e $16=2^4$, quindi succede proprio per $m$ pari.`]]);

  // ==================== 5 marzo 2026 ====================
  A("26-03-05", 1, "lg", ["lg-neg"], "Completare una negazione con quattro simboli", r`Completare $\dots y\dots x(\dots\ \dots\psi)$ perché equivalga alla negazione di $\exists y\forall x\big((\neg\varphi)\to\psi\big)$.`, [
    ["", r`<b>$\forall y\,\exists x\,(\varphi\ \mathrm{NOR}\ \psi)$.</b> Si nega da fuori verso dentro: $\forall y\,\exists x\,(\neg\varphi\land\neg\psi)$. Prima di $\psi$ ci sono solo due posti: vanno $\varphi$ e un connettivo che da solo dica «nessuna delle due», cioè il NOR, perché $\varphi\ \mathrm{NOR}\ \psi$ è $\neg(\varphi\lor\psi)$.`]]);
  A("26-03-05", 4, "op", ["fn-is", "ar-inv", "op-parti"], "Traslazioni e moltiplicazioni in ℤ₃₆₀", r`In $\Z_{360}$: $\alpha_a\colon x\mapsto x+a$, $\mu_a\colon x\mapsto xa$, $f_{a,b}=\alpha_b\circ\mu_a$.`, [
    ["i", r`$c$ è <b>cancellabile a destra</b> in $(S,\cdot)$ se per ogni $x,y\in S$ da $xc=yc$ segue $x=y$. Serve subito dopo: $\mu_a$ è iniettiva se e solo se $a$ è cancellabile.`],
    ["ii", r`$\alpha_a$ è <b>biettiva per ogni $a$</b>: l'inversa è $\alpha_{-a}$. $\mu_a$ va da un insieme finito in sé, quindi iniettiva, suriettiva e biettiva sono la stessa cosa: <b>succede se e solo se $a$ è invertibile</b>, cioè $a=[n]_{360}$ con $n$ non divisibile per $2$, $3$, $5$ ($360=2^3\cdot3^2\cdot5$).`],
    ["iii", r`$f_{a,b}(x)=xa+b$. Comporre con $\alpha_b$, che è biettiva, non cambia niente: $f_{a,b}$ è biettiva se e solo se lo è $\mu_a$. Quindi <b>$R=\mathcal U(\Z_{360})\times\Z_{360}$</b>.`],
    ["iv", r`È biettiva perché $\mcd(7,360)=1$. Da $y=\ba7x+\ba3$ si ricava $x=\ba7^{-1}(y-\ba3)$; $7\cdot103=721=2\cdot360+1$, quindi l'inversa è <b>$y\mapsto\ba{103}y+\ba{51}$</b> ($-309+360=51$).`],
    ["v", r`<b>Sì, chiusa e sottomonoide.</b> $f_{a,b}(f_{c,d}(x))=acx+(ad+b)$, e se $a,c\in\{\ba1,-\ba1\}$ anche $ac$ ci sta. L'identità è $f_{\ba1,\ba0}\in T$.`]]);

  // ==================== 15 gennaio 2025 ====================
  A("25-01-15", 1, "lg", ["lg-ragiona"], "Se φ → ψ è vera e ψ è falsa", r`$\varphi\to\psi$ è una tautologia e $\psi$ è una contraddizione: che cosa si conclude su $\varphi$?`, [
    ["", r`<b>$\varphi$ è una contraddizione.</b> $\psi$ è sempre falsa; se in una riga $\varphi$ fosse vera, lì l'implicazione avrebbe ipotesi vera e tesi falsa, quindi sarebbe falsa. In generale $\varphi\to\psi$ equivale a $\neg\psi\to\neg\varphi$.`]]);
  A("25-01-15", 4, "fn", ["fn-is", "fn-im", "eq-cla"], "Cardinalità, oppure 1 se c'è il 5", r`$a=\{n\in\N\mid n<10\}$ e $f\colon\pw(a)\to\N$, con $f(x)=|x|$ se $5\notin x$ e $f(x)=1$ se $5\in x$.`, [
    ["i", r`<b>Né iniettiva né suriettiva.</b> $f(\{1\})=f(\{2\})=1$; nessun $x$ dà $10$, perché una parte senza $5$ ha al più $9$ elementi.`],
    ["ii", r`<b>$\im{f}(\pw(a))=\{0,1,\dots,9\}=a$.</b> Con le parti senza $5$ si ottengono tutte le cardinalità da $0$ a $9$; con quelle che contengono $5$ solo $1$, che c'è già.`],
    ["iii", r`Per una classe si cercano <b>tutti i modi</b> di ottenere quel valore. $f=2$: solo le coppie senza $5$, quindi <b>$|[\{1,2\}]_\rho|=\binom92=36$</b>. $f(\{5\})=1$: tutte le parti che contengono $5$, che sono $2^9$, più i $9$ singoletti $\{t\}$ con $t\ne5$: <b>$|[\{5\}]_\rho|=2^9+9=521$</b>.`],
    ["iv", r`<b>$10$</b>: le classi sono tante quanti gli elementi dell'immagine.`]]);
  A("25-01-15", 5, "or", ["or-ver", "or-min", "or-ret", "or-hasse"], "Esponenti di 2, 3 e 5", r`$P=\{2,3,5\}$, $f_p(n)$ è l'esponente di $p$ in $n$, $f(n)=f_2(n)+f_3(n)+f_5(n)$. In $\N^*$: $a\,\sigma\,b$ se $a=b$ oppure, per ogni $p\in P$, da $p\mid a$ segue $p^2\mid b$; $a\,\rho\,b$ se per ogni $p\in P$ si ha $p^{f_p(a)}\mid b$ e inoltre $a=b$ o $f(a)<f(b)$.`, [
    ["i", r`<b>$\sigma$ no, $\rho$ sì.</b> Per $\sigma$ bastano numeri non divisibili per $2,3,5$: l'ipotesi «$p\mid a$» è sempre falsa, quindi $1\,\sigma\,7$ e $7\,\sigma\,1$ e cade l'antisimmetria. $a\,\rho\,b$ dice che ogni esponente di $a$ è $\le$ di quello di $b$, più «$a=b$ o $f(a)<f(b)$»: riflessiva e transitiva perché lo sono $\le$ e $<$, antisimmetrica perché $f(a)<f(b)$ e $f(b)<f(a)$ non convivono.`],
    ["ii", r`<b>Minimali: i numeri coprimi con $30$</b> (hanno $f=0$, niente può stare sotto); chi ha $f(a)>0$ ha sotto di sé $1$. Sono infiniti, quindi <b>niente minimo</b>. <b>Nessun massimale, nessun massimo</b>: $a\,\rho\,2a$ sempre.`],
    ["iii", r`<b>Non è un reticolo</b>: $1$ e $7$ sono due minimali, senza minoranti comuni.`],
    ["iv", r`Accanto a ogni numero si scrivono i tre esponenti: $49\to(0,0,0)$, $3\to(0,1,0)$, $26\to(1,0,0)$, $4\to(2,0,0)$, $10\to(1,0,1)$, $90\to(1,2,1)$, $660\to(2,1,1)$, $900\to(2,2,2)$. Si confrontano coordinata per coordinata. <b>Coperture</b>: $49$–$3$, $49$–$26$, $26$–$4$, $26$–$10$, $3$–$90$, $3$–$660$, $10$–$90$, $10$–$660$, $4$–$660$, $90$–$900$, $660$–$900$.`],
    ["v", r`<b>$10,\ 26,\ 49,\ 90,\ 660,\ 900$</b>: tutti tranne $3$ e $4$.`],
    ["vi", r`<b>No</b>: $\{3,10\}$ ha per maggioranti $90$, $660$, $900$, con due minimali $90$ e $660$. Senza reticolo le altre domande cadono.`]]);

  // ==================== 20 febbraio 2025 ====================
  A("25-02-20", 1, "ct", ["ar-div", "ct-parti"], "Sottoinsiemi con tutti i primi", r`$S=\{-2,-1,0,1,2,3,4\}$.`, [
    ["i", r`$p\in\Z$ è <b>primo</b> se non è $0$, non è invertibile (quindi $p\ne\pm1$) e, ogni volta che divide un prodotto, divide uno dei fattori. In $\Z$ equivale ad avere solo i divisori banali $\pm1,\pm p$.`],
    ["ii", r`<b>$2^4=16$.</b> I primi di $S$ sono tre: $-2$, $2$, $3$ (in $\Z$ anche $-2$ è primo). Devono esserci tutti; gli altri quattro elementi si mettono o no.`],
    ["iii", r`<b>$\binom73=35$.</b>`]]);
  A("25-02-20", 4, "or", ["fn-def", "fn-is", "fn-im", "op-omo", "eq-cla", "or-val", "or-min", "or-inf", "or-ret", "or-sotto"], "Quanti fattori primi ha n", r`$f\colon\N^*\to\N$ associa a $n=p_1^{\alpha_1}\cdots p_t^{\alpha_t}$ la somma $\alpha_1+\dots+\alpha_t$. Poi $a\,\sigma\,b\sse(a=b$ o $f(a)$ è un divisore proprio di $f(b))$.`, [
    ["i", r`Perché la <b>scomposizione in primi è unica</b> a meno dell'ordine: gli esponenti, e quindi la loro somma, dipendono solo da $n$.`],
    ["ii", r`<b>Non iniettiva</b>: $f(2)=f(3)=1$. <b>Suriettiva</b>: $f(2^k)=k$.`],
    ["iii", r`$\ant{f}(\{0\})=\{1\}$; $\ant{f}(\{1\})$ è l'insieme dei <b>primi positivi</b>; $\im{f}(\{8h\mid h\in\N^*\})=\{k\in\N\mid k\ge3\}$, perché $f(8h)=3+f(h)$ e $f(h)$ prende tutti i valori.`],
    ["iv", r`Moltiplicando due numeri gli esponenti dello stesso primo si sommano: $f(ab)=f(a)+f(b)$.`],
    ["v", r`$f(8)=3$: <b>i prodotti di tre primi</b>, anche ripetuti ($8$, $12$, $30$, $27$…).`],
    ["vi", r`<b>Massimo $1$</b> (unico massimale): $f(1)=0$ e ogni naturale diverso da $0$ è un divisore proprio di $0$. <b>Minimali i primi</b>, che hanno $f=1$; sono infiniti, quindi <b>niente minimo</b>.`],
    ["vii", r`$f(4)=f(9)=2$, quindi serve $f(x)$ divisore proprio di $2$, cioè $1$: <b>i minoranti sono i numeri primi</b>.`],
    ["viii", r`<b>Non è un reticolo</b>: i minoranti di $\{4,9\}$ sono primi, a due a due non confrontabili, quindi non hanno massimo e $\inf\{4,9\}$ non esiste.`],
    ["ix", r`I valori di $f$ su $1,2,6,9,12,25,30$ sono $0,1,2,2,3,2,3$: $2$ sta sotto a tutti, $1$ sopra a tutti, e gli altri cinque sono a due a due non confrontabili. È già un reticolo, e lo resta togliendo uno qualunque dei cinque in mezzo: <b>per esempio $a=6$</b>. Non vanno bene $a=1$ e $a=2$: mancherebbero i sup o gli inf.`, r`2 | 6 9 12 25 30 | 1`]]);
  A("25-02-20", 5, "op", ["op-insiemi", "op-prop"], "Unione, ma il 3 a destra non conta", r`In $\pw(\N)$: $x*y=x\cup(y\meno\{3\})$.`, [
    ["i", r`<b>Non commutativa</b>: $\{3\}*\varnothing=\{3\}$, $\varnothing*\{3\}=\varnothing$. <b>Associativa</b>: da tutti e due i lati viene $x\cup(y\meno\{3\})\cup(z\meno\{3\})$.`],
    ["ii", r`<b>A destra: $\varnothing$ e $\{3\}$</b>, perché $x\cup(r\meno\{3\})=x$ per ogni $x$ chiede $r\meno\{3\}=\varnothing$. <b>A sinistra nessuno</b>: con $y=\varnothing$ serve $l=\varnothing$, ma $\varnothing*\{3\}=\varnothing\ne\{3\}$. Quindi non c'è un neutro.`],
    ["iii", r`<b>Semigruppo</b>, non monoide.`],
    ["iv", r`<b>A sinistra nessuno</b>: $x*\varnothing=x*\{3\}$ per ogni $x$. <b>A destra solo $\varnothing$ e $\{3\}$</b>: se $t\in a$ con $t\ne3$, allora $\varnothing*a=\{t\}*a$. <b>Tutti idempotenti</b>: $x\cup(x\meno\{3\})=x$.`],
    ["v", r`<b>Sì, da tutti e due i lati.</b> $x\cap(y*z)=(x\cap y)\cup\big((x\cap z)\meno\{3\}\big)=(x\cap y)*(x\cap z)$; $\cap$ è commutativa, quindi vale anche a destra.`]]);
  A("25-02-20", 6, "ar", ["ar-eq"], "84n + 5 ≡ 14n − 1 modulo 92", r`$84n+5\equiv_{92}14n-1$.`, [
    ["", r`<b>$[17]_{46}$.</b> Si porta tutto a sinistra: $70n\equiv_{92}-6$. $\mcd(70,92)=2$ divide $6$: $35n\equiv_{46}-3$. L'inverso di $35$ modulo $46$ è $-21$, quindi $n\equiv_{46}63\equiv_{46}17$.`]], { vedi: "ar5" });

  // ==================== 14 marzo 2025 ====================
  A("25-03-14", 1, "op", ["op-prop"], "Un'operazione che non ha niente", r`In $\Z_{21}$: $a*b=\ba3ab+\ba{10}(a-b)+\ba2$.`, [
    ["i", r`<b>Né associativa né commutativa.</b> $\ba1*\ba0=\ba{12}$ e $\ba0*\ba1=-\ba8=\ba{13}$. $\ba0*\ba0=\ba2$, quindi $(\ba0*\ba0)*\ba0=\ba2*\ba0=\ba{22}=\ba1$ e $\ba0*(\ba0*\ba0)=\ba0*\ba2=-\ba{18}=\ba3$.`],
    ["ii", r`<b>Non c'è neutro</b>, quindi le domande a) e b) cadono. Un neutro $u$ dovrebbe verificare $\ba0*u=\ba0$, cioè $10u\equiv_{21}2$, che dà $u=\ba{17}$; ma $\ba{17}*\ba0=\ba{172}=\ba4\ne\ba0$.`],
    ["iii", r`<b>No</b>: $\ba0*\ba0=\ba2$. Per una parte con un solo elemento $x$ basta controllare $x*x=x$.`]]);
  A("25-03-14", 2, "eq", ["eq-par"], "Equivalenze in cui 1, 3 e 7 stanno insieme", r`$A=\{n\in\N\mid n<10\}$; $E$ è l'insieme delle equivalenze $\sigma$ in $A$ con $1\,\sigma\,7$ e $[1]_\sigma\cap[3]_\sigma\ne\varnothing$.`, [
    ["prima", r`Due classi con un elemento in comune coincidono: $[1]_\sigma=[3]_\sigma$. Quindi $\sigma\in E$ vuol dire che <b>$1$, $3$ e $7$ stanno nella stessa classe</b>.`],
    ["i", r`<b>Vero.</b> $X$ contiene $1,3,7$: si prende la partizione con $X$ e, se avanza qualcosa, $A\meno X$.`],
    ["ii", r`<b>Vero</b>, con la stessa partizione: anche $2\in X$, quindi $[2]_\sigma=X$.`],
    ["iii", r`<b>Falso.</b> Se $X=\{1,2,3\}=[2]_\sigma$, allora $X=[1]_\sigma$ e dovrebbe contenere $7$.`],
    ["iv", r`<b>Vero</b>: per esempio $\{2,9\}$, $\{1,3,7\}$ e $\{0,4,5,6,8\}$.`],
    ["v", r`<b>Falso.</b> Fondendo $1,3,7$ in un elemento solo si contano le partizioni di un insieme con $8$ elementi: sono $4140$, mentre $\binom{10}3=120$.`],
    ["vi", r`<b>Falso</b>: $2^7=128$, non $4140$.`]]);
  A("25-03-14", 4, "or", ["fn-is", "fn-im", "or-val", "or-min", "or-hasse", "or-sotto"], "Coppie di insiemi ordinate per differenza", r`$S=\{a,\{a\},b\}$ con $a\ne b\ne\{a\}$, $T=\pw(S)\times\pw(S)$, $f(x,y)=|x\triangle y|\in\{0,\dots,6\}$; $(x,y)\,\rho\,(z,t)$ se sono uguali o $f(x,y)<f(z,t)$.`, [
    ["i", r`<b>Né iniettiva né suriettiva.</b> $f(\varnothing,\varnothing)=f(S,S)=0$. $x\triangle y\subseteq S$ ha al più $3$ elementi: $4$, $5$, $6$ non si raggiungono.`],
    ["ii", r`$\ant{f}(\{0\})=\{(x,x)\mid x\in\pw(S)\}$, perché $x\triangle y=\varnothing$ vuol dire $x=y$; $\ant{f}(\{3\})=\{(x,S\meno x)\mid x\in\pw(S)\}$, perché $x\triangle y=S$ vuol dire che $y$ è il complemento di $x$; $\im{f}(T)=\{0,1,2,3\}$.`],
    ["iii", r`<b>Minimali le $8$ coppie $(x,x)$, massimali le $8$ coppie $(x,S\meno x)$</b>; sono più di una, quindi né minimo né massimo.`],
    ["iv", r`In una catena i valori di $f$ sono tutti diversi: <b>al più $4$ elementi</b>, per esempio $(\varnothing,\varnothing)$, $(\varnothing,\{a\})$, $(\varnothing,\{a,b\})$, $(\varnothing,S)$.`],
    ["v", r`Si calcola $f$ sui quattro elementi: $(\{a\},\{a\})\to0$, $(\{a\},\{a,\{a\}\})\to1$, $(\{a,b\},\{\{a\},b\})\to2$, $(\{a,b\},\{\{a\}\})\to3$. I valori sono tutti diversi: <b>il diagramma è una catena</b> in quest'ordine.`]]);
  A("25-03-14", 5, "lg", ["lg-forme"], "Una tautologia dentro un'implicazione", r`$(p\to p)\to\big((q\to(r\land s))\leftrightarrow((q\to r)\land(q\to s))\big)$.`, [
    ["", r`<b>È una tautologia.</b> Basta guardare la tesi: «da $q$ seguono $r$ e $s$» è lo stesso che «da $q$ segue $r$ e da $q$ segue $s$» (se $q$ è falsa sono vere tutte e due, se $q$ è vera valgono tutte e due $r\land s$). Un'implicazione con la tesi sempre vera è sempre vera: niente tavola da $16$ righe.`]]);

  // ==================== 19 giugno 2025 ====================
  A("25-06-19", 1, "lg", ["lg-forme"], "Quale connettivo al posto della stella", r`$(p\ \mathrm{XOR}\ q)\leftrightarrow\neg\big((p\to q)\land(p\star(\neg q))\big)$ deve essere una tautologia.`, [
    ["", r`<b>$\lor$.</b> Lo XOR è la negazione di $p\leftrightarrow q$, quindi serve che $(p\to q)\land(p\star\neg q)$ sia $p\leftrightarrow q$, cioè $(p\to q)\land(q\to p)$. E $q\to p$ si riscrive $p\lor\neg q$. Con $\land$ verrebbe una contraddizione; con $\to$ non torna la riga $p,q$ vere.`]]);
  A("25-06-19", 5, "op", ["op-anelli"], "Un anello di terne", r`In $\Z^3$ la somma è coordinata per coordinata e $(a,b,c)\cdot(d,e,f)=(ad,\,ae+bf,\,cf)$; che sia un anello unitario è dato per noto.`, [
    ["i", r`<b>$0_S=(0,0,0)$, $1_S=(1,0,1)$.</b> Da $(a,b,c)(d,e,f)=(a,b,c)$ si legge $d=1$, $f=1$ e $ae+b=b$ per ogni $a$, cioè $e=0$; si controlla anche dall'altro lato.`],
    ["ii", r`L'<b>opposto</b> di $(1,2,-1)$ è $(-1,-2,1)$. Per l'<b>inverso</b> si risolve $(1,2,-1)(d,e,f)=(1,0,1)$: $d=1$, $f=-1$, $e-2=0$. Viene $(1,2,-1)$: è l'inverso di sé stesso.`],
    ["iii", r`<b>Solo $(1,1,0)$.</b> $(1,2,-1)$ è invertibile, quindi non è un divisore dello zero. $(1,1,0)(0,1,-1)=(0,0,0)$ e $(0,1,0)(1,1,0)=(0,0,0)$: $(1,1,0)$ lo è da tutti e due i lati.`]]);

  // ==================== 16 luglio 2025 ====================
  A("25-07-16", 1, "lg", ["lg-quant"], "Al più un elemento non vuol dire esattamente uno", r`$\forall x\Big(\big(\forall y,z\,((y\in x\land z\in x)\to y=z)\big)\to\exists a\,(x=\{a\})\Big)$.`, [
    ["", r`<b>Falsa.</b> L'ipotesi dice che $x$ ha <b>al più</b> un elemento, la tesi che ne ha <b>esattamente</b> uno. Il controesempio è $x=\varnothing$: l'ipotesi è vera a vuoto, la tesi è falsa.`]]);
  A("25-07-16", 2, "ar", ["ar-eq"], "360n + 3 ≡ 129n + 45 modulo 123", r`$360n+3\equiv_{123}129n+45$.`, [
    ["", r`<b>$[30]_{41}$.</b> $231n\equiv_{123}42$, cioè $108n\equiv_{123}42$. $\mcd(108,123)=3$ divide $42$: $36n\equiv_{41}14$, cioè $-5n\equiv_{41}14$. L'inverso di $5$ modulo $41$ è $33$: $n\equiv_{41}-14\cdot33\equiv_{41}30$.`]], { vedi: "ar5" });
  A("25-07-16", 4, "eq", ["eq-ver", "eq-cla", "ct-parti"], "Parti con immagini della stessa grandezza", r`$a$ finito, $f\colon a\to b$; in $\pw(a)$: $x\,B_f\,y\sse|\im{f}(x)|=|\im{f}(y)|$.`, [
    ["i", r`$x$ e $y$ «hanno lo stesso valore»: $B_f$ è il <b>nucleo</b> di $x\mapsto|\im{f}(x)|$, quindi è di equivalenza.`],
    ["ii", r`Se $f$ è iniettiva, $|\im{f}(x)|=|x|$. a) $[x]$ è formata da tutte le parti con $4$ elementi: <b>$\binom{10}4$</b>. b) Le cardinalità possibili vanno da $0$ a $10$: <b>$11$ classi</b>.`],
    ["iii", r`$\im{f}(x)$ è $\varnothing$, un singoletto (se $x$ ha solo pari o solo dispari) o $\{0,1\}$. <b>$|[\varnothing]|=1$; $|[\{2\}]|=2(2^4-1)=30$; $|[\{2,3\}]|=(2^4-1)^2=225$; $3$ classi.</b> Controllo: $1+30+225=2^8$.`],
    ["iv", r`I valori di $|\im{f}(x)|$ sono tutti quelli da $0$ a $|\im{f}(a)|$, quindi <b>$|\pw(a)/B_f|=|\im{f}(a)|+1$</b>. È $\le2$ se e solo se l'immagine ha al più un elemento ($f$ costante); è $|a|+1$ se e solo se $|\im{f}(a)|=|a|$ ($f$ iniettiva).`]]);
  A("25-07-16", 5, "op", ["op-prop", "op-parti"], "Radice della somma dei quadrati", r`$A=\{a\in\R\mid a\ge0\}$ e $a*b=\sqrt{a^2+b^2}$.`, [
    ["i", r`<b>Commutativa e associativa</b>: tutti e due i modi danno $\sqrt{a^2+b^2+c^2}$, perché $(\sqrt{a^2+b^2})^2=a^2+b^2$.`],
    ["ii", r`<b>Neutro $0$</b>: $\sqrt{a^2}=a$ perché $a\ge0$. <b>Tutti cancellabili</b>: $a^2+b^2=a^2+c^2$ dà $b^2=c^2$ e quindi $b=c$, dato che sono $\ge0$. <b>Simmetrizzabile solo $0$</b>: $a^2+b^2=0$ obbliga $a=b=0$. È un <b>monoide</b> commutativo, non un gruppo.`],
    ["iii", r`<b>Solo la terza.</b> $1*1=\sqrt2$ non sta né in $\{1\}$ né in $\Q$. Invece $\sqrt a*\sqrt b=\sqrt{a+b}$, e $a+b$ è ancora un razionale $\ge0$.`]]);

  // ==================== 11 settembre 2025 ====================
  A("25-09-11", 1, "lg", ["lg-forme"], "Una catena di implicazioni", r`$p\to(p\to(p\to(p\to(p\to(p\to p)))))$.`, [
    ["", r`<b>È una tautologia.</b> Si parte da dentro: $p\to p$ è sempre vera, e un'implicazione con la tesi sempre vera è sempre vera. Si risale così fino all'esterno.`]]);
  A("25-09-11", 3, "eq", ["eq-ver", "eq-cla", "eq-cong"], "Differenza simmetrica infinita o finita", r`In $\pw(\N)$: $x\,\tau\,y$ se $x\triangle y$ è infinito; $x\,\sigma\,y$ se $x\triangle y$ è finito.`, [
    ["τ", r`<b>Non è di equivalenza</b>: $x\triangle x=\varnothing$ è finito, quindi non è riflessiva. Le altre domande cadono.`],
    ["σ", r`<b>È di equivalenza</b>: $\varnothing$ è finito; $x\triangle y=y\triangle x$; $x\triangle z\subseteq(x\triangle y)\cup(y\triangle z)$, unione di due insiemi finiti. <b>$[\{0,5\}]_\sigma$ è l'insieme delle parti finite di $\N$</b>, perché $\{0,5\}\triangle x$ è finito se e solo se $x$ è finito. <b>È compatibile con $\cap$</b>: $(x\cap y)\triangle(x'\cap y')\subseteq(x\triangle x')\cup(y\triangle y')$.`]]);
  A("25-09-11", 4, "or", ["or-val", "or-min", "or-inf", "or-ret", "or-hasse", "or-sotto", "or-dis"], "Coppie di parti ordinate per prodotto", r`$S=\{1,2,3\}$; in $\pw(S)\times\pw(S)$: $(a,b)\,\rho\,(c,d)$ se sono uguali o $|a|\cdot|b|<|c|\cdot|d|$.`, [
    ["i", r`I valori possibili di $|a|\cdot|b|$ sono $0,1,2,3,4,6,9$. <b>Minimali le coppie con valore $0$</b>, cioè con almeno un $\varnothing$: sono $15$, quindi niente minimo. <b>Massimo $(S,S)$</b>, l'unica con valore $9$.`],
    ["ii", r`Le due coppie di $X$ hanno valore $2$: i <b>minoranti</b> sono le coppie con valore $0$ o $1$; quelle con valore $1$ (due singoletti) sono $9$, massimali e non confrontabili, quindi <b>$\inf X$ non esiste</b>. Le due di $Y$ hanno valore $6$: l'unico maggiorante è <b>$(S,S)=\sup Y$</b>.`],
    ["iii", r`Un elemento per ogni valore: <b>$7$ elementi</b>, per esempio $(\varnothing,\varnothing)$, $(\{1\},\{1\})$, $(\{1\},\{1,2\})$, $(\{1\},S)$, $(\{1,2\},\{1,2\})$, $(\{1,2\},S)$, $(S,S)$.`],
    ["iv", r`<b>No</b>, per il punto (ii).`],
    ["v", r`I valori, nell'ordine in cui sono scritti, sono $1,1,2,3,6,6,0,3,9$: a strati, $(S,\varnothing)$; le due con valore $1$; quella con $2$; le due con $3$; le due con $6$; $(S,S)$. <b>Non è un reticolo</b>: le due con valore $3$ hanno due maggioranti minimali, quelle con valore $6$.`, r`(S,∅) | ({1},{1}) ({1},{2}) | ({1},{1,2}) | ({1},S) (S,{1}) | ({1,2},S) (S,{1,2}) | (S,S)`],
    ["vi", r`<b>Una potenza di $2$</b> (teorema di Stone: è come $\pw(X)$ con $X$ finito).`],
    ["vii", r`<b>No</b>: una catena di $8$ elementi è un reticolo ma non è complementata.`]]);

  // ==================== 27 ottobre 2025 ====================
  A("25-10-27", 1, "lg", ["lg-neg", "lg-quant"], "Negare senza usare «e»", r`$\varphi$ è $\big(\forall x(P(x)\land Q(x))\big)\to\big(\exists y(P(y))\big)$.`, [
    ["i", r`Basta riscrivere $P(x)\land Q(x)$ senza $\land$: $\neg(P(x)\to\neg Q(x))$. Per esempio <b>$\neg\Big(\big(\forall x\,\neg(P(x)\to\neg Q(x))\big)\to\big(\exists y\,(P(y))\big)\Big)$</b>. La traccia non vieta di iniziare con $\neg$, e negare del tutto farebbe comparire un $\land$.`],
    ["ii", r`<b>Sempre vera in ogni struttura non vuota</b>, per esempio $\N$: se tutti hanno $P$ e $Q$, un elemento qualsiasi ha $P$. <b>Sempre falsa solo in una struttura vuota</b>, se è ammessa: «per ogni» è vero a vuoto, «esiste» è falso.`]]);
  A("25-10-27", 3, "or", ["or-val", "or-min", "or-inf", "or-ret", "or-hasse"], "Coppie ordinate per divisibilità del prodotto", r`In $\N^*\times\N$: $(a,b)\,\sigma\,(c,d)$ se sono uguali o $ab$ è un divisore proprio di $cd$.`, [
    ["i", r`<b>Minimo $(1,1)$</b>, l'unica con prodotto $1$. <b>Massimali le coppie $(a,0)$</b>, che hanno prodotto $0$: sono infinite, quindi <b>niente massimo</b>.`],
    ["ii", r`I due elementi di $X$ hanno prodotto $4$: i minoranti hanno prodotto $1$ o $2$, cioè <b>$\{(1,1),(1,2),(2,1)\}$</b>. $(1,2)$ e $(2,1)$ non sono confrontabili: <b>$\inf X$ non esiste</b>.`],
    ["iii", r`<b>No</b>, per il punto (ii).`],
    ["iv", r`Prodotti: $4$ per $(4,1)$ e $(2,2)$; $12$ per $(12,1)$ e $(6,2)$; $36$ per $(36,1)$; $120$ per $(30,4)$; $144$ per $(1,144)$ e $(144,1)$. Le due con $4$ stanno sotto le due con $12$, queste sotto $(36,1)$ e $(30,4)$, e $(36,1)$ sotto le due con $144$ ($120\nmid144$). <b>Non è un reticolo</b>: $(4,1)$ e $(2,2)$ non hanno minoranti comuni.`, r`(4,1)<(12,1) (4,1)<(6,2) (2,2)<(12,1) (2,2)<(6,2) (12,1)<(36,1) (6,2)<(36,1) (12,1)<(30,4) (6,2)<(30,4) (36,1)<(1,144) (36,1)<(144,1)`]]);
})();
