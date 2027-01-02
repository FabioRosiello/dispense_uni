/* Teoria: i tipi di esercizio dell'archivio. TIPO(id, sezione, titolo, {…})
   chiede = come lo riconosci sulla traccia; disp = enunciati della dispensa (numeri di dispensa.js); idea = la teoria in parole;
   passi = che cosa fare, in ordine; es = [voce dell'archivio o esercizio del sito, spiegazione]; fig = disegno dell'esempio,
   se serve; err = errori tipici.
   In fondo: a quali tipi appartengono gli esercizi e le domande vere già presenti nel sito. */
const TIPI = [];
(() => {
  const r = String.raw, T = (id, sez, tit, x) => TIPI.push(Object.assign({ id, sez, tit }, x));

  // ============================================================ LOGICA
  T("lg-forme", "lg", "Tautologie e forme equivalenti", {
    chiede: r`«È una tautologia?», «quali sono equivalenti a …?», «quale connettivo va al posto dell'asterisco?»`,
    disp: ["1.2", "1.3"],
    idea: r`<p>Una forma proposizionale si valuta riga per riga, dando V o F alle lettere. È una <b>tautologia</b> se è vera in tutte le righe, una <b>contraddizione</b> se è falsa in tutte. Due forme sono <b>equivalenti</b> se hanno la stessa tavola, cioè se la doppia implicazione tra loro è una tautologia.</p><p>Quasi tutto si decide con una riga sola: $A\to B$ è <b>falsa soltanto</b> con $A$ vera e $B$ falsa.</p>`,
    passi: [r`Trova il connettivo più esterno: è quello che decide.`, r`Se è una freccia guarda <b>prima la tesi</b>. Se è sempre vera, hai finito. Altrimenti chiediti quando è falsa, e se lì l'ipotesi può essere vera.`, r`Semplifica: $A\to B$ è $\neg A\lor B$; De Morgan; assorbimento $p\land(p\lor q)=p$ e $p\lor(p\land q)=p$.`, r`Se non basta, tavola di verità: con $n$ lettere sono $2^n$ righe. Per dire «sì» servono tutte, per dire «no» ne basta una, scritta in modo esplicito.`],
    es: ["26-01-15.1", r`$((p\to q)\to q)\to p$: la tesi è $p$, quindi provo $p$ falsa. Allora $p\to q$ è vera e $(p\to q)\to q$ vale quanto $q$. Con $q$ vera l'ipotesi è vera e la tesi falsa: non è una tautologia, e la riga $p$ falsa, $q$ vera lo dimostra.`],
    err: [r`Dire che due forme sono equivalenti perché coincidono in una riga.`, r`Leggere $p\to q\to r$ senza guardare le parentesi: la freccia non è associativa.`] });
  T("lg-neg", "lg", "Negare una formula", {
    chiede: r`«Scrivere una negazione che non inizi con $\neg$», «senza il connettivo di implicazione», «senza il quantificatore $\forall$».`,
    disp: ["1.2", "s1.2", "2.4", "3.14"],
    idea: r`<p>Negare vuol dire scrivere quando la formula è falsa. Ogni simbolo ha la sua regola:</p><ul><li>$\neg\forall x\,\varphi$ è $\exists x\,\neg\varphi$; $\ \neg\exists x\,\varphi$ è $\forall x\,\neg\varphi$;</li><li>$\neg(\varphi\to\psi)$ è $\varphi\land\neg\psi$: ipotesi vera e tesi falsa;</li><li>$\neg(\varphi\land\psi)$ è $\neg\varphi\lor\neg\psi$; $\ \neg(\varphi\lor\psi)$ è $\neg\varphi\land\neg\psi$.</li></ul>`,
    passi: [r`Parti dal simbolo <b>più esterno</b> e applica la sua regola: la negazione si sposta di un passo verso l'interno.`, r`Ripeti finché davanti a ogni $\neg$ non resta una formula semplice.`, r`In $\forall x\in A$ l'insieme resta com'è: diventa $\exists x\in A$.`, r`Rileggi i divieti della traccia. Se è vietata la freccia, trasformala; se è vietato un connettivo, usane altri.`],
    es: ["24-10-11.1", r`$\exists x\big((p\lor q)\to(\forall y(r\to s))\big)$. Fuori: $\forall x\,\neg(\dots)$. La freccia: $(p\lor q)\land\neg(\forall y(r\to s))$. L'ultimo pezzo: $\exists y\,(r\land\neg s)$. Risultato: $\forall x\,\big((p\lor q)\land\exists y\,(r\land\neg s)\big)$.`],
    err: [r`Negare una freccia con un'altra freccia: $\neg(p\to q)$ non è $p\to\neg q$.`, r`Negare $x<y$ con $x>y$: è $x\ge y$.`, r`Trasformare $\forall x\in A$ in $\exists x\notin A$.`] });
  T("lg-quant", "lg", "Vero o falso con i quantificatori", {
    chiede: r`Formule con $\forall$ ed $\exists$ in $\N$ o in $\Z$ da dire vere o false; $\forall x\exists y$ contro $\exists y\forall x$.`,
    disp: ["2.3", "2.4", "2.5"],
    idea: r`<p>Leggi la formula come una partita a turni, da sinistra a destra. A ogni $\forall$ sceglie l'avversario, a ogni $\exists$ scegli tu, <b>sapendo solo quello che è già stato scelto</b>. La formula è vera se riesci a vincere sempre.</p><p>Per questo $\exists y\forall x$ è più forte di $\forall x\exists y$: nel primo caso il tuo $y$ deve andar bene per tutti gli $x$, nel secondo può cambiare con $x$.</p>`,
    passi: [r`Scrivi in ordine chi viene scelto, e da che cosa può dipendere.`, r`Per dire <b>vera</b>: indica la tua scelta con una formula, per esempio $y=x+1$, e controlla che funzioni sempre.`, r`Per dire <b>falsa</b>: fai la parte dell'avversario e indica la sua scelta.`, r`Se c'è una freccia prova a rendere falsa l'ipotesi: l'implicazione diventa vera a vuoto. Allo stesso modo $\forall x\in\varnothing$ è sempre vera ed $\exists x\in\varnothing$ sempre falsa.`],
    es: ["26-02-11.1", r`$\forall x\,\exists y\,\forall z\,(x\ge y\Rightarrow x+y<z)$. Scelgo $y=x+1$ dopo aver visto $x$: l'ipotesi $x\ge y$ è falsa e nessun $z$ può smentire l'implicazione. Vera.`],
    err: [r`Scegliere $y$ in funzione di un $z$ che viene dopo.`, r`Dimenticare i casi limite: $\varnothing$, lo $0$ in $\N$.`] });
  T("lg-ragiona", "lg", "Ragionare su forme qualsiasi", {
    chiede: r`«Se $\varphi\to\psi$ è una tautologia e $\psi$ è una contraddizione, che cosa si può concludere su $\varphi$?»; frasi da dire vere o false.`,
    disp: ["1.2", "1.3"],
    idea: r`<p>Non conosci le formule, ma sai che in ogni riga valgono le regole dei connettivi. Si ragiona su <b>una riga qualsiasi</b>: se arrivi a una contraddizione, quella riga non può esistere.</p>`,
    passi: [r`Traduci le parole: «tautologia» = vera in ogni riga, «contraddizione» = falsa in ogni riga.`, r`Prendi una riga qualsiasi e scrivi che cosa vale lì.`, r`Usa la regola della freccia, o la contronominale: $\varphi\to\psi$ equivale a $\neg\psi\to\neg\varphi$.`, r`Se pensi che l'affermazione sia falsa, cerca un esempio con forme piccole come $p$, $\neg p$, $p\lor\neg p$.`],
    es: ["25-01-15.1", r`In ogni riga $\psi$ è falsa. Se in una riga $\varphi$ fosse vera, lì $\varphi\to\psi$ sarebbe falsa, ma è una tautologia. Quindi $\varphi$ è falsa in ogni riga: è una contraddizione.`],
    err: [r`Concludere che, se $\varphi\lor\psi$ è una tautologia, lo è una delle due: $p\lor\neg p$.`] });

  // ============================================================ INSIEMI
  T("in-id", "in", "Identità e inclusioni tra insiemi", {
    chiede: r`«Quali identità valgono per ogni scelta di $a$, $b$, $c$?», «vale la proprietà distributiva di … rispetto a …?», confrontare due espressioni.`,
    disp: ["3.1", "3.4", "3.9", "3.10", "3.11", "3.14", "s18.2"],
    idea: r`<p>Un'identità tra insiemi è una frase su <b>un elemento qualsiasi</b>: $t\in a\cup b$ vuol dire «$t\in a$ o $t\in b$», $\cap$ è «e», $\meno$ è «e non», $\triangle$ è «in uno solo dei due». Quindi ogni identità vera è una tautologia tradotta, e una falsa si smentisce con un solo elemento messo nella regione giusta.</p>`,
    passi: [r`Numera le $7$ regioni del diagramma di Venn di $a$, $b$, $c$ e scrivi quali formano ciascuna espressione.`, r`Stesse regioni: identità vera. Regioni di $x$ tutte tra quelle di $y$: vale $x\subseteq y$.`, r`Se una regione è in più, metti lì un elemento, lascia vuoto il resto e hai il controesempio.`, r`Nel compito dimostra con la doppia inclusione o con una catena di «se e solo se» su $t$.`],
    es: ["24-06-13.1", r`$a\cup(b\triangle c)=(a\cup b)\triangle(a\cup c)$? Un elemento che sta solo in $a$ sta a sinistra; a destra sta in tutti e due gli insiemi della differenza simmetrica, quindi no. Controesempio: $a=\{1\}$, $b=c=\varnothing$.`],
    err: [r`Provare solo con insiemi disgiunti e concludere che l'identità vale.`, r`Marcare un'inclusione stretta: con insiemi tutti vuoti è falsa.`] });
  T("in-app", "in", "Appartenere, essere contenuto, insieme vuoto", {
    chiede: r`Frasi con $\varnothing$, $\{\varnothing\}$, insiemi di insiemi, $\pw(a)$: vere o false?`,
    disp: ["3.2", "3.3", "3.4", "3.5"],
    idea: r`<p>$x\in A$ chiede se $x$, <b>scritto così com'è</b>, è uno degli elementi di $A$. $x\subseteq A$ chiede se <b>ogni elemento di $x$</b> è un elemento di $A$. Il vuoto non ha elementi, quindi $\varnothing\subseteq A$ è sempre vera, mentre $\varnothing\in A$ solo se compare nell'elenco. $\{\varnothing\}$ non è vuoto: ha un elemento.</p>`,
    passi: [r`Fai l'elenco degli elementi di $A$, separati da virgole, senza le graffe esterne.`, r`Per $\in$ cerca l'oggetto intero nell'elenco. Per $\subseteq$ togli le graffe esterne all'oggetto e cerca i suoi elementi uno per uno.`, r`$x\in\pw(A)$ vuol dire $x\subseteq A$; $\{x\}\subseteq A$ vuol dire $x\in A$.`],
    es: ["23-07-13.1", r`$\varnothing\in\{\{\varnothing\}\}$? L'elenco degli elementi è: $\{\varnothing\}$. Non c'è $\varnothing$, quindi è falsa. Sarebbe vera $\varnothing\subseteq\{\{\varnothing\}\}$.`],
    err: [r`Confondere $\varnothing$ con $\{\varnothing\}$.`, r`Contare due volte un elemento ripetuto: $\{a,a\}=\{a\}$.`] });

  // ============================================================ APPLICAZIONI
  T("fn-def", "fn", "È ben definita?", {
    chiede: r`«Spiegare perché $f$ è ben definita», «definisce un'applicazione?», regole su classi di resto o su scomposizioni in primi.`,
    disp: ["4.4", "5.1"],
    idea: r`<p>Una regola è un'applicazione $f\colon a\to b$ se a <b>ogni</b> $x\in a$ associa <b>uno e un solo</b> elemento di $b$. Può andare storto in tre modi: per qualche $x$ il valore non c'è, il valore non sta in $b$, oppure i valori sono più di uno.</p><p>Il terzo caso succede quando $x$ si può scrivere in più modi, tipicamente se è una <b>classe</b>: il risultato non deve dipendere dal rappresentante.</p>`,
    passi: [r`Controlla che il valore esista per tutti gli elementi del dominio.`, r`Controlla che stia nel codominio.`, r`Se $x$ si scrive in modi diversi, prendi due scritture dello stesso $x$ e mostra che danno lo stesso valore. $[a]_m\mapsto[ka]_n$ è ben definita se e solo se $n\mid km$.`, r`Se il valore viene dalla scomposizione in primi o da minimo e massimo, cita il teorema che li dà unici.`],
    es: ["25-02-20.4", r`$f(n)=\alpha_1+\dots+\alpha_t$, la somma degli esponenti nella scomposizione di $n$: è ben definita perché la scomposizione in primi è unica a meno dell'ordine, quindi la somma dipende solo da $n$.`],
    err: [r`Dimenticare di controllare il codominio: $x\in\N\mapsto1-2x\in\N$ non è un'applicazione.`] });
  T("fn-is", "fn", "Iniettiva, suriettiva, biettiva", {
    chiede: r`«$f$ è iniettiva? È suriettiva? È biettiva? Se lo è, determinare l'inversa».`,
    disp: ["5.3", "5.4", "5.7", "5.9", "5.10", "5.17"],
    idea: r`<p><b>Iniettiva</b>: elementi diversi hanno immagini diverse, cioè ogni $z$ del codominio è raggiunto <b>al più</b> una volta. <b>Suriettiva</b>: ogni $z$ è raggiunto <b>almeno</b> una volta. <b>Biettiva</b>: esattamente una volta, e allora c'è l'inversa.</p><p>Se dominio e codominio sono finiti e hanno lo stesso numero di elementi, le tre cose coincidono.</p>`,
    passi: [r`Prova con valori piccoli o speciali ($0$, $1$, $\varnothing$, potenze dello stesso primo): se due danno lo stesso risultato, non è iniettiva e hai finito.`, r`Per dimostrare che è iniettiva parti da $f(x)=f(y)$ e arriva a $x=y$.`, r`Per la suriettività prendi un $z$ qualsiasi del codominio e risolvi $f(x)=z$ in $x$. Se per qualche $z$ non si può, quello è il controesempio.`, r`Se è biettiva, la soluzione $x$ trovata in funzione di $z$ è la formula dell'inversa.`],
    es: ["26-03-05.4", r`$x\mapsto\ba7x+\ba3$ in $\Z_{360}$: da $z=\ba7x+\ba3$ si ricava $x=\ba7^{-1}(z-\ba3)$, che esiste perché $\mcd(7,360)=1$. È biettiva e l'inversa è $z\mapsto\ba{103}z+\ba{51}$.`],
    err: [r`Dire «non è suriettiva» senza indicare l'elemento non raggiunto.`, r`Dimostrare l'iniettività con un esempio.`, r`Dimenticare qual è il codominio: la stessa regola può essere suriettiva o no.`] });
  T("fn-im", "fn", "Immagini e antiimmagini", {
    chiede: r`Calcolare $\im{f}(X)$, $\ant{f}(\{y\})$, $\ant{f}(Y)$ per un'applicazione data.`,
    disp: ["5.1", "5.7"],
    idea: r`<p>$\im{f}(X)$ è l'insieme dei <b>valori</b> che si ottengono partendo da $X$. $\ant{f}(Y)$ è l'insieme degli <b>elementi del dominio</b> che finiscono in $Y$: esiste sempre, anche se $f$ non ha inversa, ed è sempre un insieme (magari vuoto).</p>`,
    passi: [r`Per $\im{f}(X)$ fai variare $x$ in $X$ e descrivi i valori: controlla sia che stiano tutti nell'insieme che scrivi, sia che si ottengano tutti.`, r`Per $\ant{f}(\{y\})$ risolvi l'equazione $f(x)=y$ e prendi <b>tutte</b> le soluzioni.`, r`Se il dominio è fatto di coppie o di insiemi, anche le soluzioni lo sono: scrivi insiemi di coppie, insiemi di insiemi.`, r`Casi fissi: $\im{f}(\varnothing)=\varnothing$, $\ant{f}(\varnothing)=\varnothing$, $\ant{f}(\text{codominio})=\text{dominio}$.`],
    es: ["24-04-22.2", r`$f(a,b)=a^b$ da $\N\times\N^*$ in $\N$. $\ant{f}(\{1\})$: $a^b=1$ con $b\ge1$ solo per $a=1$, e $b$ è libero: $\{1\}\times\N^*$. $\ant{f}(\{5\})$: $5$ non è una potenza di un altro naturale, quindi $\{(5,1)\}$.`],
    err: [r`Rispondere con un elemento invece che con un insieme.`, r`Fermarsi alla prima soluzione di $f(x)=y$.`, r`Confondere $\ant{f}$ con l'inversa $f^{-1}$.`] });
  T("fn-comp", "fn", "Composte, sezioni, retrazioni, potenze", {
    chiede: r`Calcolare $g\circ f$, $f\circ f$, $f^n$; dire se $f$ ha una sezione o una retrazione, o trovarle.`,
    disp: ["5.2", "5.5", "5.6", "5.11", "5.12", "5.13", "5.14", "5.16"],
    idea: r`<p>$g\circ f$ è «prima $f$, poi $g$». Una <b>retrazione</b> di $f$ è una $h$ con $h\circ f=\id$: c'è se e solo se $f$ è iniettiva (con dominio non vuoto). Una <b>sezione</b> è una $g$ con $f\circ g=\id$: c'è se e solo se $f$ è suriettiva. Se ci sono tutte e due, coincidono e sono l'inversa.</p>`,
    passi: [r`Per comporre scrivi $g(f(x))$ e sostituisci la formula di $f$ dentro quella di $g$.`, r`Per una sezione scegli, per ogni $z$ del codominio, <b>un</b> elemento di $\ant{f}(\{z\})$.`, r`Per una retrazione rimanda indietro i valori raggiunti, e agli altri assegna un valore qualunque.`, r`Per le potenze di una $f$ data con una tabella disegna le frecce: i cicli si vedono subito.`],
    es: ["ex-fn7", r`$f(X)=\{10-x\mid x\in X\}$: $f(f(X))=\{10-(10-x)\mid x\in X\}=X$. Quindi $f\circ f=\id$: $f$ è insieme sezione e retrazione di sé stessa, dunque è biettiva e $f^{-1}=f$.`],
    err: [r`Scambiare l'ordine: $g\circ f$ in generale è diversa da $f\circ g$.`, r`Concludere che $g$ è iniettiva perché lo è $g\circ f$: lo è $f$.`] });
  T("fn-teo", "fn", "Definizioni e formule sulle applicazioni", {
    chiede: r`«Equivale a iniettiva, a non iniettiva, o a nessuna delle due?»; dare la definizione; completare una frase.`,
    disp: ["5.1", "5.3", "5.4", "5.8", "5.9", "5.10", "5.12"],
    idea: r`<p>Ogni definizione ha più vesti equivalenti (con le coppie di elementi, con le antiimmagini, con sezioni e retrazioni) e una negazione. Tra le opzioni ci sono poi formule che valgono per <b>tutte</b> le applicazioni, come $x=y\Rightarrow f(x)=f(y)$: non equivalgono a niente.</p>`,
    passi: [r`Traduci la formula in parole.`, r`Provala con l'identità, che è biettiva, e con un'applicazione costante su due elementi, che non è iniettiva.`, r`Se è vera in tutti e due i casi non può essere «iniettiva». Per «suriettiva» prova ad allargare il codominio.`, r`Nelle definizioni scrivi dominio, codominio e quantificatori.`],
    es: ["ex-ct8", r`«$f$ non è iniettiva se e solo se …»: si nega $\forall a,b\in X\,(f(a)=f(b)\Rightarrow a=b)$ e viene: esistono $a,b\in X$ tali che $a\ne b$ e $f(a)=f(b)$.`],
    err: [r`Scambiare $x\ne y\Rightarrow f(x)\ne f(y)$ (iniettiva) con $x=y\Rightarrow f(x)=f(y)$ (sempre vera).`] });

  // ============================================================ EQUIVALENZE
  T("eq-ver", "eq", "È una relazione di equivalenza?", {
    chiede: r`Una relazione data con una formula: «stabilire se è di equivalenza».`,
    disp: ["8.1", "8.2", "8.3", "8.5", "8.11"],
    idea: r`<p>Le tre proprietà sono riflessiva, simmetrica, transitiva. Ma spesso non serve verificarle: se $x\,\rho\,y$ vuol dire «$x$ e $y$ hanno <b>lo stesso valore</b> di qualcosa», cioè $f(x)=f(y)$, allora $\rho$ è il <b>nucleo di equivalenza</b> di $f$ ed è di equivalenza.</p>`,
    passi: [r`Cerca una $f$ tale che $x\,\rho\,y\sse f(x)=f(y)$. Se c'è, scrivila e hai finito.`, r`Altrimenti prova la riflessiva: metti $y=x$. È quella che cade più spesso, basta un elemento.`, r`Poi la simmetrica: scambia $x$ e $y$ nella formula.`, r`Infine la transitiva: è a rischio con «o», con «quasi uguali», con «almeno un elemento in comune». Per negarla scrivi tre elementi precisi.`],
    es: ["23-06-16.2", r`$5a+8\equiv_{15}5b-7$: poiché $8\equiv_{15}-7$ resta $5a\equiv_{15}5b$, cioè $a\equiv_3b$: è una congruenza, quindi di equivalenza. $5a+8\equiv_{15}8b+5$ invece non è riflessiva: con $a=b=0$ servirebbe $8\equiv_{15}5$.`],
    err: [r`Dire che è di equivalenza perché simmetrica e transitiva, senza controllare la riflessiva.`, r`Provare la transitività con tre elementi che non sono in relazione tra loro.`] });
  T("eq-cla", "eq", "Classi di equivalenza e quoziente", {
    chiede: r`«Descrivere $[x]$», «quanti elementi ha?», «calcolare $|A/\rho|$».`,
    disp: ["8.12", "8.13", "8.14", "8.15", "8.16"],
    idea: r`<p>$[x]$ è l'insieme di tutti gli elementi in relazione con $x$. Se $\rho$ è il nucleo di $f$, allora $[x]=\ant{f}(\{f(x)\})$: gli elementi con lo stesso valore di $x$. E ci sono tante classi quanti sono i valori di $f$: $|A/\rho|=|\im{f}(A)|$.</p>`,
    passi: [r`Calcola il valore $f(x)$ dell'elemento dato.`, r`Trova <b>tutti i modi</b> di ottenere quel valore: è la classe.`, r`Per contarla: scelte obbligate per scelte libere, sommando i casi separati.`, r`Per il quoziente conta i valori possibili. Controllo: la somma delle cardinalità delle classi è $|A|$.`],
    es: ["25-01-15.4", r`$f(x)=|x|$ se $5\notin x$, $f(x)=1$ se $5\in x$, sulle parti di un insieme con $10$ elementi. $f(\{5\})=1$ si ottiene con tutte le parti che contengono $5$ ($2^9$) e con i $9$ singoletti senza $5$: la classe ha $2^9+9$ elementi. I valori sono $0,\dots,9$: dieci classi.`],
    err: [r`Dimenticare un caso in cui il valore si ottiene in un altro modo.`, r`Scrivere $[\varnothing]=\varnothing$: una classe non è mai vuota.`, r`Confondere gli elementi del quoziente (le classi) con gli elementi dell'insieme.`] });
  T("eq-par", "eq", "Partizioni e relazioni di equivalenza", {
    chiede: r`«Enunciare il teorema fondamentale», «quante sono le relazioni di equivalenza tali che …», «quante partizioni con un blocco di $k$ elementi».`,
    disp: ["8.18", "8.19", "8.15"],
    idea: r`<p>Una <b>partizione</b> di $A$ è un insieme di blocchi non vuoti, a due a due disgiunti, con unione $A$. Relazioni di equivalenza e partizioni sono la stessa informazione: le classi sono i blocchi, e due elementi sono in relazione quando stanno nello stesso blocco. Quindi <b>contare le une è contare le altre</b>.</p>`,
    passi: [r`Traduci gli indizi sulla relazione in indizi sui blocchi: $x\,\rho\,y$ vuol dire «stesso blocco»; due classi con un elemento in comune coincidono.`, r`Metti insieme gli elementi obbligati a stare insieme: da lì in poi contano come uno solo.`, r`Conta come si sistemano gli altri. Partizioni di $n$ elementi: $1,2,5,15,52$ per $n=1,\dots,5$; in due blocchi $2^{n-1}-1$; con un blocco di $k>n/2$ elementi $\binom nk$ per le partizioni dei restanti $n-k$.`, r`Per una partizione di $\Z$ con $m$ blocchi usa le classi di resto modulo $m$.`],
    es: ["24-03-16.5", r`Se $\{3,4,7\}\subseteq[2]$, $1\,\rho\,4$ e $0\,\rho\,7$, allora $0,1,2,3,4,7$ sono tutti nello stesso blocco. Da $3\,\rho\,1$, che è vero, la traccia fa seguire $5\,\rho\,0$: entra anche $5$. Resta libero solo $6$: due relazioni.`],
    err: [r`Mettere $\varnothing$ tra i blocchi.`, r`Contare due volte la stessa partizione quando ci sono blocchi della stessa grandezza.`] });
  T("eq-cong", "eq", "Congruenze e operazioni sul quoziente", {
    chiede: r`«È compatibile con l'operazione?», «dimostrare che è una congruenza», «che struttura è il quoziente?».`,
    disp: ["14.4", "14.5", "14.6", "14.7", "14.8"],
    idea: r`<p>Un'equivalenza $\rho$ è <b>compatibile</b> con $*$ se sostituendo gli operandi con altri equivalenti il risultato resta equivalente: da $x\,\rho\,x'$ e $y\,\rho\,y'$ segue $(x*y)\,\rho\,(x'*y')$. Solo così ha senso operare con le classi, $[x]*[y]=[x*y]$, e il quoziente eredita associatività, commutatività, neutro e inversi.</p>`,
    passi: [r`Verifica prima che $\rho$ sia di equivalenza.`, r`Scrivi le due ipotesi, $x\,\rho\,x'$ e $y\,\rho\,y'$, con la definizione di $\rho$.`, r`Arriva a $(x*y)\,\rho\,(x'*y')$. Trucco per i prodotti: $xy-x'y'=x(y-y')+(x-x')y'$.`, r`Se non è compatibile, cerca due rappresentanti della stessa classe che danno risultati in classi diverse.`],
    es: ["25-09-11.3", r`$x\,\sigma\,y$ se $x\triangle y$ è finito. $(x\cap y)\triangle(x'\cap y')\subseteq(x\triangle x')\cup(y\triangle y')$, che è unione di due insiemi finiti: $\sigma$ è compatibile con $\cap$.`],
    err: [r`Dimostrare che $\rho$ è di equivalenza e fermarsi lì.`, r`Cambiare un solo operando quando l'operazione non è commutativa: vanno controllati tutti e due i lati.`] });

  // ============================================================ ORDINI
  T("or-ver", "or", "È una relazione d'ordine? È totale?", {
    chiede: r`«Verificare che è d'ordine», «quali tra queste sono relazioni d'ordine?», «è totale?».`,
    disp: ["8.2", "8.7", "9.3", "9.4", "9.6", "9.7"],
    idea: r`<p>Servono riflessiva, <b>antisimmetrica</b> e transitiva. La forma «$a=b$ <b>oppure</b> $f(a)<f(b)$» dà sempre un ordine, e lo stesso con «$f(a)$ divisore proprio di $f(b)$»: si aggiunge l'uguaglianza a una relazione stretta. La forma «$f(a)\le f(b)$» invece è d'ordine solo se $f$ è iniettiva.</p>`,
    passi: [r`Riscrivi la relazione in parole semplici: a volte è una relazione nota travestita.`, r`Riflessiva: di solito è coperta da «$a=b$».`, r`Antisimmetrica: supponi $a\,\rho\,b$ e $b\,\rho\,a$ con $a\ne b$ e cerca un assurdo. Per negarla cerca due elementi diversi con lo stesso valore, o due opposti in $\Z$.`, r`Transitiva: concatena le due condizioni, trattando a parte i casi in cui due elementi sono uguali.`, r`Totale: due elementi qualsiasi devono essere confrontabili. Per negarlo basta una coppia.`],
    es: ["23-07-13.3", r`$a=b$ oppure ($a\mid b$ e $a>10b$), in $\N$: se $b\ne0$ e $a\mid b$ allora $a\le b$, quindi la seconda parte vale solo per $b=0$. È d'ordine: $0$ sta sopra a tutti, gli altri non sono confrontabili tra loro.`],
    err: [r`Usare la divisibilità in $\Z$ come se fosse antisimmetrica: $1$ e $-1$.`, r`Confondere «antisimmetrica» con «non simmetrica».`] });
  T("or-val", "or", "Uguali, oppure f(x) minore di f(y)", {
    chiede: r`«$x\,\sigma\,y$ se $x=y$ oppure $f(x)<f(y)$», o la stessa cosa con «$f(x)$ è un divisore proprio di $f(y)$» o con «$f(x)\subset f(y)$». Circa metà degli esercizi sugli ordini è fatta così.`,
    disp: ["8.11", "9.2", "9.6", "17.6", "17.14"],
    idea: r`<p>Due elementi diversi con <b>lo stesso valore</b> non sono mai confrontabili: formano uno <b>strato</b>, cioè una classe del nucleo di $f$. Se i valori sono numeri confrontati con $<$, gli strati stanno in fila, e ogni elemento sta sotto a <b>tutti</b> quelli degli strati successivi. Quindi per rispondere a tutte le domande basta sapere <b>quanti elementi ha ogni strato</b>.</p><p>Con la divisibilità o con l'inclusione gli strati non stanno in fila: sono disposti come i loro valori.</p>`,
    passi: [r`Trova i valori che $f$ prende davvero, e per ognuno chiediti se ce l'ha <b>un elemento solo o più di uno</b>.`, r`<b>Minimo</b>: c'è se il valore più basso ha un elemento solo; se ne ha di più, sono tutti minimali. In alto è lo stesso. Con «divisore proprio» in basso c'è chi vale $1$, in cima chi vale $0$.`, r`<b>Inf e sup</b> di due elementi con lo stesso valore: il sup c'è solo se lo strato subito sopra ha un elemento solo, l'inf solo se ce l'ha lo strato subito sotto.`, r`<b>Reticolo</b> (strati in fila): non ci devono essere due strati vicini con più di un elemento, e il primo e l'ultimo devono averne uno solo.`, r`<b>Distributivo</b>: nessuno strato ha tre elementi o più. <b>Complementato</b>: gli strati sono $1,n,1$ con $n\ge2$, oppure gli elementi sono al più due. <b>Booleano</b>: $1,2,1$ (o al più due elementi).`, r`<b>Costruire una parte</b> con un diagramma dato: conta gli elementi di ogni strato del disegno e prendine altrettanti, con valori crescenti. Se nel disegno $a$ non è confrontabile con $b$ e $b$ con $c$, ma $a$ e $c$ sono confrontabili, è impossibile: succede in $\pw(\{1,2,3\})$.`],
    es: ["15-06-22.2", r`$|X|\cdot|Y|$ sugli otto elementi di $L$ vale $0;\ 1,1;\ 2,2,2;\ 4;\ 6$: strati $1,2,3,1,1$. Due strati vicini hanno più di un elemento: non è un reticolo. Tolto uno dei due di valore $1$ restano $1,1,3,1,1$: è un reticolo, non distributivo. Tolto anche uno di quelli di valore $2$ restano $1,1,2,1,1$: distributivo, non complementato.`],
    fig: () => FIG.hasse([["A", 0], ["B", 1], ["C", 1], ["D", 2], ["E", 2], ["F", 2], ["G", 4], ["H", 6]], (a, b) => a === b || a[1] < b[1], x => x[0], r`L'insieme $L$ dell'esempio: tra due strati vicini ci sono tutte le linee.`),
    err: [r`Dire che due elementi con lo stesso valore sono uguali, o che sono confrontabili.`, r`Con «divisore proprio», dimenticare il valore $0$: sta sopra a tutti gli altri.`, r`Prendere come sup un elemento dello strato successivo quando lì ce n'è più di uno: sono tutti maggioranti minimali, e il minimo non c'è.`] });
  T("or-min", "or", "Minimo, massimo, minimali, massimali", {
    chiede: r`«Determinare gli eventuali minimo, massimo, elementi minimali, elementi massimali». È la domanda più frequente dell'archivio.`,
    disp: ["9.8", "9.9", "9.10", "16.3", "16.4"],
    idea: r`<p>Il <b>minimo</b> sta sotto a <b>tutti</b>; un <b>minimale</b> non ha <b>nessun altro</b> sotto di sé. Se il minimo c'è, è l'unico minimale. Se i minimali sono due o più, il minimo non c'è. In un insieme finito un unico minimale è il minimo; in uno infinito può non esserlo.</p>`,
    passi: [r`Se l'ordine è «$f(a)<f(b)$» o «$f(a)$ divide $f(b)$», ragiona sui <b>valori</b>: qual è il più piccolo possibile? Chi lo assume?`, r`Con la divisibilità: in basso chi ha valore $1$, <b>in alto chi ha valore $0$</b>, perché tutti dividono $0$.`, r`Uno solo in fondo: è il minimo. Più di uno: sono minimali e il minimo manca.`, r`Per mostrare che non ci sono massimali prendi un elemento qualsiasi e costruiscine uno più grande.`],
    es: ["25-02-20.4", r`$f(n)$ è il numero di fattori primi di $n$, e l'ordine è «divisore proprio». Valore $1$: i primi, che sono i minimali; sono infiniti, quindi niente minimo. Valore $0$: solo $n=1$, che è il massimo.`],
    err: [r`Mettere $0$ in basso: per la divisibilità è il massimo.`, r`Dire «il minimo non c'è» senza indicare due minimali, o un elemento non confrontabile.`, r`Dimenticare gli elementi isolati, che sono insieme minimali e massimali.`] });
  T("or-inf", "or", "Minoranti, maggioranti, estremi", {
    chiede: r`«Descrivere l'insieme dei minoranti di $X$», «esistono $\inf X$ e $\sup X$?».`,
    disp: ["16.2", "17.1"],
    idea: r`<p>Un <b>minorante</b> di $X$ sta sotto a tutti gli elementi di $X$ (può anche essere uno di loro). $\inf X$ è il <b>massimo dei minoranti</b>, se c'è. Il sup è il minimo dei maggioranti. Quindi la domanda ha sempre due passi: prima l'insieme, poi il suo massimo o minimo.</p>`,
    passi: [r`Per ogni elemento di $X$ scrivi chi gli sta sotto; i minoranti di $X$ sono quelli <b>in comune</b>.`, r`Se due elementi di $X$ sono diversi ma hanno lo stesso valore, nessuno dei due è un minorante dell'altro: servono valori strettamente più piccoli.`, r`Guarda se tra i minoranti ce n'è uno sopra a tutti gli altri: è l'inf. Se i massimali sono due o più, l'inf non esiste.`, r`Se gli elementi di $X$ sono confrontabili, l'inf è il più piccolo e il sup il più grande.`],
    es: ["25-10-27.3", r`$(a,b)\,\sigma\,(c,d)$ se il prodotto $ab$ è un divisore proprio di $cd$. $(4,1)$ e $(2,2)$ hanno prodotto $4$: i minoranti hanno prodotto $1$ o $2$, cioè $(1,1)$, $(1,2)$, $(2,1)$. Gli ultimi due non sono confrontabili: l'inf non esiste.`],
    err: [r`Dire che non c'è inf perché non sta in $X$: non è obbligato a starci.`, r`Dimenticare che un elemento è minorante di sé stesso.`] });
  T("or-hasse", "or", "Disegnare il diagramma di Hasse", {
    chiede: r`«Disegnare un diagramma di Hasse di $(L,\rho)$» per un insieme di sei, sette, otto elementi.`,
    disp: ["9.5", "9.13", "16.1"],
    idea: r`<p>Si disegnano solo le <b>coperture</b>: $y$ copre $x$ se sta sopra $x$ e in mezzo non c'è nessuno. Tutto il resto si ricava salendo lungo le linee.</p>`,
    passi: [r`Accanto a ogni elemento scrivi il valore che conta. Da qui in poi lavora sui valori.`, r`Metti in basso i minimali, in alto i massimali; chi ha lo stesso valore va <b>affiancato</b>, con gli stessi collegamenti.`, r`Per ogni elemento trova chi gli sta sopra e tieni solo i minimali tra quelli.`, r`Ricontrolla: ogni linea è una relazione vera, e nessuna si ricava passando per un altro elemento.`],
    es: ["24-03-16.4", r`$S=\{1,3,5,9,21,45,75,105^2\}$ con la divisibilità. Sopra $3$ ci sono $9,21,45,75,105^2$; i minimali tra questi sono $9$, $21$, $75$ ($45$ si raggiunge da $9$). Quindi da $3$ partono tre linee.`],
    fig: () => FIG.hasse([1, 3, 5, 9, 21, 45, 75, 11025], (a, b) => b % a === 0, x => x === 11025 ? "105²" : String(x), r`L'esempio disegnato. Tra $3$ e $45$ non c'è una linea: ci si arriva passando da $9$.`),
    err: [r`Disegnare anche le linee che si ricavano per transitività.`, r`Fondere in un punto solo due elementi con lo stesso valore: sono elementi diversi.`, r`Collegare due elementi alla stessa altezza.`] });
  T("or-ret", "or", "È un reticolo?", {
    chiede: r`«$(S,\rho)$ è un reticolo?», per insiemi infiniti o per il diagramma appena disegnato.`,
    disp: ["17.1", "17.2", "17.6", "17.7"],
    idea: r`<p>Un reticolo è un insieme ordinato in cui <b>ogni coppia</b> ha inf e sup. Per dire «no» basta una coppia, detta in modo esplicito. Per dire «sì» in un insieme infinito serve una <b>formula</b> per inf e sup.</p>`,
    passi: [r`Guarda solo le coppie <b>non confrontabili</b>: per le altre inf e sup sono i due elementi.`, r`Insieme infinito con «stesso valore»: prendi due elementi diversi con lo stesso valore. Due minimali diversi non hanno minoranti comuni, e questo chiude subito.`, r`Insieme finito: per ogni coppia guarda i maggioranti comuni. Se tra loro ci sono due minimali, il sup non c'è. La figura da cercare è una «farfalla»: due elementi in basso collegati agli stessi due in alto.`, r`Se devi dimostrare che lo è, scrivi inf e sup: MCD e mcm, $\cap$ e $\cup$, minimo e massimo coordinata per coordinata.`],
    es: ["25-01-15.5", r`Nel diagramma $3$ e $10$ stanno tutti e due sotto $90$ e $660$, che non sono confrontabili. I maggioranti comuni sono $90$, $660$, $900$, con due minimali: $\sup\{3,10\}$ non esiste e non è un reticolo.`],
    fig: () => FIG.hasse([49, 3, 26, 4, 10, 90, 660, 900], (a, b) => { const e = (n, q) => n % q ? 0 : 1 + e(n / q, q); return [2, 3, 5].every(q => e(a, q) <= e(b, q)); }, null, r`$3$ e $10$ sono collegati tutti e due a $90$ e a $660$: è la «farfalla».`),
    err: [r`Rispondere «sì» perché ci sono minimo e massimo: non basta.`, r`Rispondere «no» senza indicare la coppia e che cosa le manca.`] });
  T("or-dis", "or", "Distributivo, complementato, booleano", {
    chiede: r`«Se è un reticolo, è distributivo? È complementato? È booleano?», «trovare i complementi di …».`,
    disp: ["17.12", "17.13", "17.14", "17.15", "18.1", "18.3"],
    idea: r`<p>Due elementi sono <b>complementi</b> se hanno per inf il minimo e per sup il massimo. Il reticolo è <b>complementato</b> se tutti ne hanno almeno uno. È <b>distributivo</b> se e solo se non contiene come <b>sottoreticolo</b> il trirettangolo né il pentagonale. <b>Booleano</b> = distributivo e complementato.</p>`,
    passi: [r`Scorciatoia per il «no» sulla distributività: un elemento con <b>due complementi</b>.`, r`Scorciatoia per il «no» sui complementi: un elemento <b>confrontabile con tutti</b>, diverso da minimo e massimo.`, r`Altrimenti cerca le due figure, controllando che inf e sup calcolati nel reticolo grande siano proprio gli estremi della figura.`, r`Per dire che è distributivo riconosci un reticolo noto (divisori di $n$, $\pw(S)$, una catena) o un isomorfismo con uno di questi.`, r`Un reticolo booleano finito ha $2^n$ elementi: con un altro numero la risposta è no. Con $2^n$ elementi non è automaticamente sì.`],
    es: ["23-01-16.3", r`Nel diagramma $94$ non è confrontabile con $-15$, $-3$, $15$, $7$, e con ognuno ha inf $100$ (il minimo) e sup $-90$ (il massimo). Tutti hanno un complemento: è complementato. $94$ ne ha quattro: non è distributivo.`],
    fig: () => FIG.hasse([100, -15, 94, 7, -3, 15, -90], (a, b) => { const m = x => ((x % 9) + 9) % 9; return a === b || (m(a) !== m(b) && m(a) !== 0 && m(b) % m(a) === 0); }, x => String(x).replace("-", "−"), r`$94$ e $7$ sono rami da soli: ognuno è complemento dell'altro e di $-15$, $-3$ e $15$.`),
    err: [r`Trovare cinque punti a forma di pentagono e non controllare inf e sup.`, r`Dire «non ci sono trirettangoli, quindi è distributivo».`, r`Rispondere quando non è un reticolo: allora la domanda non si pone.`] });
  T("or-sotto", "or", "Catene, sottoreticoli, togliere o aggiungere elementi", {
    chiede: r`«Determinare una catena massimale», «è un sottoreticolo?», «quale elemento togliere perché diventi un reticolo?».`,
    disp: ["9.5", "9.7", "17.11"],
    idea: r`<p>Una <b>catena</b> è un sottoinsieme totalmente ordinato: gli elementi hanno valori tutti diversi e confrontabili. Un <b>sottoreticolo</b> di $L$ è una parte $T$ chiusa rispetto a inf e sup <b>calcolati in $L$</b>: è una richiesta più forte di «$T$, da solo, è un reticolo».</p>`,
    passi: [r`Catena più lunga: conta quanti valori diversi si possono mettere in fila e prendi un elemento per ciascuno.`, r`Catena massimale: controlla che nessun elemento escluso sia confrontabile con tutti quelli presi.`, r`Sottoreticolo: per ogni coppia non confrontabile di $T$ calcola inf e sup in $L$ e guarda se stanno in $T$.`, r`Per riparare un «non reticolo» guarda la coppia che dà problemi: di solito si toglie uno dei due elementi con lo stesso valore, o si aggiunge l'inf che manca.`],
    es: ["23-02-10.5", r`Il reticolo non è complementato perché $35$ non è confrontabile solo con $82$, e il loro inf è $21$. Tolto $21$, l'inf diventa il minimo: $82$ è un complemento di $35$ e degli altri.`],
    fig: () => FIG.hasse([-20, -7, 13, 21, 35, 82, 1789], (a, b) => { const m = x => ((x % 10) + 10) % 10; return a <= b && m(a) <= m(b); }, x => String(x).replace("-", "−"), r`Tolto $21$, il ramo di $82$ si stacca da quello di $35$.`),
    err: [r`Calcolare inf e sup dentro $T$ per dire che è un sottoreticolo.`, r`Dimenticare che si può togliere anche un minimo o un massimo di troppo.`] });
  T("or-costr", "or", "Costruire insiemi ordinati e isomorfismi", {
    chiede: r`«Trovare $X\subseteq\N$ con questo diagramma», «sono isomorfi?», «l'identità è crescente? È un isomorfismo?».`,
    disp: ["9.14", "16.1", "9.13"],
    idea: r`<p>Due insiemi ordinati finiti sono isomorfi se e solo se hanno <b>lo stesso diagramma di Hasse</b>. Un isomorfismo è una biettiva che conserva l'ordine <b>nei due sensi</b>: una biettiva crescente non basta.</p>`,
    passi: [r`Per la divisibilità metti $1$ in basso, <b>primi diversi</b> agli elementi del primo strato, poi prodotti o potenze: due elementi non confrontabili devono avere ciascuno un esponente più grande dell'altro.`, r`In cima usa il mcm, o $0$ che è multiplo di tutti.`, r`Se l'ordine è «uguali, oppure $f(x)<f(y)$», leggi sul disegno quanti elementi ha ogni strato e scegli altrettanti elementi con lo stesso valore.`, r`Per dire che due insiemi non sono isomorfi conta: elementi, linee, minimali, elementi confrontabili con tutti.`, r`Per la crescenza controlla che $a\,\rho\,b$ implichi $f(a)\le f(b)$; per l'isomorfismo anche il viceversa.`],
    es: ["23-09-08.3", r`Minimo, tre elementi, altri tre sopra a tutti e tre, massimo: $1$; $2,3,5$; poi tre multipli di $30$ che non si dividano tra loro, $60=2\cdot30$, $90=3\cdot30$, $150=5\cdot30$; infine $900$.`],
    err: [r`Scegliere numeri che si dividono per caso anche dove il diagramma non ha linee.`, r`Verificare la crescenza in un verso solo.`] });

  // ============================================================ OPERAZIONI
  T("op-prop", "op", "Studiare un'operazione", {
    chiede: r`$a*b=\dots$ in $\Z_n$, $\Z$, $\Q$: «è commutativa? associativa? ha neutro? chi è simmetrizzabile? che struttura è?».`,
    disp: ["6.1", "6.3", "6.4", "6.5", "6.6", "6.8", "6.9", "6.10", "6.18", "6.19", "6.21"],
    idea: r`<p>Le domande sono in fila: associativa → <b>semigruppo</b>; con neutro → <b>monoide</b>; con tutti gli elementi simmetrizzabili → <b>gruppo</b>. Il neutro deve essere <b>uno solo per tutti</b> gli elementi. «Simmetrizzabile» (invertibile) ha senso solo se il neutro c'è, e si calcola rispetto a <b>quel</b> neutro, non a $0$ o $1$.</p>`,
    passi: [r`<b>Commutativa</b>: guarda se la formula è simmetrica; se no, prova $\ba0*\ba1$ e $\ba1*\ba0$.`, r`<b>Associativa</b>: sviluppa $(a*b)*c$ e $a*(b*c)$ e fai la differenza. In $\Z_n$ riduci i coefficienti. Se è commutativa basta che $(a*b)*c$ sia simmetrica in $a,b,c$.`, r`<b>Neutri</b>: a destra $a*e=a$ per ogni $a$, a sinistra $e*b=b$ per ogni $b$. Prova $\ba0$ e $\ba1$: se danno valori diversi, non c'è. Due neutri a destra diversi escludono quelli a sinistra.`, r`<b>Simmetrizzabili</b>: risolvi $a*x=e$. In $\Z_n$ è un'equazione congruenziale: conta se il coefficiente di $x$ è invertibile.`, r`<b>Cancellabili</b>: $a$ è cancellabile a sinistra se $x\mapsto a*x$ è iniettiva. Simmetrizzabile implica cancellabile; il viceversa vale nei monoidi finiti.`],
    es: ["23-06-16.4", r`$a*b=\ba{16}(a+b)+\ba9ab$ in $\Z_{24}$. Per il neutro provo $\ba1*c=\ba1$: $\ba{16}+\ba{25}c=\ba1$ dà $c=\ba9$. È l'unico candidato, e funziona con tutti: $a*\ba9=\ba{97}a+\ba{144}=a$.`],
    err: [r`Trovare un «neutro» che dipende da $a$.`, r`Controllare il neutro da un lato solo quando l'operazione non è commutativa.`, r`Cercare gli inversi risolvendo $a*x=\ba1$ quando il neutro è un altro.`] });
  T("op-insiemi", "op", "Operazioni su insiemi, applicazioni, coppie", {
    chiede: r`$X*Y=\dots$ in $\pw(\N)$, $f*g$ tra applicazioni, prodotti strani tra numeri con la funzione caratteristica.`,
    disp: ["6.1", "6.4", "6.8", "6.18"],
    idea: r`<p>Le domande sono quelle di sempre, ma i conti si fanno con le proprietà di $\cup$, $\cap$, $\meno$ o con i valori delle applicazioni. Aiuta molto <b>tradurre l'operazione in una frase</b>: «$f*g$ è $g$ traslata di $f(8)$», «il $3$ del secondo insieme non conta».</p>`,
    passi: [r`Scrivi in parole che cosa fa l'operazione.`, r`Per i controesempi usa gli elementi più semplici: $\varnothing$, un singoletto, un'applicazione costante, l'identità.`, r`Per i neutri imponi la condizione sul caso $\varnothing$ (o sulla costante $0$): di solito dà subito l'unico candidato.`, r`Per la cancellabilità cerca due elementi diversi che, combinati con lo stesso, danno lo stesso risultato.`],
    es: ["25-02-20.5", r`$x*y=x\cup(y\meno\{3\})$: «unione, ma il $3$ di $y$ si butta». Neutri a destra: $r\meno\{3\}=\varnothing$, cioè $\varnothing$ e $\{3\}$. A sinistra nessuno: con $y=\varnothing$ serve $l=\varnothing$, ma $\varnothing*\{3\}=\varnothing$.`],
    err: [r`Sviluppare differenze di insiemi senza parentesi.`, r`Dimenticare che per le applicazioni l'uguaglianza va controllata in ogni punto.`] });
  T("op-parti", "op", "Parti chiuse e strutture indotte", {
    chiede: r`«$T$ è una parte stabile (chiusa)? Se lo è, che struttura è $(T,*)$?», «quali tra queste parti sono chiuse?».`,
    disp: ["6.11", "6.12", "6.13", "6.17"],
    idea: r`<p>$T$ è <b>chiusa</b> se $a*b\in T$ per ogni $a,b\in T$. Associatività e commutatività si ereditano sempre; il neutro e gli inversi vanno <b>ricercati dentro $T$</b>. Su una parte la formula spesso si semplifica: una parte di un semigruppo qualunque può essere un gruppo.</p>`,
    passi: [r`Scrivi gli elementi di $T$ con la loro forma: $3h$, $5k-1$, «parti che contengono $1$».`, r`Calcola $a*b$ con quella forma e guarda se ha ancora la forma giusta. Con pochi elementi fai tutti i prodotti.`, r`Riscrivi l'operazione <b>dentro $T$</b>: può diventare $a+b$, o $a$, o altro di noto.`, r`Rispondi alle solite domande per $(T,*)$. Gli invertibili di un monoide formano sempre una parte chiusa, che è un gruppo.`],
    es: ["24-09-10.2", r`$a*b=a+\ba9b$ in $\Z_{12}$, $T=\{\ba0,\ba3,\ba6,\ba9\}$. Se $b=\ba3k$, $\ba9b=\ba{27}k=\ba3k=b$: dentro $T$ l'operazione è la somma, e $(T,*)$ è un gruppo abeliano, anche se $(\Z_{12},*)$ non ha nemmeno il neutro.`],
    err: [r`Dire «è chiusa» dopo aver provato un prodotto solo.`, r`Pensare che il neutro di $T$ debba essere quello di tutto l'insieme.`] });
  T("op-cayley", "op", "Tavole di Cayley", {
    chiede: r`«Costruire la tavola di Cayley», leggere proprietà da una tavola, completarla.`,
    disp: ["6.22", "6.18", "6.21"],
    idea: r`<p>La tavola contiene tutti i prodotti: $a*b$ sta nella riga di $a$ e nella colonna di $b$. Si leggono subito: la <b>commutatività</b> (tavola simmetrica rispetto alla diagonale), il <b>neutro</b> (la sua riga e la sua colonna ripetono l'intestazione), la <b>cancellabilità</b> (nessuna ripetizione nella riga o nella colonna), gli <b>inversi</b> (dove compare il neutro). L'<b>associatività no</b>: va dimostrata a parte.</p>`,
    passi: [r`Calcola tutti i prodotti e controlla che restino nell'insieme: se succede, l'operazione è ben definita.`, r`Cerca la riga e la colonna uguali all'intestazione.`, r`In ogni riga cerca il neutro: dà l'inverso.`, r`Per l'associatività usa una struttura già nota: se l'operazione è quella di $\Z_n$ su una parte, si eredita.`],
    es: ["ex-op4", r`$S=\{1,6,11,16,21\}$ con il prodotto modulo $25$: la riga di $1$ ripete l'intestazione, in ogni riga $1$ compare una volta, la tavola è simmetrica. L'associatività viene da $\Z_{25}$: è un gruppo abeliano.`],
    err: [r`Dire che è associativa «guardando la tavola».`, r`Leggere $a*b$ nella riga di $b$.`] });
  T("op-omo", "op", "Omomorfismi e isomorfismi", {
    chiede: r`«$\varphi$ è un omomorfismo da $(A,*)$ a $(B,\circ)$?», «le due strutture sono isomorfe?».`,
    disp: ["6.23", "6.24"],
    idea: r`<p>$\varphi$ è un <b>omomorfismo</b> se fare l'operazione prima o dopo $\varphi$ è lo stesso: $\varphi(x*y)=\varphi(x)\circ\varphi(y)$. Un <b>isomorfismo</b> è un omomorfismo biettivo: le due strutture hanno le stesse proprietà, cambiano solo i nomi.</p>`,
    passi: [r`Scrivi separatamente $\varphi(x*y)$, con l'operazione di partenza, e $\varphi(x)\circ\varphi(y)$, con quella di arrivo.`, r`Confrontali. Se le operazioni sono diverse, fai attenzione a usare quella giusta da ogni lato.`, r`Per dire «no» bastano due elementi: prova $0$ e $1$.`, r`Per dire che due strutture <b>non</b> sono isomorfe trova una proprietà che una ha e l'altra no: numero di elementi, commutatività, idempotenti, divisori dello zero.`],
    es: ["ex-n10", r`$\varphi(n)=\overline{4n+5}$ da $(\Z,\cdot)$ a $(\Z_{15},*)$ con $a*b=\ba4ab-\ba5(a+b)$: si calcolano $\varphi(nm)=\overline{4nm+5}$ e $\varphi(n)*\varphi(m)$, che ridotto modulo $15$ dà la stessa classe.`],
    err: [r`Usare la stessa operazione da tutti e due i lati.`, r`Dire che sono isomorfe perché hanno lo stesso numero di elementi.`] });
  T("op-anelli", "op", "Anelli, campi, divisori dello zero", {
    chiede: r`«Verificare che è un anello», «è commutativo, unitario, integro, un campo?», «$x$ è un divisore dello zero? è invertibile?», sottoanelli.`,
    disp: ["7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "7.7", "7.8", "14.9"],
    idea: r`<p>Un anello ha una <b>somma</b> che è un gruppo abeliano e un <b>prodotto</b> associativo, distributivo rispetto alla somma. Lo zero e l'uno sono i neutri delle <b>due operazioni date</b>, non per forza $0$ e $1$. Un elemento non nullo o è cancellabile o è un <b>divisore dello zero</b>; se l'anello è finito, chi non è invertibile è un divisore dello zero.</p>`,
    passi: [r`Trova per prima cosa lo <b>zero</b> e l'<b>unità</b> dell'anello.`, r`Assiomi: gruppo abeliano, associatività, distributività da tutti e due i lati (uno solo se è commutativo).`, r`Divisore dello zero: cerca $y\ne0$ con $xy=0$ (e uno con $yx=0$). Invertibile: risolvi $xy=1$.`, r`Integro: non ha divisori dello zero oltre a $0$. Dominio di integrità: commutativo, unitario, integro. Campo: ogni elemento non nullo è invertibile. Un dominio finito è un campo.`, r`Sottoanello: chiuso rispetto a <b>differenza</b> e prodotto. $\Z_m$ è un campo se e solo se $m$ è primo.`],
    es: ["24-02-15.4", r`$a\oplus b=a+b-\ba{25}$, $a*b=\ba7ab+\ba{25}(a+b)$ in $\Z_{100}$: lo zero è $\ba{25}$, l'unità $\ba{68}$. Quindi $\ba0$ è un divisore dello zero, perché $\ba0*\ba1=\ba{25}$, che è lo zero dell'anello.`],
    err: [r`Cercare gli invertibili rispetto a $\ba1$ quando l'unità è un'altra.`, r`Controllare la chiusura rispetto alla somma e dimenticare gli opposti.`, r`Dire che un sottoanello deve avere la stessa unità.`] });
  T("op-bool", "op", "Anelli booleani e algebre di Boole", {
    chiede: r`«Dare la definizione di anello booleano», «$(\pw(S),\triangle,\cap)$ è un anello booleano?», passare da anello ad algebra e viceversa.`,
    disp: ["7.9", "s18.2", "18.1", "18.2", "18.3", "18.4", "18.5", "18.6"],
    idea: r`<p>Un anello è <b>booleano</b> se è unitario e $x^2=x$ per ogni $x$: allora è commutativo e $x+x=0$. L'esempio da ricordare è $(\pw(S),\triangle,\cap)$, e per il teorema di Stone quelli finiti sono tutti così: hanno $2^n$ elementi. Anelli booleani, algebre di Boole e reticoli booleani sono tre modi di descrivere la stessa cosa.</p>`,
    passi: [r`Verifica l'unità e $x^2=x$. L'unico $\Z_m$ booleano, con $m>1$, è $\Z_2$.`, r`Da anello ad algebra: $x\land y=xy$, $\ x\lor y=x+y+xy$, $\ x'=1+x$.`, r`Da algebra ad anello: $xy=x\land y$, $\ x+y=(x\land y')\lor(x'\land y)$.`, r`Per confrontare due strutture booleane finite conta gli elementi: se sono tanti uguali, sono isomorfe.`],
    es: ["24-06-13.1", r`Dal solito $(\pw(S),\triangle,\cap)$: $x\lor y=x\triangle y\triangle(x\cap y)=x\cup y$ e $x'=S\triangle x=S\meno x$. È l'algebra di Boole delle parti di $S$.`],
    err: [r`Scambiare l'ordine delle operazioni: la prima deve dare un gruppo, e $(\pw(S),\cap)$ non lo è.`, r`Dimenticare che si chiede l'unità.`] });

  // ============================================================ CONTARE
  T("ct-parti", "ct", "Contare le parti di un insieme", {
    chiede: r`Quante parti con $k$ elementi, che contengono $h$, che non contengono primi, di cardinalità pari…`,
    disp: ["11.4", "12.1", "12.2", "12.5"],
    idea: r`<p>Costruire una parte vuol dire decidere, elemento per elemento, «dentro o fuori»: per questo sono $2^n$. Se la cardinalità è fissata a $k$ sono $\binom nk$. Gli elementi obbligati (dentro o fuori) non si scelgono: si contano solo le scelte <b>libere</b>.</p>`,
    passi: [r`Quanti elementi sono obbligati a stare dentro, quanti fuori, quanti liberi?`, r`Cardinalità libera: $2^{\text{liberi}}$. Cardinalità $k$: $\binom{\text{liberi}}{k-\text{obbligati dentro}}$.`, r`Se gli elementi sono di due tipi (primi e non primi, negativi e naturali), scegli separatamente e moltiplica.`, r`«Almeno uno»: totale meno quelle che non ne hanno.`],
    es: ["24-07-15.3", r`Parti $T$ di $S$, $|S|=13$, con $|T|=7$ e $h\in T$: $h$ è già dentro, restano da scegliere $6$ elementi tra gli altri $12$: $\binom{12}6$.`],
    err: [r`Dimenticare $\varnothing$, che è una parte di ogni insieme.`, r`Scrivere $\binom{13}6$: $h$ non si può scegliere di nuovo.`] });
  T("ct-app", "ct", "Contare applicazioni e permutazioni", {
    chiede: r`Quante applicazioni da $a$ a $b$, quante iniettive, suriettive, biettive, quante con certi valori fissati.`,
    disp: ["11.5", "11.6", "11.7", "11.3"],
    idea: r`<p>Un'applicazione da $a$ a $b$ si costruisce scegliendo un valore per ogni elemento di $a$: $|b|^{|a|}$. Se è iniettiva le scelte calano di uno ogni volta: $\frac{|b|!}{(|b|-|a|)!}$. Le biettive di $a$ in sé sono $|a|!$.</p>`,
    passi: [r`Base = codominio, esponente = dominio.`, r`Iniettive: ce ne sono solo se $|a|\le|b|$. Suriettive: solo se $|a|\ge|b|$.`, r`Se alcuni valori sono fissati, toglili e conta come si completano gli altri.`, r`Se una condizione lega i valori ($f(a)=f(b)$ quando $a\equiv b$), conta quanti valori si scelgono davvero.`],
    es: ["24-10-11.3", r`Permutazioni di $100$ elementi con $f(42)=18$ e $f(18)=42$: due valori sono decisi, gli altri $98$ elementi si permutano liberamente. $98!$.`],
    err: [r`Scambiare base ed esponente.`, r`Dare una formula per le suriettive quando basta osservare che non ce ne sono.`] });
  T("ct-str", "ct", "Stringhe, cifre, terne", {
    chiede: r`Stringhe con caratteri distinti, con un carattere che appare un numero esatto di volte; numeri con cifre assegnate.`,
    disp: ["11.5", "11.6", "12.1"],
    idea: r`<p>Una stringa di lunghezza $k$ è un'applicazione dalle posizioni ai caratteri. Il metodo è sempre: <b>prima i posti, poi i valori</b>.</p>`,
    passi: [r`Se un carattere deve apparire esattamente $h$ volte, scegli le posizioni: $\binom kh$.`, r`Riempi quelle posizioni, poi le altre, <b>escludendo</b> il carattere che romperebbe l'«esattamente».`, r`Per numeri con $k$ cifre la prima non può essere $0$. Per i numeri minori di $10^k$ si aggiungono zeri davanti e si contano stringhe.`, r`Senza ripetizioni: $n(n-1)\cdots$. Senza ripetizioni <b>consecutive</b>: $n(n-1)^{k-1}$.`],
    es: ["ex-ct4", r`Numeri minori di $10^6$ con la cifra $4$ esattamente tre volte: stringhe di sei cifre. Scelgo i tre posti del $4$, $\binom63$, e riempio gli altri tre con una delle nove cifre diverse da $4$: $\binom63\cdot9^3$.`],
    err: [r`Dimenticare il binomiale che sceglie le posizioni.`, r`Lasciare tutte le $10$ cifre nelle altre posizioni: il $4$ comparirebbe più volte.`] });
  T("ct-bin", "ct", "Coefficienti binomiali", {
    chiede: r`Uguaglianze e disuguaglianze tra binomiali con numeri grandi; formula ricorsiva; dimostrazioni.`,
    disp: ["12.1", "12.2", "12.3", "12.4", "12.5"],
    idea: r`<p>$\binom nk$ conta le parti con $k$ elementi. Da qui vengono le tre proprietà: <b>simmetria</b> (scegliere chi sta dentro è scegliere chi sta fuori), <b>somma</b> della riga $=2^n$ (tutte le parti), <b>formula ricorsiva</b> (le parti che contengono un elemento fissato più quelle che non lo contengono).</p>`,
    passi: [r`Con numeri grandi non calcolare: riconosci quale proprietà è in gioco.`, r`Simmetria: controlla se i due numeri sotto hanno per somma quello sopra.`, r`Formula ricorsiva: $\binom{n+1}{k+1}=\binom nk+\binom n{k+1}$, con lo <b>stesso</b> numero sopra nei due addendi.`, r`Lungo la riga i valori crescono fino a metà e poi calano.`],
    es: ["dom-e2", r`$2^{300}\le\binom{300}{100}+\binom{300}{200}$ è falsa: $2^{300}$ è la somma di tutti i binomiali della riga, che sono positivi, quindi è più grande della somma di due soli.`],
    err: [r`Usare la formula ricorsiva con numeri diversi in alto nei due addendi.`] });
  T("ct-ind", "ct", "Dimostrazioni per induzione", {
    chiede: r`«Dimostrare per induzione che …», «determinare i naturali $n$ tali che …» con il suggerimento di usare l'induzione.`,
    disp: ["10.7", "10.8"],
    idea: r`<p>Per dimostrare $P(n)$ per ogni $n\ge k$ bastano due cose: la <b>base</b> $P(k)$ e il <b>passo</b>, cioè che da $P(n)$ segue $P(n+1)$. Nella seconda forma, nel passo si può usare $P$ per tutti i valori più piccoli.</p>`,
    passi: [r`Prova i primi casi a mano: ti dicono da dove parte.`, r`Scrivi chiaramente che cos'è $P(n)$ e verifica la base.`, r`Nel passo scrivi $P(n+1)$, isola dentro il pezzo che riguarda $n$ e usa l'ipotesi.`, r`Controlla dove hai usato $n\ge k$.`],
    es: ["24-01-15.3", r`$2^n<n!$ per $n\ge4$. Base: $16<24$. Passo: $2^{n+1}=2\cdot2^n<2\cdot n!\le(n+1)\cdot n!=(n+1)!$, dove si usa $2\le n+1$.`],
    err: [r`Fare il passo e dimenticare la base.`, r`Partire da $P(n+1)$ e arrivare a qualcosa di vero: il ragionamento va nell'altro verso.`] });

  // ============================================================ ARITMETICA
  T("ar-eq", "ar", "Equazioni congruenziali", {
    chiede: r`«Determinare gli interi $n$ tali che $an+b\equiv_mcn+d$», «per quali $c$ ha soluzioni?».`,
    disp: ["15.4", "15.5", "15.6", "15.3", "13.7"],
    idea: r`<p>$ax\equiv_mb$ ha soluzioni se e solo se $d=\mcd(a,m)$ divide $b$. In quel caso le soluzioni sono <b>una classe modulo $m/d$</b>, cioè $d$ classi modulo $m$.</p>`,
    passi: [r`Porta le incognite a sinistra e i numeri a destra; riduci modulo $m$.`, r`Calcola $d=\mcd(a,m)$. Se non divide $b$: $\varnothing$.`, r`Dividi per $d$ i due membri <b>e il modulo</b>.`, r`Trova l'inverso del coefficiente modulo $m/d$ (a occhio, con un rappresentante negativo piccolo, o con Euclide) e moltiplica.`, r`Rispondi con una classe, $[c]_{m/d}$, e verifica nell'equazione di partenza.`],
    es: ["23-02-10.3", r`$150n\equiv_{348}12$: $\mcd(150,348)=6$ divide $12$, quindi $25n\equiv_{58}2$. $25\cdot7=175=3\cdot58+1$: l'inverso è $7$ e $n\equiv_{58}14$. Con $8,9,10,11$ al posto di $12$ non ci sono soluzioni.`],
    err: [r`Dividere i due membri e lasciare il modulo com'era.`, r`Rispondere con un numero invece che con un insieme.`] });
  T("ar-inv", "ar", "Invertibili e divisori dello zero in ℤₘ", {
    chiede: r`«Quali di queste classi sono invertibili? Quali divisori dello zero?», calcolare un inverso, descrivere $\mathcal U(\Z_m)$.`,
    disp: ["15.6", "15.7", "14.9", "6.21"],
    idea: r`<p>$[a]_m$ è <b>invertibile</b> se e solo se $\mcd(a,m)=1$; altrimenti è un <b>divisore dello zero</b>. Non c'è una terza possibilità, e in $\Z_m$ «cancellabile» vuol dire «invertibile».</p>`,
    passi: [r`Scomponi $m$ in primi una volta sola.`, r`Per ogni $a$ guarda se è divisibile per uno di quei primi: se sì è un divisore dello zero, se no è invertibile.`, r`Prima riduci: $[2027]_{2024}=[3]_{2024}$; un fattoriale grande contiene $m$, quindi è $0$.`, r`L'inverso si trova risolvendo $ax\equiv_m1$.`],
    es: ["24-03-16.2", r`$[30a+b]_{45}$ è invertibile? $45=3^2\cdot5$ e $30a$ è divisibile per $3$ e per $5$: decide solo $b$. Tra $60$ e $70$ vanno bene $61,62,64,67,68$.`],
    err: [r`Dimenticare che anche $[0]_m$ è un divisore dello zero (se $m>1$).`, r`Dire che un numero dispari è invertibile modulo un numero pari qualsiasi: conta il MCD.`] });
  T("ar-eucl", "ar", "MCD, Euclide, Bézout, equazioni diofantee", {
    chiede: r`«Calcolare il MCD con l'algoritmo euclideo», «trovare $u$ e $v$ tali che $au+bv=d$», «l'equazione $ax+by=c$ ha soluzioni intere?».`,
    disp: ["13.2", "13.4", "13.5", "13.6", "13.7", "13.8", "15.1", "15.2", "15.3"],
    idea: r`<p>L'algoritmo di Euclide divide e ricomincia con il divisore e il resto: l'ultimo resto non nullo è il MCD. Risalendo le divisioni si scrive il MCD come $au+bv$ (<b>Bézout</b>). Di conseguenza $ax+by=c$ ha soluzioni intere se e solo se $\mcd(a,b)\mid c$.</p>`,
    passi: [r`Scrivi le divisioni in colonna, con quozienti e resti.`, r`Per Bézout ricava ogni resto dalla sua riga e sostituisci dal basso verso l'alto, <b>senza moltiplicare</b> i resti.`, r`Per $ax+by=c$: trova una soluzione moltiplicando Bézout per $c/d$; le altre sono $\big(x_0+h\frac bd,\ y_0-h\frac ad\big)$.`, r`Controlla sostituendo.`],
    es: ["ex-ar2", r`$209=1\cdot165+44$, $165=3\cdot44+33$, $44=1\cdot33+11$, $33=3\cdot11$: $\mcd(209,165)=11$. Quindi $209x\equiv_{165}14$ non ha soluzioni e $165x\equiv_{209}44$ sì.`],
    err: [r`Prendere l'ultimo resto (che è $0$) invece dell'ultimo non nullo.`, r`Perdere un segno nel risalire.`] });
  T("ar-div", "ar", "Divisori, primi, scomposizione", {
    chiede: r`Quanti divisori ha $n$? Quanti multipli di $q$? Definizione di primo; primi che dividono una potenza.`,
    disp: ["13.1", "13.3", "13.9", "13.10", "13.11"],
    idea: r`<p>Se $n=p_1^{e_1}\cdots p_k^{e_k}$, un divisore naturale si costruisce scegliendo un esponente da $0$ a $e_i$ per ogni primo: sono $(e_1+1)\cdots(e_k+1)$, il doppio in $\Z$. Un primo che divide un prodotto divide uno dei fattori: quindi i primi che dividono $a^n$ sono quelli che dividono $a$.</p>`,
    passi: [r`Scomponi $n$.`, r`Traduci la condizione sugli esponenti: «multiplo di $q$» fissa un minimo, «dispari» vuol dire esponente di $2$ uguale a $0$, «quadrato» esponenti pari.`, r`Moltiplica le scelte.`, r`In $\Z$ ricorda gli opposti: anche $-2$ è primo.`],
    es: ["23-10-04.2", r`Primi che dividono $33^{3333}$: un primo che divide una potenza divide la base, e $33=3\cdot11$. In $\Z$ sono $\pm3$ e $\pm11$.`],
    err: [r`Moltiplicare gli esponenti invece degli esponenti più uno.`, r`Contare $1$ tra i primi.`] });
  T("ar-classi", "ar", "Calcolare con le classi di resto", {
    chiede: r`Potenze grandi modulo $m$, uguaglianze tra classi, classi viste come insiemi di interi.`,
    disp: ["8.4", "8.6", "14.1", "14.2", "14.3"],
    idea: r`<p>$[a]_m$ è l'insieme $\{a+km\mid k\in\Z\}$, e $[a]_m=[b]_m$ se e solo se $m\mid a-b$. Somme e prodotti si possono ridurre <b>in ogni momento</b>, perché la congruenza è compatibile con le operazioni.</p>`,
    passi: [r`Riduci la base prima di fare la potenza, scegliendo il rappresentante più comodo, anche negativo.`, r`Cerca una potenza che dia $\pm1$: poi conta solo il resto dell'esponente.`, r`Per confrontare due classi guarda se $m$ divide la differenza.`, r`Se la classe è trattata come insieme (massimo dei negativi, minimo dei positivi), scrivi qualche elemento e guarda.`],
    es: ["23-03-02.5", r`Il più grande elemento $\le0$ di $[1]_7$ è $-6$, il più piccolo positivo di $[6]_7$ è $6$: la somma richiesta è $0$.`],
    err: [r`Ridurre l'esponente modulo $m$: si riduce la base.`] });
})();

/* tipi degli esercizi e delle domande vere del sito */
const TIPI_ESE = {
  n1: "or-ver or-min or-ret or-hasse or-inf or-dis", n2: "op-prop op-parti ar-eq", n3: "eq-ver eq-cla ct-app", n4: "fn-im fn-is fn-comp", n5: "eq-ver eq-cla", n6: "op-anelli op-insiemi", n7: "or-min or-ret or-inf or-hasse or-dis", n8: "ct-str", n9: "eq-ver eq-cla", n10: "op-prop op-parti op-omo ar-eq",
  or3: "or-val or-min or-inf or-sotto or-ret or-hasse or-dis", or4: "or-val or-min or-inf or-ret or-hasse or-sotto or-dis", or5: "or-ver or-min or-inf or-ret or-dis or-hasse or-sotto", or6: "fn-def fn-im fn-is eq-cla or-val or-min or-ret or-hasse or-dis or-sotto", or7: "or-hasse or-ret or-dis or-sotto", or8: "or-ver or-hasse or-min or-ret", or9: "or-min or-ret or-inf or-hasse or-ver",
  or10: "fn-is eq-cla or-val or-ver or-min or-hasse or-ret or-dis", or11: "eq-cla or-val or-min or-ret or-sotto or-costr or-dis", or12: "fn-is fn-im eq-cla or-val or-min or-ret or-hasse or-dis", or13: "fn-im fn-is eq-cla or-val or-min or-ver or-ret or-hasse or-dis",
  op4: "op-cayley op-prop op-parti", op5: "op-insiemi op-prop", op6: "op-prop ar-inv", op7: "op-prop op-parti", op8: "op-prop op-parti", op9: "op-anelli", op10: "op-prop ar-eq", op11: "op-prop op-parti ar-inv", op12: "op-prop op-parti ar-inv", op13: "op-prop op-parti ar-eq", op14: "op-prop op-parti ar-eq", op15: "op-anelli",
  eq4: "eq-ver eq-cla fn-im", eq5: "eq-par", eq6: "eq-ver eq-cla or-ver or-min", eq7: "eq-ver eq-cong eq-cla", eq8: "eq-ver eq-cla", fn2: "fn-is eq-cla", fn3: "fn-is fn-im ar-eq", fn4: "fn-im fn-is eq-cla", fn5: "fn-im fn-is eq-cla", fn6: "fn-im ct-parti or-ret or-dis", fn7: "fn-is fn-comp eq-cla",
  ct2: "ct-parti ar-div", ct3: "ct-parti ct-str ct-app", ct4: "ct-str", ct5: "ct-parti ar-div", ct6: "ct-app fn-is eq-cla", ct7: "ct-str", ct8: "ct-app fn-teo", ar1: "ar-eq ar-classi", ar2: "ar-inv ar-eucl ar-eq", ar3: "ar-eq", ar4: "ar-eq"
};
const TIPI_DOM = {
  a1: "lg-neg", a2: "in-id", a3: "ar-inv", a4: "eq-par", a5: "or-ver", a6: "fn-teo", b1: "lg-forme", b2: "op-anelli", b3: "or-ret or-inf", b4: "or-dis or-sotto", b5: "op-prop", b6: "ar-div", c1: "or-min", c2: "in-id", c3: "ct-parti", c4: "op-prop", c5: "ar-eq", c6: "lg-forme",
  d1: "lg-forme", d2: "ct-app", d3: "fn-teo", d4: "op-prop op-parti", d5: "ar-eq", d6: "eq-cla", e1: "lg-quant", e2: "ct-bin", e3: "fn-teo", e4: "or-ret", e5: "in-id", e6: "ar-eq"
};
