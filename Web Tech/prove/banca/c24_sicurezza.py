"""Capitolo 24: sicurezza delle applicazioni web (livelli di sicurezza, XSS,
CSRF, SQL injection, session hijacking, validazione degli input, same-origin
policy e CORS, la sicurezza dell'intero stack).

Le domande su innerHTML sono verificate in Chromium; quelle sulle SQL
injection eseguendo le query con il database SQLite integrato in Node
(node:sqlite).
"""

from generatore import Err, FONTE_FAC2, aperta, chiusa, famiglia, uscita_browser, uscita_js

CAP = 24
R = "cap. 24, «%s»"

DOMANDE = []
d = DOMANDE.append

# ----------------------------------------------------------------------
# Livelli di sicurezza
d(chiusa("c24-livelli", CAP, "livelli di sicurezza",
         "Quali delle seguenti misure appartengono alla sicurezza **a livello applicativo**?",
         ["Autenticazione e autorizzazione degli utenti.",
          "Validazione degli input.",
          "Gestione sicura delle sessioni."],
         ["Un firewall che scarta le richieste HTTP malformate.",
          "La cifratura del canale con HTTPS.",
          "Il blocco di un attacco DDoS a livello di rete.",
          "Il monitoraggio del traffico per scoprire schemi sospetti."],
         multi=True,
         spiegazione="La sicurezza di rete protegge i canali e l'infrastruttura (cifratura, "
                     "firewall, monitoraggio); quella applicativa riguarda i meccanismi interni "
                     "dell'applicazione. Gli attacchi applicativi possono nascondersi dentro "
                     "richieste HTTP perfettamente valide.",
         rif=R % "Due livelli di sicurezza"))

d(chiusa("c24-owasp", CAP, "livelli di sicurezza",
         "Che cos'è la **OWASP Top 10**?",
         "La classifica, aggiornata periodicamente dall'OWASP, delle classi di vulnerabilità "
         "più diffuse nelle applicazioni web.",
         ["Un elenco dei dieci browser più sicuri.",
          "Uno standard obbligatorio per pubblicare un sito.",
          "Un antivirus open source per server web.",
          "L'elenco dei dieci attacchi informatici più costosi dell'anno."],
         spiegazione="L'OWASP (*Open Worldwide Application Security Project*) è un'organizzazione "
                     "senza scopo di lucro che raccoglie dati sulle vulnerabilità e pubblica la "
                     "Top 10 (ne esiste anche una per le API, vista nel capitolo 18).",
         rif=R % "Due livelli di sicurezza"))

# ----------------------------------------------------------------------
# Cross-site Scripting
d(chiusa("c24-xss", CAP, "XSS",
         "Quali delle seguenti azioni può compiere il codice iniettato con un attacco XSS "
         "riuscito?",
         ["Leggere il `localStorage`, e quindi un eventuale token salvato lì.",
          "Leggere i cookie non marcati `HttpOnly`, compreso un identificativo di sessione.",
          "Modificare la pagina, per esempio i collegamenti e i form.",
          "Inviare form e generare clic al posto dell'utente."],
         ["Leggere i file sul disco del server.",
          "Leggere i cookie di qualunque altro sito.",
          "Disattivare l'HTTPS del sito."],
         multi=True,
         spiegazione="Il codice iniettato viene eseguito come se fosse codice fidato della "
                     "pagina, con tutti i suoi poteri, ma solo quelli: gira nel browser della "
                     "vittima, nel contesto di quel sito.",
         rif=R % "Conseguenze"))

d(uscita_browser("c24-innerhtml", CAP, "XSS", """
<div id="risultati"></div>
<script>
  const q = "<script>console.log('A')<\\/script><img src='' onerror='console.log(`B`)'>";
  document.getElementById("risultati").innerHTML = q;
  console.log("C");
</script>""",
                 ["C", "B"],
                 [["A", "C", "B"], ["C"], ["A", "C"], ["C", "A", "B"], ["A", "B", "C"]],
                 spiegazione="Un `<script>` inserito con `innerHTML` **non viene mai eseguito**: "
                             "per questo un attacco che prova a iniettare `<script>` può sembrare "
                             "fallito. Un `<img>` con una sorgente non valida, invece, genera "
                             "l'evento `error` (dopo lo script corrente) e il gestore `onerror` "
                             "esegue il codice. (`<\\/script>` evita che la stringa chiuda lo "
                             "script della pagina.)",
                 rif=R % "Perché filtrare non basta", trabocchetto=True))

