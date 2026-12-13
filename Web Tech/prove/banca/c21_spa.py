"""Capitolo 21: Single Page Application (applicazioni multi-pagina e single
page, routing lato client e History API, una SPA in JavaScript puro, i
componenti con le Web Components API, la lista di cose da fare come SPA).

Le domande sul comportamento della pagina sono verificate in Chromium.
"""

from generatore import Err, FONTE_FAC2, aperta, chiusa, uscita_browser, uscita_js

CAP = 21
R = "cap. 21, «%s»"

DOMANDE = []
d = DOMANDE.append

# ----------------------------------------------------------------------
# Multi-pagina e single page
d(chiusa("c21-mpa", CAP, "multi-pagina e single page",
         "In un'applicazione web tradizionale (multi-pagina), che cosa succede quando l'utente "
         "fa clic su un collegamento verso un'altra pagina dell'applicazione?",
         "Il browser invia una nuova richiesta al server e disegna la pagina restituita: la "
         "pagina viene ricaricata per intero.",
         ["Il JavaScript della pagina aggiorna solo la parte che cambia, senza richieste.",
          "Il browser riusa la pagina in cache e chiede al server solo i dati in JSON.",
          "Il server invia al browser soltanto le differenze rispetto alla pagina corrente.",
          "Il browser cambia la URL ma mostra la stessa pagina finché l'utente non la "
          "ricarica."],
         spiegazione="Nell'approccio multi-pagina ogni cambio di pagina è una nuova richiesta: "
                     "il server genera la pagina (anche dinamicamente) e il browser la disegna "
                     "da capo. Una volta arrivata al browser, la pagina è statica.",
         rif=R % "Applicazioni multi-pagina"))

d(chiusa("c21-spa", CAP, "multi-pagina e single page",
         "Quali delle seguenti affermazioni su una **Single Page Application** sono vere?",
         ["L'applicazione viene caricata con la richiesta iniziale, e da quel momento la pagina "
          "non viene più ricaricata.",
          "La generazione delle viste si sposta dal server al client: da *thin client* a "
          "*thick client*.",
          "I dati che servono a una vista vengono chiesti a un backend, per esempio una API "
          "REST."],
         ["A ogni cambio di vista il server invia la nuova pagina HTML completa.",
          "Il primo caricamento è più rapido di quello di un'applicazione multi-pagina.",
          "Non richiede JavaScript lato client: bastano HTML e CSS.",
          "Il server non partecipa più: tutti i dati stanno già nel documento iniziale."],
         multi=True,
         spiegazione="Una SPA reagisce all'input dell'utente aggiornando il contenuto della pagina "
                     "corrente invece di caricarne una nuova. Il primo caricamento è **più "
                     "lento** (si scarica l'intera applicazione), quelli successivi molto più "
                     "rapidi; i dati arrivano dal backend (tipicamente JSON), e il JavaScript lato "
                     "client costruisce la vista.",
         rif=R % "Single Page Application"))

d(chiusa("c21-vantaggi", CAP, "multi-pagina e single page",
         "Quali dei seguenti sono **vantaggi** di una SPA rispetto a un'applicazione "
         "multi-pagina?",
         ["Un'esperienza più dinamica, simile a quella di un'applicazione desktop.",
          "Dopo il primo caricamento, il passaggio da una vista all'altra è molto più rapido.",
          "Meno carico sul server e meno banda: si trasferiscono solo i dati necessari."],
         ["Un primo caricamento più leggero, perché si scarica solo la prima vista.",
          "Codice lato client più semplice, perché il lavoro lo fa il server.",
          "Nessun bisogno di un backend.",
          "Un routing gestito interamente dal server web."],
         multi=True,
         spiegazione="Il prezzo di una SPA è il primo caricamento (tutta l'applicazione) e un "
                     "client molto più complesso; in cambio la navigazione è fluida e il server "
                     "invia solo dati, non interi documenti HTML.",
         rif=R % "Perché una SPA"))

