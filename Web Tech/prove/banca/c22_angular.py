"""Capitolo 22: Angular (CLI, componenti, template, eventi, controllo di
flusso, input() e output(), property binding, Router).

Gli errori e gli avvisi di compilazione citati nelle domande (NG8001,
NG5002, NG8109, TS2774) sono stati riprodotti con Angular CLI 21.2: la
verifica automatica della banca non compila progetti Angular.
"""

from generatore import FONTE_FAC2, L, aperta, chiusa, famiglia

CAP = 22
R = "cap. 22, «%s»"

DOMANDE = []
d = DOMANDE.append

# ----------------------------------------------------------------------
# Angular e la CLI
d(chiusa("c22-caratteristiche", CAP, "Angular e la CLI",
         "Quali delle seguenti sono caratteristiche di Angular?",
         ["È un framework completo e *opinionated*: include iniezione delle dipendenze, "
          "routing e altro.",
          "Impone l'uso di TypeScript.",
          "Offre strumenti dedicati per migrare alle versioni più recenti."],
         ["È una libreria per la sola vista, da completare scegliendo altre librerie per "
          "routing e iniezione delle dipendenze.",
          "È sviluppato da Meta.",
          "Si scrive in JavaScript puro, senza alcuna fase di compilazione.",
          "Non ha una riga di comando: i progetti si creano a mano."],
         multi=True,
         spiegazione="Angular, di Google, è «tutto incluso»: questo riduce le scelte da fare e "
                     "rende coerenti i progetti. Impone TypeScript e offre la CLI (`ng`) per "
                     "creare progetti, generare codice e aggiornare le versioni.",
         rif=R % "Che cos'è Angular"))

d(chiusa("c22-generate", CAP, "Angular e la CLI",
         "In un progetto **nuovo** creato con Angular CLI 21, quali file produce "
         "`ng generate component counter`?",
         "`counter.ts`, `counter.html`, `counter.scss` e `counter.spec.ts`, in una cartella "
         "`counter`, con la classe `Counter`.",
         ["`counter.component.ts`, `counter.component.html`, `counter.component.scss` e "
          "`counter.component.spec.ts`, con la classe `CounterComponent`.",
          "Un unico file `counter.ts`, con template e stili in linea.",
          "`counter.module.ts` e `counter.component.ts`.",
          "Nessun file: il comando aggiunge il componente a `app.ts`."],
         spiegazione="Dalla versione 20 la CLI non aggiunge più il suffisso `.component`: il file "
                     "si chiama `counter.ts` e la classe `Counter`. I nomi delle slide "
                     "(`CounterComponent` in `counter.component.ts`) sono quelli della "
                     "convenzione precedente, che si ottiene con l'opzione `--type=component`. "
                     "Il file `.spec.ts` contiene i test.",
         rif=R % "Comporre componenti", trabocchetto=True))

d(chiusa("c22-serve", CAP, "Angular e la CLI",
         "Che cosa fa `ng serve`?",
         "Compila l'applicazione e la serve su `localhost:4200`, ricompilando e aggiornando il "
         "browser a ogni modifica dei sorgenti.",
         ["Pubblica l'applicazione su un server di produzione.",
          "Crea un nuovo progetto nella cartella corrente.",
          "Esegue i test dell'applicazione.",
          "Avvia il backend REST dell'applicazione sulla porta 3000."],
         spiegazione="`ng serve` è il server di sviluppo, in modalità di osservazione (*watch*). "
                     "`ng new` crea un progetto, `ng test` esegue i test, `ng build` prepara i "
                     "file da pubblicare.",
         rif=R % "Avviare il progetto"))

