"""Capitolo 25: testing di applicazioni web (verifica e livelli di testing,
unit testing in Angular con Jasmine e Vitest, test double e spy, copertura,
testing end-to-end, localizzatori, fragilità e flakiness, Playwright,
Capture and Replay).

I comportamenti citati sono stati riprodotti a mano: lo spec della
calcolatrice e il ReferenceError di jasmine con Vitest (Angular CLI 21.2);
con Playwright 1.63 l'XPath non valido (SyntaxError), toBeDefined che passa
su un elemento assente, toBe e toEqual, e le sei esecuzioni (due test per
tre browser) di un progetto appena creato con npm init playwright.
"""

from generatore import FONTE_FAC2, L, aperta, chiusa

CAP = 25
R = "cap. 25, «%s»"

DOMANDE = []
d = DOMANDE.append

# ----------------------------------------------------------------------
# Verifica e livelli di testing
d(chiusa("c25-verifica", CAP, "verifica e livelli",
         "Quali delle seguenti sono tecniche di verifica **statica**, cioè che non eseguono il "
         "programma?",
         ["La revisione del codice (*code review*).",
          "L'analisi statica, per esempio la *taint analysis*.",
          "La verifica automatica con il *model checking*."],
         ["Il testing di unità.",
          "Il testing end-to-end.",
          "L'esecuzione dei test di integrazione con Karma.",
          "Il calcolo della copertura del codice durante i test."],
         multi=True,
         spiegazione="La verifica dinamica esegue il programma: è il testing, a tutti i livelli. "
                     "Quella statica analizza il codice senza eseguirlo. L'obiettivo comune è "
                     "scovare i difetti prima del rilascio.",
         rif=R % "Richiami"))

d(chiusa("c25-aaa", CAP, "verifica e livelli",
         "In quali fasi si articola, in genere, un test?",
         "*Arrange* (preparare le precondizioni), *Act* (eseguire le azioni), *Assert* "
         "(verificare che il sistema sotto test si sia comportato come previsto).",
         ["*Assert*, *Act*, *Arrange*: prima si scrivono le aspettative, poi le azioni.",
          "*Build*, *Deploy*, *Run*.",
          "*Mock*, *Stub*, *Spy*.",
          "*Unit*, *Integration*, *End-to-End*."],
         spiegazione="Nel test del componente `TodoPage`, per esempio: *Arrange* è lo spy che "
                     "restituisce due elementi, *Act* sono `fetchTodos()` e `detectChanges()`, "
                     "*Assert* le verifiche sul numero di elementi e sul contenuto della lista.",
         rif=R % "Richiami"))

d(chiusa("c25-piramide", CAP, "verifica e livelli",
         "Secondo la piramide del testing, quali affermazioni sono vere?",
         ["I test di unità dovrebbero essere i più numerosi.",
          "I test di unità sono i più veloci ed economici, i più vicini al codice.",
          "I test end-to-end sono più lenti e costosi, ma più vicini all'utente."],
         ["I test end-to-end dovrebbero essere i più numerosi, perché verificano tutto.",
          "I test di unità verificano il sistema dal punto di vista dell'utente finale.",
          "In cima alla piramide ci sono i test di unità.",
          "I test manuali esplorativi sostituiscono i test automatici."],
         multi=True,
         spiegazione="Dal basso: unità, integrazione, sistema, end-to-end e, in cima, i test "
                     "manuali esplorativi. Salendo i test diventano meno numerosi, più lenti e "
                     "costosi, più vicini all'utente.",
         rif=R % "I livelli di testing"))