# ----------------------------------------------------------------------
# Routing lato client
d(chiusa("c21-routing", CAP, "routing lato client",
         "Che cosa comporta il **routing lato client** di una SPA?",
         ["Aggiornare la URL nella barra degli indirizzi.",
          "Disegnare la vista che corrisponde alla URL.",
          "Usare la History API, perché i pulsanti «indietro» e «avanti» funzionino."],
         ["Chiedere al server la pagina HTML di ogni vista.",
          "Ricaricare la pagina a ogni cambio di vista, per aggiornare la URL.",
          "Riscrivere il file `index.html` sul server a ogni navigazione.",
          "Disattivare i pulsanti «indietro» e «avanti» del browser."],
         multi=True,
         spiegazione="Nelle SPA le «pagine» si chiamano viste, e navigazione e aggiornamento "
                     "delle viste avvengono interamente nel browser: un **router** associa le URL "
                     "alle viste, un meccanismo le disegna, e la History API tiene la cronologia "
                     "coerente con ciò che l'utente vede.",
         rif=R % "Routing lato client"))

d(uscita_browser("c21-pushstate", CAP, "routing lato client", """
<script>
  window.addEventListener("popstate", () => console.log("popstate"));
  history.pushState({}, "", "?vista=about");
  console.log(location.search);
</script>""",
                 ["?vista=about"],
                 [["popstate", "?vista=about"], ["?vista=about", "popstate"], [""],
                  Err("SecurityError")],
                 spiegazione="`pushState` aggiunge una voce alla cronologia e cambia la URL "
                             "(qui solo la query string) **senza** ricaricare la pagina e "
                             "**senza** generare `popstate`. L'evento `popstate` scatta quando "
                             "l'utente si sposta nella cronologia, per esempio con il pulsante "
                             "«indietro»: per questo il router della SPA viene chiamato a mano "
                             "dopo `pushState`, e registrato su `popstate` solo per la "
                             "navigazione all'indietro.",
                 rif=R % "Sincronizzarsi con la cronologia", trabocchetto=True))

d(chiusa("c21-replace", CAP, "routing lato client",
         "Il router della SPA, se non trova una rotta per `location.pathname`, esegue "
         "`history.replaceState(\"\", \"\", \"/\")` e poi si richiama. Perché `replaceState` e "
         "non `pushState`?",
         "Perché il percorso sbagliato non resti nella cronologia: `replaceState` sostituisce "
         "la voce corrente invece di aggiungerne una.",
         ["Perché `replaceState` ricarica la pagina dal server, `pushState` no.",
          "Perché `pushState` non accetta il percorso `/`.",
          "Perché `replaceState` genera un evento `popstate`, che fa ripartire il router.",
          "Non c'è differenza: le due funzioni sono sinonimi."],
         spiegazione="Con `pushState` la cronologia conterrebbe la URL inesistente, e il "
                     "pulsante «indietro» riporterebbe l'utente lì (per essere subito rimandato "
                     "a `/`). `replaceState` modifica la voce corrente; nessuna delle due "
                     "ricarica la pagina o genera `popstate`.",
         rif=R % "Il router"))

d(chiusa("c21-delegazione", CAP, "una SPA da zero",
         "Nella SPA del capitolo i clic sui collegamenti di navigazione sono gestiti da un solo "
         "gestore registrato su `window`, che controlla `e.target.matches(\"[data-link]\")`. "
         "Perché funziona anche per i collegamenti creati dinamicamente in seguito?",
         "Per la propagazione degli eventi (*bubbling*): il clic sul collegamento risale fino a "
         "`window`, dove il gestore lo riconosce grazie all'attributo `data-link`.",
         ["Perché `addEventListener` su `window` si applica automaticamente a ogni elemento "
          "creato dopo.",
          "Perché i collegamenti con `data-link` copiano i gestori di `window` quando vengono "
          "creati.",
          "Perché `matches` registra un nuovo gestore su ogni collegamento trovato.",
          "Non funziona: i collegamenti creati dopo vanno registrati uno per uno."],
         spiegazione="È la delegazione degli eventi: invece di un gestore per collegamento ne "
                     "basta uno su un antenato comune. L'evento parte dall'elemento cliccato e "
                     "risale l'albero; `e.target` indica da dove è partito, e `matches` controlla "
                     "che sia un collegamento interno della SPA.",
         rif=R % "I collegamenti di navigazione"))