# ----------------------------------------------------------------------
# Componenti e template
d(chiusa("c22-selector", CAP, "componenti",
         "A che cosa serve la proprietà `selector` nei metadati passati a `@Component`?",
         "Dice ad Angular dove disegnare il componente: ne crea un'istanza per ogni elemento "
         "HTML che corrisponde al selettore, per esempio `<app-root>`.",
         ["È il selettore CSS a cui si applicano gli stili del componente.",
          "È il nome del file che contiene il template.",
          "Identifica il componente nelle rotte del Router.",
          "È il nome della classe TypeScript da importare."],
         spiegazione="Un componente è una classe TypeScript con un decoratore `@Component`. Nei "
                     "metadati `selector` indica il tag che lo rappresenta, `template` o "
                     "`templateUrl` il layout, `styles` o `styleUrl` gli stili.",
         rif=R % "Anatomia di un componente"))

d(chiusa("c22-interpolazione", CAP, "componenti",
         "Il componente ha la proprietà `name = 'Web Technologies'` e il template "
         "`<h1>Hello {{name.toUpperCase()}}!</h1>`. Che cosa mostra la pagina?",
         "`Hello WEB TECHNOLOGIES!`",
         ["`Hello {{name.toUpperCase()}}!`",
          "`Hello Web Technologies!`",
          "`Hello name.toUpperCase()!`",
          "Niente: nei template non si possono chiamare metodi."],
         spiegazione="Le espressioni fra `{{ }}` vengono valutate e il risultato, convertito in "
                     "stringa, viene inserito nel template; Angular lo ricalcola quando lo stato "
                     "cambia.",
         rif=R % "Lo stato e l'interpolazione"))

d(chiusa("c22-template-url", CAP, "componenti",
         "Nei metadati di un componente si scrive `template: './login.component.html'`, e il "
         "file esiste. Che cosa mostra il componente?",
         "Il testo «./login.component.html».",
         ["Il contenuto del file `login.component.html`.",
          "Niente: la compilazione si ferma con un errore.",
          "Il contenuto del file, ma senza i suoi stili.",
          "Una pagina vuota."],
         spiegazione="`template` contiene **il template stesso**: una stringa senza tag è un "
                     "template fatto solo di testo. Per un template in un file a parte serve "
                     "`templateUrl`, con il percorso relativo alla classe.",
         rif=R % "Anatomia di un componente", trabocchetto=True))

d(chiusa("c22-imports", CAP, "componenti",
         "Il template di `AppComponent` contiene `<app-counter />`, ma `CounterComponent` non "
         "compare nell'elenco `imports` dei metadati. Che cosa succede con Angular 21?",
         "La compilazione si ferma con l'errore NG8001: `'app-counter' is not a known "
         "element`.",
         ["Funziona lo stesso: Angular trova da solo tutti i componenti del progetto.",
          "Il contatore compare, ma senza stili.",
          "La pagina mostra il tag `<app-counter>` come testo.",
          "Il contatore compare solo dopo aver ricaricato la pagina."],
         spiegazione="I componenti *standalone* (predefiniti dalla versione 19) dichiarano "
                     "nell'elenco `imports` i componenti, le direttive e le *pipe* che usano nel "
                     "template, oltre a importarli in cima al file. Un elemento sconosciuto è un "
                     "errore di compilazione.",
         rif=R % "Comporre componenti"))

d(chiusa("c22-eventi", CAP, "eventi e controllo di flusso",
         "Come si lega il clic di un pulsante al metodo `increment()` del componente, nel "
         "template?",
         "`<button (click)=\"increment()\">Click me</button>`",
         ["`<button [click]=\"increment()\">Click me</button>`",
          "`<button onclick=\"increment()\">Click me</button>`",
          "`<button (onclick)=\"increment()\">Click me</button>`",
          "`<button {click}=\"increment()\">Click me</button>`"],
         spiegazione="Gli eventi si legano con le **parentesi tonde** e il nome dell'evento senza "
                     "`on` (lo stesso di `addEventListener`). Le parentesi quadre servono per il "
                     "property binding; l'attributo HTML `onclick` cercherebbe una funzione "
                     "globale, non un metodo del componente.",
         rif=R % "Gestione degli eventi"))

