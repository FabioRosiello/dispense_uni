/* Guide per argomento: che cosa chiedono, metodo passo passo, tabelle, errori tipici.
   Ogni guida è una funzione che restituisce HTML con le formule tra $…$. */
const FIG = (() => {
  const box = (svg, cap) => `<figure class="fig"><div class="dgbox">${svg}</div>${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
  const hasse = (el, le, et, cap, opt) => box(ORD.svg(ORD.crea(el, le, et), opt), cap);
  const m3 = () => ORD.svg(ORD.crea(["m", "a", "b", "c", "n"], (x, y) => x === y || x === "m" || y === "n"), { pos: { x: [0, -1, 0, 1, 0], y: [0, 1, 1, 1, 2] } });
  const n5 = () => ORD.svg(ORD.crea(["m", "a", "b", "c", "n"], (x, y) => x === y || x === "m" || y === "n" || (x === "a" && y === "b")), { pos: { x: [0, -0.7, -0.7, 0.8, 0], y: [0, 0.7, 1.4, 1.05, 2.1] } });
  const farf = () => ORD.svg(ORD.crea(["x", "y", "u", "v"], (x, y) => x === y || ("xy".includes(x) && "uv".includes(y))), { pos: { x: [-0.6, 0.6, -0.6, 0.6], y: [0, 0, 1, 1] } });
  const venn = () => `<svg class="vn" viewBox="0 0 260 232" width="260" height="232" role="img" aria-label="Diagramma di Venn di tre insiemi con le regioni numerate"><circle cx="98" cy="88" r="68"/><circle cx="162" cy="88" r="68"/><circle cx="130" cy="143" r="68"/><g>${[[66, 74, "1"], [194, 74, "2"], [130, 186, "3"], [130, 56, "4"], [84, 126, "5"], [176, 126, "6"], [130, 110, "7"]].map(([x, y, t]) => `<text x="${x}" y="${y}">${t}</text>`).join("")}<text class="et" x="24" y="30">a</text><text class="et" x="236" y="30">b</text><text class="et" x="206" y="206">c</text></g></svg>`;
  return { box, hasse, m3, n5, farf, venn };
})();

const GUIDE = (() => {
  const r = String.raw;
  const g = (tit, corpo) => `<section class="g"><h3>${tit}</h3>${corpo}</section>`;
  const tab = (testa, righe, cls) => `<div class="tw"><table class="t ${cls || ""}"><thead><tr>${testa.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${righe.map(x => `<tr>${x.map(y => `<td>${y}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const passi = xs => `<ol class="steps">${xs.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const errori = xs => g("Errori tipici", `<ul class="errs">${xs.map(x => `<li>${x}</li>`).join("")}</ul>`);
  const lista = xs => g("Prima di consegnare", `<ul class="chk">${xs.map(x => `<li>${x}</li>`).join("")}</ul>`);
  const tip = x => `<p class="tip">${x}</p>`, warn = x => `<p class="warn">${x}</p>`;

  return {
    // ============================================================ LOGICA
    lg: () => g("Che cosa chiedono", r`<p>In tutte e cinque le prove nuove c'è <b>una domanda di logica</b>, sempre nella prima parte. I tipi visti finora sono tre.</p>` + tab(["Tipo", "Esempio", "Prova"], [
        ["Scrivere una negazione", r`negare $\forall x(\psi\to\varphi)$ senza iniziare con $\neg$`, "16/6/26"],
        ["Marcare le forme equivalenti", r`a $\neg((p\lor q)\to p)$, a $p\ \mathrm{XOR}\ q$, oppure «le due equivalenti tra loro»`, "9/7, 28/7, 3/9/26"],
        ["Ordine dei quantificatori", r`$\forall x\exists y$ e $\exists y\forall x$: chi implica chi?`, "3/11/26"]]))
      + g("Le tavole dei connettivi", tab(["$p$", "$q$", r`$p\land q$`, r`$p\lor q$`, r`$p\to q$`, r`$p\leftrightarrow q$`, r`$p\ \mathrm{XOR}\ q$`], [["V", "V", "V", "V", "V", "V", "F"], ["V", "F", "F", "V", "<b>F</b>", "F", "V"], ["F", "V", "F", "V", "V", "F", "V"], ["F", "F", "F", "F", "V", "V", "F"]], "c")
        + tip(r`L'implicazione è falsa in <b>un solo caso</b>: ipotesi vera e tesi falsa. Quasi tutte le domande si risolvono con questa riga.`))
      + g("Equivalenze da sapere", tab(["Questa…", "…equivale a", "Nome"], [
        [r`$p\to q$`, r`$\neg p\lor q$, oppure $\neg q\to\neg p$`, "implicazione, contronominale"],
        [r`$\neg(p\to q)$`, r`$p\land\neg q$`, "negazione dell'implicazione"],
        [r`$\neg(p\land q)$`, r`$\neg p\lor\neg q$`, "De Morgan"],
        [r`$\neg(p\lor q)$`, r`$\neg p\land\neg q$`, "De Morgan"],
        [r`$p\land(p\lor q)$, $p\lor(p\land q)$`, r`$p$`, "assorbimento"],
        [r`$p\land(q\lor r)$`, r`$(p\land q)\lor(p\land r)$`, "distributività (vale anche scambiando $\\land$ e $\\lor$)"],
        [r`$p\ \mathrm{XOR}\ q$`, r`$\neg(p\leftrightarrow q)$, oppure $(p\lor q)\land(\neg p\lor\neg q)$`, "XOR"]]))
      + g("Metodo: marcare le forme equivalenti", passi([
        r`Togli le frecce dalla forma data con $A\to B\equiv\neg A\lor B$ e semplifica.`,
        r`Scrivi in quali delle quattro righe è vera. Spesso è vera (o falsa) in una riga sola: è la più comoda da ricordare.`,
        r`Per ogni opzione prova prima <b>quella riga</b>, poi le altre. Appena un valore non torna, scartala.`,
        r`Un'opzione va marcata solo se torna in tutte e quattro le righe.`])
        + r`<p><b>Esempio (9/7/26).</b> $\neg((p\lor q)\to p)\equiv(p\lor q)\land\neg p\equiv q\land\neg p$: vera solo per $p$ falsa e $q$ vera. L'opzione $q\to p$ in quella riga è falsa, quindi si scarta subito.</p>`)
      + g("Metodo: negare una formula", tab(["Formula", "Negazione"], [
        [r`$\forall x\,\varphi$`, r`$\exists x\,\neg\varphi$`], [r`$\exists x\,\varphi$`, r`$\forall x\,\neg\varphi$`],
        [r`$\varphi\to\psi$`, r`$\varphi\land\neg\psi$`], [r`$\varphi\land\psi$`, r`$\neg\varphi\lor\neg\psi$`], [r`$\varphi\lor\psi$`, r`$\neg\varphi\land\neg\psi$`],
        [r`$\forall x\in A\,(\varphi)$`, r`$\exists x\in A\,(\neg\varphi)$: $x\in A$ resta com'è`],
        [r`$x\le y$ (in $\N$, $\Z$, $\Q$)`, r`$x>y$`]])
        + r`<p>Si procede <b>da fuori verso dentro</b>, un simbolo alla volta:</p><p>$\neg\forall x(\psi\to\varphi)\;\equiv\;\exists x\,\neg(\psi\to\varphi)\;\equiv\;\exists x(\psi\land\neg\varphi)$.</p>`
        + warn(r`La negazione di un'implicazione <b>non</b> è un'altra implicazione: $\exists x(\psi\to\neg\varphi)$ è sbagliata.`))
      + g("Ordine dei quantificatori", r`<p>Pensa a chi sceglie. In $\forall x\exists y\,\varphi(x,y)$ prima ti danno $x$ e poi scegli $y$, che <b>può cambiare con $x$</b>. In $\exists y\forall x\,\varphi(x,y)$ devi scegliere un $y$ solo, buono per tutti gli $x$.</p><p>Quindi $\exists y\forall x\Rightarrow\forall x\exists y$, ma non il contrario. Controesempio da avere pronto: in $\N$, $\varphi(x,y)$: «$y>x$». Per ogni $x$ c'è un $y$ più grande, ma non c'è un $y$ più grande di tutti.</p>`
        + tip(r`Per dire che $\forall x\exists y$ è falsa basta <b>un</b> $x$ per cui nessun $y$ va bene. Per dire che $\exists y\forall x$ è vera basta mostrare <b>quell'</b>$y$.`))
      + g("Vere «a vuoto»", r`<p>Se l'ipotesi è falsa, l'implicazione è vera. Per questo $\forall x\in\varnothing\,(\dots)$ è sempre vera e $\exists x\in\varnothing\,(\dots)$ è sempre falsa. È il trucco di $\forall x\exists y\forall z\,(x\ge y\Rightarrow x+y<z)$: scegliendo $y=x+1$ l'ipotesi è falsa e non resta nulla da controllare.</p>`)
      + errori([r`Negare $p\to q$ con $\neg p\to\neg q$ o con $p\to\neg q$.`, r`Negare $\forall x\in A$ con $\exists x\notin A$: l'insieme non cambia.`, r`Dire che due forme sono equivalenti perché coincidono in una riga: devono coincidere in tutte e quattro.`, r`Pensare che se $\varphi\lor\psi$ è una tautologia lo sia almeno una delle due: $p\lor\neg p$.`])
      + lista([r`La negazione non inizia con $\neg$, se la traccia lo chiede.`, r`Per ogni opzione scartata so dire in quale riga fallisce.`, r`In «tutte e sole» ho guardato tutte le opzioni, anche dopo averne trovate due giuste.`]),

    // ============================================================ INSIEMI
    in: () => g("Che cosa chiedono", r`<p>Tre prove nuove su cinque hanno una domanda di insiemi, sempre a crocette: due espressioni $x$ e $y$ costruite da $a,b,c$ e l'elenco delle relazioni possibili, oppure un elenco di identità da marcare. Gli insiemi delle parti e l'inclusione tornano poi negli esercizi su equivalenze e ordini.</p>`)
      + g("Metodo: le regioni di Venn", `<div class="due">${FIG.box(FIG.venn(), "Tre insiemi dividono il piano in 7 regioni (più l'esterno).")}<div>` + passi([
        r`Disegna i tre cerchi e numera le regioni da 1 a 7 (sempre con lo stesso schema).`,
        r`Per ogni espressione scrivi l'elenco delle sue regioni, partendo dalle parentesi più interne.`,
        r`$x\subseteq y$ vale sempre se e solo se le regioni di $x$ stanno tutte tra quelle di $y$. $x=y$ se gli elenchi coincidono.`,
        r`Se una regione sta in $x$ e non in $y$, il controesempio è già pronto: un solo elemento, messo proprio lì.`]) + `</div></div>`
        + r`<p><b>Esempio (16/6/26).</b> $x=(a\meno b)\cup(b\meno c)$: $a\meno b$ è $\{1,5\}$, $b\meno c$ è $\{2,4\}$, quindi $x=\{1,2,4,5\}$. $y=(a\cup b)\meno c=\{1,2,4\}$. Dunque $y\subseteq x$ sempre, mentre la regione 5 smentisce $x\subseteq y$: $a=c=\{1\}$, $b=\varnothing$.</p>`)
      + g("Le due opzioni trappola", r`<p>Tra le opzioni ci sono spesso $x\subset y$ (inclusione <b>stretta</b>) e $x\ne y$. Non possono valere <b>per ogni scelta</b> di $a,b,c$: con $a=b=c=\varnothing$ tutte le espressioni sono vuote, quindi uguali.</p>`)
      + g("Identità: vere e false", tab(["Identità", "Vale?", "Perché"], [
        [r`$a\meno(b\cup c)=(a\meno b)\cap(a\meno c)$`, "sì", "De Morgan"],
        [r`$a\meno(b\cap c)=(a\meno b)\cup(a\meno c)$`, "sì", "De Morgan"],
        [r`$(a\cap b)\meno c=a\cap(b\meno c)$`, "sì", r`in $a$, in $b$, non in $c$`],
        [r`$a\meno(b\meno c)=(a\meno b)\meno c$`, "no", r`$a=c=\{1\}$, $b=\varnothing$`],
        [r`$a\cap(b\triangle c)=(a\cap b)\triangle(a\cap c)$`, "sì", r`distributività nell'anello $(\pw(S),\triangle,\cap)$`],
        [r`$a\cup(b\triangle c)=(a\cup b)\triangle(a\cup c)$`, "no", r`$a=\{1\}$, $b=c=\varnothing$`],
        [r`$\pw(a\cap b)=\pw(a)\cap\pw(b)$`, "sì", "essere parte di tutti e due"],
        [r`$\pw(a\cup b)=\pw(a)\cup\pw(b)$`, "no", r`$a=\{1\}$, $b=\{2\}$: manca $\{1,2\}$`]]))
      + g("Appartiene o è contenuto?", tab(["Domanda", "Come si controlla"], [
        [r`$x\in A$`, r`$x$, scritto così com'è, è <b>uno degli elementi elencati</b> in $A$?`],
        [r`$x\subseteq A$`, r`<b>ogni elemento di $x$</b> è uno degli elementi elencati in $A$? (Con $x=\varnothing$ è sempre vero.)`],
        [r`$x\in\pw(A)$`, r`vuol dire $x\subseteq A$`],
        [r`$\{x\}\subseteq A$`, r`vuol dire $x\in A$`]])
        + r`<p><b>Esempio.</b> In $A=\{1,\{\varnothing\}\}$: $\{\varnothing\}\in A$ è vero, $\varnothing\in A$ è falso, $\varnothing\subseteq A$ è vero, $\{\varnothing\}\subseteq A$ è falso (vorrebbe dire $\varnothing\in A$).</p>`)
      + g("Dimostrare un'uguaglianza a parole", r`<p>Quando la risposta va giustificata, usa la <b>doppia inclusione</b> o la catena di equivalenze: $t\in x\iff\dots\iff t\in y$, traducendo $\cup$ in «o», $\cap$ in «e», $\meno$ in «e non». Ogni identità tra insiemi è una tautologia tradotta: De Morgan per gli insiemi è De Morgan per i connettivi.</p>`)
      + errori([r`Provare con insiemi «troppo belli» (disgiunti, uno dentro l'altro) e concludere che l'identità vale.`, r`Scrivere $\pw(a\meno b)=\pw(a)\meno\pw(b)$: $\varnothing$ sta a sinistra e non a destra.`, r`Confondere $\varnothing$ con $\{\varnothing\}$: il secondo ha un elemento.`, r`Leggere $a\meno b\meno c$ senza guardare le parentesi: la differenza non è associativa.`])
      + lista([r`Ho gli elenchi delle regioni di $x$ e di $y$.`, r`Per ogni opzione falsa ho un controesempio con insiemi di zero o un elemento.`, r`Non ho marcato $\subset$ né $\ne$.`]),

    // ============================================================ APPLICAZIONI
    fn: () => g("Che cosa chiedono", r`<p>Nella prima parte: formule da classificare («equivale a iniettiva, a non iniettiva, a nessuna delle due»), oppure vero/falso con le cardinalità. Nella seconda parte: un'applicazione concreta (una tabella, o una regola su insiemi) di cui calcolare immagine, antiimmagini, iniettività, suriettività, nucleo e classi. Negli anni compare in più di otto prove su dieci.</p>`)
      + g("È ben definita?", r`<p>Una regola è un'applicazione $f\colon a\to b$ se a <b>ogni</b> $x\in a$ associa <b>un solo</b> elemento, e questo sta <b>in $b$</b>. Tre controlli:</p>` + passi([
        r`il valore esiste per tutti gli $x$ del dominio;`, r`il valore sta davvero nel codominio ($x\in\N\mapsto1-2x\in\N$ non va bene);`,
        r`se gli elementi sono <b>classi</b>, il valore non dipende dal rappresentante: $[a]_m\mapsto[ka]_n$ è ben definita se e solo se $n\mid km$.`]))
      + g("Iniettiva e suriettiva, dette in tutti i modi", tab(["", "Iniettiva", "Suriettiva"], [
        ["Definizione", r`$\forall x,y\in a\,(f(x)=f(y)\Rightarrow x=y)$`, r`$\forall z\in b\,\exists x\in a\,(f(x)=z)$`],
        ["Negazione", r`$\exists x,y\in a\,(x\ne y\land f(x)=f(y))$`, r`$\exists z\in b\,\forall x\in a\,(f(x)\ne z)$`],
        [r`Con $\ant{f}(\{z\})$`, "al più un elemento, per ogni $z$", "almeno un elemento, per ogni $z$"],
        ["Con un'altra applicazione", r`c'è una retrazione: $h\circ f=\id_a$ (se $a\ne\varnothing$)`, r`c'è una sezione: $f\circ g=\id_b$`],
        ["Con il nucleo o l'immagine", "il nucleo è l'uguaglianza", r`$\im{f}(a)=b$`],
        ["Come si nega in pratica", "due elementi diversi con la stessa immagine", "un elemento del codominio mai raggiunto"]]))
      + g("Le formule che non dicono niente", r`<p>Servono a farti sbagliare. Queste valgono per <b>ogni</b> applicazione, quindi non equivalgono a nulla:</p><ul><li>$\forall x,y\,(x=y\Rightarrow f(x)=f(y))$</li><li>$\forall x\in a\,\exists z\in b\,(f(x)=z)$</li><li>$\exists x,y\,(x\ne y\lor f(x)=f(y))$ (basta $x=y$)</li><li>$\ant{f}(b)=a$</li></ul>`
        + tip(r`Trucco: prova la formula con un'applicazione costante (su almeno due elementi) e con l'identità. Se è vera in tutti e due i casi non può essere «iniettiva»; se vale anche con un codominio più grande non può essere «suriettiva».`))
      + g("Immagine e antiimmagine", tab(["", r`$\im{f}$ (immagine)`, r`$\ant{f}$ (antiimmagine)`], [
        ["Che cos'è", r`$\im{f}(x)=\{f(t)\mid t\in x\}$`, r`$\ant{f}(z)=\{t\in a\mid f(t)\in z\}$`],
        ["Unione", "sempre", "sempre"], ["Intersezione", r`solo $\subseteq$ (uguale se $f$ è iniettiva)`, "sempre"], ["Differenza", r`solo $\supseteq$`, "sempre"],
        ["Andata e ritorno", r`$\im{f}(\ant{f}(z))\subseteq z$`, r`$x\subseteq\ant{f}(\im{f}(x))$`]])
        + warn(r`$\ant{f}$ esiste sempre, anche se $f$ non è biettiva: prende un <b>insieme</b> e restituisce un <b>insieme</b>. Non è l'inversa $f^{-1}$.`))
      + g("Tabelle e cicli", r`<p>Con un'applicazione $f\colon A\to A$ data da una tabella, disegna le frecce $x\to f(x)$: si vedono i <b>cicli</b> e le code che ci finiscono dentro.</p><ul><li>Immagine: gli elementi con almeno una freccia in arrivo. $\ant{f}(\{z\})$: da dove arrivano le frecce in $z$.</li><li>Fissati da $f^k$: gli elementi sui cicli la cui lunghezza divide $k$.</li><li>Sottoinsiemi $S$ con $\im{f}(S)=S$: le unioni di cicli. Se i cicli sono $c$, sono $2^c$ (c'è anche $\varnothing$).</li></ul>`)
      + g("Composizione", tab(["Se…", "allora…"], [[r`$g\circ f$ è iniettiva`, r`$f$ è iniettiva ($g$ può non esserlo)`], [r`$g\circ f$ è suriettiva`, r`$g$ è suriettiva ($f$ può non esserlo)`], [r`$f$ e $g$ sono iniettive (suriettive, biettive)`, r`$g\circ f$ lo è`]]))
      + g("Insiemi finiti, nucleo e classi", r`<ul><li>Se $|a|=|b|$ è finito, per $f\colon a\to b$ iniettiva, suriettiva e biettiva sono <b>la stessa cosa</b>.</li><li>Il <b>nucleo</b> di $f$ è $x\,\rho\,y\sse f(x)=f(y)$. La classe di $x$ è $[x]_\rho=\ant{f}(\{f(x)\})$.</li><li>$|a/\rho|=|\im{f}(a)|$: per contare le classi conta i valori assunti.</li></ul>`
        + r`<p><b>Esempio (15/1/26).</b> $f(X)=|X|$ se $0\in X$ e $2|X|+1$ se $0\notin X$. Per una classe si elencano <b>tutti i modi</b> di ottenere quel valore: $f(X)=3$ con $0\in X$ e $|X|=3$, oppure con $0\notin X$ e $|X|=1$.</p>`)
      + errori([r`Dimostrare l'iniettività con un esempio: un esempio serve solo per negarla.`, r`Dire «non è suriettiva» senza indicare l'elemento non raggiunto.`, r`Confondere $\ant{f}(\{z\})$ con $\{z\}$ o scriverla senza graffe.`, r`Con $\ant{f}$ di coppie, rispondere con un elemento invece che con un insieme di coppie.`])
      + lista([r`Ho controllato che sia ben definita, se la traccia lo chiede.`, r`Per «no» ho scritto i due elementi (o l'elemento mancante) in modo esplicito.`, r`Le antiimmagini vuote le ho scritte $\varnothing$, non le ho saltate.`]),

    // ============================================================ EQUIVALENZE
    eq: () => g("Che cosa chiedono", r`<p>In tutte e cinque le prove nuove, e in tre su cinque anche come esercizio intero. Lo schema è quasi sempre lo stesso: <b>è di equivalenza?</b> → descrivi una o due classi → quante classi ci sono → una variante con un parametro.</p>`)
      + g("Passo zero: è un nucleo?", r`<p>Se la relazione si può leggere «$x$ e $y$ hanno <b>lo stesso</b> …», cioè $x\,\rho\,y\sse f(x)=f(y)$ per qualche applicazione $f$, è il <b>nucleo di equivalenza</b> di $f$ e quindi è di equivalenza: nessun altro conto da fare. In più hai già tutto il resto:</p><ul><li>$[x]=\ant{f}(\{f(x)\})$: gli elementi con lo stesso valore;</li><li>numero di classi $=$ numero di valori assunti da $f$.</li></ul>`
        + tab(["Relazione", "Applicazione di cui è il nucleo"], [
          [r`$f(0)=g(0)\land f(1)=g(1)$, tra applicazioni`, r`$f\mapsto(f(0),f(1))$`],
          [r`$|\im{f}(x)|=|\im{f}(y)|$, tra parti`, r`$x\mapsto|\im{f}(x)|$`],
          [r`$x\triangle y\subseteq\N$, tra parti di $\Z$`, r`$x\mapsto x\meno\N$`],
          [r`$a+d=b+c$, tra coppie di naturali`, r`$(a,b)\mapsto a-b$`],
          [r`$a\equiv_mb$`, r`$a\mapsto$ resto di $a$ modulo $m$`]]))
      + g("Altrimenti: le tre proprietà", tab(["Proprietà", "Che cosa si scrive", "Dove cade più spesso"], [
        ["Riflessiva", r`$\forall x\,(x\,\rho\,x)$`, r`condizioni come $f(0)=g(1)$, $x\cup y\subseteq\N$, $x+y\in\N$: prova $x=y$`],
        ["Simmetrica", r`$x\,\rho\,y\Rightarrow y\,\rho\,x$`, r`condizioni con $\le$, $|$, $\subseteq$`],
        ["Transitiva", r`$x\,\rho\,y\land y\,\rho\,z\Rightarrow x\,\rho\,z$`, r`condizioni con «<b>o</b>» e «quasi uguali»: $|a-b|\le1$, $xy$ pari, $f(0)=g(0)\lor f(1)=g(1)$`]])
        + tip(r`Per negare la transitività con «$A$ o $B$»: scegli $x,y$ legati solo da $A$ e $y,z$ legati solo da $B$.`)
        + r`<p><b>Attenzione:</b> non sempre l'«o» rompe tutto. «$6$ divide $a-b$ <b>o</b> $a+b$» è di equivalenza, perché vuol dire $a\equiv_6\pm b$ e i segni si compongono.</p>`)
      + g("Descrivere le classi", passi([
        r`Scrivi $[x]=\{y\mid y\,\rho\,x\}$ e sostituisci la condizione.`, r`Se è una congruenza mascherata, riconoscila: $a\equiv_2b\land a\equiv_7b$ equivale a $a\equiv_{14}b$ (moduli coprimi). «$a+b$ è pari» è $a\equiv_2b$.`,
        r`Se in $\Z$ conta solo il resto modulo $m$, prova i resti $0,1,\dots,m-1$ e raggruppali.`, r`Conta gli elementi: scelte obbligate per scelte libere.`])
        + r`<p><b>Esempio (28/7/26).</b> $a\equiv_6\pm b$: $[8]=[2]_6\cup[4]_6$, $[3]=[3]_6$; le classi sono $4$: $0$; $\pm1$; $\pm2$; $3$.</p>`)
      + g("Partizioni", r`<p>Una <b>partizione</b> di $a$ è un insieme di parti di $a$ (i blocchi) <b>non vuote</b>, <b>a due a due disgiunte</b>, con <b>unione $a$</b>. Relazioni di equivalenza su $a$ e partizioni di $a$ sono la stessa informazione: contare le une è contare le altre.</p>`
        + tab(["Quante partizioni di un insieme con $n$ elementi…", "Formula"], [
          ["in tutto", r`$1,2,5,15,52$ per $n=1,2,3,4,5$`], ["in due blocchi", r`$2^{n-1}-1$`], [r`in $n-1$ blocchi`, r`$\binom n2$`],
          [r`con un blocco di $k>n/2$ elementi`, r`$\binom nk\cdot$ (partizioni dei restanti $n-k$)`]])
        + r`<p>I blocchi sono <b>al più $n$</b>, uno per elemento; blocchi tutti di cardinalità $k$ ci sono solo se $k\mid n$.</p>`)
      + g("Congruenze", r`<p>Una relazione di equivalenza $\rho$ in $(S,*)$ è una <b>congruenza</b> se è compatibile: da $x\,\rho\,x'$ e $y\,\rho\,y'$ segue $(x*y)\,\rho\,(x'*y')$. Allora l'operazione passa al quoziente, $[x]*[y]=[x*y]$, e commutatività, associatività, neutro e inversi si ereditano.</p>`)
      + errori([r`Contare $|\Z/\rho|$ dimenticando la classe dello zero o quella «accoppiata con sé stessa».`, r`Dire che la classe di $\varnothing$ è $\varnothing$: è $\{\varnothing\}$, ha un elemento. Le classi non sono mai vuote.`, r`Provare che non è transitiva con tre elementi uguali o quasi: i tre devono essere davvero in relazione a due a due come serve.`, r`Scrivere «è di equivalenza» senza dire di quale applicazione è il nucleo, o senza le tre proprietà.`])
      + lista([r`Ho cercato l'applicazione di cui è il nucleo prima di fare le tre verifiche.`, r`Le classi sono descritte in modo esplicito, non con «gli elementi in relazione con…».`, r`Ho controllato il totale: (elementi per classe) × (numero di classi), quando le classi sono tutte uguali.`]),

    // ============================================================ ORDINI E RETICOLI
    or: () => g("Che cosa chiedono", r`<p>È <b>l'argomento più frequente in assoluto</b>: c'è in 110 delle 115 prove dal 2012, e il reticolo da solo in 104. L'esercizio ha sempre la stessa scaletta: è d'ordine → minimo, massimo, minimali, massimali → è un reticolo? → diagramma di Hasse di un insieme $L$ di 7–8 elementi → $L$ è un reticolo? distributivo? complementato? booleano?</p>`)
      + g("È una relazione d'ordine?", tab(["Forma", "È un ordine?", "Perché"], [
        [r`$a=b\lor f(a)<f(b)$`, "sempre", r`$<$ è transitiva e non può valere nei due versi`],
        [r`$a=b\lor f(a)$ divisore <b>proprio</b> di $f(b)$`, "sempre", "stesso motivo"],
        [r`$f(a)\le f(b)$, $f(a)\mid f(b)$`, r`solo se $f$ è iniettiva`, r`due elementi con lo stesso valore sono in relazione nei due versi`],
        [r`$a\mid b$ in $\N$`, "sì", r`con $1$ minimo e $0$ massimo`], [r`$a\mid b$ in $\Z$`, "no", r`$1$ e $-1$`],
        [r`tra coppie, $a\le c\land b\ge d$`, "sì", "ordine coordinata per coordinata"]])
        + r`<p>Per la dimostrazione: riflessiva dall'«$a=b$»; <b>antisimmetrica</b> supponendo $a\ne b$ e trovando un assurdo; <b>transitiva</b> trattando a parte il caso in cui due dei tre sono uguali.</p>`)
      + g("Minimo, massimo, minimali, massimali", tab(["", "Vuol dire", "Quanti"], [
        ["Minimo", r`sta sotto a <b>tutti</b>`, "al più uno"], ["Minimale", r`<b>nessun altro</b> gli sta sotto`, "anche nessuno, o infiniti"],
        ["Massimo", r`sta sopra a <b>tutti</b>`, "al più uno"], ["Massimale", r`<b>nessun altro</b> gli sta sopra`, "anche nessuno, o infiniti"]])
        + r`<ul><li>Se c'è il minimo, è l'unico minimale. Se i minimali sono due o più, il minimo non c'è.</li><li>Con «$f(a)$ divisore proprio di $f(b)$»: cerca chi ha $f=1$ (stanno in basso) e chi ha $f=0$ (stanno in alto, perché <b>tutti dividono $0$</b>).</li><li>In un insieme finito non vuoto c'è sempre almeno un minimale e un massimale; un unico minimale è il minimo. In un insieme infinito no.</li></ul>`)
      + g("Il diagramma di Hasse in cinque passi", passi([
        r`Accanto a ogni elemento scrivi il valore che conta ($f(a)$, il quadrato, la somma delle cifre…).`,
        r`Metti i minimali in basso e i massimali in alto; gli elementi con lo stesso valore vanno <b>affiancati</b>, non sono mai confrontabili.`,
        r`Per ogni elemento, dal basso, cerca chi lo <b>copre</b>: i più piccoli tra quelli che gli stanno sopra.`,
        r`Disegna solo le coperture: se $x$ sta sotto $y$ e $y$ sotto $z$, la linea $x$–$z$ non si disegna.`,
        r`Ricontrolla ogni linea: chi sta più in basso è davvero in relazione con chi sta più in alto, e in mezzo non c'è nessuno.`])
        + FIG.hasse([0, 1, 2, 3, -3, 4, 5, 100], (a, b) => a === b || 2 * a * a < b * b, x => String(x).replace("-", "−"), r`16/6/26: $a\,\sigma\,b\sse(a=b\lor2a^2<b^2)$. $3$ e $-3$ hanno lo stesso quadrato: stessa altezza, stessi collegamenti.`)
        + tip(r`Il costruttore di diagrammi negli esercizi e la scheda <a href="#or-hasse">Hasse senza fine</a> controllano proprio questo: linee mancanti, linee di troppo e linee che si ricavano per transitività.`))
      + g("È un reticolo?", `<div class="due">${FIG.box(FIG.farf(), r`La figura che «rompe» il reticolo: $x$ e $y$ hanno due maggioranti minimali, $u$ e $v$.`)}<div><p>$\\inf\\{x,y\\}$ è il massimo dei minoranti comuni, $\\sup\\{x,y\\}$ il minimo dei maggioranti comuni. Un <b>reticolo</b> è un insieme ordinato in cui ogni coppia ha tutti e due.</p>` + passi([
        r`Guarda solo le coppie <b>non confrontabili</b>: per le altre inf e sup sono i due elementi stessi.`,
        r`Per ogni coppia elenca i maggioranti comuni: se tra questi c'è <b>un solo minimale</b> hai il sup; se ce ne sono due, o nessuno, non è un reticolo.`, r`Lo stesso con i minoranti.`]) + `</div></div>`
        + r`<p><b>Per insiemi infiniti</b> l'argomento è quasi sempre questo: prendi due elementi diversi con lo <b>stesso valore</b> $f(x)=f(y)$. Non sono confrontabili, e di solito i loro maggioranti minimali (o i minoranti massimali) sono più di uno, perché anche altri elementi hanno lo stesso valore tra loro: manca il sup (o l'inf). Se poi sono tutti e due minimali, non hanno proprio minoranti comuni. In $\Z$ i candidati naturali sono $1$ e $-1$.</p>`
        + r`<p>Se invece inf e sup si scrivono con una formula (minimo e massimo coordinata per coordinata, MCD e mcm, $\cap$ e $\cup$), hai dimostrato che è un reticolo.</p>`)
      + g("Distributivo? Complementato? Booleano?", `<div class="due">${FIG.box(FIG.m3(), "Reticolo trirettangolo")}${FIG.box(FIG.n5(), "Reticolo pentagonale")}</div>` + tab(["Domanda", "Come si risponde", "Scorciatoie"], [
        ["Distributivo", r`criterio di Birkhoff: nessun <b>sotto&shy;reticolo</b> trirettan&shy;golo o pentagonale`, r`se un elemento ha <b>due comple&shy;menti</b> non è distributivo. Una catena lo è sempre`],
        ["Complementato", r`ogni $x$ ha un $y$ con $x\land y=\min$ e $x\lor y=\max$`, r`un elemento confron&shy;tabile con tutti, diverso da minimo e massimo, <b>non ha comple&shy;mento</b>`],
        ["Booleano", "distributivo e complementato", r`se è finito ha $2^n$ elementi. Con $7$ elementi non può esserlo; con $8$ bisogna controllare`]])
        + warn(r`Cinque punti che <b>sembrano</b> un pentagonale non bastano: inf e sup dei tre elementi centrali, calcolati nel reticolo grande, devono essere proprio i due estremi della figura.`))
      + g("Reticolo e sottoreticolo", r`<p>$T\subseteq L$ è un <b>sottoreticolo</b> se, per ogni coppia di suoi elementi, l'inf e il sup <b>calcolati in $L$</b> stanno in $T$. Può succedere che $T$, ordinato per conto suo, sia un reticolo senza essere un sottoreticolo: in $\pw(\N)$, se $\{1\},\{4\}\in T$ ma $\{1,4\}\notin T$, non lo è. Ogni catena è un sottoreticolo.</p>`)
      + g("Tre reticoli da conoscere", tab(["Reticolo", "inf e sup", "Proprietà"], [
        [r`$(\pw(S),\subseteq)$`, r`$\cap$ e $\cup$`, r`booleano; complemento $S\meno x$; $2^{|S|}$ elementi`],
        [r`divisori di $n$ in $\N$, con $|$`, "MCD e mcm", r`distributivo; $d$ ha complemento se e solo se $\mcd(d,n/d)=1$; booleano se e solo se $n$ è prodotto di primi distinti`],
        [r`$(\N,|)$`, "MCD e mcm", r`minimo $1$, massimo $0$`]]))
      + errori([r`Dire «ha minimo e massimo, quindi è un reticolo».`, r`Dire «non ci sono trirettangoli, quindi è distributivo» senza cercare il pentagonale.`, r`Disegnare anche le linee che si ricavano per transitività.`, r`Mettere $0$ in basso con la divisibilità.`, r`Fermarsi a «non è un reticolo» senza dire <b>quale</b> coppia e <b>che cosa</b> le manca.`])
      + lista([r`Per ogni «no» c'è una coppia (o un elemento) esplicita.`, r`Ho contato le linee del diagramma due volte.`, r`Se ho detto booleano, gli elementi sono una potenza di $2$.`]),

    // ============================================================ OPERAZIONI E ANELLI
    op: () => g("Che cosa chiedono", r`<p>In tutte e cinque le prove nuove, e in tre su cinque come esercizio intero. L'esercizio dà una formula ($a*b=a-\ba6b$ in $\Z_{21}$, $\ba4ab-\ba5(a+b)$ in $\Z_{15}$, un prodotto tra coppie o tra insiemi) e fa sempre le stesse domande nello stesso ordine.</p>`)
      + g("La sequenza", tab(["Domanda", "Che cosa si scrive", "Trucco"], [
        ["Commutativa?", r`$a*b=b*a$ per ogni $a,b$`, r`se no, prova $\ba0$ e $\ba1$ nei due ordini`],
        ["Associativa?", r`sviluppa $(a*b)*c$ e $a*(b*c)$ e fai la <b>differenza</b>`, r`in $\Z_n$ i coefficienti si riducono modulo $n$: $42c=0$ in $\Z_{21}$`],
        ["Neutro a destra?", r`$a*e=a$ <b>per ogni $a$</b>`, r`$e$ deve essere lo stesso per tutti gli $a$`],
        ["Neutro a sinistra?", r`$e*b=b$ <b>per ogni $b$</b>`, r`prova $b=\ba0$ e $b=\ba1$: se danno $e$ diversi, non c'è`],
        ["Che struttura è?", "semigruppo, monoide, gruppo", "vedi sotto"],
        ["Invertibili?", r`risolvi $a*x=e$`, r`in $\Z_n$ è un'equazione congruenziale`],
        ["Cancellabile?", r`$a*x=a*y\Rightarrow x=y$ (a sinistra)`, r`cioè $x\mapsto a*x$ è iniettiva`],
        ["Idempotenti?", r`risolvi $a*a=a$`, ""],
        ["Parte chiusa?", r`$a,b\in T\Rightarrow a*b\in T$`, r`scrivi gli elementi di $T$ con la loro forma: $3h$, $5k-1$…`]]))
      + g("Associatività senza sbagliare", r`<p>Scrivi prima $(a*b)*c$ mettendo $a*b$ <b>tra parentesi</b> al posto del primo operando. Poi $a*(b*c)$. Poi la differenza: se è zero per ogni $a,b,c$ è associativa; se no, scegli valori che la rendono diversa da zero.</p>`
        + tab(["Operazione in $\\Z_n$", "È associativa se e solo se"], [[r`$\alpha a+\beta b$`, r`$\alpha^2=\alpha$ e $\beta^2=\beta$`], [r`$\alpha ab+\beta(a+b)+\gamma$`, r`$\beta^2=\alpha\gamma+\beta$`]])
        + r`<p>Queste condizioni servono per <b>controllare</b> il risultato: nel compito va scritto il conto.</p>`)
      + g("Neutri e struttura", r`<ul><li>Se $l$ è neutro a sinistra e $r$ è neutro a destra, allora $l=l*r=r$. Quindi: con <b>due</b> neutri a destra diversi non ce n'è nessuno a sinistra, e non c'è un neutro.</li><li>Di «invertibile» si parla solo se c'è il neutro.</li></ul>`
        + tab(["Struttura", "Associativa", "Neutro", "Tutti invertibili"], [["Semigruppo", "sì", "", ""], ["Monoide", "sì", "sì", ""], ["Gruppo", "sì", "sì", "sì"]], "c")
        + r`<ul><li>Invertibile $\Rightarrow$ cancellabile. Il viceversa vale se l'insieme è finito.</li><li>L'inverso di $a*b$ è $b^{-1}*a^{-1}$. Gli invertibili formano una parte chiusa.</li><li>In un monoide, se $x^k=e$ allora $x$ è invertibile, con inverso $x^{k-1}$, e $x^n$ dipende solo dal resto di $n$ modulo $k$.</li></ul>`)
      + g("Una parte può comportarsi meglio", r`<p>Su una parte chiusa la formula spesso si semplifica. In $\Z_{10}$ con $a*b=\ba6a+b$: sui pari $\ba6a=a$, quindi $a*b=a+b$ (un gruppo); sui dispari $\ba6a=a+\ba5$, quindi $a*b=a+b+\ba5$ (un gruppo, con neutro $\ba5$). Tutto $\Z_{10}$ invece è solo un semigruppo.</p>` + tip(r`Prima di rispondere sulla parte $T$, riscrivi l'operazione <b>dentro $T$</b>.`))
      + g("Anelli: che cosa controllare", passi([
        r`$(A,+)$ è un gruppo abeliano: neutro, opposti. Se le operazioni sono coordinata per coordinata basta dirlo.`,
        r`Il prodotto è associativo.`, r`Il prodotto è distributivo da tutti e due i lati (uno basta, se è commutativo).`])
        + tab(["Parola", "Vuol dire"], [["Unitario", r`il prodotto ha il neutro $1$`], ["Divisore dello zero", r`$x$ con un $y\ne0$ tale che $xy=0$ (e uno tale che $yx=0$)`], ["Integro", r`vale la legge di annullamento: $xy=0\Rightarrow x=0\lor y=0$`],
          ["Dominio di integrità", r`commutativo, unitario, integro, $0\ne1$`], ["Campo", r`commutativo, e gli elementi diversi da $0$ formano un gruppo`], ["Booleano", r`unitario, con $x^2=x$ per ogni $x$`], ["Sottoanello", "chiuso rispetto a differenza e prodotto"]])
        + r`<p>Un elemento diverso da $0$ è cancellabile se e solo se non è un divisore dello zero. Un dominio di integrità finito è un campo. Un anello booleano è commutativo.</p>`)
      + g(r`Gli anelli $\Z_m$`, tab([r`$m$`, "Campo", "Dominio", "Booleano", "Divisori dello zero non nulli"], [["$2$", "sì", "sì", "<b>sì</b>", "no"], ["primo, diverso da $2$", "sì", "sì", "no", "no"], ["non primo", "no", "no", "no", "sì"]], "c"))
      + errori([r`Cercare il neutro con la formula $e=\dots a\dots$: se dipende da $a$, non è un neutro.`, r`Scrivere $\ba6x=\ba6y\Rightarrow x=y$ in $\Z_{21}$: $\ba6$ non è cancellabile.`, r`Calcolare gli inversi rispetto a $\ba1$ invece che rispetto al neutro di $*$.`, r`Dire «gruppo» senza aver controllato gli invertibili.`])
      + lista([r`Per ogni «no» ho scritto un controesempio con numeri.`, r`Ho verificato il neutro nella formula, da tutti e due i lati.`, r`Ho ridotto modulo $n$ tutti i coefficienti.`]),

    // ============================================================ ARITMETICA
    ar: () => g("Che cosa chiedono", r`<p>C'è in tutte e cinque le prove nuove: elementi invertibili di $\Z_m$, equazioni congruenziali (quante soluzioni, o quale insieme), divisori di un numero scomposto in fattori. In più, le equazioni congruenziali servono negli esercizi sulle operazioni in $\Z_n$.</p>`)
      + g(r`Metodo: risolvere $ax\equiv_mb$`, passi([
        r`<b>Forma.</b> Porta le $x$ a sinistra e i numeri a destra; riduci $a$ e $b$ modulo $m$.`,
        r`<b>MCD.</b> Calcola $d=\mcd(a,m)$. Se $d\nmid b$: nessuna soluzione, fine.`,
        r`<b>Dividi</b> per $d$ i due membri <b>e il modulo</b>: $\frac adx\equiv_{m/d}\frac bd$.`,
        r`<b>Inverso.</b> Ora $\frac ad$ è invertibile modulo $\frac md$: trova l'inverso e moltiplica.`,
        r`<b>Risposta e verifica.</b> $x\in[c]_{m/d}$: sostituisci $c$ nell'equazione di partenza.`])
        + r`<p><b>Esempio (28/7/26).</b> $x+5\equiv_{32}13(x+1)$. Forma: $12x\equiv_{32}-8\equiv_{32}24$. $\mcd(12,32)=4$ divide $24$. Divido: $3x\equiv_86$. L'inverso di $3$ modulo $8$ è $3$: $x\equiv_818\equiv_82$. Risposta $[2]_8$; verifica: $7$ e $13\cdot3=39=7+32$.</p>`
        + tip(r`Allenati con la scheda <a href="#ar-congr">Congruenze senza fine</a>: ogni equazione ha lo svolgimento passo per passo.`))
      + g("Quante soluzioni?", r`<p>Se $d\mid b$ le soluzioni sono <b>una</b> classe modulo $m/d$, cioè <b>$d$ classi</b> modulo $m$. Nella domanda «$\varnothing$, u, m»:</p>`
        + tab(["Situazione", "Risposta"], [[r`$d\nmid b$`, r`$\varnothing$`], [r`$d=1$`, "u: una sola classe modulo $m$"], [r`$d>1$ e $d\mid b$`, "m: più di una classe modulo $m$"]])
        + r`<p>$[2]_8$ si può scrivere anche $[2]_{32}\cup[10]_{32}\cup[18]_{32}\cup[26]_{32}$: è lo stesso insieme.</p>`)
      + g("Euclide e l'inverso", r`<p>Inverso di $15$ modulo $19$:</p><p>$19=1\cdot15+4,\quad15=3\cdot4+3,\quad4=1\cdot3+1$. Risalendo: $1=4-3=4-(15-3\cdot4)=4\cdot4-15=4\cdot(19-15)-15=4\cdot19-5\cdot15$. L'inverso è $-5\equiv_{19}14$.</p>`
        + r`<p><b>A occhio</b>, quando i numeri sono piccoli:</p><ul><li>cerca un multiplo di $a$ che valga $1$, $m+1$, $2m+1$…: $5\cdot17=85=4\cdot21+1$;</li><li>usa il coefficiente negativo se è più piccolo: modulo $41$, $36\equiv-5$;</li><li>se $a=-1$, l'inverso è $-1$.</li></ul>`)
      + g(r`In $\Z_m$: invertibile o divisore dello zero`, r`<p>$[a]_m$ è <b>invertibile</b> se e solo se $\mcd(a,m)=1$; altrimenti è un <b>divisore dello zero</b>. Non c'è una terza possibilità. In $\Z_m$ «cancellabile» e «invertibile» sono la stessa cosa.</p><p>Per numeri grandi scomponi $m$ una volta sola: $2024=2^3\cdot11\cdot23$, e poi guarda se $a$ è divisibile per $2$, $11$ o $23$.</p>`)
      + g("Divisori di un numero scomposto", r`<p>Sia $n=p_1^{e_1}\cdots p_k^{e_k}$. Un divisore si ottiene scegliendo un esponente per ogni primo.</p>` + tab(["Quanti divisori…", "Scelte per ogni esponente", r`Per $n=2^{100}\cdot3\cdot5$`], [
        [r`in $\N$`, r`da $0$ a $e_i$: $e_i+1$`, r`$101\cdot2\cdot2$`], [r`multipli di $q=2\cdot3$`, r`da quello di $q$ a $e_i$`, r`$100\cdot1\cdot2$`],
        ["dispari", r`$2$ con esponente $0$`, r`$1\cdot2\cdot2$`], [r`in $\Z$`, "il doppio (anche gli opposti)", r`$2\cdot101\cdot2\cdot2$`]])
        + r`<p>MCD: il <b>minimo</b> esponente di ogni primo. mcm: il <b>massimo</b>. In $\Z$ si dice «<b>un</b> MCD», «<b>un</b> mcm»: va bene anche con il segno meno.</p>`)
      + g("Proprietà che tornano", r`<ul><li>$a\equiv_mb\Rightarrow a+c\equiv_mb+c$ e $ac\equiv_mbc$. <b>Non</b> si può semplificare $c$, a meno che $\mcd(c,m)=1$.</li><li>Se $k\mid m$, $a\equiv_mb\Rightarrow a\equiv_kb$. Se $m$ e $n$ sono coprimi, $a\equiv_mb\land a\equiv_nb\sse a\equiv_{mn}b$.</li><li>Potenze: riduci prima la base. $101^{44}\equiv_{25}1^{44}=1$.</li><li>Se $a\mid bc$ e $\mcd(a,b)=1$, allora $a\mid c$. Se $p$ è primo e $p\mid bc$, allora $p\mid b$ o $p\mid c$.</li><li>$au+bv=c$ ha soluzioni intere se e solo se $\mcd(a,b)\mid c$.</li></ul>`)
      + errori([r`Dividere i due membri e lasciare il modulo com'era.`, r`Rispondere con un numero invece che con un insieme: la risposta è $[2]_8$, non $2$.`, r`Dire «$a$ non è multiplo di $m$, quindi la soluzione è unica»: $2x\equiv_40$.`, r`Contare i divisori con $e_1\cdot e_2\cdots$ invece che con $(e_1+1)(e_2+1)\cdots$`])
      + lista([r`Ho sostituito la soluzione nell'equazione di partenza.`, r`Il modulo della risposta è $m/d$.`, r`Ho detto perché il coefficiente è invertibile prima di moltiplicare per l'inverso.`]),

    // ============================================================ CONTARE
    ct: () => g("Che cosa chiedono", r`<p>In quattro prove nuove su cinque: parti di un insieme, binomiali, stringhe, numero di applicazioni. Quasi sempre bisogna <b>esprimere, non calcolare</b>: $\binom{12}7\cdot10^7\cdot5^5$ è la risposta completa. Serve anche dentro gli altri esercizi, per la cardinalità di una classe o di un quoziente.</p>`)
      + g("Le due domande da farsi", r`<p><b>Conta l'ordine?</b> <b>Si può ripetere?</b> La risposta sceglie la formula ($k$ scelte in un insieme di $n$ elementi):</p>`
        + tab(["", "Con ripetizione", "Senza ripetizione"], [["L'ordine conta", r`$n^k$: stringhe, applicazioni`, r`$\frac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$: applicazioni iniettive`], ["L'ordine non conta", "(non serve in questo corso)", r`$\binom nk=\frac{n!}{k!(n-k)!}$: parti con $k$ elementi`]]))
      + g("Formule da avere pronte", tab(["Che cosa", "Quanti sono", "Nota"], [
        [r`Parti di $S$, $|S|=n$`, r`$2^n$`, "ogni elemento: dentro o fuori"],
        [r`Parti con $k$ elementi`, r`$\binom nk$`, r`$0$ se $k>n$`],
        [r`Parti di cardinalità pari`, r`$2^{n-1}$`, r`se $n\ge1$; altrettante dispari`],
        [r`Parti che contengono $h$ elementi fissati`, r`$2^{n-h}$`, r`di cardinalità $k$: $\binom{n-h}{k-h}$`],
        [r`Applicazioni $a\to b$`, r`$|b|^{|a|}$`, "base: il codominio"],
        [r`Iniettive $a\to b$`, r`$\frac{|b|!}{(|b|-|a|)!}$`, r`$0$ se $|a|>|b|$`],
        [r`Biettive $a\to a$`, r`$|a|!$`, "permutazioni"],
        [r`Relazioni binarie in $S$`, r`$2^{n^2}$`, r`sono parti di $S\times S$`]]))
      + g("Metodo: prima i posti, poi i valori", passi([
        r`Scegli <b>quali posizioni</b> hanno la proprietà richiesta: di solito è un binomiale.`, r`Riempi quelle posizioni.`, r`Riempi le altre, escludendo quello che romperebbe l'«esattamente».`, r`Moltiplica. Se ci sono casi diversi e disgiunti, somma.`])
        + r`<p><b>Esempio (3/9/26).</b> Stringhe di $12$ caratteri con esattamente sette cifre e cinque altri simboli (scelti tra cinque), in cui il $4$ appare esattamente due volte: posizioni delle cifre $\binom{12}7$; tra queste, quelle del $4$ $\binom72$; le altre cinque cifre diverse da $4$ $9^5$; gli altri simboli $5^5$. In tutto $\binom{12}7\binom72\,9^5\,5^5$.</p>`)
      + g("Almeno, al più, esattamente", tab(["Parola", "Come si conta"], [["esattamente $k$", "scegli i posti e vieta il resto"], ["almeno uno", r`totale $-$ nessuno: $n^k-(n-1)^k$`], ["almeno $k$", r`somma dei casi $k,k+1,\dots$, oppure totale meno i casi piccoli`], ["$a$ e non $b$", "due scelte obbligate, le altre libere"], ["$a$ o $b$", r`$|A\cup B|=|A|+|B|-|A\cap B|$`]]))
      + g("Coefficienti binomiali", r`<ul><li><b>Simmetria</b>: $\binom nk=\binom n{n-k}$.</li><li><b>Formula ricorsiva</b>: $\binom{n+1}{k+1}=\binom nk+\binom n{k+1}$. I due addendi hanno <b>lo stesso numero sopra</b>.</li><li><b>Somma di una riga</b>: $\sum_{k=0}^n\binom nk=2^n$. Quindi la somma di alcuni soltanto è più piccola di $2^n$.</li><li>I valori crescono fino a metà riga e poi decrescono.</li></ul>`
        + r`<p><b>Esempio (3/11/26).</b> $\binom{301}{101}=\binom{300}{100}+\binom{301}{100}$ è falsa: il secondo addendo dovrebbe essere $\binom{300}{101}$.</p>`)
      + g("Cifre e numeri", r`<p>I naturali minori di $10^k$ sono le stringhe di $k$ cifre, zeri iniziali compresi: comodo se si contano le cifre $4$. Se invece il numero deve avere <b>proprio</b> $k$ cifre, la prima ha $9$ scelte. Con cifre tutte diverse: $9\cdot9\cdot8\cdot7\cdots$, perché alla seconda torna disponibile lo $0$.</p>`)
      + errori([r`Dimenticare il binomiale che sceglie le posizioni.`, r`«Almeno una $a$» contato con $k\cdot n^{k-1}$: le stringhe con più $a$ vengono contate più volte.`, r`Scambiare base ed esponente: le applicazioni da $a$ a $b$ sono $|b|^{|a|}$.`, r`Dire che le parti di cardinalità pari sono $2^0+2^2+\cdots$`])
      + lista([r`Ho provato la formula con numeri piccoli (per esempio $n=3$).`, r`Ho deciso se $\varnothing$ va contato.`, r`Ho lasciato la risposta in forma di espressione, se la traccia dice «esprimere».`])
  };
})();