d(chiusa("c21-preventdefault", CAP, "una SPA da zero",
         "Nel gestore dei clic della SPA si dimentica `e.preventDefault()`, lasciando "
         "`history.pushState(\"\", \"\", e.target.href)` e `router()`. Che cosa succede "
         "facendo clic sul collegamento «About»?",
         "Il browser segue comunque il collegamento: chiede `/about` al server e ricarica tutta "
         "la pagina, come in un'applicazione multi-pagina.",
         ["Nulla di diverso: `pushState` impedisce già la navigazione.",
          "La URL non cambia, ma la vista sì.",
          "Il clic viene ignorato e la vista resta quella di prima.",
          "Il router va in errore, perché `location.pathname` non è aggiornato."],
         spiegazione="Il gestore viene eseguito (la URL cambia e il router disegna la vista), ma "
                     "subito dopo il browser compie l'azione predefinita del clic su un "
                     "`<a href>`: una nuova richiesta e il ricaricamento completo. È proprio "
                     "`preventDefault` a impedirlo.",
         rif=R % "I collegamenti di navigazione", trabocchetto=True))

d(chiusa("c21-ricarica", CAP, "una SPA da zero",
         "Una SPA con il routing lato client è servita da un server statico che conosce solo "
         "`index.html` e i file di script e stile. L'utente si trova su `/about` e ricarica la "
         "pagina. Che cosa succede?",
         "Il browser chiede `/about` al server, che risponde con un errore 404 se non è "
         "configurato per restituire `index.html` per qualunque percorso.",
         ["Il router della SPA intercetta il ricaricamento e ridisegna la vista *About* senza "
          "contattare il server.",
          "Il browser torna automaticamente a `/`.",
          "La History API conserva la vista in memoria e la mostra di nuovo.",
          "Il server inoltra la richiesta al router lato client."],
         spiegazione="Un ricaricamento è una richiesta HTTP vera: per il server `/about` è un "
                     "percorso come un altro. Per questo il server di una SPA va configurato "
                     "perché risponda con `index.html` a ogni percorso; poi, al caricamento, il "
                     "router lato client legge `location.pathname` e disegna la vista giusta.",
         rif=R % "Sincronizzarsi con la cronologia", trabocchetto=True))

# ----------------------------------------------------------------------
# Componenti
d(chiusa("c21-componenti", CAP, "componenti",
         "Quali caratteristiche dovrebbero avere i **componenti** di un'interfaccia?",
         ["Modularità: sono autocontenuti e incapsulano una funzionalità specifica.",
          "Incapsulamento: contengono la propria logica, il proprio stato, il proprio layout e "
          "i propri stili.",
          "Riusabilità: si possono usare in parti diverse dell'applicazione."],
         ["Dipendenza dalla vista: ogni componente conosce le viste che lo usano.",
          "Unicità: ogni componente compare al massimo una volta nella pagina.",
          "Stato globale: i componenti condividono le stesse variabili.",
          "Accesso diretto al server: ogni componente ha il proprio backend."],
         multi=True,
         spiegazione="Scomporre l'interfaccia in componenti rende gestibili le viste complesse: "
                     "ogni componente è l'unico responsabile del proprio disegno e del proprio "
                     "stato, e chi lo usa non deve occuparsi dei dettagli.",
         rif=R % "I componenti"))

d(uscita_browser("c21-nome-componente", CAP, "componenti", """
<script>
  class Counter extends HTMLElement {}
  try {
    customElements.define("counter", Counter);
    console.log("registrato");
  } catch (e) {
    console.log(e.name);
  }
</script>""",
                 ["SyntaxError"],
                 [["registrato"], ["TypeError"], ["NotSupportedError"], ["counter"]],
                 spiegazione="Il nome di un elemento personalizzato deve contenere un **trattino** "
                             "(come `click-counter`): così non si confonde mai con un elemento "
                             "HTML presente o futuro. `define` con un nome non valido solleva una "
                             "`DOMException` di nome `SyntaxError`.",
                 rif=R % "I componenti", trabocchetto=True))