# ----------------------------------------------------------------------
# Unit testing in Angular
d(chiusa("c25-describe-it", CAP, "unit testing in Angular",
         "In un file spec di Jasmine, che ruolo hanno `describe` e `it`?",
         "`describe` raggruppa specifiche correlate in una *suite* (come una classe di test "
         "JUnit), `it` definisce una singola specifica (come un metodo `@Test`).",
         ["`describe` descrive a parole il componente, `it` lo crea.",
          "`describe` esegue i test, `it` ne stampa il risultato.",
          "`describe` prepara le precondizioni, `it` verifica le aspettative.",
          "Sono sinonimi: si possono scambiare."],
         spiegazione="`beforeEach` prepara ciò che serve prima di ogni specifica; dentro le "
                     "specifiche si usano `expect` e i *matcher* (`toEqual`, `toBe`, "
                     "`toBeTruthy`...). `TestBed` è la principale utilità di testing di Angular.",
         rif=R % "Unit testing con Angular"))

d(chiusa("c25-testbed", CAP, "unit testing in Angular",
         "Nello spec del servizio si scrive `service = TestBed.inject(CalculatorService);` in "
         "`beforeEach`. Che cosa fa?",
         "Chiede all'iniettore del modulo di test un'istanza del servizio, come farebbe un "
         "componente con `inject()`.",
         ["Crea un *double* del servizio, con tutti i metodi simulati.",
          "Inserisce il servizio nel DOM della pagina di test.",
          "Esegue tutti i metodi del servizio e ne registra i risultati.",
          "Compila il servizio con TypeScript."],
         spiegazione="`TestBed` configura un ambiente di test con il suo iniettore "
                     "(`configureTestingModule`) e permette di creare componenti e servizi. "
                     "Un servizio senza dipendenze si testa così, chiamandone i metodi.",
         rif=R % "Testare i servizi"))

d(chiusa("c25-tobe", CAP, "unit testing in Angular",
         "Quali di queste aspettative di Jasmine sono **soddisfatte**?",
         ["`expect([1, 2]).toEqual([1, 2])`",
          "`expect(42 + 58).toBe(100)`",
          "`expect({ id: 1 }).toEqual({ id: 1 })`"],
         ["`expect([1, 2]).toBe([1, 2])`",
          "`expect({ id: 1 }).toBe({ id: 1 })`",
          "`expect(\"100\").toBe(100)`"],
         multi=True,
         spiegazione="`toBe` confronta con `===` (per gli oggetti: lo stesso oggetto), `toEqual` "
                     "confronta il contenuto. Due array o due oggetti scritti uguali sono oggetti "
                     "diversi: sono uguali per `toEqual`, non per `toBe`.",
         rif=R % "Testare i servizi", trabocchetto=True))

d(chiusa("c25-vitest", CAP, "unit testing in Angular",
         "In un progetto creato con Angular 21, uno spec usa "
         "`jasmine.createSpyObj('RestBackendService', ['getTodos'])`. Che cosa succede con "
         "`ng test`?",
         "Il test fallisce con `ReferenceError: jasmine is not defined`: i progetti nuovi "
         "usano Vitest, dove i double si creano con `vi.fn()`.",
         ["Funziona: `ng test` usa sempre Karma e Jasmine.",
          "Il test viene saltato, con un avviso.",
          "Funziona, ma la copertura non viene calcolata.",
          "Fallisce la compilazione dell'intera applicazione."],
         spiegazione="Dalla versione 21 `ng test` usa Vitest (con jsdom al posto di un browser). "
                     "`describe`, `it`, `beforeEach` ed `expect` si scrivono allo stesso modo, e "
                     "lo spec della calcolatrice gira senza modifiche; gli spy di Jasmine invece "
                     "non esistono: `{ getTodos: vi.fn().mockReturnValue(of(todos)) }`.",
         rif=R % "Unit testing con Angular", trabocchetto=True))