d(chiusa("c24-escaping", CAP, "XSS",
         "Come diventa la stringa `<script>alert(\"XSS\")</script>` dopo l'**escaping** per "
         "l'inserimento in una pagina HTML?",
         "`&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;`",
         ["`alert(\"XSS\")`",
          "`<script>alert(&quot;XSS&quot;)</script>`",
          "`%3Cscript%3Ealert(%22XSS%22)%3C%2Fscript%3E`",
          "Una stringa vuota: l'escaping elimina i tag."],
         spiegazione="L'escaping converte i caratteri pericolosi (`<`, `>`, `\"`, `'`, `&`) in "
                     "entità HTML: il browser li mostra come testo e non li interpreta. La "
                     "codifica `%3C...` è quella delle URL, che non serve a questo scopo.",
         rif=R % "La soluzione: escaping"))

d(chiusa("c24-filtri", CAP, "XSS",
         "Un'applicazione mostra il termine cercato con `innerHTML`, dopo aver tolto dall'input "
         "ogni occorrenza di `<script>` e `</script>` (maiuscole comprese). Quali dei seguenti "
         "termini di ricerca eseguono comunque codice JavaScript?",
         ["`<img src=x onerror=\"alert('XSS')\">`",
          "`<iframe src=\"javascript:alert('XSS')\">`"],
         ["`&lt;script&gt;alert('XSS')&lt;/script&gt;`",
          "`<b>alert('XSS')</b>`",
          "`alert('XSS')`",
          "`<p title=\"alert('XSS')\">Ciao</p>`"],
         multi=True, quante_giuste=(1, 2),
         spiegazione="Le strade per eseguire codice sono moltissime (gestori di evento come "
                     "`onerror`, URL `javascript:`, codifiche che il filtro non riconosce): "
                     "elencare ciò che è pericoloso è una battaglia persa. La difesa è "
                     "l'escaping, o inserire il testo con `textContent`.",
         rif=R % "Perché filtrare non basta", trabocchetto=True))

d(chiusa("c24-angular", CAP, "XSS",
         "In un componente Angular la proprietà `commento` vale `\"<b>ciao</b>\"` e il "
         "template contiene `<p>{{commento}}</p>`. Che cosa mostra la pagina?",
         "Il testo `<b>ciao</b>`, con i tag visibili.",
         ["La parola «ciao» in grassetto.",
          "La parola «ciao», senza grassetto.",
          "Niente: Angular rimuove i commenti che contengono tag.",
          "Un errore: i tag non sono ammessi nelle proprietà."],
         spiegazione="L'interpolazione inserisce **testo**: Angular considera non fidati tutti i "
                     "dati e li tratta in modo sicuro. Anche con `[innerHTML]` Angular "
                     "sanitizza il markup, togliendo ciò che può eseguire codice; solo i metodi "
                     "del `DomSanitizer`, come `bypassSecurityTrustHtml`, aggirano la protezione.",
         rif=R % "Il modello di sicurezza di Angular"))

d(chiusa("c24-bypass", CAP, "XSS",
         "Nel Web Tech & Juice Shop il termine cercato, preso dal parametro `q` della URL, "
         "passava per `this.sanitizer.bypassSecurityTrustHtml(queryParam)` prima di essere "
         "mostrato. Qual è la correzione?",
         "Assegnare direttamente `queryParam`, togliendo `bypassSecurityTrustHtml`: Angular "
         "torna a sanitizzare il dato.",
         ["Chiamare `bypassSecurityTrustHtml` due volte.",
          "Leggere `q` dal corpo della richiesta invece che dalla URL.",
          "Convertire `queryParam` in minuscolo.",
          "Servire l'applicazione in HTTPS."],
         spiegazione="`bypassSecurityTrustHtml` dichiara fidato un dato: applicato a un input "
                     "dell'utente apre la porta all'XSS. Va usato solo su contenuti di cui si "
                     "controlla la provenienza.",
         rif=R % "Il modello di sicurezza di Angular"))