d(uscita_browser("c21-costruttore", CAP, "componenti", """
<x-saluto></x-saluto>
<script>
  class Saluto extends HTMLElement {
    constructor() { super(); console.log("costruttore"); }
  }
  console.log("prima");
  customElements.define("x-saluto", Saluto);
  console.log("dopo");
  document.createElement("x-saluto");
</script>""",
                 ["prima", "costruttore", "dopo", "costruttore"],
                 [["prima", "dopo", "costruttore"], ["costruttore", "prima", "dopo", "costruttore"],
                  ["prima", "dopo"], ["prima", "costruttore", "dopo"]],
                 spiegazione="Quando viene incontrato, `<x-saluto>` non è ancora definito: resta un "
                             "elemento generico. `customElements.define` lo **aggiorna** "
                             "(*upgrade*) subito, eseguendo il costruttore, prima di restituire. "
                             "Ogni elemento creato dopo la definizione, anche con "
                             "`createElement`, esegue il costruttore al momento della creazione.",
                 rif=R % "I componenti"))

d(uscita_browser("c21-contatore", CAP, "componenti", """
<click-counter id="a"></click-counter>
<click-counter id="b"></click-counter>
<script>
  let count = 0;
  class Counter extends HTMLElement {
    constructor() {
      super();
      this.innerHTML = `<button>Clicks : ${count}</button>`;
      let btn = this.querySelector("button");
      btn.onclick = () => { btn.innerHTML = "Clicks : " + ++count; };
    }
  }
  customElements.define("click-counter", Counter);
  document.querySelector("#a button").click();
  document.querySelector("#b button").click();
  console.log(document.querySelector("#a button").innerHTML);
  console.log(document.querySelector("#b button").innerHTML);
</script>""",
                 ["Clicks : 1", "Clicks : 2"],
                 [["Clicks : 1", "Clicks : 1"], ["Clicks : 0", "Clicks : 1"],
                  ["Clicks : 2", "Clicks : 2"], ["Clicks : 1", "Clicks : 0"]],
                 spiegazione="`count` è dichiarata **fuori** dalla classe: è una sola variabile, "
                             "condivisa da tutti i contatori. Il clic sul primo la porta a 1, "
                             "quello sul secondo a 2, e ogni pulsante mostra il valore raggiunto al "
                             "momento del proprio clic. Per un conteggio per elemento serve un "
                             "campo della classe (`count = 0;` e `++this.count`).",
                 rif=R % "I componenti", trabocchetto=True))

# ----------------------------------------------------------------------
# La lista di cose da fare come SPA
d(uscita_browser("c21-input-vuoto", CAP, "la lista come SPA", """
<input id="todo-input" placeholder="Scrivi qui"></input>
<script>
  console.log(document.getElementById("todo-input").outerHTML);
</script>""",
                 ['<input id="todo-input" placeholder="Scrivi qui">'],
                 [['<input id="todo-input" placeholder="Scrivi qui"></input>'],
                  ['<input id="todo-input" placeholder="Scrivi qui"/>'],
                  Err("SyntaxError")],
                 spiegazione="`<input>` è un elemento **vuoto**: non ha contenuto né tag di "
                             "chiusura. Il parser HTML ignora il `</input>` che compare nelle "
                             "slide, e nel DOM resta un solo elemento, serializzato senza "
                             "chiusura.",
                 rif=R % "Il costruttore", trabocchetto=True))

