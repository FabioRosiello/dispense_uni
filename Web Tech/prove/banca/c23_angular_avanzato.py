"""Capitolo 23: Angular avanzato (form, servizi e iniezione delle dipendenze,
guardie delle rotte, HttpClient, Observable, interceptor, change detection,
signal).

Le domande sugli Observable sono verificate eseguendo il codice con RxJS
7.8.2, quelle sui signal con @angular/core 21.2.27 (i signal funzionano anche
fuori da un componente), quella sull'iniezione nel costruttore con tsc. Gli
errori di Angular citati (NG8002, NG0203) e il comportamento delle
applicazioni zoneless sono stati riprodotti con Angular CLI 21.2.
"""

from generatore import Err, aperta, chiusa, domanda_ts, uscita_js

CAP = 23
R = "cap. 23, «%s»"

DOMANDE = []
d = DOMANDE.append

SIGNAL = ("Il modulo seguente usa i signal di Angular fuori da un componente (si importano da "
          "`@angular/core` e funzionano anche con Node). Che cosa stampa?")
RXJS = "Che cosa stampa il frammento seguente, che usa la libreria RxJS?"

# ----------------------------------------------------------------------
# Form
d(chiusa("c23-form-due-modi", CAP, "form",
         "Che cosa distingue i form **guidati dal template** da quelli **reattivi** in "
         "Angular?",
         "Nei primi le associazioni fra i dati del componente e il form sono implicite, "
         "definite da direttive nel template; nei secondi sono esplicite, dichiarate nel "
         "componente.",
         ["I primi funzionano solo senza JavaScript, i secondi richiedono TypeScript.",
          "I primi inviano i dati al server con un ricaricamento, i secondi con `HttpClient`.",
          "I primi si usano per i form di login, i secondi per tutti gli altri.",
          "Nessuna differenza: sono due nomi dello stesso meccanismo."],
         spiegazione="Con i form guidati dal template si scrive `[(ngModel)]` sui campi "
                     "(`FormsModule`); con quelli reattivi si dichiarano nella classe un "
                     "`FormGroup` e i suoi `FormControl`, collegati nel template con "
                     "`[formGroup]` e `formControlName` (`ReactiveFormsModule`).",
         rif=R % "I form"))

d(chiusa("c23-banana", CAP, "form",
         "Che cosa esprime la notazione `[(ngModel)]=\"user\"`, la «banana nella scatola»?",
         "Un legame bidirezionale: il campo mostra il valore di `user` (property binding) e, "
         "quando l'utente scrive, `user` si aggiorna (event binding).",
         ["Un legame solo dal componente al campo: la proprietà non cambia quando l'utente "
          "scrive.",
          "Un legame solo dal campo al componente: il valore iniziale di `user` non compare "
          "nel campo.",
          "Un evento che scatta all'invio del form.",
          "Un controllo di validazione sul campo."],
         spiegazione="Le parentesi quadre (dati che scendono) racchiudono quelle tonde (eventi "
                     "che salgono): digitando, la proprietà del componente si aggiorna e il "
                     "template con lei; se la proprietà cambia nel componente, il campo si "
                     "aggiorna da sé.",
         rif=R % "Form guidati dal template"))

d(chiusa("c23-ngmodel", CAP, "form",
         "Un componente usa `<input [(ngModel)]=\"user\">` nel template, ma non importa "
         "`FormsModule`. Che cosa succede con Angular 21?",
         "La compilazione si ferma con l'errore NG8002: `Can't bind to 'ngModel' since it "
         "isn't a known property of 'input'`.",
         ["Funziona: `ngModel` fa parte del nucleo di Angular.",
          "Il campo compare, ma il legame funziona in un solo verso.",
          "Il campo non compare, senza errori.",
          "Funziona, ma solo dentro un elemento `<form>`."],
         spiegazione="`ngModel` è una direttiva di `FormsModule`: il componente deve importarla "
                     "nei metadati (`imports: [FormsModule]`). Allo stesso modo i form reattivi "
                     "richiedono `ReactiveFormsModule`.",
         rif=R % "Form guidati dal template", trabocchetto=True))