# ----------------------------------------------------------------------
# Test double
d(chiusa("c25-double", CAP, "test double",
         "Perché in un test di unità si sostituisce un servizio con un **test double**?",
         ["Perché l'esito del test non dipenda da altre unità né da servizi esterni.",
          "Per riprodurre a piacere situazioni rare, come una temperatura sotto zero.",
          "Per capire subito dov'è il difetto quando un test fallisce."],
         ["Perché il codice di produzione non si può eseguire nei test.",
          "Per aumentare la copertura del codice di produzione.",
          "Per rendere i test più lenti ma più realistici.",
          "Perché Angular non permette di iniettare i servizi veri nei test."],
         multi=True,
         spiegazione="Un buon test di unità verifica un'unità **in isolamento**. Se il "
                     "componente non mostra gli elementi attesi, la colpa potrebbe essere del "
                     "componente, del servizio o del backend: con un double resta solo il "
                     "componente. E un double restituisce i dati che servono al test, per "
                     "esempio sempre -42 °C.",
         rif=R % "Dipendenze e test double"))

d(chiusa("c25-spy", CAP, "test double",
         "Che cosa fa il codice seguente, scritto in uno spec di Jasmine?",
         "Crea un double di `RestBackendService` in cui `getTodos()` restituisce sempre un "
         "Observable con i due elementi dati.",
         ["Chiama il vero `getTodos()` e ne registra il risultato.",
          "Spia le richieste HTTP del vero servizio verso l'API REST.",
          "Crea un double di `RestBackendService` in cui tutti i metodi restituiscono i due "
          "elementi.",
          "Sostituisce `getTodos()` nel servizio vero per tutta l'applicazione."],
         codice=L("ts", """
let todos = [{id: 1, todo: "foo"}, {id: 2, todo: "bar"}];
restBackendSpy = jasmine.createSpyObj('RestBackendService', ['getTodos']);
restBackendSpy.getTodos.and.returnValue(of(todos));"""),
         spiegazione="Uno *spy* di Jasmine può simulare qualunque funzione: `createSpyObj` crea "
                     "un oggetto con i metodi elencati, `and.returnValue` stabilisce che cosa "
                     "restituiscono. Usandolo al posto del servizio vero, il test non dipende né "
                     "dal servizio né dall'API.",
         rif=R % "Iniezione delle dipendenze e double"))

d(chiusa("c25-copertura", CAP, "test double",
         "Una suite di test raggiunge il 100% di copertura delle istruzioni. Che cosa si può "
         "concludere?",
         "Che ogni istruzione è stata eseguita almeno una volta durante i test: non che i test "
         "ne verifichino il risultato.",
         ["Che l'applicazione non contiene difetti.",
          "Che tutti i rami di ogni `if` sono stati percorsi.",
          "Che i test sono di buona qualità.",
          "Che non servono test end-to-end."],
         spiegazione="La copertura è un possibile indicatore, non una misura della qualità: si "
                     "può ottenere anche con test senza asserzioni. Serve soprattutto al "
                     "contrario, a trovare il codice **mai** eseguito. La copertura dei rami "
                     "(*branches*) è una metrica distinta.",
         rif=R % "Copertura del codice", trabocchetto=True))

# ----------------------------------------------------------------------
# Testing end-to-end
d(chiusa("c25-e2e-rest", CAP, "testing end-to-end",
         "Quando l'applicazione da testare end-to-end è una **API REST**, quali sono "
         "l'interfaccia esterna e gli utenti finali?",
         "Gli endpoint dell'API e altri programmi, che inviano richieste HTTP: i test inviano "
         "richieste e verificano le risposte rispetto alla specifica.",
         ["Le pagine web e le persone che usano un browser.",
          "Le classi del server e i loro metodi.",
          "Il database e le query SQL.",
          "I file di log del server."],
         spiegazione="Per un'applicazione tradizionale o una SPA l'interfaccia sono le pagine e "
                     "gli utenti sono persone con un browser: i test interagiscono con le pagine "
                     "(test E2E web). Per un'API l'interfaccia sono gli endpoint.",
         rif=R % "Testing end-to-end"))