d(uscita_js("c21-promise", CAP, "la lista come SPA", """
class TodoList {
  list = [];
  constructor() {
    this.list = this.fetchTodoItems().then((res) => {
      console.log("arrivati", res.length);
    });
    console.log(Array.isArray(this.list));
  }
  async fetchTodoItems() { return ["Learn Angular", "Learn Sass"]; }
}
new TodoList();""",
            ["false", "arrivati 2"],
            [["true", "arrivati 2"], ["arrivati 2", "false"], ["arrivati 2", "true"],
             ["false"]],
            spiegazione="Come nel costruttore delle slide, `this.list` riceve il valore di "
                        "`then(...)`, cioè una **Promise**, non l'array: `Array.isArray` dà "
                        "`false`. La callback di `then` viene eseguita dopo, quando la Promise è "
                        "risolta (anche se `fetchTodoItems` risponde subito). Per conservare la "
                        "lista bisogna assegnarla dentro la callback: `this.list = res`.",
            rif=R % "Il costruttore", trabocchetto=True))

d(uscita_browser("c21-textcontent", CAP, "la lista come SPA", """
<ul id="a"></ul>
<ul id="b"></ul>
<script>
  const voce = "<img src='' onerror='console.log(2 * 21)'>";
  document.getElementById("b").textContent = voce;
  console.log(document.getElementById("b").children.length);
  document.getElementById("a").innerHTML = voce;
  console.log(document.getElementById("a").children.length);
</script>""",
                 ["0", "1", "42"],
                 [["1", "1", "42"], ["0", "1"], ["0", "0"], ["1", "0", "42"], ["0", "1", "42", "42"]],
                 spiegazione="`textContent` inserisce **testo**: il markup compare così com'è e "
                             "non nasce nessun elemento. `innerHTML` lo interpreta come HTML: "
                             "nasce un `<img>` con una sorgente non valida, il caricamento fallisce "
                             "e il gestore `onerror` esegue codice (dopo lo script). È il motivo "
                             "per cui la lista di cose da fare usa `textContent` per il testo degli "
                             "elementi: è una difesa contro il Cross-site Scripting.",
                 rif=R % "I metodi", trabocchetto=True))

d(chiusa("c21-xhr", CAP, "la lista come SPA",
         "Nell'esempio con `XMLHttpRequest`, la callback di `onreadystatechange` controlla "
         "`this.readyState == 4 && this.status == 200`. Che cosa indica `readyState` uguale a "
         "4?",
         "Che la richiesta è conclusa: la risposta è arrivata per intero (o la richiesta è "
         "fallita).",
         ["Che la richiesta è stata appena aperta con `open()`.",
          "Che sono arrivate solo le intestazioni della risposta.",
          "Che la risposta ha un codice di stato della classe 4xx.",
          "Che il server ha accettato la connessione TCP."],
         spiegazione="`XMLHttpRequest` (alla base di AJAX) passa per gli stati da 0 a 4: 4 "
                     "(`DONE`) significa operazione completata. Lo stato HTTP si controlla a "
                     "parte, con `status`. Oggi si usa `fetch`, ma `XMLHttpRequest` si incontra "
                     "ancora in alcuni pacchetti.",
         rif=R % "Perché una SPA"))

d(chiusa("c21-limiti", CAP, "la lista come SPA",
         "Quali difficoltà sono emerse realizzando a mano, in JavaScript puro, la lista di cose "
         "da fare come SPA?",
         ["Tenere stato e interfaccia sempre allineati.",
          "Molto codice ripetitivo per manipolare il DOM con l'API `document`.",
          "Un router elementare, senza rotte parametriche né reindirizzamenti.",
          "Un rendering poco efficiente: l'intera lista viene ridisegnata a ogni modifica."],
         ["L'impossibilità di usare `fetch` senza un framework.",
          "Le Web Components non funzionano nei browser moderni.",
          "La History API è disponibile solo nei framework."],
         multi=True,
         spiegazione="Sono le difficoltà che i framework di front-end (Angular, React, Vue.js, "
                     "Svelte…) risolvono con soluzioni già pronte, insieme agli strumenti per "
                     "generare codice e automatizzare build e rilascio.",
         rif=R % "I limiti del fare tutto a mano"))