d(chiusa("c22-if", CAP, "eventi e controllo di flusso",
         "Il componente ha `counter: number = 0`. Che cosa mostra il template seguente?",
         "The button was clicked 0 times.",
         ["The button was clicked 0 time.",
          "The button was clicked 0 time times.",
          "The button was clicked {{counter}} times.",
          "Niente: `@if` si può usare solo su elementi HTML interi."],
         codice=L("html", """
<p>
  The button was clicked {{counter}}
  @if (counter === 1) { time } @else { times }.
</p>"""),
         spiegazione="`@if`/`@else` disegnano condizionalmente una parte di template, anche solo "
                     "del testo: con `counter` a 0 la condizione è falsa e compare `times`. "
                     "Prima di Angular 17 si usava la direttiva `ngIf`.",
         rif=R % "Controllo di flusso nei template"))

d(chiusa("c22-for", CAP, "eventi e controllo di flusso",
         "Che cosa succede compilando con Angular 21 un componente il cui template contiene il "
         "frammento seguente?",
         "La compilazione si ferma: un blocco `@for` deve avere un'espressione `track`.",
         ["Funziona: senza `track` Angular usa l'indice dell'elemento.",
          "Funziona, ma la lista viene ridisegnata per intero a ogni modifica.",
          "Viene mostrato solo il primo elemento dell'array.",
          "Funziona solo se l'array contiene stringhe."],
         codice=L("html", """
<ul>
  @for (ts of clickTimestamps) {
    <li>{{ts}}</li>
  }
</ul>"""),
         spiegazione="In `@for` la clausola `track` è **obbligatoria** (errore NG5002 se manca): "
                     "dice ad Angular come riconoscere ogni elemento, così da ridisegnare solo "
                     "quelli cambiati. Il blocco `@empty`, facoltativo, si mostra quando la "
                     "collezione è vuota.",
         rif=R % "Controllo di flusso nei template", trabocchetto=True))

d(chiusa("c22-if-signal", CAP, "eventi e controllo di flusso",
         "Il componente ha `attivo = signal(false)` e il template "
         "`@if (attivo) { <p>sì</p> } @else { <p>no</p> }`. Che cosa succede con Angular 21?",
         "La compilazione si ferma: `attivo` è una funzione, quindi la condizione sarebbe "
         "sempre vera (errore TS2774, con l'avviso NG8109 di invocarla).",
         ["La pagina mostra «no».",
          "La pagina mostra «sì», senza errori né avvisi.",
          "La pagina mostra «sì» e «no».",
          "La pagina non mostra nulla, senza errori."],
         spiegazione="Un signal si legge **chiamandolo**: `@if (attivo())`. Scritto senza "
                     "parentesi, nella condizione c'è la funzione stessa, che è sempre definita: "
                     "il controllo severo dei template lo segnala come errore.",
         rif=R % "Dal padre al figlio: input()", trabocchetto=True))

# ----------------------------------------------------------------------
# Comunicazione fra componenti
d(chiusa("c22-input-parentesi", CAP, "input e output",
         "Nel figlio c'è `buttonText = input(\"Click me\")` e nel suo template "
         "`<button>{{buttonText}}</button>`, senza parentesi. Il padre non passa alcun valore. "
         "Che cosa succede con Angular 21?",
         "La compilazione riesce con l'avviso NG8109, e il pulsante mostra il codice della "
         "funzione invece di «Click me».",
         ["Il pulsante mostra «Click me»: le parentesi sono facoltative.",
          "La compilazione si ferma con un errore.",
          "Il pulsante resta vuoto, perché il padre non ha passato nulla.",
          "Il pulsante mostra `[object Object]`."],
         spiegazione="`input()` restituisce un **signal**: per leggerne il valore lo si chiama, "
                     "`{{buttonText()}}`. Senza parentesi l'interpolazione converte in stringa la "
                     "funzione stessa. Con il vecchio decoratore `@Input()` la proprietà era una "
                     "stringa, e le parentesi non servivano.",
         rif=R % "Dal padre al figlio: input()", trabocchetto=True))