d(chiusa("c25-manuale", CAP, "testing end-to-end",
         "Quali affermazioni sul testing end-to-end **automatizzato** sono vere, rispetto a "
         "quello manuale?",
         ["Ha costi iniziali più alti, ma i test si rieseguono molte volte con poco sforzo.",
          "Richiede competenze di programmazione e di testing.",
          "Il codice dei test va mantenuto mentre l'applicazione evolve."],
         ["Non può essere ripetuto su browser diversi.",
          "Non richiede alcuna manutenzione.",
          "È immune a fragilità e flakiness.",
          "Richiede che un tester segua un copione passo per passo."],
         multi=True,
         spiegazione="Il testing manuale non richiede programmazione, ma è lento, noioso, "
                     "soggetto a errori e non scala (ogni versione, ogni browser, ogni "
                     "dispositivo). Quello automatizzato usa librerie che controllano un browser "
                     "da remoto; i suoi test però possono essere fragili o *flaky*.",
         rif=R % "Manuale o automatizzato"))

d(chiusa("c25-coordinate", CAP, "localizzatori e fragilità",
         "Quale strategia di localizzazione degli elementi è la **più fragile**?",
         "Le coordinate assolute, come `click(200, 300)`.",
         ["I localizzatori di layout, come `click(\".item button.buy\")`.",
          "I localizzatori visuali, basati sull'aspetto dell'elemento.",
          "I localizzatori per ruolo, come `getByRole('button', { name: 'Login' })`.",
          "Tutte allo stesso modo."],
         spiegazione="Basta spostare un elemento di qualche pixel perché le coordinate non "
                     "corrispondano più. I localizzatori visuali sono robusti ai cambi di "
                     "disposizione ma fragili ai cambi di aspetto; quelli di layout (selettori "
                     "CSS) il contrario, e sono i più usati.",
         rif=R % "Individuare gli elementi"))

d(chiusa("c25-first-of-type", CAP, "localizzatori e fragilità",
         "Un test fa clic su `.form button:first-of-type`, il pulsante «Login». Nella versione "
         "1.1 dell'applicazione si aggiunge un pulsante «Sign up» **prima** di «Login», nello "
         "stesso form. Che cosa succede al test?",
         "Fa clic su «Sign up»: il localizzatore seleziona un elemento diverso da quello "
         "voluto, e il test fallisce più avanti in modo fuorviante (o passa per sbaglio).",
         ["Continua a fare clic su «Login»: i selettori CSS seguono gli elementi.",
          "Fallisce subito con *elemento non trovato*.",
          "Fa clic su entrambi i pulsanti.",
          "Nulla: `:first-of-type` ignora i pulsanti aggiunti dopo la prima versione."],
         spiegazione="È la **fragilità** dei test E2E rispetto all'evoluzione "
                     "dell'applicazione. Un buon localizzatore non è né troppo generico (rischia "
                     "di selezionare l'elemento sbagliato) né troppo specifico (si rompe alla "
                     "minima modifica); quelli per ruolo, come `getByRole`, aiutano.",
         rif=R % "Fragilità", trabocchetto=True))

d(chiusa("c25-flaky", CAP, "localizzatori e fragilità",
         "Un test E2E passa e fallisce in modo intermittente, senza che test o applicazione "
         "cambino. Qual è la causa tipica e la mitigazione?",
         "Il non determinismo dei tempi di caricamento: il test cerca elementi non ancora "
         "disegnati. Si attende una condizione (finché l'elemento non è visibile), non un "
         "tempo fisso.",
         ["Un localizzatore troppo specifico: va reso più generico.",
          "Un difetto del browser: si riesegue il test finché passa.",
          "La mancanza di copertura: vanno aggiunti test di unità.",
          "Un ordine sbagliato delle fasi *Arrange*, *Act* e *Assert*."],
         spiegazione="È la **flakiness**. Le attese a tempo fisso sono troppo brevi quando la "
                     "risorsa è lenta e sprecano tempo quando è veloce; le asserzioni di "
                     "Playwright come `toBeVisible()` riprovano da sole fino a un tempo massimo.",
         rif=R % "Flakiness"))