# ----------------------------------------------------------------------
# Domande aperte
d(aperta("c21-a-routing", CAP, "routing lato client",
         "Che cos'è il **routing lato client** di una Single Page Application? Si descriva come "
         "lo si realizza in JavaScript puro (rotte, router, collegamenti, cronologia) e perché "
         "il server deve collaborare.",
         ["Le viste cambiano senza ricaricare la pagina: si aggiorna la URL, si disegna la vista "
          "giusta, la cronologia resta coerente.",
          "Rotte: un oggetto che associa ogni percorso a titolo e funzione di rendering; il "
          "router legge `location.pathname` e disegna la vista (con `replaceState` verso `/` se "
          "la rotta non esiste).",
          "Collegamenti: un gestore su `window` (delegazione) con `preventDefault`, "
          "`history.pushState` e la chiamata al router.",
          "`popstate` (indietro/avanti) e `DOMContentLoaded` (caricamento completo) richiamano "
          "il router.",
          "Al ricaricamento su `/about` il browser chiede quel percorso al server, che deve "
          "rispondere con `index.html`."],
         rif=R % "Una SPA da zero"))

d(aperta("c21-a-componenti", CAP, "componenti",
         "Perché le SPA si costruiscono a **componenti** e quali caratteristiche deve avere un "
         "componente? Si mostri come definirne uno con le Web Components API e come usarlo in "
         "una vista.",
         ["Le viste monolitiche diventano presto ingestibili: si scompone l'interfaccia in parti "
          "riusabili.",
          "Modularità, incapsulamento (logica, stato, layout, stili), riusabilità.",
          "Una classe che estende `HTMLElement`, con il costruttore che chiama `super()` e "
          "disegna il contenuto; registrazione con `customElements.define(\"click-counter\", "
          "Counter)` (nome con il trattino).",
          "Nella vista si importa il modulo e si scrive `<click-counter></click-counter>` come un "
          "tag qualunque.",
          "Lo stato va nei campi della classe: una variabile esterna è condivisa da tutti gli "
          "elementi."],
         rif=R % "I componenti"))

d(aperta("c21-a-todolist", CAP, "la lista come SPA",
         "Nel componente `TodoList` delle slide il costruttore contiene "
         "`this.list = this.fetchTodoItems().then((res) => { this.updateTodoList(res); });`. "
         "Che cosa contiene `this.list`? Come andrebbe scritto, e perché il costruttore non "
         "può semplicemente aspettare i dati con `await`?",
         ["`this.list` contiene la Promise restituita da `then`, non l'array degli elementi.",
          "Corretto: `this.fetchTodoItems().then((res) => { this.list = res; "
          "this.updateTodoList(res); });`.",
          "Un costruttore non può essere `async`: il componente viene creato subito, con la "
          "lista vuota, e la callback la riempie quando arrivano i dati.",
          "`updateTodoList` dovrebbe usare `textContent` per il testo degli elementi (difesa "
          "contro l'XSS)."],
         rif=R % "Il costruttore"))

# ----------------------------------------------------------------------
# Dal facsimile della seconda prova intercorso
d(chiusa("c21-prova-spa", CAP, "multi-pagina e single page",
         "Quale delle seguenti affermazioni su una Single Page Application è vera?",
         "Carica una singola pagina e ne aggiorna il contenuto",
         ["Funziona solo su dispositivi mobili",
          "Carica nuove pagine web ogni volta che l'utente naviga",
          "Semplifica il supporto per browser meno recenti"],
         fisse=True,
         spiegazione="Una SPA viene caricata con la richiesta iniziale e poi reagisce all'input "
                     "dell'utente **aggiornando il contenuto della pagina corrente**, senza "
                     "ricaricarla. Caricare una pagina nuova a ogni navigazione è il "
                     "comportamento delle applicazioni multi-pagina. Una SPA funziona su "
                     "qualunque dispositivo dotato di browser; e poiché le viste sono costruite "
                     "dal JavaScript lato client, i browser datati sono un problema in più, non "
                     "uno in meno.",
         rif=R % "Single Page Application", fonte=FONTE_FAC2))