d(chiusa("c23-reattivi", CAP, "form",
         "In un form reattivo, a che cosa servono `[formGroup]=\"loginForm\"` sul `<form>` e "
         "`formControlName=\"user\"` su un campo?",
         "Legano il form al `FormGroup` dichiarato nella classe e il campo al suo "
         "`FormControl` di nome `user`.",
         ["Creano il `FormGroup` e il `FormControl`, che nella classe non vanno dichiarati.",
          "Inviano il form al server all'indirizzo `loginForm`.",
          "Indicano il nome del campo che verrà inviato con il form tradizionale.",
          "Rendono il campo obbligatorio."],
         spiegazione="Nei form reattivi la struttura sta nella classe: "
                     "`loginForm = new FormGroup({ user: new FormControl(''), ... })`. "
                     "`loginForm.value` contiene i valori di tutti i campi; l'invio si gestisce "
                     "con l'evento `(ngSubmit)`.",
         rif=R % "Form reattivi"))

# ----------------------------------------------------------------------
# Servizi e iniezione delle dipendenze
d(chiusa("c23-servizio", CAP, "servizi e DI",
         "Quali dei seguenti compiti sono adatti a un **servizio** Angular?",
         ["Recuperare dati da una API REST.",
          "Registrare log.",
          "Validare dati usati in più punti dell'applicazione."],
         ["Definire il layout HTML di una vista.",
          "Contenere gli stili CSS di un componente.",
          "Disegnare un elemento della pagina con il proprio selettore."],
         multi=True,
         spiegazione="I servizi sono classi senza template né stili: solo logica, utile in più "
                     "parti dell'applicazione. I componenti si occupano dell'esperienza utente "
                     "(template, stili e logica di mediazione con la vista).",
         rif=R % "Servizi e iniezione delle dipendenze"))

d(chiusa("c23-root", CAP, "servizi e DI",
         "Il servizio `CalculatorService` è decorato con `@Injectable({ providedIn: 'root' })`. "
         "Due componenti diversi lo ottengono con `inject(CalculatorService)`. Che cosa "
         "ricevono?",
         "La stessa istanza: l'iniettore radice ne crea una sola e la consegna a chi la chiede.",
         ["Ciascuno un'istanza nuova, creata al momento.",
          "Nulla: il servizio va prima creato con `new` in `main.ts`.",
          "Un errore, perché un servizio può essere iniettato in un solo componente.",
          "Una copia dell'istanza, così le modifiche dell'uno non toccano l'altro."],
         spiegazione="Con `providedIn: 'root'` il servizio è disponibile in tutta l'applicazione "
                     "tramite l'iniettore radice, che lo crea la prima volta che serve e poi "
                     "consegna sempre quella istanza. È l'iniezione delle dipendenze: chi usa il "
                     "servizio non lo costruisce.",
         rif=R % "Creare un servizio"))