d(chiusa("c25-isolamento", CAP, "Playwright",
         "Come garantisce Playwright l'**isolamento** dei test?",
         "Esegue ogni test in un nuovo `BrowserContext`, con `localStorage`, "
         "`sessionStorage` e cookie propri, come un profilo in incognito.",
         ["Cancella i cookie del browser dell'utente prima di ogni test.",
          "Esegue i test uno alla volta, nell'ordine in cui sono scritti.",
          "Riavvia il server dell'applicazione fra un test e l'altro.",
          "Non lo garantisce: va fatta pulizia a mano dopo ogni test."],
         spiegazione="Isolamento significa: nessun fallimento che si propaga, ordine "
                     "irrilevante (quindi esecuzione in parallelo), ogni test eseguibile da "
                     "solo. Playwright **riparte da zero**: la fixture `page` è una scheda in un "
                     "contesto nuovo.",
         rif=R % "Isolamento e fixture"))

d(chiusa("c25-browser", CAP, "Playwright",
         "Un progetto Playwright appena creato contiene un file con due test. Quante esecuzioni "
         "riporta `npx playwright test`?",
         "Sei: ogni test viene eseguito su Chromium, Firefox e WebKit.",
         ["Due: una per test.", "Tre: una per browser.", "Uno: i test vengono riuniti.",
          "Dodici: ogni test su tre browser, per computer e telefono."],
         spiegazione="Per impostazione predefinita i test girano su `chromium` (Blink), "
                     "`firefox` (Gecko) e `webkit` (il motore di Safari). Browser e dispositivi "
                     "emulati si configurano in `playwright.config.ts`.",
         rif=R % "Il primo test", trabocchetto=True))

d(chiusa("c25-tobedefined", CAP, "Playwright",
         "Nella pagina non esiste alcun elemento con id `foo`. Che esito ha "
         "`await expect(page.locator(\"#foo\")).toBeDefined();`?",
         "Passa: `toBeDefined` controlla solo che il locator non sia `undefined`, e un "
         "locator non lo è mai.",
         ["Fallisce subito: l'elemento non esiste.",
          "Fallisce dopo aver atteso il tempo massimo.",
          "Solleva un errore di sintassi nel selettore.",
          "Resta in attesa finché l'elemento non compare."],
         spiegazione="Un locator è una descrizione di come trovare l'elemento, e esiste anche se "
                     "l'elemento no. Per verificare la presenza si usano asserzioni web-first, "
                     "come `toBeAttached()` o `toBeVisible()`, che riprovano fino a un tempo "
                     "massimo.",
         rif=R % "Individuare, agire, verificare", trabocchetto=True))

d(chiusa("c25-await", CAP, "Playwright",
         "In un test Playwright si scrive `page.locator(\"#input\").fill(\"Foo\");` senza "
         "`await`. Che problema c'è?",
         "`fill` è asincrona: senza `await` il test prosegue senza aspettare che il campo sia "
         "riempito, e può finire prima che l'azione sia conclusa.",
         ["Nessuno: `await` serve solo per `page.goto`.",
          "Un errore di sintassi.",
          "Il campo viene riempito due volte.",
          "Nessuno, purché il test sia dichiarato `async`."],
         spiegazione="Azioni (`click`, `fill`, `check`...) e asserzioni sui locator restituiscono "
                     "Promise: nei test vanno precedute da `await`. Negli elenchi delle slide "
                     "l'`await` è sottinteso.",
         rif=R % "Individuare, agire, verificare"))