# ----------------------------------------------------------------------
# Cross-site Request Forgery
d(chiusa("c24-csrf", CAP, "CSRF",
         "Perché un attacco CSRF riesce a eseguire un bonifico a nome della vittima?",
         "Perché il browser della vittima, inviando il form preparato dalla pagina malevola "
         "alla banca, allega da sé il cookie di sessione valido.",
         ["Perché la pagina malevola legge il cookie di sessione della banca con JavaScript.",
          "Perché l'attaccante intercetta la password durante il login.",
          "Perché la banca non usa HTTPS.",
          "Perché il form malevolo contiene il token CSRF giusto."],
         spiegazione="Per la banca la richiesta è indistinguibile da un bonifico vero: arriva "
                     "dal browser dell'utente, con il suo cookie. L'attaccante non legge nulla: "
                     "sfrutta il fatto che i cookie vengono allegati automaticamente alle "
                     "richieste verso quel dominio.",
         rif=R % "Cross-site Request Forgery"))

d(chiusa("c24-token", CAP, "CSRF",
         "Quali affermazioni sul *synchronizer token pattern* contro il CSRF sono vere?",
         ["Il server genera un token specifico della sessione e lo salva nella sessione.",
          "Il token viene inserito in un campo nascosto dei form sensibili.",
          "All'invio il server confronta il token ricevuto con quello della sessione."],
         ["Il token va salvato in un cookie, così il browser lo invia da sé.",
          "Il token è lo stesso per tutti gli utenti, ma segreto.",
          "Protegge anche se il sito ha vulnerabilità XSS.",
          "Il token può essere un numero progressivo, purché sia unico."],
         multi=True,
         spiegazione="La pagina malevola non conosce il token, quindi il suo form non lo "
                     "contiene. La difesa regge solo se i token non sono prevedibili e se non ci "
                     "sono vulnerabilità XSS, che permetterebbero di leggerlo dalla pagina.",
         rif=R % "Mitigazione: il token sincronizzatore"))

d(chiusa("c24-samesite", CAP, "CSRF",
         "Il cookie di sessione della lista di cose da fare, su `http://localhost:3000`, ha "
         "l'attributo `SameSite=Lax`. Una pagina servita da `http://localhost:3001` invia con "
         "un form nascosto una `POST` a `http://localhost:3000/todo`. Il browser allega il "
         "cookie?",
         "Sì: le due pagine sono dello **stesso sito**, perché per `SameSite` conta il "
         "dominio, non la porta.",
         ["No: `SameSite=Lax` blocca tutte le richieste `POST`.",
          "No: porte diverse sono siti diversi.",
          "Sì, ma solo se la pagina malevola usa HTTPS.",
          "No: i form nascosti non inviano mai cookie."],
         spiegazione="Con `SameSite=Lax` il browser non allega il cookie alle richieste `POST` "
                     "che partono da un **altro sito** (con `Strict` a nessuna richiesta da un "
                     "altro sito). Ma «sito» indica schema e dominio registrabile: "
                     "`localhost:3001` e `localhost:3000` sono lo stesso sito. `SameSite` è una "
                     "protezione in più, non sostituisce il token.",
         rif=R % "Mitigazione: il token sincronizzatore", trabocchetto=True))

# ----------------------------------------------------------------------
# SQL injection
_UTENTI = ["admin@shop.it", "luigi@shop.it", "anna@shop.it"]
_PAYLOAD = [
    ("luigi@shop.it'--", ["luigi@shop.it"],
     "`--` apre un commento: il controllo sulla password sparisce, e resta solo "
     "`email = 'luigi@shop.it'`."),
    ("' OR '1'='1'--", _UTENTI,
     "la condizione diventa `email = '' OR '1'='1'`, vera per tutte le righe."),
    ("x' OR email LIKE 'a%'--", ["admin@shop.it", "anna@shop.it"],
     "la condizione diventa `email = 'x' OR email LIKE 'a%'`: le email che cominciano con «a»."),
    ("anna@shop.it' AND '1'='2'--", [],
     "la condizione `email = 'anna@shop.it' AND '1'='2'` è sempre falsa."),
]

_CODICE_SQL = """
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE Users (email TEXT, password TEXT)");
db.exec(`INSERT INTO Users VALUES ('admin@shop.it', 'a1'),
  ('luigi@shop.it', 'l2'), ('anna@shop.it', 'n3')`);
const email = "%s";
const password = "nonlaso";
const query = `SELECT email FROM Users
  WHERE email = '${email}' AND password = '${password}'`;
const righe = db.prepare(query).all();
console.log(righe.map((r) => r.email).join(", ") || "nessuna riga");"""