d(domanda_ts("c23-costruttore", CAP, "servizi e DI",
             "Il frammento TypeScript seguente imita l'iniezione nel costruttore della vecchia "
             "versione dell'esempio. Che cosa succede compilandolo con `tsc` (impostazioni "
             "predefinite) ed eseguendo il JavaScript prodotto?",
             """
class Calculator {
  sum(x: number, y: number): number { return x + y; }
}

class HomePage {
  constructor(private calc: Calculator) {}
  total = this.calc.sum(1234, 4321);
}

console.log(new HomePage(new Calculator()).total);""",
             ["`tsc` segnala l'errore TS2729 alla riga 7 (`calc` usato prima di essere "
              "inizializzato), ed eseguendo il JavaScript prodotto si ottiene un `TypeError`."],
             ["Nessun errore: viene stampato `5555`.",
              "Nessun errore di compilazione, ma l'esecuzione stampa `NaN`.",
              "`tsc` segnala un errore alla riga 6: `private` non è ammesso fra i parametri.",
              "Nessun errore: viene stampato `undefined`."],
             errori=["7:TS2729"], js=([], "TypeError"),
             spiegazione="Con `private` il parametro diventa una proprietà, assegnata **dentro** "
                         "il costruttore; l'inizializzazione di un campo viene eseguita prima "
                         "del corpo del costruttore, quando `this.calc` non esiste ancora. Per "
                         "questo le slide calcolano la somma nel costruttore "
                         "(`total = 0;` e `this.total = this.calc.sum(...)`); con "
                         "`calc = inject(Calculator)` come campo, dichiarato prima, il "
                         "problema non si pone.",
             rif=R % "Iniettare un servizio", trabocchetto=True))

d(chiusa("c23-inject-contesto", CAP, "servizi e DI",
         "Un componente chiama `inject(CalculatorService)` dentro un metodo eseguito al clic di "
         "un pulsante. Che cosa succede?",
         "Un errore durante l'esecuzione (NG0203): `inject()` si può chiamare solo in un "
         "contesto di iniezione, per esempio nell'inizializzazione di un campo, nel "
         "costruttore o in una guardia.",
         ["Funziona: `inject()` si può chiamare ovunque.",
          "Restituisce ogni volta un'istanza nuova del servizio.",
          "Restituisce `undefined`, senza errori.",
          "Un errore di compilazione: `inject()` si usa solo nei servizi."],
         spiegazione="`inject()` chiede la dipendenza all'iniettore attivo, che esiste solo mentre "
                     "Angular crea il componente (campi e costruttore) o esegue funzioni come le "
                     "guardie. Nel gestore di un clic quel contesto non c'è più: il servizio va "
                     "ottenuto prima, in un campo.",
         rif=R % "Iniettare un servizio", trabocchetto=True))

# ----------------------------------------------------------------------
# Guardie
d(chiusa("c23-guardia", CAP, "guardie delle rotte",
         "Che cosa può restituire una guardia `CanActivateFn`, e con quale effetto?",
         ["`true`: la navigazione prosegue.",
          "`false`: la navigazione viene bloccata.",
          "Un `UrlTree`: il Router reindirizza a quella URL."],
         ["Una stringa con il nome del componente da disegnare al posto di quello della rotta.",
          "Un numero: quante volte riprovare la navigazione.",
          "`null`: la rotta viene rimossa dal Router."],
         multi=True,
         spiegazione="Una guardia si indica nella proprietà `canActivate` della rotta. Se ce ne "
                     "sono più d'una, Angular le esegue in parallelo e la navigazione avviene "
                     "solo se tutte la consentono.",
         rif=R % "Proteggere le rotte"))

d(chiusa("c23-urltree", CAP, "guardie delle rotte",
         "Una rotta ha due guardie, ciascuna delle quali, se non è soddisfatta, chiama "
         "`router.navigateByUrl(...)` e restituisce `false`. Perché è sconsigliato?",
         "Le guardie vengono eseguite in parallelo: se due reindirizzano, si possono avere "
         "*race condition*. Bisogna restituire un `UrlTree`, per esempio "
         "`router.parseUrl(\"/login\")`.",
         ["Perché `navigateByUrl` ricarica la pagina dal server.",
          "Perché una guardia non può usare `inject()`.",
          "Perché una rotta può avere una sola guardia.",
          "Non è sconsigliato: è la forma raccomandata."],
         spiegazione="Restituendo un `UrlTree` il reindirizzamento lo decide il Router, che "
                     "raccoglie gli esiti di tutte le guardie; con `navigateByUrl` ogni guardia "
                     "avvia la propria navigazione.",
         rif=R % "Proteggere le rotte", trabocchetto=True))