d(chiusa("c25-xpath", CAP, "Playwright",
         "Che cosa succede usando il localizzatore "
         "`page.locator(\"//[@id='foo']//ul//*[@data-foo]\")`?",
         "Playwright segnala che l'espressione XPath non è valida: dopo `//` manca il nome "
         "dell'elemento, per esempio `//*[@id='foo']`.",
         ["Trova gli elementi con l'attributo `data-foo` dentro le liste di `#foo`.",
          "Trova l'elemento con id `foo`.",
          "Viene interpretato come selettore CSS.",
          "Non trova nulla, senza errori."],
         spiegazione="Playwright riconosce come XPath i selettori che iniziano con `//`. In "
                     "XPath ogni passo indica un nome di elemento (o `*` per qualunque "
                     "elemento) seguito da eventuali condizioni fra parentesi quadre; "
                     "l'equivalente CSS è `#foo ul [data-foo]`.",
         rif=R % "Individuare, agire, verificare", trabocchetto=True))

d(chiusa("c25-localizzatori", CAP, "Playwright",
         "Perché localizzatori come `getByRole`, `getByLabel` e `getByPlaceholder` sono in "
         "genere preferibili a un selettore CSS legato alla struttura della pagina?",
         "Individuano gli elementi per il loro ruolo nell'interfaccia, come li vede l'utente: "
         "resistono ai cambi di struttura e segnalano spesso problemi di accessibilità.",
         ["Sono più veloci da eseguire.",
          "Funzionano anche se l'elemento non è nella pagina.",
          "Non richiedono `await`.",
          "Sono gli unici supportati da Firefox e WebKit."],
         spiegazione="Un test che non trova un pulsante «per ruolo» spesso rivela un pulsante "
                     "senza etichetta accessibile. Il generatore di test di Playwright usa "
                     "proprio questi localizzatori.",
         rif=R % "Individuare, agire, verificare"))

d(chiusa("c25-capture", CAP, "Playwright",
         "Quali affermazioni sugli approcci **Capture and Replay** sono vere?",
         ["Generano il codice dei test registrando le interazioni di chi usa l'applicazione.",
          "Il codice generato può essere poco robusto rispetto a fragilità e flakiness.",
          "Il codice generato è un buon punto di partenza da migliorare."],
         ["Il codice generato non va mai modificato.",
          "Sostituiscono i test di unità.",
          "Funzionano solo senza browser.",
          "Producono test immuni alla fragilità."],
         multi=True,
         spiegazione="In Playwright il *Test Generator* si avvia dall'estensione per VS Code "
                     "(*Record new*): si interagisce con il browser e il codice compare da sé, "
                     "con i localizzatori scelti da euristiche interne.",
         rif=R % "Capture and Replay"))

# ----------------------------------------------------------------------
# Domande aperte
d(aperta("c25-a-double", CAP, "test double",
         "Perché i test di unità di un componente Angular che dipende da un servizio sono "
         "delicati? Si spieghi che cosa sono i test double e gli spy di Jasmine, con un "
         "esempio, e come l'iniezione delle dipendenze aiuta.",
         ["Un test che fallisce non dice se la colpa è del componente, del servizio o del "
          "backend; e certe situazioni (−42 °C) non si possono aspettare.",
          "Test double: sostituti degli oggetti di produzione, per testare in isolamento.",
          "Spy: `jasmine.createSpyObj('RestBackendService', ['getTodos'])` e "
          "`getTodos.and.returnValue(of(todos))`.",
          "Con l'iniettore: `providers: [{ provide: RestBackendService, useValue: spy }]`.",
          "Act e Assert: `fetchTodos()`, `detectChanges()`, verifiche sul DOM; con Vitest "
          "(Angular 21) `vi.fn()`."],
         rif=R % "Dipendenze e test double"))