d(chiusa("c22-binding-stringa", CAP, "input e output",
         "Il padre vuole passare il testo fisso «CLICK HERE» all'input `buttonText` del figlio. "
         "Quali delle seguenti scritture funzionano?",
         ["`<app-counter [buttonText]=\"'CLICK HERE'\"/>`",
          "`<app-counter buttonText=\"CLICK HERE\"/>`"],
         ["`<app-counter [buttonText]=\"CLICK HERE\"/>`",
          "`<app-counter (buttonText)=\"'CLICK HERE'\"/>`",
          "`<app-counter {{buttonText}}=\"CLICK HERE\"/>`",
          "`<app-counter [buttonText()]=\"'CLICK HERE'\"/>`"],
         multi=True, quante_giuste=(1, 2),
         spiegazione="Fra le virgolette di un property binding c'è un'**espressione**: "
                     "`'CLICK HERE'`, fra apici, è una stringa letterale, mentre `CLICK HERE` "
                     "senza apici non è un'espressione valida (errore NG5002). Per un testo fisso "
                     "basta l'attributo senza parentesi quadre. Le parentesi tonde servono per "
                     "gli eventi.",
         rif=R % "Il padre imposta l'input", trabocchetto=True))

d(chiusa("c22-binding-oggetti", CAP, "input e output",
         "Il padre deve passare al figlio l'array `voci` per il suo input `items`. Come lo si "
         "scrive?",
         "`<app-lista [items]=\"voci\"/>`",
         ["`<app-lista items=\"{{voci}}\"/>`",
          "`<app-lista items=\"voci\"/>`",
          "`<app-lista (items)=\"voci\"/>`",
          "`<app-lista [items]=\"'voci'\"/>`"],
         spiegazione="Il property binding passa il **valore** dell'espressione, di qualunque "
                     "tipo. L'interpolazione invece converte il risultato in stringa: per un "
                     "oggetto o un array serve necessariamente il property binding. "
                     "`items=\"voci\"` e `[items]=\"'voci'\"` passerebbero la stringa «voci».",
         rif=R % "Property binding"))

d(chiusa("c22-event", CAP, "input e output",
         "Nel template del padre si scrive "
         "`<app-counter (counterClickedTenTimes)=\"addClicks($event)\"/>`. Che cosa riceve "
         "`addClicks` come argomento?",
         "Il valore che il figlio ha passato a `emit()`.",
         ["L'evento DOM del clic sul pulsante del figlio.",
          "L'istanza del componente figlio.",
          "Il numero di volte che il padre ha ricevuto l'evento.",
          "`undefined`: gli output non trasportano dati."],
         spiegazione="Il figlio dichiara `counterClickedTenTimes = output<number>()` e invia "
                     "eventi con `emit(valore)`; nel padre `$event` è quel valore. Dati che "
                     "scendono fra parentesi quadre, eventi che salgono fra parentesi tonde.",
         rif=R % "Dal figlio al padre: output()"))