d(chiusa("c23-guardie-server", CAP, "guardie delle rotte",
         "Una guardia impedisce agli utenti non autenticati di visitare `/todos`. Basta a "
         "proteggere gli elementi della lista?",
         "No: la guardia gira nel browser e serve all'esperienza d'uso; l'autorizzazione va "
         "imposta dal server su ogni richiesta all'API.",
         ["Sì: il Router impedisce qualunque richiesta all'API da parte di utenti non "
          "autenticati.",
          "Sì, se la guardia restituisce un `UrlTree` invece di `false`.",
          "Sì, purché l'applicazione sia servita in HTTPS.",
          "No, perché le guardie funzionano solo con i form reattivi."],
         spiegazione="Tutto ciò che gira nel browser è sotto il controllo dell'utente, che può "
                     "anche chiamare l'API direttamente (con `curl`, per esempio). La guardia "
                     "evita di mostrare pagine inutilizzabili; i dati li protegge il backend "
                     "(il middleware di autenticazione del capitolo 17).",
         rif=R % "Proteggere le rotte"))

# ----------------------------------------------------------------------
# HttpClient e Observable
d(chiusa("c23-subscribe", CAP, "HttpClient e Observable",
         "In un metodo di un componente si scrive soltanto `this.http.get(url);`, senza "
         "`subscribe`. Che cosa succede?",
         "Nessuna richiesta viene inviata: l'Observable restituito da `get` parte solo quando "
         "qualcuno si sottoscrive.",
         ["La richiesta parte, ma la risposta viene scartata.",
          "La richiesta parte e la risposta finisce in una proprietà del componente.",
          "Un errore di compilazione: `get` va sempre seguito da `subscribe`.",
          "La richiesta parte due volte."],
         spiegazione="I metodi di `HttpClient` restituiscono Observable «freddi»: descrivono la "
                     "richiesta, e la eseguono a ogni sottoscrizione. Una Promise invece parte "
                     "subito, alla creazione.",
         rif=R % "HttpClient", trabocchetto=True))

d(uscita_js("c23-lazy", CAP, "HttpClient e Observable", """
const { Observable } = require("rxjs");
const obs = new Observable((s) => {
  console.log("parte");
  s.next(1);
  s.complete();
});
console.log("creato");
obs.subscribe((v) => console.log("valore", v));
obs.subscribe((v) => console.log("valore", v));""",
            ["creato", "parte", "valore 1", "parte", "valore 1"],
            [["parte", "creato", "valore 1", "valore 1"],
             ["creato", "parte", "valore 1", "valore 1"],
             ["parte", "creato", "valore 1", "parte", "valore 1"],
             ["creato", "valore 1", "valore 1"]],
            testo=RXJS, pacchetti=True,
            spiegazione="La funzione passata al costruttore viene eseguita **a ogni "
                         "sottoscrizione**, non alla creazione: prima compare `creato`, poi "
                         "ogni `subscribe` fa ripartire l'Observable da capo. Una Promise, al "
                         "contrario, esegue subito la sua funzione, una volta sola.",
            rif=R % "Creare un Observable", trabocchetto=True))

d(uscita_js("c23-errore", CAP, "HttpClient e Observable", """
const { Observable } = require("rxjs");
const obs = new Observable((s) => {
  s.next(1);
  s.next(2);
  s.error(new Error("guasto"));
  s.next(3);
  s.complete();
});
obs.subscribe({
  next(v) { console.log("next", v); },
  error(e) { console.log("error", e.message); },
  complete() { console.log("complete"); },
});""",
            ["next 1", "next 2", "error guasto"],
            [["next 1", "next 2", "error guasto", "next 3", "complete"],
             ["next 1", "next 2", "error guasto", "complete"],
             ["next 1", "next 2", "next 3", "error guasto"],
             ["error guasto"]],
            testo=RXJS, pacchetti=True,
            spiegazione="Un errore **conclude** l'Observable: dopo `error` le chiamate successive "
                         "a `next` e `complete` vengono ignorate, e la callback `complete` non "
                         "viene invocata. `error` e `complete` si escludono a vicenda.",
            rif=R % "Creare un Observable", trabocchetto=True))