d(aperta("c25-a-e2e", CAP, "testing end-to-end",
         "Che cos'è il testing **end-to-end**? Si distinguano il caso di un'API REST e quello "
         "di un'applicazione web, con un esempio di scenario per ciascuno, e si confrontino "
         "testing manuale e automatizzato.",
         ["Testa il sistema intero dal punto di vista degli utenti, replicando flussi d'uso "
          "realistici attraverso le interfacce esterne.",
          "API: richieste HTTP agli endpoint e verifica delle risposte (es. login con `POST "
          "/auth`, stato e token).",
          "Web: interazioni con le pagine (es. login: visita, compila, clic, verifica "
          "reindirizzamento e messaggio).",
          "Schema: per ogni passo seleziona l'elemento e interagisci.",
          "Manuale: copione, nessuna programmazione, lento e non scala; automatizzato: costi "
          "iniziali, ripetibile, ma manutenzione, fragilità e flakiness."],
         rif=R % "Testing end-to-end"))

d(aperta("c25-a-fragili", CAP, "localizzatori e fragilità",
         "Si spieghino **fragilità** e **flakiness** dei test E2E web: cause, esempi e "
         "mitigazioni. Che cosa si intende per isolamento dei test?",
         ["Fragilità: le modifiche all'applicazione rompono i localizzatori (coordinate, "
          "immagini, `:first-of-type` con un pulsante aggiunto).",
          "Strategie: coordinate (le più fragili), visuali, di layout (le più usate); né "
          "troppo generici né troppo specifici.",
          "Flakiness: esito intermittente a parità di condizioni, per i tempi di caricamento; "
          "attese su condizioni.",
          "Isolamento: nessun fallimento propagato, ordine irrilevante, test eseguibili da "
          "soli; ripartire da zero o pulire fra un test e l'altro."],
         rif=R % "Fragilità e flakiness"))

d(aperta("c25-a-playwright", CAP, "Playwright",
         "Si descriva la struttura di un test Playwright: come si scrive, come si individuano "
         "gli elementi, come si agisce e come si verificano le aspettative. Come si "
         "eseguono i test e su quali browser?",
         ["`test('titolo', async ({ page }) => { ... })`: la fixture `page` è una scheda in un "
          "nuovo `BrowserContext` (isolamento).",
          "Localizzatori: `getByRole`, `getByText`, `getByLabel`, `getByPlaceholder`, "
          "`getByTestId`, oppure `locator()` con CSS o XPath.",
          "Azioni: `click`, `fill`, `press`, `check`, `selectOption`, sempre con `await`.",
          "Asserzioni: `await expect(locator).toBeVisible()`, `toContainText`... che "
          "riprovano fino a un tempo massimo.",
          "`npx playwright test` (Chromium, Firefox, WebKit), `npx playwright show-report`; "
          "*Test Generator* per registrare i test."],
         rif=R % "Playwright"))

# ----------------------------------------------------------------------
# Dal facsimile della seconda prova intercorso
d(aperta("c25-prova-fragilita", CAP, "localizzatori e fragilità",
         "Che cosa si intende per fragilità in Test Web End-to-End?",
         ["I test E2E sono fragili rispetto all'evoluzione dell'applicazione: anche modifiche "
          "minime rompono i **localizzatori**, e il test non riesce più a interagire con gli "
          "elementi giusti; la manutenzione delle suite diventa onerosa.",
          "Esempi: `click(100, 200)` si rompe se il pulsante si sposta; un localizzatore "
          "visuale se cambiano colore o carattere; `.form button:first-of-type` fa clic sul "
          "pulsante sbagliato se se ne aggiunge uno prima, e il test fallisce in modo "
          "fuorviante.",
          "Le coordinate sono le più fragili; i localizzatori visuali resistono ai cambi di "
          "disposizione ma non di aspetto, quelli di layout (selettori CSS) il contrario.",
          "Mitigazione: localizzatori né troppo generici né troppo specifici, meglio se "
          "semantici (`getByRole`, `getByLabel`, `getByTestId`). Da non confondere con la "
          "flakiness (esito intermittente a parità di condizioni)."],
         rif=R % "Fragilità", fonte=FONTE_FAC2))