def _uscita(utenti):
    return [", ".join(utenti) or "nessuna riga"]


@famiglia("c24-sqli", CAP, "SQL injection", varianti=3, trabocchetto=True)
def _sqli(rng):
    payload, utenti, perche = rng.choice(_PAYLOAD)
    giusta = _uscita(utenti)
    candidati = [_uscita(u) for u in ([], _UTENTI, _UTENTI[1:2], ["admin@shop.it"],
                                      ["admin@shop.it", "anna@shop.it"])]
    sbagliate = []
    for c in candidati:
        if c != giusta and c not in sbagliate:
            sbagliate.append(c)
    sbagliate.append(Err("Error"))
    return uscita_js("c24-sqli", CAP, "SQL injection", _CODICE_SQL % payload, giusta,
                     sbagliate[:5],
                     testo="Il frammento seguente simula un login vulnerabile, con il database "
                           "SQLite integrato in Node (`node:sqlite`). Che cosa stampa?",
                     spiegazione="I valori sono inseriti **direttamente** nel testo della "
                                 "query, quindi l'input può cambiarne la struttura: %s Per "
                                 "questo si usano query parametriche." % perche,
                     rif=R % "SQL injection")


d(_sqli)

d(uscita_js("c24-parametri", CAP, "SQL injection", """
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE Users (email TEXT, password TEXT)");
db.exec("INSERT INTO Users VALUES ('luigi@shop.it', 'l2')");
const email = "luigi@shop.it'--";
const password = "nonlaso";
const righe = db.prepare("SELECT email FROM Users WHERE email = ? AND password = ?")
  .all(email, password);
console.log(righe.length);""",
            ["0"],
            [["1"], Err("Error"), ["2"], ["nessuna riga"]],
            testo="Il frammento seguente esegue la stessa interrogazione con una **query "
                  "parametrica**, sul database SQLite integrato in Node (`node:sqlite`). Che "
                  "cosa stampa?",
            spiegazione="Con una query parametrica (*prepared statement*) i valori viaggiano "
                        "separati dal testo della query: la stringa `luigi@shop.it'--` è "
                        "soltanto un'email da confrontare, che non esiste, e il commento non "
                        "ha alcun effetto. Gli ORM come Sequelize parametrizzano da soli.",
            rif=R % "Prevenzione"))

# ----------------------------------------------------------------------
# Sessioni e validazione
d(chiusa("c24-hijacking", CAP, "sessioni e validazione",
         "Quali delle seguenti misure proteggono dal **session hijacking**?",
         ["Servire l'applicazione in HTTPS.",
          "Marcare il cookie di sessione come `HttpOnly`.",
          "Generare identificativi di sessione lunghi e crittograficamente casuali."],
         ["Usare identificativi di sessione progressivi, facili da gestire.",
          "Salvare l'identificativo di sessione nel `localStorage`.",
          "Inviare l'identificativo di sessione nella query string delle URL.",
          "Disattivare la validazione degli input."],
         multi=True,
         spiegazione="Il token di sessione si ruba intercettando un canale non cifrato, "
                     "leggendolo con un attacco XSS (il cookie `HttpOnly` non è leggibile da "
                     "JavaScript) oppure indovinandolo, se è prevedibile.",
         rif=R % "Session hijacking"))

d(chiusa("c24-validazione", CAP, "sessioni e validazione",
         "Nel modulo per le recensioni l'interfaccia permette di scegliere soltanto un "
         "punteggio da 1 a 5, e il server salva quello che riceve. Che cosa può fare un "
         "attaccante?",
         "Rinviare la richiesta con `\"rating\": 0` (per esempio con *Resend* dei DevTools): il "
         "server la accetta.",
         ["Nulla: l'interfaccia non permette di scegliere 0.",
          "Solo cambiare il punteggio di recensioni altrui.",
          "Nulla, purché il sito usi HTTPS.",
          "Inviare 0, ma solo disattivando JavaScript."],
         spiegazione="La validazione lato client serve all'usabilità (errori mostrati subito), "
                     "ma chi attacca controlla il browser e può generare richieste HTTP "
                     "direttamente. La validazione va sempre ripetuta sul server.",
         rif=R % "Validazione degli input", trabocchetto=True))