d(uscita_js("c23-sincrono", CAP, "HttpClient e Observable", """
const { Observable } = require("rxjs");
new Promise((resolve) => resolve("promise")).then((v) => console.log(v));
new Observable((s) => s.next("observable")).subscribe((v) => console.log(v));
console.log("fine");""",
            ["observable", "fine", "promise"],
            [["promise", "observable", "fine"], ["fine", "promise", "observable"],
             ["fine", "observable", "promise"], ["observable", "promise", "fine"]],
            testo=RXJS, pacchetti=True,
            spiegazione="La callback di `then` va sempre in coda (microtask) e viene eseguita dopo "
                         "il codice sincrono. Un Observable, invece, è asincrono solo se lo è la "
                         "sua sorgente: qui `next` viene chiamato subito, durante `subscribe`, e "
                         "il valore arriva prima di `fine`.",
            rif=R % "Sottoscriversi a un Observable", trabocchetto=True))

d(chiusa("c23-promise-observable", CAP, "HttpClient e Observable",
         "Quali delle seguenti affermazioni su Promise e Observable sono vere?",
         ["Una Promise si risolve (o viene rifiutata) una volta sola.",
          "Un Observable può emettere più valori nel tempo.",
          "A un Observable ci si sottoscrive con `subscribe`, passando callback come `next`, "
          "`error` e `complete`."],
         ["Un Observable emette sempre esattamente un valore.",
          "Una Promise si consuma con `subscribe`.",
          "Dopo `complete` un Observable può emettere altri valori.",
          "I metodi di `HttpClient` restituiscono Promise."],
         multi=True,
         spiegazione="Gli Observable vengono dalla libreria RxJS (*Reactive Extensions for "
                     "JavaScript*), che Angular usa per molte operazioni asincrone, fra cui le "
                     "richieste di `HttpClient`.",
         rif=R % "Observable"))

# ----------------------------------------------------------------------
# Interceptor
d(chiusa("c23-interceptor", CAP, "interceptor",
         "Che cos'è un interceptor di `HttpClient`?",
         "Una funzione che riceve ogni richiesta in uscita e la funzione `next` (il passo "
         "successivo della catena): può modificarla, registrarla o gestirne la risposta.",
         ["Un middleware di Express che filtra le richieste in arrivo al server.",
          "Un componente che mostra un messaggio durante il caricamento.",
          "Un servizio che memorizza le risposte nel `localStorage`.",
          "Una guardia che blocca le rotte senza token."],
         spiegazione="È lo stesso concetto dei middleware di Express, applicato alle richieste "
                     "in uscita. Si dichiarano configurando `HttpClient`, con "
                     "`provideHttpClient(withInterceptors([...]))`; usi tipici: aggiungere il "
                     "token JWT, registrare le richieste, mettere in cache le risposte.",
         rif=R % "Interceptor"))

d(chiusa("c23-clone", CAP, "interceptor",
         "Perché l'interceptor che aggiunge il token scrive "
         "`request = request.clone({ setHeaders: { Authorization: 'Bearer ' + token } })` "
         "invece di modificare direttamente gli header della richiesta?",
         "Perché le richieste di `HttpClient` sono immutabili: per cambiarle se ne crea una "
         "copia modificata, da passare a `next`.",
         ["Perché `clone` invia la richiesta due volte, per sicurezza.",
          "Perché così il token non viene inviato al server.",
          "Perché gli header si possono aggiungere solo alle richieste `POST`.",
          "Non c'è un motivo: le due forme sono equivalenti."],
         spiegazione="Un oggetto `HttpRequest` non si modifica: `clone` accetta le modifiche "
                     "(header, URL, corpo) e restituisce una richiesta nuova. Così ogni "
                     "componente ottiene il token automaticamente, senza occuparsene.",
         rif=R % "Il servizio REST e l'interceptor"))