@famiglia("c22-output-lista", CAP, "input e output", varianti=3)
def _output_lista(rng):
    k = rng.choice([3, 4, 5, 10])
    n = rng.randint(2 * k + 1, 3 * k + k - 1)
    multipli = [str(k * i) for i in range(1, n // k + 1)]
    giusta = ", ".join(multipli)
    sbagliate = {", ".join(str(k * i) for i in range(1, n // k + 2)),
                 ", ".join(str(k * i) for i in range(1, n // k)),
                 ", ".join(str(i) for i in range(1, n // k + 1)),
                 str(n)}
    if n % k:
        sbagliate.add(", ".join(multipli + [str(n)]))
    sbagliate.discard(giusta)
    codice = L("ts", """
// figlio
counterClickedTenTimes = output<number>();
counter = 0;
increment() {
  this.counter++;
  if (this.counter %% %d === 0)
    this.counterClickedTenTimes.emit(this.counter);
}

// padre: (counterClickedTenTimes)="addClicks($event)"
clicksList: number[] = [];
addClicks(n: number) { this.clicksList.push(n); }""" % k)
    return chiusa("c22-output-lista", CAP, "input e output",
                  "L'utente preme %d volte il pulsante del contatore figlio. Che cosa contiene "
                  "alla fine `clicksList` del padre?" % n,
                  giusta, sorted(sbagliate), codice=codice,
                  spiegazione="Il figlio emette un evento solo quando `counter` è un multiplo "
                              "di %d, passando il valore raggiunto; il padre lo aggiunge alla "
                              "lista. Con %d clic gli eventi sono %d: %s."
                              % (k, n, n // k, giusta),
                  rif=R % "Dal figlio al padre: output()")


d(_output_lista)

# ----------------------------------------------------------------------
# Router
d(chiusa("c22-href", CAP, "Router",
         "Nel template del componente radice, accanto a `<router-outlet>`, i collegamenti sono "
         "scritti come `<a href=\"/counter\">Counter</a>`. Che cosa succede al clic?",
         "Il browser chiede `/counter` al server e ricarica l'intera applicazione; poi il "
         "Router disegna il componente della rotta.",
         ["Il Router cambia vista senza ricaricare: `href` e `routerLink` sono equivalenti.",
          "Il server risponde 404 e la pagina mostra un errore.",
          "Nulla: Angular disattiva gli attributi `href`.",
          "La vista si apre in una nuova scheda."],
         spiegazione="Un `href` tradizionale provoca una nuova richiesta HTTP e il caricamento "
                     "completo: il risultato è corretto, ma vanifica lo scopo di una SPA. Con la "
                     "direttiva `routerLink` il clic attiva il Router, che cambia vista senza "
                     "ricaricare.",
         rif=R % "I collegamenti: routerLink", trabocchetto=True))

d(chiusa("c22-exact", CAP, "Router",
         "I collegamenti sono `<a routerLink=\"/\" routerLinkActive=\"active\">Home</a>` e "
         "`<a routerLink=\"/counter\" routerLinkActive=\"active\">Counter</a>`. Mentre si è su "
         "`/counter`, quali collegamenti hanno la classe `active`?",
         "Entrambi: senza `[routerLinkActiveOptions]=\"{exact: true}\"`, `/` risulta attivo "
         "per ogni percorso.",
         ["Solo «Counter».",
          "Solo «Home».",
          "Nessuno: `routerLinkActive` funziona solo con `exact: true`.",
          "Quello su cui si è fatto clic per ultimo, qualunque sia la URL."],
         spiegazione="Per impostazione predefinita un collegamento è attivo se la URL corrente "
                     "**comincia** con il suo percorso, e ogni percorso comincia con `/`. "
                     "L'opzione `exact: true` sul collegamento alla radice lo rende attivo solo su "
                     "`/`.",
         rif=R % "Evidenziare il collegamento attivo", trabocchetto=True))

d(chiusa("c22-rotte", CAP, "Router",
         "Nella rotta `{ path: \"counter\", title: \"Counter\", component: CounterPageComponent }`, "
         "che cosa indicano le tre proprietà?",
         "La URL della rotta, il titolo della pagina e il componente da disegnare nel "
         "`<router-outlet>`.",
         ["Il nome del file del componente, il titolo del suo template e la sua classe.",
          "La URL dell'API da chiamare, il titolo della risposta e il componente che la mostra.",
          "Il selettore del componente, il suo titolo e la sua classe.",
          "La cartella del componente, il titolo della scheda e il modulo da importare."],
         spiegazione="Le rotte stanno in `app.routes.ts` (un array di tipo `Routes`); "
                     "`provideRouter(routes)` in `app.config.ts` le passa al Router, e "
                     "`<router-outlet>` disegna il componente della rotta corrispondente alla "
                     "URL.",
         rif=R % "Le rotte"))

# ----------------------------------------------------------------------
# Domande aperte
d(aperta("c22-a-componente", CAP, "componenti",
         "Si descriva l'anatomia di un componente Angular: classe, decoratore e metadati. Come "
         "si mostra lo stato nel template, e che cosa serve per usare un componente dentro un "
         "altro?",
         ["Una classe TypeScript con il decoratore `@Component`, a cui si passano i metadati.",
          "`selector` (dove disegnarlo), `template`/`templateUrl`, `styles`/`styleUrl`, "
          "`imports`.",
          "Interpolazione `{{espressione}}`: valutata e convertita in stringa, aggiornata quando "
          "lo stato cambia.",
          "Comporre: importare il figlio (in cima al file e nell'elenco `imports`) e scriverne "
          "il selettore nel template; componenti standalone predefiniti dalla versione 19."],
         rif=R % "I componenti"))

d(aperta("c22-a-comunicazione", CAP, "input e output",
         "Come comunicano un componente padre e un componente figlio in Angular? Si mostri un "
         "esempio con `input()` e `output()` e si spieghi la sintassi usata nel template del "
         "padre.",
         ["Dati dal padre al figlio: `testo = input(\"valore predefinito\")`; nel template del "
          "figlio si legge con `testo()` (è un signal).",
          "Il padre imposta l'input con il property binding `[testo]=\"espressione\"` (o con un "
          "attributo per un testo fisso).",
          "Eventi dal figlio al padre: `evento = output<number>()` e `this.evento.emit(valore)`.",
          "Il padre li gestisce con `(evento)=\"gestore($event)\"`, dove `$event` è il valore "
          "emesso.",
          "Quadre per i dati che scendono, tonde per gli eventi che salgono; in React e Vue si "
          "parla di *props*."],
         rif=R % "Comunicazione fra componenti"))

d(aperta("c22-a-router", CAP, "Router",
         "Come si configura il Router di Angular e come si naviga fra le viste? Si spieghi "
         "perché i collegamenti non vanno scritti con `href`.",
         ["`main.ts` avvia il componente radice con `appConfig`; in `app.config.ts` "
          "`provideRouter(routes)`.",
          "`app.routes.ts`: array di rotte con `path`, `title`, `component`.",
          "`<router-outlet>` disegna il componente della rotta corrente (va importato "
          "`RouterOutlet`).",
          "`routerLink` cambia vista senza ricaricare; con `href` il browser ricarica l'intera "
          "applicazione dal server.",
          "`routerLinkActive` aggiunge una classe ai collegamenti attivi; `exact: true` per la "
          "radice."],
         rif=R % "Il Router"))

# ----------------------------------------------------------------------
# Dal facsimile della seconda prova intercorso
d(chiusa("c22-prova-component", CAP, "componenti",
         "Quale decoratore viene utilizzato per definire un componente in Angular?",
         "`@Component`",
         ["`@Input` oppure `@Output`", "`@Directive`", "`@Class`"],
         fisse=True,
         spiegazione="Un componente è una classe TypeScript a cui il decoratore `@Component` "
                     "associa i metadati: `selector`, template, stili, `imports`. `@Input()` e "
                     "`@Output()` decorano le proprietà con cui un componente riceve dati e "
                     "invia eventi (oggi si usano le funzioni `input()` e `output()`); "
                     "`@Directive` definisce una direttiva, che aggiunge comportamento a un "
                     "elemento senza avere un template proprio; `@Class` non esiste.",
         rif=R % "Anatomia di un componente", fonte=FONTE_FAC2))