# ----------------------------------------------------------------------
# Same-origin policy e CORS
d(chiusa("c24-origine", CAP, "same-origin policy e CORS",
         "Quali dei seguenti URL hanno la **stessa origine** del documento "
         "`http://store.webtech.com/cat/index.html`?",
         ["`http://store.webtech.com/pages/about.html`",
          "`http://store.webtech.com/img/logo.png`",
          "`http://store.webtech.com:80/dir/page.html`",
          "`http://STORE.webtech.com/cat/index.html?x=1#top`"],
         ["`https://store.webtech.com/page.html`",
          "`http://store.webtech.com:81/dir/page.html`",
          "`http://course.webtech.com/cat/index.html`",
          "`http://webtech.com/cat/index.html`",
          "`http://store.webtech.com:8080/`"],
         multi=True, n=6, quante_giuste=(1, 3),
         spiegazione="L'origine è la terna **protocollo, host e porta**. Percorso, query e "
                     "frammento non contano; la porta 80 è quella predefinita di `http` (quindi "
                     "`:80` non cambia nulla) e il nome dell'host non distingue maiuscole e "
                     "minuscole. Cambiano l'origine `https`, una porta diversa o un altro host, "
                     "anche se è un sottodominio o il dominio padre.",
         rif=R % "Same-origin Policy", trabocchetto=True))

d(chiusa("c24-cors", CAP, "same-origin policy e CORS",
         "Una pagina su `http://localhost:3001` legge con `fetch` dati dall'API su "
         "`http://localhost:3000`. Quale header della **risposta** permette al browser di "
         "consegnare i dati allo script?",
         ["`Access-Control-Allow-Origin: http://localhost:3001`",
          "`Access-Control-Allow-Origin: *`"],
         ["`Origin: http://localhost:3001`",
          "`Allow: GET`",
          "`Content-Security-Policy: default-src *`",
          "`Referer: http://localhost:3001`"],
         multi=False,
         spiegazione="Il browser aggiunge alla richiesta l'header `Origin`; il server dichiara "
                     "con `Access-Control-Allow-Origin` quali origini possono leggere la "
                     "risposta (`*` = tutte). Il browser confronta i due: se non corrispondono, "
                     "o l'header manca, blocca la lettura.",
         rif=R % "CORS"))

d(chiusa("c24-cors-server", CAP, "same-origin policy e CORS",
         "Un'API non invia alcun header CORS. Che cosa succede se qualcuno la interroga con "
         "`curl`, o da un altro server?",
         "Ottiene la risposta normalmente: la same-origin policy e CORS sono applicati dal "
         "browser, non proteggono il server.",
         ["Il server rifiuta la richiesta con 403.",
          "`curl` riceve una risposta vuota.",
          "La richiesta parte, ma `curl` blocca la lettura della risposta.",
          "Il server risponde solo se la richiesta contiene l'header `Origin`."],
         spiegazione="CORS protegge l'utente nel browser, impedendo a una pagina di leggere le "
                     "risposte di un'altra origine. Qualunque altro programma contatta il "
                     "server liberamente: l'autorizzazione va imposta sul server.",
         rif=R % "CORS", trabocchetto=True))

d(chiusa("c24-stack", CAP, "same-origin policy e CORS",
         "Quali delle seguenti pratiche rafforzano la sicurezza dell'**intero stack** di "
         "un'applicazione web?",
         ["Seguire gli avvisi di sicurezza dei componenti usati e tenere tutto aggiornato.",
          "Usare solo librerie e framework affidabili e mantenuti.",
          "Disattivare i servizi non strettamente necessari.",
          "Dare a ogni modulo accesso solo alle informazioni strettamente necessarie."],
         ["Dare a ogni modulo i permessi di amministratore, per evitare errori.",
          "Non aggiornare mai le dipendenze, per non introdurre cambiamenti.",
          "Fidarsi del codice di terze parti, che è già stato controllato da altri."],
         multi=True,
         spiegazione="Un'applicazione è sicura quanto l'anello più debole: codice di terze "
                     "parti, framework, ambiente di esecuzione, sistema operativo, hypervisor e "
                     "hardware hanno tutti avuto vulnerabilità. L'ultima pratica è il "
                     "principio del minimo privilegio.",
         rif=R % "La sicurezza dell'intero stack"))