# ----------------------------------------------------------------------
# Change detection e signal
d(chiusa("c23-zoneless", CAP, "change detection e signal",
         "In un progetto nuovo di Angular 21, un componente ha `catFact: string = \"\"`, il "
         "template `<p>{{catFact}}</p>` e un metodo, chiamato al clic, che scrive "
         "`this.catFact = data.fact` nella callback di `subscribe` di una richiesta HTTP. Che "
         "cosa vede l'utente dopo il clic?",
         "Il paragrafo resta vuoto: il fatto compare solo al successivo evento della pagina, "
         "perché la modifica della proprietà non fa partire la change detection.",
         ["Il fatto, appena arriva la risposta.",
          "Un errore in console, perché le proprietà non si possono modificare in `subscribe`.",
          "Il fatto, ma solo dopo aver ricaricato la pagina.",
          "La stringa `[object Object]`."],
         spiegazione="Le applicazioni nuove di Angular 21 sono *zoneless*: non usano più "
                     "zone.js, che faceva partire la change detection dopo ogni operazione "
                     "asincrona. La change detection parte dopo gli eventi dei template o quando "
                     "cambia un signal letto dal template: con `catFact = signal(\"\")` e "
                     "`this.catFact.set(data.fact)` (e `{{catFact()}}`) la vista si aggiorna "
                     "subito.",
         rif=R % "Change detection", trabocchetto=True))

d(uscita_js("c23-signal", CAP, "change detection e signal", """
import { signal, computed } from "@angular/core";
const count = signal(1);
const double = computed(() => count() * 2);
count.set(5);
count.update((v) => v + 1);
console.log(count(), double());""",
            ["6 12"],
            [["6 2"], ["5 10"], ["1 2"], ["6 10"], ["5 12"]],
            testo=SIGNAL, modulo=True, pacchetti=True,
            spiegazione="`set` sostituisce il valore, `update` lo calcola a partire dal "
                         "precedente: `count` vale 6. Un signal calcolato (`computed`) deriva il "
                         "proprio valore dagli altri signal e Angular lo tiene aggiornato: alla "
                         "lettura vale `6 * 2`. I signal si leggono chiamandoli.",
            rif=R % "Signal calcolati"))

d(uscita_js("c23-computed", CAP, "change detection e signal", """
import { signal, computed } from "@angular/core";
const count = signal(2);
const double = computed(() => count() * 2);
console.log(double());
double.set(10);
console.log(double());""",
            Err("TypeError", prima=["4"]),
            [["4", "10"], ["4", "4"], Err("TypeError"), ["4", "20"]],
            testo=SIGNAL, modulo=True, pacchetti=True,
            spiegazione="I signal calcolati sono **in sola lettura**: non hanno i metodi `set` e "
                         "`update` (*double.set is not a function*). Il loro valore cambia solo "
                         "quando cambiano i signal da cui dipendono.",
            rif=R % "Signal calcolati", trabocchetto=True))

d(chiusa("c23-effect", CAP, "change detection e signal",
         "Nel costruttore di un componente si crea "
         "``effect(() => console.log(`Count value changed: ${this.count()}`))``, con "
         "`count = signal(0)`. Il pulsante che incrementa `count` non è mai stato premuto. "
         "Che cosa compare in console?",
         "Una riga, «Count value changed: 0»: un effetto viene eseguito almeno una volta, e poi "
         "di nuovo a ogni cambiamento dei signal che legge.",
         ["Nulla, finché `count` non cambia.",
          "Una riga per ogni ciclo di change detection.",
          "Un errore: gli effetti non possono leggere signal.",
          "«Count value changed: undefined»."],
         spiegazione="Alla prima esecuzione l'effetto registra i signal che legge (qui "
                     "`count`); ogni volta che uno di essi cambia, l'effetto viene rieseguito. "
                     "È utile per i compiti collaterali, come sincronizzare il `localStorage`.",
         rif=R % "Effetti"))