# ----------------------------------------------------------------------
# Domande aperte
d(aperta("c24-a-xss", CAP, "XSS",
         "Che cos'è un attacco di **Cross-site Scripting**? Se ne descrivano le conseguenze e "
         "le difese, spiegando perché filtrare l'input non basta.",
         ["Iniettare codice JavaScript in un sito fidato, sfruttando input mostrati senza "
          "validazione né escaping (per esempio il termine cercato).",
          "Il codice gira come codice della pagina: cookie non `HttpOnly`, `localStorage` "
          "(token), modifica della pagina, azioni al posto dell'utente; esfiltrazione dei dati "
          "verso un sito dell'attaccante.",
          "I filtri (togliere `<script>`) si aggirano: `onerror`, URL `javascript:`, codifiche.",
          "Difesa: escaping (entità HTML) o `textContent`; librerie e framework dedicati.",
          "Angular sanitizza i dati di template e binding; `bypassSecurityTrustHtml` va usato "
          "con estrema cautela."],
         rif=R % "Cross-site Scripting"))

d(aperta("c24-a-csrf", CAP, "CSRF",
         "Si descriva un attacco di **Cross-site Request Forgery** con l'esempio della banca e "
         "le difese possibili.",
         ["La vittima ha una sessione aperta con la banca (cookie di sessione).",
          "Visita una pagina malevola che invia un form nascosto alla banca (`POST /transfer`).",
          "Il browser allega da sé il cookie: la banca esegue il bonifico.",
          "Synchronizer token: token di sessione in un campo nascosto, verificato all'invio "
          "(regge se non c'è XSS e il token non è prevedibile).",
          "Usare le protezioni dei framework (`tiny-csrf`, Angular, Spring); `SameSite` sui "
          "cookie come difesa aggiuntiva."],
         rif=R % "Cross-site Request Forgery"))

d(aperta("c24-a-sqli", CAP, "SQL injection",
         "Che cos'è una **SQL injection**? Si mostri con un esempio di login come un input "
         "malevolo cambia la query, e come la si previene.",
         ["Input non sanitizzato inserito nel testo di una query (vale anche per i database "
          "NoSQL).",
          "``WHERE email = '${email}' AND password = '...'`` con email `luigi@...'--`: il resto "
          "diventa un commento, l'attaccante entra senza password.",
          "Conseguenze: fuga o modifica di dati, violazione dei controlli d'accesso, a volte "
          "esecuzione di codice.",
          "Prevenzione: query parametriche (*prepared statement*, `$1`, `?`) o stored "
          "procedure; gli ORM parametrizzano da soli."],
         rif=R % "SQL injection"))

d(aperta("c24-a-sop", CAP, "same-origin policy e CORS",
         "Che cos'è la **same-origin policy**? Si spieghi che cosa si intende per origine, con "
         "esempi, e come CORS permette a un server di aprire i propri dati ad altre origini.",
         ["Un documento o uno script può interagire solo con risorse della stessa origine; "
          "vale per `fetch` e `XMLHttpRequest`.",
          "Origine = protocollo + host + porta (esempi: `https` o `:81` o un altro host "
          "cambiano l'origine; il percorso no).",
          "CORS: il browser invia `Origin`, il server risponde con "
          "`Access-Control-Allow-Origin` (un'origine o `*`); senza header la lettura è "
          "bloccata.",
          "È il browser a bloccare: CORS non protegge il server da `curl` o da altri server."],
         rif=R % "I meccanismi di sicurezza del browser"))

# ----------------------------------------------------------------------
# Dal facsimile della seconda prova intercorso
d(aperta("c24-prova-sqli", CAP, "SQL injection",
         "Come è possibile prevenire vulnerabilità di tipo SQL Injection?",
         ["Causa: un input non fidato concatenato nel testo della query ne cambia la struttura "
          "(con l'e-mail `luigi@...'--` il resto della condizione diventa un commento).",
          "Rimedio principale: query parametriche (*prepared statement*): la query contiene dei "
          "segnaposto (`?`, `$1`) e i valori arrivano al database separati, quindi restano dati "
          "e non possono alterarla.",
          "Anche le stored procedure parametrizzate; gli ORM (Sequelize: `findOne`, `findAll` "
          "con `where`) parametrizzano da soli, mentre le query scritte a mano concatenando "
          "stringhe restano a rischio.",
          "Difese in più: validazione degli input lato server, utente del database con i "
          "minimi privilegi necessari."],
         rif=R % "SQL injection", fonte=FONTE_FAC2))