# ----------------------------------------------------------------------
# Domande aperte
d(aperta("c23-a-form", CAP, "form",
         "Si confrontino i form guidati dal template e i form reattivi di Angular, con un "
         "esempio di ciascuno per un form di login.",
         ["Template: `[(ngModel)]=\"user\"` sui campi (con `name`), `FormsModule`; "
          "associazioni implicite nel template.",
          "La banana nella scatola: legame bidirezionale (property binding più event binding).",
          "Reattivi: `loginForm = new FormGroup({ user: new FormControl(''), ... })` nella "
          "classe, `ReactiveFormsModule`.",
          "Nel template `[formGroup]=\"loginForm\"`, `formControlName=\"user\"`, "
          "`(ngSubmit)=\"onSubmit()\"`; valori in `loginForm.value`.",
          "I reattivi sono più verbosi ma ispezionabili e testabili, con validatori "
          "strutturati."],
         rif=R % "I form"))

d(aperta("c23-a-di", CAP, "servizi e DI",
         "Che cosa sono i servizi in Angular e che cos'è l'iniezione delle dipendenze? Si "
         "mostrino i due modi di ottenere un servizio in un componente e si spieghi perché il "
         "componente non lo costruisce con `new`.",
         ["Servizio: classe senza template né stili, con logica riusabile (API REST, log, "
          "validazione).",
          "`@Injectable({ providedIn: 'root' })`: una sola istanza per tutta l'applicazione.",
          "DI: separare la costruzione delle dipendenze dal loro uso; consumatore (il nostro "
          "codice) e fornitore (Angular).",
          "`private calc = inject(CalculatorService)` oppure "
          "`constructor(private calc: CalculatorService)`.",
          "Vantaggi: minore accoppiamento, e nei test si può fornire un *double* al posto del "
          "servizio reale."],
         rif=R % "Servizi e iniezione delle dipendenze"))

d(aperta("c23-a-observable", CAP, "HttpClient e Observable",
         "Si confrontino Promise e Observable. Come si crea un Observable e come ci si "
         "sottoscrive? Che cosa succede quando emette un errore?",
         ["Promise: un solo valore (o errore), una volta; parte alla creazione; `then`/`catch`.",
          "Observable (RxJS): zero, uno o più valori nel tempo; parte alla sottoscrizione.",
          "`new Observable((subscriber) => { subscriber.next(v); ... subscriber.complete(); })`.",
          "`subscribe({ next, error, complete })`.",
          "Un errore conclude l'Observable: niente più valori, e `complete` non viene "
          "chiamata.",
          "`HttpClient` restituisce Observable: la richiesta parte con `subscribe`."],
         rif=R % "Observable"))

d(aperta("c23-a-signal", CAP, "change detection e signal",
         "Che cosa sono i signal di Angular? Si spieghi la differenza fra signal scrivibili, "
         "calcolati ed effetti, con un esempio, e perché sono importanti per la change "
         "detection.",
         ["Variabili che notificano i consumatori quando cambiano (programmazione reattiva).",
          "`count = signal(0)`, letto con `count()`, modificato con `set` e `update`.",
          "`double = computed(() => count() * 2)`: in sola lettura, aggiornato da Angular.",
          "`effect(...)`: eseguito almeno una volta e poi a ogni cambiamento dei signal letti.",
          "Angular sa esattamente che cosa ridisegnare; nelle applicazioni zoneless di Angular "
          "21 un signal letto dal template fa partire la change detection."],
         rif=R % "Signal"))
